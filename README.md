# Ingeniería Studio

**[Abrir la plataforma web en GitHub Pages](https://amadorjara-alt.github.io/SISTEMAS-DE-INFORMACION-HERRAMIENTAS-PARA-INGENIERIA/)**

https://amadorjara-alt.github.io/SISTEMAS-DE-INFORMACION-HERRAMIENTAS-PARA-INGENIERIA/

Plataforma de aprendizaje interactiva en español para ingeniería. La portada está en `index.html`; el editor libre original sigue disponible en `lab.html`.

## Cursos
- **R Studio — Estadística y Probabilidades I:** las 17 semanas de la ruta C7321 de Estadística y Probabilidades para Ingeniería (UPCH, 2026-2), con teoría y retos originales, siete simuladores gráficos, comprobación numérica y ejecución mediante webR. No es el IDE comercial RStudio ni material oficial de evaluación.
- **SQL — Bases de Datos I:** ruta C8912 de la UPCH (2025-2), con cuatro unidades, 17 semanas y 34 sesiones; fundamentos, modelado ER, diseño físico y consultas relacionales, proyecto, evaluaciones teóricas/prácticas y recuperación. Incluye los ejercicios SQL anteriores y nuevos retos con datos ficticios, corrección en SQLite y preguntas de modelado.
- **Python — Fundamentos de Programación:** ruta U0149 de la UPCH (2025-II), con cuatro unidades, 17 semanas y 31 sesiones. Teoría y laboratorios por semana; evaluaciones PC1–3, parcial, proyecto, final y recuperación al final. Banco complementario de retos originales con tres casos de entrada/salida y evaluación real mediante Pyodide.
- **Stata — Estadística y Probabilidades II:** cinco lecciones iniciales con simuladores de conceptos, preguntas autocorregibles y exportación de archivos .do. No contiene el motor de Stata; necesita instalación con licencia.

Los cuatro cursos comparten una interfaz, preferencias de tema claro/oscuro/sistema, tamaño de lectura y código, búsqueda de lecciones y modo concentración. Python y SQL comparten una navegación desplegable por unidad, semana y sesión. Las evaluaciones identifican su semana original; el banco de Python reúne retos al final. El laboratorio libre enlaza las prácticas guiadas de cada curso y conserva sus ejemplos independientes. El contenido de R y Stata permanece separado.

Todos los datos de los ejemplos son ficticios. El progreso y los borradores se almacenan en el navegador, no en un servidor. Los motores de programación descargan dependencias externas (Pyodide, sql.js, webR) al ejecutarse; los simuladores gráficos y preguntas numéricas funcionan sin cargarlas. Ejecuta únicamente código de confianza, sin secretos o datos confidenciales.

## Desarrollo
```sh
python3 -m http.server 8000
```
Abre http://localhost:8000. No necesita compilación ni servidor de aplicaciones.

## GitHub Pages
Publicación estática desde la carpeta raíz de main.


## Estudio guiado
Cada lección incluye una pregunta de familiarización con una explicación desplegable. En Práctica, la comprobación de código propio o una respuesta válida habilita el solucionario de ese ejercicio. Ejecutar, enviar la plantilla sin cambios o copiar el ejemplo sin modificarlo no habilita la solución. En los cuestionarios se muestran las explicaciones tras enviar las respuestas. Los intentos se guardan localmente junto al progreso. El bloqueo es didáctico, ya que el sitio estático entrega el código al navegador.

El tema inicial es azul oscuro. Los iconos de Python, SQLite, RStudio y Stata provienen de [Devicon](https://github.com/devicons/devicon) y se sirven desde assets con su [licencia MIT](assets/devicon-LICENSE.txt).

## Ayuda para corregir prácticas
En **Práctica**, pulsa **Comprobar** o **Validar respuesta**. Ante un error, «Cómo corregirlo» propone un ajuste y permite regresar al editor o a la respuesta. Si se identifica una línea, el editor la selecciona. Los ejercicios de estructura con `PRAGMA table_info` indican la columna que difiere, el tipo y los problemas de clave primaria.

**Buscar casos resueltos** consulta la [API de Stack Exchange](https://api.stackexchange.com/docs/advanced-search) a petición del estudiante. Busca preguntas con respuesta aceptada en Stack Overflow en español y, si no hay resultados, en inglés. Para Stata busca directamente en inglés. Usa etiquetas y temas predefinidos, sin enviar borradores, respuestas ni mensajes de error. Las referencias son complementarias y no intervienen en la calificación. Si la API falla, la recomendación local permanece disponible.
