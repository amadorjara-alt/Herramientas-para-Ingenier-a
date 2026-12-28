const chartColor=name=>getComputedStyle(document.documentElement).getPropertyValue(name).trim();
let repaint;
new MutationObserver(()=>repaint?.()).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
const configs={
 normal:{title:"Distribución normal",desc:"Modifica μ, σ y el umbral x. El área sombreada representa P(X ≤ x).",controls:[["mu","Media μ",20,80,50,1],["sd","Desviación σ",2,25,10,1],["x","Valor x",0,100,55,1]]},
 binomial:{title:"Distribución binomial",desc:"Cambia la cantidad de ensayos, la probabilidad de éxito y el número de éxitos que quieres observar.",controls:[["n","Ensayos n",1,30,10,1],["p","Probabilidad p",0,1,.3,.01],["k","Éxitos k",0,30,3,1]]},
 data:{title:"Centro, dispersión y datos atípicos",desc:"Modifica la última medición. Observa cómo un valor extremo afecta la media, la mediana y la desviación muestral.",controls:[["x","Última medición",0,60,20,1]]},
 bayes:{title:"Teorema de Bayes",desc:"Cambia la frecuencia de una falla y la calidad del detector. Observa la probabilidad de falla dada una alarma.",controls:[["p","P(falla)",.01,.5,.03,.01],["s","Sensibilidad",.1,1,.8,.01],["f","Falso positivo",.01,.5,.1,.01]]},
 joint:{title:"Probabilidades conjuntas",desc:"Construye una distribución conjunta a partir de la proporción de A y las probabilidades de B en cada grupo.",controls:[["a","P(A)",.05,.95,.5,.05],["b1","P(B | A)",0,1,.6,.05],["b0","P(B | no A)",0,1,.4,.05]]},
 clt:{title:"Teorema del límite central",desc:"Simula 1 500 medias de muestras de una distribución exponencial con media 1. Aumenta n para reducir la dispersión.",controls:[["n","Tamaño muestral",1,100,15,1]]},
 regression:{title:"Modelo de regresión lineal",desc:"Ajusta el patrón de pendiente y ruido. La recta estimada usa mínimos cuadrados sobre datos ficticios.",controls:[["slope","Pendiente real",-3,5,2,.1],["noise","Ruido",0,6,2,.2]]}
};
const avg=a=>a.reduce((s,v)=>s+v,0)/a.length;
const stdev=a=>Math.sqrt(a.reduce((s,v)=>s+(v-avg(a))**2,0)/(a.length-1));
const fmt=(n,d=3)=>Number.isFinite(n)?Number(n.toFixed(d)).toString():"—";
const prob=n=>(100*n).toFixed(2)+"%";
function cdf(z){
 const t=1/(1+0.2316419*Math.abs(z));
 const a=Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)*(0.31938153*t-0.356563782*t**2+1.781477937*t**3-1.821255978*t**4+1.330274429*t**5);
 return z>=0?1-a:a;
}
function binomial(n,k,p){if(k<0||k>n)return 0;if(p===0)return k===0?1:0;if(p===1)return k===n?1:0;let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return c*p**k*(1-p)**(n-k);}
function rng(seed){let v=seed>>>0;return()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return (v+.5)/4294967296;};}
function baseChart(ctx, ymin,ymax,xmin,xmax,{xlabel="",ylabel=""}={}){
 const W=ctx.canvas.width,H=ctx.canvas.height,L=56,T=20,R=W-24,B=H-45;
 if(ymin===ymax)ymax=ymin+1;
 if(xmin===xmax)xmax=xmin+1;
 const x=v=>L+(v-xmin)/(xmax-xmin)*(R-L),y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 ctx.clearRect(0,0,W,H);ctx.fillStyle=chartColor("--surface-soft");ctx.fillRect(0,0,W,H);
 ctx.font="11px system-ui";ctx.strokeStyle=chartColor("--border");ctx.fillStyle=chartColor("--muted");ctx.lineWidth=1;
 for(let i=0;i<=4;i++){const v=ymin+(ymax-ymin)*i/4,yy=y(v);ctx.beginPath();ctx.moveTo(L,yy);ctx.lineTo(R,yy);ctx.stroke();ctx.textAlign="right";ctx.fillText(fmt(v,2),L-8,yy+4);}
 for(let i=0;i<=5;i++){const v=xmin+(xmax-xmin)*i/5,xx=x(v);ctx.textAlign="center";ctx.fillText(fmt(v,2),xx,B+17);}
 ctx.strokeStyle=chartColor("--border-strong");ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,B);ctx.lineTo(R,B);ctx.stroke();
 ctx.fillStyle=chartColor("--text");ctx.textAlign="center";ctx.fillText(xlabel,(L+R)/2,H-9);ctx.save();ctx.translate(12,(T+B)/2);ctx.rotate(-Math.PI/2);ctx.fillText(ylabel,0,0);ctx.restore();
 return{x,y,L,T,R,B};
}
function bars(ctx,values,labels,mark=-1,ylabel="Valor"){
 const max=Math.max(0.01,...values)*1.18, min=Math.min(0,...values)*1.1;
 const {x,y,B}=baseChart(ctx,min,max,-.5,values.length-.5,{ylabel});
 // replace numeric x ticks with category labels
 ctx.fillStyle=chartColor("--surface-soft");ctx.fillRect(35,B+2,ctx.canvas.width-35,30);ctx.font="11px system-ui";ctx.textAlign="center";
 const w=(ctx.canvas.width-80)/values.length*.72;
 values.forEach((v,i)=>{ctx.fillStyle=i===mark?"#dd8a39":chartColor("--accent");const yy=y(v),zero=y(0);ctx.fillRect(x(i)-w/2,Math.min(yy,zero),w,Math.max(1,Math.abs(yy-zero)));ctx.fillStyle=chartColor("--text");if(values.length<13||i%Math.ceil(values.length/10)===0)ctx.fillText(labels[i],x(i),B+18);});
}
function line(ctx,points,scale,color=chartColor("--accent"),width=2.8){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(scale.x(x),scale.y(y)):ctx.moveTo(scale.x(x),scale.y(y)));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
function render(kind,p,ctx){
  if(kind==="normal"){
    const {mu,sd,x}=p, z=(x-mu)/sd, f=t=>Math.exp(-.5*((t-mu)/sd)**2)/(sd*Math.sqrt(2*Math.PI));
    const min=Math.min(mu-4*sd,x-1),max=Math.max(mu+4*sd,x+1);
    const scale=baseChart(ctx,0,f(mu)*1.15,min,max,{xlabel:"Medición X",ylabel:"Densidad"});
    const pts=Array.from({length:241},(_,i)=>{const u=min+(max-min)*i/240;return[u,f(u)];});
    const end=Math.min(max,Math.max(min,x));ctx.fillStyle=chartColor("--accent-soft");ctx.beginPath();ctx.moveTo(scale.x(min),scale.B);
    for(const [u,v] of pts)if(u<=end)ctx.lineTo(scale.x(u),scale.y(v));ctx.lineTo(scale.x(end),scale.y(f(end)));ctx.lineTo(scale.x(end),scale.B);ctx.closePath();ctx.fill();line(ctx,pts,scale);
    ctx.strokeStyle="#d28337";ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(scale.x(x),scale.T);ctx.lineTo(scale.x(x),scale.B);ctx.stroke();ctx.setLineDash([]);
    return{stats:[["Probabilidad acumulada",prob(cdf(z))],["Puntuación Z",fmt(z)],["Varianza",fmt(sd*sd)]],code:`pnorm(${x}, mean = ${mu}, sd = ${sd})\n# ≈ ${cdf(z).toFixed(6)}`};
  }
  if(kind==="binomial"){
    const n=p.n,k=Math.min(p.k,n),q=p.p, values=Array.from({length:n+1},(_,i)=>binomial(n,i,q));bars(ctx,values,values.map((_,i)=>i),k,"Probabilidad");
    return{stats:[["P(X = "+k+")",prob(values[k])],["P(X ≤ "+k+")",prob(values.slice(0,k+1).reduce((s,v)=>s+v,0))],["Media",fmt(n*q)]],code:`dbinom(${k}, size = ${n}, prob = ${q})\npbinom(${k}, size = ${n}, prob = ${q})`};
  }
  if(kind==="data"){
    const data=[10,12,14,16,p.x],sort=[...data].sort((a,b)=>a-b);bars(ctx,data,data.map((_,i)=>"M"+(i+1)),4);
    return{stats:[["Media",fmt(avg(data))],["Mediana",fmt(sort[2])],["Desviación muestral",fmt(stdev(data))]],code:`x <- c(${data.join(", ")})\nmean(x)\nmedian(x)\nsd(x)`};
  }
  if(kind==="bayes"){
    const {p:q,s,f}=p, real=q*s, falseAlarm=(1-q)*f, posterior=real/(real+falseAlarm);
    bars(ctx,[real,falseAlarm,posterior],["Falla y alarma","Sin falla y alarma","Falla | alarma"],2,"Probabilidad");
    return{stats:[["P(alarma)",prob(real+falseAlarm)],["P(falla | alarma)",prob(posterior)],["P(falla)",prob(q)]],code:`p <- ${q}\ns <- ${s}\nf <- ${f}\ns*p / (s*p + f*(1-p))`};
  }
  if(kind==="joint"){
    const {a,b1,b0}=p, v=[a*b1,a*(1-b1),(1-a)*b0,(1-a)*(1-b0)];bars(ctx,v,["A y B","A y no B","no A y B","no A y no B"],-1,"Probabilidad");
    return{stats:[["P(A)",prob(a)],["P(B)",prob(v[0]+v[2])],["P(A ∩ B)",prob(v[0])]],code:`p <- matrix(c(${v.map(x=>fmt(x,4)).join(", ")}), nrow=2, byrow=TRUE)\nrowSums(p)\ncolSums(p)`};
  }
  if(kind==="clt"){
    const n=p.n,random=rng(32),data=Array.from({length:1500},()=>{let sum=0;for(let i=0;i<n;i++)sum+=-Math.log(random());return sum/n;});
    const max=Math.max(1.1,...data),min=0,bins=24,counts=Array(bins).fill(0);for(const v of data)counts[Math.min(bins-1,Math.floor((v-min)/(max-min)*bins))]++;
    bars(ctx,counts,counts.map((_,i)=>fmt(min+(max-min)*(i+.5)/bins,2)),-1,"Frecuencia");
    return{stats:[["Media simulada",fmt(avg(data))],["Desv. simulada",fmt(stdev(data))],["Error estándar teórico",fmt(1/Math.sqrt(n))]],code:`set.seed(32)\nmedias <- replicate(1500, mean(rexp(${n})))\nhist(medias)\n1 / sqrt(${n})`};
  }
  if(kind==="regression"){
    const random=rng(71), xs=Array.from({length:14},(_,i)=>i+1),ys=xs.map(x=>5+p.slope*x+(random()-.5)*p.noise*2);
    const xm=avg(xs),ym=avg(ys),beta=xs.reduce((s,x,i)=>s+(x-xm)*(ys[i]-ym),0)/xs.reduce((s,x)=>s+(x-xm)**2,0),intercept=ym-beta*xm;
    const y0=Math.min(...ys,intercept+beta),y1=Math.max(...ys,intercept+beta*14),padding=Math.max(.5,(y1-y0)*.12);
    const scale=baseChart(ctx,y0-padding,y1+padding,0,15,{xlabel:"X",ylabel:"Y"});line(ctx,[[1,intercept+beta],[14,intercept+beta*14]],scale,"#d28337");
    xs.forEach((x,i)=>{ctx.beginPath();ctx.arc(scale.x(x),scale.y(ys[i]),4,0,Math.PI*2);ctx.fillStyle=chartColor("--accent");ctx.fill();});
    const tss=ys.reduce((s,y)=>s+(y-ym)**2,0),ssr=ys.reduce((s,y,i)=>s+(y-intercept-beta*xs[i])**2,0);
    return{stats:[["Pendiente estimada",fmt(beta)],["Intercepto",fmt(intercept)],["R²",tss?fmt(1-ssr/tss):"—"]],code:`x <- 1:14\ny <- c(${ys.map(v=>fmt(v,4)).join(", ")})\nmodelo <- lm(y ~ x)\nsummary(modelo)\nplot(x, y); abline(modelo)`};
  }
}
export function mountSimulator(kind,language){
 const config=configs[kind];if(!config)return;
 const $=id=>document.getElementById(id),p={};
 $("sim-title").textContent=config.title;$("sim-desc").textContent=config.desc;
 $("sim-file").textContent="Código equivalente en R";
 const controls=$("sim-controls");controls.replaceChildren();
 const controlMap={};
 config.controls.forEach(([key,label,min,max,val,step])=>{
   p[key]=val;const wrap=document.createElement("div");wrap.className="slider-wrap";
   const lbl=document.createElement("label");lbl.htmlFor="param-"+key;lbl.textContent=label;
   const out=document.createElement("output");out.textContent=val;lbl.append(out);
   const inp=document.createElement("input");inp.type="range";inp.id="param-"+key;inp.min=min;inp.max=max;inp.step=step;inp.value=val;
   inp.addEventListener("input",()=>{p[key]=Number(inp.value);if(kind==="binomial"){controlMap.k.inp.max=p.n;if(p.k>p.n){p.k=p.n;controlMap.k.inp.value=p.k;controlMap.k.out.textContent=p.k;}}out.textContent=inp.value;update();});
   controlMap[key]={inp,out};wrap.append(lbl,inp);controls.append(wrap);
 });
 if(kind==="binomial"){controlMap.k.inp.max=p.n;}
 function update(){
   const ret=render(kind,p,$("sim-chart").getContext("2d"));if(!ret)return;
   $("sim-chart").setAttribute("aria-label",config.title+". "+ret.stats.map(s=>s.join(": ")).join(". "));
   $("sim-stats").replaceChildren();
   for(const [label,value] of ret.stats){const card=document.createElement("div");card.className="stat";const sm=document.createElement("small");sm.textContent=label;const b=document.createElement("strong");b.textContent=value;card.append(sm,b);$("sim-stats").append(card);}
   if(language==="stata"){
      if(kind==="data")ret.code=`clear\ninput x\n10\n12\n14\n16\n${p.x}\nend\nsummarize x, detail`;
      if(kind==="regression")ret.code="* Con un conjunto de datos que contiene x e y\nregress y x\ntwoway (scatter y x) (lfit y x)";
      $("sim-file").textContent="Código equivalente en Stata (.do)";
   }
   $("sim-code").textContent=ret.code;
 }
 repaint=update;update();
}
