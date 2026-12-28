// C8912 · Bases de Datos I · UPCH 2025-2.
// Orden de unidades, semanas y sesiones según el sílabo facilitado.
// Explicaciones, escenarios, ejercicios y simulacros son originales y no oficiales.
export function buildSQLUPCH(course, lesson) {
  const existing = new Map(course.units.flatMap(u => u.lessons).map(l => [l.id, l]));
  const use = id => {
    const item = existing.get(id);
    if (!item) throw new Error("Lección SQL no encontrada: " + id);
    return {...item};
  };
  const L = (id,title,theory,example,task,starter,solution,hint,extra={}) =>
    lesson(title,theory,example,task,starter,solution,null,hint,{id:"c8912-"+id,...extra});
  const Q = (prompt,options,answer,explanation,code) => ({prompt,options,answer,explanation,...(code?{code}:{})});
  const quiz = (id,title,theory,questions) => L(id,title,theory,"",
    "Resuelve las "+questions.length+" preguntas de práctica; no es una evaluación oficial.","","","",{quiz:questions});
  const group = (week,weekTitle,session,sessionTitle,items) =>
    items.map(l=>({...l,week,weekTitle,session,sessionTitle}));
  const units = [
    {title:"Unidad 1 · Fundamentos de los sistemas de base de datos",lessons:[
      ...group(1,"Introducción a los sistemas de bases de datos",1,"Teoría · Definición, características y usos",[
        use("sql-0-0")
      ]),
      ...group(1,"Introducción a los sistemas de bases de datos",2,"Laboratorio · DB Browser for SQLite y exploración inicial",[
        L("explorar","Lab 1 · Explora una base SQLite",
          "DB Browser for SQLite permite abrir o crear archivos .sqlite, navegar las tablas y ejecutar SQL. Para practicar aquí, ya dispones de una base temporal con equipment, readings y maintenance. En DB Browser usa la pestaña Browse Data para ver filas y Execute SQL para consultas; aquí puedes ejecutar el mismo SQL.",
          "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;",
          "Muestra los nombres de todas las tablas de la base de práctica, en orden alfabético.",
          "SELECT name FROM sqlite_master\nWHERE ...\nORDER BY ...;",
          "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;",
          "sqlite_master describe los objetos; type='table' filtra las tablas.",{ordered:true})
      ]),
      ...group(2,"Arquitectura de un SGBD y tipos de datos",3,"Teoría · Modelo de tres niveles",[
        quiz("arquitectura","Arquitectura, esquemas y tipos de datos",
          "Un SGBD administra almacenamiento, consultas, concurrencia e integridad. El nivel externo define vistas para usuarios; el conceptual describe el esquema lógico; el interno describe almacenamiento e índices. La independencia de datos permite cambiar un nivel sin alterar innecesariamente los demás. SQLite distingue clases de almacenamiento NULL, INTEGER, REAL, TEXT y BLOB; en tablas normales aplica afinidad de tipos.",
          [Q("¿Qué nivel representa tablas y relaciones de toda la base?",["Externo","Conceptual","Interno"],1,"El nivel conceptual describe el esquema lógico global."),
           Q("¿Qué nivel trata la organización de archivos e índices?",["Interno","Externo","Conceptual"],0,"El interno describe cómo se almacenan los datos."),
           Q("¿Qué tipo es apropiado para una temperatura con decimales?",["TEXT","BLOB","REAL"],2,"REAL permite representar valores de punto flotante."),
           Q("¿Qué ventaja ofrece un SGBD?",["Eliminar todas las restricciones","Gestionar datos y preservar integridad","Obligar a guardar cada registro en un archivo independiente"],1,"El SGBD centraliza el acceso y las restricciones de datos.")])
      ]),
      ...group(2,"Arquitectura de un SGBD y tipos de datos",4,"Laboratorio · Creación de base y exploración de estructuras",[
        use("sql-2-3"),
        L("estructura","Lab 2 · Inspecciona columnas con PRAGMA",
          "En una base abierta, PRAGMA table_info devuelve nombre, tipo declarado, nulabilidad, valor por defecto y clave primaria de las columnas. En el navegador cada ejecución empieza con el esquema de ejemplo.",
          "PRAGMA table_info(equipment);",
          "Inspecciona la estructura de readings.", "PRAGMA table_info(...);",
          "PRAGMA table_info(readings);","Coloca el nombre de la tabla entre paréntesis.",{ordered:true})
      ])
    ]},
    {title:"Unidad 2 · Modelado de datos",lessons:[
      ...group(3,"Modelo entidad-relación",5,"Teoría · Entidad, atributo y relación",[
        quiz("er","Entidades, atributos y relaciones",
          "Una entidad representa un objeto del dominio; un atributo describe una propiedad y una relación vincula entidades. En un registro de préstamos, EQUIPO y USUARIO son entidades; nombre es un atributo; PRESTAMO relaciona un usuario con un equipo. Las claves identifican las instancias.",
          [Q("En un laboratorio, ¿qué sería una entidad?",["Equipo","Temperatura de un equipo","El color de un equipo"],0,"Equipo representa un tipo de objeto; temperatura y color son atributos."),
           Q("¿Cuál puede funcionar como identificador de equipo?",["Código de inventario único","Área compartida","Color"],0,"Un identificador debe distinguir cada instancia."),
           Q("Si un usuario realiza muchos préstamos, ¿qué relación hay?",["1:1","1:N","No existe relación"],1,"Cada usuario puede estar asociado a múltiples préstamos.")])
      ]),
      ...group(3,"Modelo entidad-relación",6,"Laboratorio · Diseño de diagramas ER en Draw.io o DBeaver",[
        quiz("diagrama","Lab 3 · Diseña el ER de un laboratorio",
          "Dibuja en diagrams.net (Draw.io) o DBeaver una base para instrumentos: un ÁREA tiene varios EQUIPOS y cada EQUIPO registra varias LECTURAS. Identifica claves y cardinalidades, conecta entidades y marca que una lectura pertenece a un solo equipo. Es una práctica de modelado; aquí se comprueban decisiones del diagrama, no el archivo gráfico externo.",
          [Q("¿Cuál es el diagrama correcto?",["Área 1—N Equipo 1—N Lectura","Área N—N Lectura sin Equipo","Área 1—1 Equipo 1—1 Lectura"],0,"Un área puede tener muchos equipos y un equipo muchas lecturas."),
           Q("¿Dónde se coloca la referencia al equipo para identificar su lectura?",["En Lectura","En Área","En una lista de temperaturas de Equipo"],0,"La entidad del lado N contiene la referencia al padre."),
           Q("¿Cuál sería un atributo de Lectura?",["Fecha de medición","Nombre del área","Nombre del responsable del área"],0,"La fecha describe el evento de medición.")])
      ]),
      ...group(4,"Entidades débiles, jerarquías y restricciones",7,"Teoría · Especialización, generalización y cardinalidad",[
        quiz("debil","Entidades débiles y especialización",
          "Una entidad débil depende de una entidad propietaria para identificarse: una pieza de inspección puede identificarse por (equipo_id, numero). La especialización divide una entidad general en subtipos; la generalización reúne subtipos con atributos comunes. Las cardinalidades limitan cuántas instancias se relacionan; una restricción de participación especifica si la relación es obligatoria.",
          [Q("¿Cómo identificas una pieza numerada dentro de cada equipo?",["Solo numero","(equipo_id, numero)","Solo el tipo"],1,"La clave del propietario y la clave parcial identifican la pieza."),
           Q("Sensor y Motor comparten atributos de Equipo. ¿Qué modelo corresponde?",["Especialización de Equipo","Entidad débil sin propietario","Una consulta de agregación"],0,"Los subtipos heredan la identidad y atributos comunes de Equipo."),
           Q("¿Qué expresa 0..N?",["Exactamente una instancia","Cero o muchas instancias","Al menos una instancia"],1,"El mínimo cero indica participación opcional.")])
      ]),
      ...group(4,"Entidades débiles, jerarquías y restricciones",8,"Laboratorio · Modelo ER con relaciones jerárquicas",[
        quiz("jerarquia","Lab 4 · Modela una jerarquía de equipos",
          "En el diagrama, EQUIPO tiene los subtipos SENSOR (rango) y MOTOR (potencia). Otro caso es una relación recursiva: un EQUIPO puede estar subordinado a otro equipo. Representa especialización y jerarquía sin confundirlas.",
          [Q("¿Qué clave debe tener SENSOR cuando es subtipo?",["Un id sin relación con Equipo","El mismo id de Equipo, como PK y FK","El rango como clave"],1,"Compartir la identidad representa el subtipo."),
           Q("¿Qué columna modela la relación recursiva?",["equipo_padre_id que referencia a Equipo","rango que referencia a Motor","nombre del modelo"],0,"Una clave foránea a la misma tabla expresa la jerarquía."),
           Q("Si la raíz no tiene padre, ¿qué valor admite equipo_padre_id?",["Siempre cero","NULL","La potencia del motor"],1,"NULL representa ausencia de padre para la raíz.")])
      ]),
      ...group(5,"Transformación a modelo relacional",9,"Teoría · Del modelo ER al modelo relacional",[
        quiz("relacional","Transforma el ER en tablas",
          "Cada entidad fuerte se traduce normalmente en una tabla. En 1:N, la clave foránea se incorpora al lado N. En N:M, crea una tabla intermedia con referencias a ambas entidades y una clave que impida duplicados. Una entidad débil incorpora la clave de su propietaria. Separar hechos reduce redundancias y anomalías de actualización.",
          [Q("¿Dónde va la FK en Área 1:N Equipo?",["En Equipo","En Área siempre","En ambas como texto libre"],0,"La FK del lado N identifica el área."),
           Q("¿Cómo representas estudiantes que cursan muchos cursos?",["Una lista en una celda","Una tabla Matricula con ambas claves","Una sola tabla Curso sin estudiantes"],1,"Una tabla intermedia modela la relación muchos a muchos."),
           Q("¿Qué diseño reduce la duplicación del nombre del área?",["Repetirlo en cada lectura","Separar Área y referenciar su clave","Eliminar las claves primarias"],1,"Una sola fila por área evita repetir sus atributos.")])
      ]),
      ...group(5,"Transformación a modelo relacional",10,"Laboratorio · Conversión del ER a tablas en SQLite",[
        L("puente","Lab 5 · Crea una relación muchos a muchos",
          "Una tabla puente almacena dos claves foráneas; PRIMARY KEY(equipo_id,tecnico_id) garantiza que el mismo técnico no se asigne dos veces al equipo. En SQLite activa PRAGMA foreign_keys=ON para comprobar referencias.",
          "CREATE TABLE tecnicos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE asignaciones(equipo_id INTEGER REFERENCES equipment(id), tecnico_id INTEGER REFERENCES tecnicos(id), PRIMARY KEY(equipo_id,tecnico_id));",
          "Crea tecnicos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL) y asignaciones con equipo_id y tecnico_id INTEGER, ambos referenciados y formando la clave primaria compuesta.",
          "CREATE TABLE tecnicos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE asignaciones(\n  -- Completa columnas, FKs y PK\n);",
          "CREATE TABLE tecnicos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE asignaciones(equipo_id INTEGER REFERENCES equipment(id), tecnico_id INTEGER REFERENCES tecnicos(id), PRIMARY KEY(equipo_id,tecnico_id));",
          "Usa REFERENCES y PRIMARY KEY(equipo_id,tecnico_id).",{verify:"SELECT name, type, pk FROM pragma_table_info('asignaciones') UNION ALL SELECT \"from\", \"table\", 0 FROM pragma_foreign_key_list('asignaciones') ORDER BY 1,2,3;",ordered:true})
      ])
    ]},
    {title:"Unidad 3 · Diseño físico y consultas relacionales",lessons:[
      ...group(6,"Claves e integridad referencial",11,"Teoría · Claves primarias, foráneas y candidatas",[
        quiz("keys","Claves candidatas, primarias y foráneas",
          "Una clave candidata identifica una fila sin atributos superfluos; la primaria es la candidata elegida. UNIQUE y NOT NULL pueden representar otras candidatas. La clave foránea exige que un valor no nulo referencie una fila válida en la tabla padre. SQLite necesita activar PRAGMA foreign_keys=ON por conexión.",
          [Q("Si número de inventario y serie son únicos y no nulos, ¿qué son?",["Claves candidatas","Claves foráneas necesariamente","Atributos multivaluados"],0,"Cada uno podría identificar el registro."),
           Q("¿A qué tabla debe referenciar readings.equipment_id?",["equipment.id","readings.temp","maintenance.status"],0,"El equipo relacionado debe existir."),
           Q("¿Qué evita la integridad referencial?",["Todas las consultas SELECT","Lecturas que apuntan a un equipo inexistente","El uso de claves primarias"],1,"La FK exige la existencia del equipo padre.")])
      ]),
      ...group(6,"Claves e integridad referencial",12,"Laboratorio · Relaciones y restricciones",[
        L("fk","Lab 6 · Impón integridad referencial",
          "CREATE TABLE permite declarar PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE y CHECK. Con ON DELETE RESTRICT impides eliminar un padre que tenga hijos, cuando las claves foráneas están activas.",
          "PRAGMA foreign_keys=ON;\nCREATE TABLE incidentes(id INTEGER PRIMARY KEY, equipo_id INTEGER NOT NULL REFERENCES equipment(id), nivel INTEGER CHECK(nivel BETWEEN 1 AND 5));",
          "Crea inspecciones con id INTEGER PRIMARY KEY, equipo_id INTEGER NOT NULL que referencia equipment(id), y resultado TEXT NOT NULL.",
          "PRAGMA foreign_keys=ON;\nCREATE TABLE inspecciones(\n  -- completa las tres columnas\n);",
          "PRAGMA foreign_keys=ON;\nCREATE TABLE inspecciones(id INTEGER PRIMARY KEY, equipo_id INTEGER NOT NULL REFERENCES equipment(id), resultado TEXT NOT NULL);",
          "Declara la columna equipo_id con REFERENCES equipment(id).",{verify:"SELECT name,type,\"notnull\",pk FROM pragma_table_info('inspecciones') UNION ALL SELECT \"from\",\"table\",0,0 FROM pragma_foreign_key_list('inspecciones') ORDER BY 1,2;",ordered:true})
      ]),
      ...group(7,"Álgebra relacional",13,"Teoría · Proyección, selección y operaciones de conjuntos",[
        quiz("algebra","Álgebra relacional: operaciones fundamentales",
          "La selección σ conserva filas por una condición; la proyección π elige atributos; unión ∪, intersección ∩ y diferencia − combinan relaciones compatibles. El producto cartesiano combina todas las parejas; una reunión (join) aplica una condición de correspondencia.",
          [Q("¿Qué operación equivale a elegir únicamente name y area?",["Selección","Proyección","Unión"],1,"La proyección elige atributos."),
           Q("¿Qué operación corresponde a WHERE cost > 500?",["Selección","Proyección","Producto cartesiano"],0,"La selección restringe las filas."),
           Q("¿Qué operación obtiene elementos de A que no están en B?",["Intersección","Unión","Diferencia"],2,"La diferencia excluye los elementos que aparecen en B.")])
      ]),
      ...group(7,"Álgebra relacional",14,"Laboratorio · Álgebra relacional con SQL",[
        use("sql-3-1"),
        L("algebra-lab","Lab 7 · Selección y proyección",
          "Combina la selección de filas (WHERE) con la proyección de columnas (SELECT DISTINCT). DISTINCT reproduce la eliminación de duplicados habitual del álgebra relacional.",
          "SELECT DISTINCT area FROM equipment WHERE cost > 500;",
          "Proyecta las áreas distintas que contienen al menos un equipo de costo menor a 500.",
          "SELECT DISTINCT ... FROM equipment WHERE ...;",
          "SELECT DISTINCT area FROM equipment WHERE cost < 500;",
          "El atributo es area; la condición es cost < 500.")
      ]),
      ...group(8,"Exámenes parciales",15,"Evaluación · Examen parcial 1 (teórico)",[
        quiz("parcial1","Simulacro parcial 1 · Fundamentos y modelado",
          "Repaso de las semanas 1 a 7: arquitectura, modelado ER, transformación relacional, restricciones y álgebra relacional. Simulacro independiente, no examen oficial.",
          [Q("¿Cuál es el nivel que describe el almacenamiento?",["Externo","Interno","Conceptual"],1,"El nivel interno describe la implementación física."),
           Q("¿Cómo se implementa una relación N:M?",["Tabla intermedia con dos referencias","Una clave al azar","Campo con nombres separados por comas"],0,"La entidad asociativa materializa la relación."),
           Q("¿Qué restricción evita apuntar a un padre inexistente?",["ORDER BY","FOREIGN KEY","DISTINCT"],1,"La clave foránea garantiza la referencia válida."),
           Q("¿Qué operación conserva columnas seleccionadas?",["Proyección","Selección","Diferencia"],0,"La proyección escoge atributos."),
           Q("¿Qué operación de conjuntos devuelve elementos comunes?",["UNION","EXCEPT","INTERSECT"],2,"INTERSECT corresponde a la intersección.")])
      ]),
      ...group(8,"Exámenes parciales",16,"Evaluación · Examen parcial 2 (práctico)",[
        L("parcial2","Simulacro parcial 2 · Diseño y consultas",
          "Aplica el modelado de una relación 1:N y comprueba el resultado SQL. La base de práctica se restaura para cada intento. Este ejercicio no es la evaluación oficial.",
          "CREATE TABLE notas_equipo(id INTEGER PRIMARY KEY, equipo_id INTEGER REFERENCES equipment(id), nota TEXT);",
          "Crea observaciones(id INTEGER PRIMARY KEY, equipo_id INTEGER NOT NULL REFERENCES equipment(id), detalle TEXT NOT NULL). Inserta la observación 1, equipo 2, detalle 'Revisado'.",
          "PRAGMA foreign_keys=ON;\n-- Crea observaciones e inserta el registro",
          "PRAGMA foreign_keys=ON;\nCREATE TABLE observaciones(id INTEGER PRIMARY KEY,equipo_id INTEGER NOT NULL REFERENCES equipment(id),detalle TEXT NOT NULL);\nINSERT INTO observaciones VALUES(1,2,'Revisado');",
          "Define la FK y después ejecuta INSERT INTO.",{verify:"SELECT id,equipo_id,detalle FROM observaciones;"}),
      ]),
      ...group(9,"Introducción a SQL: consultas básicas",17,"Teoría · SELECT, WHERE, ORDER BY y LIKE",[
        use("sql-0-1"),use("sql-0-2"),use("sql-0-3"),use("sql-0-4")
      ]),
      ...group(9,"Introducción a SQL: consultas básicas",18,"Laboratorio · Consultas sobre tablas creadas",[
        use("sql-0-5"),use("sql-1-2"),use("sql-quiz-1")
      ]),
      ...group(10,"Manipulación de datos",19,"Teoría · INSERT, UPDATE y DELETE",[
        use("sql-2-0"),use("sql-2-1"),use("sql-2-2")
      ]),
      ...group(10,"Manipulación de datos",20,"Laboratorio · Modificación de registros",[
        L("dml","Lab 10 · Actualiza el inventario de mantenimiento",
          "Una transacción agrupa cambios que deben completarse juntos. BEGIN inicia; COMMIT confirma y ROLLBACK revierte. Verifica las condiciones antes de actualizar o eliminar.",
          "BEGIN;\nUPDATE maintenance SET status='Done' WHERE id=2;\nCOMMIT;",
          "Inserta (5,3,'Pending') en maintenance, cambia el estado del id 2 a 'Done' y elimina solo el id 4. Conserva los demás registros.",
          "BEGIN;\n-- INSERT, UPDATE, DELETE\nCOMMIT;",
          "BEGIN;\nINSERT INTO maintenance VALUES(5,3,'Pending');\nUPDATE maintenance SET status='Done' WHERE id=2;\nDELETE FROM maintenance WHERE id=4;\nCOMMIT;",
          "Cada UPDATE o DELETE requiere su propio WHERE.",{verify:"SELECT * FROM maintenance ORDER BY id;",ordered:true}),
        use("sql-2-4"),use("sql-2-5"),use("sql-quiz-3")
      ]),
      ...group(11,"Funciones agregadas y agrupación",21,"Teoría · COUNT, AVG, SUM, MIN, MAX",[
        use("sql-1-4"),use("sql-1-6")
      ]),
      ...group(11,"Funciones agregadas y agrupación",22,"Laboratorio · GROUP BY y agregaciones",[
        use("sql-1-5"),
        L("agregacion","Lab 11 · Resumen de lecturas por equipo",
          "Agrupar por equipment_id permite obtener una fila por equipo. AVG y SUM ignoran NULL, y ROUND redondea la salida. ORDER BY ordena los grupos al final de la consulta.",
          "SELECT equipment_id, COUNT(*), ROUND(AVG(temp),2) FROM readings GROUP BY equipment_id;",
          "Obtén equipment_id, temperatura media y máxima por equipo, en ese orden. Ordena por equipment_id ascendente.",
          "SELECT equipment_id, ... FROM readings\nGROUP BY ...\nORDER BY ...;",
          "SELECT equipment_id, AVG(temp), MAX(temp) FROM readings GROUP BY equipment_id ORDER BY equipment_id;",
          "Agrupa por equipment_id; calcula AVG(temp) y MAX(temp).",{ordered:true})
      ]),
      ...group(12,"Subconsultas, alias y JOIN",23,"Teoría · Subconsultas y reuniones",[
        use("sql-3-0"),use("sql-1-3"),use("sql-1-0"),use("sql-1-1")
      ]),
      ...group(12,"Subconsultas, alias y JOIN",24,"Laboratorio · Combinación de tablas",[
        L("joins","Lab 12 · Combina inventario y lecturas",
          "LEFT JOIN conserva equipos sin medición. Para contar lecturas, usa COUNT(r.id) y no COUNT(*), porque la fila sin coincidencia contiene NULL en r.id.",
          "SELECT e.name, COUNT(r.id) FROM equipment e LEFT JOIN readings r ON r.equipment_id=e.id GROUP BY e.id,e.name;",
          "Muestra name y cantidad de lecturas de cada equipo, incluidos los que tienen cero lecturas. Ordena por id de equipo.",
          "SELECT e.name, ...\nFROM equipment e LEFT JOIN readings r ON ...\nGROUP BY ...\nORDER BY ...;",
          "SELECT e.name, COUNT(r.id) FROM equipment e LEFT JOIN readings r ON r.equipment_id=e.id GROUP BY e.id,e.name ORDER BY e.id;",
          "Usa LEFT JOIN y COUNT(r.id).",{ordered:true}),use("sql-quiz-2")
      ]),
      ...group(13,"Vistas y consultas anidadas",25,"Teoría · Vistas y consultas avanzadas",[
        L("vistas","CREATE VIEW · Consulta reutilizable",
          "Una vista guarda una definición de consulta y presenta sus resultados como una tabla virtual. No copia datos por defecto: al consultar la vista, se consultan las tablas subyacentes. Una subconsulta anidada permite utilizar un resultado dentro de otra consulta.",
          "CREATE VIEW equipos_energia AS SELECT id,name,cost FROM equipment WHERE area='Energy';\nSELECT * FROM equipos_energia;",
          "Crea la vista equipos_agua con id, name y cost de los equipos del área Water, en ese orden.",
          "CREATE VIEW equipos_agua AS\nSELECT ... FROM equipment WHERE ...;",
          "CREATE VIEW equipos_agua AS SELECT id,name,cost FROM equipment WHERE area='Water';",
          "CREATE VIEW nombre AS SELECT ...",{verify:"SELECT * FROM equipos_agua ORDER BY id;",ordered:true})
      ]),
      ...group(13,"Vistas y consultas anidadas",26,"Laboratorio · Creación de vistas y consultas avanzadas",[
        L("vista-avanzada","Lab 13 · Vista de lecturas por equipo",
          "Una vista con agregación y LEFT JOIN facilita reutilizar un informe. La consulta exterior puede filtrar el promedio o comparar con otro agregado.",
          "CREATE VIEW informe AS SELECT e.id,e.name,AVG(r.temp) AS promedio FROM equipment e LEFT JOIN readings r ON r.equipment_id=e.id GROUP BY e.id,e.name;\nSELECT * FROM informe WHERE promedio > 50;",
          "Crea la vista resumen_equipo con id, name y total (cantidad de lecturas) para todos los equipos, incluidos los que no tienen lecturas.",
          "CREATE VIEW resumen_equipo AS\nSELECT e.id,e.name,... AS total\nFROM equipment e LEFT JOIN readings r ON ...\nGROUP BY ...;",
          "CREATE VIEW resumen_equipo AS SELECT e.id,e.name,COUNT(r.id) AS total FROM equipment e LEFT JOIN readings r ON r.equipment_id=e.id GROUP BY e.id,e.name;",
          "Cuenta la columna r.id y agrupa por identidad.",{verify:"SELECT id,name,total FROM resumen_equipo ORDER BY id;",ordered:true}),use("sql-quiz-4")
      ])
    ]},
    {title:"Unidad 4 · Aplicación práctica de bases de datos",lessons:[
      ...group(14,"Proyecto aplicado: planificación y diseño",27,"Teoría · Planificación y diseño de un caso real",[
        quiz("proyecto-plan","Proyecto · Diseña un sistema de préstamos de equipos",
          "Proyecto de práctica: un laboratorio presta instrumentos a estudiantes. Identifica requisitos, define entidades, cardinalidades y restricciones; transforma el ER en tablas; crea datos ficticios y consultas de seguimiento. Entregables: diagrama ER, esquema SQL, datos de prueba, consultas y explicación de las decisiones.",
          [Q("¿Qué entidades mínimas modelan el caso?",["Estudiante, Instrumento y Préstamo","Solo Estudiante","Solo Instrumento"],0,"Préstamo registra el evento y vincula las otras dos entidades."),
           Q("¿Qué columna evita préstamos sin estudiante válido?",["Una FK a Estudiante","Una descripción libre","Un contador sin relación"],0,"La FK mantiene integridad."),
           Q("¿Qué información se necesita para hallar préstamos abiertos?",["Fecha de devolución o estado","Color del instrumento","Orden de columnas"],0,"Una fecha nula o estado explícito identifica préstamos no cerrados.")])
      ]),
      ...group(14,"Proyecto aplicado: planificación y diseño",28,"Laboratorio · Desarrollo del proyecto",[
        L("proyecto-schema","Lab 14 · Implementa el esquema del proyecto",
          "El proyecto de préstamos requiere una tabla de estudiantes, una de instrumentos y una de préstamos. Un estudiante y un instrumento pueden aparecer en muchos préstamos a lo largo del tiempo. Usa fechas ISO como TEXT y claves foráneas.",
          "CREATE TABLE estudiantes(id INTEGER PRIMARY KEY,nombre TEXT NOT NULL);\nCREATE TABLE instrumentos(id INTEGER PRIMARY KEY,nombre TEXT NOT NULL);",
          "Crea estudiantes e instrumentos con id INTEGER PRIMARY KEY y nombre TEXT NOT NULL. Crea prestamos con id INTEGER PRIMARY KEY, estudiante_id e instrumento_id INTEGER NOT NULL con sus FKs, fecha TEXT NOT NULL y devolucion TEXT.",
          "PRAGMA foreign_keys=ON;\n-- Crea las tres tablas",
          "PRAGMA foreign_keys=ON;\nCREATE TABLE estudiantes(id INTEGER PRIMARY KEY,nombre TEXT NOT NULL);\nCREATE TABLE instrumentos(id INTEGER PRIMARY KEY,nombre TEXT NOT NULL);\nCREATE TABLE prestamos(id INTEGER PRIMARY KEY,estudiante_id INTEGER NOT NULL REFERENCES estudiantes(id),instrumento_id INTEGER NOT NULL REFERENCES instrumentos(id),fecha TEXT NOT NULL,devolucion TEXT);",
          "Define las tablas padre antes de prestamos.",{verify:"SELECT name,type,pk FROM pragma_table_info('prestamos') UNION ALL SELECT \"from\",\"table\",0 FROM pragma_foreign_key_list('prestamos') ORDER BY 1,2;",ordered:true})
      ]),
      ...group(15,"Revisión, exposición y trabajo final",29,"Teoría · Revisión y retroalimentación",[
        quiz("proyecto-revision","Lista de revisión para la exposición",
          "Comprueba que las claves correspondan al ER, que las operaciones preserven la integridad y que los casos de prueba incluyan datos existentes y ausentes. Prepara una exposición breve: problema, diagrama, esquema, consultas, resultados y limitaciones. No uses datos personales reales.",
          [Q("¿Cómo pruebas la integridad referencial?",["Intentando insertar una referencia inexistente con FK activadas","Solo mirando el color del diagrama","Ignorando las restricciones"],0,"Un error de FK confirma que el motor aplica la relación."),
           Q("¿Qué debería demostrar una consulta de seguimiento?",["Un resultado útil para el problema planteado","Solo un SELECT sin objetivo","Datos privados de usuarios reales"],0,"Las consultas deben responder preguntas del caso."),
           Q("¿Qué conviene incluir en la sustentación?",["Requisitos, ER, implementación y pruebas","Solo el nombre del proyecto","Solo el número de filas"],0,"Estos elementos explican cómo se diseñó y validó la solución.")])
      ]),
      ...group(15,"Revisión, exposición y trabajo final",30,"Evaluación · Trabajo final",[
        L("proyecto-final","Trabajo final de práctica · Reporte de mantenimiento",
          "Integra el caso industrial ya disponible: equipment contiene equipos, maintenance registra mantenimientos y readings registra mediciones. El informe debe incluir equipos sin mantenimiento y permitir detectar los que requieren atención. Acompaña tu código con un diagrama y explicación si lo presentas como proyecto.",
          "SELECT e.name,m.status FROM equipment e LEFT JOIN maintenance m ON m.equipment_id=e.id;",
          "Crea la vista reporte_mantenimiento con id, name y pendientes (cantidad de mantenimientos Pending por equipo). Conserva todos los equipos, incluso sin registros. Consulta la vista ordenada por id.",
          "CREATE VIEW reporte_mantenimiento AS\nSELECT e.id,e.name,... AS pendientes\nFROM equipment e LEFT JOIN maintenance m ON ...\nGROUP BY ...;\nSELECT * FROM reporte_mantenimiento ORDER BY id;",
          "CREATE VIEW reporte_mantenimiento AS SELECT e.id,e.name,COUNT(CASE WHEN m.status='Pending' THEN 1 END) AS pendientes FROM equipment e LEFT JOIN maintenance m ON m.equipment_id=e.id GROUP BY e.id,e.name;\nSELECT * FROM reporte_mantenimiento ORDER BY id;",
          "COUNT(CASE WHEN ... THEN 1 END) cuenta únicamente los pendientes.",{verify:"SELECT * FROM reporte_mantenimiento ORDER BY id;",ordered:true})
      ])
    ]},
    {title:"Evaluaciones finales y recuperación",lessons:[
      ...group(16,"Exámenes finales",31,"Evaluación · Examen final teórico",[
        use("sql-quiz-final")
      ]),
      ...group(16,"Exámenes finales",32,"Evaluación · Examen final práctico",[
        L("final-practico","Simulacro final práctico · Informe de temperaturas",
          "Integra JOIN, GROUP BY, HAVING y ordenamiento. Crea un informe que responda una pregunta de ingeniería y comprueba las filas devueltas.",
          "SELECT e.name, AVG(r.temp) AS promedio FROM equipment e JOIN readings r ON e.id=r.equipment_id GROUP BY e.id,e.name;",
          "Muestra name, número de lecturas y promedio de temperatura de los equipos con al menos dos lecturas y promedio mayor a 50. Ordena por promedio descendente.",
          "SELECT e.name, COUNT(*), AVG(r.temp)\nFROM equipment e JOIN readings r ON ...\nGROUP BY ...\nHAVING ...\nORDER BY ...;",
          "SELECT e.name, COUNT(*), AVG(r.temp) FROM equipment e JOIN readings r ON e.id=r.equipment_id GROUP BY e.id,e.name HAVING COUNT(*)>=2 AND AVG(r.temp)>50 ORDER BY AVG(r.temp) DESC;",
          "Usa HAVING con las dos condiciones agregadas.",{ordered:true})
      ]),
      ...group(17,"Evaluaciones de recuperación",33,"Evaluación · Examen rezagado",[
        L("rezagado","Repaso para examen rezagado",
          "Práctica independiente de recuperación con una subconsulta. El examen rezagado real se rige por las reglas de la universidad.",
          "SELECT name FROM equipment WHERE cost > (SELECT AVG(cost) FROM equipment);",
          "Devuelve name y cost de los equipos con costo superior al promedio de todos los costos conocidos, ordenados por cost descendente.",
          "SELECT name,cost FROM equipment\nWHERE cost > (SELECT ... FROM equipment)\nORDER BY ...;",
          "SELECT name,cost FROM equipment WHERE cost > (SELECT AVG(cost) FROM equipment) ORDER BY cost DESC;",
          "AVG ignora los valores NULL.",{ordered:true})
      ]),
      ...group(17,"Evaluaciones de recuperación",34,"Evaluación · Examen sustitutorio",[
        L("sustitutorio","Repaso para examen sustitutorio",
          "Práctica integradora de relaciones, NULL y agrupación. No corresponde a una pregunta oficial de la universidad.",
          "SELECT e.name,m.status FROM equipment e LEFT JOIN maintenance m ON m.equipment_id=e.id;",
          "Muestra los nombres de los equipos sin registros de mantenimiento, ordenados alfabéticamente.",
          "SELECT e.name\nFROM equipment e LEFT JOIN maintenance m ON ...\nWHERE ...\nORDER BY ...;",
          "SELECT e.name FROM equipment e LEFT JOIN maintenance m ON m.equipment_id=e.id WHERE m.id IS NULL ORDER BY e.name;",
          "LEFT JOIN y m.id IS NULL detectan registros sin correspondencia.",{ordered:true})
      ])
    ]}
  ];
  // Ningún ejercicio ni evaluación anterior se elimina; se conservan IDs y borradores.
  const used=new Set(units.flatMap(u=>u.lessons.map(l=>l.id)));
  const missing=[...existing.keys()].filter(id=>!used.has(id));
  if(missing.length) throw new Error("Lecciones no reubicadas: "+missing.join(", "));
  return {...course,short:"Bases de Datos I",intro:"C8912 · UPCH (2025-2) · 4 unidades, 17 semanas y 34 sesiones. Teoría, laboratorios, proyecto y simulacros independientes.",source:"Cronograma del sílabo C8912 (UPCH, 2025-2), con ejercicios propios y datos ficticios. Material complementario, no oficial.",sourceUrl:null,units};
}
