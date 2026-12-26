# Herramientas para Ingeniería — Studio

Entorno web en español para practicar Python, SQL, R y Stata, con interfaz original, ejemplos de ingeniería, editor, consola, descarga de scripts y borradores guardados en el navegador.

## Lenguajes

- **Python:** Pyodide (WebAssembly), con carga de paquetes compatibles desde su repositorio. No incluye una terminal interactiva.
- **SQL:** SQLite mediante sql.js. Cada ejecución crea una base de datos en memoria; el script debe incluir las tablas y los datos necesarios.
- **R Studio:** interfaz propia para R mediante webR, con consola y gráficos; no es el producto RStudio de Posit.
- **Stata:** editor y exportación de archivos `.do`; ejecutar los scripts requiere una instalación de Stata con licencia.

Python, SQL y R descargan los motores desde CDN al ejecutar por primera vez. Se necesita conexión y un navegador moderno con soporte de WebAssembly. Para ver resultados en R, usa `print()` o `cat()`. Ejecuta solo código de confianza, sin secretos o datos confidenciales.

## Desarrollo local

Desde la raíz del repositorio, ejecuta:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000`. El proyecto no necesita compilación ni un servidor de aplicaciones.

## GitHub Pages

En Settings → Pages, selecciona como fuente **Deploy from a branch**, rama `main`, carpeta `/ (root)`. GitHub Pages en repositorios privados requiere un plan compatible de GitHub; no cambies la visibilidad del repositorio sin autorización.
