// Original questions use the same fictional equipment database as the lessons.
export function buildSQLAssessments(course, lesson){
  const Q=(prompt,options,answer,explanation,code)=>({prompt,options,answer,explanation,...(code?{code}:{})});
  const quiz=(id,title,questions)=>lesson(title,
    "Comprueba tu comprensión de SQL leyendo consultas, interpretando resultados y eligiendo los comandos adecuados. Puedes consultar las tablas de práctica. Recibirás una explicación para cada respuesta; el objetivo es acertar al menos el 70 %.",
    "", "Resuelve las "+questions.length+" preguntas de selección única.", "", "", null, "", {id,quiz:questions});
  const tests=[
    quiz("sql-quiz-1","Evaluación 1 · Consultas y filtros",[
      Q("¿Qué devuelve esta consulta?",["Todas las filas, solo name y cost","Solo una fila, con todas las columnas","Todas las columnas de equipment"],0,"SELECT elige las columnas; sin WHERE se conservan todas las filas.","SELECT name, cost FROM equipment;"),
      Q("¿Qué nombres aparecen al filtrar por el área Energy?",["Motor, Compressor y Fan","Pump, Filter y Valve","Sensor y Fan"],0,"Son los tres registros cuyo valor de area es Energy.","SELECT name FROM equipment WHERE area = 'Energy';"),
      Q("¿Qué condición selecciona costos entre 400 y 900, incluyendo ambos extremos?",["cost > 400 AND cost < 900","cost BETWEEN 400 AND 900","cost IN (400, 900)"],1,"BETWEEN incluye los dos extremos y todos los valores intermedios."),
      Q("¿Qué patrón selecciona nombres que terminan en r?",["'r%'","'_r'","'%r'"],2,"% puede representar cualquier cantidad de caracteres antes de r."),
      Q("¿Qué equipo ocupa el primer lugar de esta consulta?",["Motor","Compressor","Sensor"],1,"Compressor tiene costo 1900, el mayor costo conocido.","SELECT name FROM equipment WHERE cost IS NOT NULL ORDER BY cost DESC LIMIT 1;"),
      Q("¿Cuántas áreas distintas devuelve la consulta?",["7","3","2"],1,"Las áreas distintas son Water, Energy y Lab.","SELECT DISTINCT area FROM equipment;"),
      Q("¿Qué cláusula debe ir antes de ORDER BY?",["WHERE","LIMIT","OFFSET"],0,"WHERE filtra filas antes de ordenar el resultado.")
    ]),
    quiz("sql-quiz-2","Evaluación 2 · Relaciones y agregación",[
      Q("¿Qué relación une correctamente las tablas?",["equipment.id = readings.equipment_id","equipment.cost = readings.temp","equipment.name = readings.day"],0,"readings.equipment_id identifica al equipo relacionado."),
      Q("¿Cuántas lecturas devuelve este INNER JOIN sin filtros?",["7","9","6"],1,"Las nueve lecturas tienen un equipo existente.","SELECT e.name, r.temp FROM equipment e JOIN readings r ON e.id = r.equipment_id;"),
      Q("¿Qué equipo no tiene lecturas y se conserva con LEFT JOIN?",["Sensor","Valve","Fan"],2,"Fan tiene id 7 y no aparece en readings."),
      Q("¿Qué devuelve COUNT(cost)?",["7","6","0"],1,"Fan tiene costo NULL, por eso COUNT(cost) cuenta seis valores conocidos.","SELECT COUNT(cost) FROM equipment;"),
      Q("¿Cuál es la temperatura máxima registrada?",["62","68","70"],2,"La temperatura máxima de las nueve lecturas es 70.","SELECT MAX(temp) FROM readings;"),
      Q("¿Qué cláusula filtra los grupos con dos o más lecturas?",["WHERE COUNT(*) >= 2","HAVING COUNT(*) >= 2","ORDER BY COUNT(*) >= 2"],1,"HAVING filtra resultados agregados después de GROUP BY."),
      Q("¿Qué función se puede usar para reemplazar un NULL por cero en el resultado?",["COALESCE(cost, 0)","COUNT(cost)","cost = NULL"],0,"COALESCE devuelve el primer argumento que no es NULL."),
      Q("¿Cuántos grupos devuelve esta consulta?",["1","3","6"],1,"Las mediciones están asociadas a Water, Energy y Lab.","SELECT e.area, AVG(r.temp) FROM equipment e JOIN readings r ON e.id=r.equipment_id GROUP BY e.area;")
    ]),
    quiz("sql-quiz-3","Evaluación 3 · Administración de datos",[
      Q("¿Qué comando añade un nuevo registro?",["ALTER TABLE","INSERT INTO","UPDATE"],1,"INSERT INTO incorpora filas a una tabla existente."),
      Q("¿Qué instrucción cambia solo el costo del equipo 4 a 280?",["UPDATE equipment SET cost = 280;","UPDATE equipment WHERE id = 4 SET cost = 280;","UPDATE equipment SET cost = 280 WHERE id = 4;"],2,"SET indica el cambio y WHERE limita las filas afectadas."),
      Q("¿Qué ocurre si se ejecuta DELETE FROM equipment sin WHERE en esta base de práctica?",["Se eliminan todas las filas de equipment","Se elimina la definición de la tabla","No se elimina nada"],0,"DELETE sin condición borra todas las filas, conservando la estructura."),
      Q("¿Qué restricción identifica de manera única cada fila?",["PRIMARY KEY","DEFAULT","REAL"],0,"PRIMARY KEY garantiza una identificación única."),
      Q("¿Qué instrucción agrega una columna de texto a equipment?",["INSERT INTO equipment location TEXT;","ALTER TABLE equipment ADD COLUMN location TEXT;","UPDATE equipment ADD location TEXT;"],1,"ALTER TABLE y ADD COLUMN modifican el esquema."),
      Q("¿Qué sentencia borra una tabla y sus datos?",["DELETE FROM maintenance;","DROP TABLE maintenance;","SELECT * FROM maintenance;"],1,"DROP TABLE elimina la definición de la tabla y sus datos."),
      Q("¿Qué significa NOT NULL al definir una columna?",["Acepta solamente valores NULL","Impide almacenar valores nulos","Ordena los datos automáticamente"],1,"NOT NULL exige que cada fila tenga un valor no nulo.")
    ]),
    quiz("sql-quiz-4","Evaluación 4 · Consultas intermedias",[
      Q("¿Qué equipo tiene el menor costo conocido?",["Sensor","Filter","Fan"],0,"MIN ignora NULL; Sensor cuesta 180.","SELECT name FROM equipment WHERE cost = (SELECT MIN(cost) FROM equipment);"),
      Q("¿Qué operador de conjuntos conserva las filas de la primera consulta que no aparecen en la segunda?",["UNION","INTERSECT","EXCEPT"],2,"EXCEPT devuelve la diferencia de conjuntos."),
      Q("¿Qué diferencia hay entre UNION y UNION ALL?",["UNION ALL elimina duplicados","UNION ALL conserva los duplicados","Son siempre idénticos"],1,"UNION elimina duplicados y UNION ALL los conserva."),
      Q("¿Qué identificador devuelve la consulta?",["6","7","1"],1,"El equipo 7, Fan, no tiene registros en readings.","SELECT id FROM equipment EXCEPT SELECT equipment_id FROM readings;"),
      Q("¿Cuál es la finalidad de una subconsulta en WHERE?",["Crear obligatoriamente una tabla nueva","Producir un valor o conjunto para filtrar filas","Comentar el código"],1,"Una subconsulta proporciona un resultado que la consulta externa puede utilizar."),
      Q("¿Qué pasos forman una consulta de promedio por equipo con un mínimo de dos lecturas?",["JOIN, GROUP BY, HAVING","INSERT, DROP TABLE, DELETE","DISTINCT, LIMIT, OFFSET"],0,"Se relacionan las lecturas, se agrupan por equipo y se filtran grupos.")
    ])
  ];
  const final=quiz("sql-quiz-final","Examen final de Base de Datos",[
    Q("¿Qué columnas devuelve esta consulta?",["id y name","name y area","Todas las columnas"],1,"SELECT proyecta name y area.","SELECT name, area FROM equipment;"),
    Q("¿Qué operador selecciona los valores de una lista?",["LIKE","IN","HAVING"],1,"IN comprueba pertenencia a un conjunto de valores."),
    Q("¿Cuántos equipos tienen costo conocido superior a 1000?",["1","2","3"],1,"Motor cuesta 1200 y Compressor 1900.","SELECT COUNT(*) FROM equipment WHERE cost > 1000;"),
    Q("¿Qué cláusula ordena las filas de mayor a menor temperatura?",["ORDER BY temp DESC","GROUP BY temp DESC","ORDER BY temp ASC"],0,"DESC indica orden descendente."),
    Q("¿Qué condición encuentra costos desconocidos?",["cost = 0","cost = NULL","cost IS NULL"],2,"IS NULL comprueba si el valor es nulo."),
    Q("¿Qué JOIN conserva todos los equipos aunque no tengan mantenimiento?",["INNER JOIN","LEFT JOIN desde equipment","CROSS JOIN"],1,"LEFT JOIN conserva todas las filas de la tabla izquierda."),
    Q("¿Cuántas lecturas existen para el equipo 1?",["1","2","3"],1,"El equipo 1 tiene dos lecturas, con id 1 y 2.","SELECT COUNT(*) FROM readings WHERE equipment_id = 1;"),
    Q("¿Cuál es la temperatura promedio de las lecturas del equipo 2?",["58","60","62"],1,"El promedio de 58 y 62 es 60.","SELECT AVG(temp) FROM readings WHERE equipment_id = 2;"),
    Q("¿Qué consulta produce una fila por área?",["SELECT area, COUNT(*) FROM equipment GROUP BY area;","SELECT area, COUNT(*) FROM equipment LIMIT 1;","SELECT * FROM equipment ORDER BY area;"],0,"GROUP BY area define una fila agregada para cada área."),
    Q("¿Qué comando permite filtrar grupos según una suma?",["WHERE","HAVING","FROM"],1,"HAVING sirve para condiciones sobre resultados agregados."),
    Q("¿Qué operación agrega una fila sin modificar las existentes?",["UPDATE","ALTER TABLE","INSERT INTO"],2,"INSERT INTO incorpora filas nuevas."),
    Q("¿Qué consulta elimina únicamente el registro 6 de readings?",["DELETE FROM readings;","DELETE FROM readings WHERE id = 6;","DROP TABLE readings;"],1,"WHERE id = 6 limita la eliminación a la fila indicada."),
    Q("¿Cuál es la instrucción correcta para crear una tabla de muestras con id entero y value real?",["CREATE TABLE samples (id INTEGER PRIMARY KEY, value REAL);","INSERT TABLE samples (id, value);","ALTER TABLE samples CREATE id INTEGER;"],0,"CREATE TABLE permite declarar tipos y restricciones."),
    Q("¿Qué operador devuelve únicamente las filas comunes a dos SELECT?",["UNION ALL","INTERSECT","EXCEPT"],1,"INTERSECT devuelve la intersección de los conjuntos."),
    Q("¿Qué nombre devuelve esta consulta?",["Compressor","Motor","Sensor"],0,"MAX devuelve el mayor costo no nulo, 1900.","SELECT name FROM equipment WHERE cost = (SELECT MAX(cost) FROM equipment);"),
    Q("¿Qué equipos tienen al menos dos lecturas?",["Pump, Motor y Compressor","Filter, Valve y Sensor","Fan y Sensor"],0,"Los identificadores 1, 2 y 5 tienen dos registros de lectura.","SELECT e.name FROM equipment e JOIN readings r ON e.id=r.equipment_id GROUP BY e.id,e.name HAVING COUNT(*)>=2;")
  ]);
  // Append assessments instead of inserting into existing groups: prior lesson IDs stay valid.
  const units=course.units.map((u,i)=>({title:u.title,lessons:u.lessons.map((l,j)=>({...l,id:"sql-"+i+"-"+j})).filter(l=>l.title!=="Proyecto: informe de producción")}));
  units.push({title:"Evaluaciones",lessons:[...tests,final]});
  return {...course,short:"Base de Datos",intro:"Aprende a consultar, relacionar y transformar datos de una planta industrial. Practica con SQLite y comprueba tus conocimientos al final de cada módulo.",units};
}
