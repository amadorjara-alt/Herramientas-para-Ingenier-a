/* Real in-browser Python and SQLite execution. The database is reset per run. */
let py, sql;
const PY = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
const SQL = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
const send = (kind, data) => postMessage({kind,data});
const text = value => String(value).slice(0,16000);
const normalize = rows => rows.map(row => row.map(v => typeof v === 'number' ? Math.round(v*1e8)/1e8 : v));
function equalRows(a,b,ordered){
  if(a.length !== b.length) return false;
  const aa=normalize(a).map(r=>JSON.stringify(r)), bb=normalize(b).map(r=>JSON.stringify(r));
  if(!ordered){aa.sort();bb.sort();}
  return aa.every((v,i)=>v===bb[i]);
}
function equalSets(a,b,ordered){
  return a.length===b.length && a.every((s,i)=>s.columns.length===b[i].columns.length && equalRows(s.values,b[i].values,ordered));
}
function outputTable(set){
  send("table",{columns:set.columns,values:set.values.slice(0,500),total:set.values.length});
}
function sameOutput(a,b){
  a=a.trim(); b=String(b).trim();
  if(a===b)return true;
  return a!=="" && b!=="" && Number.isFinite(Number(a)) && Number.isFinite(Number(b)) && Math.abs(Number(a)-Number(b))<1e-8;
}
// PRAGMA table_info describes fields, so report a column problem, not just a row number.
function compareSchema(actual,desired,table,alter){
  const rows=actual[0]?.values, target=desired[0]?.values;
  if(!target)return;
  if(!rows)return {why:"No se encontró la tabla «"+table+"».",next:"Comprueba el nombre después de CREATE TABLE y ejecuta la declaración completa."};
  for(const [i,expected] of target.entries()){
    const name=expected[1], row=rows[i];
    if(!row)return {why:"Falta la columna «"+name+"» en «"+table+"».",next:"Añade la columna «"+name+" "+expected[2]+"» con "+(alter?"ALTER TABLE y ADD COLUMN.":"una coma antes de su definición.")};
    if(row[1]!==name){
      const moved=rows.some(r=>r[1]===name);
      return {why:"La columna "+(i+1)+" de «"+table+"» es «"+text(row[1]).slice(0,60)+"». Se esperaba «"+name+"».",next:moved?"Revisa el orden de las columnas en la declaración.":"Revisa el nombre y comprueba que cada columna esté separada por una coma.",field:row[1]};
    }
    if(row[2]!==expected[2])return {topic:"data type",why:"La columna «"+name+"» "+(row[2]?"tiene el tipo "+text(row[2]).slice(0,60):"no tiene tipo declarado")+". Se esperaba "+expected[2]+".",next:"Declara «"+name+" "+expected[2]+"» y comprueba de nuevo.",field:name};
    if(row[5]!==expected[5])return {topic:"PRIMARY KEY",why:"La clave primaria de «"+table+"» no coincide con el esquema solicitado.",next:expected[5]?"Marca «"+name+"» como PRIMARY KEY.":"Quita PRIMARY KEY de «"+name+"».",field:name};
    if(row[3]!==expected[3]||row[4]!==expected[4])return {why:"Las restricciones de «"+name+"» no coinciden.",next:"Revisa NOT NULL y DEFAULT en esa columna.",field:name};
  }
  if(rows.length>target.length)return {why:"«"+table+"» tiene "+rows.length+" columnas y se esperaban "+target.length+".",next:"Revisa si declaraste una columna adicional."};
}
function compareSQL(actual,desired,ordered,verify,solution){
  const schema=/^PRAGMA\s+table_info\((\w+)\);?$/i.exec(verify||"");
  if(schema){
    const issue=compareSchema(actual,desired,schema[1],/^ALTER\s+TABLE\b/i.test(solution));
    if(issue)return issue;
  }
  if(actual.length!==desired.length)return {why:"Se obtuvieron "+actual.length+" conjuntos de resultados y se esperaban "+desired.length+".",next:"Comprueba si falta una consulta o si dejaste consultas auxiliares en el editor."};
  for(const [i,a] of actual.entries()){
    const b=desired[i];
    if(a.columns.length!==b.columns.length)return {why:"El resultado tiene "+a.columns.length+" columnas y se necesitan "+b.columns.length+".",next:"Revisa la cantidad y el orden de las columnas solicitadas."};
    if(a.values.length!==b.values.length)return {why:"Se obtuvieron "+a.values.length+" filas y se esperaban "+b.values.length+".",next:a.values.length>b.values.length?"Busca filas repetidas, uniones que multiplican registros o filtros incompletos.":"Revisa los límites de los filtros, los valores NULL y las filas que se descartan."};
    if(equalRows(a.values,b.values,ordered))continue;
    if(ordered&&equalRows(a.values,b.values,false))return {why:"Las filas son correctas pero aparecen en otro orden.",next:"Revisa las columnas de ORDER BY y su dirección ASC o DESC."};
    const rows=normalize(a.values),target=normalize(b.values);
    if(ordered){
      const r=rows.findIndex((row,j)=>JSON.stringify(row)!==JSON.stringify(target[j]));
      const c=rows[r].findIndex((v,j)=>v!==target[r][j]);
      return {why:"Primera diferencia en la fila "+(r+1)+", columna "+(c+1)+" ("+a.columns[c]+"). Se obtuvo "+text(rows[r][c]??"NULL").slice(0,80)+" y se esperaba "+text(target[r][c]??"NULL").slice(0,80)+".",next:"Comprueba la posición, el cálculo y el dato de origen de esa columna."};
    }
    const counts=new Map();
    for(const row of target){const key=JSON.stringify(row);counts.set(key,(counts.get(key)||0)+1);}
    const r=rows.findIndex(row=>{const key=JSON.stringify(row),n=counts.get(key)||0;counts.set(key,n-1);return n===0});
    return {why:"La fila "+(r+1)+" no coincide con las filas solicitadas o aparece demasiadas veces.",next:"Revisa sus valores, la posición de cada columna y las repeticiones."};
  }
}
function comparePython(actual,expected,caseNumber){
 const a=actual.trim().split("\n"),b=String(expected).trim().split("\n");
 const prefix=caseNumber?"Caso "+caseNumber+" · ":"";
 if(!actual.trim())return {why:prefix+"No se imprimió ninguna salida.",next:"Revisa si print() se ejecuta para esta entrada. Una asignación o un return por sí solos no imprimen el resultado."};
 const i=Math.max(0,Array.from({length:Math.max(a.length,b.length)},(_,j)=>j).findIndex(j=>a[j]!==b[j]));
 const quote=v=>v===undefined?"sin línea":JSON.stringify(v.slice(0,100));
 const why=prefix+"Línea de salida "+(i+1)+". Se obtuvo "+quote(a[i])+" y se esperaba "+quote(b[i])+".";
 const next=a.length!==b.length?"Revisa cuántas líneas imprimes y si print() debe estar dentro o fuera del bucle.":a[i]?.toLowerCase()===b[i]?.toLowerCase()?"Respeta mayúsculas y minúsculas.":Number(a[i])===Number(b[i])?"El valor coincide. Revisa los decimales y el formato.":"Sigue el cálculo paso a paso con los datos de esta prueba.";
 return {why,next};
}
self.onmessage = async ({data:opts}) => {
  const {language,code,check,trace,setup,solution,verify,ordered,expected}=opts;
  try{
    if(language==="sql"){
      if(!sql){
        send("info","Preparando SQLite…");
        importScripts(SQL+"sql-wasm.js");
        sql=await initSqlJs({locateFile:file=>SQL+file});
      }
      const db=new sql.Database(), reference=check?new sql.Database():null;
      try{
        db.run(setup);
        const result=db.exec(code);
        for(const set of result.slice(0,15))outputTable(set);
        if(!result.length)send("line","Consulta ejecutada correctamente.");
        if(check){
          reference.run(setup);
          const target=reference.exec(solution);
          const actual=verify?db.exec(verify):result;
          const desired=verify?reference.exec(verify):target;
          if(verify){send("info","Estado de la tabla después de la operación:");for(const set of actual)outputTable(set);}
          const ok=equalSets(actual,desired,ordered);
          if(!ok)send("detail",compareSQL(actual,desired,ordered,verify,solution));
          send("grade",ok);
        }
      }finally{db.close();if(reference)reference.close();}
    }else if(language==="python"){
      if(!py){
        send("info","Preparando Python… La primera carga puede tardar.");
        importScripts(PY+"pyodide.js");
        py=await loadPyodide({indexURL:PY});
      }
      if(check && Array.isArray(opts.tests) && opts.tests.length){
        await py.loadPackagesFromImports(code);
        let correct=0;
        for(const [i,test] of opts.tests.entries()){
          const captured=[];
          const inputLines=String(test.stdin??"").replace(/\r\n/g,"\n").split("\n");
          let inputIndex=0;
          py.setStdin({stdin:()=>inputIndex<inputLines.length?inputLines[inputIndex++]:null});
          py.setStdout({batched:v=>{if(captured.length<1000)captured.push(text(v));}});
          py.setStderr({batched:v=>send("stderr",text(v))});
          send("info","Caso "+(i+1)+" · Entrada: "+inputLines.join(" | "));
          const globals=py.toPy({});
          let error=null;
          try{
            const result=await py.runPythonAsync(code,{globals});
            if(result && typeof result.destroy==="function")result.destroy();
          }catch(e){error=text(e?.message??e);}
          finally{globals.destroy();}
          const actual=captured.join("\n");
          if(actual)send("line",actual);
          if(error)send("stderr",error);
          const ok=!error&&(opts.strictFormat?actual.trim()===String(test.expected).trim():sameOutput(actual,test.expected));
          if(!ok&&correct===i)send("detail",error?{error,caseNumber:i+1}:comparePython(actual,test.expected,i+1));
          if(ok)correct++;
          send("info",(ok?"✓ Correcto":"✗ No coincide")+" · Esperado: "+String(test.expected).replaceAll("\n"," | "));
        }
        send("info",correct+" de "+opts.tests.length+" casos superados.");
        send("grade",correct===opts.tests.length);
        send("done");
        return;
      }
      const stdout=[];
      py.setStdout({batched:v=>{ if(stdout.length<1000){stdout.push(text(v));send("line",text(v));} }});
      py.setStderr({batched:v=>send("stderr",text(v))});
      const inputLines=String(opts.stdin??"").replace(/\r\n/g,"\n").split("\n");
      let inputIndex=0;
      py.setStdin({stdin:()=>inputIndex<inputLines.length?inputLines[inputIndex++]:null});
      await py.loadPackagesFromImports(code);
      const session=py.toPy({});
      try{
        if(trace){
          session.set("_studio_source",code);
          const frames=await py.runPythonAsync(`import sys, json
_studio_frames = []
_studio_env = {"__name__": "__main__"}
def _studio_trace(frame, event, arg):
    if frame.f_code.co_filename != "<studio>":
        return None
    if event in ("line","return") and len(_studio_frames) < 180:
        values = {}
        for name, value in frame.f_locals.items():
            if not name.startswith("__"):
                try:
                    values[name] = repr(value)[:240]
                except Exception:
                    values[name] = "<valor>"
                if len(values) >= 40:
                    break
        _studio_frames.append({"line":frame.f_lineno,"event":event,"scope":frame.f_code.co_name,"variables":values})
    return _studio_trace
try:
    sys.settrace(_studio_trace)
    exec(compile(_studio_source, "<studio>", "exec"), _studio_env)
finally:
    sys.settrace(None)
json.dumps(_studio_frames)`,{globals:session});
          send("trace",JSON.parse(frames));
        }else{
          const result=await py.runPythonAsync(code,{globals:session});
          if(result!==undefined&&result!==null){
            try{send("value",text(result));}
            finally{if(typeof result?.destroy==="function")result.destroy();}
          }
        }
        if(check){
          const actual=stdout.join("\n"),ok=sameOutput(actual,expected);
          if(!ok)send("detail",comparePython(actual,expected));
          send("grade",ok);
        }
      }finally{session.destroy();}
    }else{throw new Error("Lenguaje no compatible con este motor.");}
    send("done");
  }catch(error){send("error",text(error?.message??error));}
};

