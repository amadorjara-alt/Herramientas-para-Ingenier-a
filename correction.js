// Only fixed, public topics reach Stack Exchange. Never use editor text as a query.
const errors = {
  sql: [
    [/no such column/i,"no such column"], [/ambiguous column/i,"ambiguous column"],
    [/no such table/i,"no such table"], [/constraint failed/i,"constraint failed"],
    [/already exists/i,"table already exists"], [/syntax error|incomplete input/i,"syntax error"]
  ],
  python: ["IndentationError","SyntaxError","NameError","TypeError","IndexError","KeyError","ZeroDivisionError","ValueError","EOFError","AttributeError","ModuleNotFoundError"].map(name=>[new RegExp(name+":"),name]),
  r: [[/not found/i,"object not found"],[/non-numeric/i,"non-numeric argument"],[/subscript/i,"subscript out of bounds"],[/unexpected/i,"unexpected symbol"]]
};
const statistics = {
  "r-0-0":"length", "r-0-1":"table", "r-0-2":"mean", "r-0-3":"IQR",
  "r-1-0":"probability", "r-1-1":"Bayes", "r-1-2":"dbinom", "r-1-3":"pbinom",
  "r-1-4":"pnorm", "r-1-5":"rowSums", "r-2-0":"standard error", "r-2-1":"binom.test",
  "r-2-2":"mean", "r-2-3":"chisq.test", "r-2-4":"lm coefficients", "r-2-5":"correlation", "r-2-6":"standard deviation",
  "stata-0-0":"describe", "stata-0-1":"summarize", "stata-0-2":"tabulate", "stata-0-3":"ttest", "stata-0-4":"regress"
};
export function topicFor(lang,lesson,error=""){
  const match=errors[lang]?.find(([test])=>test.test(error));
  if(match)return match[1];
  if(lang==="sql"){
    const topics=["FOREIGN KEY","REFERENCES","CREATE TABLE","ALTER TABLE","DROP TABLE","CREATE VIEW","PRAGMA","LEFT JOIN","JOIN","GROUP BY","IS NULL","ORDER BY","DISTINCT","COUNT","LIKE","BETWEEN","INSERT","UPDATE","DELETE","EXCEPT","WHERE","SELECT"];
    return topics.find(topic=>lesson.solution?.toUpperCase().includes(topic))||"SELECT";
  }
  if(lang==="python"){
    const patterns=[[/\bdef /,"return"],[/\bwhile /,"while"],[/\bfor /,"for range"],[/\bif /,"if else"],[/\binput\(/,"input int"],[/\[/,"list"]];
    return patterns.find(([re])=>re.test(lesson.solution))?.[1]||"print";
  }
  return statistics[lesson.id]||"mean";
}

const spanish={
  "data type":"tipo de dato","PRIMARY KEY":"clave primaria","FOREIGN KEY":"clave foránea",
  "CREATE TABLE":"crear tabla","syntax error":"syntax error","length":"longitud de un vector",
  "mean":"media","standard deviation":"desviación estándar","correlation":"correlación",
  "probability":"probabilidad","list":"listas","for range":"range","input int":"input"
};
const cache=new Map();
let resumeAt=0;
async function search(site,tag,topic,signal){
  const params=new URLSearchParams({site,tagged:tag,accepted:"true",closed:"false",sort:"votes",pagesize:"3"});
  // Prefer questions whose titles name the issue, not incidental matches in a code sample.
  const phrase=site==="es.stackoverflow"?spanish[topic]||topic:topic;
  if(topic==="length"&&site==="stackoverflow")params.set("title","length of a vector");
  else if(["for range","input int","lm coefficients"].includes(phrase))params.set("q",phrase);
  else params.set("title",phrase);
  const url="https://api.stackexchange.com/2.3/search/advanced?"+params;
  const prior=cache.get(url);
  if(prior?.until>Date.now())return prior.items;
  if(Date.now()<resumeAt)throw new Error("backoff");
  const response=await fetch(url,{signal,credentials:"omit",referrerPolicy:"no-referrer"});
  const data=await response.json();
  if(data?.backoff>0)resumeAt=Date.now()+data.backoff*1000;
  if(!response.ok||!Array.isArray(data?.items))throw new Error("unavailable");
  const items=data.items.filter(item=>typeof item?.title==="string"&&Number.isSafeInteger(item.accepted_answer_id)&&item.accepted_answer_id>0).slice(0,3);
  cache.set(url,{items,until:Date.now()+600000});
  return items;
}

// Decode title punctuation without passing any remote markup into the DOM.
function plain(s){
  const entities={amp:"&",quot:'"',apos:"'",lt:"<",gt:">",nbsp:" "};
  return String(s).replace(/&(amp|quot|apos|lt|gt|nbsp|#\d{1,7});/g,(raw,key)=>{
    if(key[0]!=="#")return entities[key];
    const n=Number(key.slice(1));
    return n>=32&&n<=0x10ffff?String.fromCodePoint(n):raw;
  });
}
function caseLink(item,site){
  const row=document.createElement("li"),link=document.createElement("a"),by=document.createElement("small");
  link.href="https://"+site+".com/a/"+item.accepted_answer_id;
  link.rel="noopener noreferrer";
  link.target="_blank";
  link.textContent=plain(item.title)+" ↗";
  by.textContent="Pregunta de "+plain(item.owner?.display_name||"la comunidad")+" · Stack Overflow"+(site==="es.stackoverflow"?" en español":" en inglés");
  row.append(link,by);
  return row;
}

export function createCorrection(panel){
  const get=id=>panel.querySelector("#"+id);
  const edit=get("edit-attempt"),find=get("find-cases"),list=get("case-list"),status=get("case-status");
  let request;
  function reset(){
    request?.abort();
    request=null;
    panel.hidden=status.hidden=list.hidden=true;
    list.replaceChildren();
    find.disabled=false;
    find.setAttribute("aria-expanded","false");
    find.textContent="Buscar casos resueltos";
    edit.onclick=find.onclick=null;
  }
  function show({lang,topic,tip,label,onEdit}){
    reset();
    get("correction-tip").textContent=tip;
    edit.textContent=label;
    edit.onclick=onEdit;
    const tag=lang==="sql"?"sqlite":lang;
    get("case-note").textContent="Stack Overflow · "+tag+" · "+(spanish[topic]||topic)+". Solo se envía el tema de consulta.";
    panel.hidden=false;
    find.onclick=async()=>{
      if(list.childElementCount){
        list.hidden=!list.hidden;
        status.hidden=list.hidden;
        find.textContent=list.hidden?"Ver casos resueltos":"Ocultar casos";
        find.setAttribute("aria-expanded",String(!list.hidden));
        return;
      }
      const controller=new AbortController();
      request=controller;
      const timer=setTimeout(()=>controller.abort(),9000);
      find.disabled=true;
      status.hidden=false;
      status.textContent="Buscando preguntas con respuesta aceptada…";
      try{
        let site=lang==="stata"?"stackoverflow":"es.stackoverflow";
        let items=await search(site,tag,topic,controller.signal);
        if(!items.length&&site==="es.stackoverflow"&&!controller.signal.aborted){
          site="stackoverflow";
          items=await search(site,tag,topic,controller.signal);
        }
        if(request!==controller)return;
        list.replaceChildren(...items.map(item=>caseLink(item,site)));
        list.hidden=!items.length;
        status.textContent=items.length?"Casos relacionados · Cada enlace abre la respuesta aceptada.":"No hay casos resueltos para este tema. Puedes seguir con la recomendación anterior.";
        find.textContent=items.length?"Ocultar casos":"Sin resultados";
        find.disabled=!items.length;
        find.setAttribute("aria-expanded",String(!list.hidden));
        if(items.length&&panel.getBoundingClientRect().height<innerHeight*0.8)panel.scrollIntoView({block:"nearest"});
      }catch{
        if(request!==controller)return;
        status.textContent="No se pudo consultar Stack Overflow. La corrección local sigue disponible.";
        find.disabled=false;
        find.textContent="Reintentar búsqueda";
      }finally{clearTimeout(timer);}
    };
  }
  return {show,reset};
}
