// Original educational materials aligned to the learner's PE1 outline.
// Questions and practice data are independent of official Cisco / PCEP material.
export function buildPythonPE1(base, lesson) {
  const old=base.units.map((unit,u)=>unit.lessons.map((l,i)=>({...l,id:`python-${u}-${i}`})));
  const L=(id,title,theory,example,task,starter,solution,expected,hint,extra={})=>lesson(title,theory,example,task,starter,solution,expected,hint,{id:"pe1-"+id,...extra});
  const Q=(prompt,options,answer,explanation)=>({prompt,options,answer,explanation});
  const quiz=(id,title,questions)=>L(id,title,"Repasa los conceptos de este bloque y comprueba lo que sabes. Responde todas las preguntas; se muestran las explicaciones al corregir. Para completar esta práctica necesitas al menos el 70 %. Puedes repetirla sin límite.","","Responde las "+questions.length+" preguntas de selección única.","","","","",{quiz:questions});
  const q1=[
    Q("¿Qué hace un intérprete de Python?",["Ejecuta instrucciones de Python","Convierte todo texto en números","Solo dibuja diagramas"],0,"El intérprete ejecuta instrucciones del programa."),
    Q("¿Qué produce print(2 + 3 * 4)?",["20","14","24"],1,"La multiplicación se evalúa primero."),
    Q("¿Qué símbolo inicia un comentario de una línea?",["//","#","<!--"],1,"En Python se usa #."),
    Q("¿Cuál es un ejemplo de error de sintaxis?",["print(3","print(3)","print('3')"],0,"Falta cerrar el paréntesis."),
    Q("¿Qué representa un algoritmo?",["Un conjunto de pasos para resolver un problema","Un tipo numérico","Una marca de computadora"],0,"Un algoritmo describe pasos ordenados y finitos.")
  ];
  const q2=[
    Q("¿Qué tipo devuelve input()?",["int","str","float"],1,"input() devuelve texto; la conversión debe ser explícita."),
    Q("¿Cuál es el resultado de 17 // 5?",["3","3.4","2"],0,"// es división entera hacia abajo."),
    Q("¿Qué imprime 17 % 5?",["3","5","2"],2,"% obtiene el resto de la división."),
    Q("¿Cuál es un identificador válido?",["2voltaje","voltaje_2","class"],1,"No puede comenzar con dígito ni ser palabra reservada."),
    Q("¿Qué imprime print('A','B',sep='-')?",["A B","AB","A-B"],2,"sep define el separador entre argumentos."),
    Q("¿Cuánto vale 2 ** 3 ** 2?",["64","512","36"],1,"La potencia se asocia hacia la derecha: 2 ** 9.")
  ];
  const q3=[
    Q("¿Qué devuelve not (3 > 1)?",["True","False","3"],1,"La comparación es verdadera y not la niega."),
    Q("¿Qué lista genera list(range(2, 7, 2))?",["[2, 4, 6]","[2, 4, 6, 8]","[2, 3, 4, 5, 6]"],0,"El límite superior queda excluido."),
    Q("En un bucle, ¿qué hace continue?",["Termina todo el programa","Salta a la siguiente iteración","Sale del bucle"],1,"continue omite el resto de la iteración actual."),
    Q("Si a = [5, 8, 11], ¿qué vale a[-1]?",["5","8","11"],2,"El índice -1 corresponde al último elemento."),
    Q("¿Qué vale 6 & 3?",["2","7","5"],0,"110 & 011 produce 010 en binario."),
    Q("Si b = a y a es una lista, ¿qué ocurre al modificar b[0]?",["También se modifica a[0]","Python crea automáticamente una copia","Siempre da error"],0,"Ambas referencias apuntan al mismo objeto."),
    Q("¿Qué devuelve [n*n for n in range(3)]?",["[0, 1, 4]","[1, 4, 9]","[0, 1, 2]"],0,"Se aplica n*n a 0, 1 y 2.")
  ];
  const f1=[
    Q("¿Cuándo se ejecuta el cuerpo de una función definida con def?",["Al escribir la definición","Al llamar la función","Únicamente al importar un módulo"],1,"def crea la función; su cuerpo se ejecuta al invocarla."),
    Q("¿Qué ventaja tiene descomponer un programa?",["Permite crear partes pequeñas y comprobables","Elimina todos los errores","Evita usar variables"],0,"Las responsabilidades pequeñas facilitan prueba y mantenimiento."),
    Q("¿Cuál es una función incorporada?",["len()","calculate_energy()","my_sensor()"],0,"len es una función integrada.")
  ];
  const q4=[
    ...f1,
    Q("¿Qué devuelve una función sin return explícito?",["0","False","None"],2,"Python devuelve None en una función que termina sin return."),
    Q("Si x = 5 fuera de una función y dentro se asigna x = 2, sin global, ¿qué vale x fuera?",["2","5","None"],1,"La asignación interior crea un nombre local."),
    Q("¿Qué estructura es inmutable?",["list","dict","tuple"],2,"No se pueden reasignar elementos de una tupla."),
    Q("¿Qué produce {'a': 2}.get('b', 0)?",["0","KeyError","2"],0,"get proporciona el valor por defecto cuando falta la clave."),
    Q("¿Qué excepción genera int('abc')?",["IndexError","ValueError","ZeroDivisionError"],1,"El texto no representa un entero."),
    Q("¿Qué sucede con finally tras un try que genera una excepción controlada?",["Se omite siempre","Se ejecuta al salir del try/except","Elimina la excepción original"],1,"finally ejecuta la limpieza al abandonar la estructura.")
  ];
  const units=[
    {title:"Fundamentos de Python",lessons:[
      L("1-1","Introducción a los algoritmos","Un algoritmo es una secuencia precisa de pasos para resolver un problema. Un programa expresa esos pasos para que una computadora los ejecute. En Python, el intérprete analiza y ejecuta instrucciones. Define primero entrada, proceso y salida: por ejemplo, dos mediciones, su suma y el resultado.","print(8 + 2)","Escribe un programa que imprima el número 15 mediante una suma.","# Calcula 9 + 6\n","print(9 + 6)","15","Utiliza print(9 + 6)."),
      L("1-2","print(): mostrar resultados","print() escribe objetos en la salida estándar. Los literales de texto llevan comillas; los comentarios comienzan con # y no se ejecutan. Python distingue mayúsculas de minúsculas. Es importante observar errores y probar cambios pequeños.",'print("Hola, ingeniería")\n# Mensaje de inicio',"Imprime exactamente Laboratorio listo.","# Escribe el mensaje\n",'print("Laboratorio listo")',"Laboratorio listo","Usa una cadena entre comillas."),
      L("1-3","Sintaxis: reconocer errores","Un error de sintaxis impide interpretar el programa. Un error de ejecución aparece cuando una operación no es válida; un error lógico puede producir un resultado equivocado sin detener el programa. Lee los mensajes, localiza la línea y prueba casos sencillos.","print(12 / 3)","Corrige el paréntesis que falta y muestra 12.","print(7 + 5","print(7 + 5)","12","Cierra la llamada a print con )."),
      quiz("1-quiz","Prueba del módulo 1",q1)
    ]},
    {title:"Datos y operaciones",lessons:[
      old[0][1], old[0][0],
      L("2-3","Literales: números y valores Booleanos","Python admite enteros, decimales, notación científica y números en diferentes bases: 0b para binario, 0o para octal y 0x para hexadecimal. True y False son valores Booleanos. type() permite observar el tipo.","print(0b1010)\nprint(2.5e3)\nprint(type(True))","Imprime el valor decimal del literal binario 0b1101.","# Usa el literal binario\n","print(0b1101)","13","0b1101 representa 8 + 4 + 1."),
      L("2-4","Operadores: cálculo y prioridad","/ produce división real; // redondea el cociente hacia abajo y % devuelve el resto. ** es potencia, con asociación hacia la derecha. Los paréntesis cambian el orden normal de evaluación. Una misma expresión puede dar resultados distintos según su agrupación.","print(19 // 4)\nprint(19 % 4)\nprint((2 + 3) * 4)","Hay 37 piezas y caben 6 por caja. Imprime cuántas cajas completas se llenan y cuántas piezas sobran (una línea cada resultado).","piezas = 37\ncapacidad = 6\n# ...","piezas = 37\ncapacidad = 6\nprint(piezas // capacidad)\nprint(piezas % capacidad)","6\n1","Usa // y %, respectivamente."),
      L("2-5","input() y print(): entrada y salida","input() lee una línea de texto. int() y float() permiten convertirla a un número. En este laboratorio puedes preparar varias líneas de entrada antes de ejecutar. print() admite argumentos separados por comas; sep y end personalizan el formato.","cantidad = int(input())\nprint(cantidad * 3)","Lee un entero con input() y muestra su cuadrado. Los datos de comprobación contienen 7.","cantidad = int(input())\n# ...","cantidad = int(input())\nprint(cantidad ** 2)","49","Convierte el texto a entero y usa ** 2.",{stdin:"7"}),
      L("2-6","str: cadenas y formato","Las cadenas pueden concatenarse con +, repetirse con * y contener escapes como \\n para un salto de línea. Un f-string inserta expresiones dentro de llaves y permite formatear decimales. sep y end controlan cómo imprime print().",'v = 3.14159\nprint(f"Radio: {v:.2f}")',"Imprime exactamente 2.50 V usando un f-string con dos decimales.","v = 2.5\n# ...",'v = 2.5\nprint(f"{v:.2f} V")',"2.50 V","El formato :.2f conserva dos lugares decimales."),
      L("2-7","Asignación y operadores compuestos","Un nombre válido utiliza letras, dígitos y guion bajo, sin empezar por dígito. No se puede usar una palabra reservada. Una asignación vincula un nombre a un objeto. Operadores como += y *= actualizan el valor.","total = 10\ntotal += 7\nprint(total)","Parte de 100, suma 15 con += y duplica con *=. Imprime el valor final.","total = 100\n# ...","total = 100\ntotal += 15\ntotal *= 2\nprint(total)","230","Primero suma y luego multiplica."),
      quiz("2-quiz","Prueba del módulo 2",q2)
    ]},
    {title:"Control de flujo y listas",lessons:[
      L("3-1","Comparaciones y operadores lógicos","== comprueba igualdad, != desigualdad, < y > comparan valores; <= y >= incluyen el límite. and requiere ambas condiciones; or requiere al menos una; not invierte el valor. Python evalúa and y or con cortocircuito.","temp = 70\npressure = 4\nprint(temp > 60 and pressure < 5)","Imprime True si la temperatura 35 está entre 20 y 40 inclusive.","temperature = 35\n# ...","temperature = 35\nprint(20 <= temperature <= 40)","True","Usa una comparación encadenada o and."),
      old[0][2], old[0][3],
      L("3-4","Bucles: while, break y continue","while repite un bloque mientras su condición sea verdadera. break termina el bucle más cercano; continue pasa a la siguiente iteración. El bloque else asociado a un bucle se ejecuta si termina sin break.","for n in range(5):\n    if n == 2:\n        continue\n    print(n)","Usa un bucle para imprimir 1 y 3, omitiendo pares, hasta el 3.","for n in range(1, 5):\n    # ...\n    pass","for n in range(1, 5):\n    if n % 2 == 0:\n        continue\n    print(n)","1\n3","Si n % 2 es cero, utiliza continue."),
      old[1][0],
      L("3-6","Listas: modificar y ordenar","append agrega al final; insert agrega en una posición; pop retira y devuelve un elemento; remove elimina una primera coincidencia. sort ordena la lista en el lugar; sorted crea otra lista. Recorre valores con for o índices con range.","datos = [9, 2, 4]\ndatos.append(1)\ndatos.sort()\nprint(datos)","Agrega 7 a [9, 3, 5], ordénala e imprime la lista.","datos = [9, 3, 5]\n# ...","datos = [9, 3, 5]\ndatos.append(7)\ndatos.sort()\nprint(datos)","[3, 5, 7, 9]","append(7) y sort()."),
      L("3-7","Listas: segmentos y copias","lista[inicio:fin] crea una nueva lista con los elementos desde inicio hasta antes de fin. Un índice negativo cuenta desde el final. in verifica pertenencia. La asignación b = a comparte la lista, mientras que a[:] crea una copia superficial.","a = [10, 20, 30, 40]\nb = a[1:3]\nprint(b)\nprint(20 in a)","Imprime los tres últimos elementos de [4, 8, 12, 16, 20].","a = [4, 8, 12, 16, 20]\n# ...","a = [4, 8, 12, 16, 20]\nprint(a[-3:])","[12, 16, 20]","Utiliza a[-3:]."),
      L("3-8","Listas: comprensiones y matrices","Una comprensión construye listas con una expresión y un for, y opcionalmente un if. Una matriz pequeña puede representarse como una lista de filas. Accede a una celda por matriz[fila][columna].","grid = [[1, 2], [3, 4]]\nprint(grid[1][0])\nprint([n*n for n in range(4)])","Crea una lista con el cuadrado de los enteros del 1 al 4 e imprímela.","# Utiliza una comprensión\n","print([n ** 2 for n in range(1, 5)])","[1, 4, 9, 16]","Usa range(1, 5)."),
      L("3-9","Operadores: bits y máscaras","and, or y not operan sobre condiciones. &, |, ^ y ~ manipulan bits de enteros; << y >> desplazan bits a izquierda y derecha. En control digital, una máscara permite examinar o modificar bits específicos.","flags = 0b1100\nmask = 0b0100\nprint(bool(flags & mask))\nprint(3 << 1)","Combina las máscaras 0b0101 y 0b0011 con OR bit a bit. Imprime el entero resultante.","a = 0b0101\nb = 0b0011\n# ...","a = 0b0101\nb = 0b0011\nprint(a | b)","7","| combina los bits activos."),
      quiz("3-quiz","Prueba del módulo 3",q3)
    ]},
    {title:"Funciones y estructuras de datos",lessons:[
      L("4-1-1","Funciones: reutilizar código","Una función encapsula una tarea reutilizable. En ingeniería permite aplicar un mismo cálculo a muchas mediciones y comprobarlo de forma independiente. Llamar una función evita duplicar las instrucciones.","def report():\n    print('OK')\nreport()\nreport()","Define ready() para imprimir LISTO y llámala dos veces.","def ready():\n    pass\n# ...","def ready():\n    print('LISTO')\nready()\nready()","LISTO\nLISTO","Coloca print dentro de def y realiza dos llamadas."),
      L("4-1-2","Funciones: descomponer problemas","Divide problemas grandes en piezas con responsabilidad clara: obtener datos, calcular y presentar resultados. Las funciones pueden invocarse entre sí. Esta separación facilita cambiar una pieza sin modificar todas las demás.","def double(x):\n    return 2 * x\ndef total(x, y):\n    return double(x) + double(y)\nprint(total(3, 4))","Define square(x) para elevar al cuadrado y sum_squares(a, b) para sumar dos cuadrados. Imprime sum_squares(3, 4).","def square(x):\n    pass\ndef sum_squares(a,b):\n    pass\nprint(sum_squares(3,4))","def square(x):\n    return x*x\ndef sum_squares(a,b):\n    return square(a)+square(b)\nprint(sum_squares(3,4))","25","Llama square(a) y square(b) dentro de sum_squares."),
      L("4-1-3","Funciones incorporadas y propias","Python incluye funciones como print(), abs(), len(), round() y sum(). También se pueden definir funciones propias con def o importar funciones de módulos de la biblioteca estándar. Elige una función según su propósito.","import math\nprint(math.sqrt(81))\nprint(abs(-3))","Usa abs() y round() para imprimir el valor absoluto de -8.123 redondeado a dos decimales.","x = -8.123\n# ...","x = -8.123\nprint(round(abs(x), 2))","8.12","Primero abs(x), después round(..., 2)."),
      {...old[1][2],title:"def: crear funciones"},
      L("4-1-5","Funciones: llamadas y ejecución","La definición de una función no ejecuta su cuerpo. Cuando se llama, Python crea un marco de ejecución, vincula los parámetros con los argumentos y ejecuta sus instrucciones. Tras return, vuelve al punto de llamada. Observa los marcos con el modo paso a paso.","def doble(x):\n    y = x * 2\n    return y\nz = doble(4)\nprint(z)","Define triple(x) y llama esa función dos veces para triplicar 2 y luego triplicar ese resultado.","def triple(x):\n    pass\n# ...","def triple(x):\n    return x*3\nprint(triple(triple(2)))","18","Combina dos llamadas anidadas."),
      quiz("4-1-review","Repaso y evaluación de funciones",f1),
      L("4-2","Parámetros y argumentos","Los parámetros son los nombres usados en la definición; los argumentos son los valores de una llamada. Pueden pasarse por posición o por nombre. Un parámetro con valor por defecto se usa cuando se omite su argumento.","def area(base, height=2):\n    return base * height\nprint(area(3))\nprint(area(height=4, base=3))","Define power(voltage, current=2) y llama power(120, current=3); imprime el resultado.","def power(voltage, current=2):\n    pass\n# ...","def power(voltage, current=2):\n    return voltage*current\nprint(power(120,current=3))","360","Multiplica los parámetros y devuelve el resultado."),
      L("4-3","return: devolver resultados","return termina la función y entrega un objeto al llamador; print muestra información pero devuelve None. Una función que no tiene return explícito también devuelve None. El resultado puede almacenarse en otra variable o usarse como argumento.","def convert(m):\n    return m * 100\nx = convert(1.8)\nprint(x)","Crea la función efficiency(output, input_power) que devuelve output / input_power. Imprime efficiency(75, 100).","def efficiency(output, input_power):\n    pass\n# ...","def efficiency(output, input_power):\n    return output/input_power\nprint(efficiency(75,100))","0.75","Devuelve el cociente; imprime fuera de la función."),
      L("4-4","Alcance local y global","Los nombres creados dentro de una función son normalmente locales. Los nombres globales pueden leerse desde dentro, pero asignar un nombre local no cambia la variable global homónima. global permite asignar una variable de módulo, aunque retornar valores suele ser más claro.","x = 10\ndef demo():\n    x = 4\n    print(x)\ndemo()\nprint(x)","Dentro de demo() define x = 3. Imprime x dentro de demo y, después de llamarla, la x global de valor 9.","x = 9\ndef demo():\n    pass\n# ...","x = 9\ndef demo():\n    x = 3\n    print(x)\ndemo()\nprint(x)","3\n9","Cada x pertenece a un ámbito distinto."),
      L("4-5","Funciones: múltiples parámetros","Combina parámetros posicionales, nombrados y opcionales para modelar cálculos. Los parámetros obligatorios preceden a los que tienen valor por defecto en una firma simple. Evita usar listas mutables como valores por defecto cuando necesites una colección nueva cada vez.","def mass(density, volume, factor=1):\n    return density * volume * factor\nprint(mass(2, 3, factor=4))","Define cost(quantity, unit_price, discount=0) que devuelve el costo tras el descuento decimal. Imprime cost(8, 10, discount=0.25).","def cost(quantity, unit_price, discount=0):\n    pass\n# ...","def cost(quantity, unit_price, discount=0):\n    return quantity*unit_price*(1-discount)\nprint(cost(8,10,discount=0.25))","60","Aplica el factor (1 - discount)."),
      L("4-6-a","Tuplas: secuencias inmutables","Las tuplas son secuencias ordenadas e inmutables. Se accede por índices y pueden desempaquetarse en nombres. Una tupla de un solo elemento necesita una coma. Una lista puede convertirse en tupla con tuple().","point = (3, 4)\nx, y = point\nprint(x + y)","Desempaqueta (6, 8) en x e y e imprime x*x + y*y.","point = (6, 8)\n# ...","point = (6, 8)\nx,y = point\nprint(x*x+y*y)","100","Usa x, y = point."),
      {...old[1][1],title:"Diccionarios: clave y valor"},
      L("4-6-c","Diccionarios: recorrer datos","keys(), values() e items() permiten recorrer claves, valores y pares. get() consulta con un valor alternativo cuando una clave no existe. Las claves de un diccionario deben ser hashables, por ejemplo cadenas o enteros.","readings = {'A': 4, 'B': 6}\nfor name, value in readings.items():\n    print(name, value)","Calcula y muestra la suma de los valores de {'A': 8, 'B': 12, 'C': 5}.","readings = {'A': 8, 'B': 12, 'C': 5}\n# ...","readings = {'A': 8, 'B': 12, 'C': 5}\nprint(sum(readings.values()))","25","sum recibe readings.values()."),
      L("4-7","try y except: excepciones","try delimita operaciones que podrían fallar; except captura tipos concretos como ValueError o ZeroDivisionError. else se ejecuta si no hubo excepción y finally ejecuta la limpieza al abandonar la estructura. Captura solo errores previstos; no ocultes fallos inesperados.","try:\n    n = int('abc')\nexcept ValueError:\n    print('Dato inválido')","Intenta convertir el texto leído con input(). Ante ValueError imprime INVALIDO. El dato de comprobación es abc.","try:\n    n = int(input())\n    print(n)\nexcept ValueError:\n    pass","try:\n    n = int(input())\n    print(n)\nexcept ValueError:\n    print('INVALIDO')","INVALIDO","Coloca print('INVALIDO') dentro de except.",{stdin:"abc"}),
        quiz("4-quiz","Prueba del módulo 4",q4)
    ]},
    {title:"Evaluaciones · Preparación independiente",lessons:[
      quiz("final","Evaluación final de Python",[
        q1[0],q1[3],q2[0],q2[2],q2[5],q3[0],q3[1],q3[2],q3[3],q3[4],q3[5],q4[0],q4[3],q4[4],q4[5],q4[6],q4[7],q4[8]
      ]),
      quiz("pcep","Simulacro original estilo PCEP",[
        Q("¿Qué imprime print(8 // 3 + 8 % 3)?",["4","2","5"],0,"8 // 3 = 2 y 8 % 3 = 2."),
        Q("¿Cuál es el resultado de print(bool('0'))?",["False","True","ValueError"],1,"Una cadena no vacía es verdadera."),
        Q("¿Qué imprime print(2 << 2)?",["4","16","8"],2,"Desplazar dos bits multiplica por cuatro."),
        Q("¿Qué imprime print('abc'[-2])?",["a","b","c"],1,"-2 selecciona el penúltimo carácter."),
        Q("¿Qué imprime print(len(range(1, 6, 2)))?",["2","3","5"],1,"El rango contiene 1, 3, 5."),
        Q("¿Qué imprime print(1 < 2 < 3)?",["True","False","SyntaxError"],0,"Ambas comparaciones son verdaderas."),
        Q("Si a = [1, 2, 3], ¿qué devuelve a.pop()?",["1","3","[1, 2]"],1,"pop sin argumento retira y devuelve el último valor."),
        Q("¿Qué vale list(range(4))[::-1]?",["[4, 3, 2, 1]","[0, 1, 2, 3]","[3, 2, 1, 0]"],2,"Un paso negativo invierte la lista."),
        Q("¿Cuál es una tupla de un elemento?",["(5)","(5,)","[5]"],1,"La coma crea la tupla."),
        Q("¿Qué devuelve {'x':2,'y':3}['x']?",["2","x","3"],0,"Los corchetes acceden al valor asociado."),
        Q("¿Qué devuelve def f(x=2): return x+1 al llamar f()?",["2","3","None"],1,"x recibe su valor por defecto 2."),
        Q("¿Qué excepción genera [1,2][4]?",["IndexError","ValueError","KeyError"],0,"4 queda fuera de los índices de la lista."),
        Q("¿Qué devuelve una llamada a print('A')?",["A","True","None"],2,"print muestra A pero devuelve None."),
        Q("¿Cuál es el propósito de return?",["Mostrar obligatoriamente texto en pantalla","Entregar un resultado y salir de la función","Repetir la función"],1,"return devuelve un valor y finaliza la llamada."),
        Q("¿Qué imprime print(3*'a')?",["aaa","3a","TypeError"],0,"La multiplicación de una cadena por entero repite la cadena."),
        Q("¿Cuál es un nombre reservado?",["while","sensor1","_total"],0,"while es una palabra clave."),
        Q("¿Qué vale 0b1001 ^ 0b0011?",["10","3","11"],0,"XOR activa los bits distintos: 1010."),
        Q("¿Qué produce int('7') + float('2.5')?",["'72.5'","9.5","TypeError"],1,"Las conversiones producen números."),
        Q("¿Qué hace break dentro de un for anidado?",["Sale de todos los bucles","Sale del bucle más cercano","Reinicia el bucle"],1,"break afecta al bucle que lo contiene directamente."),
        Q("¿Cómo se ejecuta un except ValueError?",["En cualquier ejecución de try","Cuando ocurre una excepción compatible","Solo cuando try termina sin error"],1,"El tipo de excepción debe coincidir.")
      ])
    ]}
  ];
  const assessments=units.flatMap(unit=>unit.lessons.filter(l=>l.quiz));
  const topics=units.map(unit=>({title:unit.title,lessons:unit.lessons.filter(l=>!l.quiz)})).filter(unit=>unit.lessons.length);
  topics.push({title:"Evaluaciones",lessons:assessments});
  return {...base,short:"Fundamentos de Programación",intro:"Aprende a programar y resolver problemas de ingeniería con cuatro módulos de práctica. Ejecuta Python real, comprueba resultados y prepara evaluaciones.",source:"Ruta propia alineada al temario PE1 compartido por el estudiante. No es material oficial de Cisco Networking Academy ni una certificación PCEP.",sourceUrl:"https://www.netacad.com/",units:topics};
}
