import {courses,schema,setup} from "./courses.js?v=c8912-1";
import {mountSimulator} from "./simulators.js";
import {initStudyUI,makeCurriculumFilter} from "./study-ui.js?v=comfort-1";
import {highlighted} from "./code-highlight.js?v=comfort-1";
const $=id=>document.getElementById(id);
const PREFIX="ingenieria.academy.v2.";
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(PREFIX+key))??fallback;}catch{return fallback;}};
const write=(key,value)=>{try{localStorage.setItem(PREFIX+key,JSON.stringify(value));return true;}catch{return false;}};
let progress=read("progress",{}), drafts=read("drafts",{}), current=read("current",{}), active="r", lesson, mode="learn", busy=false, worker=null, rRuntime=null, runId=0, timer=null, traceFrames=[], traceIndex=0, traceSource="", grade=null;
const tabs=[...document.querySelectorAll("#tabs [data-lang]")], modeTabs=[...document.querySelectorAll(".content-tabs [data-mode]")];
const initialQuery=new URLSearchParams(location.search);
const initial=initialQuery.get("lang");if(Object.hasOwn(courses,initial))active=initial;else if(Object.hasOwn(courses,current.lang))active=current.lang;
const getCourse=()=>courses[active];
const getIndex=()=>getCourse().lessons.indexOf(lesson);
const curriculumFilter=makeCurriculumFilter({
  container:$("lesson-list"),input:$("lesson-search"),status:$("search-status"),
  itemSelector:".lesson-button",groupSelector:".unit-section,.week-section",
  pendingButton:$("pending-filter"),isDone:item=>!!progress[item.dataset.id],clearButton:$("clear-search")
});
function setDrawer(open,restoreFocus=false){
  $("sidebar").classList.toggle("open",open);
  $("mobile-menu").setAttribute("aria-expanded",String(open));
  $("sidebar-backdrop").hidden=!open;
  $("main").inert=open;
  if(open)$("close-sidebar").focus();
  else if(restoreFocus)$("mobile-menu").focus();
}
function syncLocation(){
  const url=new URL(location.href);
  url.searchParams.set("lang",active);
  if(lesson)url.searchParams.set("lesson",lesson.id);
  if(mode!=="learn")url.searchParams.set("mode",mode);else url.searchParams.delete("mode");
  try{history.replaceState(null,"",url.href);}catch{}
}
function saveDraft(){
  if(!lesson)return;drafts[lesson.id]=$("code").value;
  $("save-state").textContent=write("drafts",drafts)?"Borrador guardado localmente":"Guardado local no disponible";
}
function updateProgress(){
  const all=getCourse().lessons,count=all.filter(l=>progress[l.id]).length,pct=Math.round(count/all.length*100);
  $("progress-bar").style.width=pct+"%";$("progress-track").setAttribute("aria-valuenow",String(pct));$("progress-text").textContent=count+" de "+all.length+" completadas";$("progress-percent").textContent=pct+"%";
  $("completion").textContent=progress[lesson.id]?"✓ Completada":"Pendiente";
  $("next-completed").hidden=!progress[lesson.id]||getIndex()===all.length-1;
  for(const b of $("lesson-list").querySelectorAll("button")){const done=!!progress[b.dataset.id];b.classList.toggle("complete",done);b.querySelector(".lesson-dot").textContent=done?"✓":String(all.findIndex(l=>l.id===b.dataset.id)+1);}
  curriculumFilter.refresh();
}
function makeSidebar(){
  const course=getCourse(),nav=$("lesson-list");nav.replaceChildren();let i=0;
  function addLesson(host,l){
    const index=i++,b=document.createElement("button");b.className="lesson-button";b.dataset.id=l.id;
    b.dataset.search=[l.title,l.unit,l.week?"Semana "+l.week:"",l.weekTitle,l.session?"Sesión "+l.session:"",l.sessionTitle].filter(Boolean).join(" ");
    const dot=document.createElement("span");dot.className="lesson-dot";dot.textContent=String(i);
    const label=document.createElement("span");label.className="lesson-name";label.textContent=l.title;
    b.append(dot,label);b.addEventListener("click",()=>select(index));host.append(b);
  }
  function section(parent,label,kind){
    const details=document.createElement("details");details.className=kind;
    const summary=document.createElement("summary");summary.className=kind==="unit-section"?"unit-title":"week-heading";summary.textContent=label;
    details.append(summary);parent.append(details);return details;
  }
  for(const unit of course.units){
    const weekly=unit.lessons.some(l=>Number.isInteger(l.week));
    const host=section(nav,unit.title,"unit-section");
    if(unit.note){const note=document.createElement("p");note.className="unit-note";note.textContent=unit.note;host.append(note);}
    if(!weekly){unit.lessons.forEach(l=>addLesson(host,l));continue;}
    let currentWeek=null,currentSession=null,weekHost=host;
    for(const l of unit.lessons){
      if(l.week!==currentWeek){
        currentWeek=l.week;currentSession=null;
        weekHost=section(host,"Semana "+l.week+" · "+l.weekTitle,"week-section");
      }
      if(l.sessionTitle && (l.session??l.sessionTitle)!==currentSession){
        currentSession=l.session??l.sessionTitle;
        const session=document.createElement("div");session.className="session-heading";
        session.textContent=(l.session?"Sesión "+l.session+" · ":"")+l.sessionTitle;weekHost.append(session);
      }
      addLesson(weekHost,l);
    }
  }
  curriculumFilter.reset();
}
function makeTable(columns,rows){
  const wrap=document.createElement("div");wrap.className="table-scroll";const table=document.createElement("table");table.className="data-table";
  const head=table.createTHead().insertRow();for(const col of columns){const th=document.createElement("th");th.scope="col";th.textContent=col;head.append(th);}
  const body=table.createTBody();for(const row of rows){const tr=body.insertRow();for(const v of row)tr.insertCell().textContent=v===null?"NULL":String(v);}
  wrap.append(table);return wrap;
}
function schemaTables(id){
  const host=$(id);host.replaceChildren();for(const t of schema){const div=document.createElement("div");div.className="schema-wrap";const title=document.createElement("h3");title.textContent=t.name;div.append(title,makeTable(t.columns,t.rows));host.append(div);}
}
schemaTables("schema-learn");schemaTables("schema-tables");
function select(index,opts={}){
  if(busy)stop("Ejecución detenida al cambiar de lección.");
  saveDraft();
  const c=getCourse();
  lesson=c.lessons[Math.max(0,Math.min(index,c.lessons.length-1))];
  current={...current,lang:active,[active]:lesson.id};write("current",current);
  for(const tab of tabs){const yes=tab.dataset.lang===active;tab.setAttribute("aria-selected",String(yes));tab.id="tab-"+tab.dataset.lang;tab.tabIndex=yes?0:-1;}
  $("main").setAttribute("aria-labelledby","tab-"+active);
  for(const tab of tabs)tab.setAttribute("aria-controls","main");
  $("course-name").textContent=c.short;$("breadcrumb").textContent=c.name+(lesson.week?" / Semana "+lesson.week+(lesson.session?" / Sesión "+lesson.session:""):" / Lección "+(getIndex()+1)+" de "+c.lessons.length);
  $("unit-heading").textContent=lesson.unit+(lesson.week?" · Semana "+lesson.week:"");$("lesson-title").textContent=lesson.title;$("course-intro").textContent=(lesson.sessionTitle?lesson.sessionTitle+". ":"")+c.intro;
  $("prev").disabled=getIndex()===0;$("next").disabled=getIndex()===c.lessons.length-1;
  $("theory").textContent=lesson.theory;$("example-file").textContent=c.file;$("example-code").innerHTML=highlighted(lesson.example||"",active);$("task-preview").textContent=lesson.task;
  $("source").replaceChildren();if(c.source){$("source").append(document.createTextNode(c.source+" "));if(c.sourceUrl){const a=document.createElement("a");a.href=c.sourceUrl;a.target="_blank";a.rel="noopener";a.textContent="Consultar referencia ↗";$("source").append(a);}}
  $("schema-details").hidden=$("schema-practice").hidden=active!=="sql";$("schema-details").open=false;$("schema-practice").open=false;
  const isQuiz=Array.isArray(lesson.quiz), hasTests=Array.isArray(lesson.tests)&&lesson.tests.length>0;
  $("example-callout").hidden=$("example-header").hidden=$("example-code").hidden=isQuiz||hasTests;
  $("start-practice").textContent=isQuiz?"Empezar evaluación →":"Empezar práctica →";
  $("practice-task").hidden=$("practice-workbench").hidden=$("editor-help").hidden=isQuiz;
  $("quiz-panel").hidden=!isQuiz;
  for(const id of ["python-reference-learn","python-reference-practice"]){
    const details=$(id);if(!details)continue;details.hidden=active!=="python"||isQuiz;details.open=false;
    const host=$(id+"-body");host.replaceChildren();
    if(!details.hidden && hasTests){
      const title=document.createElement("h3");title.textContent="Casos de prueba";
      const note=document.createElement("p");note.textContent="Cada ↵ representa una nueva línea. Comprobar ejecuta los "+lesson.tests.length+" casos y exige que todos coincidan.";
      host.append(title,makeTable(["Caso","Entrada","Salida esperada"],lesson.tests.map((t,i)=>[i+1,String(t.stdin).replaceAll("\n"," ↵ "),String(t.expected).replaceAll("\n"," ↵ ")])),note);
    }else if(!details.hidden){
      if(Object.hasOwn(lesson,"stdin")){
        const title=document.createElement("h3");title.textContent="Entrada de prueba";
        const pre=document.createElement("pre");pre.className="reference-output";pre.textContent=lesson.stdin;host.append(title,pre);
      }
      const title=document.createElement("h3");title.textContent="Salida esperada";
      const pre=document.createElement("pre");pre.className="reference-output";pre.textContent=String(lesson.expected);
      const note=document.createElement("p");note.textContent="Este es el resultado del reto. Usa el editor para obtenerlo sin copiar la solución; la comprobación acepta valores numéricos equivalentes.";
      host.append(title,pre,note);
    }
  }
  $("python-input").hidden=active!=="python"||isQuiz;
  $("python-input").open=Object.hasOwn(lesson,"stdin");
  $("stdin").value=lesson.stdin??"";
  if(isQuiz)mountQuiz();
  $("task").textContent=lesson.task;
  $("instructions").textContent=active==="sql"?"La base de práctica se restaura al ejecutar. Comprobar compara el resultado o el estado de la tabla con el objetivo.":active==="r"?"Completa el código para que la variable numérica resultado contenga tu respuesta. Puedes comprobar el código o responder con el valor calculado.":active==="python"?"Completa el programa e imprime solo el resultado solicitado. Comprobar evalúa la salida real de Python.":"Usa el editor para preparar tu archivo .do. Comprueba el concepto con la respuesta de abajo; no se ejecuta el programa propietario.";
  $("hint-box").hidden=true;$("hint").textContent="Ver pista";$("solution").textContent="Mostrar solución";
  $("file-name").textContent=c.file;$("code").value=drafts[lesson.id]??(active==="stata"?lesson.example:lesson.starter);paint();
  $("runtime-note").textContent=active==="sql"?"SQLite · base de datos de práctica nueva por ejecución":active==="r"?"webR · ejecución real cuando el motor carga":active==="python"?"Pyodide · ejecución local de Python":"Stata · exporta tu .do para ejecutarlo en una instalación con licencia";
  $("trace").hidden=active!=="python";$("run").hidden=$("check").hidden=active==="stata";
  $("trace-panel").hidden=true;traceFrames=[];resetOutput();hideFeedback();
  $("answer-form").hidden=!["r","stata"].includes(active);$("answer-input").value="";
  $("answer-help").textContent=active==="r"?"Alternativa al motor: valida el resultado numérico (para probabilidades, usa 0 a 1). Usa punto o coma decimal.":"Responde al reto de interpretación o sintaxis.";
  $("choice-list").replaceChildren();$("answer-input").hidden=!!lesson.choice;
  if(lesson.choice){for(const value of lesson.choice){const label=document.createElement("label");label.className="choice-label";const input=document.createElement("input");input.type="radio";input.name="answer-option";input.value=value;label.append(input,document.createTextNode(value));$("choice-list").append(label);}}
  $("sim-tab").hidden=!lesson.lab;
  $("free-lab").href="./lab.html?lang="+active;
  for(const b of $("lesson-list").querySelectorAll("button")){const yes=b.dataset.id===lesson.id;b.classList.toggle("active",yes);if(yes){b.setAttribute("aria-current","step");for(let p=b.parentElement;p&&p!==$("lesson-list");p=p.parentElement)if(p.tagName==="DETAILS")p.open=true;}else b.removeAttribute("aria-current");}
  updateProgress();setMode(opts.mode??"learn");
  requestAnimationFrame(()=>{const nav=$("lesson-list"),b=nav.querySelector(".lesson-button.active");if(b&&!b.hidden&&nav.clientHeight){const outer=nav.getBoundingClientRect(),inner=b.getBoundingClientRect();if(inner.top<outer.top)nav.scrollTop+=inner.top-outer.top-10;else if(inner.bottom>outer.bottom)nav.scrollTop+=inner.bottom-outer.bottom+10;}});if(opts.scroll!==false){const wasOpen=$("sidebar").classList.contains("open");setDrawer(false);window.scrollTo(0,0);if(wasOpen)$("main").focus({preventScroll:true});}
}
function switchCourse(lang){
 if(!Object.hasOwn(courses,lang))return;
 if(busy)stop("Ejecución detenida al cambiar de curso.");
 saveDraft();lesson=null;active=lang;makeSidebar();const index=getCourse().lessons.findIndex(l=>l.id===current[lang]);select(index<0?0:index);
}
function setMode(next){
 if(!["learn","practice","sim"].includes(next)||next==="sim"&&!lesson.lab)next="learn";
 mode=next;
 for(const b of modeTabs){const yes=b.dataset.mode===mode;b.setAttribute("aria-selected",String(yes));b.tabIndex=yes?0:-1;}
 for(const m of ["learn","practice","sim"])$(m+"-panel").hidden=m!==mode;
 if(mode==="sim")mountSimulator(lesson.lab,active);
 syncLocation();
}
function mountQuiz(){
 const questions=lesson.quiz,host=$("quiz-questions");host.replaceChildren();
 $("quiz-desc").textContent=questions.length+" preguntas · objetivo de práctica: 70 % · sin límite de intentos";
 $("quiz-score").textContent="";$("quiz-submit").disabled=false;$("quiz-retry").hidden=true;
 questions.forEach((q,i)=>{
   const field=document.createElement("fieldset");field.className="quiz-question";
   const legend=document.createElement("legend");legend.textContent=(i+1)+". "+q.prompt;field.append(legend);
   if(q.code){const pre=document.createElement("pre");pre.className="quiz-code";pre.textContent=q.code;field.append(pre);}
   q.options.forEach((option,j)=>{
     const label=document.createElement("label");label.className="choice-label";
     const input=document.createElement("input");input.type="radio";input.name="q-"+i;input.value=String(j);input.required=true;
     label.append(input,document.createTextNode(option));field.append(label);
   });
   const explanation=document.createElement("p");explanation.className="quiz-explanation";explanation.hidden=true;field.append(explanation);host.append(field);
 });
}
$("quiz-panel").addEventListener("submit",event=>{
 event.preventDefault();if(!lesson.quiz||$("quiz-submit").disabled)return;
 let correct=0;const questions=lesson.quiz;
 for(const [i,field] of Array.from($("quiz-questions").children).entries()){
   const selected=field.querySelector("input:checked");if(!selected)return;
   const q=questions[i],ok=Number(selected.value)===q.answer;if(ok)correct++;
   field.classList.add(ok?"quiz-correct":"quiz-incorrect");
   for(const input of field.querySelectorAll("input")){input.disabled=true;if(Number(input.value)===q.answer)input.parentElement.classList.add("correct-option");}
   const explanation=field.querySelector(".quiz-explanation");explanation.hidden=false;explanation.textContent=(ok?"Correcto. ":"Respuesta: "+q.options[q.answer]+". ")+q.explanation;
 }
 const pct=Math.round(100*correct/questions.length),passed=correct/questions.length>=0.7;
 $("quiz-score").textContent=correct+" de "+questions.length+" respuestas correctas ("+pct+" %). "+(passed?"Objetivo alcanzado.":"Repasa las explicaciones y vuelve a intentarlo.");
 $("quiz-submit").disabled=true;$("quiz-retry").hidden=false;if(passed)pass();else showFeedback(false,"Sigue practicando: puedes repetir la evaluación.");
});
$("quiz-retry").addEventListener("click",()=>{mountQuiz();hideFeedback();});
function paint(){
 const code=$("code"),highlight=$("highlight"),lineCount=code.value.split("\n").length;
 $("gutter").textContent=Array.from({length:lineCount},(_,i)=>i+1).join("\n");
 highlight.innerHTML=highlighted(code.value,active);
 $("line-pos").textContent="Línea "+code.value.slice(0,code.selectionStart).split("\n").length;
 highlight.scrollTop=code.scrollTop;highlight.scrollLeft=code.scrollLeft;$("gutter").scrollTop=code.scrollTop;
}
function hideFeedback(){$("feedback").hidden=true;}
function showFeedback(ok,msg){
 $("feedback").hidden=false;$("feedback").className="feedback"+(ok?"":" bad");$("feedback").textContent=msg;
}
function pass(){
 progress[lesson.id]=true;const saved=write("progress",progress);updateProgress();showFeedback(true,"¡Correcto! Lección completada."+(saved?" Tu progreso se guardó en este navegador.":" El progreso no pudo guardarse de forma permanente."));
}
function fail(){showFeedback(false,"Aún no coincide con el objetivo. Revisa el resultado, consulta la pista e inténtalo de nuevo.");}
function resetOutput(){
 const out=$("output");out.replaceChildren();const empty=document.createElement("div");empty.className="empty-output";const mark=document.createElement("span");mark.textContent="›_";const p=document.createElement("p");p.textContent=active==="stata"?"Editor de archivos .do. Valida el concepto en el ejercicio inferior.":"Ejecuta tu código para ver los resultados.";empty.append(mark,p);out.append(empty);
 $("status").textContent="Listo";$("status").className="";$("duration").textContent="";
}
let lines=0;
function appendOutput(kind,data){
 const host=$("output");if(lines===0)host.replaceChildren();if(lines++>1000)return;
 if(kind==="table"){
   host.append(makeTable(data.columns,data.values));const n=document.createElement("div");n.className="output-line info";n.textContent=data.total+" filas"+(data.total>data.values.length?" (mostrando "+data.values.length+")":"");host.append(n);
 }else if(kind==="plot"){
   const canvas=document.createElement("canvas");canvas.width=data.width;canvas.height=data.height;canvas.getContext("2d").drawImage(data,0,0);canvas.setAttribute("aria-label","Gráfico generado por R");host.append(canvas);data.close?.();
 }else{
   const line=document.createElement("div");line.className="output-line "+(kind==="error"||kind==="stderr"?"error":kind==="info"?"info":kind==="value"?"value":"");line.textContent=String(data).slice(0,16000);host.append(line);
 }
 host.scrollTop=host.scrollHeight;
}
let started=0;
function setBusy(val){
 busy=val;$("run").textContent=val?"■ Detener":"▶ Ejecutar";$("check").disabled=val;$("trace").disabled=val;$("clean").disabled=val;
}
function stop(message="Ejecución detenida."){
  ++runId;clearTimeout(timer);
  if(worker){worker.terminate();worker=null;}
  if(rRuntime){try{rRuntime.close();}catch{}rRuntime=null;}
  if(busy)appendOutput("info",message);setBusy(false);$("status").textContent="Detenido";$("status").className="";
}
function finish(id,error){
  if(id!==runId||!busy)return;
  clearTimeout(timer);setBusy(false);$("duration").textContent=((performance.now()-started)/1000).toFixed(1)+" s";
  $("status").textContent=error?"Error":"Completado";$("status").className=error?"bad":"good";
  if(error){appendOutput("error",error);showFeedback(false,"No se pudo finalizar la ejecución. Revisa el mensaje de la consola y la conexión al motor.");}
  else if(lines===0)appendOutput("info","Ejecución completada sin salida.");
  if(!error&&grade!==null)(grade?pass:fail)();
}
async function runR(id,source,check,expected){
 let shelter,engine;
 const valid=()=>busy&&id===runId;
 try{
  if(!rRuntime){
   appendOutput("info","Preparando R… La primera carga descarga webR.");
   const {WebR}=await import("https://webr.r-wasm.org/latest/webr.mjs");
   if(!valid())return;engine=new WebR();rRuntime=engine;await engine.init();
  }else engine=rRuntime;
  if(!valid())return;shelter=await new engine.Shelter();if(!valid())return;
  // An isolated evaluation environment prevents an earlier answer from passing by accident.
  const env=await shelter.evalR("new.env(parent=globalenv())");
  const capture=await shelter.captureR(source,{env});
  if(!valid()){capture.images?.forEach(i=>i.close?.());return;}
  let rError=false;
  for(const item of capture.output){const type=item.type;if(type==="stdout")appendOutput("line",item.data);else if(type==="stderr")appendOutput("stderr",item.data);else if(type==="error"){rError=true;appendOutput("error",String(item.data?.message??item.data));}else appendOutput("info",typeof item.data==="string"?item.data:type);}
  for(const img of capture.images??[])appendOutput("plot",img);
  if(rError)throw new Error("R notificó un error durante la evaluación.");
  if(check){
    const result=await shelter.evalR('if (exists("resultado", inherits=FALSE) && is.numeric(resultado) && length(resultado)==1 && is.finite(resultado)) as.numeric(resultado) else NA_real_', {env});
    const js=await result.toJs();const actual=js.values?.[0];
    if(!valid())return;
    grade=typeof actual==="number"&&Number.isFinite(actual)&&Math.abs(actual-expected)<=Math.max(1e-5,Math.abs(expected)*1e-5);
    if(typeof actual==="number"&&Number.isFinite(actual))appendOutput("value","resultado = "+actual);
    else appendOutput("info","Define resultado como un único valor numérico finito.");
  }
  finish(id);
 }catch(e){if(valid()){if(!shelter){try{engine?.close();}catch{}rRuntime=null;}finish(id,e?.message??String(e));}}
 finally{if(shelter&&id===runId){try{await shelter.purge();}catch{}}}
}
function run({check=false,trace=false}={}){
 if(busy){stop();return;}if(active==="stata")return;
 const source=$("code").value;if(!source.trim()){showFeedback(false,"Escribe código antes de ejecutar.");return;}
 saveDraft();hideFeedback();traceFrames=[];$("trace-panel").hidden=true;grade=null;lines=0;$("output").replaceChildren();
 setBusy(true);$("status").textContent="Ejecutando…";$("status").className="";$("duration").textContent="";started=performance.now();const id=++runId;
 timer=setTimeout(()=>stop("Se alcanzó el límite de 120 segundos. Puedes volver a intentarlo."),120000);
 if(active==="r"){runR(id,source,check,lesson.expected);return;}
 if(active==="python"&&check&&Array.isArray(lesson.tests))appendOutput("info","Comprobando "+lesson.tests.length+" casos de prueba…");
 else if(active==="python"&&check&&Object.hasOwn(lesson,"stdin"))appendOutput("info","Entradas de comprobación: "+lesson.stdin.replaceAll("\n",", "));
 try{
  if(!worker)worker=new Worker(new URL("./lesson-worker.js?v=multi-1",import.meta.url));
  worker.onmessage=({data:{kind,data}})=>{
    if(id!==runId||!busy)return;
    if(kind==="done")finish(id);else if(kind==="error")finish(id,data);else if(kind==="grade")grade=data===true;else if(kind==="trace"){traceFrames=data;traceSource=source;traceIndex=0;renderTrace();}else appendOutput(kind,data);
  };
  worker.onerror=e=>{worker?.terminate();worker=null;finish(id,e.message||"No se pudo cargar el motor. Revisa la conexión.");};
  worker.postMessage({language:active,code:source,check,trace,setup,solution:lesson.solution,verify:lesson.verify,ordered:lesson.ordered===true,expected:lesson.expected,tests:active==="python"?lesson.tests:undefined,stdin:active==="python"?(check&&Object.hasOwn(lesson,"stdin")?lesson.stdin:$("stdin").value):""});
 }catch(e){finish(id,e.message);}
}
function renderTrace(){
 if(!traceFrames.length)return;$("trace-panel").hidden=false;traceIndex=Math.max(0,Math.min(traceIndex,traceFrames.length-1));const frame=traceFrames[traceIndex];
 $("step-count").textContent=(traceIndex+1)+" / "+traceFrames.length;
 $("trace-slider").max=traceFrames.length-1;$("trace-slider").value=traceIndex;
 $("trace-prev").disabled=traceIndex===0;$("trace-next").disabled=traceIndex===traceFrames.length-1;
 const src=traceSource.split("\n")[frame.line-1]??"";
 $("trace-line").textContent=(frame.event==="return"?"Al salir · ":"Antes de ejecutar · ")+"Línea "+frame.line+" · "+frame.scope+"\n"+src;
 const tbody=$("variables").querySelector("tbody");tbody.replaceChildren();
 for(const [k,v] of Object.entries(frame.variables)){const tr=tbody.insertRow();tr.insertCell().textContent=k;tr.insertCell().textContent=v;}
 if(!Object.keys(frame.variables).length){const tr=tbody.insertRow();const cell=tr.insertCell();cell.colSpan=2;cell.textContent="Todavía no hay variables locales.";}
}
function checkAnswer(value){
 if(value==null||!String(value).trim()){showFeedback(false,"Escribe o selecciona una respuesta.");return;}
 let ok;if(typeof lesson.expected==="number"){const actual=Number(String(value).trim().replace(",","."));ok=Number.isFinite(actual)&&Math.abs(actual-lesson.expected)<=Math.max(1e-5,Math.abs(lesson.expected)*1e-5);}
 else ok=String(value).trim().toLowerCase()===String(lesson.expected).trim().toLowerCase();
 (ok?pass:fail)();
}
function download(){
 const url=URL.createObjectURL(new Blob([$("code").value],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download=getCourse().file;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function copy(text,button){
 try{await navigator.clipboard.writeText(text);const old=button.textContent;button.textContent="Copiado";setTimeout(()=>button.textContent=old,1000);}catch{showFeedback(false,"No se pudo copiar. Selecciona el texto y usa copiar.");}
}
for(const t of tabs){t.addEventListener("click",()=>switchCourse(t.dataset.lang));t.addEventListener("keydown",e=>{let i=tabs.indexOf(t);if(e.key==="ArrowRight")i=(i+1)%tabs.length;else if(e.key==="ArrowLeft")i=(i-1+tabs.length)%tabs.length;else return;e.preventDefault();switchCourse(tabs[i].dataset.lang);tabs[i].focus();});}
for(const b of modeTabs){
 b.addEventListener("click",()=>setMode(b.dataset.mode));
 b.addEventListener("keydown",e=>{const visible=modeTabs.filter(t=>!t.hidden);let i=visible.indexOf(b);if(e.key==="ArrowRight")i=(i+1)%visible.length;else if(e.key==="ArrowLeft")i=(i-1+visible.length)%visible.length;else return;e.preventDefault();setMode(visible[i].dataset.mode);visible[i].focus();});
}
$("prev").addEventListener("click",()=>select(getIndex()-1));$("next").addEventListener("click",()=>select(getIndex()+1));$("next-completed").addEventListener("click",()=>select(getIndex()+1));
$("start-practice").addEventListener("click",()=>setMode("practice"));
$("load-example").addEventListener("click",()=>{if($("code").value===lesson.starter||$("code").value===lesson.example||confirm("¿Reemplazar el borrador del reto por el ejemplo?")){$("code").value=lesson.example;saveDraft();paint();}setMode("practice");});
$("hint").addEventListener("click",()=>{const box=$("hint-box");const show=box.hidden||box.dataset.type!=="hint";box.hidden=!show;box.dataset.type="hint";box.textContent=lesson.hint;$("hint").textContent=show?"Ocultar pista":"Ver pista";$("solution").textContent="Mostrar solución";});
$("solution").addEventListener("click",()=>{const box=$("hint-box");const show=box.hidden||box.dataset.type!=="solution";box.hidden=!show;box.dataset.type="solution";box.textContent=(active==="stata"?"Respuesta: "+lesson.expected+"\n\n":"")+lesson.solution;$("solution").textContent=show?"Ocultar solución":"Mostrar solución";$("hint").textContent="Ver pista";});
$("code").addEventListener("input",()=>{paint();saveDraft();});$("code").addEventListener("scroll",paint);$("code").addEventListener("keyup",paint);$("code").addEventListener("click",paint);
$("code").addEventListener("keydown",e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();const c=$("code");c.setRangeText("    ",c.selectionStart,c.selectionEnd,"end");paint();saveDraft();}else if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();run();}});
$("reset-code").addEventListener("click",()=>{if(confirm("¿Restaurar el código inicial de esta lección?")){$("code").value=active==="stata"?lesson.example:lesson.starter;paint();saveDraft();}});
$("copy-code").addEventListener("click",()=>copy($("code").value,$("copy-code")));
$("download-code").addEventListener("click",download);
$("sim-copy").addEventListener("click",()=>copy($("sim-code").textContent,$("sim-copy")));
$("run").addEventListener("click",()=>run());$("check").addEventListener("click",()=>run({check:true}));$("trace").addEventListener("click",()=>run({trace:true}));$("clean").addEventListener("click",()=>{lines=0;resetOutput();hideFeedback();$("trace-panel").hidden=true;});
$("answer-form").addEventListener("submit",e=>{e.preventDefault();checkAnswer(lesson.choice?$("choice-list").querySelector("input:checked")?.value:$("answer-input").value);});
$("trace-prev").addEventListener("click",()=>{traceIndex--;renderTrace();});$("trace-next").addEventListener("click",()=>{traceIndex++;renderTrace();});$("trace-slider").addEventListener("input",e=>{traceIndex=Number(e.target.value);renderTrace();});
$("mobile-menu").addEventListener("click",()=>setDrawer(!$("sidebar").classList.contains("open")));
$("close-sidebar").addEventListener("click",()=>setDrawer(false,true));
$("sidebar-backdrop").addEventListener("click",()=>setDrawer(false,true));
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&$("sidebar").classList.contains("open"))setDrawer(false,true);
});
window.matchMedia("(max-width:900px)").addEventListener("change",event=>{if(!event.matches)setDrawer(false);});
$("clear-progress").addEventListener("click",()=>{if(confirm("¿Eliminar solo el progreso de "+getCourse().name+"? Conservaremos los borradores.")){for(const l of getCourse().lessons)delete progress[l.id];write("progress",progress);updateProgress();hideFeedback();}});
initStudyUI();
switchCourse(active);
const initialLesson=initialQuery.get("lesson");
if(initialLesson){
  const index=getCourse().lessons.findIndex(l=>l.id===initialLesson);
  if(index>=0)select(index,{mode:initialQuery.get("mode")||"learn"});
}

