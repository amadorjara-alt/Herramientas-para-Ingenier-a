const $ = id => document.getElementById(id);
const languages = {
  python: {
    title: "Python", description: "Programa, automatiza y realiza cálculos de ingeniería.", file: "main.py", icon: "Py", css: "py", engine: "Pyodide", note: "Python · ejecución local en el navegador", docs: "https://docs.python.org/es/3/",
    examples: [
      ["Cálculo de potencia", "# Cálculo de potencia eléctrica\n# P = V × I\n\nvoltaje = 220  # V\ncorriente = 5  # A\n\npotencia = voltaje * corriente\n\nprint(f\"Voltaje: {voltaje} V\")\nprint(f\"Corriente: {corriente} A\")\nprint(f\"Potencia: {potencia} W\")\n"],
      ["Estadística básica", "import statistics as st\n\nmediciones = [12.4, 12.8, 12.6, 13.1, 12.5]\nprint(f\"Media: {st.mean(mediciones):.2f}\")\nprint(f\"Desviación: {st.stdev(mediciones):.3f}\")\nprint(f\"Rango: {max(mediciones) - min(mediciones):.2f}\")\n"],
      ["Caudal de una tubería", "import math\n\ndiametro = 0.1  # m\nvelocidad = 2.5  # m/s\narea = math.pi * (diametro / 2)**2\ncaudal = area * velocidad\n\nprint(f\"Caudal: {caudal:.5f} m³/s\")\nprint(f\"Caudal: {caudal * 1000:.2f} L/s\")\n"]
    ]
  },
  sql: {
    title: "SQL", description: "Consulta, combina y analiza datos con SQLite.", file: "consultas.sql", icon: "▤", css: "sql", engine: "SQLite", note: "SQLite · base nueva en cada ejecución", docs: "https://www.sqlite.org/lang.html",
    examples: [
      ["Datos de producción", "-- Producción por turno\nCREATE TABLE produccion (\n  turno TEXT, unidades INTEGER,\n  energia_kwh REAL\n);\n\nINSERT INTO produccion VALUES\n  ('Mañana', 120, 45.2),\n  ('Tarde', 145, 51.8),\n  ('Noche', 98, 42.1);\n\nSELECT turno, unidades,\n  ROUND(energia_kwh / unidades, 3) AS kwh_unidad\nFROM produccion\nORDER BY unidades DESC;\n"],
      ["Agrupar mediciones", "CREATE TABLE sensores (equipo TEXT, temp REAL);\nINSERT INTO sensores VALUES\n  ('A', 24.2), ('A', 25.0),\n  ('B', 31.1), ('B', 30.4);\n\nSELECT equipo, COUNT(*) AS muestras,\n  ROUND(AVG(temp), 2) AS promedio,\n  MAX(temp) AS maxima\nFROM sensores\nGROUP BY equipo;\n"],
      ["Unir dos tablas", "CREATE TABLE equipos (id INTEGER, nombre TEXT);\nCREATE TABLE lecturas (equipo INTEGER, valor REAL);\nINSERT INTO equipos VALUES (1, 'Bomba'), (2, 'Motor');\nINSERT INTO lecturas VALUES (1, 12.2), (1, 12.5), (2, 30.1);\n\nSELECT e.nombre, l.valor\nFROM equipos e\nJOIN lecturas l ON e.id = l.equipo;\n"]
    ]
  },
  r: {
    title: "R Studio", description: "Explora datos, crea gráficos y aplica modelos estadísticos con R.", file: "analisis.R", icon: "R", css: "r", engine: "webR", note: "R · motor webR (no es el IDE RStudio)", docs: "https://cran.r-project.org/manuals.html",
    examples: [
      ["Análisis de mediciones", "# Análisis estadístico de mediciones\nmediciones <- c(12.4, 12.8, 12.6, 13.1, 12.5)\n\ncat('Media:', mean(mediciones), '\\n')\ncat('Desviación:', sd(mediciones), '\\n')\nprint(summary(mediciones))\n\nbarplot(mediciones, col = '#7796e7',\n        main = 'Mediciones', ylab = 'Valor')\n"],
      ["Regresión lineal", "x <- c(1, 2, 3, 4, 5)\ny <- c(2.1, 3.8, 6.2, 7.9, 10.1)\nmodelo <- lm(y ~ x)\n\nprint(summary(modelo))\nplot(x, y, pch = 19, col = 'steelblue')\nabline(modelo, col = 'orange', lwd = 2)\n"],
      ["Distribución normal", "set.seed(42)\ndatos <- rnorm(1000, mean = 50, sd = 5)\nprint(summary(datos))\n\nhist(datos, breaks = 20, col = 'steelblue',\n     main = 'Distribución de muestras',\n     xlab = 'Valor')\n"]
    ]
  },
  stata: {
    title: "Stata", description: "Escribe y exporta scripts para análisis estadístico en Stata.", file: "analisis.do", icon: "St", css: "stata", engine: "Editor .do", note: "Stata · requiere una instalación con licencia", docs: "https://www.stata.com/manuals/",
    examples: [
      ["Estadística descriptiva", "* Estadística de mediciones\nclear\ninput medicion\n12.4\n12.8\n12.6\n13.1\n12.5\nend\n\nsummarize medicion, detail\nhistogram medicion\n"],
      ["Regresión lineal", "* Modelo de relación lineal\nclear\ninput x y\n1 2.1\n2 3.8\n3 6.2\n4 7.9\n5 10.1\nend\n\nregress y x\ntwoway (scatter y x) (lfit y x)\n"],
      ["Resumir por grupo", "clear\ninput str8 equipo temp\n\"A\" 24.2\n\"A\" 25.0\n\"B\" 31.1\n\"B\" 30.4\nend\n\ntabstat temp, by(equipo) statistics(mean min max)\n"]
    ]
  }
};
const pythonSyllabus = [["UNIDAD 1 · ESTADÍSTICA DESCRIPTIVA",[[1,"Semana 1 · Variables y escalas","# Variables y escalas de medición\nmuestras = [(\"P01\", \"A\", 23.5), (\"P02\", \"B\", 25.1), (\"P03\", \"A\", 24.0)]\nprint(\"ID | Grupo (nominal) | Temperatura (razón)\")\nfor identificador, grupo, temperatura in muestras:\n    print(f\"{identificador} | {grupo} | {temperatura} °C\")\n"],[2,"Semana 2 · Tablas y gráficos","# Tabla de frecuencias: categorías\nfrom collections import Counter\ncategorias = [\"A\", \"B\", \"A\", \"C\", \"B\", \"A\", \"C\", \"A\"]\nfrecuencias = Counter(categorias)\nfor categoria, n in sorted(frecuencias.items()):\n    print(f\"{categoria}: {n:2} | \" + \"█\" * n)\n"],[3,"Semana 3 · Medidas de resumen","# Tendencia central y dispersión\nfrom statistics import mean, median, stdev\nmediciones = [12.4, 12.8, 12.6, 13.1, 12.5]\nprint(\"Media:\", round(mean(mediciones), 3))\nprint(\"Mediana:\", median(mediciones))\nprint(\"Desviación muestral:\", round(stdev(mediciones), 3))\nprint(\"Rango:\", max(mediciones) - min(mediciones))\n"],[4,"Semana 4 · Análisis exploratorio","# Resumen de datos y posibles atípicos (regla IQR)\ndatos = sorted([8, 9, 9, 10, 11, 11, 12, 13, 35])\ndef mediana(a):\n    n = len(a)\n    return a[n//2] if n % 2 else (a[n//2-1] + a[n//2])/2\nmitad = len(datos)//2\nq1, q3 = mediana(datos[:mitad]), mediana(datos[-mitad:])\niqr = q3-q1\nprint(\"Q1:\",q1,\"Q3:\",q3,\"IQR:\",iqr)\nprint(\"Atípicos:\",[x for x in datos if x < q1-1.5*iqr or x > q3+1.5*iqr])\n"]]],["UNIDAD 2 · PROBABILIDADES Y DISTRIBUCIONES",[[5,"Semana 5 · Eventos y probabilidad","# Lanzamiento de dos dados: probabilidad exacta\neventos = [(a,b) for a in range(1,7) for b in range(1,7)]\nfavorables = [par for par in eventos if sum(par)==7]\nprint(\"Casos posibles:\",len(eventos))\nprint(\"Casos favorables:\",favorables)\nprint(\"P(suma = 7):\",len(favorables)/len(eventos))\n"],[6,"Semana 6 · Condicional, independencia y Bayes","# Prueba diagnóstica hipotética: teorema de Bayes\nprev = 0.05\nsens = 0.90\nespec = 0.95\np_positivo = sens*prev+(1-espec)*(1-prev)\np_condicional = sens*prev/p_positivo\nprint(\"P(positivo):\",round(p_positivo,4))\nprint(\"P(condición | positivo):\",round(p_condicional,4))\n"],[7,"Semana 7 · Distribuciones discretas","# Distribución binomial: P(X=k)\nfrom math import comb\nn, p = 10, 0.3\nfor k in range(n+1):\n    prob = comb(n,k)*p**k*(1-p)**(n-k)\n    print(f\"P(X={k}) = {prob:.4f}\")\nprint(\"Esperanza:\",n*p)\n"],[9,"Semana 9 · Distribuciones continuas","# Distribución normal: probabilidad entre a y b\nfrom math import erf, sqrt\nmu, sigma = 50, 8\ndef cdf_normal(x):\n    return 0.5*(1+erf((x-mu)/(sigma*sqrt(2))))\na, b = 45, 60\nprint(f\"P({a} ≤ X ≤ {b}): {cdf_normal(b)-cdf_normal(a):.4f}\")\n"],[10,"Semana 10 · Variables aleatorias conjuntas","# Distribución conjunta de dos variables discretas\nconjunta = {(0,0):0.2,(0,1):0.3,(1,0):0.1,(1,1):0.4}\npx = {x:sum(p for (a,b),p in conjunta.items() if a==x) for x in (0,1)}\npy = {y:sum(p for (a,b),p in conjunta.items() if b==y) for y in (0,1)}\nex = sum(x*p for x,p in px.items())\ney = sum(y*p for y,p in py.items())\nexy = sum(x*y*p for (x,y),p in conjunta.items())\nprint(\"Marginal X:\",px)\nprint(\"Marginal Y:\",py)\nprint(\"Covarianza:\",round(exy-ex*ey,4))\n"]]],["UNIDAD 3 · INFERENCIA ESTADÍSTICA",[[11,"Semana 11 · TLC e intervalos de confianza","# Intervalo aproximado al 95% para una media (n grande)\nfrom statistics import mean, stdev\nfrom math import sqrt\nmuestra = [48,52,49,51,53,47,50,54,46,52]*4\nn=len(muestra)\nprom=mean(muestra)\nerror=1.96*stdev(muestra)/sqrt(n)\nprint(f\"Media: {prom:.3f}\")\nprint(f\"IC 95% aproximado: [{prom-error:.3f}, {prom+error:.3f}]\")\n"],[12,"Semana 12 · Hipótesis de una media y proporción","# Estadístico z para una proporción bajo H0\nfrom math import sqrt\nn, exitos, p0 = 200, 118, 0.5\nphat = exitos/n\nz = (phat-p0)/sqrt(p0*(1-p0)/n)\nprint(\"Proporción observada:\",phat)\nprint(\"z:\",round(z,3))\nprint(\"Comparación bilateral 5% (aprox.):\", \"rechazar H0\" if abs(z)>1.96 else \"no rechazar H0\")\n"],[13,"Semana 13 · Comparación de medias y proporciones","# Diferencia de medias y error estándar de Welch\nfrom statistics import mean, variance\nfrom math import sqrt\ncontrol=[12.1,11.9,12.6,12.4,12.2,12.0]\ntratamiento=[13.2,12.9,13.1,13.6,13.0,13.4]\ndiferencia=mean(tratamiento)-mean(control)\nse=sqrt(variance(control)/len(control)+variance(tratamiento)/len(tratamiento))\nprint(\"Diferencia:\",round(diferencia,3))\nprint(\"Error estándar:\",round(se,3))\nprint(\"Estadístico t:\",round(diferencia/se,3))\n"],[14,"Semana 14 · Ji cuadrado","# Ji cuadrado para tabla de contingencia 2x2\nfrom scipy.stats import chi2_contingency\nobservados=[[20,30],[35,15]]\nchi2,p,gl,esperados=chi2_contingency(observados, correction=False)\nprint(\"Ji cuadrado:\",round(chi2,3))\nprint(\"gl:\",gl,\"p:\",round(p,5))\nprint(\"Esperados:\",esperados)\n"],[15,"Semana 15 · ANOVA, correlación y regresión","# Correlación y regresión lineal simple\nfrom statistics import mean\nfrom math import sqrt\nx=[1,2,3,4,5,6]\ny=[2.2,4.1,5.8,8.4,9.7,12.3]\nmx,my=mean(x),mean(y)\nsxx=sum((v-mx)**2 for v in x)\nsyy=sum((v-my)**2 for v in y)\nsxy=sum((a-mx)*(b-my) for a,b in zip(x,y))\npendiente=sxy/sxx\nintercepto=my-pendiente*mx\nr=sxy/sqrt(sxx*syy)\nprint(f\"y = {intercepto:.3f} + {pendiente:.3f}x\")\nprint(\"Correlación r:\",round(r,4))\n"]]],["PRÁCTICAS Y EVALUACIONES",[[8,"Semana 8 · Repaso y práctica parcial","# Repaso: frecuencias, media y probabilidades\nfrom statistics import mean\nfrom collections import Counter\nnotas=[11,14,15,12,18,14,16,13,17,14]\nprint(\"Media:\",mean(notas))\nprint(\"Frecuencias:\",dict(Counter(notas)))\nprint(\"P(nota >= 14):\",sum(n>=14 for n in notas)/len(notas))\n"],[16,"Semana 16 · Práctica final integradora","# Proyecto integrador: resumen y modelo simple\nfrom statistics import mean, stdev\nhoras=[1,2,3,4,5,6]\nresultados=[54,59,65,68,75,81]\npromedio=mean(resultados)\nmx,my=mean(horas),promedio\npendiente=sum((x-mx)*(y-my) for x,y in zip(horas,resultados))/sum((x-mx)**2 for x in horas)\nprint(\"Promedio:\",round(promedio,2))\nprint(\"Desviación:\",round(stdev(resultados),2))\nprint(\"Predicción a 7 horas:\",round(my+pendiente*(7-mx),2))\n"],[17,"Semana 17 · Repaso adicional","# Repaso final automatizado de conceptos\npreguntas = {\n    \"Escala de temperatura Celsius\": \"intervalo\",\n    \"Media de [2, 4, 6]\": \"4\",\n    \"Probabilidad de cara en moneda equilibrada\": \"0.5\",\n    \"Suma de probabilidades en una distribución\": \"1\"\n}\nfor i,(pregunta,respuesta) in enumerate(preguntas.items(),1):\n    print(f\"{i}. {pregunta}\\n   Respuesta: {respuesta}\")\n"]]]];
const states = {};
let active = "python";
const key = lang => "ingenieria.studio.v1." + lang;
function readStorage(lang) {
  try { return localStorage.getItem(key(lang)); } catch { return null; }
}
for (const [lang, config] of Object.entries(languages)) states[lang] = {
  code: readStorage(lang) ?? config.examples[0][1],
  logs: [], status: "Listo", state: "", elapsed: "", running: false, worker: null,
  id: 0, started: 0, rRuntime: null
};
function persist() {
  try {
    localStorage.setItem(key(active), states[active].code);
    $("save-status").textContent = "Guardado en este navegador";
  } catch { $("save-status").textContent = "Guardado local no disponible"; }
}
const code = $("code");
const escape = str => str.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const kw = {
  python: /^(?:import|from|as|def|class|return|if|elif|else|for|while|in|with|try|except|finally|raise|lambda|yield|break|continue|pass|and|or|not|is|True|False|None)$/,
  sql: /^(?:SELECT|FROM|WHERE|CREATE|TABLE|INSERT|INTO|VALUES|ORDER|BY|GROUP|HAVING|JOIN|ON|LEFT|RIGHT|INNER|AS|DESC|ASC|LIMIT|UPDATE|DELETE|SET|DROP|BEGIN|COMMIT|INTEGER|TEXT|REAL|NULL|AND|OR|NOT|DISTINCT|WITH|UNION)$/i,
  r: /^(?:if|else|for|while|repeat|function|in|next|break|TRUE|FALSE|NULL|NA|Inf|NaN)$/,
  stata: /^(?:clear|input|end|summarize|histogram|regress|twoway|scatter|lfit|tabstat|by|use|save|generate|replace|if|foreach|forvalues|display|list|sort|drop|keep|rename|set|local|global|do|log)$/i
};
function paint() {
  if (active === "stata") { paintStata(); return; }
  const value = code.value;
  const pattern = active === "sql"
    ? /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*)/g
    : /(#.*$|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*)/gm;
  let html = "", idx = 0;
  for (const match of value.matchAll(pattern)) {
    const word = match[0];
    html += escape(value.slice(idx, match.index));
    const type = /^(#|--|\/\*)/.test(word) ? "comment" : /^['"]/.test(word) ? "str" :
      /^\d/.test(word) ? "num" : kw[active].test(word) ? "key" :
      /^\s*\(/.test(value.slice(match.index + word.length)) ? "fn" : "";
    html += type ? '<span class="tok-' + type + '">' + escape(word) + "</span>" : escape(word);
    idx = match.index + word.length;
  }
  $("highlight").innerHTML = html + escape(value.slice(idx)) + "\n";
  $("gutter").textContent = Array.from({length: value.split("\n").length}, (_, i) => i+1).join("\n");
  syncScroll();
  cursor();
}
function syncScroll() {
  $("highlight").scrollTop = code.scrollTop;
  $("highlight").scrollLeft = code.scrollLeft;
  $("gutter").scrollTop = code.scrollTop;
}
function cursor() {
  const lines = code.value.slice(0, code.selectionStart).split("\n");
  $("cursor").textContent = "Lín " + lines.length + ", Col " + (lines.at(-1).length + 1);
}
// Stata uses * for line comments and // for inline comments.
function paintStata() {
  const raw = code.value;
  const token = /(^\s*\*[^\n]*|\/\/[^\n]*|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*)/gm;
  let html = "", idx = 0;
  for (const match of raw.matchAll(token)) {
    const word = match[0];
    html += escape(raw.slice(idx, match.index));
    const type = /^\s*\*|^\/\//.test(word) ? "comment" : /^"/.test(word) ? "str" : /^\d/.test(word) ? "num" : kw.stata.test(word) ? "key" : "";
    html += type ? '<span class="tok-' + type + '">' + escape(word) + "</span>" : escape(word);
    idx = match.index + word.length;
  }
  $("highlight").innerHTML = html + escape(raw.slice(idx)) + "\n";
  $("gutter").textContent = Array.from({length: raw.split("\n").length}, (_, i) => i + 1).join("\n");
  syncScroll(); cursor();
}
function updateExampleSelection() {
  document.querySelectorAll(".example").forEach(button => {
    const selected = code.value === button.dataset.exampleCode;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}
function changeCode(text) {
  code.value = text;
  states[active].code = text;
  paint(); persist(); updateExampleSelection();
}
function switchLanguage(lang, focus = false) {
  active = lang;
  const config = languages[lang];
  document.querySelectorAll("[role=tab]").forEach(button => {
    const selected = button.dataset.lang === lang;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    if (selected && focus) button.focus();
  });
  $("workspace").setAttribute("aria-labelledby", "tab-" + lang);
  $("heading").textContent = config.title;
  $("description").textContent = config.description;
  $("engine").textContent = config.engine + (lang === "stata" ? " · Sin motor" : " · Navegador");
  $("engine").closest(".engine").classList.toggle("offline", lang === "stata");
  $("file-name").textContent = $("side-file").textContent = config.file;
  $("file-icon").className = "lang-icon " + config.css;
  $("file-icon").textContent = config.icon;
  $("runtime-note").textContent = config.note;
  $("docs").href = config.docs;
  const examples = $("examples"); examples.replaceChildren();
  if (lang === "python") {
    examples.classList.add("syllabus-nav");
    for (const [unit, lessons] of pythonSyllabus) {
      const title = document.createElement("h3");
      title.className = "unit-title"; title.textContent = unit;
      examples.append(title);
      for (const [week, name, content] of lessons) {
        const button = document.createElement("button");
        button.className = "example syllabus-week";
        button.dataset.exampleCode = content;
        const number = document.createElement("span");
        number.className = "week-number"; number.textContent = String(week);
        const text = document.createElement("span");
        text.textContent = name;
        button.append(number, text);
        button.addEventListener("click", () => {
          if (states[lang].code !== content && !confirm("¿Abrir esta semana y reemplazar el código actual?")) return;
          changeCode(content); code.focus();
        });
        examples.append(button);
      }
    }
  } else {
    examples.classList.remove("syllabus-nav");
  config.examples.forEach(([name, content]) => {
    const button = document.createElement("button");
    button.className = "example";
    const icon = document.createElement("span");
    icon.className = "example-icon"; icon.textContent = "›";
    button.append(icon, document.createTextNode(name));
    button.addEventListener("click", () => {
      if (states[lang].code !== content && !config.examples.some(([, example]) => example === states[lang].code) &&
          !confirm("¿Reemplazar el código del editor con este ejemplo?")) return;
      changeCode(content); code.focus();
    });
    button.dataset.exampleCode = content;
    examples.append(button);
  });
  }
  if (lang === "python" && !readStorage("python") && states[lang].code === config.examples[0][1]) {
    states[lang].code = pythonSyllabus[0][1][0][2];
  }
  code.value = states[lang].code;
  code.selectionStart = code.selectionEnd = 0;
  code.scrollTop = code.scrollLeft = 0;
  paint(); updateExampleSelection(); renderResult(); renderStatus();
}
function renderStatus() {
  const state = states[active], label = $("status");
  label.className = "status " + state.state;
  const dot = document.createElement("span"); dot.className = "state-dot";
  label.replaceChildren(dot, document.createTextNode(" " + state.status));
  $("elapsed").textContent = state.elapsed;
  $("run").className = "primary" + (state.running ? " stop" : "");
  $("run").disabled = active === "stata";
  $("run").setAttribute("aria-label", state.running ? "Detener ejecución" : active === "stata" ? "Stata requiere ejecución externa" : "Ejecutar código");
  $("run").innerHTML = state.running ? "■ Detener" : '<span aria-hidden="true">▶</span> Ejecutar <kbd>Ctrl ↵</kbd>';
  if (active === "stata") $("run").textContent = "Ejecución externa";
  $("clear").disabled = state.running || active === "stata";
}
function renderResult() {
  const result = $("results"), state = states[active];
  result.replaceChildren();
  if (!state.logs.length) {
    if (state.running) {
      appendLogNode(result, {kind:"info", data:"Preparando ejecución…"});
    } else {
      const empty = document.createElement("div"); empty.className = "empty";
      empty.innerHTML = '<div class="empty-icon">›_</div><h2>Consola lista</h2><p>Ejecuta tu código para ver el resultado aquí.</p>';
      if (active === "stata") {
        empty.querySelector("h2").textContent = "Editor Stata";
        empty.querySelector("p").textContent = "Descarga el archivo .do y ejecútalo en una instalación de Stata con licencia.";
      }
      result.append(empty);
    }
  } else state.logs.forEach(item => appendLogNode(result, item));
  result.scrollTop = result.scrollHeight;
}
function appendLogNode(parent, {kind, data}) {
  if (kind === "table") {
    const wrap = document.createElement("div"); wrap.className = "table-wrap";
    const table = document.createElement("table"), head = table.createTHead().insertRow(), body = table.createTBody();
    data.columns.forEach(c => { const cell = document.createElement("th"); cell.scope = "col"; cell.textContent = c; head.append(cell); });
    for (const row of data.values) {
      const tr = body.insertRow();
      row.forEach(v => tr.insertCell().textContent = v);
    }
    wrap.append(table); parent.append(wrap);
    const caption = document.createElement("div"); caption.className = "sql-count"; caption.textContent = data.total + " filas" + (data.total > data.values.length ? " (mostrando " + data.values.length + ")" : ""); parent.append(caption);
  } else if (kind === "plot") {
    const canvas = document.createElement("canvas");
    canvas.width = data.width; canvas.height = data.height;
    canvas.setAttribute("aria-label", "Gráfico generado por el código");
    canvas.getContext("2d").drawImage(data, 0, 0);
    parent.append(canvas);
  } else {
    const line = document.createElement("div");
    line.className = "line " + (kind === "error" || kind === "stderr" ? "error" : kind === "info" ? "info" : kind === "value" ? "value" : "");
    line.textContent = String(data);
    parent.append(line);
  }
}
function log(lang, kind, data) {
  const state = states[lang];
  if (state.logs.length >= 1000) {
    if (state.logs.length === 1000) state.logs.push({kind:"info", data:"Salida limitada a 1 000 mensajes."});
    return;
  }
  const item = {kind, data}; state.logs.push(item);
  if (active === lang) {
    const result = $("results"); if (state.logs.length === 1) result.replaceChildren();
    appendLogNode(result, item); result.scrollTop = result.scrollHeight;
  }
}
function clearLogs(lang) {
  for (const log of states[lang].logs) if (log.kind === "plot") log.data.close?.();
  states[lang].logs = [];
}
function finish(lang, id, kind, detail) {
  const state = states[lang]; if (state.id !== id || !state.running) return;
  if (kind === "error") log(lang, "error", detail);
  else if (!state.logs.some(x => x.kind !== "info")) log(lang, "line", "Ejecución finalizada sin salida.");
  state.running = false; state.status = kind === "error" ? "Error" : "Completado";
  state.state = kind === "error" ? "error" : "done";
  state.elapsed = ((performance.now() - state.started)/1000).toFixed(2) + " s";
  clearTimeout(state.timer); if (active === lang) renderStatus();
}
function stop(lang, message = "Ejecución detenida.") {
  const state = states[lang]; if (!state.running) return;
  state.id++; state.running = false; clearTimeout(state.timer);
  if (state.worker) { state.worker.terminate(); state.worker = null; }
  if (state.rRuntime) {
    try { state.rRuntime.close(); } catch {}
    state.rRuntime = null;
  }
  state.status = "Detenido"; state.state = ""; state.elapsed = "";
  log(lang, "info", message);
  if (active === lang) renderStatus();
}
async function runR(id, source) {
  const state = states.r;
  const valid = () => state.id === id && state.running;
  let shelter, runtime;
  try {
    if (!state.rRuntime) {
      log("r", "info", "Cargando R… La primera vez puede tardar.");
      const {WebR} = await import("https://webr.r-wasm.org/latest/webr.mjs");
      if (!valid()) return;
      runtime = new WebR();
      state.rRuntime = runtime;
      await runtime.init();
    } else runtime = state.rRuntime;
    if (!valid()) return;
    shelter = await new runtime.Shelter();
    if (!valid()) return;
    const capture = await shelter.captureR(source);
    if (!valid()) { capture.images.forEach(img => img.close?.()); return; }
    for (const item of capture.output) {
      if (item.type === "stdout") log("r", "line", item.data);
      else if (item.type === "stderr") log("r", "stderr", item.data);
      else log("r", "info", typeof item.data === "string" ? item.data : item.type);
    }
    for (const img of capture.images) log("r", "plot", img);
    finish("r", id, "done");
  } catch (error) {
    if (!valid()) return;
    if (!shelter) { try { runtime?.close(); } catch {} state.rRuntime = null; }
    finish("r", id, "error", error?.message ?? String(error));
  } finally { if (shelter && validOrSame(state, id)) { try { await shelter.purge(); } catch {} } }
}
function validOrSame(s, id) { return s.id === id; }
function run(lang) {
  if (lang === "stata") return;
  const state = states[lang];
  if (state.running) { stop(lang); return; }
  if (!state.code.trim()) return;
  clearLogs(lang); state.running = true; state.status = "Ejecutando"; state.state = "busy";
  state.elapsed = ""; state.started = performance.now();
  const id = ++state.id;
  state.timer = setTimeout(() => stop(lang, "Límite de 120 segundos alcanzado. Puedes intentarlo otra vez."), 120000);
  if (active === lang) { renderResult(); renderStatus(); }
  if (lang === "r") { runR(id, state.code); return; }
  try {
    if (!state.worker) state.worker = new Worker(new URL("./runtime.js", import.meta.url));
    state.worker.onmessage = ({data: {kind, data}}) => {
      if (state.id !== id || !state.running) return;
      if (kind === "done" || kind === "error") finish(lang, id, kind, data);
      else log(lang, kind, data);
    };
    state.worker.onerror = event => {
      state.worker?.terminate(); state.worker = null;
      finish(lang, id, "error", event.message || "El motor no pudo iniciar. Comprueba tu conexión.");
    };
    state.worker.postMessage({language: lang, code: state.code});
  } catch(error) { finish(lang, id, "error", error.message); }
}
document.querySelectorAll("[role=tab]").forEach(button => {
  button.addEventListener("click", () => switchLanguage(button.dataset.lang));
  button.addEventListener("keydown", event => {
    const list = Object.keys(languages); let i = list.indexOf(active);
    if (event.key === "ArrowRight") i = (i+1)%list.length;
    else if (event.key === "ArrowLeft") i = (i+list.length-1)%list.length;
    else if (event.key === "Home") i = 0;
    else if (event.key === "End") i = list.length-1;
    else return;
    event.preventDefault(); switchLanguage(list[i], true);
  });
});
code.addEventListener("input", () => { states[active].code = code.value; paint(); persist(); updateExampleSelection(); });
code.addEventListener("scroll", syncScroll);
code.addEventListener("click", cursor);
code.addEventListener("keyup", cursor);
code.addEventListener("select", cursor);
code.addEventListener("keydown", event => {
  if (event.key === "Tab" && !event.shiftKey) {
    event.preventDefault(); code.setRangeText("    ", code.selectionStart, code.selectionEnd, "end");
    code.dispatchEvent(new Event("input"));
  }
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); run(active); }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") { event.preventDefault(); persist(); }
});
$("run").addEventListener("click", () => run(active));
$("clear").addEventListener("click", () => {
  const state = states[active]; clearLogs(active);
  state.state = ""; state.status = "Listo"; state.elapsed = ""; renderResult(); renderStatus();
});
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(code.value); $("copy").textContent = "¡Copiado!"; }
  catch { code.focus(); code.select(); $("copy").textContent = "Seleccionado"; }
  setTimeout(() => $("copy").textContent = "Copiar", 1500);
});
$("download").addEventListener("click", () => {
  const href = URL.createObjectURL(new Blob([code.value], {type:"text/plain;charset=utf-8"}));
  const link = document.createElement("a"); link.href = href; link.download = languages[active].file; link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
});
const requestedLang = new URLSearchParams(location.search).get("lang");
switchLanguage(Object.hasOwn(languages, requestedLang) ? requestedLang : active);
