// Independent worked cases. The learner can predict the answer before revealing the reasoning.
const cards = new Map(`
fp-1-algoritmos|Un lote tiene 3 filas con 7 cajas cada una. ¿Cuáles son las entradas y qué se muestra?|Las entradas son 3 y 7. Multiplica las filas por las cajas de cada fila. El programa debe mostrar 21 cajas.
pe1-2-5|Si escribes 4, ¿por qué input() * 2 produce 44?|input() devuelve texto. Repetir «4» dos veces da «44». Con int(input()) conviertes el dato y el producto da 8.
fp-4-if|Una alarma se activa con t ≥ 60. ¿Qué pasa si t vale 60?|La condición incluye el límite. Se ejecuta el bloque indentado y luego las instrucciones que quedan fuera del bloque.
python-0-2|Un ventilador se enciende si t > 30. ¿Qué rama se ejecuta con 30?|La comparación es falsa. Se ejecuta else. Prueba también 29 y 31 para distinguir ambos lados del límite.
upch-3-nested1|Si un sensor está apagado, ¿importa que su última medición sea alta?|Al colocar el control de temperatura dentro de la rama «encendido», una lectura antigua no activa una alarma.
upch-3-nested2|Hay descuentos desde 10 y desde 20 unidades. ¿Por qué revisar 20 primero?|Una compra de 25 cumple ambos límites. En una cadena if/elif se toma la primera rama verdadera.
fp-2-contadores|Llegan dos paquetes de 4 y 9 piezas. ¿Qué números guardas?|El contador aumenta en uno por paquete y llega a 2. El acumulador suma las piezas y llega a 13.
pe1-3-while|Con n = 2, imprimes n y sumas 1 mientras n < 4. ¿Se muestra el 4?|Se imprimen 2 y 3. Al llegar a 4 se evalúa otra vez la condición y termina el ciclo.
upch-5-sentinel|Si la secuencia es 3, 0, 9 y 0 marca el fin, ¿qué se suma?|Solo 3. Se lee el cero, se comprueba la condición y el 9 queda sin procesar.
upch-6-loopcontrol|¿Qué ocurre si omites el 2 y detienes el recorrido en 4 al recorrer del 1 al 5?|Se muestran 1 y 3. continue salta una vuelta y break termina el recorrido completo.
python-0-3|¿Qué valores produce range(2, 8, 2)?|Empieza en 2, suma 2 cada vez y excluye el límite 8. Los valores son 2, 4 y 6.
upch-7-nested|Hay 3 colores y 4 tallas. ¿Cuántas combinaciones se visitan?|Por cada color se recorren las cuatro tallas. En total hay 3 × 4 = 12 visitas.
upch-9-nested|Entre (1,1), (1,2), (2,1) y (2,2), ¿cuáles cumplen i < j?|Solo (1,2). La condición se revisa para cada pareja, dentro del segundo bucle.
upch-9-string|¿Qué parte de «motor» devuelve [1:4]?|Los índices 1, 2 y 3 contienen «oto». El índice inicial se incluye y el final se excluye.
upch-10-traverse|¿Cuántas veces se incrementa un contador al buscar «o» en «motor»?|Dos veces, en los índices 1 y 3. El bucle visita los cinco caracteres y suma solo cuando se cumple la comparación.
fp-14-strings|¿Cómo separas « bomba, 9.5 » en un nombre y un precio?|Quita los espacios exteriores, separa por la coma y convierte el segundo campo a número. Con dos decimales se lee 9.50.
pe1-4-1-2|¿Cómo dividirías el cálculo del costo de un viaje?|Una función calcula los litros a partir de la distancia y el rendimiento. Otra multiplica los litros por el precio. Puedes comprobar cada cálculo por separado.
pe1-4-3|Si una función solo ejecuta print(6), ¿qué contiene x al hacer x = funcion()?|Muestra 6, pero x recibe None. Usa return para que otra expresión pueda usar el valor.
pe1-4-4|Si x vale 8 fuera de una función y se asigna x = 2 dentro, ¿cuánto vale x al salir?|La x exterior sigue valiendo 8. Una asignación local crea un nombre en el ámbito de la función.
u0149-modulos|¿Qué devuelve sqrt(49) tras importar sqrt desde math?|Devuelve 7.0. La función calcula la raíz cuadrada y devuelve un número de punto flotante.
upch-13-methods|¿Por qué « Motor ».upper() conserva los espacios?|upper cambia las letras. Para retirar los espacios de los extremos, aplica strip antes o después de convertir.
python-1-0|Con datos = [4, 8, 15], ¿qué diferencia hay entre datos[1] y len(datos)?|El índice 1 apunta al segundo valor, 8. La longitud cuenta todos los elementos y vale 3.
pe1-3-6|¿Qué pasa al hacer x = datos.sort()?|La lista se ordena en el mismo objeto y x recibe None. Inspecciona datos después de llamar al método.
fp-10-matriz|En [[2, 5], [7, 9]], ¿qué devuelve m[1][0]?|El primer índice elige la segunda fila, [7, 9]. El segundo elige su primer elemento, 7.
fp-10-recorrer|Si sumas [[2, 5], [1, 3]], ¿en qué momento reinicias el total?|Para sumar la matriz completa se inicializa una sola vez. El total pasa por 2, 7, 8 y 11.
upch-pc1|¿Qué cambia entre x = 3 y x == 3?|La primera instrucción asigna un valor. La segunda produce True o False al comparar el valor actual con 3.
upch-pc2|¿Cuántas vueltas da un while que empieza con una condición falsa?|Ninguna. La condición se evalúa antes de la primera iteración. Haz una tabla con el valor inicial y el valor tras cada vuelta.
upch-partial|¿Cómo pruebas una condición de aprobación desde 11 puntos?|Haz tres pruebas con 10, 11 y 12. Si 11 se rechaza, revisa si usaste una comparación estricta.
upch-pc3|Si una función devuelve texto limpio, ¿cómo usarías el resultado?|Guárdalo en una variable o pásalo a otra función. Por ejemplo, len(limpiar(" sol ")) vale 3 si limpiar elimina los espacios de los extremos.
upch-final|¿Cuántos valores contiene una matriz de 2 filas y 4 columnas?|Cada una de las dos filas contiene cuatro valores. len(m) da 2 y len(m[0]) da 4. Hay 8 posiciones.
pe1-pcep|¿Qué produce 2 + 3 * 4 y cómo lo cambian los paréntesis?|La multiplicación se evalúa primero y se obtiene 14. Con (2 + 3) * 4 se obtiene 20.
u0149-proyecto|Un almacén tiene 3 focos de S/ 4 y 2 cables de S/ 8. ¿Qué representa una fila?|Cada fila guarda cantidad y precio. Los subtotales son 12 y 16. Al sumarlos obtienes un inventario valorizado en S/ 28.
u0149-recuperacion|Para [[5, 1], [3, 4]], ¿cuántos resultados produces?|Uno por fila. La primera suma da 6 y la segunda da 7. Reinicia la suma al empezar cada fila.
u0149-reto01|¿Cuántos paquetes completos de 12 se forman con 29 piezas?|Dos paquetes consumen 24 piezas y quedan 5. El cociente entero y el residuo permiten reconstruir 29 = 2 × 12 + 5.
u0149-reto02|¿Cómo se presenta el costo de 2 piezas de S/ 4.10?|El producto es 8.2. Al formatearlo con dos decimales se muestra 8.20. El formato cambia la representación.
u0149-reto03|Si repartes 9 piezas en pares, ¿cuántas sobran?|Sobra una. El residuo sirve para distinguir los números que se pueden agrupar en pares completos.
u0149-reto04|¿Está 4 entre los extremos 9 y 4 si el intervalo es cerrado?|Sí. Primero identifica el menor y el mayor. Ambos extremos pertenecen al intervalo cerrado.
u0149-reto05|De las 23:50 a las 00:10, ¿cuántos minutos pasan?|Faltan 10 minutos para medianoche y pasan otros 10. Para restar en una sola escala, suma un día al fin del turno.
u0149-reto06|¿Por qué 2, 3 y 5 no forman un triángulo?|La suma de los dos lados menores es igual al mayor. Los segmentos quedan alineados y no encierran un área.
u0149-reto07|En 9, 10 y 12, ¿cuántos valores alcanzan al menos 10?|Dos. El valor en el límite también cuenta. Cada acierto aumenta el contador en una unidad.
u0149-reto08|Si empiezas en 0 y lees 8, 0 y 4, ¿cómo evoluciona el total?|Pasa por 8, 8 y 12. El cero es un dato válido y se continúa con la siguiente lectura.
u0149-reto09|Si 99 marca el fin y el primer dato es 99, ¿qué queda acumulado?|El total inicial, 0. Comprueba la marca antes de sumar el valor leído.
u0149-reto10|¿Qué queda tras dividir 405 entre 10 sucesivamente con división entera?|Los valores son 40, 4 y 0. Se hicieron tres divisiones, una por cada cifra original.
u0149-reto11|Si los dos últimos términos son 3 y 5, ¿qué pareja sigue?|El segundo pasa al primer lugar y la suma de ambos forma el nuevo segundo término. La pareja es (5, 8).
u0149-reto12|¿Cómo extraes la última cifra de 347 y conservas el resto?|El residuo de dividir entre 10 da 7 y el cociente entero da 34. El siguiente paso opera sobre 34.
u0149-reto13|Del 1 al 8, ¿qué valores sumarías si buscas múltiplos de 4?|Los valores 4 y 8 dejan residuo cero. Como el límite es inclusivo, se suman ambos y se obtiene 12.
u0149-reto14|¿Cuántas posiciones visitas al dibujar filas de 1, 2 y 3 símbolos?|En total 6. La fila exterior determina el tamaño del recorrido interior. El salto de línea llega al terminar cada fila.
u0149-reto15|¿Cuentan por separado (2,3) y (3,2)?|Sí, si se piden parejas ordenadas. Ambas suman 5, pero intercambiar los valores cambia la primera coordenada.
u0149-reto16|¿Cómo verificas si 4 divide a 20?|20 dividido entre 4 da 5 y deja residuo cero. Tanto el 1 como el propio número también son divisores de todo entero positivo.
sql-0-0|Una máquina tiene código, nombre y costo. ¿Cómo se representa en una tabla?|Una máquina ocupa una fila. Cada propiedad ocupa una columna. Dos máquinas del mismo modelo pueden tener códigos diferentes.
c8912-explorar|¿Dónde buscarías una tabla si olvidaste su nombre?|El catálogo sqlite_master contiene una entrada por objeto. Mira type para distinguir tablas de vistas y name para identificar cada objeto.
c8912-arquitectura|¿Qué cambia si se crea un índice para acelerar una búsqueda?|Cambia la forma interna de acceder a los datos. La consulta puede seguir solicitando las mismas columnas sin conocer el índice.
sql-2-3|¿Cómo impedirías que dos proyectos compartan identificador?|Declara el identificador como clave primaria. Un segundo registro con el mismo identificador se rechaza.
c8912-estructura|¿Qué significa pk = 1 en la descripción de una columna de SQLite?|La columna ocupa la primera posición de la clave primaria. Un cero indica que la columna queda fuera de la clave.
c8912-er|En una biblioteca, ¿qué función cumple el título de un libro?|Es un atributo que describe al libro. En cambio, el préstamo conecta un ejemplar con un lector y puede tener fecha propia.
c8912-diagrama|Una sala contiene varios estantes y cada estante pertenece a una sola sala. ¿Cómo se lee el vínculo?|Desde sala hacia estante es uno a muchos. En sentido inverso cada estante apunta a una única sala.
c8912-debil|Dos edificios tienen un aula 101. ¿Cómo evitas confundirlas?|Usa el identificador del edificio junto al número de aula. El número adquiere significado dentro de cada edificio.
c8912-jerarquia|¿En qué se diferencian «una bomba es un equipo» y «un equipo depende de otro»?|La primera frase describe un subtipo. La segunda vincula dos instancias de la misma entidad y describe una relación recursiva.
c8912-relacional|Varios estudiantes cursan varias asignaturas. ¿Dónde guardarías la fecha de matrícula?|En una tabla de matrículas. La fecha corresponde al vínculo entre estudiante y asignatura, junto a sus dos referencias.
c8912-puente|¿Cómo impedirías que se repita una inscripción al mismo taller?|Usa el par formado por participante y taller como clave. Cada integrante del par puede aparecer en otras combinaciones.
c8912-keys|¿Qué ocurre si un pedido apunta a un cliente que no existe?|Con la integridad referencial activa, el motor rechaza la operación. Comprueba primero que el identificador exista en la tabla padre.
c8912-fk|¿Por qué usar NOT NULL junto con REFERENCES?|La referencia exige que un valor informado exista en la tabla padre. NOT NULL exige además que se informe un valor.
c8912-algebra|¿Qué cambia entre conservar solo pedidos de hoy y mostrar solo su importe?|La primera operación reduce filas mediante una condición. La segunda elige un atributo del resultado.
sql-3-1|Si A contiene 1, 2 y B contiene 2, 3, ¿qué queda en A menos B?|Solo queda 1. El 2 pertenece a ambos conjuntos y el 3 nunca perteneció a A. Invertir el orden daría 3.
c8912-algebra-lab|Dos sensores del mismo sector superan el límite. ¿Cuántas veces debería aparecer ese sector si se pide una lista sin repetidos?|Una vez. Filtra las mediciones, elige el sector y elimina los duplicados de la columna proyectada.
c8912-parcial1|Si varios envíos tienen el mismo destino, ¿qué identifica a cada envío?|Un código único permite distinguirlos. El destino puede repetirse, así que por sí solo no sirve como identificador.
c8912-parcial2|¿En qué orden guardarías un cliente nuevo y su primer pedido?|Primero el cliente. Cuando se inserta el pedido, la referencia al cliente ya puede comprobarse.
sql-0-1|Si una tabla tiene siete filas, ¿cuántas quedan al elegir solo dos columnas sin filtros?|Siguen siendo siete. Elegir columnas modifica el ancho del resultado. Un filtro cambia qué filas aparecen.
sql-0-2|¿Una lectura de 20 pasa un filtro BETWEEN 10 AND 20?|Sí. Ambos extremos están incluidos. Compara este resultado con usar un límite superior estricto.
sql-0-3|¿Qué nombres coinciden con LIKE 'M%' entre Motor, Pump y Meter?|Motor y Meter empiezan por M. El símbolo % admite cero o más caracteres en la posición donde se coloca.
sql-0-4|¿Por qué ordenar antes de pedir los dos costos más bajos?|LIMIT recorta las filas que recibe. Al ordenar de menor a mayor los dos costos más bajos quedan al inicio. Excluye antes los costos desconocidos.
sql-0-5|Un equipo cumple el área solicitada pero supera el precio máximo. ¿Pasa un filtro con AND?|Queda fuera. Ambas condiciones deben ser verdaderas para conservar la fila.
sql-1-2|¿Un costo desconocido equivale a un costo de cero?|Cero es un valor conocido. NULL representa ausencia de información y se identifica mediante un predicado específico.
sql-quiz-1|¿Cómo buscarías tres nombres distintos en orden alfabético?|Proyecta los nombres, elimina las repeticiones y ordena antes de limitar el resultado. Anticipa qué filas sobrevivirán a cada paso.
sql-2-0|¿Qué pasa si intercambias dos valores de texto al insertar una fila?|Si ambos tipos son compatibles, la operación puede completarse con datos en columnas equivocadas. Alinea cada valor con su columna.
sql-2-1|¿Cómo verificas qué filas cambiaría una actualización?|Consulta primero las filas con el mismo WHERE. Comprueba sus identificadores antes de aplicar el cambio.
sql-2-2|¿Por qué elegir una clave única al borrar una observación?|Una condición sobre una categoría puede coincidir con muchas filas. La clave única permite aislar una sola.
c8912-dml|¿Cómo cancelarías un grupo de cambios antes de confirmarlos?|Una transacción abierta permite usar ROLLBACK para deshacer el conjunto. COMMIT confirma los cambios pendientes.
sql-2-4|¿Qué reciben las filas anteriores si agregas una columna opcional sin valor predeterminado?|Reciben NULL. La estructura gana una columna y se conserva la cantidad de registros.
sql-2-5|¿Qué diferencia hay entre vaciar una tabla y quitarla del esquema?|Al vaciarla quedan sus columnas y restricciones. Al eliminar la tabla desaparece también su definición.
sql-quiz-3|Una tabla de productos ya existe y llega un producto nuevo. ¿Cambia el esquema?|Solo crece el conjunto de filas. Para cambiar la estructura tendría que añadirse o modificarse una columna u otro elemento del esquema.
sql-1-4|Con costos 10, NULL y 20, ¿cuánto dan COUNT(*) y AVG(cost)?|Hay tres filas. El promedio usa los dos costos conocidos y da 15. COUNT(cost) contaría únicamente dos valores.
sql-1-6|¿Cómo distinguir un filtro sobre lecturas individuales de otro sobre promedios?|WHERE descarta filas antes de agrupar. HAVING evalúa resultados de grupo, como el promedio por área.
sql-1-5|Con grupos A, A, B, ¿cuántas filas hay después de agrupar y contar?|Aparecen dos filas. A tiene dos registros y B tiene uno. Después puedes filtrar los grupos por ese conteo.
c8912-agregacion|Una máquina registra 18 y 24 grados. ¿Qué debería contener su resumen?|Una fila con su identificador, una media de 21 y un máximo de 24. Agrupar por temperatura separaría las dos mediciones.
sql-3-0|¿Por qué comparar cada costo con una subconsulta que devuelve un promedio?|La subconsulta calcula un umbral común. La consulta exterior evalúa el costo de cada fila frente a ese mismo valor.
sql-1-3|¿Cuánto queda de un precio de 80 al descontar el 25 %?|Se conserva el 75 % del valor. Multiplicar 80 por 0.75 da 60. Un alias permite identificar la columna calculada.
sql-1-0|Un equipo tiene tres lecturas. ¿Cuántas filas aporta al unirlo con ellas?|Tres, una por coincidencia. La clave del equipo se compara con la referencia de cada lectura.
sql-1-1|¿Qué ocurre con una máquina sin mediciones en un LEFT JOIN desde máquinas?|La máquina conserva una fila y las columnas de medición aparecen con NULL. Un filtro posterior sobre esas columnas puede eliminarla.
c8912-joins|¿Por qué un equipo sin lecturas puede producir COUNT(*) = 1?|La unión izquierda conserva una fila vacía del lado derecho. Contar un identificador de lectura no nulo da cero en ese grupo.
sql-quiz-2|Una fila de ventas se une con dos pagos. ¿Qué riesgo hay al sumar el importe de la venta?|El importe aparece dos veces. Revisa el nivel de detalle de la unión o resume los pagos antes de combinar.
c8912-vistas|Si cambia el costo de una máquina, ¿qué muestra una vista normal al consultarla de nuevo?|La consulta de la vista vuelve a leer los datos actuales. Su definición queda guardada y se puede reutilizar.
c8912-vista-avanzada|¿Por qué dar un alias al conteo dentro de una vista?|La siguiente consulta puede referirse a la columna por un nombre estable, por ejemplo total, para filtrarla u ordenarla.
sql-quiz-4|Hay dos productos con el mismo precio mínimo. ¿Cuántos devuelve una comparación con MIN(precio)?|Devuelve los dos. La subconsulta calcula un único valor y cada fila empatada satisface la igualdad.
c8912-proyecto-plan|Un mismo lector retira un libro dos veces. ¿Cómo representarías ambos eventos?|Registra dos préstamos con identificadores distintos. Cada evento conserva sus fechas y sus referencias al lector y al libro.
c8912-proyecto-schema|¿Qué fecha puede quedar vacía al registrar un préstamo nuevo?|La de devolución. Se conoce la fecha de salida y todavía puede desconocerse cuándo regresará el instrumento.
c8912-proyecto-revision|¿Cómo demuestras que una regla de integridad funciona?|Prueba un caso válido y otro que deba rechazarse. Documenta qué esperabas y qué ocurrió en cada uno.
c8912-proyecto-final|Una máquina tiene dos tareas terminadas y una pendiente. ¿Cuántas debe contar el informe de pendientes?|Una. Aplica la condición dentro del agregado para conservar también las máquinas con cero pendientes.
sql-quiz-final|¿Cómo revisarías un informe con más filas que equipos?|Identifica primero qué representa cada fila. Una unión puede multiplicar registros. Agrupa por la clave del equipo si necesitas una fila por máquina.
c8912-final-practico|Un grupo tiene una sola lectura de 90 y se exigen dos o más. ¿Pasa si su promedio es alto?|Queda excluido. Cuando dos requisitos agregados están unidos con AND, el grupo debe cumplir ambos.
c8912-rezagado|Si los precios son 10, 20 y NULL, ¿cuáles superan el promedio?|El promedio se calcula con los valores conocidos y vale 15. Solo 20 lo supera.
c8912-sustitutorio|¿Cómo reconocerías a un cliente que nunca hizo un pedido?|Conserva a todos los clientes en la unión y observa cuáles quedan sin identificador de pedido. Usa una columna que sea obligatoria en cada pedido real.
r-0-0|¿Qué diferencia hay entre el código de un equipo y su temperatura?|El código identifica una categoría aunque se escriba con cifras. La temperatura es una medida cuantitativa para la que tiene sentido calcular una media.
r-0-1|En los turnos M, T, T y N, ¿cómo se interpreta la frecuencia de T?|Hay dos observaciones T de un total de cuatro. La frecuencia absoluta es 2 y la relativa es 0.5.
r-0-2|En 2, 3 y 25, ¿por qué difieren media y mediana?|La suma es 30 y la media vale 10. El valor central es 3. El dato alto desplaza la media y deja la mediana en el centro de la lista ordenada.
r-0-3|Si Q1 es 6 y Q3 es 11, ¿qué amplitud ocupa el 50 % central?|La diferencia entre los cuartiles es 5. Los valores extremos quedan fuera de esa medida de dispersión.
r-1-0|En un dado equilibrado, ¿qué probabilidad hay de obtener más de 4?|Los casos favorables son 5 y 6. Dos de seis resultados dan una probabilidad de 1/3. Una simulación suele producir una aproximación.
r-1-1|Entre 40 avisos, 8 corresponden a fallas reales. ¿Qué proporción de los avisos es correcta?|Al saber que hubo aviso, el universo se reduce a los 40 avisos. La proporción buscada es 8/40 = 0.20.
r-1-2|Al lanzar dos monedas equilibradas, ¿cuál es la probabilidad de una sola cara?|Dos de los cuatro resultados equiprobables tienen una cara. La probabilidad puntual es 0.5. La acumulada hasta una cara incluiría también cero caras.
r-1-4|¿Qué área queda a la izquierda de la media de una distribución normal?|Por simetría, la mitad. La probabilidad acumulada en la media vale 0.5 sin importar la desviación estándar positiva.
r-1-5|Si una fila contiene probabilidades conjuntas 0.12 y 0.28, ¿qué representa su suma?|La probabilidad marginal de esa fila, 0.40. Al sumar se incluyen todas las categorías de la otra variable.
r-2-0|¿Qué pasa con el error estándar de la media al cuadruplicar n con σ fija y observaciones independientes?|Se reduce a la mitad. La raíz cuadrada del tamaño muestral se duplica y aparece en el denominador.
r-2-1|Si la alternativa es p > 0.5, ¿qué resultados cuentan como más extremos?|Con el mismo número de ensayos, cuentan tantos éxitos como los observados o más. Esa es la cola superior bajo la hipótesis nula.
r-2-2|Dos grupos tienen medias de 9 y 12. ¿Cómo cambia la diferencia al invertir el orden?|A menos B da −3. B menos A da 3. El signo informa qué grupo tiene el promedio mayor.
r-2-3|Si una celda tiene frecuencia observada 12 y esperada 10, ¿cuánto aporta a χ² sin corrección?|La contribución es (12 − 10)² / 10 = 0.4. El estadístico suma las contribuciones de todas las celdas.
r-2-4|En una recta estimada y = 7 + 3x, ¿qué cambia cuando x aumenta una unidad?|La predicción de y aumenta 3. El 7 es el valor estimado cuando x vale cero.
r-1-3|¿Qué significa «a lo sumo dos fallas»?|Incluye cero, una y dos fallas. Suma las tres probabilidades o utiliza la función acumulada hasta 2.
r-2-5|Si el tiempo aumenta y la producción disminuye en una recta exacta, ¿qué signo tiene la correlación?|Es negativa y vale −1 si ambas variables tienen variación. El signo representa la dirección y la magnitud indica la fuerza lineal.
r-2-6|En la muestra 1, 4 y 7, ¿qué divisor se usa para calcular la varianza muestral?|La media vale 4. Los cuadrados de las desviaciones suman 18 y se dividen entre 3 − 1. La varianza es 9 y la desviación estándar es 3.
stata-0-0|¿Cómo distinguir los nombres y tipos de las variables de los datos observados?|La descripción del archivo muestra su estructura. Una lista de observaciones muestra valores de filas concretas. Decide primero cuál necesitas inspeccionar.
stata-0-1|En 4, 5 y 9, ¿qué valor debería aparecer bajo Mean?|Suma las tres observaciones para obtener 18 y divide entre 3. Mean indica 6 y Obs indica 3.
stata-0-2|Si una categoría aparece dos veces en cinco filas, ¿qué indican Freq. y Percent?|La frecuencia es 2 y el porcentaje es 40 %. El código que identifica la categoría no mide su frecuencia.
stata-0-3|¿Qué hipótesis se contrasta al comparar una media poblacional con 15?|La hipótesis nula fija la media en 15. La prueba utiliza la media muestral y su error estándar para medir la discrepancia.
stata-0-4|Si al pasar de x = 2 a x = 4 la recta sube de 7 a 13, ¿cuánto sube por unidad?|El cambio vertical es 6 y el horizontal es 2. La pendiente es 6/2 = 3.
`.trim().split("\n").map(row=>{const [id,question,reason]=row.split("|");return [id,{question,reason}]}));
export const cardFor = id=>cards.get(id);
const examples={
 "sql-0-0":"SELECT * FROM readings;",
 "c8912-joins":"SELECT e.name, COUNT(m.id) AS intervenciones\nFROM equipment e LEFT JOIN maintenance m ON m.equipment_id=e.id\nGROUP BY e.id,e.name;",
 "c8912-explorar":"SELECT type, name FROM sqlite_master WHERE name LIKE 'e%';",
 "c8912-puente":"CREATE TABLE taller(id INTEGER PRIMARY KEY);\nCREATE TABLE reserva(taller_id INTEGER REFERENCES taller(id), dia TEXT, PRIMARY KEY(taller_id,dia));",
 "sql-2-5":"CREATE TABLE borrador(id INTEGER);\nDROP TABLE borrador;",
 "r-0-1":'turno <- c("M","T","T","N")\nfrecuencia <- table(turno)\nprint(frecuencia)\nprint(prop.table(frecuencia))\nbarplot(frecuencia)',
 "r-0-2":"x <- c(2, 3, 25)\nprint(mean(x))\nprint(median(x))\nprint(sd(x))\nprint(quantile(x))",
 "r-1-2":"print(dbinom(1, size=2, prob=.5))\nprint(dpois(3, lambda=2))\nprint(dhyper(2, m=5, n=15, k=4))\nbarplot(dbinom(0:2,2,.5), names.arg=0:2)",
 "r-1-4":"print(pnorm(50, mean=50, sd=10))\nprint(pexp(2, rate=.5))\ncurve(dnorm(x,50,10), from=10, to=90)",
 "r-1-5":"p <- matrix(c(.12,.28,.25,.35), nrow=2, byrow=TRUE)\nprint(rowSums(p))\nprint(colSums(p))",
 "r-2-1":'print(t.test(c(12,14,13,15,16), mu=12))\nprint(binom.test(6,9,p=.5,alternative="greater"))',
 "r-2-2":"a <- c(8,9,10)\nb <- c(11,12,13)\nprint(t.test(a,b))\nprint(prop.test(c(40,30),c(100,100)))",
 "r-2-3":"tabla <- matrix(c(12,8,8,12), nrow=2, byrow=TRUE)\nprint(chisq.test(tabla, correct=FALSE))",
 "r-2-4":'grupo <- factor(rep(c("A","B","C"),each=3))\ny <- c(10,11,12,14,15,16,17,18,19)\nprint(summary(aov(y ~ grupo)))\nx <- 1:5\nz <- c(10,13,16,19,22)\nprint(coef(lm(z ~ x)))',
 "r-2-5":"tiempo <- 1:4\nproduccion <- c(16,12,8,4)\nprint(cor(tiempo, produccion))",
 "r-2-6":"x <- c(1,4,7)\nprint(sd(x))",
 "stata-0-0":"clear\ninput equipo\n11\n12\nend\nlist",
 "stata-0-1":"clear\ninput x\n4\n5\n9\nend\nsummarize x, detail",
 "stata-0-2":"clear\ninput grupo\n2\n2\n3\n3\n3\nend\ntabulate grupo",
 "stata-0-3":"clear\ninput altura\n13\n14\n17\nend\nttest altura == 15",
 "stata-0-4":"clear\ninput x y\n2 7\n3 10\n4 13\nend\nregress y x"
};
export function exampleFor(l){return examples[l.id]??(l.tests||l.quiz?"":l.example)}
export function starterFor(l,lang){
 if(l.id==="sql-0-0")return "-- Escribe tu consulta aquí\n";
 if(lang==="stata")return "* Escribe aquí tus comandos de práctica\n";
 return l.starter;
}

