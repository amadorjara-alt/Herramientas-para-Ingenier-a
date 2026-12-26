# Ingeniería Studio

**[Abrir la plataforma web en GitHub Pages](https://amadorjara-alt.github.io/Herramientas-para-Ingenier-a/)**

https://amadorjara-alt.github.io/Herramientas-para-Ingenier-a/

Plataforma de aprendizaje interactiva en español para ingeniería. La portada está en `index.html`; el editor libre original sigue disponible en `lab.html`.

## Cursos
- **R Studio — Estadística y Probabilidades I:** las 17 semanas de la ruta C7321 de Estadística y Probabilidades para Ingeniería (UPCH, 2026-2), con teoría y retos originales, siete simuladores gráficos, comprobación numérica y ejecución mediante webR. No es el IDE comercial RStudio ni material oficial de evaluación.
- **SQL:** 21 lecciones desde SELECT hasta subconsultas y operaciones de conjuntos y cinco evaluaciones autocorregibles (cuatro módulos y examen final), inspiradas en el temario público de [SQLBolt](https://sqlbolt.com/). Explicaciones, datos ficticios y ejercicios originales, con sintaxis de SQL en inglés. SQLite compara las filas del resultado o verifica el estado de la tabla tras comandos de modificación.
- **Python — Fundamentos de Programación:** 47 actividades (40 retos de código y siete evaluaciones) alineadas a los cuatro módulos del temario PE1 compartido por el estudiante: fundamentos, datos y operadores, control de flujo y listas, funciones, tuplas, diccionarios y excepciones. Ejecución mediante Pyodide, entrada de datos con input(), validación de salida y trazas reales (hasta 180 pasos). Incluye evaluación final y simulacro PCEP original, no oficial; el objetivo de práctica es 70 %.
- **Stata — Estadística y Probabilidades II:** cinco lecciones iniciales con simuladores de conceptos, preguntas autocorregibles y exportación de archivos .do. No contiene el motor de Stata; necesita instalación con licencia.

Python y SQL comparten una ruta temática con títulos por comando o tema, numeración continua y una sección independiente de evaluaciones. Python incluye una ficha desplegable con datos y resultado esperado de cada reto.

Todos los datos de los ejemplos son ficticios. El progreso y los borradores se almacenan en el navegador, no en un servidor. Los motores de programación descargan dependencias externas (Pyodide, sql.js, webR) al ejecutarse; los simuladores gráficos y preguntas numéricas funcionan sin cargarlas. Ejecuta únicamente código de confianza, sin secretos o datos confidenciales.

## Desarrollo
```sh
python3 -m http.server 8000
```
Abre http://localhost:8000. No necesita compilación ni servidor de aplicaciones.

## GitHub Pages
Publicación estática desde la carpeta raíz de main.
