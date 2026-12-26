# Ingeniería Studio

**[Abrir la plataforma web en GitHub Pages](https://amadorjara-alt.github.io/Herramientas-para-Ingenier-a/)**

https://amadorjara-alt.github.io/Herramientas-para-Ingenier-a/

Plataforma de aprendizaje interactiva en español para ingeniería. La portada está en `index.html`; el editor libre original sigue disponible en `lab.html`.

## Cursos
- **R Studio:** las 17 semanas de la ruta C7321 de Estadística y Probabilidades para Ingeniería (UPCH, 2026-2), con teoría y retos originales, siete simuladores gráficos, comprobación numérica y ejecución mediante webR. No es el IDE comercial RStudio ni material oficial de evaluación.
- **SQL:** 22 lecciones desde SELECT hasta subconsultas y operaciones de conjuntos, inspiradas en el temario público de [SQLBolt](https://sqlbolt.com/). Explicaciones, datos ficticios y ejercicios originales, con sintaxis de SQL en inglés. SQLite compara las filas del resultado o verifica el estado de la tabla tras comandos de modificación.
- **Python:** ocho lecciones iniciales, ejecución mediante Pyodide, validación de salida y visualización de variables con trazas reales de Python (hasta 180 pasos).
- **Stata:** cinco lecciones iniciales con simuladores de conceptos, preguntas autocorregibles y exportación de archivos .do. No contiene el motor de Stata; necesita instalación con licencia.

Todos los datos de los ejemplos son ficticios. El progreso y los borradores se almacenan en el navegador, no en un servidor. Los motores de programación descargan dependencias externas (Pyodide, sql.js, webR) al ejecutarse; los simuladores gráficos y preguntas numéricas funcionan sin cargarlas. Ejecuta únicamente código de confianza, sin secretos o datos confidenciales.

## Desarrollo
```sh
python3 -m http.server 8000
```
Abre http://localhost:8000. No necesita compilación ni servidor de aplicaciones.

## GitHub Pages
Publicación estática desde la carpeta raíz de main.
