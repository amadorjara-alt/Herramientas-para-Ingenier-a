// Prácticas originales alineadas al cronograma U0149 de la UPCH (2025-2).
// No reproduce exámenes universitarios ni forma parte de una plataforma oficial.
export function buildPythonUPCH(pe1, previous, lesson){
  const byId=new Map([...pe1.units,...previous.units].flatMap(u=>u.lessons).map(l=>[l.id,l]));
  const use=(id,title,extra={})=>{
    const l=byId.get(id);if(!l)throw new Error("No existe "+id);
    return {...l,title,...extra};
  };
  const L=(id,title,theory,example,task,starter,solution,expected,hint,extra={})=>
    lesson(title,theory,example,task,starter,solution,expected,hint,{id:"upch-"+id,...extra});
  const Q=(prompt,options,answer,explanation,code)=>({prompt,options,answer,explanation,...(code?{code}:{})});
  const quiz=(id,title,description,questions)=>L(id,title,description+" Estas son preguntas originales de repaso, no una evaluación universitaria oficial. Corrige tus respuestas y vuelve a intentarlo si lo necesitas.","","Resuelve las "+questions.length+" preguntas.","","","","",{quiz:questions});
  const qIntro=[
    Q("¿Qué representa un rombo en un diagrama de flujo?",["Una decisión","Un proceso de cálculo","El inicio o final"],0,"El rombo representa una condición con posibles rutas."),
    Q("¿Qué tipo devuelve input()?",["int","str","bool"],1,"input() lee texto; conviene convertirlo explícitamente cuando se necesite un número."),
    Q("¿Qué imprime el código?",["18","20","30"],1,"La multiplicación precede a la suma: 8 + 3*4 = 20.","print(8 + 3 * 4)"),
    Q("¿Qué devuelve 3 < 5 and 7 > 8?",["True","False","7"],1,"La segunda comparación es falsa; and exige que ambas sean verdaderas."),
    Q("¿Qué imprime el programa?",["A","B","Nada"],0,"La condición se cumple.","x = 12\nif x > 10:\n    print('A')\nelse:\n    print('B')"),
    Q("¿Qué imprime el código?",["A","B","C"],1,"El if externo es verdadero y el interno falso, así que el else interno muestra B.","x = 7\nif x > 0:\n    if x > 10:\n        print('A')\n    else:\n        print('B')\nelse:\n    print('C')"),
    Q("¿Qué valor queda en total?",["5","10","15"],2,"El acumulador empieza en 10 y agrega 5.","total = 10\ntotal += 5"),
    Q("¿Qué nombre es válido en Python?",["4datos","dato_4","if"],1,"Un identificador no empieza por dígito ni puede ser palabra reservada.")
  ];
  const qLoops=[
    Q("¿Cuántas veces se imprime n?",["2","3","4"],1,"n toma 1, 2 y 3.","n = 1\nwhile n < 4:\n    print(n)\n    n += 1"),
    Q("¿Qué resultado muestra el código?",["5","6","9"],1,"Suma 1+2+3.","s = 0\nfor n in range(1, 4):\n    s += n\nprint(s)"),
    Q("¿Qué significa break?",["Omitir una iteración","Terminar el bucle más cercano","Reiniciar el programa"],1,"break abandona el bucle que contiene la instrucción."),
    Q("¿Qué significa continue?",["Saltar el resto de la iteración","Terminar todo el programa","Volver a ejecutar el bloque desde el comienzo sin evaluar la condición"],0,"continue pasa a la siguiente iteración."),
    Q("¿Cuántas parejas se procesan?",["3","5","6"],2,"Por cada una de dos filas se procesan tres columnas.","for i in range(2):\n    for j in range(3):\n        print(i, j)"),
    Q("¿Qué valores contiene range(2, 7, 2)?",["2, 4, 6","2, 4, 6, 7","2, 3, 4, 5, 6"],0,"El paso es 2 y el límite superior no se incluye."),
    Q("¿Qué sucede si una condición while nunca se vuelve falsa?",["El bucle puede continuar indefinidamente","Python lo convierte en un if","El bucle termina en dos pasos"],0,"Hace falta actualizar la condición o usar una salida explícita.")
  ];
  const qStrings=[
    Q("¿Qué imprime el código?",["P","y","n"],1,"Python indexa desde cero.","print('Python'[1])"),
    Q("¿Qué devuelve 'Python'[0:3]?",["Pyt","yth","Pyth"],0,"El segmento incluye índices 0, 1 y 2."),
    Q("¿Cuál es el resultado?",["2","3","5"],1,"Hay tres letras a en la cadena.","print('banana'.count('a'))"),
    Q("¿Qué devuelve ' A,B '.strip().split(',')?",["['A', 'B']","'AB'","[' A', 'B ']"],0,"strip quita espacios externos y split divide por coma."),
    Q("¿Qué muestra el programa?",["LAB","lab","Lab"],0,"upper() produce una cadena en mayúsculas.","print('lab'.upper())"),
    Q("¿Qué se entiende por diseño descendente?",["Dividir un problema en subproblemas y funciones","Ordenar datos de mayor a menor","Crear una sola función sin parámetros"],0,"El diseño top-down descompone el problema en partes manejables."),
    Q("¿Qué salida tiene el código?",["3","9","None"],1,"area devuelve el producto del argumento por sí mismo.","def area(x):\n    return x*x\nprint(area(3))")
  ];
  const qLists=[
    Q("¿Qué imprime el programa?",["10","20","30"],1,"El índice 1 selecciona el segundo elemento.","v = [10,20,30]\nprint(v[1])"),
    Q("¿Cuál es el resultado de len([1, 2, 3])?",["3","6","2"],0,"len cuenta los elementos."),
    Q("¿Qué método añade un elemento al final de una lista?",["pop()","append()","sort()"],1,"append modifica la lista incorporando un elemento."),
    Q("¿Qué imprime el programa?",["4","6","7"],1,"El índice [1][0] selecciona la primera columna de la segunda fila.","m = [[2,4],[6,8]]\nprint(m[1][0])"),
    Q("¿Cuál es la suma de las cuatro celdas?",["10","4","6"],0,"1+2+3+4 = 10.","m = [[1,2],[3,4]]"),
    Q("¿Qué imprime el programa al final?",["2","9","11"],1,"x dentro de f es local.","x = 9\ndef f():\n    x = 2\nf()\nprint(x)"),
    Q("¿Qué devuelve una función que termina sin return explícito?",["None","0","False"],0,"El valor implícito es None.")
  ];
  const units=[
    {title:"Semana 1 · Introducción a la programación",lessons:[
      use("fp-1-algoritmos","Algoritmos y diagramas de flujo",{
        theory:"Un algoritmo define pasos finitos para resolver un problema: identificar la entrada, diseñar el proceso, obtener la salida y verificar resultados. En un diagrama de flujo se representa el inicio y fin con óvalos, entrada/salida con paralelogramos, cálculos con rectángulos y decisiones con rombos. Para el área de un rectángulo: INICIO → leer base y altura → multiplicar → mostrar área → FIN. El pseudocódigo expresa los mismos pasos sin depender de un lenguaje. Python implementa el algoritmo."}),
      use("pe1-2-5","input(), print() y tipos de datos",{
        theory:"Python ejecuta las instrucciones secuencialmente. = asocia valores a nombres; int representa enteros, float decimales, str texto y bool valores lógicos. +, -, *, / y ** permiten calcular; input() lee texto, int() y float() convierten valores y print() muestra resultados. Los identificadores distinguen mayúsculas de minúsculas."})
    ]},
    {title:"Semana 2 · Estructuras selectivas simples",lessons:[
      use("fp-4-if","if, ==, < y >: expresiones Booleanas",{
        theory:"Una condición devuelve True o False. == compara igualdad, != desigualdad; <, >, <= y >= comparan magnitudes. and exige ambas condiciones; or exige al menos una; not invierte el valor. if ejecuta un bloque solo cuando la condición es verdadera. La indentación identifica qué instrucciones pertenecen al bloque."}),
      use("python-0-2","if y else: selección doble",{
        theory:"if ejecuta un bloque si la condición es verdadera y else ejecuta otro bloque cuando es falsa. Son alternativas excluyentes; luego continúa la ejecución fuera de ambas. Asegúrate de usar la misma indentación en las palabras if y else."})
    ]},
    {title:"Semana 3 · Estructuras selectivas anidadas",lessons:[
      L("3-nested1","if anidado: decisiones dentro de decisiones",
        "Un if puede contener otro if. La condición interna solo se evalúa cuando el flujo alcanza su bloque. Usa la indentación para relacionar cada else con su if. Esta estructura permite comprobar, por ejemplo, que un equipo está activo antes de evaluar su temperatura.",
        "active = True\ntemp = 68\nif active:\n    if temp >= 60:\n        print('ALERTA')\n    else:\n        print('NORMAL')\nelse:\n    print('APAGADO')",
        "Con activo=True y presión=7, imprime ALERTA si está activo y la presión es mayor que 5; NORMAL si está activo y la presión no supera 5; APAGADO si no está activo.",
        "active = True\npressure = 7\n# Escribe las decisiones anidadas",
        "active = True\npressure = 7\nif active:\n    if pressure > 5:\n        print('ALERTA')\n    else:\n        print('NORMAL')\nelse:\n    print('APAGADO')",
        "ALERTA","Primero comprueba active; dentro del bloque comprueba pressure."),
      L("3-nested2","if, elif y else: selección anidada múltiple",
        "elif evalúa otra condición cuando las anteriores no se cumplen. Puedes combinar ramas múltiples con if anidados para resolver clasificaciones con varios criterios. Ordena las condiciones de manera que los casos más específicos aparezcan antes que los generales.",
        "area = 'Lab'\ncount = 12\nif area == 'Lab':\n    if count >= 20:\n        print('ALTO')\n    elif count >= 10:\n        print('MEDIO')\n    else:\n        print('BAJO')\nelse:\n    print('OTRA AREA')",
        "Clasifica área 'Agua' con caudal 55: si el área es Agua, imprime ALTO para caudal de 75 o más, MEDIO para 50 o más y BAJO en los demás casos. Para otra área imprime OTRO.",
        "area = 'Agua'\nflow = 55\n# Completa las condiciones",
        "area = 'Agua'\nflow = 55\nif area == 'Agua':\n    if flow >= 75:\n        print('ALTO')\n    elif flow >= 50:\n        print('MEDIO')\n    else:\n        print('BAJO')\nelse:\n    print('OTRO')",
        "MEDIO","Comprueba primero el área y después los intervalos con if, elif y else.")
    ]},
    {title:"Semana 4 · Repetición de acciones",lessons:[
      use("fp-2-contadores","Contadores y acumuladores: repetir acciones",{
        theory:"Un contador registra la cantidad de eventos; un acumulador suma sus valores. Se inicializan antes de repetir una operación y se actualizan en cada paso. Por ejemplo, count += 1 registra una lectura y total += value añade su magnitud. Los bucles automatizan estas operaciones y pueden controlarse mediante condiciones o una cantidad de repeticiones."})
    ]},
    {title:"Semana 5 · Estructuras repetitivas simples I y II",lessons:[
      use("pe1-3-while","while: repetir según una condición",{
        theory:"while comprueba una condición antes de cada iteración. Dentro del bloque se actualiza la variable de control hasta que la condición se vuelve falsa. Inicializar y actualizar el contador evita que el bucle continúe indefinidamente."}),
      L("5-sentinel","while e input(): repetir hasta un valor centinela",
        "Un centinela indica el fin de una secuencia de entradas. Inicializa un acumulador, lee un valor y repite mientras sea distinto del centinela. Al final de cada iteración lee el valor siguiente. El valor centinela no forma parte de los datos acumulados.",
        "total = 0\nvalue = 3\nwhile value > 0:\n    total += value\n    value -= 1\nprint(total)",
        "Lee valores con input() y acumúlalos hasta recibir 0. Imprime el total. Entradas del reto: 5, 8 y 0.",
        "total = 0\nvalue = int(input())\nwhile value != 0:\n    # Actualiza el total\n    value = int(input())\nprint(total)",
        "total = 0\nvalue = int(input())\nwhile value != 0:\n    total += value\n    value = int(input())\nprint(total)",
        "13","Suma value dentro del while y vuelve a leer con input().",{stdin:"5\n8\n0"})
    ]},
    {title:"Semana 6 · Estructuras repetitivas simples III",lessons:[
      L("6-loopcontrol","break y continue: controlar iteraciones",
        "break termina inmediatamente el bucle más cercano. continue omite el resto de la iteración y continúa con la siguiente. Se usan para descartar valores o terminar una búsqueda cuando se alcanza el objetivo. En while, asegúrate de actualizar el control cuando uses continue.",
        "for n in range(1,8):\n    if n == 6:\n        break\n    if n % 2 == 0:\n        continue\n    print(n)",
        "Recorre los números del 1 al 10; detén el bucle al llegar a 8 y omite los pares. Imprime los impares restantes, uno por línea.",
        "for n in range(1, 11):\n    # Completa el control\n    pass",
        "for n in range(1, 11):\n    if n == 8:\n        break\n    if n % 2 == 0:\n        continue\n    print(n)",
        "1\n3\n5\n7","Usa break al llegar a 8 y continue para n % 2 == 0.")
    ]},
    {title:"Semana 7 · For-in y bucles anidados I",lessons:[
      use("python-0-3","for e in, range(): recorrer secuencias",{
        theory:"for recorre sucesivamente los elementos de un iterable. range(inicio, fin, paso) genera enteros hasta antes de fin; puedes utilizarlo para repetir un número definido de veces. Un acumulador permite obtener una suma o un contador durante el recorrido."}),
      L("7-nested","for anidado: combinar repeticiones",
        "Los bucles anidados repiten un bucle interno por cada iteración del externo. Si el exterior realiza m iteraciones y el interior n, el cuerpo interno se ejecuta m·n veces. Cada bucle debe utilizar una variable de control distinta.",
        "for i in range(1,3):\n    for j in range(1,4):\n        print(i, j)",
        "Usa dos bucles for: i entre 1 y 2, j entre 1 y 3. Imprime cuántas parejas se forman.",
        "count = 0\n# Escribe los dos bucles\nprint(count)",
        "count = 0\nfor i in range(1,3):\n    for j in range(1,4):\n        count += 1\nprint(count)",
        "6","Cada pareja incrementa count una vez.")
    ]},
    {title:"Semana 9 · Bucles anidados II y cadenas I",lessons:[
      L("9-nested","Bucles anidados: filtrar combinaciones",
        "Puedes incluir una selección dentro de bucles anidados. Esto permite contar solo las parejas que cumplen una condición, construir patrones o buscar combinaciones sin mantener todos los valores en memoria.",
        "for i in range(1,4):\n    for j in range(1,4):\n        if i == j:\n            print(i,j)",
        "Cuenta cuántas parejas (i,j) con i y j de 1 a 4 cumplen que i+j es un número par. Imprime el contador.",
        "count = 0\n# Recorre ambas variables y evalúa la condición\nprint(count)",
        "count = 0\nfor i in range(1,5):\n    for j in range(1,5):\n        if (i+j) % 2 == 0:\n            count += 1\nprint(count)",
        "8","Comprueba (i+j) % 2 == 0 dentro del segundo bucle."),
      L("9-string","str, len() y [:]: acceder a caracteres",
        "Una cadena str es una secuencia inmutable de caracteres. Los índices empiezan en cero; [-1] obtiene el último elemento. len() cuenta sus caracteres y s[inicio:fin] extrae un segmento hasta antes de fin. Los espacios también cuentan como caracteres.",
        "text = 'Python'\nprint(text[0])\nprint(text[0:3])\nprint(len(text))",
        "De la cadena 'INGENIERIA', imprime los tres primeros caracteres y su longitud, uno por línea.",
        "text = 'INGENIERIA'\n# Extrae y mide la cadena",
        "text = 'INGENIERIA'\nprint(text[:3])\nprint(len(text))",
        "ING\n10","Usa text[:3] y len(text).")
    ]},
    {title:"Semana 10 · Procesamiento de cadenas II y III",lessons:[
      L("10-traverse","for, in y +=: recorrer y contar caracteres",
        "for puede recorrer directamente una cadena. in comprueba si un carácter pertenece a otro conjunto de caracteres y un contador registra coincidencias. Como las cadenas son inmutables, se puede construir un nuevo texto mediante concatenación.",
        "word = 'banana'\ncount = 0\nfor ch in word:\n    if ch == 'a':\n        count += 1\nprint(count)",
        "Cuenta las vocales de 'matematica' mediante un bucle e imprime el total.",
        "word = 'matematica'\ncount = 0\n# Recorre la cadena\nprint(count)",
        "word = 'matematica'\ncount = 0\nfor ch in word:\n    if ch in 'aeiou':\n        count += 1\nprint(count)",
        "5","Usa for ch in word: y la condición ch in 'aeiou'."),
      use("fp-14-strings","strip(), split() y f-strings: procesar texto")
    ]},
    {title:"Semana 11 · Funciones y diseño descendente I",lessons:[
      use("pe1-4-1-2","Top-down: descomponer problemas en funciones",{
        theory:"El diseño descendente parte de un problema general y lo divide en subproblemas que pueden resolverse mediante funciones. Establece entradas, resultados y responsabilidades; luego prueba cada función y combina sus resultados para obtener la solución."})
    ]},
    {title:"Semana 12 · Funciones y diseño descendente II y III",lessons:[
      use("pe1-4-3","def y return: parámetros y resultados"),
      use("pe1-4-4","Alcance: variables locales y globales",{
        theory:"Una variable creada dentro de una función tiene normalmente alcance local. Puedes leer variables globales desde una función, pero reasignarlas requiere global. En programación modular conviene recibir parámetros y devolver valores con return en lugar de depender de variables globales. Al llamar funciones, Python vincula los parámetros a los objetos recibidos."})
    ]},
    {title:"Semana 13 · Métodos de cadenas y vectores I",lessons:[
      L("13-methods","lower(), upper(), replace() y find(): métodos de str",
        "lower() y upper() crean cadenas en minúsculas o mayúsculas. replace(a,b) reemplaza coincidencias y find(x) devuelve el índice de la primera coincidencia o -1. strip() elimina espacios externos y count(x) cuenta ocurrencias. Los métodos producen nuevos valores, pues str es inmutable.",
        "s = ' motor viejo '\nprint(s.strip().upper().replace('VIEJO','NUEVO'))\nprint(s.find('motor'))",
        "Convierte '  sensor roto  ' en SENSOR NUEVO usando strip(), upper() y replace(). Imprime el resultado.",
        "text = '  sensor roto  '\n# Normaliza y reemplaza",
        "text = '  sensor roto  '\nprint(text.strip().upper().replace('ROTO','NUEVO'))",
        "SENSOR NUEVO","Aplica los tres métodos encadenados."),
      use("python-1-0","list y []: listas y vectores unidimensionales")
    ]},
    {title:"Semana 14 · Vectores II y matrices I",lessons:[
      use("pe1-3-6","append(), pop() y sort(): operar con vectores"),
      use("fp-10-matriz","[][]: declarar y acceder a matrices")
    ]},
    {title:"Semana 15 · Matrices II",lessons:[
      use("fp-10-recorrer","for anidado: recorrer matrices y acumular")
    ]},
    {title:"Prácticas y evaluaciones",lessons:[
      quiz("pc1","Repaso PC 1 · conceptos y selección","Material complementario para repasar las semanas 1 a 4.",qIntro),
      quiz("pc2","Repaso PC 2 · repeticiones","Material complementario para repasar las estructuras repetitivas de las semanas 4 a 6.",[qIntro[6],...qLoops]),
      quiz("partial","Simulacro de examen parcial","Repaso acumulativo de las semanas 1 a 7.",[...qIntro.slice(0,6),...qLoops]),
      quiz("pc3","Repaso PC 3 · cadenas y funciones","Material complementario para repasar las semanas 9 a 11.",[qLoops[4],...qStrings]),
      quiz("final","Simulacro de examen final","Repaso de cadenas, funciones, listas, vectores y matrices de las semanas 9 a 15.",[...qStrings,...qLists]),
      use("pe1-pcep","Preparación opcional PCEP (no oficial)")
    ]}
  ];
  return {...pe1,short:"Fundamentos de Programación",intro:"U0149 · UPCH (2025-2). Practica algoritmos, selección, bucles, cadenas, funciones, vectores y matrices siguiendo el cronograma del curso.",source:"Ruta de aprendizaje independiente, basada en los contenidos del sílabo U0149 de la Universidad Peruana Cayetano Heredia (2025-2). Ejemplos propios, sin carácter oficial.",sourceUrl:null,units};
}
