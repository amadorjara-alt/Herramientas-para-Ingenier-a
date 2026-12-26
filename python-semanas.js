// Ruta compacta e independiente elaborada a partir del sílabo facilitado por el estudiante.
export function buildPythonWeeks(base, lesson){
  const byId=new Map(base.units.flatMap(u=>u.lessons).map(l=>[l.id,l]));
  const existing=(id,title,extra={})=>{
    const l=byId.get(id);
    if(!l)throw new Error("No existe la práctica "+id);
    return {...l,title,...extra};
  };
  const L=(id,title,theory,example,task,starter,solution,expected,hint,extra={})=>
    lesson(title,theory,example,task,starter,solution,expected,hint,{id:"fp-"+id,...extra});
  const Q=(prompt,options,answer,explanation,code)=>({prompt,options,answer,explanation,...(code?{code}:{})});
  const quiz=(id,title,theory,questions)=>L(id,title,theory+" Responde todas las preguntas. Recibirás una explicación al corregir. Objetivo de práctica: 70 %; puedes repetirlo.","","Resuelve las "+questions.length+" preguntas de selección única.","","","","",{quiz:questions});
  const qIntro=[
    Q("¿Qué describe un algoritmo?",["Una secuencia finita de pasos para resolver un problema","Una marca de computadora","Una variable de texto"],0,"Los algoritmos representan soluciones ordenadas antes de programar."),
    Q("¿Cuál es el tipo de dato de '35'?",["int","str","float"],1,"Las comillas crean una cadena de texto."),
    Q("¿Qué imprime este código?",["15","18","21"],1,"Primero se evalúa 3 * 4 y luego se suma 6.","print(6 + 3 * 4)"),
    Q("¿Qué valor queda en acumulador?",["8","12","20"],2,"La asignación compuesta agrega 8 al valor previo 12.","acumulador = 12\nacumulador += 8"),
    Q("¿Qué función permite leer una entrada de texto?",["input()","print()","round()"],0,"input() lee una línea y devuelve str."),
    Q("¿Qué nombre es válido como identificador?",["3dato","dato_3","for"],1,"Puede contener letras, dígitos y guion bajo, sin empezar por dígito ni ser palabra reservada."),
    Q("¿Cuál es el propósito de un contador?",["Registrar cuántas veces ocurre algo","Almacenar necesariamente texto","Devolver un archivo"],0,"Un contador se incrementa cuando ocurre un evento.")
  ];
  const qSelect=[
    Q("¿Qué imprime el programa?",["ALTA","NORMAL","No imprime"],0,"70 es mayor que 60, así que se ejecuta el bloque if.","t = 70\nif t > 60:\n    print('ALTA')"),
    Q("¿Qué devuelve 5 >= 5?",["False","True","5"],1,"El operador incluye la igualdad."),
    Q("¿Qué operador exige que ambas condiciones se cumplan?",["or","not","and"],2,"and requiere que las dos condiciones sean verdaderas."),
    Q("¿Qué imprime el programa?",["A","B","C"],1,"La primera condición es falsa, la segunda verdadera.","x = 8\nif x >= 10:\n    print('A')\nelif x >= 5:\n    print('B')\nelse:\n    print('C')"),
    Q("¿Cuándo se ejecuta else?",["Cuando ninguna condición anterior es verdadera","Siempre","Antes de if"],0,"else cubre los casos restantes."),
    Q("¿Qué caso tiene la función de alternativa general?",["case _","case default","case None"],0,"El patrón _ coincide con cualquier valor."),
    Q("¿Qué operador comprueba igualdad?",["=","==",">="],1,"= es asignación; == realiza la comparación.")
  ];
  const qLoops=[
    Q("¿Qué imprime el código?",["4","3","2"],1,"range(3) contiene 0, 1 y 2: se realizan tres iteraciones.","print(len(range(3)))"),
    Q("¿Cuántas veces se ejecuta print?",["2","3","4"],1,"El límite 4 está excluido; n toma 1, 2 y 3.","for n in range(1, 4):\n    print(n)"),
    Q("¿Cuál es la salida?",["3","6","10"],1,"Se suman 1, 2 y 3.","total = 0\nfor n in range(1,4):\n    total += n\nprint(total)"),
    Q("¿Qué estructura comprueba una condición antes de repetir?",["while","match","def"],0,"while evalúa su condición antes de cada iteración."),
    Q("¿Qué hace break?",["Sale del bucle más cercano","Pasa a la siguiente iteración","Reinicia la lista"],0,"break finaliza el bucle que lo contiene."),
    Q("¿Qué hace continue?",["Sale del programa","Omite el resto de la iteración actual","Duplica el contador"],1,"continue continúa con la siguiente iteración.")
  ];
  const qArrays=[
    Q("¿Qué imprime el programa?",["10","20","30"],1,"El índice 1 se refiere al segundo elemento.","v = [10, 20, 30]\nprint(v[1])"),
    Q("¿Qué devuelve len([2, 4, 6])?",["3","6","12"],0,"len cuenta elementos."),
    Q("¿Qué método agrega un elemento al final de una lista?",["pop()","append()","sort()"],1,"append incorpora un elemento al final."),
    Q("¿Cómo accedes a la segunda fila y primera columna?",["m[2][1]","m[0][1]","m[1][0]"],2,"Los índices comienzan en cero."),
    Q("¿Qué muestra el programa?",["6","7","9"],0,"La segunda fila es [5, 6]; su segundo elemento es 6.","m = [[3,4],[5,6]]\nprint(m[1][1])"),
    Q("¿Cuál es la suma de todos los elementos?",["10","6","4"],0,"1 + 2 + 3 + 4 es 10.","m = [[1,2],[3,4]]"),
    Q("¿Qué estructura se utiliza habitualmente para recorrer una matriz?",["Un if sin bucles","Dos bucles anidados","Solo una llamada a input()"],1,"Un bucle recorre las filas y otro sus elementos."),
    Q("¿Qué produce v[-1] para v = [8, 12, 20]?",["8","12","20"],2,"-1 selecciona el último elemento.")
  ];
  const qMod=[
    Q("¿Qué palabra clave define una función?",["def","classify","func"],0,"def introduce la definición de una función."),
    Q("¿Qué devuelve la llamada?",["6","9","None"],1,"La función devuelve 3 * 3.","def square(x):\n    return x*x\nprint(square(3))"),
    Q("¿Qué devuelve una función sin return explícito?",["0","None","False"],1,"Al terminar sin return explícito, Python devuelve None."),
    Q("¿Qué imprime el programa al final?",["4","9","13"],1,"La x asignada dentro de f es local, no modifica el nombre global.","x = 9\ndef f():\n    x = 4\nf()\nprint(x)"),
    Q("¿Qué permite import math?",["Acceder a funciones del módulo math","Borrar variables","Leer cualquier archivo automáticamente"],0,"import vincula un módulo que puedes utilizar."),
    Q("¿Qué describe el diseño top-down?",["Dividir una solución general en subproblemas pequeños","Escribir todo sin funciones","Ordenar únicamente listas"],0,"El diseño descendente descompone el problema en partes manejables."),
    Q("¿Qué modo de open permite agregar nuevas líneas sin borrar el contenido anterior?",["r","w","a"],2,"El modo a agrega datos al final."),
    Q("¿Cuál es el resultado?",["['A', 'B']","AB","'A,B'"],0,"split(',') separa la cadena en una lista.","print('A,B'.split(','))"),
    Q("¿Para qué se usa with open(...) as f?",["Para cerrar el archivo automáticamente al abandonar el bloque","Para borrar el archivo","Para crear una función global"],0,"El gestor de contexto cierra el archivo incluso si ocurre una excepción."),
    Q("¿Qué método elimina espacios al principio y al final de una cadena?",["join()","strip()","append()"],1,"strip retira caracteres de espacio en los extremos.")
  ];
  const units=[
    {title:"Semana 1 · Introducción a la programación",lessons:[
      L("1-algoritmos","Algoritmos y pseudocódigo",
        "Analiza el problema, identifica los datos de entrada, diseña los pasos y verifica el resultado. El pseudocódigo expresa la solución sin depender de un lenguaje. Por ejemplo: LEER base y altura; área ← base * altura; MOSTRAR área. Python es un lenguaje de propósito general; su intérprete ejecuta el programa. Un editor permite escribirlo y una herramienta de depuración ayuda a revisar sus pasos.",
        "base = 6\naltura = 4\narea = base * altura\nprint(area)",
        "Traduce el pseudocódigo de un rectángulo: base = 8, altura = 5, calcular área y mostrarla.",
        "base = 8\naltura = 5\n# Calcula y muestra el área",
        "base = 8\naltura = 5\narea = base * altura\nprint(area)","40","Multiplica base por altura y usa print()."),
      existing("python-0-1","int, float, str y bool: tipos y variables",{
        theory:"Los valores tienen tipos: int para enteros, float para decimales, str para texto y bool para True/False. Un identificador identifica una variable; sus nombres no deben comenzar con un número ni ser palabras reservadas. La asignación = guarda un valor y el uso de MAYÚSCULAS para constantes es una convención. int() y float() convierten cadenas numéricas. type() permite consultar un tipo."}),
      existing("pe1-2-4","+, -, *, /, //, % y **: expresiones")
    ]},
    {title:"Semana 2 · Estructuras secuenciales",lessons:[
      existing("pe1-2-5","input() y print(): entrada y salida",{
        theory:"Un programa secuencial ejecuta sus instrucciones de arriba hacia abajo: entrada de datos, proceso y salida. input() lee una línea como str; int() o float() convierten números. print() muestra el resultado. Escribe las entradas en el panel del laboratorio y comprueba el proceso paso a paso."}),
      L("2-contadores","= y +=: contadores y acumuladores",
        "Un contador registra cuántos elementos se procesan; un acumulador suma sus valores. Se inicializan, normalmente en cero, y se actualizan después de cada lectura. Aquí se practican como instrucciones secuenciales; más adelante se aplicarán dentro de bucles.",
        "count = 0\ntotal = 0\ncount += 1\ntotal += 15\ncount += 1\ntotal += 20\nprint(count)\nprint(total)",
        "Registra tres lecturas: 12, 15 y 18. Incrementa el contador y acumula cada valor. Imprime primero el contador y luego el total.",
        "count = 0\ntotal = 0\n# Registra las tres lecturas",
        "count = 0\ntotal = 0\ncount += 1\ntotal += 12\ncount += 1\ntotal += 15\ncount += 1\ntotal += 18\nprint(count)\nprint(total)","3\n45","Incrementa count en 1 y suma cada lectura a total.")
    ]},
    {title:"Semana 3 · Práctica calificada I",lessons:[
      quiz("3-pc1","Repaso y práctica calificada I","Repaso de las semanas 1 y 2: algoritmos, tipos, operadores, entrada/salida y estructuras secuenciales.",qIntro)
    ]},
    {title:"Semana 4 · Estructuras selectivas I",lessons:[
      existing("pe1-3-logic","==, <, >, and y or: condiciones",{
        theory:"En programación estructurada se combinan secuencia, selección e iteración. == compara igualdad, != desigualdad, < y > comparan valores; <= y >= incluyen el límite. and exige que ambas condiciones sean verdaderas; or exige al menos una; not invierte el resultado."}),
      L("4-if","if: selección simple (SI)","if ejecuta un bloque únicamente cuando la condición es verdadera. Python usa indentación para agrupar las instrucciones. Si la condición es falsa, el programa continúa después del bloque.",
        "temperature = 67\nif temperature >= 60:\n    print('ALERTA')\nprint('FIN')",
        "Si la presión es mayor a 5, imprime ALERTA. Después imprime FIN siempre. Usa presión 7.",
        "pressure = 7\n# Escribe la condición\nprint('FIN')",
        "pressure = 7\nif pressure > 5:\n    print('ALERTA')\nprint('FIN')","ALERTA\nFIN","Usa if pressure > 5: e indenta solamente ALERTA.")
    ]},
    {title:"Semana 5 · Estructuras selectivas II",lessons:[
      existing("pe1-3-elif","if, elif y else: selección doble y múltiple"),
      L("5-match","match y case: SEGÚN–SEA","match compara un valor con patrones case. Se ejecuta el primer caso compatible. case _ cubre los valores restantes. Es el equivalente de una selección SEGÚN–SEA para casos simples en Python 3.10 o posterior.",
        "option = 2\nmatch option:\n    case 1:\n        print('AGUA')\n    case 2:\n        print('ENERGIA')\n    case _:\n        print('OTRO')",
        "Con opción 3, selecciona 1 para AGUA, 2 para ENERGIA, 3 para LAB y cualquier otra opción para OTRO.",
        "option = 3\nmatch option:\n    case 1:\n        print('AGUA')\n    # Completa los casos",
        "option = 3\nmatch option:\n    case 1:\n        print('AGUA')\n    case 2:\n        print('ENERGIA')\n    case 3:\n        print('LAB')\n    case _:\n        print('OTRO')","LAB","Añade case 2, case 3 y case _: con la indentación de case 1.")
    ]},
    {title:"Semana 6 · Práctica calificada II",lessons:[
      quiz("6-pc2","Repaso y práctica calificada II","Evaluación de las semanas 4 y 5: condiciones, selección simple, doble, múltiple y SEGÚN–SEA.",qSelect)
    ]},
    {title:"Semana 7 · Estructuras iterativas",lessons:[
      existing("python-0-3","for y range(): repetir y acumular"),
      existing("pe1-3-while","while, break y continue: bucles",{
        theory:"while evalúa la condición antes de cada repetición; actualiza su variable de control para evitar bucles infinitos. break termina el bucle más cercano y continue pasa a la siguiente iteración. En un bucle con contador, el incremento o decremento debe ejecutarse también cuando se omiten pasos."})
    ]},
    {title:"Semana 8 · Examen parcial",lessons:[
      quiz("8-parcial","Simulacro de examen parcial","Evaluación acumulativa de las semanas 1 a 7: secuencias, selección y repetición.",[qIntro[0],qIntro[2],qIntro[3],qIntro[4],qSelect[2],qSelect[3],qSelect[5],...qLoops])
    ]},
    {title:"Semana 9 · Arreglos I: vectores",lessons:[
      existing("python-1-0","list y []: vectores unidimensionales",{
        theory:"Un vector es un arreglo unidimensional de elementos. En Python básico lo representamos con una lista, declarada con [ ] (las listas admiten tamaños variables y tipos distintos, aunque aquí guardamos números). Los índices empiezan en 0; v[0] accede al primer elemento y v[-1] al último. len(), sum(), min() y max() permiten calcular medidas del vector. Para datos numéricos de ingeniería, también puedes recorrerlo con for."}),
      existing("pe1-3-6","append(), pop() y sort(): editar vectores",{
        theory:"Los métodos append(x) e insert(i,x) agregan elementos; pop(i) elimina y devuelve un elemento; remove(x) retira un valor. sort() ordena la lista original y sorted(v) devuelve otra lista ordenada. El segmento v[a:b] extrae posiciones desde a hasta antes de b."})
    ]},
    {title:"Semana 10 · Arreglos II: matrices",lessons:[
      L("10-matriz","[][]: declarar y acceder a matrices","Un arreglo bidimensional tiene filas y columnas. En Python se representa como una lista que contiene listas. m[fila][columna] accede a una celda. Ambas posiciones empiezan en cero; usa len(m) para contar filas y len(m[0]) para columnas de una matriz rectangular.",
        "m = [[10, 20, 30], [40, 50, 60]]\nprint(m[1][2])\nprint(len(m))\nprint(len(m[0]))",
        "En m = [[3, 6, 9], [12, 15, 18]], muestra el elemento de la segunda fila y tercera columna.",
        "m = [[3, 6, 9], [12, 15, 18]]\n# Escribe el acceso",
        "m = [[3, 6, 9], [12, 15, 18]]\nprint(m[1][2])","18","Usa m[1][2]; las posiciones comienzan en cero."),
      L("10-recorrer","for anidado: recorrer y sumar matrices","Un bucle externo recorre cada fila y otro interno recorre sus elementos. Este patrón permite acumular datos, obtener sumas por filas o columnas, o construir una nueva matriz. Evita reutilizar la misma lista de fila al crear matrices mutables.",
        "matrix = [[2, 4], [6, 8]]\nfor row in matrix:\n    print(sum(row))",
        "Calcula e imprime la suma de todos los elementos de [[1,2,3],[4,5,6]] usando dos bucles for.",
        "matrix = [[1, 2, 3], [4, 5, 6]]\ntotal = 0\n# Recorre cada fila y cada valor\nprint(total)",
        "matrix = [[1, 2, 3], [4, 5, 6]]\ntotal = 0\nfor row in matrix:\n    for value in row:\n        total += value\nprint(total)","21","Usa for row in matrix: y después for value in row:.")
    ]},
    {title:"Semana 11 · Repaso y práctica calificada III",lessons:[
      quiz("11-pc3","Repaso y práctica calificada III","Repaso de vectores y matrices de las semanas 9–10 y estructuras repetitivas. Simulacro de la tercera práctica programada en el sílabo.",[...qLoops.slice(1,4),...qArrays])
    ]},
    {title:"Semana 12 · Programación modular I",lessons:[
      existing("pe1-4-3","def y return: funciones y parámetros",{
        theory:"La programación modular divide el programa en subprogramas. def define una función y return devuelve su resultado. Los parámetros son nombres declarados al definir la función; los argumentos son los valores que se pasan al llamarla. Se pueden pasar por posición o por nombre y definir valores por defecto. Python vincula los parámetros a los objetos recibidos: reasignar un parámetro no modifica el nombre del llamador, pero mutar un objeto compartido, como una lista, sí puede afectarlo."}),
      existing("pe1-4-4","Alcance: variables globales y locales")
    ]},
    {title:"Semana 13 · Programación modular II",lessons:[
      L("13-library","import y from: crear librerías","Los módulos contienen funciones y variables reutilizables. Por ejemplo, import math o from math import sqrt acceden a la biblioteca estándar. Para crear un módulo propio, escribe tus funciones en conversion.py y usa from conversion import cm desde otro programa. Aquí el laboratorio utiliza una carpeta virtual y crea el archivo antes de cargarlo; no se trata de un archivo permanente del dispositivo.",
        "from pathlib import Path\nfrom runpy import run_path\n\nPath('studio_conversion.py').write_text('def cm(m):\\n    return m * 100\\n', encoding='utf-8')\nmodule = run_path('studio_conversion.py')\nprint(module['cm'](2))",
        "Crea el módulo studio_units.py con una función mm(m) para devolver metros en milímetros. Cárgalo mediante run_path y usa mm(3). Imprime el resultado.",
        "from pathlib import Path\nfrom runpy import run_path\n\n# Crea el archivo con la función y cárgalo\n",
        "from pathlib import Path\nfrom runpy import run_path\nPath('studio_units.py').write_text('def mm(m):\\n    return m * 1000\\n', encoding='utf-8')\nmodule = run_path('studio_units.py')\nprint(module['mm'](3))","3000","Define el texto de la función con \\n, escribe el archivo y llama module['mm'](3)."),
      existing("pe1-4-1-2","Top-down: dividir problemas en funciones",{
        theory:"El diseño top-down comienza con el problema general y lo descompone en subproblemas hasta obtener funciones sencillas. Define las entradas y salidas de cada tarea, implementa las funciones pequeñas y combina sus resultados. Por ejemplo, una función principal puede llamar a una función de cálculo y otra de presentación."})
    ]},
    {title:"Semana 14 · Archivos y cadenas",lessons:[
      L("14-files","open(), write() y read(): archivos","open(ruta, modo, encoding) abre un archivo de texto. 'w' crea o reemplaza, 'a' agrega al final y 'r' lee. with cierra el archivo automáticamente. write() registra texto y read() recupera el contenido; también puedes recorrer líneas y utilizar split() para separar campos. El laboratorio trabaja con archivos de ejemplo en el sistema virtual de Python, no con el disco del usuario.",
        "with open('studio_readings.txt', 'w', encoding='utf-8') as f:\n    f.write('12\\n15\\n18\\n')\nwith open('studio_readings.txt', 'r', encoding='utf-8') as f:\n    print(f.read().strip())",
        "Guarda dos lecturas, 20 y 25, en studio_measurements.txt, una por línea. Lee el archivo y muestra su contenido sin el salto final.",
        "# Usa with open para escribir y volver a leer\n",
        "with open('studio_measurements.txt', 'w', encoding='utf-8') as f:\n    f.write('20\\n25\\n')\nwith open('studio_measurements.txt', 'r', encoding='utf-8') as f:\n    print(f.read().strip())","20\n25","Abre en modo 'w' y luego en modo 'r'. Usa \\n para separar las líneas."),
      L("14-strings","strip(), split() y f-strings: cadenas","Una cadena es una secuencia de caracteres. strip() retira espacios de los extremos; split(sep) separa campos; join() los une, e int() o float() convierten campos numéricos. Los f-strings muestran valores con formato. Estas operaciones permiten interpretar registros leídos de archivos.",
        "line = ' Motor, 1200 '\nparts = line.strip().split(',')\nname = parts[0].strip()\ncost = float(parts[1])\nprint(f'{name}: {cost:.2f}')",
        "Procesa ' Sensor, 180 ' y muestra exactamente Sensor: 180.00.",
        "line = ' Sensor, 180 '\n# Separa y formatea los campos",
        "line = ' Sensor, 180 '\nparts = line.strip().split(',')\nprint(f'{parts[0].strip()}: {float(parts[1]):.2f}')","Sensor: 180.00","Usa strip(), split(',') y el formato :.2f.")
    ]},
    {title:"Semana 15 · Práctica calificada IV",lessons:[
      quiz("15-pc4","Repaso y práctica calificada IV","Simulacro sobre programación modular, parámetros, librerías, archivos y cadenas (semanas 12–14). El sílabo también reserva esta semana para sustentación de proyectos; este laboratorio se centra en la evaluación de los conceptos.",qMod)
    ]},
    {title:"Preparación opcional",lessons:[existing("pe1-pcep","Simulacro complementario PCEP (no oficial)")]}
  ];
  return {...base,short:"Fundamentos de Programación",intro:"Ruta compacta por semanas del sílabo universitario: algoritmos, control de flujo, vectores, matrices, modularidad y archivos. Aprende con Python real.",source:"Basado en el sílabo de Fundamentos de Programación facilitado por el estudiante. Prácticas y evaluaciones originales; no son exámenes oficiales.",sourceUrl:null,units};
}
