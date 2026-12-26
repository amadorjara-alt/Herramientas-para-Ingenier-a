/* Web worker for the actual Python and SQLite interpreters. */
let py = null, sql = null, busy = false;
const send = (kind, data) => postMessage({kind, data});
const PY = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
const SQL = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
function bounded(value) { return String(value).slice(0, 12000); }
self.onmessage = async ({data: {language, code}}) => {
  if (busy) return;
  busy = true;
  try {
    if (language === "python") {
      if (!py) {
        send("info", "Cargando Python… La primera vez puede tardar.");
        importScripts(PY + "pyodide.js");
        py = await loadPyodide({indexURL: PY});
      }
      py.setStdout({batched: text => send("line", bounded(text))});
      py.setStderr({batched: text => send("stderr", bounded(text))});
      py.setStdin({stdin: () => { throw new Error("La entrada interactiva no está disponible."); }});
      await py.loadPackagesFromImports(code);
      // Each execution has its own globals and does not inherit old variables.
      const globals = py.toPy({});
      try {
        const result = await py.runPythonAsync(code, {globals});
        if (result !== undefined && result !== null) {
          try { send("value", bounded(result)); }
          finally { if (typeof result?.destroy === "function") result.destroy(); }
        }
      } finally { globals.destroy(); }
    } else if (language === "sql") {
      if (!sql) {
        send("info", "Cargando SQLite…");
        importScripts(SQL + "sql-wasm.js");
        sql = await initSqlJs({locateFile: file => SQL + file});
      }
      const db = new sql.Database();
      try {
        const sets = db.exec(code);
        for (const set of sets.slice(0, 20)) {
          send("table", {columns: set.columns.map(bounded), values: set.values.slice(0, 500).map(row => row.map(v => v === null ? "NULL" : bounded(v))), total: set.values.length});
        }
        if (!sets.length) send("line", "Consulta ejecutada correctamente.");
        if (sets.length > 20) send("info", "Se muestran los primeros 20 conjuntos de resultados.");
      } finally { db.close(); }
    } else throw new Error("Lenguaje no reconocido.");
    send("done");
  } catch (error) {
    send("error", bounded(error?.message ?? error));
  } finally { busy = false; }
};
