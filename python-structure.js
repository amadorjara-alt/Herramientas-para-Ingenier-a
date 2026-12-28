// U0149 · Fundamentos de Programación · UPCH 2025-II.
// Se preservan las lecciones existentes y se sigue el orden de sesiones del sílabo.
// Los retos nuevos son complementarios, no enunciados oficiales.
export function structurePython(course, lesson) {
  const old = new Map(course.units.flatMap(u=>u.lessons).map(l=>[l.id,l]));
  const use = id => {
    const item=old.get(id);
    if(!item)throw new Error("Lección Python no encontrada: "+id);
    return {...item};
  };
  const g=(week,weekTitle,session,sessionTitle,items)=>items.map(l=>({...l,week,weekTitle,session,sessionTitle}));
  const L=(id,title,theory,example,task,starter,solution,expected,hint,extra={})=>lesson(title,theory,example,task,starter,solution,expected,hint,{id:"u0149-"+id,...extra});
  const challenge=(id,title,theory,task,starter,solution,hint,tests)=>
    L(id,title,theory,solution,task,starter,solution,tests[0].expected,hint,{stdin:tests[0].stdin,tests});
  const T=(stdin,expected)=>({stdin,expected:String(expected)});
  const labs = [
    ...g(1,"Secuencias y entrada/salida",null,"Retos de práctica · Semana 1",[
      challenge("reto01","Reto 1 · Convierte minutos a horas",
        "Lee números con input(), convierte a int y usa división entera // y módulo %. Imprime los resultados separados por un espacio.",
        "Lee un número entero de minutos no negativo. Imprime las horas completas y los minutos restantes, separados por un espacio.",
        "minutos = int(input())\n# Calcula las horas y los minutos",
        "minutos = int(input())\nprint(minutos//60, minutos%60)",
        "El cociente entero cuenta horas y el residuo cuenta minutos.",[T("135","2 15"),T("60","1 0"),T("0","0 0")]),
      challenge("reto02","Reto 2 · Calcula el precio de un pedido",
        "Una expresión aritmética puede combinar cantidad y precio unitario. Usa formato de dos decimales.",
        "Lee cantidad entera y precio unitario decimal, uno por línea. Imprime el costo total con dos decimales.",
        "cantidad = int(input())\nprecio = float(input())\n# Imprime el total",
        "cantidad = int(input())\nprecio = float(input())\nprint(f'{cantidad*precio:.2f}')",
        "Multiplica y aplica el formato :.2f.",[T("7\n2.50","17.50"),T("0\n4.25","0.00"),T("3\n1.20","3.60")])
    ]),
    ...g(2,"Condicionales simples",null,"Retos de práctica · Semana 2",[
      challenge("reto03","Reto 3 · Par o impar",
        "El operador módulo devuelve el residuo. Un entero par deja residuo cero al dividirse entre dos.",
        "Lee un entero, imprime PAR si es par o IMPAR en caso contrario.",
        "n = int(input())\n# Escribe la condición",
        "n = int(input())\nif n % 2 == 0:\n    print('PAR')\nelse:\n    print('IMPAR')",
        "Usa if n % 2 == 0.",[T("12","PAR"),T("-7","IMPAR"),T("0","PAR")]),
      challenge("reto04","Reto 4 · Pertenece al intervalo",
        "Ordena los extremos antes de comparar. Las comparaciones encadenadas incluyen los límites cuando se usa <=.",
        "Lee a, b y x, tres enteros separados por líneas. Imprime DENTRO si x pertenece al intervalo cerrado entre a y b, aunque a sea mayor que b. En otro caso, imprime FUERA.",
        "a = int(input())\nb = int(input())\nx = int(input())\n# Comprueba si x pertenece al intervalo",
        "a = int(input())\nb = int(input())\nx = int(input())\nlo = min(a,b)\nhi = max(a,b)\nif lo <= x <= hi:\n    print('DENTRO')\nelse:\n    print('FUERA')",
        "min() y max() ordenan los límites sin importar su orden de entrada.",[T("3\n9\n5","DENTRO"),T("9\n3\n9","DENTRO"),T("4\n8\n10","FUERA")])
    ]),
    ...g(3,"Condicionales anidados",null,"Retos de práctica · Semana 3",[
      challenge("reto05","Reto 5 · Turno que cruza medianoche",
        "Convierte las horas a minutos. Si el final es anterior al inicio, la jornada continúa al día siguiente.",
        "Lee hora y minuto de inicio y hora y minuto de fin (cuatro enteros, uno por línea). Considera turnos inferiores a 24 horas; horas iguales significan 0 minutos. Imprime la duración total en minutos.",
        "hi = int(input())\nmi = int(input())\nhf = int(input())\nmf = int(input())\n# Calcula la duración",
        "hi = int(input())\nmi = int(input())\nhf = int(input())\nmf = int(input())\ninicio = hi*60+mi\nfin = hf*60+mf\nif fin < inicio:\n    fin += 24*60\nprint(fin-inicio)",
        "Si fin < inicio, suma 1440 al final.",[T("22\n30\n1\n15","165"),T("8\n0\n9\n45","105"),T("7\n15\n7\n15","0")]),
      challenge("reto06","Reto 6 · Clasifica un triángulo",
        "Antes de clasificar, verifica que los lados sean positivos y que la suma de dos sea mayor que el tercero.",
        "Lee tres lados enteros. Imprime INVALIDO si no forman un triángulo; EQUILATERO si todos son iguales, ISOSCELES si exactamente dos son iguales, o ESCALENO.",
        "a = int(input())\nb = int(input())\nc = int(input())\n# Valida y clasifica",
        "a = int(input())\nb = int(input())\nc = int(input())\nif min(a,b,c)<=0 or a+b<=c or a+c<=b or b+c<=a:\n    print('INVALIDO')\nelif a==b==c:\n    print('EQUILATERO')\nelif a==b or a==c or b==c:\n    print('ISOSCELES')\nelse:\n    print('ESCALENO')",
        "Primero valida; luego distingue tres iguales, dos iguales y todos diferentes.",[T("4\n4\n4","EQUILATERO"),T("2\n2\n3","ISOSCELES"),T("1\n2\n3","INVALIDO")])
    ]),
    ...g(4,"Repetición de acciones",null,"Retos de práctica · Semana 4",[
      challenge("reto07","Reto 7 · Contador de lecturas altas",
        "Inicializa un contador y aumenta 1 cuando la lectura cumple la condición.",
        "Lee cuatro temperaturas enteras, una por línea. Imprime cuántas son mayores o iguales a 60.",
        "contador = 0\n# Lee las cuatro temperaturas y cuenta las altas",
        "contador = 0\nfor i in range(4):\n    t = int(input())\n    if t >= 60:\n        contador += 1\nprint(contador)",
        "Repite cuatro veces, y actualiza el contador solo si t >= 60.",[T("60\n59\n90\n10","2"),T("1\n2\n3\n4","0"),T("61\n62\n63\n64","4")]),
      challenge("reto08","Reto 8 · Acumulador de gastos",
        "Un acumulador suma los valores a medida que se leen.",
        "Lee tres costos enteros no negativos e imprime la suma.",
        "total = 0\n# Acumula tres valores",
        "total = 0\nfor i in range(3):\n    total += int(input())\nprint(total)",
        "Inicializa total en 0 y usa +=.",[T("10\n20\n5","35"),T("0\n0\n0","0"),T("7\n3\n20","30")])
    ]),
    ...g(5,"Estructuras repetitivas simples I y II",null,"Retos de práctica · Semana 5",[
      challenge("reto09","Reto 9 · Suma hasta un centinela",
        "Un valor especial señala cuándo dejar de leer; no se incluye en la suma.",
        "Lee enteros hasta recibir -1. Imprime la suma de los valores anteriores a -1. El centinela siempre está presente.",
        "total = 0\nn = int(input())\n# Repite hasta el centinela",
        "total = 0\nn = int(input())\nwhile n != -1:\n    total += n\n    n = int(input())\nprint(total)",
        "Compara n con -1 antes de acumular.",[T("4\n7\n-1","11"),T("-1","0"),T("2\n-3\n10\n-1","9")]),
      challenge("reto10","Reto 10 · Cuenta los dígitos",
        "La división entera por 10 elimina el último dígito.",
        "Lee un entero no negativo y muestra cuántos dígitos tiene. El número 0 tiene un dígito.",
        "n = int(input())\n# Completa con while",
        "n = int(input())\nif n == 0:\n    print(1)\nelse:\n    contador = 0\n    while n > 0:\n        n //= 10\n        contador += 1\n    print(contador)",
        "Trata el cero aparte antes del bucle.",[T("1298","4"),T("0","1"),T("5","1")])
    ]),
    ...g(6,"Estructuras repetitivas simples III",null,"Retos de práctica · Semana 6",[
      challenge("reto11","Reto 11 · Fibonacci",
        "Cada término es la suma de los dos anteriores. Empieza con F(0)=0 y F(1)=1.",
        "Lee n entero no negativo e imprime el término F(n) de Fibonacci.",
        "n = int(input())\na,b = 0,1\n# Repite n veces",
        "n = int(input())\na,b = 0,1\nfor i in range(n):\n    a,b = b,a+b\nprint(a)",
        "Actualiza a y b simultáneamente.",[T("7","13"),T("0","0"),T("1","1")]),
      challenge("reto12","Reto 12 · Número capicúa",
        "Invierte los dígitos usando % 10 y // 10. Compara el entero original con el invertido.",
        "Lee un entero no negativo. Imprime SI si es capicúa (se lee igual en ambos sentidos) y NO en caso contrario. No uses cadenas.",
        "n = int(input())\n# Invierte los dígitos con while",
        "n = int(input())\nx = n\ninvertido = 0\nwhile x > 0:\n    invertido = invertido*10 + x%10\n    x //= 10\nprint('SI' if invertido == n else 'NO')",
        "Guarda n antes de modificar x; compara al terminar.",[T("1221","SI"),T("123","NO"),T("0","SI")])
    ]),
    ...g(7,"For-in y bucles anidados",null,"Retos de práctica · Semana 7",[
      challenge("reto13","Reto 13 · Suma de múltiplos",
        "Un for recorre un rango; filtra con if y acumula.",
        "Lee n entero no negativo. Suma los múltiplos de 3 desde 1 hasta n, inclusive, e imprime el resultado.",
        "n = int(input())\ntotal = 0\n# Completa con for",
        "n = int(input())\ntotal = 0\nfor i in range(1,n+1):\n    if i%3 == 0:\n        total += i\nprint(total)",
        "Usa range(1,n+1) y módulo 3.",[T("10","18"),T("3","3"),T("2","0")]),
      challenge("reto14","Reto 14 · Triángulo numérico",
        "Un bucle exterior genera filas; uno interior genera columnas.",
        "Lee n entero de 1 a 10. Imprime n filas: la fila i contiene los números de 1 a i separados por un espacio, sin espacios al final.",
        "n = int(input())\n# Usa dos bucles",
        "n = int(input())\nfor i in range(1,n+1):\n    fila = []\n    for j in range(1,i+1):\n        fila.append(str(j))\n    print(' '.join(fila))",
        "Genera las filas de longitud creciente.",[T("3","1\n1 2\n1 2 3"),T("1","1"),T("4","1\n1 2\n1 2 3\n1 2 3 4")]),
      challenge("reto15","Reto 15 · Cuenta parejas que suman un objetivo",
        "Los bucles anidados recorren todas las parejas ordenadas de un conjunto.",
        "Lee n y objetivo, enteros. Cuenta las parejas ordenadas (i,j) con 1<=i,j<=n e i+j=objetivo. Imprime la cantidad.",
        "n = int(input())\nobjetivo = int(input())\ncontador = 0\n# Completa",
        "n = int(input())\nobjetivo = int(input())\ncontador = 0\nfor i in range(1,n+1):\n    for j in range(1,n+1):\n        if i+j == objetivo:\n            contador += 1\nprint(contador)",
        "Cada pareja ordenada se evalúa una vez.",[T("4\n5","4"),T("1\n2","1"),T("3\n10","0")]),
      challenge("reto16","Reto 16 · Divisores de un entero",
        "Un divisor de n produce residuo cero.",
        "Lee un entero positivo y muestra sus divisores positivos en orden ascendente, uno por línea.",
        "n = int(input())\n# Recorre todos los candidatos",
        "n = int(input())\nfor d in range(1,n+1):\n    if n%d == 0:\n        print(d)",
        "Comprueba n % d == 0.",[T("6","1\n2\n3\n6"),T("1","1"),T("7","1\n7")])
    ])
  ];
  const project=challenge("proyecto","Proyecto de práctica · Inventario con listas y funciones",
    "Ejercicio integrador: aplica el diseño descendente, funciones y listas bidimensionales para resumir un inventario. El proyecto oficial se sustenta en la semana 15; este reto es un modelo de práctica independiente.",
    "Lee n entero positivo y después n pares de enteros (cantidad y precio unitario, siempre en líneas separadas). Guarda los pares como una matriz y escribe una función que calcule el valor total del inventario. Imprime el total.",
    "def valor_total(inventario):\n    # Calcula el valor total\n    pass\n\nn = int(input())\ninventario = []\n# Completa la lectura y llama a la función",
    "def valor_total(inventario):\n    total = 0\n    for cantidad,precio in inventario:\n        total += cantidad*precio\n    return total\n\nn = int(input())\ninventario = []\nfor i in range(n):\n    cantidad = int(input())\n    precio = int(input())\n    inventario.append([cantidad,precio])\nprint(valor_total(inventario))",
    "Separa lectura, almacenamiento y cálculo en tareas pequeñas.",[T("3\n2\n10\n4\n5\n1\n15","55"),T("1\n0\n9","0"),T("2\n3\n7\n2\n4","29")]);
  const recovery=challenge("recuperacion","Simulacro sustitutorio o rezagado · Suma por fila",
    "Práctica acumulativa: usa listas bidimensionales, bucles y funciones. No es una evaluación oficial.",
    "Lee filas y columnas positivas, luego los valores de la matriz, uno por línea. Imprime la suma de cada fila, una por línea, usando una función.",
    "def suma_fila(fila):\n    pass\n\nfilas = int(input())\ncolumnas = int(input())\n# Lee y procesa la matriz",
    "def suma_fila(fila):\n    total = 0\n    for x in fila:\n        total += x\n    return total\n\nfilas = int(input())\ncolumnas = int(input())\nm = []\nfor i in range(filas):\n    fila = []\n    for j in range(columnas):\n        fila.append(int(input()))\n    m.append(fila)\nfor fila in m:\n    print(suma_fila(fila))",
    "Cada fila es una lista; acumula su suma de forma independiente.",[T("2\n2\n1\n2\n3\n4","3\n7"),T("1\n3\n-1\n0\n3","2"),T("2\n1\n9\n0","9\n0")]);
  const moduleLesson=L("modulos","Funciones desde un módulo",
    "Los módulos agrupan funciones reutilizables. import math permite acceder a math.sqrt; from math import sqrt importa el nombre directamente. Una función propia puede invocar funciones de un módulo para resolver un subproblema.",
    "from math import sqrt\ndef distancia(x,y):\n    return sqrt(x*x+y*y)\nprint(distancia(3,4))",
    "Define distancia(x,y) usando sqrt de math. Imprime la distancia para x=6 e y=8 sin decimales.",
    "from math import sqrt\n# Define distancia(x,y) y muestra el resultado",
    "from math import sqrt\ndef distancia(x,y):\n    return sqrt(x*x+y*y)\nprint(int(distancia(6,8)))","10","Importa sqrt y aplica el teorema de Pitágoras.");
  const units=[
    {title:"Unidad 1 · Introducción a los algoritmos: algoritmos secuenciales y algoritmos de estructuras selectivas",lessons:[
      ...g(1,"Introducción a la programación",1,"Teoría · Algoritmos y diagramas de flujo",[use("fp-1-algoritmos")]),
      ...g(1,"Introducción a la programación",2,"Laboratorio · Introducción a Python",[use("pe1-2-5")]),
      ...g(2,"Estructuras selectivas simples",3,"Teoría · Expresiones Booleanas",[use("fp-4-if")]),
      ...g(2,"Estructuras selectivas simples",4,"Laboratorio · Estructuras selectivas simples II",[use("python-0-2")]),
      ...g(3,"Estructuras selectivas anidadas",5,"Teoría · Selectivas anidadas I",[use("upch-3-nested1")]),
      ...g(3,"Estructuras selectivas anidadas",6,"Laboratorio · Selectivas anidadas II",[use("upch-3-nested2")])
    ]},
    {title:"Unidad 2 · Algoritmos y resolución de problemas: algoritmos de estructuras repetitivas",lessons:[
      ...g(4,"Repetición de acciones · PC1 en Evaluaciones",7,"Teoría · Repitiendo acciones con Python",[use("fp-2-contadores")]),
      ...g(5,"Estructuras repetitivas simples I y II",9,"Teoría · Repetitivas simples I",[use("pe1-3-while")]),
      ...g(5,"Estructuras repetitivas simples I y II",10,"Laboratorio · Repetitivas simples II",[use("upch-5-sentinel")]),
      ...g(6,"Repetitivas simples III · PC2 en Evaluaciones",11,"Teoría · Repetitivas simples III",[use("upch-6-loopcontrol")]),
      ...g(7,"For-in y repetitivas anidadas",13,"Teoría · Instrucción repetitiva for-in",[use("python-0-3")]),
      ...g(7,"For-in y repetitivas anidadas",14,"Laboratorio · Repetitivas anidadas I",[use("upch-7-nested")])
    ]},
    {title:"Unidad 3 · Procesamiento de cadenas de caracteres (string) e implementación de funciones en Python",lessons:[
      ...g(9,"Bucles anidados II y cadenas I",16,"Teoría · Repetitivas anidadas II",[use("upch-9-nested")]),
      ...g(9,"Bucles anidados II y cadenas I",17,"Laboratorio · String I",[use("upch-9-string")]),
      ...g(10,"Procesamiento de cadenas II y III",18,"Teoría · String II",[use("upch-10-traverse")]),
      ...g(10,"Procesamiento de cadenas II y III",19,"Laboratorio · String III",[use("fp-14-strings")]),
      ...g(11,"Funciones: diseño descendente I · PC3 en Evaluaciones",20,"Teoría · Diseño descendente I",[use("pe1-4-1-2")]),
      ...g(12,"Funciones: diseño descendente II y III",22,"Teoría · Diseño descendente II",[use("pe1-4-3")]),
      ...g(12,"Funciones: diseño descendente II y III",23,"Laboratorio · Diseño descendente III",[use("pe1-4-4"),moduleLesson])
    ]},
    {title:"Unidad 4 · Implementación de listas en Python: vectores y matrices",lessons:[
      ...g(13,"Métodos de string y vectores I",24,"Taller asíncrono · Métodos de string",[use("upch-13-methods")]),
      ...g(13,"Métodos de string y vectores I",25,"Laboratorio · Vectores I",[use("python-1-0")]),
      ...g(14,"Vectores II y matrices I",26,"Teoría · Vectores II",[use("pe1-3-6")]),
      ...g(14,"Vectores II y matrices I",27,"Laboratorio · Matrices I",[use("fp-10-matriz")]),
      ...g(15,"Matrices II · Proyecto en Evaluaciones",28,"Teoría · Matrices II",[use("fp-10-recorrer")])
    ]},
    {title:"Evaluaciones · PC, parciales, proyecto y finales",lessons:[
      ...g(4,"Práctica calificada 1",8,"Evaluación · PC1 (12 %)",[use("upch-pc1")]),
      ...g(6,"Práctica calificada 2",12,"Evaluación · PC2 (12 %)",[use("upch-pc2")]),
      ...g(8,"Examen parcial",15,"Evaluación · Examen parcial (20 %)",[use("upch-partial")]),
      ...g(11,"Práctica calificada 3",21,"Evaluación · PC3 (12 %)",[use("upch-pc3")]),
      ...g(15,"Sustentación del proyecto",29,"Evaluación · Proyecto (24 %)",[project]),
      ...g(16,"Examen final",30,"Evaluación · Examen final (20 %)",[use("upch-final")]),
      ...g(17,"Examen sustitutorio y/o rezagado",31,"Evaluación · Recuperación",[recovery])
    ]},
    {title:"Evaluaciones · Banco de ejercicios de laboratorio",note:"Retos originales basados en temas de las prácticas; no son copias de las guías.",lessons:labs},
    {title:"Preparación opcional",lessons:[use("pe1-pcep")]}
  ];
  const used=new Set(units.flatMap(u=>u.lessons.map(l=>l.id)));
  if([...old.keys()].some(id=>!used.has(id)))throw new Error("Faltan lecciones originales de Python");
  return {...course,units,intro:"U0149 · UPCH (2025-II) · 4 unidades, 17 semanas y 31 sesiones. Prácticas y evaluaciones complementarias al final.",source:"Cronograma U0149 de Fundamentos de Programación (UPCH, 2025-II). Ejercicios y simulacros propios, no oficiales.",sourceUrl:null};
}
