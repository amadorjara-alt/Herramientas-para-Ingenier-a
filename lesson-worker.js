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
          send("grade",equalSets(actual,desired,ordered));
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
          if(error)send("error",error);
          const ok=!error&&sameOutput(actual,test.expected);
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
        if(check)send("grade",sameOutput(stdout.join("\n"),expected));
      }finally{session.destroy();}
    }else{throw new Error("Lenguaje no compatible con este motor.");}
    send("done");
  }catch(error){send("error",text(error?.message??error));}
};

