
  // Motor de currículo interactivo de 14 etapas
  // Cada etapa contiene: introducción + ejemplo aplicado, >= 10 niveles progresivos con textos interactivos + botón "No entendí", y 7-12 ejercicios mixtos (tablas dinámicas + opciones) con umbral del 70%.

  const STAGE_DEFS = [
    {
      id: 1,
      tier: `Novato`,
      title: `Fundamentos de Bases de Datos Relacionales y SQL`,
      desc: `Comprende qué es una base de datos relacional, cómo se organizan tablas, filas, columnas, claves primarias/foráneas y las familias de comandos SQL.`,
      introText: `Una base de datos relacional organiza la información en tablas conectadas entre sí. Cada tabla representa una entidad (por ejemplo, clientes o pedidos): las columnas definen atributos y las filas representan registros individuales. SQL (Structured Query Language) es el lenguaje declarativo estándar para definir estructuras (DDL), manipular datos (DML), consultar información (DQL), controlar permisos (DCL) y gestionar transacciones (TCL).`,
      introSql: `-- Ejemplo aplicado: relación entre Clientes (PK) y Pedidos (FK)\nSELECT c.nombre, p.id_pedido, p.total\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id_cliente;`,
      introTable: {
        cols: [`id_cliente (PK)`, `nombre`, `ciudad`],
        rows: [[`1`, `Ana García`, `Madrid`], [`2`, `Bruno Díaz`, `Bogotá`]]
      },
      introExplain: `La columna id_cliente identifica de forma única cada fila (Clave Primaria o PK). En la tabla pedidos, cliente_id actúa como Clave Foránea (FK) apuntando a clientes(id_cliente) para enlazar ambos conjuntos sin duplicar datos.`,
      levelSpecs: [
        { t: `¿Qué es una base de datos relacional?`, txt: `En una base de datos relacional los datos se almacenan en __ y se conectan mediante relaciones.`, opts: [`tablas (filas y columnas)`, `archivos de texto sueltos`, `hojas sin esquema`], ans: 0, guide: `Correcto: cada entidad se modela como una tabla con filas (registros) y columnas (atributos).`, simp: `Imagina un archivador con carpetas: cada carpeta es una tabla, cada ficha dentro es una fila y cada dato escrito (nombre, email) es una columna.` },
        { t: `SQL como lenguaje declarativo`, txt: `SQL es un lenguaje __ porque describes qué datos deseas obtener, no cómo recorrer el disco.`, opts: [`declarativo`, `ensamblador`, `de estilos`], ans: 0, guide: `Exacto: el motor (PostgreSQL, MySQL, SQL Server) decide el plan físico para entregar lo que declaraste.`, simp: `Es como pedir un plato en un restaurante: dices qué quieres comer (SELECT), no en qué orden encender las hornallas.` },
        { t: `Filas (registros) vs. Columnas (atributos)`, txt: `Cada cliente individual guardado en la tabla clientes corresponde a una __.`, opts: [`fila o registro`, `columna o atributo`, `clave foránea`], ans: 0, guide: `Bien: una fila agrupa todos los campos de una misma instancia (ej. cliente #1, Ana, Madrid).`, simp: `En una planilla: horizontal = fila (una persona), vertical = columna (el dato "Edad" de todos).` },
        { t: `Tipos de datos básicos`, txt: `Para almacenar precios con centavos de forma exacta conviene un tipo __ y no texto.`, opts: [`numérico decimal (DECIMAL/NUMERIC)`, `VARCHAR libre`, `BOOLEAN`], ans: 0, guide: `Así evitas errores de redondeo y permites sumas y promedios matemáticos reales.`, simp: `Si guardaras "19.50" como palabra, la base de datos no sabría sumarlo como dinero.` },
        { t: `Clave Primaria (PRIMARY KEY)`, txt: `Una clave primaria garantiza que cada fila sea __ y nunca tenga valor NULL.`, opts: [`única e irrepetible`, `duplicada por categoría`, `opcional`], ans: 0, guide: `Perfecto: id_cliente = 1 solo puede existir una vez en la tabla clientes.`, simp: `Es como el número de documento o matrícula: identifica sin ambigüedad a un único registro.` },
        { t: `Clave Foránea (FOREIGN KEY)`, txt: `Para vincular un pedido con su cliente usamos una __ en la tabla pedidos.`, opts: [`clave foránea (FK)`, `tabla temporal`, `constante booleana`], ans: 0, guide: `La FK exige que cliente_id exista previamente en clientes(id_cliente), manteniendo integridad referencial.`, simp: `Es un puente seguro: no puedes anotar un pedido a nombre de un cliente fantasma.` },
        { t: `Sublenguaje DDL (Estructura)`, txt: `Los comandos CREATE, ALTER, DROP y TRUNCATE pertenecen al grupo __.`, opts: [`DDL (Definición de Datos)`, `DML (Manipulación)`, `DCL (Permisos)`], ans: 0, guide: `DDL define y modifica el esqueleto (tablas, columnas, índices), no las filas individuales.`, simp: `DDL construye las paredes de la casa (tablas); luego DML mete los muebles (datos).` },
        { t: `Sublenguaje DML y DQL (Datos)`, txt: `Para leer, insertar, actualizar o borrar registros usamos __.`, opts: [`SELECT, INSERT, UPDATE, DELETE`, `GRANT y REVOKE`, `BEGIN y ROLLBACK`], ans: 0, guide: `Algunos autores separan SELECT como DQL (Data Query Language) y dejan INSERT/UPDATE/DELETE en DML.`, simp: `Son las 4 operaciones diarias sobre la información guardada (CRUD).` },
        { t: `Sublenguajes DCL y TCL`, txt: `GRANT/REVOKE controlan permisos (DCL), mientras COMMIT/ROLLBACK gestionan __.`, opts: [`transacciones (TCL)`, `vistas indexadas`, `tipos de texto`], ans: 0, guide: `TCL asegura que una serie de cambios se confirmen juntos o se reviertan ante un fallo.`, simp: `DCL es la llave de entrada; TCL es el botón "Confirmar o deshacer compra".` },
        { t: `Motores RDBMS populares`, txt: `PostgreSQL, MySQL y SQL Server comparten el estándar SQL aunque tienen __ propios.`, opts: [`dialectos y funciones específicas`, `prohibición de usar JOIN`, `ausencia de claves primarias`], ans: 0, guide: `El núcleo ANSI SQL es portátil; solo cambian funciones de fechas, tipos o extensiones concretas.`, simp: `Es como el español en distintos países: la gramática base es igual, pero cambian algunas palabras.` }
      ],
      exercises: [
        { type: `choice`, q: `¿Qué propiedad define estrictamente a una Clave Primaria (PK)?`, opts: [`Permite valores repetidos si son texto`, `Identifica de forma única cada fila y no admite NULL`, `Solo sirve para ordenar alfabéticamente`], ans: 1, explain: `La PK garantiza unicidad y obligatoriedad (NOT NULL) en cada registro.` },
        { type: `choice`, q: `¿Qué sublenguaje agrupa los comandos CREATE, ALTER y DROP?`, opts: [`DML`, `DCL`, `DDL`], ans: 2, explain: `DDL (Data Definition Language) crea y modifica la estructura de tablas y objetos.` },
        { type: `table`, q: `Completa la tabla clasificatoria asignando cada comando SQL a su sublenguaje correcto:`, cols: [`Comando`, `Propósito`, `Sublenguaje (DDL / DML / DCL / TCL)`], rows: [
          [`SELECT`, `Consultar registros`, { kind: `select`, opts: [`DDL`, `DML`, `DCL`, `TCL`], ans: `DML` }],
          [`ALTER TABLE`, `Modificar columnas`, { kind: `select`, opts: [`DDL`, `DML`, `DCL`, `TCL`], ans: `DDL` }],
          [`GRANT`, `Otorgar privilegios`, { kind: `select`, opts: [`DDL`, `DML`, `DCL`, `TCL`], ans: `DCL` }],
          [`ROLLBACK`, `Deshacer transacción`, { kind: `select`, opts: [`DDL`, `DML`, `DCL`, `TCL`], ans: `TCL` }]
        ], explain: `SELECT/INSERT/UPDATE/DELETE son DML (o DQL para SELECT), ALTER es DDL, GRANT es DCL y ROLLBACK es TCL.` },
        { type: `choice`, q: `¿Qué significa que SQL sea un lenguaje declarativo?`, opts: [`Debes programar bucles for paso a paso`, `Especificas el resultado deseado y el motor optimiza cómo obtenerlo`, `Solo funciona en memoria RAM`], ans: 1, explain: `En SQL declaras qué datos quieres; el optimizador elige el plan de ejecución.` },
        { type: `table`, q: `Identifica los roles relacionales en este esquema de tienda (escribe o selecciona PK o FK):`, cols: [`Tabla`, `Columna`, `Rol en el modelo`], rows: [
          [`productos`, `id_producto`, { kind: `select`, opts: [`PK`, `FK`, `Ninguna`], ans: `PK` }],
          [`pedidos`, `id_pedido`, { kind: `select`, opts: [`PK`, `FK`, `Ninguna`], ans: `PK` }],
          [`pedidos`, `producto_id`, { kind: `select`, opts: [`PK`, `FK`, `Ninguna`], ans: `FK` }]
        ], explain: `id_producto e id_pedido identifican sus propias tablas (PK); producto_id enlaza pedidos con productos (FK).` },
        { type: `choice`, q: `¿Qué error ocurre si intentas insertar un pedido con cliente_id = 99 cuando no existe el cliente 99?`, opts: [`Se crea automáticamente el cliente 99`, `Violación de integridad referencial por clave foránea`, `Se guarda como texto vacío`], ans: 1, explain: `La restricción FOREIGN KEY impide referencias huérfanas.` },
        { type: `choice`, q: `¿Qué comando vacía todos los datos de una tabla manteniendo su estructura (DDL)?`, opts: [`TRUNCATE TABLE`, `SELECT *`, `GRANT ALL`], ans: 0, explain: `TRUNCATE elimina todas las filas rápidamente conservando la definición de la tabla.` },
        { type: `table`, q: `Relaciona cada concepto relacional con su equivalente visual en una tabla:`, cols: [`Concepto`, `Equivalente`], rows: [
          [`Registro / Tupla`, { kind: `select`, opts: [`Fila`, `Columna`, `Base de datos`], ans: `Fila` }],
          [`Atributo / Campo`, { kind: `select`, opts: [`Fila`, `Columna`, `Índice`], ans: `Columna` }]
        ], explain: `Cada fila es una tupla/registro y cada columna representa un atributo.` }
      ]
    },
    {
      id: 2,
      tier: `Novato`,
      title: `Consultas Básicas de Lectura (SELECT, DISTINCT, ORDER BY)`,
      desc: `Domina la extracción de columnas, uso de alias (AS), eliminación de duplicados (DISTINCT), ordenación (ORDER BY) y límites (LIMIT / OFFSET).`,
      introText: `Toda lectura comienza con SELECT (qué columnas ver) y FROM (de qué tabla). En producción evita abusar de SELECT * cuando solo necesitas columnas concretas. Puedes renombrar columnas en la salida con AS, eliminar duplicados con DISTINCT, ordenar resultados con ORDER BY (ASC o DESC) y acotar filas con LIMIT. Recuerda el orden lógico: FROM se evalúa antes que SELECT, y ORDER BY al final.`,
      introSql: `SELECT DISTINCT pais, nombre AS cliente\nFROM clientes\nORDER BY pais ASC, nombre ASC\nLIMIT 5;`,
      introTable: {
        cols: [`pais`, `cliente`],
        rows: [[`Argentina`, `Lucía Paz`], [`Colombia`, `Mateo Ruiz`], [`España`, `Ana García`]]
      },
      introExplain: `DISTINCT evita combinaciones repetidas de pais y nombre; AS cambia la cabecera a "cliente"; ORDER BY ordena primero por país y luego por nombre; LIMIT 5 devuelve solo los 5 primeros.`,
      levelSpecs: [
        { t: `Seleccionar columnas específicas`, txt: `Para traer solo nombre y precio de productos escribe: SELECT __ FROM productos;`, opts: [`nombre, precio`, `* EXCEPT nombre`, `ALL nombre`], ans: 0, guide: `Listar columnas reduce tráfico de red y hace la consulta más clara y mantenible.`, simp: `En vez de pedir toda la ficha del producto (*), pide solo los dos datos que vas a mostrar.` },
        { t: `Cuándo evitar SELECT *`, txt: `En aplicaciones reales, SELECT * puede ser riesgoso porque lee __ innecesarias.`, opts: [`columnas pesadas que no usas`, `claves primarias`, `tablas de otro servidor`], ans: 0, guide: `Además, si añaden columnas nuevas a la tabla, tu código podría romperse si esperaba un orden fijo.`, simp: `Si solo necesitas el nombre del usuario, no cargues también su foto o biografía larga.` },
        { t: `Alias de columna con AS`, txt: `Para mostrar la columna precio con el título tarifa_final usamos: SELECT precio __ tarifa_final.`, opts: [`AS`, `LIKE`, `INTO`], ans: 0, guide: `AS mejora la legibilidad del reporte y permite reutilizar ese alias en ORDER BY.`, simp: `AS es simplemente ponerle una etiqueta más amigable al encabezado de la columna.` },
        { t: `Eliminar duplicados con DISTINCT`, txt: `Si quieres saber en qué países distintos tienes clientes: SELECT __ pais FROM clientes;`, opts: [`DISTINCT`, `UNIQUE`, `SINGLE`], ans: 0, guide: `DISTINCT colapsa valores repetidos para devolver cada país una sola vez.`, simp: `Si hay 50 clientes en España y 30 en México, DISTINCT te devuelve solo 2 filas: España y México.` },
        { t: `Orden ascendente y descendente`, txt: `Para ver los productos del más caro al más barato usas: ORDER BY precio __;`, opts: [`DESC`, `ASC`, `TOP`], ans: 0, guide: `ASC es el valor por defecto (menor a mayor); DESC invierte el orden (mayor a menor).`, simp: `DESC = descendente (baja desde el número más grande al más chico).` },
        { t: `Ordenación por múltiples columnas`, txt: `En ORDER BY pais ASC, precio DESC, el desempate entre filas del mismo país se hace por __.`, opts: [`precio descendente`, `id aleatorio`, `nombre de tabla`], ans: 0, guide: `SQL ordena por la primera columna y solo usa la segunda cuando hay valores iguales en la primera.`, simp: `Primero agrupa alfabéticamente por país; dentro de cada país, pone arriba lo más caro.` },
        { t: `Limitar resultados (LIMIT)`, txt: `Para obtener el top 3 de pedidos más recientes tras ordenarlos, añadimos __.`, opts: [`LIMIT 3`, `WHERE 3`, `COUNT 3`], ans: 0, guide: `LIMIT se aplica después de ordenar, garantizando que recibes los 3 primeros del ranking.`, simp: `Si no ordenas antes con ORDER BY, LIMIT te da 3 filas cualesquiera.` },
        { t: `Paginación con OFFSET`, txt: `Para mostrar la página 2 de 10 resultados por página usamos LIMIT 10 __ 10;`, opts: [`OFFSET`, `SKIP`, `NEXT`], ans: 0, guide: `OFFSET 10 salta las primeras 10 filas y devuelve las siguientes 10 (de la 11 a la 20).`, simp: `LIMIT dice cuántos mostrar; OFFSET dice cuántos saltar desde el inicio.` },
        { t: `Comportamiento de NULL en ORDER BY`, txt: `En PostgreSQL/Oracle los NULL suelen ir al final en DESC o inicio según el motor; podemos controlarlo con __.`, opts: [`NULLS LAST / NULLS FIRST`, `IS NOT ZERO`, `EMPTY FIRST`], ans: 0, guide: `Explícitamente indicar NULLS LAST evita sorpresas al rankear métricas con datos faltantes.`, simp: `Si alguien no tiene puntaje (NULL), tú decides si va arriba o al fondo de la lista.` },
        { t: `Orden lógico de evaluación`, txt: `Un alias creado en SELECT puede usarse en __, pero todavía no existe en WHERE.`, opts: [`ORDER BY`, `FROM`, `JOIN`], ans: 0, guide: `El orden lógico es FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT.`, simp: `El alias nace en el paso SELECT; como ORDER BY viene después, ahí ya lo conoce.` }
      ],
      exercises: [
        { type: `choice`, q: `¿Cuál consulta devuelve los 5 productos más caros sin errores?`, opts: [`SELECT nombre, precio FROM productos LIMIT 5 ORDER BY precio DESC;`, `SELECT nombre, precio FROM productos ORDER BY precio DESC LIMIT 5;`, `ORDER BY precio DESC SELECT nombre, precio FROM productos;`], ans: 1, explain: `ORDER BY siempre precede a LIMIT en la sintaxis estándar de SQL.` },
        { type: `table`, q: `Dada la tabla categorias_raw = [Tecnología, Hogar, Tecnología, Deportes, Hogar], rellena el resultado de SELECT DISTINCT categoria FROM categorias_raw ORDER BY categoria ASC:`, cols: [`Fila`, `categoria`], rows: [
          [`1`, { kind: `select`, opts: [`Deportes`, `Hogar`, `Tecnología`], ans: `Deportes` }],
          [`2`, { kind: `select`, opts: [`Deportes`, `Hogar`, `Tecnología`], ans: `Hogar` }],
          [`3`, { kind: `select`, opts: [`Deportes`, `Hogar`, `Tecnología`], ans: `Tecnología` }]
        ], explain: `DISTINCT elimina repetidos (quedan 3) y ORDER BY ASC los ordena alfabéticamente: Deportes, Hogar, Tecnología.` },
        { type: `choice`, q: `¿Por qué falla: SELECT precio * 1.21 AS con_iva FROM items WHERE con_iva > 100?`, opts: [`Porque falta GROUP BY`, `Porque WHERE se evalúa lógicamente antes que SELECT y el alias aún no existe`, `Porque los alias solo funcionan con texto`], ans: 1, explain: `FROM → WHERE → SELECT. En WHERE debes repetir la expresión precio * 1.21.` },
        { type: `table`, q: `Ordena manualmente esta tabla según: ORDER BY dept ASC, sueldo DESC (elige los IDs en orden):`, cols: [`Datos base (id, dept, sueldo)`, `Posición`, `id esperado`], rows: [
          [`(1, Ventas, 2000) / (2, IT, 3000) / (3, IT, 4500)`, `Posición 1 → id:`, { kind: `select`, opts: [`1`, `2`, `3`], ans: `3` }],
          [`(IT antes que Ventas; mayor sueldo primero)`, `Posición 2 → id:`, { kind: `select`, opts: [`1`, `2`, `3`], ans: `2` }],
          [`(Ventas queda último)`, `Posición 3 → id:`, { kind: `select`, opts: [`1`, `2`, `3`], ans: `1` }]
        ], explain: `IT precede alfabéticamente a Ventas; dentro de IT, 4500 (id 3) va antes que 3000 (id 2).` },
        { type: `choice`, q: `Para implementar la página 3 mostrando 15 registros por página, ¿qué combinación usas?`, opts: [`LIMIT 15 OFFSET 30`, `LIMIT 30 OFFSET 15`, `LIMIT 15 OFFSET 45`], ans: 0, explain: `Página 1: OFFSET 0; Página 2: OFFSET 15; Página 3: OFFSET 30.` },
        { type: `choice`, q: `¿Qué devuelve SELECT DISTINCT pais, ciudad FROM clientes?`, opts: [`Solo los países únicos`, `Todas las combinaciones únicas de (pais, ciudad)`, `Cuenta cuántos clientes hay`], ans: 1, explain: `DISTINCT aplica sobre la tupla completa de columnas listadas en el SELECT.` },
        { type: `table`, q: `Completa las cláusulas para renombrar la columna "email_corp" como "correo" y traer 10 filas:`, cols: [`Fragmento`, `Palabra clave`], rows: [
          [`SELECT email_corp __ correo`, { kind: `select`, opts: [`AS`, `BY`, `IN`], ans: `AS` }],
          [`__ 10;`, { kind: `select`, opts: [`LIMIT`, `OFFSET`, `ORDER`], ans: `LIMIT` }]
        ], explain: `AS define el alias de columna y LIMIT acota la cantidad de filas devueltas.` },
        { type: `choice`, q: `¿En qué orden lógico se ejecutan estas cláusulas?`, opts: [`SELECT → FROM → ORDER BY → LIMIT`, `FROM → SELECT → DISTINCT → ORDER BY → LIMIT`, `LIMIT → ORDER BY → FROM → SELECT`], ans: 1, explain: `Primero se toma la tabla (FROM), se proyecta (SELECT), se deduplica (DISTINCT), se ordena (ORDER BY) y se corta (LIMIT).` },
        { type: `choice`, q: `Si omites ASC o DESC en ORDER BY fecha, ¿cómo ordena SQL?`, opts: [`Descendente (DESC)`, `Ascendente (ASC)`, `Lanza un error de sintaxis`], ans: 1, explain: `El orden ascendente (ASC) es el predeterminado en el estándar SQL.` }
      ]
    },
    {
      id: 3,
      tier: `Básico`,
      title: `Filtrado de Datos y Operadores (WHERE)`,
      desc: `Filtra filas con precisión usando operadores de comparación, lógica booleana (AND, OR, NOT), rangos (BETWEEN), conjuntos (IN), patrones (LIKE) e IS NULL.`,
      introText: `La cláusula WHERE evalúa cada fila antes de proyectarla y conserva solo aquellas cuya condición resulta verdadera (TRUE). En SQL existe la lógica trivaluada (TRUE, FALSE, UNKNOWN): cualquier comparación con = NULL da UNKNOWN, por lo que siempre debes usar IS NULL o IS NOT NULL. Además, AND tiene precedencia sobre OR: usa paréntesis al mezclarlos.`,
      introSql: `SELECT id_venta, categoria, monto\nFROM ventas\nWHERE (categoria = 'Electronica' OR categoria = 'Hogar')\n  AND monto BETWEEN 100 AND 500\n  AND fecha_baja IS NULL;`,
      introTable: {
        cols: [`id_venta`, `categoria`, `monto`],
        rows: [[`104`, `Electronica`, `240`], [`108`, `Hogar`, `150`]]
      },
      introExplain: `Los paréntesis aseguran que el OR de categorías se evalúe junto antes de exigir monto entre 100 y 500 (inclusivo) y que fecha_baja sea nula.`,
      levelSpecs: [
        { t: `Operadores de comparación`, txt: `Para buscar pedidos distintos de 'cancelado' en SQL estándar usamos __.`, opts: [`<> o !=`, `==`, `NOT LIKE *`], ans: 0, guide: `<> es el estándar ANSI SQL y != también es aceptado por casi todos los motores.`, simp: `= significa igual; <> significa diferente.` },
        { t: `AND vs OR y paréntesis`, txt: `Sin paréntesis, SQL evalúa primero __ antes que __.`, opts: [`AND antes que OR`, `OR antes que AND`, `de derecha a izquierda`], ans: 0, guide: `Si escribes A OR B AND C, equivale a A OR (B AND C). Pon paréntesis siempre que mezcles ambos.`, simp: `AND es como la multiplicación y OR como la suma: AND ata más fuerte.` },
        { t: `Pertenencia a listas con IN`, txt: `En lugar de escribir pais = 'MX' OR pais = 'CO' OR pais = 'AR', es más limpio usar: pais __ ('MX','CO','AR').`, opts: [`IN`, `BETWEEN`, `CONTAINS`], ans: 0, guide: `IN acepta listas largas de forma legible y optimizable por el motor.`, simp: `IN comprueba si el valor está dentro de la bolsa de opciones entre paréntesis.` },
        { t: `Rangos inclusivos con BETWEEN`, txt: `WHERE precio BETWEEN 10 AND 50 __ los extremos 10 y 50.`, opts: [`incluye ambos`, `excluye ambos`, `solo incluye 10`], ans: 0, guide: `Equivale exactamente a precio >= 10 AND precio <= 50.`, simp: `BETWEEN incluye desde el primer número hasta el último, ambos inclusive.` },
        { t: `Comodines de texto con LIKE`, txt: `En LIKE 'A%', el símbolo % representa __ caracteres.`, opts: [`cero o más`, `exactamente uno`, `solo dígitos`], ans: 0, guide: `Para exactamente un carácter se usa el guion bajo (_). Ej: 'A_a' coincide con 'Ana'.`, simp: `% es un comodín elástico (cualquier longitud); _ es un espacio de exactamente una letra.` },
        { t: `Sensibilidad a mayúsculas (ILIKE / LOWER)`, txt: `En PostgreSQL, para buscar texto ignorando mayúsculas y minúsculas se usa __.`, opts: [`ILIKE o LOWER()`, `STRICT LIKE`, `CASE INSENSITIVE`], ans: 0, guide: `LOWER(nombre) LIKE 'ana%' funciona en prácticamente cualquier motor SQL.`, simp: `Convertir todo a minúsculas con LOWER() evita que "Ana" y "ana" no coincidan.` },
        { t: `La trampa de = NULL`, txt: `La expresión WHERE telefono = NULL siempre evalúa a __ y devuelve 0 filas.`, opts: [`UNKNOWN (falso en WHERE)`, `TRUE para nulos`, `error fatal`], ans: 0, guide: `NULL significa "valor desconocido", no es igual a nada, ni siquiera a otro NULL.`, simp: `Preguntar si un dato desconocido es igual a otro desconocido nunca puede dar "sí".` },
        { t: `Forma correcta: IS NULL / IS NOT NULL`, txt: `Para encontrar clientes sin email registrado debes escribir: WHERE email __;`, opts: [`IS NULL`, `= NULL`, `== ''`], ans: 0, guide: `IS NULL es el único operador válido para comprobar ausencia de valor.`, simp: `Usa siempre IS NULL para vacío real, o IS NOT NULL para exigir que exista dato.` },
        { t: `Negación con NOT`, txt: `¡Cuidado con NOT IN (1, 2, NULL)! Si la lista contiene un NULL, NOT IN devuelve __.`, opts: [`0 filas (UNKNOWN)`, `todas las filas`, `solo el NULL`], ans: 0, guide: `x NOT IN (1, NULL) equivale a x <> 1 AND x <> NULL → UNKNOWN. Por eso evita NULL en listas de NOT IN.`, simp: `Un solo NULL dentro de NOT IN arruina toda la comparación.` },
        { t: `Filtrado de fechas`, txt: `Para filtrar todo el mes de enero 2026 de forma segura incluso con horas usa: fecha >= '2026-01-01' AND fecha __ '2026-02-01'.`, opts: [`<`, `<=`, `=`], ans: 0, guide: `Usar < '2026-02-01' evita perder registros del 31 de enero a las 23:59:59.`, simp: `Si usas <= '2026-01-31' en fechas con hora, se pierden las ventas de la tarde del día 31.` }
      ],
      exercises: [
        { type: `choice`, q: `¿Qué consulta devuelve clientes de 'España' o 'México' cuyo saldo supere 500?`, opts: [`WHERE pais = 'España' OR pais = 'México' AND saldo > 500`, `WHERE (pais = 'España' OR pais = 'México') AND saldo > 500`, `WHERE pais BETWEEN 'España' AND 'México' AND saldo > 500`], ans: 1, explain: `Sin paréntesis, AND se evalúa antes que OR y traería a todos los de España sin importar el saldo.` },
        { type: `table`, q: `Evalúa qué filas pasan el filtro: WHERE estado IN ('activo','pendiente') AND descuento IS NOT NULL`, cols: [`id`, `estado`, `descuento`, `¿Pasa el WHERE? (Sí / No)`], rows: [
          [`1`, `activo`, `10`, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }],
          [`2`, `cerrado`, `15`, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }],
          [`3`, `pendiente`, `NULL`, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }],
          [`4`, `pendiente`, `0`, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }]
        ], explain: `0 no es NULL (pasa); NULL falla IS NOT NULL; 'cerrado' falla el IN.` },
        { type: `choice`, q: `¿Cuál patrón LIKE coincide con 'SQL-101' pero NO con 'SQL-1010'?`, opts: [`LIKE 'SQL-%'`, `LIKE 'SQL-___'`, `LIKE 'SQL-*'`], ans: 1, explain: `Tres guiones bajos (___) exigen exactamente 3 caracteres después del guion.` },
        { type: `choice`, q: `¿Por qué SELECT * FROM usuarios WHERE telefono = NULL no devuelve usuarios sin teléfono?`, opts: [`Porque NULL no puede compararse con =; requiere IS NULL`, `Porque telefono debe ser número`, `Porque falta ORDER BY`], ans: 0, explain: `Cualquier comparación con = NULL resulta UNKNOWN.` },
        { type: `table`, q: `Completa los operadores correctos en la consulta de búsqueda:`, cols: [`Condición deseada`, `Operador`], rows: [
          [`edad entre 18 y 30 inclusive`, { kind: `select`, opts: [`BETWEEN`, `IN`, `LIKE`], ans: `BETWEEN` }],
          [`nombre comienza por 'Mar'`, { kind: `select`, opts: [`BETWEEN`, `IN`, `LIKE`], ans: `LIKE` }],
          [`rol es 'admin' o 'editor'`, { kind: `select`, opts: [`BETWEEN`, `IN`, `LIKE`], ans: `IN` }]
        ], explain: `BETWEEN evalúa rangos, LIKE patrones de texto e IN pertenencia a conjuntos.` },
        { type: `choice`, q: `¿Qué devuelve WHERE 5 NOT IN (1, 2, NULL)?`, opts: [`TRUE`, `FALSE / UNKNOWN (ninguna fila)`, `5`], ans: 1, explain: `5 <> NULL es UNKNOWN, lo que hace que toda la conjunción AND de NOT IN sea UNKNOWN.` },
        { type: `choice`, q: `¿Qué expresión filtra fechas de todo el día '2026-05-10' si la columna es TIMESTAMP con horas?`, opts: [`fecha = '2026-05-10'`, `fecha >= '2026-05-10' AND fecha < '2026-05-11'`, `fecha LIKE '2026-05'`], ans: 1, explain: `Un intervalo semiabierto [inicio, día_siguiente) captura desde 00:00:00 hasta 23:59:59.999.` },
        { type: `table`, q: `Indica el resultado booleano SQL de cada expresión lógica:`, cols: [`Expresión`, `Resultado SQL`], rows: [
          [`TRUE AND UNKNOWN`, { kind: `select`, opts: [`TRUE`, `FALSE`, `UNKNOWN`], ans: `UNKNOWN` }],
          [`TRUE OR UNKNOWN`, { kind: `select`, opts: [`TRUE`, `FALSE`, `UNKNOWN`], ans: `TRUE` }],
          [`FALSE AND UNKNOWN`, { kind: `select`, opts: [`TRUE`, `FALSE`, `UNKNOWN`], ans: `FALSE` }]
        ], explain: `TRUE OR cualquier cosa es TRUE; FALSE AND cualquier cosa es FALSE; TRUE AND UNKNOWN depende del desconocido (UNKNOWN).` },
        { type: `choice`, q: `¿Qué consulta encuentra productos cuyo código tiene exactamente 4 caracteres y termina en 'X'?`, opts: [`WHERE codigo LIKE '%X'`, `WHERE codigo LIKE '___X'`, `WHERE codigo = '___X'`], ans: 1, explain: `3 guiones bajos + 'X' = 4 caracteres exactos terminando en X.` },
        { type: `choice`, q: `Para negar un rango BETWEEN, ¿dónde se coloca NOT?`, opts: [`precio NOT BETWEEN 10 AND 20`, `precio BETWEEN NOT 10 AND 20`, `NOT precio = BETWEEN 10, 20`], ans: 0, explain: `NOT BETWEEN excluye el rango [10, 20].` }
      ]
    },
    {
      id: 4,
      tier: `Básico`,
      title: `Expresiones, Funciones Nativas y Lógica Condicional (CASE)`,
      desc: `Transforma valores al vuelo con funciones de cadena, numéricas, fechas, manejo de nulos (COALESCE) y ramificación condicional (CASE WHEN).`,
      introText: `SQL no solo filtra datos crudos; permite calcular expresiones en SELECT o WHERE. Puedes combinar cadenas (CONCAT), limpiar espacios (TRIM), redondear números (ROUND), extraer partes de fechas (EXTRACT / DATE_TRUNC), sustituir nulos con COALESCE y clasificar filas dinámicamente con expresiones CASE WHEN ... THEN ... ELSE ... END.`,
      introSql: `SELECT nombre,\n  COALESCE(descuento, 0) AS dto,\n  CASE\n    WHEN total >= 500 THEN 'VIP'\n    WHEN total >= 100 THEN 'Frecuente'\n    ELSE 'Estándar'\n  END AS segmento\nFROM pedidos;`,
      introTable: {
        cols: [`nombre`, `dto`, `segmento`],
        rows: [[`Ana`, `0`, `VIP`], [`Luis`, `15`, `Frecuente`]]
      },
      introExplain: `COALESCE(descuento, 0) reemplaza NULL por 0 para evitar que operaciones matemáticas den NULL. CASE evalúa las condiciones en orden y se detiene en la primera verdadera.`,
      levelSpecs: [
        { t: `Aritmética y precedencia`, txt: `En SQL, cualquier operación aritmética donde un operando sea NULL (ej. 100 + NULL) da como resultado __.`, opts: [`NULL`, `100`, `0`], ans: 0, guide: `Por eso es crucial proteger columnas nulas con COALESCE antes de sumar o multiplicar.`, simp: `Un número + "desconocido" sigue siendo "desconocido" (NULL).` },
        { t: `COALESCE para valores por defecto`, txt: `COALESCE(NULL, NULL, 'Sin dato', 'Otro') devuelve __.`, opts: [`'Sin dato'`, `NULL`, `'Otro'`], ans: 0, guide: `COALESCE recorre la lista de izquierda a derecha y retorna el primer argumento que NO sea NULL.`, simp: `Es un salvavidas en cascada: usa el primer valor disponible.` },
        { t: `NULLIF para evitar división por cero`, txt: `Para evitar error al dividir ventas / visitas cuando visitas = 0 usamos: ventas / __(visitas, 0).`, opts: [`NULLIF`, `COALESCE`, `IFZERO`], ans: 0, guide: `NULLIF(visitas, 0) devuelve NULL si visitas es 0; dividir por NULL da NULL en vez de romper la consulta.`, simp: `Convierte el peligroso 0 en un NULL inofensivo antes de dividir.` },
        { t: `Funciones de texto`, txt: `Para concatenar nombre y apellido o convertir a mayúsculas usamos __.`, opts: [`CONCAT / UPPER`, `SUM / AVG`, `ROUND / ABS`], ans: 0, guide: `UPPER(), LOWER(), TRIM(), SUBSTRING() y LENGTH() cubren la limpieza básica de cadenas.`, simp: `TRIM quita espacios sobrantes; UPPER pone en mayúsculas.` },
        { t: `Funciones numéricas`, txt: `ROUND(12.346, 2) devuelve __.`, opts: [`12.35`, `12.34`, `12`], ans: 0, guide: `ROUND redondea al número de decimales indicado; CEIL/FLOOR redondean hacia arriba o abajo.`, simp: `El tercer decimal es 6, así que sube el 4 a 5: 12.35.` },
        { t: `Manipulación de fechas`, txt: `Para agrupar ventas por mes conservando año y mes en PostgreSQL se usa __.`, opts: [`DATE_TRUNC('month', fecha)`, `UPPER(fecha)`, `COALESCE(fecha)`], ans: 0, guide: `EXTRACT(YEAR FROM fecha) saca solo el año; DATE_TRUNC corta la fecha al inicio del mes.`, simp: `DATE_TRUNC convierte '2026-03-18' en '2026-03-01', ideal para reportes mensuales.` },
        { t: `Conversión de tipos (CAST)`, txt: `Para convertir el texto '42' en entero estándar ANSI usamos: __.`, opts: [`CAST('42' AS INTEGER)`, `STR_TO_NUM('42')`, `PARSE('42')`], ans: 0, guide: `CAST(expr AS tipo) es estándar en todos los motores modernos.`, simp: `CAST cambia el disfraz del dato de texto a número o fecha.` },
        { t: `CASE WHEN buscado`, txt: `En una expresión CASE, las ramas WHEN se evalúan __ y se devuelve la primera que sea TRUE.`, opts: [`de arriba hacia abajo`, `todas a la vez`, `por orden alfabético`], ans: 0, guide: `El orden importa: pon primero el umbral más alto (ej. >= 500) antes del menor (>= 100).`, simp: `Es como un if / else if / else: entra en el primer cartel que se cumpla.` },
        { t: `¿Qué pasa si omites ELSE en CASE?`, txt: `Si ninguna condición WHEN se cumple y no escribiste ELSE, CASE devuelve __.`, opts: [`NULL`, `0`, `error de compilación`], ans: 0, guide: `Siempre añade ELSE cuando quieras una etiqueta por defecto en lugar de NULL.`, simp: `Sin ELSE, SQL no sabe qué poner y deja la celda en NULL.` },
        { t: `CASE dentro de funciones agregadas`, txt: `Puedes contar solo pedidos pagados escribiendo: SUM(CASE WHEN estado='pagado' THEN __ ELSE 0 END).`, opts: [`1`, `estado`, `NULL`], ans: 0, guide: `Este patrón permite crear columnas pivote (conteos condicionales) en una sola pasada.`, simp: `Cada fila que cumple suma 1 y las demás suman 0: al final obtienes el conteo exacto.` }
      ],
      exercises: [
        { type: `table`, q: `Calcula la salida de: SELECT nombre, COALESCE(bono, 0) + sueldo AS total_pago FROM emp:`, cols: [`nombre`, `sueldo`, `bono`, `total_pago esperado`], rows: [
          [`Elena`, `1000`, `200`, { kind: `input`, ans: `1200` }],
          [`Hugo`, `1500`, `NULL`, { kind: `input`, ans: `1500` }],
          [`Sofía`, `1200`, `0`, { kind: `input`, ans: `1200` }]
        ], explain: `Para Hugo, COALESCE(NULL, 0) devuelve 0, así 0 + 1500 = 1500.` },
        { type: `choice`, q: `¿Qué devuelve CASE WHEN 85 >= 70 THEN 'Aprobado' WHEN 85 >= 80 THEN 'Notable' ELSE 'Suspenso' END?`, opts: [`'Notable'`, `'Aprobado'`, `'Suspenso'`], ans: 1, explain: `CASE se detiene en el primer WHEN verdadero (85 >= 70 es TRUE). Por eso debes ordenar de mayor a menor.` },
        { type: `choice`, q: `¿Cuál expresión protege contra división por cero al calcular total / unidades?`, opts: [`total / COALESCE(unidades, 0)`, `total / NULLIF(unidades, 0)`, `COALESCE(total / unidades)`], ans: 1, explain: `NULLIF(unidades, 0) vuelve NULL el 0, evitando la excepción division by zero.` },
        { type: `table`, q: `Aplica funciones nativas sobre estas entradas:`, cols: [`Expresión`, `Resultado`], rows: [
          [`COALESCE(NULL, 'N/A', 'OK')`, { kind: `select`, opts: [`NULL`, `'N/A'`, `'OK'`], ans: `'N/A'` }],
          [`NULLIF(10, 10)`, { kind: `select`, opts: [`10`, `0`, `NULL`], ans: `NULL` }],
          [`ROUND(7.456, 1)`, { kind: `select`, opts: [`7.4`, `7.5`, `7`], ans: `7.5` }]
        ], explain: `COALESCE toma el primero no nulo; NULLIF devuelve NULL si ambos son iguales; ROUND(7.456, 1) da 7.5.` },
        { type: `choice`, q: `¿Qué función estándar convierte una columna texto a entero?`, opts: [`CAST(col AS INTEGER)`, `CONVERT_TEXT(col)`, `TO_CHAR(col)`], ans: 0, explain: `CAST(expresion AS tipo) es parte del estándar SQL.` },
        { type: `table`, q: `Evalúa el CASE para clasificar pedidos (WHEN monto >= 1000 THEN 'Alto' WHEN monto >= 200 THEN 'Medio' ELSE 'Bajo' END):`, cols: [`id`, `monto`, `clasificación`], rows: [
          [`1`, `1200`, { kind: `select`, opts: [`Alto`, `Medio`, `Bajo`], ans: `Alto` }],
          [`2`, `200`, { kind: `select`, opts: [`Alto`, `Medio`, `Bajo`], ans: `Medio` }],
          [`3`, `NULL`, { kind: `select`, opts: [`Alto`, `Medio`, `Bajo`], ans: `Bajo` }]
        ], explain: `NULL >= 1000 y NULL >= 200 son UNKNOWN, por lo que cae en ELSE ('Bajo').` },
        { type: `choice`, q: `¿Qué ocurre si sumas 50 + bono cuando bono es NULL sin usar COALESCE?`, opts: [`Devuelve 50`, `Devuelve NULL`, `Devuelve 0`], ans: 1, explain: `La aritmética con NULL propaga NULL.` },
        { type: `choice`, q: `¿Para qué sirve TRIM('  hola  ')?`, opts: [`Convierte a minúsculas`, `Elimina espacios en blanco al inicio y final`, `Corta a 3 letras`], ans: 1, explain: `TRIM limpia espacios laterales de una cadena.` },
        { type: `choice`, q: `¿Cómo cuentas en una sola consulta cuántos pedidos son 'urgente' usando SUM + CASE?`, opts: [`SUM(CASE WHEN tipo = 'urgente' THEN 1 ELSE 0 END)`, `COUNT(CASE WHEN tipo = 'urgente' THEN 0 ELSE 1 END)`, `WHERE CASE = 'urgente'`], ans: 0, explain: `Sumar 1 cuando cumple y 0 cuando no cumple equivale a un conteo condicional.` }
      ]
    },
    {
      id: 5,
      tier: `Intermedio`,
      title: `Agregación y Agrupamiento (GROUP BY y HAVING)`,
      desc: `Resume conjuntos de filas con COUNT, SUM, AVG, MIN y MAX; agrupa categorías con GROUP BY y filtra grupos calculados con HAVING.`,
      introText: `Las funciones agregadas colapsan múltiples filas en un solo valor resumido. GROUP BY divide la tabla en grupos según una o más columnas y aplica el agregado a cada grupo. La regla de oro: toda columna en SELECT que no esté dentro de una función agregada debe aparecer en GROUP BY. Además, WHERE filtra filas ANTES de agrupar; HAVING filtra grupos DESPUÉS de agrupar.`,
      introSql: `SELECT cliente_id, COUNT(*) AS num_pedidos, SUM(total) AS gastado\nFROM pedidos\nWHERE estado = 'pagado'\nGROUP BY cliente_id\nHAVING SUM(total) > 1000\nORDER BY gastado DESC;`,
      introTable: {
        cols: [`cliente_id`, `num_pedidos`, `gastado`],
        rows: [[`42`, `4`, `1850.00`], [`17`, `2`, `1120.00`]]
      },
      introExplain: `Primero WHERE descarta pedidos no pagados. Luego GROUP BY agrupa por cliente_id y suma su total. Finalmente HAVING conserva solo clientes cuyo gasto total supera 1000.`,
      levelSpecs: [
        { t: `COUNT(*) vs COUNT(columna)`, txt: `COUNT(*) cuenta todas las filas del grupo, mientras COUNT(email) __ los valores NULL.`, opts: [`ignora`, `duplica`, `convierte a cero`], ans: 0, guide: `Diferencia clave de entrevista: COUNT(col) solo cuenta filas donde col IS NOT NULL.`, simp: `COUNT(*) cuenta personas en la sala; COUNT(teléfono) cuenta solo a quienes dieron su número.` },
        { t: `AVG y valores nulos`, txt: `AVG(nota) divide la suma entre la cantidad de filas __.`, opts: [`no nulas`, `totales incluyendo NULL`, `distintas`], ans: 0, guide: `Si quieres que un NULL cuente como 0 en el promedio, usa AVG(COALESCE(nota, 0)).`, simp: `AVG no inventa ceros donde hay NULL; los excluye del cálculo.` },
        { t: `COUNT(DISTINCT col)`, txt: `Para saber cuántos clientes distintos compraron este mes usas __.`, opts: [`COUNT(DISTINCT cliente_id)`, `DISTINCT COUNT(cliente_id)`, `SUM(cliente_id)`], ans: 0, guide: `Un cliente con 5 pedidos se cuenta una sola vez.`, simp: `DISTINCT va dentro de los paréntesis de COUNT.` },
        { t: `Mecánica de GROUP BY`, txt: `Al escribir SELECT pais, SUM(ventas) FROM pedidos GROUP BY pais, obtienes __ por cada país.`, opts: [`una sola fila resumen`, `todas las filas originales`, `un error sin HAVING`], ans: 0, guide: `GROUP BY colapsa todas las filas de 'España' en una fila con su total sumado.`, simp: `Es como juntar todos los recibos en montoncitos por país y sumar cada montón.` },
        { t: `Regla de oro de SELECT + GROUP BY`, txt: `Si incluyes ciudad en SELECT junto a COUNT(*) pero olvidas poner ciudad en GROUP BY, SQL __.`, opts: [`lanza error de agrupación`, `toma la primera ciudad al azar`, `ordena por ciudad`], ans: 0, guide: `Cada columna no agregada del SELECT debe figurar en GROUP BY.`, simp: `SQL no sabe qué ciudad mostrar para un grupo mixto si no agrupaste por ciudad.` },
        { t: `Diferencia entre WHERE y HAVING`, txt: `Para filtrar filas individuales antes de sumar usa __; para filtrar la suma ya calculada usa __.`, opts: [`WHERE / HAVING`, `HAVING / WHERE`, `ORDER BY / GROUP BY`], ans: 0, guide: `WHERE no admite funciones agregadas (SUM, COUNT); HAVING sí porque se ejecuta tras GROUP BY.`, simp: `WHERE limpia los ingredientes antes de cocinar; HAVING descarta platos ya servidos.` },
        { t: `Rendimiento: filtrar pronto`, txt: `Si una condición como estado = 'pagado' no usa agregados, ponla en __ para agrupar menos datos.`, opts: [`WHERE`, `HAVING`, `ORDER BY`], ans: 0, guide: `Descartar filas antes de agrupar reduce memoria y CPU.`, simp: `No tiene sentido sumar pedidos cancelados si igual los ibas a tirar después.` },
        { t: `Agrupar por múltiples columnas`, txt: `GROUP BY anio, mes crea un grupo único por cada combinación de __.`, opts: [`año y mes juntos`, `solo año`, `solo mes`], ans: 0, guide: `Así separas enero 2025 de enero 2026 correctamente.`, simp: `Es agrupar por dos etiquetas combinadas.` },
        { t: `HAVING sin alias en estándar SQL`, txt: `En motores como PostgreSQL, HAVING SUM(total) > 100 funciona, pero usar el alias de SELECT en HAVING __.`, opts: [`no es válido porque SELECT ocurre después`, `es obligatorio`, `acelera el índice`], ans: 0, guide: `Orden lógico: FROM → WHERE → GROUP BY → HAVING → SELECT.`, simp: `HAVING va antes de SELECT, así que aún no conoce los alias definidos en SELECT.` },
        { t: `MIN y MAX en fechas o textos`, txt: `MAX(fecha_pedido) sobre un grupo devuelve __ de ese cliente.`, opts: [`la fecha más reciente`, `el total de pedidos`, `la fecha más antigua`], ans: 0, guide: `MIN y MAX funcionan con números, fechas y cadenas de texto.`, simp: `MAX en fechas = último día; MIN = primer día.` }
      ],
      exercises: [
        { type: `table`, q: `Dada la tabla notas (alumno, nota): [(Ana, 8), (Ana, NULL), (Ana, 10), (Luis, NULL)], calcula los agregados para Ana:`, cols: [`Función`, `Resultado para Ana`], rows: [
          [`COUNT(*)`, { kind: `input`, ans: `3` }],
          [`COUNT(nota)`, { kind: `input`, ans: `2` }],
          [`AVG(nota)`, { kind: `input`, ans: `9` }]
        ], explain: `Ana tiene 3 filas (COUNT(*)=3), 2 notas no nulas (8 y 10 → COUNT(nota)=2) y su promedio es (8+10)/2 = 9.` },
        { type: `choice`, q: `¿Cuál consulta es INVÁLIDA en SQL estándar?`, opts: [`SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING COUNT(*) > 5;`, `SELECT dept, COUNT(*) FROM emp WHERE COUNT(*) > 5 GROUP BY dept;`, `SELECT dept, MAX(sueldo) FROM emp WHERE activo = true GROUP BY dept;`], ans: 1, explain: `WHERE no puede usar funciones agregadas como COUNT(*); debe usarse HAVING.` },
        { type: `table`, q: `Aplica: SELECT categoria, SUM(importe) AS total FROM ventas WHERE pais='ES' GROUP BY categoria HAVING SUM(importe) >= 100. Datos: (1,ES,Libros,40), (2,ES,Libros,70), (3,MX,Libros,200), (4,ES,Música,50).`, cols: [`categoria`, `total`], rows: [
          [{ kind: `select`, opts: [`Libros`, `Música`, `Ninguna`], ans: `Libros` }, { kind: `input`, ans: `110` }]
        ], explain: `Solo ES: Libros suma 40+70=110 (>=100, pasa). Música suma 50 (<100, descartado por HAVING). MX se descarta en WHERE.` },
        { type: `choice`, q: `Si ejecutas SELECT dept, nombre, COUNT(*) FROM empleados GROUP BY dept;, ¿qué ocurre?`, opts: [`Funciona en estándar SQL`, `Error: 'nombre' debe estar en GROUP BY o dentro de una función agregada`, `Cuenta solo nombres distintos`], ans: 1, explain: `Toda columna proyectada fuera de agregados debe estar en GROUP BY.` },
        { type: `choice`, q: `¿Cómo obtienes la cantidad de productos distintos vendidos en cada pedido?`, opts: [`COUNT(DISTINCT producto_id)`, `SUM(DISTINCT producto_id)`, `DISTINCT COUNT(*)`], ans: 0, explain: `COUNT(DISTINCT col) cuenta valores únicos no nulos por grupo.` },
        { type: `table`, q: `Ubica cada paso en su orden lógico de ejecución (1 = primero, 4 = último):`, cols: [`Cláusula`, `Orden lógico`], rows: [
          [`WHERE`, { kind: `select`, opts: [`1`, `2`, `3`, `4`], ans: `1` }],
          [`GROUP BY`, { kind: `select`, opts: [`1`, `2`, `3`, `4`], ans: `2` }],
          [`HAVING`, { kind: `select`, opts: [`1`, `2`, `3`, `4`], ans: `3` }],
          [`SELECT`, { kind: `select`, opts: [`1`, `2`, `3`, `4`], ans: `4` }]
        ], explain: `WHERE filtra filas → GROUP BY agrupa → HAVING filtra grupos → SELECT proyecta columnas y alias.` },
        { type: `choice`, q: `¿Qué devuelve SELECT SUM(monto) FROM pagos si la tabla pagos está vacía (0 filas)?`, opts: [`0`, `NULL`, `Error`], ans: 1, explain: `SUM/AVG/MIN/MAX sobre 0 filas devuelven NULL; solo COUNT(*) devuelve 0.` },
        { type: `choice`, q: `¿Cuándo conviene usar WHERE en lugar de HAVING?`, opts: [`Cuando filtramos por una condición de fila individual antes de agrupar`, `Cuando filtramos por SUM(ventas) > 500`, `Nunca`], ans: 0, explain: `WHERE descarta filas temprano antes de la fase costosa de agrupamiento.` },
        { type: `choice`, q: `¿Qué devuelve MIN(nombre) en una columna de texto?`, opts: [`El texto más corto`, `El primer texto alfabéticamente`, `Un error`], ans: 1, explain: `MIN/MAX en cadenas usan el orden lexicográfico (alfabético).` },
        { type: `table`, q: `Dada una tabla con 10 filas donde 3 tienen comision = NULL y 7 tienen comision = 100, responde:`, cols: [`Expresión`, `Valor`], rows: [
          [`COUNT(*)`, { kind: `input`, ans: `10` }],
          [`COUNT(comision)`, { kind: `input`, ans: `7` }],
          [`SUM(comision)`, { kind: `input`, ans: `700` }]
        ], explain: `COUNT(*) cuenta las 10 filas; COUNT(comision) solo las 7 no nulas; SUM suma 7×100=700.` }
      ]
    },
    {
      id: 6,
      tier: `Intermedio`,
      title: `Consultas Multitabla (JOIN y Conjuntos)`,
      desc: `Combina tablas relacionadas con INNER, LEFT, RIGHT, FULL OUTER, CROSS y Self JOIN, y apila conjuntos con UNION, INTERSECT y EXCEPT.`,
      introText: `Las consultas multitabla permiten reconstruir información distribuida entre tablas normalizadas. INNER JOIN devuelve únicamente filas con coincidencia en ambas tablas. LEFT JOIN conserva todas las filas de la izquierda rellenando con NULL la derecha si no hay pareja. También existen Self JOIN (tabla unida consigo misma, ej. empleado–jefe) y operadores de conjuntos (UNION elimina duplicados; UNION ALL los conserva).`,
      introSql: `SELECT c.nombre, COUNT(p.id_pedido) AS pedidos\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id_cliente\nGROUP BY c.id_cliente, c.nombre;`,
      introTable: {
        cols: [`nombre`, `pedidos`],
        rows: [[`Ana`, `3`], [`Carla (sin pedidos)`, `0`]]
      },
      introExplain: `Con LEFT JOIN, Carla aparece con 0 pedidos. Si hubiéramos usado INNER JOIN, Carla desaparecería del reporte. Nota: usamos COUNT(p.id_pedido) y no COUNT(*) para que Carla marque 0 y no 1.`,
      levelSpecs: [
        { t: `INNER JOIN (Intersección)`, txt: `INNER JOIN devuelve __ entre tabla A y tabla B según la condición ON.`, opts: [`solo las filas que coinciden en ambas`, `todas las de A aunque no coincidan`, `el producto cartesiano`], ans: 0, guide: `Es el JOIN por defecto si omites la palabra INNER.`, simp: `Solo entran al resultado las parejas que tienen correspondencia en ambos lados.` },
        { t: `LEFT JOIN (Conservar izquierda)`, txt: `Si quieres listar TODOS los productos incluyendo los que nunca se han vendido, haces productos __ ventas.`, opts: [`LEFT JOIN`, `INNER JOIN`, `CROSS JOIN`], ans: 0, guide: `Los productos sin ventas tendrán NULL en las columnas de ventas.`, simp: `La tabla de la izquierda manda: salen todos sus registros, tengan pareja o no.` },
        { t: `Anti-Join (Encontrar huérfanos)`, txt: `Para hallar clientes sin pedidos usando LEFT JOIN añadimos al final: WHERE p.id_pedido __;`, opts: [`IS NULL`, `= 0`, `IS NOT NULL`], ans: 0, guide: `Es el patrón clásico para detectar registros sin relación en otra tabla.`, simp: `Si LEFT JOIN dejó vacía la parte derecha (NULL), es porque ese cliente no tiene pedidos.` },
        { t: `Trampa del WHERE sobre LEFT JOIN`, txt: `Si haces FROM clientes c LEFT JOIN pedidos p ON ... WHERE p.estado = 'pagado', el filtro en WHERE __ el LEFT JOIN.`, opts: [`convierte en INNER JOIN (elimina los NULL)`, `conserva los clientes sin pedidos`, `duplica filas`], ans: 0, guide: `Pon la condición de la tabla derecha dentro del ON (ON p.cliente_id = c.id AND p.estado = 'pagado').`, simp: `WHERE p.estado = 'pagado' descarta los NULL de la derecha y anula la gracia del LEFT JOIN.` },
        { t: `RIGHT y FULL OUTER JOIN`, txt: `FULL OUTER JOIN conserva filas sin coincidencia de __.`, opts: [`ambas tablas (izquierda y derecha)`, `solo la tabla derecha`, `ninguna`], ans: 0, guide: `Es útil en auditorías o conciliaciones entre dos listados independientes.`, simp: `Muestra todo lo de A y todo lo de B, poniendo NULL donde falte pareja.` },
        { t: `CROSS JOIN (Producto cartesiano)`, txt: `Un CROSS JOIN entre 4 tallas y 3 colores genera __ filas.`, opts: [`12`, `7`, `4`], ans: 0, guide: `Combina cada fila de A con todas las de B (4 × 3 = 12).`, simp: `Multiplica fila a fila sin condición ON.` },
        { t: `Self JOIN (Tabla consigo misma)`, txt: `Para mostrar a cada empleado junto al nombre de su jefe (superior_id) en la misma tabla, usas __ distintos.`, opts: [`dos alias (e y jefe)`, `UNION ALL`, `GROUP BY jefe`], ans: 0, guide: `FROM empleado e LEFT JOIN empleado mgr ON e.superior_emp_id = mgr.emp_id.`, simp: `Imagina sacar una fotocopia de la tabla empleados para unirlas con distinto apodo.` },
        { t: `Non-Equi JOIN (Por rangos)`, txt: `Un JOIN no siempre usa =; puede unir por rangos, como ON fecha BETWEEN p.inicio AND p.__.`, opts: [`fin`, `NULL`, `CROSS`], ans: 0, guide: `Muy útil para asignar tarifas históricas o tramos de impuestos según fechas.`, simp: `En vez de unir por ID exacto, unes si un valor cae dentro de un rango.` },
        { t: `UNION vs UNION ALL`, txt: `UNION elimina filas duplicadas (ordena/deduplica), mientras __ las conserva todas y es más rápido.`, opts: [`UNION ALL`, `INTERSECT`, `FULL JOIN`], ans: 0, guide: `Ambos requieren que las consultas apiladas tengan el mismo número de columnas y tipos compatibles.`, simp: `Si sabes que no hay repetidos o quieres conservarlos, usa UNION ALL para ahorrar trabajo.` },
        { t: `INTERSECT y EXCEPT`, txt: `Para obtener filas que están en la consulta A pero NO en la consulta B se usa __.`, opts: [`EXCEPT (o MINUS)`, `INTERSECT`, `CROSS JOIN`], ans: 0, guide: `INTERSECT devuelve filas comunes; EXCEPT resta el segundo conjunto del primero.`, simp: `EXCEPT es literalmente la resta de conjuntos: A menos B.` },
        { t: `COUNT en LEFT JOIN`, txt: `Al contar pedidos por cliente con LEFT JOIN, debes escribir COUNT(p.id_pedido) y NO COUNT(*) porque COUNT(*) contaría __ para clientes sin pedidos.`, opts: [`1 en lugar de 0`, `NULL`, `2`], ans: 0, guide: `La fila del cliente existe con p.* en NULL; COUNT(*) cuenta esa fila como 1, COUNT(p.id) ignora el NULL y da 0.`, simp: `Cuenta la columna de la tabla derecha, nunca el asterisco, en un LEFT JOIN.` }
      ],
      exercises: [
        { type: `table`, q: `Tabla A (id): [1, 2, 3]. Tabla B (id, tag): [(2, 'X'), (3, 'Y'), (4, 'Z')]. Indica cuántas filas devuelve cada JOIN por A.id = B.id:`, cols: [`Tipo de JOIN`, `Cantidad de filas`], rows: [
          [`INNER JOIN`, { kind: `input`, ans: `2` }],
          [`LEFT JOIN (A LEFT JOIN B)`, { kind: `input`, ans: `3` }],
          [`FULL OUTER JOIN`, { kind: `input`, ans: `4` }],
          [`CROSS JOIN`, { kind: `input`, ans: `9` }]
        ], explain: `INNER: {2,3}=2. LEFT: {1,2,3}=3. FULL: {1,2,3,4}=4. CROSS: 3×3=9.` },
        { type: `choice`, q: `¿Qué devuelve A LEFT JOIN B ON A.id = B.id WHERE B.id IS NULL?`, opts: [`Todas las filas de A y B`, `Solo las filas de A que NO tienen coincidencia en B`, `Solo las filas comunes`], ans: 1, explain: `Es el patrón Anti-Join para detectar registros sin relación en B.` },
        { type: `choice`, q: `Tienes: FROM clientes c LEFT JOIN pedidos p ON c.id = p.cid WHERE p.total > 100. ¿Qué pasa con un cliente sin pedidos?`, opts: [`Aparece con total NULL`, `Es eliminado por el WHERE p.total > 100`, `Aparece con total 0`], ans: 1, explain: `NULL > 100 es UNKNOWN; el WHERE destruye el efecto del LEFT JOIN. Debe ir en el ON.` },
        { type: `table`, q: `Empareja cada necesidad con el operador de conjuntos correcto:`, cols: [`Necesidad`, `Operador`], rows: [
          [`Apilar resultados conservando repetidos`, { kind: `select`, opts: [`UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`], ans: `UNION ALL` }],
          [`Apilar resultados eliminando repetidos`, { kind: `select`, opts: [`UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`], ans: `UNION` }],
          [`Filas presentes en A y también en B`, { kind: `select`, opts: [`UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`], ans: `INTERSECT` }],
          [`Filas en A que faltan en B`, { kind: `select`, opts: [`UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`], ans: `EXCEPT` }]
        ], explain: `UNION ALL conserva duplicados, UNION deduplica, INTERSECT busca comunes y EXCEPT resta B de A.` },
        { type: `choice`, q: `Para unir la tabla empleados consigo misma y obtener el nombre del gerente de cada empleado (incluyendo al CEO sin gerente), usas:`, opts: [`INNER JOIN con el mismo alias`, `LEFT JOIN empleados mgr ON e.mgr_id = mgr.id`, `CROSS JOIN`], ans: 1, explain: `El Self LEFT JOIN incluye al CEO aunque su mgr_id sea NULL.` },
        { type: `choice`, q: `¿Qué requisito es obligatorio para usar UNION entre dos SELECT?`, opts: [`Mismo nombre de tabla`, `Mismo número de columnas y tipos compatibles en el mismo orden`, `Tener clave foránea entre ambas`], ans: 1, explain: `Las columnas apiladas deben coincidir en cantidad y tipo compatible.` },
        { type: `table`, q: `Completa la consulta para listar todos los autores y su conteo real de libros (0 si no publicaron):`, cols: [`Parte`, `Código correcto`], rows: [
          [`SELECT a.nombre,`, { kind: `select`, opts: [`COUNT(*)`, `COUNT(l.id)`], ans: `COUNT(l.id)` }],
          [`FROM autores a`, { kind: `select`, opts: [`INNER JOIN`, `LEFT JOIN`], ans: `LEFT JOIN` }],
          [`libros l ON l.autor_id = a.id GROUP BY a.id, a.nombre;`, `—`]
        ], explain: `LEFT JOIN conserva autores sin libros y COUNT(l.id) devuelve 0 cuando l.id es NULL.` },
        { type: `choice`, q: `¿Qué es un Non-Equi Join?`, opts: [`Un JOIN sin palabra ON`, `Un JOIN cuya condición usa desigualdades o rangos (<, >, BETWEEN) en lugar de =`, `Un JOIN que falla`], ans: 1, explain: `Sirve para cruzar fechas contra intervalos de vigencia o puntuaciones contra rangos.` },
        { type: `choice`, q: `Si olvidas la cláusula ON en un JOIN (o escribes CROSS JOIN), ¿qué ocurre?`, opts: [`Se unen automáticamente por ID`, `Producto cartesiano de todas las filas`, `Devuelve 0 filas`], ans: 1, explain: `Sin condición de emparejamiento cada fila de A se combina con todas las de B.` },
        { type: `choice`, q: `En MySQL, donde no existe sintaxis nativa FULL OUTER JOIN, ¿cómo se emula?`, opts: [`LEFT JOIN UNION RIGHT JOIN`, `INNER JOIN UNION ALL CROSS JOIN`, `No es posible`], ans: 0, explain: `La unión (UNION) de un LEFT JOIN y un RIGHT JOIN reproduce el FULL OUTER JOIN.` }
      ]
    },
    {
      id: 7,
      tier: `Intermedio`,
      title: `Modelado Relacional y Normalización (1FN, 2FN, 3FN)`,
      desc: `Diseña esquemas sin anomalías de inserción, actualización ni borrado aplicando las formas normales 1FN, 2FN y 3FN y cardinalidades (1:1, 1:N, N:M).`,
      introText: `La normalización organiza las tablas para que cada hecho se guarde exactamente una vez, evitando anomalías. Primera Forma Normal (1FN): celdas con valores atómicos, sin listas ni columnas repetidas (producto1, producto2). Segunda Forma Normal (2FN): en tablas con PK compuesta, todo atributo no clave depende de TODA la PK. Tercera Forma Normal (3FN): ningún atributo no clave depende de otro atributo no clave (sin dependencias transitivas). Regla mnemotécnica: "de la clave, de toda la clave, y nada más que la clave".`,
      introSql: `-- Ejemplo 3FN: separar ciudades/CP de pedidos\nCREATE TABLE clientes (id_cliente INT PRIMARY KEY, nombre VARCHAR(80));\nCREATE TABLE pedidos (id_pedido INT PRIMARY KEY, cliente_id INT REFERENCES clientes(id_cliente));`,
      introTable: {
        cols: [`Forma Normal`, `Regla Principal`, `Problema Eliminado`],
        rows: [[`1FN`, `Valores atómicos`, `Listas o columnas repetidas`], [`2FN`, `Dependencia total de PK`, `Dependencias parciales`], [`3FN`, `Sin transitividad`, `Datos derivados de otros no-clave`]]
      },
      introExplain: `Normalizar hasta 3FN protege la integridad: si un cliente cambia su email, se actualiza en una sola fila de clientes, no en cien filas de pedidos.`,
      levelSpecs: [
        { t: `Anomalías de diseño`, txt: `Si guardas el teléfono del cliente repetido en cada pedido, al cambiar el teléfono solo en un pedido provocas una anomalía de __.`, opts: [`modificación (inconsistencia)`, `rendimiento de índice`, `división por cero`], ans: 0, guide: `También existen anomalías de inserción y borrado (al borrar su único pedido pierdes al cliente).`, simp: `Tener el mismo dato copiado en 10 sitios hace fácil olvidar actualizar uno.` },
        { t: `Primera Forma Normal (1FN)`, txt: `Una columna telefonos = '555-123, 555-999' viola la __ porque no es atómica.`, opts: [`1FN`, `2FN`, `3FN`], ans: 0, guide: `1FN exige un único valor indivisible por celda y sin columnas repetidas como tel1, tel2.`, simp: `Una celda = un solo dato, nunca una lista separada por comas.` },
        { t: `Violación clásica de 1FN`, txt: `Tener columnas producto1, precio1, producto2, precio2 en la tabla pedidos viola la __.`, opts: [`1FN`, `3FN`, `clave foránea`], ans: 0, guide: `La solución es crear una tabla detalle_pedidos con una fila por cada producto del pedido.`, simp: `¿Qué pasa si alguien compra 15 productos? No puedes añadir 15 columnas.` },
        { t: `Segunda Forma Normal (2FN)`, txt: `La 2FN solo aplica cuando existe una __ y un campo depende solo de una parte de ella.`, opts: [`clave primaria compuesta`, `clave foránea nula`, `vista materializada`], ans: 0, guide: `Si la PK es una sola columna y ya está en 1FN, automáticamente cumple 2FN.`, simp: `En (id_pedido, id_producto) como PK, el nombre_producto depende solo de id_producto, no del pedido.` },
        { t: `Cómo corregir 2FN`, txt: `Si en detalle_pedidos (PK: id_pedido, id_producto) guardas nombre_producto, debes mover nombre_producto a la tabla __.`, opts: [`productos`, `clientes`, `facturas`], ans: 0, guide: `Así nombre_producto depende totalmente de id_producto en la tabla productos.`, simp: `Cada dato debe vivir en la tabla cuya clave lo identifica por completo.` },
        { t: `Tercera Forma Normal (3FN)`, txt: `Si en empleados (PK: id_emp) guardas id_depto y nombre_depto, hay una dependencia __ que viola 3FN.`, opts: [`transitiva`, `parcial`, `atómica`], ans: 0, guide: `id_emp → id_depto → nombre_depto. nombre_depto depende de otro campo no-clave.`, simp: `Si cambia el nombre del departamento, tendrías que cambiarlo en todos los empleados.` },
        { t: `Cardinalidad 1:N (Uno a Muchos)`, txt: `Un departamento tiene muchos empleados, pero un empleado pertenece a un departamento. La FK va en la tabla __.`, opts: [`empleados (el lado N)`, `departamentos (el lado 1)`, `en ninguna`], ans: 0, guide: `Siempre se coloca la clave foránea en el lado "Muchos" apuntando al lado "Uno".`, simp: `El empleado guarda el id de su departamento.` },
        { t: `Relación N:M (Muchos a Muchos)`, txt: `Un alumno cursa varios idiomas y un idioma tiene varios alumnos. Esto requiere crear una __.`, opts: [`tabla intermedia (puente)`, `lista separada por comas`, `clave primaria duplicada`], ans: 0, guide: `La tabla inscripciones (id_alumno, id_idioma) descompone N:M en dos relaciones 1:N.`, simp: `Nunca metas listas en celdas; crea una tercera tabla puente en medio.` },
        { t: `Relación 1:1 (Uno a Uno)`, txt: `Separar datos sensibles o poco frecuentes (usuario ↔ pasaporte) usa 1:1 colocando una FK con restricción __.`, opts: [`UNIQUE`, `CHECK`, `DEFAULT`], ans: 0, guide: `Al ser UNIQUE + FK, garantizas que cada pasaporte pertenezca a lo sumo a un usuario.`, simp: `Es como 1:N pero prohibiendo que la clave foránea se repita.` },
        { t: `Cuándo desnormalizar`, txt: `La regla práctica es normalizar hasta 3FN primero y desnormalizar solo si hay __.`, opts: [`evidencia real de cuello de botella en lecturas`, `pereza al escribir JOIN`, `menos de 100 filas`], ans: 0, guide: `Desnormalizar prematuramente destruye la integridad de datos.`, simp: `Primero orden y limpieza; luego atajos solo si el rendimiento medido lo exige.` }
      ],
      exercises: [
        { type: `table`, q: `Identifica qué Forma Normal se viola en cada tabla mal diseñada:`, cols: [`Tabla / Diseño`, `Forma Normal violada`], rows: [
          [`usuarios(id_usr, emails='a@x.com, b@x.com')`, { kind: `select`, opts: [`1FN`, `2FN`, `3FN`], ans: `1FN` }],
          [`detalle(PK: id_ped, id_prod, cantidad, nombre_prod)`, { kind: `select`, opts: [`1FN`, `2FN`, `3FN`], ans: `2FN` }],
          [`pedidos(PK: id_ped, ciudad, codigo_postal_ciudad)`, { kind: `select`, opts: [`1FN`, `2FN`, `3FN`], ans: `3FN` }]
        ], explain: `Lista multivalor viola 1FN; atributo parcial de PK compuesta viola 2FN; ciudad → codigo_postal viola 3FN.` },
        { type: `choice`, q: `¿En qué lado se coloca la Clave Foránea en una relación 1:N (Cliente 1 — N Pedidos)?`, opts: [`En Clientes`, `En Pedidos`, `En una tabla intermedia obligatoria`], ans: 1, explain: `La FK siempre va en el lado N (Pedidos.cliente_id → Clientes.id).` },
        { type: `choice`, q: `¿Cómo se implementa correctamente una relación N:M entre Autores y Libros?`, opts: [`Columna autores_ids tipo texto en Libros`, `Tabla puente autores_libros con FKs a Autores y Libros`, `Duplicando la fila del libro por cada autor`], ans: 1, explain: `Las relaciones N:M se resuelven con una tabla asociativa intermedia.` },
        { type: `table`, q: `Convierte esta fila que viola 1FN a 1FN: pedido(id=1, productos='Café, Té'). Rellena la tabla normalizada:`, cols: [`id_pedido`, `producto`], rows: [
          [`1`, { kind: `input`, ans: `Café` }],
          [`1`, { kind: `input`, ans: `Té` }]
        ], explain: `En 1FN cada producto ocupa su propia fila con un valor atómico.` },
        { type: `choice`, q: `Si una tabla en 1FN tiene una clave primaria de UNA sola columna (id_empleado), ¿cumple automáticamente 2FN?`, opts: [`Sí, no puede haber dependencia parcial de una PK simple`, `No, nunca`, `Solo si tiene índices`], ans: 0, explain: `Las dependencias parciales solo existen cuando la PK es compuesta.` },
        { type: `choice`, q: `¿Qué es una anomalía de borrado?`, opts: [`Borrar un índice`, `Al eliminar la única venta de un producto, perder también todos los datos maestros del producto`, `Ejecutar DELETE sin WHERE`], ans: 1, explain: `Ocurre cuando dos entidades distintas están mezcladas en una sola tabla.` },
        { type: `choice`, q: `La frase clásica de 3FN indica que todo atributo no clave depende:`, opts: [`de la clave, de toda la clave, y de nada más que la clave`, `de cualquier columna`, `del orden de inserción`], ans: 0, explain: `Resume 1FN (clave), 2FN (toda la clave) y 3FN (nada más que la clave).` },
        { type: `table`, q: `Asocia cada escenario con su cardinalidad:`, cols: [`Escenario`, `Cardinalidad`], rows: [
          [`País ↔ Capital oficial`, { kind: `select`, opts: [`1:1`, `1:N`, `N:M`], ans: `1:1` }],
          [`Categoría ↔ Productos`, { kind: `select`, opts: [`1:1`, `1:N`, `N:M`], ans: `1:N` }],
          [`Estudiantes ↔ Cursos`, { kind: `select`, opts: [`1:1`, `1:N`, `N:M`], ans: `N:M` }]
        ], explain: `País–Capital es 1:1, Categoría–Productos es 1:N, Estudiantes–Cursos es N:M.` },
        { type: `choice`, q: `¿Cuál es la desventaja principal de desnormalizar sin medir?`, opts: [`Consultas más lentas`, `Duplicación de datos e inconsistencias difíciles de reparar`, `Menos espacio en disco`], ans: 1, explain: `La redundancia introduce riesgo constante de corrupción lógica.` }
      ]
    },
    {
      id: 8,
      tier: `Intermedio`,
      title: `Definición y Manipulación de Datos (DDL y DML)`,
      desc: `Crea y altera tablas con restricciones (NOT NULL, UNIQUE, CHECK, DEFAULT, FK) y ejecuta INSERT, UPDATE y DELETE de forma segura.`,
      introText: `Con DDL construyes las tablas y garantizas la calidad del dato en la propia base usando restricciones (constraints): PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK y DEFAULT. Con DML modificas las filas mediante INSERT, UPDATE y DELETE. Regla de seguridad crítica: jamás ejecutes UPDATE o DELETE sin verificar primero tu cláusula WHERE.`,
      introSql: `CREATE TABLE productos (\n  id_prod SERIAL PRIMARY KEY,\n  nombre VARCHAR(100) NOT NULL UNIQUE,\n  precio NUMERIC(10,2) NOT NULL CHECK (precio > 0),\n  stock INT NOT NULL DEFAULT 0\n);\nINSERT INTO productos (nombre, precio) VALUES ('Teclado', 49.90);`,
      introTable: {
        cols: [`id_prod`, `nombre`, `precio`, `stock`],
        rows: [[`1`, `Teclado`, `49.90`, `0`]]
      },
      introExplain: `CHECK impide precios negativos; DEFAULT 0 asigna stock=0 al omitirlo en el INSERT; UNIQUE prohíbe nombres duplicados.`,
      levelSpecs: [
        { t: `Restricciones de columna`, txt: `Para impedir que se inserten precios menores o iguales a cero usamos __.`, opts: [`CHECK (precio > 0)`, `DEFAULT 0`, `UNIQUE`], ans: 0, guide: `CHECK valida reglas de negocio directamente en el motor antes de guardar la fila.`, simp: `CHECK actúa como un guardia en la puerta rechazando datos absurdos.` },
        { t: `Valor por defecto (DEFAULT)`, txt: `Si un INSERT omite la columna fecha_creacion y ésta tiene DEFAULT CURRENT_TIMESTAMP, SQL __.`, opts: [`asigna la hora actual`, `inserta NULL`, `lanza error`], ans: 0, guide: `DEFAULT simplifica inserciones y mantiene consistencia.`, simp: `Si no dices nada, rellena el campo con el valor preestablecido.` },
        { t: `ALTER TABLE para evolucionar esquemas`, txt: `Para añadir una columna telefono a una tabla existente ejecutamos: ALTER TABLE clientes __ telefono VARCHAR(20);`, opts: [`ADD COLUMN`, `INSERT COLUMN`, `UPDATE TABLE`], ans: 0, guide: `ALTER TABLE permite ADD, DROP o modificar columnas y añadir restricciones FK.`, simp: `Sirve para remodelar una tabla ya construida sin borrar sus datos.` },
        { t: `DROP vs TRUNCATE vs DELETE`, txt: `Para eliminar completamente tanto los datos como la definición de la tabla usas __.`, opts: [`DROP TABLE`, `TRUNCATE TABLE`, `DELETE FROM`], ans: 0, guide: `DELETE borra filas (filtrable con WHERE); TRUNCATE vacía todas las filas; DROP destruye el objeto tabla.`, simp: `DELETE borra hojas del cuaderno, TRUNCATE lo deja en blanco, DROP quema el cuaderno.` },
        { t: `INSERT múltiple`, txt: `Puedes insertar varias filas en una sola sentencia separando cada tupla de VALUES por __.`, opts: [`coma (,)`, `punto y coma (;)`, `AND`], ans: 0, guide: `INSERT INTO t (a,b) VALUES (1,'A'), (2,'B'); es mucho más rápido que dos INSERT separados.`, simp: `Un solo viaje a la base de datos para guardar múltiples registros.` },
        { t: `UPDATE con seguridad`, txt: `Si ejecutas UPDATE productos SET precio = 10; olvidando el __, todos los productos costarán 10.`, opts: [`WHERE`, `FROM`, `ORDER BY`], ans: 0, guide: `Buena práctica: prueba primero el WHERE con un SELECT antes de ejecutar UPDATE o DELETE.`, simp: `Sin WHERE, UPDATE cambia TODA la tabla sin piedad.` },
        { t: `DELETE y Claves Foráneas`, txt: `Si intentas borrar un cliente que tiene pedidos, ON DELETE __ permite borrar en cascada o __ lo impide.`, opts: [`CASCADE / RESTRICT`, `NULL / DEFAULT`, `DROP / ALTER`], ans: 0, guide: `RESTRICT (por defecto) protege contra borrados accidentales; CASCADE borra también los hijos.`, simp: `Tú decides si al borrar un padre se prohíbe (RESTRICT) o se borran sus hijos (CASCADE).` },
        { t: `Cláusula RETURNING (PostgreSQL)`, txt: `Para recuperar el ID autogenerado inmediatamente tras un INSERT en PostgreSQL añadimos al final __ id.`, opts: [`RETURNING`, `SELECT`, `OUTPUT`], ans: 0, guide: `Evita tener que hacer una segunda consulta SELECT para conocer el ID creado.`, simp: `Inserta y te devuelve al instante el boleto con el número asignado.` },
        { t: `UPSERT (INSERT ON CONFLICT)`, txt: `Para insertar una fila o actualizarla si su clave ya existe se usa el patrón __.`, opts: [`ON CONFLICT ... DO UPDATE`, `TRY INSERT`, `ALTER UPDATE`], ans: 0, guide: `En MySQL equivale a ON DUPLICATE KEY UPDATE; evita condiciones de carrera al sincronizar datos.`, simp: `Si no existe créalo; si ya existe actualízalo en un solo paso atómico.` },
        { t: `DDL y autocommit`, txt: `En motores como MySQL y Oracle, las sentencias DDL (CREATE, ALTER) realizan __ implícito y no pueden deshacerse con ROLLBACK.`, opts: [`COMMIT`, `SELECT`, `DELETE`], ans: 0, guide: `PostgreSQL sí soporta DDL transaccional, pero en otros motores DDL cierra la transacción activa.`, simp: `Ten cuidado al mezclar cambios de estructura dentro de transacciones.` }
      ],
      exercises: [
        { type: `table`, q: `Completa la definición DDL correcta para la tabla empleados:`, cols: [`Requisito`, `Cláusula DDL`], rows: [
          [`id autoincremental y clave única`, { kind: `select`, opts: [`PRIMARY KEY`, `DEFAULT`, `CHECK`], ans: `PRIMARY KEY` }],
          [`email obligatorio y sin repetidos`, { kind: `select`, opts: [`NOT NULL UNIQUE`, `CHECK (email)`, `DEFAULT NULL`], ans: `NOT NULL UNIQUE` }],
          [`salario mínimo de 500`, { kind: `select`, opts: [`CHECK (salario >= 500)`, `DEFAULT 500`, `UNIQUE`], ans: `CHECK (salario >= 500)` }]
        ], explain: `PRIMARY KEY identifica, NOT NULL UNIQUE exige presencia sin duplicados, CHECK valida reglas numéricas.` },
        { type: `choice`, q: `¿Qué diferencia fundamental hay entre DELETE FROM logs; y DROP TABLE logs;?`, opts: [`Ninguna`, `DELETE borra las filas dejando la tabla; DROP elimina la tabla completa del esquema`, `DROP solo borra las primeras 100 filas`], ans: 1, explain: `DROP destruye tanto los datos como la estructura de la tabla.` },
        { type: `choice`, q: `¿Cuál es el error más peligroso al ejecutar UPDATE o DELETE en producción?`, opts: [`Usar alias`, `Omitir la cláusula WHERE`, `Usar comillas simples`], ans: 1, explain: `Sin WHERE, UPDATE y DELETE modifican o destruyen todas las filas de la tabla.` },
        { type: `table`, q: `Dada la tabla stock(id, cant): [(1, 10), (2, 5)]. Ejecutas: UPDATE stock SET cant = cant + 3 WHERE id = 2; DELETE FROM stock WHERE cant < 8; ¿Cómo queda la tabla?`, cols: [`id`, `cant`], rows: [
          [`1`, { kind: `input`, ans: `10` }],
          [`2`, { kind: `input`, ans: `8` }]
        ], explain: `id=2 pasa de 5 a 8, por lo tanto NO cumple cant < 8 y sobrevive con valor 8.` },
        { type: `choice`, q: `¿Qué hace ON DELETE CASCADE en una clave foránea?`, opts: [`Impide borrar el registro padre`, `Borra automáticamente los registros hijos relacionados al borrar el padre`, `Pone en 0 los campos numéricos`], ans: 1, explain: `CASCADE propaga la eliminación hacia las filas dependientes.` },
        { type: `choice`, q: `¿Qué comando añade una nueva columna llamada 'activo' a la tabla usuarios?`, opts: [`UPDATE TABLE usuarios ADD activo BOOLEAN;`, `ALTER TABLE usuarios ADD COLUMN activo BOOLEAN;`, `CREATE COLUMN activo ON usuarios;`], ans: 1, explain: `ALTER TABLE ... ADD COLUMN modifica la definición de una tabla existente.` },
        { type: `choice`, q: `Si insertas una fila omitiendo una columna definida como INT NOT NULL sin DEFAULT, ¿qué pasa?`, opts: [`Se guarda como 0`, `La base de datos rechaza el INSERT con error de restricción NOT NULL`, `Se ignora la fila`], ans: 1, explain: `NOT NULL exige un valor explícito o un DEFAULT definido.` },
        { type: `table`, q: `Clasifica estas operaciones según afecten datos (DML) o estructura (DDL):`, cols: [`Sentencia`, `Tipo`], rows: [
          [`INSERT INTO ...`, { kind: `select`, opts: [`DDL`, `DML`], ans: `DML` }],
          [`CREATE TABLE ...`, { kind: `select`, opts: [`DDL`, `DML`], ans: `DDL` }],
          [`TRUNCATE TABLE ...`, { kind: `select`, opts: [`DDL`, `DML`], ans: `DDL` }]
        ], explain: `INSERT manipula filas (DML); CREATE y TRUNCATE operan a nivel de definición/estructura de tabla (DDL).` },
        { type: `choice`, q: `¿Para qué sirve RETURNING id al final de un INSERT en PostgreSQL?`, opts: [`Para deshacer el INSERT`, `Para obtener en la misma petición el valor generado del nuevo registro`, `Para insertar en dos tablas`], ans: 1, explain: `Evita consultas adicionales devolviendo las columnas recién insertadas.` }
      ]
    },
    {
      id: 9,
      tier: `Avanzado`,
      title: `Subconsultas y CTEs (WITH)`,
      desc: `Descompón lógica compleja usando subconsultas escalares, IN/EXISTS, subconsultas correlacionadas y Expresiones de Tabla Comunes (CTE y CTE recursivas).`,
      introText: `Una subconsulta es una consulta anidada dentro de otra. Puede devolver un solo valor (escalar), una lista (IN) o una tabla derivada en FROM. Cuando la subconsulta referencia columnas de la consulta externa, se llama correlacionada y conceptualmente se evalúa fila a fila. Para evitar anidamientos ilegibles, las CTEs (WITH nombre AS (...)) permiten definir bloques secuenciales claros e incluso recorrer jerarquías mediante CTE recursivas.`,
      introSql: `WITH ventas_mes AS (\n  SELECT cliente_id, SUM(total) AS ventas\n  FROM pedidos\n  GROUP BY cliente_id\n)\nSELECT c.nombre, v.ventas\nFROM clientes c\nJOIN ventas_mes v ON v.cliente_id = c.id_cliente\nWHERE v.ventas > 5000;`,
      introTable: {
        cols: [`nombre`, `ventas`],
        rows: [[`Empresa Norte`, `8400`], [`Grupo Sur`, `6200`]]
      },
      introExplain: `La CTE ventas_mes calcula el total por cliente como una tabla temporal legible de arriba abajo; luego la consulta principal la une con clientes y filtra > 5000.`,
      levelSpecs: [
        { t: `Subconsulta escalar`, txt: `Si escribes WHERE sueldo > (SELECT AVG(sueldo) FROM empleados), la subconsulta debe devolver __.`, opts: [`una fila y una columna (un valor)`, `toda la tabla`, `mínimo dos columnas`], ans: 0, guide: `Si devolviera más de una fila, el operador > lanzaría error de cardinalidad.`, simp: `No puedes preguntar si tu sueldo es mayor que una lista de 10 promedios; debe ser un solo número.` },
        { t: `Subconsulta con IN`, txt: `Para comprobar si un producto está en una lista generada dinámicamente por otra tabla usamos __.`, opts: [`WHERE id IN (SELECT ...)`, `WHERE id = (SELECT ...)`, `WHERE id > (SELECT ...)`], ans: 0, guide: `IN acepta una columna con múltiples filas.`, simp: `IN espera un listado, = espera un solo dato.` },
        { t: `EXISTS vs IN`, txt: `EXISTS (SELECT 1 FROM pedidos p WHERE p.cid = c.id) se detiene en cuanto encuentra __.`, opts: [`la primera fila coincidente`, `todas las filas`, `el máximo valor`], ans: 0, guide: `EXISTS devuelve TRUE/FALSE por cortocircuito y no sufre el bug de NULL de NOT IN.`, simp: `Es como preguntar "¿hay alguien ahí?": con ver a la primera persona ya sabes que sí.` },
        { t: `Subconsulta correlacionada`, txt: `Una subconsulta correlacionada se distingue porque __.`, opts: [`usa una columna de la consulta exterior`, `siempre lleva UNION`, `no tiene cláusula FROM`], ans: 0, guide: `Ejemplo: productos cuyo precio > promedio de SU propia categoría (p2.cat_id = p.cat_id).`, simp: `La consulta de adentro depende de la fila que la consulta de afuera está mirando en ese instante.` },
        { t: `Tabla derivada en FROM`, txt: `En SELECT * FROM (SELECT id, SUM(x) s FROM t GROUP BY id) sub;, el alias 'sub' es __ en PostgreSQL/MySQL.`, opts: [`obligatorio`, `prohibido`, `opcional siempre`], ans: 0, guide: `Cada tabla derivada en FROM necesita un nombre de alias para referenciarla.`, simp: `A las subconsultas en el FROM siempre hay que bautizarlas con un apodo.` },
        { t: `Ventaja de las CTE (WITH)`, txt: `Una CTE (WITH bloque AS (...)) mejora la legibilidad porque reemplaza subconsultas anidadas por pasos __.`, opts: [`secuenciales de arriba abajo`, `sin cláusula SELECT`, `permanentes en disco`], ans: 0, guide: `Una CTE existe solo durante la ejecución de esa sentencia y puede referenciarse varias veces.`, simp: `Es como dividir una receta gigante en: Paso 1 (salsa), Paso 2 (masa), Paso 3 (hornear).` },
        { t: `Encadenar múltiples CTEs`, txt: `Para definir dos CTEs seguidas en un mismo WITH, las separas con __ sin repetir la palabra WITH.`, opts: [`coma (,)`, `AND`, `WITH de nuevo`], ans: 0, guide: `WITH cte1 AS (...), cte2 AS (SELECT * FROM cte1) SELECT * FROM cte2;`, simp: `Solo se escribe WITH una vez al principio; las demás van separadas por comas.` },
        { t: `Materialización de CTEs`, txt: `Desde PostgreSQL 12, una CTE usada una sola vez se integra en el plan principal igual que una subconsulta salvo que fuerces __.`, opts: [`AS MATERIALIZED`, `AS PERMANENT`, `AS RECURSIVE`], ans: 0, guide: `Esto permite que los filtros externos empujen índices hacia adentro de la CTE.`, simp: `El motor es listo: no crea tablas temporales innecesarias salvo que se lo pidas.` },
        { t: `Anatomía de CTE Recursiva`, txt: `Una CTE recursiva (WITH RECURSIVE) consta de un caso base (ancla) unido por __ a la parte recursiva.`, opts: [`UNION ALL (o UNION)`, `INNER JOIN`, `EXCEPT`], ans: 0, guide: `Recorre árboles como organigramas (gerente → subordinado) o listas de fechas hasta que no haya nuevas filas.`, simp: `Parte 1: el jefe supremo. UNION ALL. Parte 2: busca a quienes dependen del nivel anterior.` },
        { t: `Condición de parada en recursión`, txt: `En una CTE recursiva, el ciclo termina cuando la consulta recursiva __.`, opts: [`no devuelve nuevas filas`, `alcanza 100 columnas`, `encuentra un NULL`], ans: 0, guide: `Si hay ciclos en los datos sin control de profundidad, podría ejecutarse indefinidamente.`, simp: `Cuando llega al último empleado sin subordinados a cargo, se detiene.` }
      ],
      exercises: [
        { type: `choice`, q: `¿Qué error lanza WHERE precio = (SELECT precio FROM productos) si hay 10 productos?`, opts: [`Ninguno, toma el primero`, `Error: la subconsulta escalar devolvió más de una fila`, `Devuelve 0 filas`], ans: 1, explain: `Con =, > o <, la subconsulta debe retornar exactamente un valor.` },
        { type: `choice`, q: `¿Por qué NOT EXISTS suele preferirse sobre NOT IN cuando la subconsulta puede devolver NULL?`, opts: [`Porque NOT IN devuelve 0 filas si existe al menos un NULL en el resultado`, `Porque NOT EXISTS no necesita FROM`, `Porque NOT IN solo funciona con enteros`], ans: 0, explain: `Un único NULL en NOT IN vuelve UNKNOWN toda la comparación; NOT EXISTS evalúa existencia segura.` },
        { type: `table`, q: `Traza esta CTE recursiva: WITH RECURSIVE seq AS (SELECT 1 AS n UNION ALL SELECT n + 2 FROM seq WHERE n < 5) SELECT n FROM seq;`, cols: [`Iteración`, `Valor de n devuelto`], rows: [
          [`Ancla (Base)`, { kind: `input`, ans: `1` }],
          [`Paso recursivo 1`, { kind: `input`, ans: `3` }],
          [`Paso recursivo 2`, { kind: `input`, ans: `5` }]
        ], explain: `Comienza en 1 (<5 → 3), luego 3 (<5 → 5). Como 5 no es < 5, se detiene.` },
        { type: `choice`, q: `¿Cómo defines correctamente dos CTEs seguidas llamadas 'a' y 'b'?`, opts: [`WITH a AS (...), b AS (...) SELECT ...`, `WITH a AS (...) WITH b AS (...) SELECT ...`, `CTE a AS (...); b AS (...)`], ans: 0, explain: `Se usa un único WITH y se separan los bloques por coma.` },
        { type: `table`, q: `Completa esta subconsulta correlacionada para hallar productos más caros que el promedio de SU categoría:`, cols: [`Segmento`, `Código`], rows: [
          [`SELECT p.nombre FROM productos p WHERE p.precio > (`, `—`],
          [`  SELECT AVG(p2.precio) FROM productos p2`, `—`],
          [`  WHERE p2.categoria_id = __`, { kind: `select`, opts: [`p.categoria_id`, `p2.categoria_id`, `AVG(p.precio)`], ans: `p.categoria_id` }],
          [`);`, `—`]
        ], explain: `Comparar p2.categoria_id con p.categoria_id enlaza la subconsulta con cada fila externa.` },
        { type: `choice`, q: `¿Cuánto dura en memoria o disco una CTE definida con WITH?`, opts: [`Para siempre como una vista`, `Solo durante la ejecución de esa única consulta SQL`, `Hasta reiniciar el servidor`], ans: 1, explain: `Las CTEs tienen ámbito de sentencia única.` },
        { type: `choice`, q: `¿Qué ventaja de rendimiento puede tener reescribir una subconsulta escalar correlacionada gigante como JOIN o Window Function?`, opts: [`Evita reevaluar la subconsulta fila por fila en tablas grandes`, `Reduce el tamaño del disco duro`, `Elimina la clave primaria`], ans: 0, explain: `Un JOIN o función de ventana permite escanear la tabla en una sola pasada.` },
        { type: `choice`, q: `En un organigrama jerárquico, ¿qué elemento conecta el ancla con la llamada recursiva en WITH RECURSIVE?`, opts: [`CROSS JOIN`, `UNION ALL`, `HAVING`], ans: 1, explain: `La sintaxis estándar exige UNION o UNION ALL entre el miembro ancla y el recursivo.` },
        { type: `table`, q: `Evalúa la salida de: SELECT nombre FROM prod p WHERE p.precio > (SELECT AVG(precio) FROM prod). Datos: [(A, 10), (B, 20), (C, 30)]:`, cols: [`Producto`, `¿Cumple (> promedio)? (Sí / No)`], rows: [
          [`A (10)`, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }],
          [`B (20)`, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }],
          [`C (30)`, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }]
        ], explain: `El promedio es (10+20+30)/3 = 20. Solo C (30 > 20) es estrictamente mayor.` },
        { type: `choice`, q: `¿Puedes usar una CTE dentro de un DELETE o UPDATE?`, opts: [`Sí, las CTEs pueden anteceder a SELECT, INSERT, UPDATE o DELETE`, `No, solo en SELECT`, `Solo en SQLite 1`], ans: 0, explain: `PostgreSQL y SQL Server permiten CTEs con sentencias de modificación DML.` }
      ]
    },
    {
      id: 10,
      tier: `Avanzado`,
      title: `Funciones de Ventana (Window Functions)`,
      desc: `Calcula rankings (ROW_NUMBER, RANK, DENSE_RANK, NTILE), acumulados móviles y comparaciones temporales (LAG, LEAD) sin colapsar las filas.`,
      introText: `A diferencia de GROUP BY, que colapsa las filas en un resumen, las funciones de ventana calculan sobre un conjunto de filas relacionadas manteniendo intacta cada fila original. Su sintaxis gira en torno a OVER (PARTITION BY grupo ORDER BY orden). Como se evalúan después de WHERE y GROUP BY, para filtrar por el resultado de una función de ventana (ej. Top 3 por categoría) debes envolverla en una CTE o subconsulta.`,
      introSql: `WITH ranking AS (\n  SELECT dept, nombre, salario,\n    DENSE_RANK() OVER (PARTITION BY dept ORDER BY salario DESC) AS pos\n  FROM empleados\n)\nSELECT * FROM ranking WHERE pos <= 2;`,
      introTable: {
        cols: [`dept`, `nombre`, `salario`, `pos`],
        rows: [[`IT`, `Clara`, `5000`, `1`], [`IT`, `Diego`, `4500`, `2`], [`Ventas`, `Eva`, `4200`, `1`]]
      },
      introExplain: `PARTITION BY dept reinicia el ranking en cada departamento; DENSE_RANK ordena sin dejar huecos en empates; la CTE permite filtrar pos <= 2.`,
      levelSpecs: [
        { t: `Window vs GROUP BY`, txt: `Mientras GROUP BY colapsa filas, una función con OVER() __ todas las filas originales.`, opts: [`conserva`, `elimina`, `duplica`], ans: 0, guide: `Puedes ver el detalle de cada empleado junto al promedio de su departamento en la misma fila.`, simp: `GROUP BY aplasta las filas; Window Functions añaden una columna extra sin aplastar nada.` },
        { t: `Cláusula PARTITION BY`, txt: `Dentro de OVER (PARTITION BY categoria ORDER BY precio), PARTITION BY actúa como un __ para la ventana.`, opts: [`agrupador lógico que reinicia el cálculo`, `filtro WHERE`, `límite de filas`], ans: 0, guide: `Si omites PARTITION BY, toda la tabla es una única ventana global.`, simp: `Cada categoría tiene su propia carrera o ranking independiente.` },
        { t: `ROW_NUMBER() vs RANK() vs DENSE_RANK()`, txt: `Ante salarios [5000, 5000, 4000], __ asigna [1, 1, 3] y __ asigna [1, 1, 2].`, opts: [`RANK() / DENSE_RANK()`, `ROW_NUMBER() / RANK()`, `NTILE(3) / RANK()`], ans: 0, guide: `ROW_NUMBER daría [1, 2, 3] sin empates; RANK salta el número 2; DENSE_RANK no deja huecos.`, simp: `En un podio olímpico con dos medallas de oro: RANK pasa al bronce (3º), DENSE_RANK pasa a plata (2º).` },
        { t: `NTILE(N) para cuartiles`, txt: `NTILE(4) OVER (ORDER BY salario) divide las filas ordenadas en 4 __ aproximadamente iguales.`, opts: [`grupos o cuartiles (1 al 4)`, `porcentajes acumulados`, `filas al azar`], ans: 0, guide: `Filtrar WHERE ntile = 4 obtiene el cuartil superior de salarios.`, simp: `Reparte las filas en N cubos numerados del 1 al N.` },
        { t: `Suma acumulada (Running Total)`, txt: `SUM(ventas) OVER (ORDER BY fecha) calcula un total __ día a día.`, opts: [`acumulado progresivo`, `global idéntico en toda la tabla`, `solo del último día`], ans: 0, guide: `Al incluir ORDER BY dentro de OVER(), el marco por defecto va desde el inicio hasta la fila actual.`, simp: `Va sumando cada día al acumulado de los días anteriores.` },
        { t: `LAG() y LEAD() para series temporales`, txt: `Para comparar las ventas de hoy contra las de ayer en la misma fila usamos __; para ver mañana usamos __.`, opts: [`LAG / LEAD`, `LEAD / LAG`, `FIRST_VALUE / NTILE`], ans: 0, guide: `LAG(ventas, 1) mira 1 fila atrás; LEAD(ventas, 1) mira 1 fila adelante.`, simp: `LAG = mirar atrás en el tiempo; LEAD = mirar adelante.` },
        { t: `FIRST_VALUE y LAST_VALUE`, txt: `En LAST_VALUE(precio) OVER (ORDER BY fecha), si no especificas el marco completo, toma solo __.`, opts: [`hasta la fila actual (CURRENT ROW)`, `toda la partición`, `la primera fila`], ans: 0, guide: `Por eso con LAST_VALUE casi siempre debes añadir ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.`, simp: `Por defecto la ventana no mira más allá de la fila actual.` },
        { t: `Marcos de ventana: ROWS vs RANGE`, txt: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW promedia exactamente __ para medias móviles.`, opts: [`las últimas 3 filas físicas`, `los últimos 2 días calendario`, `toda la partición`], ans: 0, guide: `ROWS cuenta número de filas; RANGE agrupa valores iguales en el ORDER BY.`, simp: `Media móvil de 3 filas = actual + 2 anteriores.` },
        { t: `No se pueden filtrar en WHERE`, txt: `SELECT nombre, ROW_NUMBER() OVER (...) rn FROM t WHERE rn = 1 falla porque las ventanas se calculan __.`, opts: [`después de WHERE y GROUP BY`, `antes de FROM`, `después de LIMIT`], ans: 0, guide: `Usa una CTE (WITH) para calcular rn primero y luego filtra WHERE rn = 1 fuera (o QUALIFY en motores modernos).`, simp: `WHERE se ejecuta demasiado pronto; aún no existe la columna de ventana.` },
        { t: `Cláusula WINDOW reutilizable`, txt: `Si usas la misma ventana 3 veces, puedes nombrarla al final con __ w AS (PARTITION BY ...).`, opts: [`WINDOW`, `WITH`, `OVER`], ans: 0, guide: `Evita repetir definiciones largas de OVER (PARTITION BY ... ORDER BY ...).`, simp: `Es un alias para la definición de la ventana.` },
        { t: `Detectar rachas (Islands & Gaps)`, txt: `Restar ROW_NUMBER() a una secuencia de fechas consecutivas produce una __ constante para cada racha continua.`, opts: [`fecha base (grupo de racha)`, `desviación estándar`, `clave foránea`], ans: 0, guide: `Si los días avanzan de 1 en 1 y ROW_NUMBER avanza de 1 en 1, su resta es invariable mientras no haya huecos.`, simp: `Día 10 - 1 = 9, Día 11 - 2 = 9, Día 12 - 3 = 9 → misma racha de 3 días.` }
      ],
      exercises: [
        { type: `table`, q: `Completa los resultados de ROW_NUMBER(), RANK() y DENSE_RANK() para OVER (ORDER BY puntos DESC):`, cols: [`Jugador`, `Puntos`, `ROW_NUMBER`, `RANK`, `DENSE_RANK`], rows: [
          [`Ana`, `100`, { kind: `input`, ans: `1` }, { kind: `input`, ans: `1` }, { kind: `input`, ans: `1` }],
          [`Luis`, `100`, { kind: `input`, ans: `2` }, { kind: `input`, ans: `1` }, { kind: `input`, ans: `1` }],
          [`Eva`, `80`, { kind: `input`, ans: `3` }, { kind: `input`, ans: `3` }, { kind: `input`, ans: `2` }]
        ], explain: `ROW_NUMBER numera 1,2,3; RANK empata en 1,1 y salta a 3; DENSE_RANK empata en 1,1 y sigue en 2.` },
        { type: `table`, q: `Dadas ventas diarias [10, 20, 15], calcula LAG(venta, 1, 0) OVER (ORDER BY dia) y la suma acumulada SUM(venta) OVER (ORDER BY dia):`, cols: [`Día`, `venta`, `LAG(..., 1, 0)`, `SUM acumulada`], rows: [
          [`1`, `10`, { kind: `input`, ans: `0` }, { kind: `input`, ans: `10` }],
          [`2`, `20`, { kind: `input`, ans: `10` }, { kind: `input`, ans: `30` }],
          [`3`, `15`, { kind: `input`, ans: `20` }, { kind: `input`, ans: `45` }]
        ], explain: `El 3er parámetro de LAG es el valor por defecto (0) en la primera fila; la suma va acumulando 10 → 30 → 45.` },
        { type: `choice`, q: `¿Cómo obtienes el empleado con mayor salario de cada departamento usando funciones de ventana?`, opts: [`WHERE ROW_NUMBER() OVER (PARTITION BY dept ORDER BY sal DESC) = 1`, `Calculando rn en una CTE y filtrando WHERE rn = 1 en la consulta externa`, `GROUP BY dept HAVING ROW_NUMBER() = 1`], ans: 1, explain: `En SQL estándar no se puede filtrar una window function directamente en WHERE ni HAVING.` },
        { type: `choice`, q: `¿Qué ocurre si escribes SUM(total) OVER () con los paréntesis vacíos?`, opts: [`Error de sintaxis`, `Devuelve el gran total de toda la tabla repetido en cada fila`, `Solo suma la fila actual`], ans: 1, explain: `OVER () sin PARTITION ni ORDER toma toda la tabla como una única ventana.` },
        { type: `choice`, q: `¿Para qué sirve NTILE(4) OVER (ORDER BY monto)?`, opts: [`Para calcular la raíz cuarta`, `Para dividir las filas ordenadas en 4 segmentos (cuartiles)`, `Para limitar a 4 filas`], ans: 1, explain: `NTILE(N) reparte los registros en N cubos de tamaño similar.` },
        { type: `choice`, q: `¿Qué marco de ventana calcula un promedio móvil de la fila actual más las 2 anteriores?`, opts: [`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`, `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, `RANGE BETWEEN 2 FOLLOWING AND CURRENT ROW`], ans: 0, explain: `2 PRECEDING AND CURRENT ROW abarca exactamente 3 filas.` },
        { type: `table`, q: `Empareja cada función de ventana con su caso de uso:`, cols: [`Caso de uso`, `Función`], rows: [
          [`Obtener el valor del mes siguiente`, { kind: `select`, opts: [`LAG`, `LEAD`, `NTILE`, `DENSE_RANK`], ans: `LEAD` }],
          [`Ranking con empates sin saltos numéricos`, { kind: `select`, opts: [`LAG`, `LEAD`, `NTILE`, `DENSE_RANK`], ans: `DENSE_RANK` }],
          [`Segmentar usuarios en deciles (10 grupos)`, { kind: `select`, opts: [`LAG`, `LEAD`, `NTILE`, `DENSE_RANK`], ans: `NTILE` }]
        ], explain: `LEAD mira hacia adelante, DENSE_RANK no deja huecos y NTILE divide en N cubos.` },
        { type: `choice`, q: `¿En qué momento lógico se evalúan las funciones de ventana?`, opts: [`Antes de FROM`, `Después de WHERE, GROUP BY y HAVING, justo antes de ORDER BY`, `Antes de WHERE`], ans: 1, explain: `Operan sobre el conjunto ya filtrado y agrupado.` },
        { type: `choice`, q: `Para que LAST_VALUE(saldo) OVER (ORDER BY fecha) devuelva realmente el último saldo de toda la serie en cada fila, ¿qué debes añadir?`, opts: [`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`, `DISTINCT`, `GROUP BY fecha`], ans: 0, explain: `El marco predeterminado con ORDER BY solo llega hasta CURRENT ROW.` },
        { type: `choice`, q: `¿Qué diferencia hay entre PARTITION BY y GROUP BY?`, opts: [`Son idénticos`, `GROUP BY reduce filas; PARTITION BY mantiene todas las filas intactas`, `PARTITION BY borra los NULL`], ans: 1, explain: `La preservación del detalle fila por fila es la esencia de las funciones de ventana.` }
      ]
    },
    {
      id: 11,
      tier: `Avanzado`,
      title: `Vistas, Metadatos y Programación en Base de Datos`,
      desc: `Encapsula consultas con Vistas y Vistas Materializadas, consulta el catálogo del sistema (INFORMATION_SCHEMA) y programa Triggers y Stored Procedures.`,
      introText: `Las bases de datos también ejecutan lógica reutilizable. Una Vista (CREATE VIEW) es una consulta guardada que actúa como tabla virtual para simplificar accesos y ocultar columnas sensibles; una Vista Materializada almacena físicamente los resultados y requiere refresco periódico. Además, el estándar INFORMATION_SCHEMA permite inspeccionar metadatos (tablas y columnas), mientras los Procedimientos Almacenados (Stored Procedures), Funciones y Triggers automatizan reglas directamente en el motor.`,
      introSql: `CREATE VIEW clientes_publicos AS\nSELECT id_cliente, nombre, ciudad\nFROM clientes;\n\n-- Consultar metadatos estándar:\nSELECT table_name, column_name, data_type\nFROM information_schema.columns\nWHERE table_name = 'clientes';`,
      introTable: {
        cols: [`Objeto`, `¿Guarda datos propios?`, `Uso principal`],
        rows: [[`VIEW`, `No (virtual)`, `Seguridad y consultas limpias`], [`MATERIALIZED VIEW`, `Sí (snapshot)`, `Reportes analíticos pesados`], [`TRIGGER`, `No (evento)`, `Auditoría automática`]]
      },
      introExplain: `clientes_publicos expone solo columnas seguras ocultando emails o documentos. INFORMATION_SCHEMA permite auditar la estructura de cualquier esquema.`,
      levelSpecs: [
        { t: `Vistas simples (VIEW)`, txt: `Una vista estándar __ datos en disco por sí misma; ejecuta su SELECT cada vez que la consultas.`, opts: [`no almacena`, `duplica`, `comprime`], ans: 0, guide: `Siempre refleja los datos más recientes de las tablas subyacentes.`, simp: `Es como una ventana de cristal hacia una consulta guardada.` },
        { t: `Vistas para seguridad`, txt: `Puedes otorgar acceso a una vista de empleados sin salario mientras __ el acceso directo a la tabla base.`, opts: [`restringes`, `duplicas`, `borras`], ans: 0, guide: `Así ocultas columnas confidenciales (ej. sueldos o cédulas) a ciertos roles.`, simp: `Muestras solo las columnas permitidas como un escaparate.` },
        { t: `Actualizar datos a través de vistas`, txt: `Una vista es actualizable (INSERT/UPDATE) únicamente si consulta __ y sin agregaciones ni DISTINCT.`, opts: [`una sola tabla sin expresiones complejas`, `múltiples JOIN y GROUP BY`, `funciones de ventana`], ans: 0, guide: `Si hay SUM() o DISTINCT, el motor no sabe a qué fila real dirigir el cambio.`, simp: `Solo puedes editar a través de una vista si cada fila corresponde 1 a 1 con la tabla original.` },
        { t: `Vistas Materializadas`, txt: `Una vista materializada SÍ guarda el resultado en disco, por lo que requiere ejecutarse __ para ver datos nuevos.`, opts: [`REFRESH MATERIALIZED VIEW`, `ALTER TABLE`, `TRUNCATE`], ans: 0, guide: `Ideal para dashboards lentos que pueden tolerar datos de hace unos minutos u horas.`, simp: `Es una foto instantánea guardada en disco: muy rápida de leer, pero hay que volver a tomar la foto.` },
        { t: `Catálogo de Metadatos`, txt: `Para listar programáticamente todas las columnas de tus tablas de forma estándar consultas __.`, opts: [`INFORMATION_SCHEMA.COLUMNS`, `SELECT * FROM METADATA`, `SHOW ALL`], ans: 0, guide: `INFORMATION_SCHEMA funciona en PostgreSQL, MySQL y SQL Server.`, simp: `Es la tabla donde la base de datos guarda la descripción de sus propias tablas.` },
        { t: `Stored Procedures`, txt: `Un Procedimiento Almacenado (CREATE PROCEDURE) encapsula múltiples pasos SQL con __ y puede llamarse con CALL.`, opts: [`parámetros de entrada/salida`, `sin argumentos`, `solo DML de lectura`], ans: 0, guide: `Reduce viajes de red entre aplicación y servidor y centraliza lógica transaccional.`, simp: `Es como una función guardada dentro de la propia base de datos.` },
        { t: `Funciones definidas por usuario (UDF)`, txt: `A diferencia de un Procedure, una Función (CREATE FUNCTION) devuelve un valor y puede usarse dentro de __.`, opts: [`una cláusula SELECT o WHERE`, `solo líneas de comandos`, `ninguna consulta`], ans: 0, guide: `Las funciones puras también permiten crear índices funcionales.`, simp: `Una función se comporta como UPPER() o ROUND(), pero escrita por ti.` },
        { t: `Triggers (Disparadores)`, txt: `Un TRIGGER se ejecuta __ ante un evento INSERT, UPDATE o DELETE sobre una tabla.`, opts: [`automáticamente`, `solo si el usuario llama a CALL`, `una vez al mes`], ans: 0, guide: `Muy común para rellenar tablas de auditoría (quién cambió qué y cuándo).`, simp: `Es una alarma conectada a la tabla: al tocar una fila, dispara una acción.` },
        { t: `BEFORE vs AFTER Trigger`, txt: `Si un trigger debe modificar o validar un valor antes de grabarlo en disco, debe definirse como __.`, opts: [`BEFORE`, `AFTER`, `INSTEAD`], ans: 0, guide: `AFTER es ideal para registrar auditoría una vez confirmado que el cambio no violó restricciones.`, simp: `BEFORE revisa o corrige antes de guardar; AFTER reacciona cuando ya se guardó.` },
        { t: `Cuidado con excesos de Triggers`, txt: `Abusar de triggers ocultos dificulta la depuración y puede degradar la velocidad de __ masivos.`, opts: [`INSERT / UPDATE`, `SELECT`, `CREATE VIEW`], ans: 0, guide: `Cada fila modificada ejecuta el trigger (FOR EACH ROW), multiplicando latencia.`, simp: `Si metes 10.000 filas y tienes 5 triggers pesados, se disparan 50.000 acciones.` }
      ],
      exercises: [
        { type: `table`, q: `Compara Vistas normales vs Vistas Materializadas:`, cols: [`Característica`, `VIEW normal`, `MATERIALIZED VIEW`], rows: [
          [`¿Almacena datos físicos en disco?`, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }],
          [`¿Muestra cambios al instante sin refrescar?`, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }]
        ], explain: `VIEW es una consulta en vivo sin almacenamiento; MATERIALIZED VIEW guarda un snapshot que exige REFRESH.` },
        { type: `choice`, q: `¿Qué vista del sistema estándar consultarías para descubrir qué columnas tienen tipo VARCHAR?`, opts: [`information_schema.columns`, `sys.passwords`, `pg_views_only`], ans: 0, explain: `information_schema.columns describe tablas, columnas y tipos de datos.` },
        { type: `choice`, q: `¿Cuál de estas vistas NO permite ejecutar UPDATE sobre ella?`, opts: [`SELECT id, nombre FROM clientes`, `SELECT categoria, SUM(precio) FROM productos GROUP BY categoria`, `SELECT id, email FROM usuarios WHERE activo = true`], ans: 1, explain: `Las vistas con GROUP BY o agregaciones no son actualizables directamente.` },
        { type: `choice`, q: `¿Qué objeto SQL se dispara automáticamente tras un DELETE para guardar un registro en una tabla historial?`, opts: [`Un Trigger AFTER DELETE`, `Un Índice B-Tree`, `Una Vista Materializada`], ans: 0, explain: `Los triggers reaccionan a eventos DML de forma automática.` },
        { type: `table`, q: `Asocia cada concepto de programación en BD con su instrucción o propósito:`, cols: [`Concepto`, `Uso / Sentencia`], rows: [
          [`Stored Procedure`, { kind: `select`, opts: [`Se invoca con CALL`, `Se usa dentro de SELECT`, `Se dispara solo al insertar`], ans: `Se invoca con CALL` }],
          [`Función (UDF)`, { kind: `select`, opts: [`Se invoca con CALL`, `Se usa dentro de SELECT`, `Se dispara solo al insertar`], ans: `Se usa dentro de SELECT` }],
          [`Trigger`, { kind: `select`, opts: [`Se invoca con CALL`, `Se usa dentro de SELECT`, `Se dispara solo al insertar`], ans: `Se dispara solo al insertar` }]
        ], explain: `Procedures usan CALL, UDFs retornan valores dentro de queries y Triggers reaccionan a eventos.` },
        { type: `choice`, q: `¿Por qué usarías CREATE OR REPLACE VIEW en lugar de borrarla y crearla manualmente?`, opts: [`Para conservar permisos asignados mientras actualizas la definición`, `Para convertirla en tabla física`, `Para acelerar el disco`], ans: 0, explain: `Reemplazar evita perder los privilegios GRANT ligados al objeto.` },
        { type: `choice`, q: `¿Cuándo conviene usar un BEFORE INSERT trigger?`, opts: [`Para normalizar/validar un campo (ej. pasar código a mayúsculas) antes de escribirlo`, `Para enviar un correo externo tras confirmar`, `Para crear una tabla nueva`], ans: 0, explain: `BEFORE permite modificar la fila entrante (NEW.campo) antes de persistirla.` },
        { type: `choice`, q: `¿Cuál es una desventaja de abusar de triggers en cascada?`, opts: [`Imposibilita usar SELECT`, `Oculta lógica de negocio generando efectos secundarios difíciles de rastrear`, `Borra los índices`], ans: 1, explain: `La lógica implícita encadenada complica el mantenimiento y las pruebas.` }
      ]
    },
    {
      id: 12,
      tier: `Experto`,
      title: `Transacciones, Propiedades ACID y Concurrencia`,
      desc: `Garantiza integridad ante fallos y usuarios simultáneos con BEGIN/COMMIT/ROLLBACK, propiedades ACID, niveles de aislamiento y bloqueos.`,
      introText: `Una transacción agrupa varias lecturas y escrituras en una unidad atómica de todo-o-nada (ejemplo canónico: transferencia bancaria entre dos cuentas). Sus cuatro garantías ACID son Atomicidad, Consistencia, Aislamiento y Durabilidad. Cuando múltiples usuarios operan a la vez, los niveles de aislamiento (Read Uncommitted, Read Committed, Repeatable Read, Serializable) equilibran rendimiento frente a anomalías de concurrencia como Dirty Reads o Phantom Reads.`,
      introSql: `BEGIN;\nUPDATE cuentas SET saldo = saldo - 200 WHERE id = 1;\nSAVEPOINT tras_debito;\nUPDATE cuentas SET saldo = saldo + 200 WHERE id = 2;\n-- Si falla algún paso: ROLLBACK;\nCOMMIT;`,
      introTable: {
        cols: [`Propiedad`, `Significado`, `Ejemplo práctico`],
        rows: [[`Atomicidad`, `Todo o nada`, `Débito y crédito ocurren juntos o ninguno`], [`Consistencia`, `Reglas válidas`, `No permite saldo negativo si hay CHECK`], [`Aislamiento`, `Sin interferencia`, `Dos compras simultáneas no venden el último asiento`], [`Durabilidad`, `Persistencia`, `Tras COMMIT sobrevive a un apagón`]]
      },
      introExplain: `BEGIN inicia la transacción; SAVEPOINT crea un punto de retorno parcial; COMMIT vuelve los cambios permanentes.`,
      levelSpecs: [
        { t: `Atomicidad (Todo o nada)`, txt: `Si tras restar $200 de la cuenta A se cae el servidor antes de sumar a B, la Atomicidad garantiza un __.`, opts: [`ROLLBACK automático`, `COMMIT parcial`, `saldo duplicado`], ans: 0, guide: `Nunca queda dinero debitado sin haberse acreditado.`, simp: `O se completan todos los pasos de la operación, o se deshace todo como si nada hubiera pasado.` },
        { t: `Consistencia y Durabilidad`, txt: `La __ asegura que toda transacción respeta las restricciones (FK, CHECK), y la __ que tras COMMIT sobrevive a caídas.`, opts: [`Consistencia / Durabilidad`, `Durabilidad / Atomicidad`, `Aislamiento / Consistencia`], ans: 0, guide: `Los logs WAL (Write-Ahead Logging) garantizan durabilidad tras el COMMIT.`, simp: `Consistencia = datos válidos según las reglas; Durabilidad = grabado a fuego tras confirmar.` },
        { t: `Control manual: BEGIN, COMMIT, ROLLBACK`, txt: `Para cancelar todos los cambios hechos desde el último BEGIN ejecutas __.`, opts: [`ROLLBACK`, `DROP TRANSACTION`, `TRUNCATE`], ans: 0, guide: `COMMIT los hace visibles y permanentes para el resto de sesiones.`, simp: `ROLLBACK es el botón de "Cancelar y dejar todo como estaba".` },
        { t: `SAVEPOINT (Retroceso parcial)`, txt: `ROLLBACK TO mi_punto deshace únicamente los cambios ocurridos __ ese savepoint.`, opts: [`después de`, `antes de`, `fuera de`], ans: 0, guide: `Mantiene intacto el trabajo previo dentro de la misma transacción.`, simp: `Es como guardar partida en un videojuego para reintentar solo el último tramo.` },
        { t: `Anomalía: Dirty Read (Lectura sucia)`, txt: `Ocurre cuando la transacción B lee datos modificados por A que todavía __.`, opts: [`no han hecho COMMIT (y podrían sufrir ROLLBACK)`, `fueron borrados hace un año`, `tienen índice`], ans: 0, guide: `Solo ocurre en el nivel más laxo (Read Uncommitted).`, simp: `Lees un borrador que la otra persona aún puede borrar.` },
        { t: `Non-Repeatable Read vs Phantom Read`, txt: `Si en una misma transacción lees dos veces una consulta de rango y aparecen filas nuevas insertadas por otro, es un __.`, opts: [`Phantom Read (lectura fantasma)`, `Dirty Read`, `Deadlock`], ans: 0, guide: `Non-repeatable ocurre al cambiar una fila existente; Phantom al aparecer/desaparecer filas nuevas.`, simp: `El fantasma aparece cuando vuelves a contar y hay un registro nuevo que antes no estaba.` },
        { t: `Niveles de aislamiento SQL`, txt: `El nivel más estricto del estándar que evita todas las anomalías de concurrencia es __.`, opts: [`SERIALIZABLE`, `READ UNCOMMITTED`, `READ COMMITTED`], ans: 0, guide: `Read Committed es el valor por defecto en PostgreSQL; Repeatable Read en MySQL InnoDB.`, simp: `A mayor aislamiento, mayor seguridad y menor concurrencia simultánea.` },
        { t: `MVCC (Multi-Version Concurrency Control)`, txt: `Gracias a MVCC en motores modernos, los lectores ven un snapshot consistente y nunca __ a los escritores.`, opts: [`bloquean`, `duplican`, `borran`], ans: 0, guide: `Cada transacción ve versiones consistentes de las filas según su marca temporal.`, simp: `Los lectores leen una foto estable mientras los escritores editan una versión nueva.` },
        { t: `Bloqueos pesimistas (SELECT FOR UPDATE)`, txt: `Para reservar el último asiento de un vuelo evitando que dos usuarios lo compren a la vez, se usa __.`, opts: [`SELECT ... FOR UPDATE`, `SELECT DISTINCT`, `READ UNCOMMITTED`], ans: 0, guide: `Bloquea la fila leída hasta que tu transacción haga COMMIT o ROLLBACK.`, simp: `Pone un candado exclusivo sobre ese asiento mientras pagas.` },
        { t: `Deadlock (Abrazo mortal)`, txt: `Ocurre un deadlock cuando T1 espera un bloqueo de T2 y T2 espera uno de T1; el motor lo resuelve __.`, opts: [`abortando (ROLLBACK) una de las dos transacciones`, `reiniciando el servidor`, `ignorando el bloqueo`], ans: 0, guide: `Para prevenir deadlocks, adquiere bloqueos siempre en el mismo orden (ej. id menor primero).`, simp: `Dos coches frente a frente en un puente estrecho: el motor hace retroceder a uno.` }
      ],
      exercises: [
        { type: `table`, q: `Relaciona cada letra de ACID con su definición exacta:`, cols: [`Propiedad`, `Garantía`], rows: [
          [`A — Atomicidad`, { kind: `select`, opts: [`Todo o nada`, `Respeta FK y CHECK`, `Sin interferencia concurrente`, `Persiste tras caída`], ans: `Todo o nada` }],
          [`C — Consistencia`, { kind: `select`, opts: [`Todo o nada`, `Respeta FK y CHECK`, `Sin interferencia concurrente`, `Persiste tras caída`], ans: `Respeta FK y CHECK` }],
          [`I — Aislamiento`, { kind: `select`, opts: [`Todo o nada`, `Respeta FK y CHECK`, `Sin interferencia concurrente`, `Persiste tras caída`], ans: `Sin interferencia concurrente` }],
          [`D — Durabilidad`, { kind: `select`, opts: [`Todo o nada`, `Respeta FK y CHECK`, `Sin interferencia concurrente`, `Persiste tras caída`], ans: `Persiste tras caída` }]
        ], explain: `Las cuatro garantías ACID protegen las transacciones frente a errores, concurrencia y caídas.` },
        { type: `table`, q: `Traza el saldo final tras ejecutar: BEGIN; UPDATE c SET saldo = 500; SAVEPOINT p1; UPDATE c SET saldo = 100; ROLLBACK TO p1; COMMIT;`, cols: [`Momento`, `Valor de saldo`], rows: [
          [`En SAVEPOINT p1`, { kind: `input`, ans: `500` }],
          [`Tras ROLLBACK TO p1 y COMMIT`, { kind: `input`, ans: `500` }]
        ], explain: `ROLLBACK TO p1 revierte el saldo=100 volviendo a 500, y COMMIT confirma ese 500.` },
        { type: `choice`, q: `¿Qué anomalía permite leer datos aún no confirmados (uncommitted) de otra transacción?`, opts: [`Phantom Read`, `Dirty Read`, `Deadlock`], ans: 1, explain: `Dirty Read lee cambios temporales que podrían revertirse.` },
        { type: `choice`, q: `En un sistema de reservas de entradas, ¿qué instrucción bloquea la fila seleccionada hasta terminar la compra?`, opts: [`SELECT * FROM asientos WHERE id=5 FOR UPDATE`, `SELECT DISTINCT * FROM asientos`, `SAVEPOINT asiento`], ans: 0, explain: `FOR UPDATE adquiere un bloqueo de fila exclusivo durante la transacción.` },
        { type: `choice`, q: `¿Qué hace el motor cuando detecta un Deadlock entre dos transacciones?`, opts: [`Las deja esperando infinitamente`, `Elige una víctima, la aborta con ROLLBACK y deja avanzar a la otra`, `Hace COMMIT forzado de ambas`], ans: 1, explain: `El detector de deadlocks aborta una transacción para desbloquear el sistema.` },
        { type: `choice`, q: `¿Cuál es la gran ventaja de MVCC (Control de Concurrencia Multiversión)?`, opts: [`Elimina las claves foráneas`, `Los lectores no bloquean a los escritores ni los escritores a los lectores`, `Permite escribir sin discos`], ans: 1, explain: `Cada sesión lee su snapshot consistente sin esperas por lecturas.` },
        { type: `choice`, q: `¿Qué nivel de aislamiento previene Dirty Reads, Non-Repeatable Reads y Phantom Reads?`, opts: [`Read Uncommitted`, `Read Committed`, `Serializable`], ans: 2, explain: `Serializable ofrece el aislamiento equivalente a ejecución secuencial.` },
        { type: `choice`, q: `Para evitar deadlocks cuando dos procesos transfieren dinero entre cuenta A y cuenta B en sentidos opuestos, ¿qué buena práctica se aplica?`, opts: [`Bloquear siempre las cuentas ordenadas por su ID de menor a mayor`, `No usar transacciones`, `Usar TRUNCATE`], ans: 0, explain: `Adquirir bloqueos en orden canónico elimina la espera circular.` }
      ]
    },
    {
      id: 13,
      tier: `Experto`,
      title: `Índices, Planes de Ejecución y Optimización`,
      desc: `Acelera consultas con índices B-Tree y compuestos, analiza planes con EXPLAIN ANALYZE y evita errores clásicos que inutilizan índices.`,
      introText: `Al insertar una fila, la tabla no se guarda ordenada; sin índices, el motor debe realizar un Sequential Scan (leer cada fila de la tabla). Un índice B-Tree mantiene una estructura ordenada por la columna clave para localizar registros en milisegundos. Con EXPLAIN ANALYZE puedes inspeccionar el plan real del motor (Seq Scan vs Index Scan, costos y tiempos) y detectar cuellos de botella como funciones sobre columnas indexadas o columnas en el orden incorrecto.`,
      introSql: `CREATE INDEX idx_pedidos_cliente_fecha\nON pedidos (cliente_id, fecha DESC);\n\nEXPLAIN ANALYZE\nSELECT id_pedido, total FROM pedidos\nWHERE cliente_id = 42 AND fecha >= '2026-01-01';`,
      introTable: {
        cols: [`Operación en Plan`, `Significado`, `Cuándo preocupa`],
        rows: [[`Seq Scan`, `Lee toda la tabla fila a fila`, `Tablas grandes buscando pocas filas`], [`Index Scan`, `Usa B-Tree + busca en tabla`, `Casi siempre óptimo en alta selectividad`], [`Index Only Scan`, `Responde solo desde el índice`, `Máxima velocidad (covering index)`]]
      },
      introExplain: `El índice compuesto (cliente_id, fecha) sirve para búsquedas por cliente_id solo o por ambos; pero NO ayuda a una búsqueda que filtre únicamente por fecha (regla del prefijo izquierdo).`,
      levelSpecs: [
        { t: `¿Qué es un índice B-Tree?`, txt: `Un índice B-Tree funciona como el __ de un libro para saltar directo a las páginas correctas.`, opts: [`índice alfabético / temático`, `prólogo`, `resumen final`], ans: 0, guide: `Convierte búsquedas lineales O(N) en logarítmicas O(log N).`, simp: `Sin índice tendrías que leer el libro página por página desde la 1.` },
        { t: `Costo oculto de los índices`, txt: `Tener 15 índices en una tabla acelera los SELECT pero hace más lentos los __.`, opts: [`INSERT, UPDATE y DELETE`, `GROUP BY`, `EXPLAIN`], ans: 0, guide: `Cada escritura debe actualizar la tabla y todos sus índices además de consumir espacio.`, simp: `Cada vez que añades una página al libro, debes actualizar todos los índices.` },
        { t: `Regla del prefijo izquierdo`, txt: `Un índice compuesto en (col_1, col_2) ayuda si filtras por col_1, o por col_1 y col_2, pero NO si filtras solo por __.`, opts: [`col_2`, `col_1`, `PRIMARY KEY`], ans: 0, guide: `Principio fundamental de optimización: pon primero la columna de igualdad más selectiva.`, simp: `En un directorio ordenado por (Apellido, Nombre), buscar solo por Nombre no te deja aprovechar el orden.` },
        { t: `SARGabilidad (No envolver columnas)`, txt: `Escribir WHERE YEAR(fecha) = 2026 suele __ el índice sobre fecha; es mejor usar un rango >= y <.`, opts: [`inutilizar`, `acelerar el doble`, `comprimir`], ans: 0, guide: `Aplicar una función sobre la columna impide buscar en el árbol B-Tree directamente.`, simp: `Si disfrazas la columna con una función, el índice ya no la reconoce.` },
        { t: `Wildcard al inicio en LIKE`, txt: `WHERE nombre LIKE '%ana' __ usar un B-Tree estándar porque el prefijo es desconocido.`, opts: [`no puede`, `siempre logra`, `duplica la velocidad al`], ans: 0, guide: `LIKE 'ana%' sí usa B-Tree; para búsquedas '%ana%' se requieren índices trigram (GIN) o Full-Text.`, simp: `No puedes buscar en un diccionario palabras que terminan en "ción" usando el orden alfabético inicial.` },
        { t: `EXPLAIN vs EXPLAIN ANALYZE`, txt: `EXPLAIN muestra el plan estimado, mientras EXPLAIN ANALYZE __ la consulta midiendo tiempos y filas reales.`, opts: [`ejecuta realmente`, `simula sin ejecutar`, `crea índices`], ans: 0, guide: `Cuidado al usar EXPLAIN ANALYZE con UPDATE/DELETE: ¡envuélvelo en BEGIN ... ROLLBACK!`, simp: `EXPLAIN es el mapa teórico; ANALYZE es recorrer la ruta con cronómetro.` },
        { t: `Selectividad y Seq Scan`, txt: `Si una consulta lee el 80% de las filas de la tabla, el optimizador preferirá __ en lugar de Index Scan.`, opts: [`Seq Scan (lectura secuencial)`, `Full Outer Join`, `Trigger`], ans: 0, guide: `Saltar continuamente entre índice y tabla para casi todas las filas es más lento que leer seguido.`, simp: `Si vas a leer casi todo el libro, es más rápido leerlo de corrido que ir al índice en cada frase.` },
        { t: `Covering Index (INCLUDE)`, txt: `Un índice que contiene todas las columnas pedidas por SELECT logra un __ sin tocar la tabla principal.`, opts: [`Index Only Scan`, `Seq Scan`, `Hash Join`], ans: 0, guide: `En PostgreSQL/SQL Server se usa CREATE INDEX ... ON t(a) INCLUDE (b).`, simp: `La respuesta ya viene escrita en el propio índice sin tener que abrir la página.` },
        { t: `Índices Parciales`, txt: `Si el 99% de tus pedidos están completados y solo consultas los pendientes, conviene crear un índice con __.`, opts: [`WHERE estado = 'pendiente'`, `FULL OUTER`, `DISTINCT`], ans: 0, guide: `Un índice parcial ocupa una fracción mínima de espacio y se mantiene ultrarrápido.`, simp: `Indexa solo el 1% activo que realmente buscas.` },
        { t: `Estadísticas desactualizadas`, txt: `Tras cargar millones de filas nuevas, conviene ejecutar __ para que el optimizador elija bien sus planes.`, opts: [`ANALYZE (actualizar estadísticas)`, `TRUNCATE`, `REVOKE`], ans: 0, guide: `El optimizador estima costos usando histogramas de distribución; si están viejos, elige mal.`, simp: `Es darle al GPS el reporte actualizado del tráfico.` }
      ],
      exercises: [
        { type: `table`, q: `Tienes el índice CREATE INDEX idx_a_b ON ventas (pais, fecha). Evalúa si el índice ayuda directamente:`, cols: [`Cláusula WHERE`, `¿Aprovecha el índice?`], rows: [
          [`WHERE pais = 'ES' AND fecha >= '2026-01-01'`, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }],
          [`WHERE pais = 'MX'`, { kind: `select`, opts: [`Sí`, `No`], ans: `Sí` }],
          [`WHERE fecha = '2026-03-01'`, { kind: `select`, opts: [`Sí`, `No`], ans: `No` }]
        ], explain: `Por la regla del prefijo izquierdo, pais debe estar presente para aprovechar idx(pais, fecha).` },
        { type: `choice`, q: `¿Cuál de estas condiciones rompe el uso de un índice B-Tree en la columna 'email'?`, opts: [`WHERE email = 'ana@mail.com'`, `WHERE email LIKE 'ana%'`, `WHERE LOWER(email) = 'ana@mail.com' (sin índice funcional)`], ans: 2, explain: `Envolver la columna en LOWER() impide usar un índice estándar sobre email.` },
        { type: `choice`, q: `¿Por qué NO deberías indexar todas las columnas de una tabla muy transaccional?`, opts: [`Porque SELECT da error`, `Porque cada INSERT, UPDATE y DELETE debe actualizar todos los índices, degradando escrituras`, `Porque los índices borran los NULL`], ans: 1, explain: `Los índices aceleran lecturas a costa de almacenamiento y latencia en escrituras.` },
        { type: `choice`, q: `¿Cómo reescribirías WHERE YEAR(fecha_registro) = 2026 para que SÍ use el índice en fecha_registro?`, opts: [`WHERE fecha_registro >= '2026-01-01' AND fecha_registro < '2027-01-01'`, `WHERE CAST(fecha_registro AS TEXT) LIKE '2026%'`, `WHERE EXTRACT(YEAR FROM fecha_registro) = 2026`], ans: 0, explain: `Dejar la columna desnuda a la izquierda de >= y < permite hacer Index Range Scan.` },
        { type: `table`, q: `Empareja cada término del plan de ejecución con su significado:`, cols: [`Término`, `Significado`], rows: [
          [`Seq Scan`, { kind: `select`, opts: [`Lee toda la tabla`, `Lee índice + filas`, `Responde solo desde el índice`], ans: `Lee toda la tabla` }],
          [`Index Scan`, { kind: `select`, opts: [`Lee toda la tabla`, `Lee índice + filas`, `Responde solo desde el índice`], ans: `Lee índice + filas` }],
          [`Index Only Scan`, { kind: `select`, opts: [`Lee toda la tabla`, `Lee índice + filas`, `Responde solo desde el índice`], ans: `Responde solo desde el índice` }]
        ], explain: `Seq Scan recorre toda la tabla; Index Scan consulta índice y tabla; Index Only Scan evita tocar la tabla.` },
        { type: `choice`, q: `¿Qué riesgo debes recordar al ejecutar EXPLAIN ANALYZE DELETE FROM tabla;?`, opts: [`No hace nada`, `Realmente ejecuta el DELETE y borra los datos si no está dentro de un ROLLBACK`, `Solo muestra la estimación sin ejecutar`], ans: 1, explain: `ANALYZE ejecuta la sentencia para medir tiempos reales.` },
        { type: `choice`, q: `¿Qué tipo de patrón LIKE inutiliza un índice B-Tree estándar?`, opts: [`LIKE 'abc%'`, `LIKE '%abc'`, `= 'abc'`], ans: 1, explain: `El comodín al principio ('%abc') impide buscar por orden alfabético en B-Tree.` },
        { type: `choice`, q: `¿Cuándo es preferible un índice parcial (WHERE activo = true)?`, opts: [`Cuando solo una pequeña porción de filas son activas y casi todas tus consultas filtran por activo = true`, `Cuando necesitas ordenar todo el historial`, `Nunca`], ans: 0, explain: `Reduce drásticamente el tamaño del índice y el costo de mantenimiento.` },
        { type: `choice`, q: `¿Para qué sirve usar ORDER BY o DISTINCT solo cuando realmente es necesario?`, opts: [`Porque pueden exigir operaciones costosas de ordenación o hash en memoria/disco`, `Porque están prohibidos en SQL`, `Porque duplican registros`], ans: 0, explain: `Ordenar y deduplicar innecesariamente desperdicia CPU y memoria.` }
      ]
    },
    {
      id: 14,
      tier: `Experto`,
      title: `Administración (DCL), Hardening y Seguridad (SQL Injection)`,
      desc: `Gestiona privilegios con GRANT/REVOKE bajo el principio de mínimo privilegio y blinda aplicaciones contra SQL Injection con consultas parametrizadas.`,
      introText: `La etapa final asegura el sistema en producción. Con DCL (GRANT y REVOKE) aplicas el principio de mínimo privilegio: cada aplicación o analista recibe únicamente los permisos estrictamente necesarios sobre esquemas o vistas específicas, nunca superusuario. En seguridad aplicativa, la vulnerabilidad crítica es la Inyección SQL (SQLi), que ocurre al concatenar texto del usuario directamente en una query. La defensa definitiva son las Consultas Parametrizadas (Prepared Statements).`,
      introSql: `-- DCL: Principio de mínimo privilegio\nCREATE ROLE app_lectura;\nGRANT SELECT ON clientes_publicos TO app_lectura;\nREVOKE DELETE ON clientes FROM app_lectura;\n\n-- Defensa SQLi (Prepared Statement seguro):\nPREPARE buscar_usr (TEXT) AS\n  SELECT id, nombre FROM usuarios WHERE email = $1;`,
      introTable: {
        cols: [`Práctica`, `Riesgo / Beneficio`, `Nivel`],
        rows: [[`Concatenar strings en SQL`, `Permite inyección (' OR '1'='1)`, `Crítico (Prohibido)`], [`Prepared Statements ($1 / ?)`, `Separa código SQL de datos`, `Defensa Estándar`], [`Mínimo Privilegio (GRANT)`, `Limita impacto ante brecha`, `Hardening Obligatorio`]]
      },
      introExplain: `Al separar el código SQL de los parámetros ($1 o ?), cualquier intento malicioso de cerrar comillas es tratado como texto inofensivo, nunca como comando ejecutable.`,
      levelSpecs: [
        { t: `Principio de mínimo privilegio`, txt: `La aplicación web que solo muestra productos debería conectarse con un usuario que tenga __ y NO rol de administrador.`, opts: [`permisos limitados (ej. solo SELECT/INSERT necesarios)`, `SUPERUSER completo`, `GRANT ALL ON *.*`], ans: 0, guide: `Si comprometen la app, el atacante no podrá ejecutar DROP TABLE ni leer otras bases.`, simp: `No le des la llave maestra del edificio a quien solo reparte correo en la recepción.` },
        { t: `Comando GRANT`, txt: `Para dar permiso de solo lectura sobre la tabla ventas al rol analista escribes: __ SELECT ON ventas TO analista;`, opts: [`GRANT`, `ALLOW`, `PERMIT`], ans: 0, guide: `GRANT asigna permisos granulares (SELECT, INSERT, UPDATE, EXECUTE) sobre tablas, vistas o esquemas.`, simp: `GRANT = otorgar permiso.` },
        { t: `Comando REVOKE`, txt: `Si un usuario cambia de área y debes retirarle el permiso de borrado usas: __ DELETE ON ventas FROM usuario;`, opts: [`REVOKE`, `DENY`, `DROP`], ans: 0, guide: `Auditar periódicamente permisos con REVOKE mantiene el sistema endurecido (hardening).`, simp: `REVOKE = quitar permiso.` },
        { t: `¿Qué es SQL Injection (SQLi)?`, txt: `SQL Injection ocurre cuando una aplicación __ directamente la entrada del usuario dentro de la cadena SQL.`, opts: [`concatena`, `parametriza`, `cifra`], ans: 0, guide: `El atacante introduce sintaxis SQL (' OR 1=1 --) alterando la lógica de tu consulta.`, simp: `Si metes texto del usuario sin aislar en tu orden SQL, el usuario puede escribir nuevas órdenes.` },
        { t: `Anatomía de un ataque clásico`, txt: `En SELECT * FROM usr WHERE user = '' + input, si input es "' OR '1'='1", la condición siempre evalúa a __.`, opts: [`TRUE (devuelve todos los usuarios)`, `FALSE`, `error de red`], ans: 0, guide: `Permite saltarse autenticaciones o extraer tablas enteras mediante UNION SELECT.`, simp: `Cierra la comilla y añade "o 1=1", haciendo que toda la tabla pase el filtro.` },
        { t: `Defensa definitiva: Prepared Statements`, txt: `Las consultas parametrizadas (Prepared Statements) previenen SQLi porque __.`, opts: [`separan completamente la estructura SQL de los valores de entrada`, `filtran solo la palabra SELECT`, `ocultan la base tras un firewall`], ans: 0, guide: `El motor compila el plan SQL con marcadores (?, $1) y trata el parámetro estrictamente como dato literal.`, simp: `El molde SQL ya está horneado; lo que manda el usuario entra solo como relleno, nunca cambia el molde.` },
        { t: `Por qué fallan las listas negras`, txt: `Intentar bloquear SQLi simplemente borrando palabras como 'SELECT' o '--' es insuficiente porque __.`, opts: [`se pueden evadir con variaciones, codificaciones o comentarios`, `borran los índices`, `desactivan ACID`], ans: 0, guide: `Nunca confíes en sanitización manual de strings para SQL; parametriza siempre.`, simp: `Es un juego del gato y el ratón perdido de antemano.` },
        { t: `Seguridad en SQL dinámico`, txt: `Para nombres de tablas o columnas dinámicas (que no aceptan parámetros $1) debes validar contra __.`, opts: [`una lista blanca (allowlist) estricta`, `un parámetro BETWEEN`, `un trigger`], ans: 0, guide: `Ej: si orden = 'precio' o 'nombre' permitido, úsalo; si no, rechaza la petición.`, simp: `Si el parámetro es para elegir qué columna ordenar, usa un menú cerrado de opciones válidas.` },
        { t: `Cifrado y datos sensibles`, txt: `Las contraseñas jamás deben guardarse en texto plano ni cifrado reversible; deben almacenarse con __.`, opts: [`hash robusto con salt (ej. Argon2 / bcrypt)`, `VARCHAR en mayúsculas`, `codificación Base64`], ans: 0, guide: `Base64 NO es seguridad; los hashes lentos con salt resisten robos de copias de respaldo.`, simp: `Si alguien roba la base de datos, no debe poder leer las claves reales.` },
        { t: `Auditoría y manejo de errores`, txt: `En producción nunca muestres mensajes técnicos crudos de error SQL al usuario final porque __.`, opts: [`revelan estructura de tablas, columnas y motor al atacante`, `consumen ancho de banda`, `rompen el ORDER BY`], ans: 0, guide: `Registra el detalle en logs privados del servidor y muestra un mensaje genérico al usuario.`, simp: `No le muestres el plano de la bóveda a quien intenta abrirla.` }
      ],
      exercises: [
        { type: `table`, q: `Evalúa la seguridad de cada patrón de código backend:`, cols: [`Patrón de consulta`, `¿Seguro contra SQLi?`], rows: [
          [`"SELECT * FROM u WHERE id = " + req.query.id`, { kind: `select`, opts: [`Seguro`, `Vulnerable (SQLi)`], ans: `Vulnerable (SQLi)` }],
          [`db.query("SELECT * FROM u WHERE id = $1", [req.query.id])`, { kind: `select`, opts: [`Seguro`, `Vulnerable (SQLi)`], ans: `Seguro` }],
          [`db.query(\`SELECT * FROM u WHERE name = '\${user}'\`)`, { kind: `select`, opts: [`Seguro`, `Vulnerable (SQLi)`], ans: `Vulnerable (SQLi)` }]
        ], explain: `Tanto + como template literals interpolando entrada de usuario son vulnerables; solo los placeholders ($1, ?) parametrizados son seguros.` },
        { type: `table`, q: `Completa las sentencias DCL para aplicar mínimo privilegio al rol 'reportes':`, cols: [`Objetivo`, `Sentencia`], rows: [
          [`Dar solo lectura sobre vista_resumen`, { kind: `select`, opts: [`GRANT SELECT ON vista_resumen TO reportes;`, `GRANT ALL ON * TO reportes;`], ans: `GRANT SELECT ON vista_resumen TO reportes;` }],
          [`Quitar permiso de borrado en pedidos`, { kind: `select`, opts: [`REVOKE DELETE ON pedidos FROM reportes;`, `DROP DELETE ON pedidos;`], ans: `REVOKE DELETE ON pedidos FROM reportes;` }]
        ], explain: `GRANT otorga privilegios específicos y REVOKE los revoca.` },
        { type: `choice`, q: `¿Por qué un Prepared Statement detiene el ataque "' OR '1'='1"?`, opts: [`Porque borra las comillas automáticamente`, `Porque el motor trata toda la cadena como un valor literal y no como sintaxis SQL ejecutable`, `Porque bloquea la IP`], ans: 1, explain: `El código SQL se compila separado de los datos del parámetro.` },
        { type: `choice`, q: `Si un usuario puede elegir la columna de ordenación (?sort=precio) y los Prepared Statements no parametrizan nombres de columnas, ¿qué haces?`, opts: [`Concatenar req.query.sort directo`, `Validar contra una lista blanca cerrada de columnas permitidas`, `Desactivar ORDER BY`], ans: 1, explain: `Los identificadores dinámicos deben validarse estrictamente contra una allowlist.` },
        { type: `choice`, q: `¿Qué riesgo implica conectar la aplicación web a PostgreSQL o MySQL usando el usuario superusuario ('postgres' / 'root')?`, opts: [`Ninguno si hay HTTPS`, `Cualquier fallo de seguridad permite destruir toda la base de datos o acceder a datos sensibles`, `Hace más lento el JOIN`], ans: 1, explain: `Viola el principio de mínimo privilegio.` },
        { type: `choice`, q: `¿Qué información crítica filtras si devuelves el error SQL crudo en la pantalla del navegador?`, opts: [`Nombres de tablas, columnas, motor exacto y fragmentos de consulta`, `El peso del monitor`, `El código CSS`], ans: 0, explain: `Los mensajes de error detallados facilitan ataques dirigidos de enumeración.` },
        { type: `choice`, q: `¿Cómo deben almacenarse las contraseñas en la tabla usuarios?`, opts: [`Texto plano con CHECK`, `Hash criptográfico lento con salt (Argon2 / bcrypt)`, `Codificadas en Base64`], ans: 1, explain: `El hashing unidireccional con salt impide recuperar la contraseña original.` },
        { type: `choice`, q: `¿Qué familia de comandos SQL incluye GRANT y REVOKE?`, opts: [`DDL`, `DML`, `DCL (Data Control Language)`], ans: 2, explain: `DCL administra roles, permisos y control de acceso.` }
      ]
    }
  ];

  // Estado global persistido con notebookAppApi
  let appState = {
    currentStageId: 1,
    activeView: `intro`, // 'intro' | 'levels' | 'eval'
    activeLevelIdx: 0,
    completedLevels: {}, // { "1-0": true, ... }
    levelSelections: {}, // { "1-0": 0 }
    simpleOpen: {},      // { "1-0": true }
    passedStages: {},    // { "1": 88, ... }
    evalAnswers: {},     // { "1": { "0": ..., "2_0_2": ... } }
    evalResults: {}      // { "1": { score, total, pct, passed, details } }
  };

  function getTotalLevelsCount() {
    let sum = 0;
    for (let i = 0; i < STAGE_DEFS.length; i++) sum += STAGE_DEFS[i].levelSpecs.length;
    return sum;
  }

  function isStageUnlocked(stageId) {
    if (stageId === 1) return true;
    return Boolean(appState.passedStages[String(stageId - 1)]);
  }

  async function persistState() {
    try {
      if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === 'function') {
        await window.notebookAppApi.setAppState(appState);
      }
    } catch (e) {
      // Silencio seguro en caso de entorno sin host
    }
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, `&amp;`)
      .replace(/</g, `&lt;`)
      .replace(/>/g, `&gt;`)
      .replace(/"/g, `&quot;`);
  }

  function updateHeaderKpis() {
    const passedCount = Object.keys(appState.passedStages).filter(k => appState.passedStages[k] >= 70).length;
    const totalLvls = getTotalLevelsCount();
    const doneLvls = Object.keys(appState.completedLevels).filter(k => appState.completedLevels[k]).length;

    const elStage = document.getElementById('kpi-stage');
    const elPassed = document.getElementById('kpi-passed');
    const elLevels = document.getElementById('kpi-levels');
    const elScore = document.getElementById('kpi-score');
    const elPct = document.getElementById('sidebar-pct');

    if (elStage) elStage.textContent = `${appState.currentStageId} / 14`;
    if (elPassed) elPassed.textContent = `${passedCount} / 14`;
    if (elLevels) elLevels.textContent = `${doneLvls} / ${totalLvls}`;
    if (elPct) elPct.textContent = `${Math.round((passedCount / 14) * 100)}%`;

    const curEval = appState.evalResults[String(appState.currentStageId)];
    if (elScore) {
      elScore.textContent = curEval ? `${curEval.pct}%` : (appState.passedStages[String(appState.currentStageId)] ? `${appState.passedStages[String(appState.currentStageId)]}%` : `—`);
    }
  }

  function renderSidebar() {
    const list = document.getElementById('stage-list');
    if (!list) return;
    let html = ``;
    for (let i = 0; i < STAGE_DEFS.length; i++) {
      const st = STAGE_DEFS[i];
      const unlocked = isStageUnlocked(st.id);
      const passedPct = appState.passedStages[String(st.id)];
      const active = appState.currentStageId === st.id;
      let statusTag = `<span class="stage-status st-lock">Bloq.</span>`;
      if (passedPct >= 70) {
        statusTag = `<span class="stage-status st-pass">${passedPct}% ✓</span>`;
      } else if (unlocked) {
        statusTag = `<span class="stage-status st-open">Activa</span>`;
      }
      html += `<li>
        <button type="button" class="stage-btn ${active ? 'is-active' : ''}" ${unlocked ? '' : 'disabled'} onclick="selectStage(${st.id})" aria-current="${active ? 'step' : 'false'}">
          <span class="stage-btn-left">
            <span class="stage-num">${st.id < 10 ? '0' + st.id : st.id}</span>
            <span class="stage-name">${escHtml(st.title)}</span>
          </span>
          ${statusTag}
        </button>
      </li>`;
    }
    list.innerHTML = html;
  }

  function renderBannerAndTabs(stage) {
    const banner = document.getElementById('stage-banner');
    if (banner) {
      const passed = appState.passedStages[String(stage.id)];
      banner.innerHTML = `
        <span class="mono-label">Etapa ${stage.id} de 14 · Nivel ${escHtml(stage.tier)} ${passed ? '· Aprobada (' + passed + '%)' : ''}</span>
        <h2 class="stage-title">${escHtml(stage.title)}</h2>
        <p style="margin:0;color:var(--on-surface-variant);">${escHtml(stage.desc)}</p>
      `;
    }

    const lvlCount = document.getElementById('tab-lvl-count');
    const exCount = document.getElementById('tab-ex-count');
    if (lvlCount) lvlCount.textContent = String(stage.levelSpecs.length);
    if (exCount) exCount.textContent = String(stage.exercises.length);

    const views = [`intro`, `levels`, `eval`];
    for (let i = 0; i < views.length; i++) {
      const btn = document.getElementById(`tab-${views[i]}`);
      if (btn) btn.classList.toggle(`is-active`, appState.activeView === views[i]);
    }
  }

  function renderTableHtml(cols, rows) {
    let html = `<div class="table-wrap"><table class="data-table"><thead><tr>`;
    for (let c = 0; c < cols.length; c++) html += `<th>${escHtml(cols[c])}</th>`;
    html += `</tr></thead><tbody>`;
    for (let r = 0; r < rows.length; r++) {
      html += `<tr>`;
      for (let c = 0; c < rows[r].length; c++) html += `<td>${escHtml(rows[r][c])}</td>`;
      html += `</tr>`;
    }
    html += `</tbody></table></div>`;
    return html;
  }

  function renderIntroView(stage) {
    return `
      <article class="panel">
        <div class="section-head">
          <h3>Introducción del Capítulo y Ejemplo Aplicado</h3>
          <span class="tag">Lectura Guiada</span>
        </div>
        <p style="max-width:68ch;">${escHtml(stage.introText)}</p>

        <div class="panel-inner">
          <span class="mono-label">Ejemplo explicado en SQL</span>
          <pre class="sql-code">${escHtml(stage.introSql)}</pre>
          <span class="mono-label" style="margin-top:var(--space-sm);">Resultado / Estructura resultante</span>
          ${renderTableHtml(stage.introTable.cols, stage.introTable.rows)}
          <p style="margin:var(--space-sm) 0 0;"><strong>¿Por qué funciona así?</strong> ${escHtml(stage.introExplain)}</p>
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-primary" onclick="switchView('levels')">Comenzar los ${stage.levelSpecs.length} niveles progresivos →</button>
          <button type="button" class="btn btn-secondary" onclick="switchView('eval')">Ir directo a evaluación (${stage.exercises.length} ejercicios)</button>
        </div>
      </article>
    `;
  }

  function renderLevelsView(stage) {
    const idx = Math.max(0, Math.min(appState.activeLevelIdx, stage.levelSpecs.length - 1));
    const lvl = stage.levelSpecs[idx];
    const key = `${stage.id}-${idx}`;
    const chosen = appState.levelSelections[key];
    const isSimple = Boolean(appState.simpleOpen[key]);

    let pillsHtml = `<div class="level-pills" role="tablist" aria-label="Niveles de la etapa">`;
    for (let i = 0; i < stage.levelSpecs.length; i++) {
      const done = appState.completedLevels[`${stage.id}-${i}`];
      pillsHtml += `<button type="button" class="lvl-pill ${i === idx ? 'is-active' : ''} ${done ? 'is-done' : ''}" onclick="selectLevel(${i})" title="Nivel ${i + 1}: ${escHtml(stage.levelSpecs[i].t)}">N${i + 1}${done ? '✓' : ''}</button>`;
    }
    pillsHtml += `</div>`;

    // Build interactive sentence with inline <select>
    const parts = lvl.txt.split(`__`);
    let selectHtml = `<select class="inline-select" id="lvl-select-${key}" aria-label="Elige la respuesta correcta en el texto" onchange="handleLevelChoice('${key}', this.value)">`;
    selectHtml += `<option value="">-- elige una opción --</option>`;
    for (let o = 0; o < lvl.opts.length; o++) {
      const selAttr = (chosen !== undefined && Number(chosen) === o) ? `selected` : ``;
      selectHtml += `<option value="${o}" ${selAttr}>${escHtml(lvl.opts[o])}</option>`;
    }
    selectHtml += `</select>`;
    const proseHtml = parts.length > 1 ? `${escHtml(parts[0])}${selectHtml}${escHtml(parts.slice(1).join('__'))}` : `${escHtml(lvl.txt)} ${selectHtml}`;

    let guidedHtml = ``;
    if (chosen !== undefined && chosen !== ``) {
      const cNum = Number(chosen);
      if (cNum === lvl.ans) {
        guidedHtml = `
          <div class="guided-box">
            <strong>¡Correcto! Ejemplo práctico guiado:</strong>
            <p style="margin:var(--space-xs) 0 0;">${escHtml(lvl.guide)}</p>
          </div>
        `;
      } else {
        guidedHtml = `
          <div class="guided-box is-wrong">
            <strong>Revisa tu elección («${escHtml(lvl.opts[cNum])}»):</strong>
            <p style="margin:var(--space-xs) 0 0;">Esa opción no se ajusta a la regla de este nivel. Prueba otra alternativa o pulsa el botón <strong>«No entendí»</strong> para ver una explicación más sencilla.</p>
          </div>
        `;
      }
    }

    let simpleHtml = ``;
    if (isSimple) {
      simpleHtml = `
        <div class="simple-box" role="region" aria-label="Explicación simplificada">
          <h4>Modo simplificado — Explicación paso a paso</h4>
          <p style="margin:var(--space-xs) 0;"><strong>Analogía sencilla:</strong> ${escHtml(lvl.simp)}</p>
          <p style="margin:var(--space-xs) 0 0;"><strong>Pista directa para el ejercicio:</strong> La respuesta correcta es <code class="inline-sql">${escHtml(lvl.opts[lvl.ans])}</code>. ${escHtml(lvl.guide)}</p>
        </div>
      `;
    }

    const prevDisabled = idx === 0 ? `disabled` : ``;
    const nextBtn = idx < stage.levelSpecs.length - 1
      ? `<button type="button" class="btn btn-primary" onclick="selectLevel(${idx + 1})">Siguiente nivel (N${idx + 2}) →</button>`
      : `<button type="button" class="btn btn-primary" onclick="switchView('eval')">Ir a la Evaluación del Capítulo →</button>`;

    return `
      <article class="panel">
        <div class="section-head">
          <h3>Niveles Progresivos (${idx + 1} de ${stage.levelSpecs.length})</h3>
          <span class="tag">${idx < 2 ? 'Introducción Aplicada' : 'Práctica Guiada'}</span>
        </div>
        ${pillsHtml}

        <div class="panel-inner">
          <span class="mono-label">Nivel ${idx + 1} · ${escHtml(lvl.t)}</span>
          ${idx < 2 ? `<p style="margin:var(--space-xs) 0 var(--space-sm);color:var(--on-surface-variant);">Primeros niveles introductorios: aplica el concepto base visto en el ejemplo del capítulo completando la frase interactiva.</p>` : ``}

          <div class="interactive-prose" style="margin-top:var(--space-sm);">
            ${proseHtml}
          </div>

          ${guidedHtml}

          <div class="btn-row">
            <button type="button" class="btn btn-help" onclick="toggleSimple('${key}')">${isSimple ? 'Ocultar ayuda «No entendí»' : 'No entendí (simplificar ejercicio)'}</button>
          </div>

          ${simpleHtml}
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-secondary" ${prevDisabled} onclick="selectLevel(${idx - 1})">← Nivel anterior</button>
          ${nextBtn}
        </div>
      </article>
    `;
  }

  function renderEvalView(stage) {
    const sid = String(stage.id);
    const savedAns = appState.evalAnswers[sid] || {};
    const result = appState.evalResults[sid];

    let summaryHtml = ``;
    if (result) {
      if (result.passed) {
        const nextBtn = stage.id < 14
          ? `<button type="button" class="btn btn-primary" onclick="selectStage(${stage.id + 1})">Avanzar a la Etapa ${stage.id + 1} →</button>`
          : `<span class="tag" style="background:var(--positive);color:var(--on-primary);">¡Completaste las 14 etapas!</span>`;
        summaryHtml = `
          <div class="eval-summary passed">
            <span class="mono-label">Resultado de Evaluación · Etapa ${stage.id}</span>
            <h3 style="margin:var(--space-xs) 0;">¡Aprobado con ${result.pct}% (${result.score} de ${result.total} aciertos)!</h3>
            <p style="margin:0 0 var(--space-sm);">Superaste el umbral exigido del 70%. Ya puedes continuar al siguiente capítulo.</p>
            <div class="btn-row">${nextBtn}<button type="button" class="btn btn-secondary" onclick="retryChapter(${stage.id})">Practicar de nuevo</button></div>
          </div>
        `;
      } else {
        summaryHtml = `
          <div class="eval-summary failed">
            <span class="mono-label">Resultado de Evaluación · Etapa ${stage.id}</span>
            <h3 style="margin:var(--space-xs) 0;">No aprobado: ${result.pct}% (${result.score} de ${result.total} aciertos)</h3>
            <p style="margin:0 0 var(--space-sm);">Se requiere un <strong>70% mínimo</strong> para avanzar. Debes repasar los niveles y rehacer los ejercicios de este capítulo.</p>
            <div class="btn-row">
              <button type="button" class="btn btn-primary" onclick="retryChapter(${stage.id})">Rehacer capítulo y reiniciar evaluación</button>
              <button type="button" class="btn btn-secondary" onclick="switchView('levels')">Repasar niveles</button>
            </div>
          </div>
        `;
      }
    }

    let exHtml = ``;
    for (let i = 0; i < stage.exercises.length; i++) {
      const ex = stage.exercises[i];
      const exDetail = result && result.details ? result.details[i] : null;
      const cardClass = exDetail ? (exDetail.ok ? `is-correct` : `is-incorrect`) : ``;

      exHtml += `<div class="ex-card ${cardClass}">
        <div class="ex-header">
          <span class="mono-label">Ejercicio ${i + 1} de ${stage.exercises.length}</span>
          <span class="tag">${ex.type === 'table' ? 'Tabla dinámica' : 'Opción múltiple'}</span>
        </div>
        <p style="margin:0 0 var(--space-sm);font-weight:500;">${escHtml(ex.q)}</p>
      `;

      if (ex.type === `choice`) {
        exHtml += `<div class="choice-group">`;
        for (let o = 0; o < ex.opts.length; o++) {
          const checked = savedAns[`c_${i}`] === String(o) ? `checked` : ``;
          exHtml += `
            <label class="choice-opt">
              <input type="radio" name="ex_${sid}_${i}" value="${o}" ${checked} onchange="saveChoiceAnswer('${sid}', ${i}, '${o}')">
              <span>${escHtml(ex.opts[o])}</span>
            </label>
          `;
        }
        exHtml += `</div>`;
      } else if (ex.type === `table`) {
        exHtml += `<div class="table-wrap"><table class="data-table"><thead><tr>`;
        for (let c = 0; c < ex.cols.length; c++) exHtml += `<th>${escHtml(ex.cols[c])}</th>`;
        exHtml += `</tr></thead><tbody>`;
        for (let r = 0; r < ex.rows.length; r++) {
          exHtml += `<tr>`;
          for (let c = 0; c < ex.rows[r].length; c++) {
            const cell = ex.rows[r][c];
            if (typeof cell === `object` && cell !== null) {
              const cellKey = `t_${i}_${r}_${c}`;
              const val = savedAns[cellKey] !== undefined ? savedAns[cellKey] : ``;
              if (cell.kind === `select`) {
                exHtml += `<td><select class="cell-select" aria-label="Celda fila ${r + 1} columna ${c + 1}" onchange="saveTableAnswer('${sid}', '${cellKey}', this.value)"><option value="">-- elegir --</option>`;
                for (let o = 0; o < cell.opts.length; o++) {
                  const sel = val === cell.opts[o] ? `selected` : ``;
                  exHtml += `<option value="${escHtml(cell.opts[o])}" ${sel}>${escHtml(cell.opts[o])}</option>`;
                }
                exHtml += `</select></td>`;
              } else {
                exHtml += `<td><input type="text" class="cell-input" aria-label="Escribe valor fila ${r + 1} columna ${c + 1}" value="${escHtml(val)}" placeholder="Escribe aquí" oninput="saveTableAnswer('${sid}', '${cellKey}', this.value)"></td>`;
              }
            } else {
              exHtml += `<td>${escHtml(cell)}</td>`;
            }
          }
          exHtml += `</tr>`;
        }
        exHtml += `</tbody></table></div>`;
      }

      if (exDetail) {
        exHtml += `<p style="margin:var(--space-sm) 0 0;font-size:0.88rem;color:${exDetail.ok ? 'var(--positive)' : 'var(--error)'};"><strong>${exDetail.ok ? 'Correcto:' : 'Incorrecto:'}</strong> ${escHtml(ex.explain)}</p>`;
      }
      exHtml += `</div>`;
    }

    return `
      <article class="panel">
        <div class="section-head">
          <h3>Evaluación del Capítulo (Aprobación mínima: 70%)</h3>
          <span class="tag">${stage.exercises.length} ejercicios</span>
        </div>
        ${summaryHtml}
        ${exHtml}
        <div class="btn-row">
          <button type="button" class="btn btn-primary" onclick="gradeChapter(${stage.id})">Calificar evaluación de la Etapa ${stage.id}</button>
          <button type="button" class="btn btn-secondary" onclick="retryChapter(${stage.id})">Limpiar respuestas</button>
        </div>
      </article>
    `;
  }

  function renderAll() {
    const stage = STAGE_DEFS.find(s => s.id === appState.currentStageId) || STAGE_DEFS[0];
    updateHeaderKpis();
    renderSidebar();
    renderBannerAndTabs(stage);

    const container = document.getElementById('stage-content');
    if (!container) return;
    if (appState.activeView === `intro`) {
      container.innerHTML = renderIntroView(stage);
    } else if (appState.activeView === `levels`) {
      container.innerHTML = renderLevelsView(stage);
    } else {
      container.innerHTML = renderEvalView(stage);
    }
  }

  // Hoisted interactive handlers
  function selectStage(stageId) {
    if (!isStageUnlocked(stageId)) return;
    appState.currentStageId = stageId;
    appState.activeView = `intro`;
    appState.activeLevelIdx = 0;
    persistState();
    renderAll();
  }

  function switchView(viewName) {
    appState.activeView = viewName;
    persistState();
    renderAll();
  }

  function selectLevel(idx) {
    const stage = STAGE_DEFS.find(s => s.id === appState.currentStageId);
    if (!stage) return;
    if (idx < 0 || idx >= stage.levelSpecs.length) return;
    appState.activeLevelIdx = idx;
    persistState();
    renderAll();
  }

  function handleLevelChoice(key, val) {
    if (val === ``) {
      delete appState.levelSelections[key];
      delete appState.completedLevels[key];
    } else {
      appState.levelSelections[key] = Number(val);
      const parts = key.split(`-`);
      const stage = STAGE_DEFS.find(s => s.id === Number(parts[0]));
      const lvl = stage && stage.levelSpecs[Number(parts[1])];
      if (lvl && Number(val) === lvl.ans) {
        appState.completedLevels[key] = true;
      } else {
        delete appState.completedLevels[key];
      }
    }
    persistState();
    renderAll();
  }

  function toggleSimple(key) {
    appState.simpleOpen[key] = !appState.simpleOpen[key];
    persistState();
    renderAll();
  }

  function saveChoiceAnswer(sid, exIdx, val) {
    if (!appState.evalAnswers[sid]) appState.evalAnswers[sid] = {};
    appState.evalAnswers[sid][`c_${exIdx}`] = val;
    persistState();
  }

  function saveTableAnswer(sid, cellKey, val) {
    if (!appState.evalAnswers[sid]) appState.evalAnswers[sid] = {};
    appState.evalAnswers[sid][cellKey] = val;
    persistState();
  }

  function normalizeText(s) {
    return String(s || ``).trim().toLowerCase().replace(/\s+/g, ` `);
  }

  function gradeChapter(stageId) {
    const stage = STAGE_DEFS.find(s => s.id === stageId);
    if (!stage) return;
    const sid = String(stageId);
    const ansMap = appState.evalAnswers[sid] || {};
    let score = 0;
    const details = [];

    for (let i = 0; i < stage.exercises.length; i++) {
      const ex = stage.exercises[i];
      let ok = false;
      if (ex.type === `choice`) {
        ok = ansMap[`c_${i}`] === String(ex.ans);
      } else if (ex.type === `table`) {
        ok = true;
        for (let r = 0; r < ex.rows.length; r++) {
          for (let c = 0; c < ex.rows[r].length; c++) {
            const cell = ex.rows[r][c];
            if (typeof cell === `object` && cell !== null) {
              const userVal = normalizeText(ansMap[`t_${i}_${r}_${c}`]);
              const expected = normalizeText(cell.ans);
              if (userVal !== expected) ok = false;
            }
          }
        }
      }
      if (ok) score++;
      details.push({ ok: ok });
    }

    const total = stage.exercises.length;
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 70;

    appState.evalResults[sid] = { score: score, total: total, pct: pct, passed: passed, details: details };
    if (passed) {
      appState.passedStages[sid] = Math.max(pct, appState.passedStages[sid] || 0);
    }
    persistState();
    renderAll();
    const banner = document.getElementById('stage-content');
    if (banner) banner.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function retryChapter(stageId) {
    const sid = String(stageId);
    delete appState.evalAnswers[sid];
    delete appState.evalResults[sid];
    if (!appState.passedStages[sid] || appState.passedStages[sid] < 70) {
      delete appState.passedStages[sid];
    }
    appState.activeView = `eval`;
    persistState();
    renderAll();
  }

  function handleResetProgress(btn) {
    if (btn.dataset.armed !== `true`) {
      btn.dataset.armed = `true`;
      btn.textContent = `Pulsa otra vez para confirmar`;
      return;
    }
    btn.dataset.armed = `false`;
    btn.textContent = `Reiniciar progreso`;
    appState = {
      currentStageId: 1,
      activeView: `intro`,
      activeLevelIdx: 0,
      completedLevels: {},
      levelSelections: {},
      simpleOpen: {},
      passedStages: {},
      evalAnswers: {},
      evalResults: {}
    };
    persistState();
    renderAll();
  }

  async function initApp() {
    try {
      if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === 'function') {
        const saved = await window.notebookAppApi.getAppState();
        if (saved && typeof saved === 'object' && saved.currentStageId) {
          appState = Object.assign(appState, saved);
        }
      }
    } catch (e) {
      // Arranca con estado inicial limpio
    }
    renderAll();
    if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === 'function') {
      window.notebookAppApi.notifyAppReady();
    }
  }

  initApp();
  