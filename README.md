# Ingeniería Studio

**[Abrir la plataforma web en GitHub Pages](https://amadorjara-alt.github.io/Herramientas-para-Ingenier-a/)**

https://amadorjara-alt.github.io/Herramientas-para-Ingenier-a/

Plataforma de aprendizaje interactiva en español para ingeniería. La portada está en `index.html`; el editor libre original sigue disponible en `lab.html`.

## Cursos
- **R Studio — Estadística y Probabilidades I:** las 17 semanas de la ruta C7321 de Estadística y Probabilidades para Ingeniería (UPCH, 2026-2), con teoría y retos originales, siete simuladores gráficos, comprobación numérica y ejecución mediante webR. No es el IDE comercial RStudio ni material oficial de evaluación.
- **SQL:** 21 lecciones desde SELECT hasta subconsultas y operaciones de conjuntos y cinco evaluaciones autocorregibles (cuatro módulos y examen final), inspiradas en el temario público de [SQLBolt](https://sqlbolt.com/). Explicaciones, datos ficticios y ejercicios originales, con sintaxis de SQL en inglés. SQLite compara las filas del resultado o verifica el estado de la tabla tras comandos de modificación.
- **Python — Fundamentos de Programación:** ruta compacta del sílabo universitario de la semana 1 a la 15: 21 lecciones prácticas, cuatro prácticas calificadas de simulación, un examen parcial y un simulacro PCEP opcional (27 actividades). Algoritmos y pseudocódigo, estructuras secuenciales/selectivas/iterativas, vectores y matrices, funciones, modularidad, librerías, archivos y cadenas. Ejecución real mediante Pyodide, input(), validación de salida y trazas de variables (hasta 180 pasos). Preguntas y ejercicios originales, no exámenes oficiales. Archivos creados en el entorno virtual de Python.
- **Stata — Estadística y Probabilidades II:** cinco lecciones iniciales con simuladores de conceptos, preguntas autocorregibles y exportación de archivos .do. No contiene el motor de Stata; necesita instalación con licencia.

Python y SQL comparten el estilo de títulos por comando o tema y numeración continua. Los cuatro cursos muestran primero las lecciones y terminan con una sección «Prácticas y evaluaciones» para organizar repasos, simulacros y futuros materiales. Stata reserva esa sección hasta que se incorporen prácticas. Python incluye una ficha desplegable con datos y resultado esperado de cada reto.

Todos los datos de los ejemplos son ficticios. El progreso y los borradores se almacenan en el navegador, no en un servidor. Los motores de programación descargan dependencias externas (Pyodide, sql.js, webR) al ejecutarse; los simuladores gráficos y preguntas numéricas funcionan sin cargarlas. Ejecuta únicamente código de confianza, sin secretos o datos confidenciales.

## Desarrollo
```sh
python3 -m http.server 8000
```
Abre http://localhost:8000. No necesita compilación ni servidor de aplicaciones.

## GitHub Pages
Publicación estática desde la carpeta raíz de main.
