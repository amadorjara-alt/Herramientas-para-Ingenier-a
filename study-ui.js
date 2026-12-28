// Shared, local-only study preferences and curriculum search.
const PREFS_KEY="ingenieria.study.preferences.v1";
const defaults={theme:"dark",reading:16,code:14};
const allowed={theme:["system","light","dark"],reading:[14,16,18,20],code:[12,14,16,18,20]};
const getPrefs=()=>{
  try {
    const raw=JSON.parse(localStorage.getItem(PREFS_KEY)||"{}");
    if(!raw.navy)raw.theme="dark";
    return Object.fromEntries(Object.entries(defaults).map(([key,value])=>[key,allowed[key].includes(raw[key])?raw[key]:value]));
  }catch{return {...defaults};}
};
let prefs=getPrefs();
const root=document.documentElement;
const media=window.matchMedia("(prefers-color-scheme: dark)");
function apply(){
  root.dataset.theme=prefs.theme==="system"?(media.matches?"dark":"light"):prefs.theme;
  root.style.setProperty("--reading-size",prefs.reading+"px");
  root.style.setProperty("--code-size",prefs.code+"px");
  for(const button of document.querySelectorAll("[data-theme-choice]")){
    const yes=button.dataset.themeChoice===prefs.theme;
    button.setAttribute("aria-pressed",String(yes));
  }
  for(const key of ["reading","code"]){
    const value=document.querySelector("[data-size-value='"+key+"']");
    if(value)value.textContent=prefs[key]+" px";
    for(const button of document.querySelectorAll("[data-size-key='"+key+"']")){
      button.disabled=allowed[key].indexOf(prefs[key])+Number(button.dataset.step)<0||allowed[key].indexOf(prefs[key])+Number(button.dataset.step)>=allowed[key].length;
    }
  }
  try{localStorage.setItem(PREFS_KEY,JSON.stringify({...prefs,navy:true}));}catch{}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",root.dataset.theme==="dark"?"#0c192d":"#ffffff");
}
export function initStudyUI(){
  const focusButton=document.getElementById("focus-toggle"),settings=document.getElementById("study-settings");
  function toggleFocus(force){
    const on=typeof force==="boolean"?force:root.dataset.focus!=="true";
    root.dataset.focus=String(on);
    focusButton?.setAttribute("aria-pressed",String(on));
    const label=focusButton?.querySelector("[data-focus-text]");
    if(label)label.textContent=on?"Salir de concentración":"Concentración";
    const sidebar=document.getElementById("sidebar");
    sidebar?.classList.remove("open");
    document.getElementById("mobile-menu")?.setAttribute("aria-expanded","false");
    const backdrop=document.getElementById("sidebar-backdrop");
    if(backdrop)backdrop.hidden=true;
    document.getElementById("main")?.removeAttribute("inert");
  }
  focusButton?.addEventListener("click",()=>toggleFocus());
  for(const button of document.querySelectorAll("[data-theme-choice]")){
    button.addEventListener("click",()=>{prefs.theme=button.dataset.themeChoice;apply();});
  }
  for(const button of document.querySelectorAll("[data-size-key]")){
    button.addEventListener("click",()=>{
      const key=button.dataset.sizeKey,values=allowed[key];
      const index=values.indexOf(prefs[key])+Number(button.dataset.step);
      if(index>=0&&index<values.length){prefs[key]=values[index];apply();}
    });
  }
  document.getElementById("reset-study")?.addEventListener("click",()=>{prefs={...defaults};apply();});
  media.addEventListener?.("change",()=>{if(prefs.theme==="system")apply();});
  window.addEventListener("storage",e=>{if(e.key===PREFS_KEY){prefs=getPrefs();apply();}});
  document.addEventListener("click",e=>{if(settings?.open&&!settings.contains(e.target))settings.open=false;});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      if(settings?.open){settings.open=false;settings.querySelector("summary")?.focus();}
      else if(root.dataset.focus==="true"){toggleFocus(false);focusButton?.focus();}
    }
  });
  apply();
}
const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export function makeCurriculumFilter({container,input,status,itemSelector,groupSelector,pendingButton,isDone,clearButton}){
  let snapshot=null,pending=false;
  function filter(){
    const terms=normalize(input.value).split(/\s+/).filter(Boolean);
    const active=terms.length>0||pending;
    const items=[...container.querySelectorAll(itemSelector)];
    const groups=[...container.querySelectorAll(groupSelector)];
    if(active&&!snapshot)snapshot=new Map(groups.map(g=>[g,g.open]));
    let shown=0;
    for(const item of items){
      const text=normalize(item.dataset.search||item.textContent);
      const matches=terms.every(t=>text.includes(t))&&(!pending||!isDone?.(item));
      item.hidden=!matches;
      if(matches)shown++;
    }
    for(const group of groups.reverse()){
      const matches=[...group.querySelectorAll(itemSelector)].some(item=>!item.hidden);
      group.hidden=active&&!matches;
      if(active&&matches)group.open=true;
      if(!active&&snapshot?.has(group))group.open=snapshot.get(group);
    }
    if(!active){
      if(snapshot){
        const selected=container.querySelector(itemSelector+".active");
        for(let element=selected?.parentElement;element&&element!==container;element=element.parentElement){
          if(element.tagName==="DETAILS")element.open=true;
        }
      }
      snapshot=null;
    }
    // Hide session captions when all associated exercises are filtered.
    for(const heading of container.querySelectorAll(".session-heading,.lab-session")){
      let next=heading.nextElementSibling,visible=false;
      while(next&&!next.matches(".session-heading,.lab-session,details")){
        if(next.matches(itemSelector)&&!next.hidden)visible=true;
        next=next.nextElementSibling;
      }
      heading.hidden=active&&!visible;
    }
    if(clearButton)clearButton.hidden=!active;
    if(status)status.textContent=active?(shown?shown+" de "+items.length+" resultados":"Sin coincidencias. Prueba otro término."):"";
  }
  input.addEventListener("input",filter);
  pendingButton?.addEventListener("click",()=>{
    pending=!pending;pendingButton.setAttribute("aria-pressed",String(pending));filter();
  });
  clearButton?.addEventListener("click",()=>{
    input.value="";pending=false;pendingButton?.setAttribute("aria-pressed","false");filter();input.focus();
  });
  return {
    refresh:filter,
    reset(){
      input.value="";pending=false;snapshot=null;pendingButton?.setAttribute("aria-pressed","false");filter();
    }
  };
}