export function changed(source,starter,example,lang){
 const clean=s=>String(s??"").replace(lang==="sql"?/('(?:''|[^'])*'|"(?:""|[^"])*")|--[^\n]*|\/\*[\s\S]*?\*\//g:/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|#[^\n]*/g,"$1").trim().replace(/\s+/g," ");
 const src=clean(source);
 return !!src&&src!==clean(starter)&&src!==clean(example)&&!/^([.;\s]+|pass)$/.test(src);
}
export function diagnosis(error,lang){
 const message=String(error);
 const place=Array.from(message.matchAll(/File "(?:<exec>|<studio>|<string>)", line (\d+)/g)).at(-1);
 const prefix=place?"Línea "+place[1]+" · ":"";
 const rules=[
 [/IndentationError|TabError/i,"Hay un problema de sangría.","Alinea las instrucciones del mismo bloque y usa cuatro espacios por nivel."],
 [/SyntaxError|unexpected (symbol|end|token)|invalid syntax|syntax error|incomplete input/i,"El motor no pudo interpretar la instrucción.","Revisa comas, comillas y paréntesis. "+(lang==="python"?"Comprueba los dos puntos al abrir un bloque.":lang==="sql"?"Sustituye los puntos suspensivos y revisa la cláusula indicada en la consola.":"Cierra cada llamada antes de continuar.")],
 [/NameError|not defined|object .*not found|could not find function/i,"El código usa un nombre que no está definido.","Busca el nombre indicado en la consola y revisa cómo lo escribiste y dónde lo definiste."],
 [/TypeError|non-numeric argument/i,"Se combinaron tipos de datos incompatibles.",lang==="python"?"input() devuelve texto. Convierte los datos antes de calcular y revisa los argumentos de la función.":"Comprueba la clase de cada variable antes de operar."],
 [/IndexError|subscript out of bounds/i,"Se intentó leer una posición fuera de la colección.",lang==="python"?"Comprueba los índices desde 0 hasta len(datos) − 1.":"Comprueba las dimensiones y los índices desde 1."],
 [/ZeroDivisionError/i,"Se produjo una división entre cero.","Comprueba el denominador antes de dividir."],
 [/EOFError|EOF when reading/i,"Se pidieron más datos de los disponibles.","Cuenta las llamadas a input() y revisa la condición de salida del bucle."],
 [/ValueError/i,"Un valor no tiene el formato que la operación necesita.","Revisa los datos de entrada y las conversiones a entero o decimal."],
 [/no such column|ambiguous column/i,"SQLite no reconoce la columna o necesita saber a qué tabla pertenece.","Compara los nombres con el esquema y usa el alias de la tabla delante de la columna."],
 [/no such table/i,"La tabla o vista indicada no existe en esta ejecución.","Revisa el nombre y crea los objetos necesarios en el mismo envío."],
 [/constraint failed/i,"Una fila incumple una restricción de la tabla.","Comprueba claves repetidas, referencias y campos obligatorios en la fila afectada."],
 [/already exists/i,"El objeto ya existe.","Revisa la base inicial y comprueba si estás creando el mismo objeto dos veces."],
 [/network|failed to fetch|importScripts|load script|WebAssembly|wasm streaming|dynamically imported|no se pudo cargar/i,"No se pudo cargar el motor.","Comprueba la conexión y vuelve a intentarlo. El intento no se contabilizó.",true]
 ];
 const [,why,next,engine]=rules.find(([pattern])=>pattern.test(message))||[null,"El programa se interrumpió antes de terminar.","Revisa el último mensaje de la consola y prueba la instrucción indicada por separado."];
 const line=place?Number(place[1]):0;
 const suggestion=lang==="python"&&/NameError: name '([^'\n]{1,80})' is not defined\. Did you mean: '([^'\n]{1,80})'/.exec(message);
 if(suggestion)return {why:prefix+"«"+suggestion[1]+"» no está definido.",next:"Python sugiere «"+suggestion[2]+"». Comprueba si es la variable que querías usar.",line};
 return {why:prefix+why,next,engine,line};
}
export function responseGuide(l,lang,value){
 const n=Number(value),expected=l.expected;
 if(l.choice){
  const reasons={list:"list muestra los valores de las observaciones.",clear:"clear retira los datos de memoria.",regress:"regress ajusta un modelo de regresión.","summarize x":"summarize calcula estadísticas descriptivas.","regress x":"regress ajusta una regresión.","tabulate x":"tabulate cuenta frecuencias."};
  return {why:reasons[value]??"La opción elegida no cumple el objetivo.",next:l.id==="stata-0-0"?"Busca el comando que describe la estructura del conjunto de datos.":"Busca una prueba de una media que incluya el valor de referencia."};
 }
 if(!Number.isFinite(n))return {why:"El código no dejó un valor numérico único en resultado.",next:"Guarda el cálculo en resultado con <-. Imprimirlo por sí solo no crea la variable."};
 const options={
 "r-0-0":[79,"Has obtenido la suma de las lecturas. El reto pide cuántas hay."],
 "r-0-1":[0.5,"Esa es la frecuencia relativa. Se pide el número de apariciones."],
 "r-0-2":[70,"Has calculado la suma. Falta dividirla por el número de observaciones."],
 "r-0-3":[8,"Ese es el rango total. El ejercicio pide el ancho del 50 % central."],
 "r-1-1":[0.8,"Ese valor es la detección dada una falla. El ejercicio pregunta por la probabilidad en sentido inverso."],
 "r-2-0":[1/3,"Ese valor corresponde a dividir σ entre n. Revisa la raíz cuadrada del tamaño muestral."],
 "r-2-2":[-4,"La magnitud coincide, pero el orden de la resta está invertido."],
 "r-2-4":[1,"Ese valor es el intercepto. Examina el coeficiente asociado a x."],
 "r-2-6":[4,"Has indicado la varianza. La desviación está en las unidades de los datos."],
 "stata-0-1":[60,"Ese es el total de las observaciones. Falta convertirlo en una media."],
 "stata-0-2":[4,"Ese es el total de filas. Cuenta únicamente las de la categoría solicitada."],
 "stata-0-4":[1,"Ese valor es la intersección con el eje vertical. Compara dos puntos para obtener el cambio por unidad."]
 }[l.id];
 const why=options&&Math.abs(n-options[0])<1e-5?options[1]:
 expected>0&&expected<1&&Math.abs(n/100-expected)<1e-5?"Escribiste un porcentaje. Expresa la probabilidad en la escala de 0 a 1.":
 Math.abs(n-expected)<0.001?"El resultado está cerca. Conserva más decimales hasta el final.":
 "Tu valor ("+n+") es "+(n>expected?"mayor":"menor")+" que el esperado para estos datos.";
 return {why,next:l.hint};
}
