// ============================================================================
// Generador de lecciones HTML para MAT-ARI-001 (Aritmética desde cero)
// Cada lección incluye los 13 bloques del COURSE_STANDARD.md §5
// Ejecutar: node generar-lecciones-mat-ari.js
// ============================================================================

const fs = require("fs");
const path = require("path");

const BASE = path.join(__dirname, "cursos-l0", "mat-ari-001");
const LECCIONES_DIR = path.join(BASE, "lecciones");

// Contenido de las 50 lecciones (13 bloques cada una)
const lecciones = [
  // --- Módulo 1: Los números naturales ---
  {
    archivo: "modulo-1-numeros-naturales/L001.html",
    modulo: "Módulo 1 · Los números naturales",
    numero: "L001",
    titulo: "¿Qué son los números naturales?",
    objetivos: [
      "Identificar qué es un número natural.",
      "Diferenciar números naturales de otros tipos de números.",
      "Usar números naturales para contar objetos."
    ],
    previos: "Ninguno (nivel L0).",
    intro: "Los números naturales son los primeros números que aprendemos: 1, 2, 3, 4... Los usamos todo el tiempo para contar cosas: cuántas manzanas hay en una canasta, cuántos años tenemos, cuántos días faltan para el fin de semana.",
    conceptual: "Un número natural es un número entero positivo usado para contar y ordenar. El conjunto de los números naturales se escribe como <strong>ℕ = {1, 2, 3, 4, 5, ...}</strong>. No incluye el cero, los negativos, ni los decimales.",
    desarrollo: [
      "Contar objetos uno por uno.",
      "Asociar un número a una cantidad.",
      "Escribir el número que representa una cantidad.",
      "La sucesión de números naturales es infinita: después de cualquier número natural siempre hay otro mayor."
    ],
    ejemplos: [
      "Ejemplo 1: Si hay 5 perros en una imagen, el número natural que representa esa cantidad es 5.",
      "Ejemplo 2: Contar los días de la semana: 1 (lunes), 2 (martes), ..., 7 (domingo)."
    ],
    errores: [
      "Confundir el número 0 con un número natural (el 0 no es natural).",
      "Saltarse números al contar (contar 1, 2, 4 en lugar de 1, 2, 3)."
    ],
    aplicaciones: [
      "Contar personas en una fila.",
      "Contar páginas de un libro.",
      "Contar días de vacaciones."
    ],
    resumen: "Los números naturales se usan para contar. Empiezan en 1 y no terminan nunca. Cada objeto contado corresponde a un número natural.",
    ejercicios: [
      "Cuenta los círculos en la imagen y escribe el número.",
      "Escribe el número natural que representa: tres manzanas, ocho lápices, doce sillas.",
      "¿Es el 0 un número natural? Justifica tu respuesta."
    ],
    evaluacion: [
      "Pregunta 1 (opción múltiple): ¿Cuál de estos no es un número natural? a) 5, b) 0, c) 100, d) 1.",
      "Pregunta 2 (respuesta corta): Escribe el número natural que representa la cantidad de días en una semana."
    ],
    fuentes: [
      "Lial, M. L., Salzman, S. A., & Hestwood, D. L. (2019). <em>Basic College Mathematics</em>. Pearson. Cap. 1.",
      "Khan Academy. \"Counting\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-1-numeros-naturales/L002.html",
    modulo: "Módulo 1 · Los números naturales",
    numero: "L002",
    titulo: "Lectura y escritura de números hasta 100",
    objetivos: [
      "Leer números escritos en cifras hasta 100.",
      "Escribir en cifras números dictados en palabras hasta 100.",
      "Identificar la posición de las decenas y las unidades."
    ],
    previos: "L001: saber qué es un número natural y contar hasta 20.",
    intro: "Cuando contamos más de 20 objetos, ya no basta con recordar la secuencia. Necesitamos escribir números con dos cifras: una para las decenas y otra para las unidades.",
    conceptual: "Los números de dos cifras tienen dos posiciones: la primera cifra (izquierda) representa las decenas (grupos de 10), y la segunda cifra (derecha) representa las unidades (lo que sobra). Ejemplo: 37 = 3 decenas y 7 unidades.",
    desarrollo: [
      "Del 1 al 10: números básicos.",
      "Del 11 al 19: nombres especiales (once, doce, trece...).",
      "Del 20 al 99: se forman con el nombre de las decenas más las unidades (veintiuno, treinta y dos, etc.).",
      "El número 100 es un centenar: 10 decenas."
    ],
    ejemplos: [
      "Ejemplo 1: 24 se lee \"veinticuatro\" = 2 decenas y 4 unidades.",
      "Ejemplo 2: 85 se lee \"ochenta y cinco\" = 8 decenas y 5 unidades.",
      "Ejemplo 3: 100 se lee \"cien\"."
    ],
    errores: [
      "Decir \"veinte y uno\" en lugar de \"veintiuno\".",
      "Escribir 14 como \"cuatro y diez\" en lugar de \"catorce\".",
      "Confundir el orden de las cifras (escribir 41 cuando se dice catorce)."
    ],
    aplicaciones: [
      "Leer precios en una tienda (ej: $45).",
      "Leer números de páginas de un libro.",
      "Leer edades."
    ],
    resumen: "Los números hasta 100 se componen de decenas y unidades. Del 11 al 19 tienen nombres especiales. A partir del 20 se combinan el nombre de la decena con el de la unidad.",
    ejercicios: [
      "Escribe en cifras: treinta y seis, setenta y dos, cien.",
      "Lee en voz alta: 13, 48, 91, 100.",
      "¿Cuántas decenas y cuántas unidades tiene el número 63?"
    ],
    evaluacion: [
      "Pregunta 1: Escribe en palabras el número 57.",
      "Pregunta 2: Escribe en cifras el número \"noventa y tres\"."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 1.",
      "Ministerio de Educación de Argentina. \"Números naturales hasta el 100\"."
    ]
  },
  {
    archivo: "modulo-1-numeros-naturales/L003.html",
    modulo: "Módulo 1 · Los números naturales",
    numero: "L003",
    titulo: "Números naturales hasta 1000",
    objetivos: [
      "Leer y escribir números de tres cifras hasta 1000.",
      "Identificar centenas, decenas y unidades.",
      "Descomponer un número en centenas, decenas y unidades."
    ],
    previos: "L002: leer y escribir números hasta 100.",
    intro: "Cuando llegamos a 100, necesitamos una nueva posición: las centenas. Los números de tres cifras nos permiten contar hasta mil objetos.",
    conceptual: "Los números de tres cifras tienen tres posiciones: centenas (cientos), decenas y unidades. Ejemplo: 347 = 3 centenas, 4 decenas y 7 unidades. El número 1000 es un millar: 10 centenas.",
    desarrollo: [
      "Del 100 al 999: se forman con centenas, decenas y unidades.",
      "Los nombres de las centenas: cien, doscientos, trescientos, ... novecientos.",
      "El número 1000 se lee \"mil\".",
      "Descomponer: 528 = 500 + 20 + 8 = 5 centenas, 2 decenas, 8 unidades."
    ],
    ejemplos: [
      "Ejemplo 1: 347 se lee \"trescientos cuarenta y siete\" = 3 centenas, 4 decenas, 7 unidades.",
      "Ejemplo 2: 810 se lee \"ochocientos diez\" = 8 centenas, 1 decena, 0 unidades.",
      "Ejemplo 3: 1000 se lee \"mil\"."
    ],
    errores: [
      "Decir \"trescientos y cuarenta y siete\" (el \"y\" solo va entre decenas y unidades).",
      "Escribir 405 como \"cuatrocientos cinco\" olvidando el 0 en las decenas.",
      "Confundir el orden de las cifras."
    ],
    aplicaciones: [
      "Leer precios más altos (ej: $347).",
      "Leer números de páginas en libros largos.",
      "Contar habitantes de un pueblo pequeño."
    ],
    resumen: "Los números hasta 1000 tienen centenas, decenas y unidades. Del 100 al 999 se nombran las centenas primero, luego las decenas y unidades. El 1000 es mil.",
    ejercicios: [
      "Escribe en cifras: doscientos cincuenta y tres, setecientos ocho, mil.",
      "Descompón el número 624 en centenas, decenas y unidades.",
      "¿Cuántas centenas tiene el número 900?"
    ],
    evaluacion: [
      "Pregunta 1: Escribe en palabras el número 736.",
      "Pregunta 2: Escribe en cifras el número \"novecientos veinte\"."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 1-2.",
      "Khan Academy. \"Place value\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-1-numeros-naturales/L004.html",
    modulo: "Módulo 1 · Los números naturales",
    numero: "L004",
    titulo: "Ordenar y comparar números naturales",
    objetivos: [
      "Comparar dos números naturales usando >, < y =.",
      "Ordenar una lista de números de menor a mayor.",
      "Identificar el número mayor y el menor de un conjunto."
    ],
    previos: "L003: leer y escribir números hasta 1000.",
    intro: "Para saber cuál de dos cantidades es mayor, comparamos sus números. Esto nos ayuda a decidir, por ejemplo, cuál de dos precios es más bajo o cuál equipo tiene más puntos.",
    conceptual: "Para comparar números, miramos primero la cantidad de cifras: el que tiene más cifras es mayor. Si tienen la misma cantidad de cifras, comparamos de izquierda a derecha (primero las centenas, luego las decenas, después las unidades). Usamos los símbolos > (mayor que), < (menor que) y = (igual que).",
    desarrollo: [
      "Comparar cantidad de cifras: más cifras = número mayor.",
      "Si tienen igual número de cifras, comparar la primera cifra (izquierda).",
      "Si son iguales, comparar la segunda cifra, y así sucesivamente.",
      "Ordenar de menor a mayor: el más pequeño va primero."
    ],
    ejemplos: [
      "Ejemplo 1: 245 > 189 (245 tiene 3 cifras, 189 tiene 3 cifras; 2 > 1 en las centenas, así que 245 es mayor).",
      "Ejemplo 2: 73 < 78 (misma cantidad de cifras, 7=7 en centenas, 3 < 8 en unidades, así que 73 es menor).",
      "Ejemplo 3: Ordenar 45, 102, 67 de menor a mayor: 45, 67, 102."
    ],
    errores: [
      "Pensar que el número con más dígitos escritos es siempre mayor (ej: pensar que 99 > 102).",
      "Confundir el símbolo > con <.",
      "No alinear las cifras al comparar."
    ],
    aplicaciones: [
      "Comparar precios para elegir el más barato.",
      "Saber cuál equipo ganó con más puntos.",
      "Ordenar páginas de un libro."
    ],
    resumen: "Para comparar números naturales, miramos primero cuántas cifras tienen y luego comparamos de izquierda a derecha. Usamos >, < y = para indicar mayor, menor o igual.",
    ejercicios: [
      "Completa con >, < o =: 150 ___ 105.",
      "Completa con >, < o =: 87 ___ 98.",
      "Ordena de menor a mayor: 203, 99, 156, 45."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuál es mayor, 345 o 354? Explica por qué.",
      "Pregunta 2: Escribe el símbolo correcto: 700 ___ 70."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 1.",
      "Khan Academy. \"Comparing whole numbers\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-1-numeros-naturales/L005.html",
    modulo: "Módulo 1 · Los números naturales",
    numero: "L005",
    titulo: "Resolución de problemas con conteo",
    objetivos: [
      "Leer un problema verbal y identificar qué se debe contar.",
      "Traducir el problema a una expresión aritmética simple.",
      "Resolver el problema y verificar el resultado."
    ],
    previos: "L004: ordenar y comparar números naturales.",
    intro: "Muchos problemas de la vida real se resuelven contando. Aprender a leer un problema, identificar qué se pide y elegir la operación correcta es el primer paso para pensar matemáticamente.",
    conceptual: "Un problema de conteo nos pide encontrar una cantidad total, una diferencia o una distribución. Las palabras clave nos guían: \"total\", \"juntos\" o \"suma\" indican adición; \"cuántos sobran\" o \"menos\" indican sustracción; \"grupos iguales\" indica multiplicación o división.",
    desarrollo: [
      "Leer el problema completo dos veces.",
      "Identificar qué se pregunta (el desconocido).",
      "Identificar los datos que se dan.",
      "Elegir la operación: sumar, restar, multiplicar o dividir.",
      "Resolver y verificar que la respuesta tenga sentido."
    ],
    ejemplos: [
      "Ejemplo 1: \"María tiene 5 perros y Juan tiene 3 perros. ¿Cuántos perros tienen juntos?\" → 5 + 3 = 8 perros.",
      "Ejemplo 2: \"Había 12 galletas, se comieron 4. ¿Cuántas quedan?\" → 12 - 4 = 8 galletas.",
      "Ejemplo 3: \"Hay 4 cajas con 6 manzanas cada una. ¿Cuántas manzanas hay en total?\" → 4 × 6 = 24 manzanas."
    ],
    errores: [
      "Elegir la operación incorrecta por no leer bien el problema.",
      "No verificar si la respuesta tiene sentido (ej: obtener más manzanas de las que había al principio).",
      "Olvidar las unidades (perros, galletas, manzanas)."
    ],
    aplicaciones: [
      "Calcular cuánto dinero se necesita para comprar varios artículos.",
      "Saber cuántos invitados caben en varias mesas.",
      "Distribuir materiales equitativamente entre compañeros."
    ],
    resumen: "Para resolver problemas de conteo, leemos bien, identificamos lo que se pregunta, elegimos la operación correcta y verificamos que la respuesta tenga sentido.",
    ejercicios: [
      "Problema: Lucas tiene 7 canicas y encuentra 5 más. ¿Cuántas canicas tiene ahora?",
      "Problema: Una caja tiene 20 lápices, se regalan 6. ¿Cuántos quedan?",
      "Problema: Hay 5 mesas con 4 sillas cada una. ¿Cuántas sillas hay en total?"
    ],
    evaluacion: [
      "Pregunta 1: Lee el problema: \"Ana tiene 15 caramelos y le da 6 a su amiga. ¿Cuántos le quedan?\" Escribe la operación y el resultado.",
      "Pregunta 2: ¿Por qué es importante verificar que la respuesta tenga sentido?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Addition and subtraction word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 2: Suma y resta ---
  {
    archivo: "modulo-2-suma-resta/L006.html",
    modulo: "Módulo 2 · Suma y resta",
    numero: "L006",
    titulo: "Suma de números naturales sin acarreo",
    objetivos: [
      "Sumar números de hasta dos cifras sin superar el 9 en ninguna posición.",
      "Escribir la suma en forma vertical alineando unidades con unidades y decenas con decenas."
    ],
    previos: "L005: resolución de problemas con conteo.",
    intro: "La suma nos permite combinar dos cantidades en una sola. Cuando los números son pequeños, podemos sumarlos mentalmente, pero para números más grandes necesitamos un método escrito.",
    conceptual: "La suma vertical alinea las unidades con unidades y las decenas con decenas. Sin acarreo significa que ninguna columna suma más de 9, así que no necesitamos llevar nada a la siguiente columna.",
    desarrollo: [
      "Escribir los números uno debajo del otro, alineando a la derecha.",
      "Sumar primero las unidades (columna de la derecha).",
      "Sumar luego las decenas (columna de la izquierda).",
      "Escribir el resultado debajo de cada columna."
    ],
    ejemplos: [
      "Ejemplo 1: 23 + 14 = 37 (3+4=7 unidades, 2+1=3 decenas).",
      "Ejemplo 2: 45 + 32 = 77 (5+2=7 unidades, 4+3=7 decenas).",
      "Ejemplo 3: 12 + 5 = 17 (2+5=7 unidades, 1+0=1 decena)."
    ],
    errores: [
      "No alinear las unidades con unidades.",
      "Sumar decenas con unidades.",
      "Olvidar una columna."
    ],
    aplicaciones: [
      "Sumar el precio de dos artículos en una tienda.",
      "Sumar la edad de dos personas.",
      "Sumar páginas leídas en dos días."
    ],
    resumen: "Para sumar sin acarreo, alineamos las cifras por posición y sumamos cada columna por separado, empezando por las unidades.",
    ejercicios: [
      "Calcula: 34 + 25.",
      "Calcula: 16 + 32.",
      "Calcula: 41 + 23."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 52 + 36.",
      "Pregunta 2: ¿Por qué es importante alinear las unidades al sumar verticalmente?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Addition within 100\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-2-suma-resta/L007.html",
    modulo: "Módulo 2 · Suma y resta",
    numero: "L007",
    titulo: "Suma de números naturales con acarreo",
    objetivos: [
      "Sumar números de hasta dos cifras cuando una columna supera el 9.",
      "Llevar el acarreo a la siguiente columna correctamente."
    ],
    previos: "L006: suma sin acarreo.",
    intro: "A veces, al sumar las unidades, obtenemos un número mayor que 9. En ese caso, necesitamos \"acarrear\" o llevar una decena a la siguiente columna.",
    conceptual: "El acarreo ocurre cuando la suma de una columna es 10 o más. Escribimos la unidad del resultado en la columna actual y llevamos la decena a la columna de la izquierda.",
    desarrollo: [
      "Alinear los números por posición.",
      "Sumar las unidades. Si el resultado es 10 o más, escribir la unidad y acarrear la decena.",
      "Sumar las decenas incluyendo el acarreo.",
      "Escribir el resultado final."
    ],
    ejemplos: [
      "Ejemplo 1: 27 + 16 = 43 (7+6=13, escribir 3 y acarrear 1; 2+1+1=4).",
      "Ejemplo 2: 38 + 25 = 63 (8+5=13, escribir 3 y acarrear 1; 3+2+1=6).",
      "Ejemplo 3: 56 + 47 = 103 (6+7=13, escribir 3 y acarrear 1; 5+4+1=10)."
    ],
    errores: [
      "Olvidar sumar el acarreo en la siguiente columna.",
      "Acarrear el número completo en lugar de solo la decena.",
      "Escribir el acarreo en la columna equivocada."
    ],
    aplicaciones: [
      "Sumar precios que superan 10 en las unidades.",
      "Sumar edades de varias personas.",
      "Calcular puntos totales en un juego."
    ],
    resumen: "Cuando una columna suma 10 o más, escribimos la unidad y acarreamos la decena a la siguiente columna a la izquierda.",
    ejercicios: [
      "Calcula: 48 + 37.",
      "Calcula: 29 + 54.",
      "Calcula: 65 + 28."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 76 + 59.",
      "Pregunta 2: ¿Qué haces cuando la suma de las unidades es mayor que 9?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Addition with carrying\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-2-suma-resta/L008.html",
    modulo: "Módulo 2 · Suma y resta",
    numero: "L008",
    titulo: "Resta de números naturales sin descomposición",
    objetivos: [
      "Restar números de hasta dos cifras sin necesidad de descomponer decenas.",
      "Escribir la resta en forma vertical alineando unidades con unidades y decenas con decenas."
    ],
    previos: "L007: suma con acarreo.",
    intro: "La resta nos permite encontrar la diferencia entre dos cantidades o saber cuánto queda después de quitar algo. Cuando el número de arriba es mayor o igual en cada columna, no necesitamos descomponer.",
    conceptual: "La resta vertical alinea las unidades con unidades y las decenas con decenas. Sin descomposición significa que en cada columna, el número de arriba es mayor o igual al de abajo, así que no necesitamos tomar prestado de la siguiente columna.",
    desarrollo: [
      "Escribir el número mayor arriba y el menor abajo, alineados a la derecha.",
      "Restar primero las unidades (columna de la derecha).",
      "Restar luego las decenas (columna de la izquierda).",
      "Escribir el resultado debajo de cada columna."
    ],
    ejemplos: [
      "Ejemplo 1: 45 - 23 = 22 (5-3=2 unidades, 4-2=2 decenas).",
      "Ejemplo 2: 68 - 34 = 34 (8-4=4 unidades, 6-3=3 decenas).",
      "Ejemplo 3: 52 - 10 = 42 (2-0=2 unidades, 5-1=4 decenas)."
    ],
    errores: [
      "Restar de abajo hacia arriba en lugar de de arriba hacia abajo.",
      "No alinear las unidades con unidades.",
      "Restar el número mayor del menor en lugar de al revés."
    ],
    aplicaciones: [
      "Calcular cuánto dinero queda después de una compra.",
      "Calcular cuántos días faltan para una fecha.",
      "Calcular la diferencia de edad entre dos personas."
    ],
    resumen: "Para restar sin descomposición, alineamos las cifras por posición y restamos cada columna de arriba hacia abajo, empezando por las unidades.",
    ejercicios: [
      "Calcula: 56 - 24.",
      "Calcula: 83 - 42.",
      "Calcula: 71 - 30."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 69 - 35.",
      "Pregunta 2: ¿En qué orden se restan los números en una resta vertical?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Subtraction within 100\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-2-suma-resta/L009.html",
    modulo: "Módulo 2 · Suma y resta",
    numero: "L009",
    titulo: "Resta de números naturales con descomposición",
    objetivos: [
      "Restar números cuando la columna de arriba es menor que la de abajo.",
      "Descomponer una decena en 10 unidades para poder restar."
    ],
    previos: "L008: resta sin descomposición.",
    intro: "A veces, al restar las unidades, el número de arriba es menor que el de abajo (por ejemplo, 52 - 28, donde 2 < 8). En ese caso, necesitamos \"descomponer\" o tomar prestado de la decena.",
    conceptual: "La descomposición consiste en tomar 1 decena de la columna de las decenas y convertirla en 10 unidades en la columna de las unidades. Así podemos restar cuando el número de arriba es menor.",
    desarrollo: [
      "Alinear los números por posición.",
      "Si las unidades de arriba son menores que las de abajo, descomponer 1 decena en 10 unidades.",
      "Restar las unidades.",
      "Restar las decenas (una menos por la descomposición).",
      "Escribir el resultado final."
    ],
    ejemplos: [
      "Ejemplo 1: 52 - 28 = 24 (descomponer 52 en 4 decenas y 12 unidades; 12-8=4, 4-2=2).",
      "Ejemplo 2: 73 - 46 = 27 (descomponer 73 en 6 decenas y 13 unidades; 13-6=7, 6-4=2).",
      "Ejemplo 3: 81 - 39 = 42 (descomponer 81 en 7 decenas y 11 unidades; 11-9=2, 7-3=4)."
    ],
    errores: [
      "Olvidar reducir la decena después de descomponer.",
      "Descomponer cuando no es necesario (el de arriba ya es mayor).",
      "Confundir cuántas unidades se obtienen al descomponer (siempre son 10)."
    ],
    aplicaciones: [
      "Calcular el cambio de una compra cuando no hay monedas suficientes.",
      "Calcular cuánto queda de un presupuesto después de varios gastos.",
      "Calcular diferencias de temperatura."
    ],
    resumen: "Cuando el número de arriba es menor que el de abajo en una columna, descomponemos 1 decena en 10 unidades y restamos normalmente.",
    ejercicios: [
      "Calcula: 53 - 27.",
      "Calcula: 84 - 39.",
      "Calcula: 62 - 48."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 75 - 48.",
      "Pregunta 2: ¿Cuántas unidades obtienes al descomponer 1 decena?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Subtraction with borrowing\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-2-suma-resta/L010.html",
    modulo: "Módulo 2 · Suma y resta",
    numero: "L010",
    titulo: "Suma y resta combinadas",
    objetivos: [
      "Resolver expresiones que combinan sumas y restas.",
      "Aplicar el orden correcto de operaciones (de izquierda a derecha)."
    ],
    previos: "L009: resta con descomposición.",
    intro: "En la vida real, a menudo necesitamos sumar y restar en el mismo problema. Por ejemplo, cuando calculamos cuánto dinero nos queda después de ganar y gastar.",
    conceptual: "Cuando una expresión tiene solo sumas y restas, se resuelve de izquierda a derecha, en el orden en que aparecen las operaciones. No hay prioridad entre suma y resta; se hace lo que viene primero al leer.",
    desarrollo: [
      "Leer la expresión de izquierda a derecha.",
      "Realizar la primera operación (suma o resta).",
      "Con el resultado, realizar la siguiente operación.",
      "Continuar hasta terminar todas las operaciones.",
      "Verificar el resultado."
    ],
    ejemplos: [
      "Ejemplo 1: 10 + 5 - 3 = 12 (primero 10+5=15, luego 15-3=12).",
      "Ejemplo 2: 20 - 7 + 4 = 17 (primero 20-7=13, luego 13+4=17).",
      "Ejemplo 3: 15 + 8 - 6 + 2 = 19 (15+8=23, 23-6=17, 17+2=19)."
    ],
    errores: [
      "Hacer todas las sumas primero y luego las restas (incorrecto).",
      "No seguir el orden de izquierda a derecha.",
      "Olvidar el signo de cada número."
    ],
    aplicaciones: [
      "Calcular saldo bancario después de depósitos y retiros.",
      "Calcular puntuación en un juego con puntos ganados y perdidos.",
      "Calcular inventario después de entradas y salidas."
    ],
    resumen: "Las sumas y restas combinadas se resuelven de izquierda a derecha, en el orden en que aparecen las operaciones.",
    ejercicios: [
      "Calcula: 25 + 10 - 8.",
      "Calcula: 40 - 15 + 7.",
      "Calcula: 12 + 5 - 3 + 6."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 30 + 12 - 7 + 4.",
      "Pregunta 2: ¿En qué orden se resuelven las sumas y restas combinadas?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Addition and subtraction\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-2-suma-resta/L011.html",
    modulo: "Módulo 2 · Suma y resta",
    numero: "L011",
    titulo: "Problemas de suma y resta",
    objetivos: [
      "Leer un problema verbal e identificar si requiere suma o resta.",
      "Traducir el problema a una expresión aritmética.",
      "Resolver y verificar que la respuesta tenga sentido."
    ],
    previos: "L010: suma y resta combinadas.",
    intro: "Los problemas verbales nos desafían a traducir una situación de la vida real a matemáticas. La clave está en identificar qué se pide y qué operación usar.",
    conceptual: "Las palabras clave nos guían: \"total\", \"juntos\", \"en conjunto\", \"suma\" indican adición. \"Cuántos quedan\", \"sobran\", \"menos\", \"diferencia\" indican sustracción. A veces necesitamos ambas operaciones.",
    desarrollo: [
      "Leer el problema completo.",
      "Identificar lo que se pregunta.",
      "Identificar los datos relevantes.",
      "Elegir la operación (o operaciones).",
      "Resolver y verificar."
    ],
    ejemplos: [
      "Ejemplo 1: \"María tenía 15 caramelos, compró 8 más y se comió 3. ¿Cuántos le quedan?\" → 15 + 8 - 3 = 20.",
      "Ejemplo 2: \"Un autobús tiene 40 pasajeros. En una parada suben 12 y bajan 7. ¿Cuántos hay ahora?\" → 40 + 12 - 7 = 45.",
      "Ejemplo 3: \"Tengo 100 pesos, gasto 25 en un libro y 30 en un cuaderno. ¿Cuánto me queda?\" → 100 - 25 - 30 = 45."
    ],
    errores: [
      "No identificar cuál es la pregunta real del problema.",
      "Usar datos irrelevantes.",
      "No verificar si la respuesta tiene sentido."
    ],
    aplicaciones: [
      "Presupuesto personal: ingresos y gastos.",
      "Inventario de una tienda: entradas y salidas de productos.",
      "Puntuación en juegos: puntos ganados y perdidos."
    ],
    resumen: "Para resolver problemas de suma y resta, identificamos qué se pregunta, elegimos la operación correcta según las palabras clave, y verificamos que la respuesta tenga sentido.",
    ejercicios: [
      "Problema: Una librería vendió 45 libros el lunes y 38 el martes. ¿Cuántos vendió en total?",
      "Problema: Un tanque tiene 200 litros de agua. Se usan 45 litros por la mañana y 38 por la tarde. ¿Cuántos quedan?",
      "Problema: Pedro tiene 75 figuritas, intercambia 12 por 8 nuevas. ¿Cuántas tiene ahora?"
    ],
    evaluacion: [
      "Pregunta 1: Resuelve: \"Una tienda tenía 80 camisetas, vendió 25 y recibió 30 nuevas. ¿Cuántas tiene ahora?\"",
      "Pregunta 2: Explica con tus propias palabras cómo decides si sumar o restar en un problema."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 2.",
      "Khan Academy. \"Addition and subtraction word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 3: Multiplicación ---
  {
    archivo: "modulo-3-multiplicacion/L012.html",
    modulo: "Módulo 3 · Multiplicación",
    numero: "L012",
    titulo: "Multiplicación como suma repetida",
    objetivos: [
      "Entender la multiplicación como suma de sumandos iguales.",
      "Traducir una suma repetida a una multiplicación.",
      "Calcular productos simples usando suma repetida."
    ],
    previos: "L011: problemas de suma y resta.",
    intro: "La multiplicación es una forma abreviada de sumar el mismo número varias veces. En lugar de escribir 5 + 5 + 5 + 5, podemos escribir 4 × 5.",
    conceptual: "Multiplicar significa sumar un número (llamado multiplicando) tantas veces como indique otro número (llamado multiplicador). El resultado se llama producto. 4 × 5 significa \"4 veces el número 5\" o \"sumar 5 cuatro veces\".",
    desarrollo: [
      "Identificar el número que se repite (multiplicando).",
      "Identificar cuántas veces se repite (multiplicador).",
      "Escribir la suma repetida.",
      "Escribir la multiplicación equivalente.",
      "Calcular el producto."
    ],
    ejemplos: [
      "Ejemplo 1: 5 + 5 + 5 = 15 es lo mismo que 3 × 5 = 15.",
      "Ejemplo 2: 2 + 2 + 2 + 2 + 2 = 10 es lo mismo que 5 × 2 = 10.",
      "Ejemplo 3: 4 × 3 significa sumar 3 cuatro veces: 3 + 3 + 3 + 3 = 12."
    ],
    errores: [
      "Confundir el multiplicando con el multiplicador (aunque el resultado sea el mismo).",
      "Creer que multiplicar siempre hace el número más grande (no es cierto con 0 o 1).",
      "Contar una vez de más o de menos en la suma repetida."
    ],
    aplicaciones: [
      "Calcular el costo de varios artículos iguales.",
      "Calcular el total de objetos en grupos iguales.",
      "Calcular distancias repetidas."
    ],
    resumen: "La multiplicación es suma repetida de un mismo número. El primer factor indica cuántas veces se suma y el segundo qué número se suma.",
    ejercicios: [
      "Escribe como multiplicación: 4 + 4 + 4 + 4.",
      "Escribe como multiplicación: 7 + 7 + 7.",
      "Calcula: 3 × 6 usando suma repetida."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 5 × 4? Explica usando suma repetida.",
      "Pregunta 2: Escribe como suma repetida: 6 × 3."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 3.",
      "Khan Academy. \"Multiplication intro\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-3-multiplicacion/L013.html",
    modulo: "Módulo 3 · Multiplicación",
    numero: "L013",
    titulo: "Tablas de multiplicar del 1 al 5",
    objetivos: [
      "Memorizar las tablas de multiplicar del 1 al 5.",
      "Aplicar las tablas en cálculos rápidos.",
      "Reconocer patrones en las tablas."
    ],
    previos: "L012: multiplicación como suma repetida.",
    intro: "Las tablas de multiplicar son herramientas fundamentales que nos permiten calcular productos rápidamente sin tener que sumar repetidamente cada vez.",
    conceptual: "La tabla del n muestra los resultados de multiplicar n por 1, 2, 3, ..., 10. Por ejemplo, la tabla del 3 es: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30. Hay patrones que nos ayudan a memorizarlas.",
    desarrollo: [
      "Tabla del 1: todos los números son iguales al multiplicador.",
      "Tabla del 2: números pares, se salta de 2 en 2.",
      "Tabla del 3: se salta de 3 en 3.",
      "Tabla del 4: se salta de 4 en 4 (doble del 2).",
      "Tabla del 5: terminan en 0 o en 5."
    ],
    ejemplos: [
      "Ejemplo 1: Tabla del 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.",
      "Ejemplo 2: Tabla del 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50.",
      "Ejemplo 3: 4 × 3 = 12 (tabla del 4, tercer múltiplo)."
    ],
    errores: [
      "Confundir tablas (ej: decir que 7 × 3 = 21 cuando es 7 × 3 = 21, correcto, pero confundir con tabla del 7).",
      "Olvidar que cualquier número multiplicado por 0 da 0.",
      "Olvidar que cualquier número multiplicado por 1 da el mismo número."
    ],
    aplicaciones: [
      "Calcular el precio de varios artículos iguales rápidamente.",
      "Calcular el total de objetos en grupos iguales.",
      "Calcular áreas de rectángulos (lado × lado)."
    ],
    resumen: "Las tablas del 1 al 5 son: 1 (identidad), 2 (pares), 3 (múltiplos de 3), 4 (múltiplos de 4), 5 (terminan en 0 o 5).",
    ejercicios: [
      "Completa: 4 × 3 = __, 5 × 4 = __, 2 × 7 = __.",
      "Completa: 3 × 8 = __, 1 × 9 = __, 5 × 0 = __.",
      "¿Cuánto es 4 × 6?"
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 3 × 7?",
      "Pregunta 2: Escribe los primeros 5 múltiplos de 4."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 3.",
      "Khan Academy. \"Multiplication facts\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-3-multiplicacion/L014.html",
    modulo: "Módulo 3 · Multiplicación",
    numero: "L014",
    titulo: "Tablas de multiplicar del 6 al 10",
    objetivos: [
      "Memorizar las tablas de multiplicar del 6 al 10.",
      "Aplicar las tablas en cálculos rápidos.",
      "Reconocer la tabla del 10 como caso especial."
    ],
    previos: "L013: tablas del 1 al 5.",
    intro: "Después de aprender las tablas del 1 al 5, completamos con las del 6 al 10. La tabla del 10 es especialmente fácil porque solo hay que agregar un cero al final.",
    conceptual: "Las tablas del 6 al 10 siguen el mismo patrón que las anteriores: se salta de n en n. La tabla del 10 es especial porque multiplicar por 10 equivale a agregar un cero a la derecha del número.",
    desarrollo: [
      "Tabla del 6: se salta de 6 en 6.",
      "Tabla del 7: se salta de 7 en 7.",
      "Tabla del 8: se salta de 8 en 8.",
      "Tabla del 9: se salta de 9 en 9 (los dígitos suman 9).",
      "Tabla del 10: agregar un cero al final del número."
    ],
    ejemplos: [
      "Ejemplo 1: Tabla del 6: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60.",
      "Ejemplo 2: Tabla del 9: 9, 18, 27, 36, 45, 54, 63, 72, 81, 90 (9+0=9, 8+1=9, etc.).",
      "Ejemplo 3: 7 × 10 = 70 (agregar un cero al 7)."
    ],
    errores: [
      "Confundir 6 × 8 con 8 × 6 (el resultado es el mismo, 48).",
      "Olvidar que multiplicar por 10 agrega un cero, no cambia el número.",
      "Confundir la tabla del 9 con la del 6."
    ],
    aplicaciones: [
      "Calcular precios de varios artículos rápidamente.",
      "Calcular minutos en horas (60 minutos = 6 × 10).",
      "Calcular centímetros en decímetros (10 cm = 1 dm)."
    ],
    resumen: "Las tablas del 6 al 10 completan las multiplicaciones básicas. La tabla del 10 es especial: multiplicar por 10 equivale a agregar un cero al final.",
    ejercicios: [
      "Completa: 6 × 7 = __, 9 × 5 = __, 10 × 8 = __.",
      "Completa: 7 × 6 = __, 8 × 4 = __, 10 × 0 = __.",
      "¿Cuánto es 9 × 9?"
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 8 × 7?",
      "Pregunta 2: ¿Cuánto es 6 × 10? Explica por qué."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 3.",
      "Khan Academy. \"Multiplication facts\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-3-multiplicacion/L015.html",
    modulo: "Módulo 3 · Multiplicación",
    numero: "L015",
    titulo: "Multiplicar por 10, 100 y 1000",
    objetivos: [
      "Multiplicar números naturales por 10, 100 y 1000.",
      "Entender que multiplicar por 10^n agrega n ceros al final."
    ],
    previos: "L014: tablas del 6 al 10.",
    intro: "Multiplicar por 10, 100 o 1000 es una operación muy común y tiene un truco muy simple: agregar ceros al final del número.",
    conceptual: "Multiplicar por 10 agrega un cero al final. Multiplicar por 100 agrega dos ceros. Multiplicar por 1000 agrega tres ceros. Esto se debe al sistema posicional: cada cero desplazado a la izquierda multiplica por 10.",
    desarrollo: [
      "Para multiplicar por 10: agregar un cero al final del número.",
      "Para multiplicar por 100: agregar dos ceros al final.",
      "Para multiplicar por 1000: agregar tres ceros al final.",
      "Esto funciona para cualquier número natural."
    ],
    ejemplos: [
      "Ejemplo 1: 25 × 10 = 250 (agregar un cero).",
      "Ejemplo 2: 25 × 100 = 2500 (agregar dos ceros).",
      "Ejemplo 3: 25 × 1000 = 25000 (agregar tres ceros).",
      "Ejemplo 4: 7 × 100 = 700."
    ],
    errores: [
      "Agregar solo un cero al multiplicar por 100.",
      "Olvidar que esto solo funciona con 10, 100, 1000 (no con 20 o 300 directamente).",
      "Confundir con dividir por 10 (que quita un cero)."
    ],
    aplicaciones: [
      "Convertir unidades (metros a decímetros, etc.).",
      "Calcular precios de grandes cantidades.",
      "Calcular distancias en escalas."
    ],
    resumen: "Multiplicar por 10 agrega un cero, por 100 agrega dos ceros, por 1000 agrega tres ceros al final del número.",
    ejercicios: [
      "Calcula: 43 × 10.",
      "Calcula: 43 × 100.",
      "Calcula: 7 × 1000.",
      "Calcula: 125 × 100."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 56 × 100?",
      "Pregunta 2: ¿Cuántos ceros se agregan al multiplicar por 1000?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 3.",
      "Khan Academy. \"Multiplication by 10s\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-3-multiplicacion/L016.html",
    modulo: "Módulo 3 · Multiplicación",
    numero: "L016",
    titulo: "Multiplicación de números de dos cifras",
    objetivos: [
      "Multiplicar un número de dos cifras por un número de una cifra.",
      "Usar el algoritmo de multiplicación vertical con acarreo."
    ],
    previos: "L015: multiplicar por 10, 100, 1000.",
    intro: "Cuando multiplicamos un número de dos cifras por uno de una cifra, usamos un algoritmo vertical similar a la suma con acarreo, pero multiplicando cada columna.",
    conceptual: "Para multiplicar un número de dos cifras por uno de una cifra, multiplicamos primero las unidades, luego las decenas, acarreando cuando el producto de una columna es 10 o más.",
    desarrollo: [
      "Escribir el número de dos cifras arriba y el de una cifra abajo, alineados a la derecha.",
      "Multiplicar el número de abajo por las unidades del de arriba.",
      "Si el resultado es 10 o más, acarrear la decena.",
      "Multiplicar el número de abajo por las decenas del de arriba, sumando el acarreo.",
      "Escribir el resultado final."
    ],
    ejemplos: [
      "Ejemplo 1: 24 × 3 = 72 (3×4=12, escribir 2 acarrear 1; 3×2=6+1=7).",
      "Ejemplo 2: 37 × 4 = 148 (4×7=28, escribir 8 acarrear 2; 4×3=12+2=14).",
      "Ejemplo 3: 56 × 7 = 392 (7×6=42, escribir 2 acarrear 4; 7×5=35+4=39)."
    ],
    errores: [
      "Olvidar sumar el acarreo en la segunda multiplicación.",
      "Acarrear el producto completo en lugar de solo la decena.",
      "No alinear correctamente los números."
    ],
    aplicaciones: [
      "Calcular el costo total de varios artículos del mismo precio.",
      "Calcular el área de rectángulos con lados de dos cifras.",
      "Calcular minutos en varias horas."
    ],
    resumen: "La multiplicación de dos cifras por una cifra se hace columna por columna, acarreando cuando el producto supera 9.",
    ejercicios: [
      "Calcula: 23 × 4.",
      "Calcula: 38 × 5.",
      "Calcula: 47 × 6.",
      "Calcula: 52 × 8."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 39 × 7?",
      "Pregunta 2: ¿Qué haces cuando el producto de las unidades es mayor que 9?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 3.",
      "Khan Academy. \"Multi-digit multiplication\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 4: División ---
  {
    archivo: "modulo-4-division/L017.html",
    modulo: "Módulo 4 · División",
    numero: "L017",
    titulo: "División como reparto equitativo",
    objetivos: [
      "Entender la división como repartir en partes iguales.",
      "Representar una división con dibujos o materiales concretos.",
      "Identificar el dividendo, el divisor y el cociente."
    ],
    previos: "L016: multiplicación de números de dos cifras.",
    intro: "La división es la operación inversa de la multiplicación. Nos permite repartir una cantidad en partes iguales o saber cuántos grupos de un tamaño determinado se pueden formar.",
    conceptual: "Dividir significa repartir una cantidad total (dividendo) en un número determinado de partes iguales (divisor). El resultado de cada parte se llama cociente. 12 ÷ 3 = 4 significa \"repartir 12 objetos entre 3 personas, cada una recibe 4\".",
    desarrollo: [
      "Identificar la cantidad total (dividendo).",
      "Identificar en cuántas partes se reparte (divisor).",
      "Repartir los objetos uno por uno en cada parte hasta terminar.",
      "Contar cuántos objetos recibió cada parte (cociente)."
    ],
    ejemplos: [
      "Ejemplo 1: 12 ÷ 3 = 4 (12 galletas repartidas entre 3 niños, cada uno recibe 4).",
      "Ejemplo 2: 15 ÷ 5 = 3 (15 lápices repartidos en 5 cajas, cada caja recibe 3).",
      "Ejemplo 3: 20 ÷ 4 = 5 (20 manzanas repartidas en 4 canastas, cada canasta recibe 5)."
    ],
    errores: [
      "Confundir dividendo con divisor (12 ÷ 3 no es lo mismo que 3 ÷ 12 en este contexto).",
      "Repartir de forma desigual (cada parte debe recibir lo mismo).",
      "Olvidar que la división es la inversa de la multiplicación."
    ],
    aplicaciones: [
      "Repartir golosinas equitativamente entre amigos.",
      "Distribuir materiales escolares en grupos.",
      "Dividir una cuenta entre varias personas."
    ],
    resumen: "La división como reparto equitativo reparte una cantidad total en partes iguales. El dividendo es lo total, el divisor es cuántas partes, y el cociente es lo que recibe cada parte.",
    ejercicios: [
      "Reparte 16 objetos entre 4 personas. ¿Cuántos recibe cada una?",
      "Reparte 21 objetos entre 7 personas. ¿Cuántos recibe cada una?",
      "Escribe como división: repartir 18 libros en 6 estanterías."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 24 ÷ 6? Explica con un ejemplo de reparto.",
      "Pregunta 2: ¿Cuál es el dividendo en 15 ÷ 5?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 4.",
      "Khan Academy. \"Division intro\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-4-division/L018.html",
    modulo: "Módulo 4 · División",
    numero: "L018",
    titulo: "División como relación con la multiplicación",
    objetivos: [
      "Entender que la división es la operación inversa de la multiplicación.",
      "Usar las tablas de multiplicar para resolver divisiones.",
      "Verificar una división multiplicando el cociente por el divisor."
    ],
    previos: "L017: división como reparto equitativo.",
    intro: "Como la división es la inversa de la multiplicación, podemos usar las tablas de multiplicar para resolver divisiones rápidamente.",
    conceptual: "Si sabemos que 4 × 3 = 12, entonces sabemos que 12 ÷ 4 = 3 y 12 ÷ 3 = 4. Para verificar una división, multiplicamos el cociente por el divisor y debemos obtener el dividendo.",
    desarrollo: [
      "Identificar la división a resolver (ej: 20 ÷ 5).",
      "Preguntar: ¿qué número multiplicado por el divisor da el dividendo? (¿5 × ? = 20?).",
      "Buscar en la tabla de multiplicar del divisor.",
      "El resultado es el cociente.",
      "Verificar multiplicando cociente × divisor = dividendo."
    ],
    ejemplos: [
      "Ejemplo 1: 20 ÷ 5 = 4 porque 5 × 4 = 20. Verificación: 4 × 5 = 20 ✓.",
      "Ejemplo 2: 36 ÷ 6 = 6 porque 6 × 6 = 36. Verificación: 6 × 6 = 36 ✓.",
      "Ejemplo 3: 45 ÷ 9 = 5 porque 9 × 5 = 45. Verificación: 5 × 9 = 45 ✓."
    ],
    errores: [
      "No verificar el resultado.",
      "Confundir el orden al verificar (cociente × divisor, no divisor × dividendo).",
      "Intentar dividir números que no están en las tablas aprendidas."
    ],
    aplicaciones: [
      "Verificar cálculos de distribución.",
      "Calcular cuántos grupos se pueden formar.",
      "Comprobar respuestas de problemas de reparto."
    ],
    resumen: "La división es la inversa de la multiplicación. Usamos las tablas para resolver divisiones y verificamos multiplicando cociente × divisor.",
    ejercicios: [
      "Resuelve usando tablas: 28 ÷ 7.",
      "Resuelve usando tablas: 35 ÷ 5.",
      "Verifica: 24 ÷ 8 = 3 (¿3 × 8 = 24?).",
      "Verifica: 27 ÷ 9 = 2 (¿2 × 9 = 27?)."
    ],
    evaluacion: [
      "Pregunta 1: Resuelve y verifica: 42 ÷ 6.",
      "Pregunta 2: ¿Por qué se dice que la división es la inversa de la multiplicación?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 4.",
      "Khan Academy. \"Relating multiplication and division\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-4-division/L019.html",
    modulo: "Módulo 4 · División",
    numero: "L019",
    titulo: "División exacta y con residuo",
    objetivos: [
      "Identificar cuándo una división es exacta (sin residuo).",
      "Identificar cuándo una división tiene residuo.",
      "Escribir el resultado con residuo cuando corresponde."
    ],
    previos: "L018: división como relación con la multiplicación.",
    intro: "No todas las divisiones quedan exactas. A veces sobran objetos que no se pueden distribuir equitativamente. Ese sobrante se llama residuo.",
    conceptual: "Una división es exacta cuando el dividendo se puede distribuir equitativamente entre el divisor sin que sobrenga nada. Cuando sobra algo, decimos que la división tiene residuo. El residuo siempre es menor que el divisor.",
    desarrollo: [
      "Intentar repartir equitativamente.",
      "Si no sobra nada, la división es exacta.",
      "Si sobra algo, ese es el residuo.",
      "Escribir el resultado como: cociente con residuo r (ej: 7 ÷ 2 = 3 con residuo 1).",
      "Verificar: (cociente × divisor) + residuo = dividendo."
    ],
    ejemplos: [
      "Ejemplo 1: 10 ÷ 3 = 3 con residuo 1 (3×3=9, sobra 1). Verificación: (3×3)+1 = 10 ✓.",
      "Ejemplo 2: 14 ÷ 4 = 3 con residuo 2 (4×3=12, sobra 2). Verificación: (4×3)+2 = 14 ✓.",
      "Ejemplo 3: 20 ÷ 5 = 4 exacto (no hay residuo)."
    ],
    errores: [
      "Olvidar que el residuo debe ser menor que el divisor.",
      "No verificar el resultado.",
      "Decir que una división es exacta cuando tiene residuo."
    ],
    aplicaciones: [
      "Repartir objetos que no se dividen equitativamente (ej: 10 galletas entre 3 personas).",
      "Calcular cuántos grupos completos se pueden formar y cuántos sobran.",
      "Calcular semanas y días restantes en un período."
    ],
    resumen: "Una división exacta no tiene residuo. Cuando hay residuo, escribimos el cociente y el residuo, y verificamos con (cociente × divisor) + residuo = dividendo.",
    ejercicios: [
      "Calcula: 17 ÷ 5 (indica cociente y residuo).",
      "Calcula: 22 ÷ 4 (indica cociente y residuo).",
      "¿Es 15 ÷ 3 exacta o tiene residuo?",
      "¿Es 17 ÷ 4 exacta o tiene residuo?"
    ],
    evaluacion: [
      "Pregunta 1: Resuelve y verifica: 23 ÷ 6.",
      "Pregunta 2: ¿Cuál es el residuo máximo posible al dividir entre 4?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 4.",
      "Khan Academy. \"Division with remainders\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-4-division/L020.html",
    modulo: "Módulo 4 · División",
    numero: "L020",
    titulo: "Problemas de división",
    objetivos: [
      "Leer un problema verbal e identificar si requiere división.",
      "Traducir el problema a una expresión de división.",
      "Resolver e interpretar el residuo en el contexto del problema."
    ],
    previos: "L019: división exacta y con residuo.",
    intro: "Los problemas de división nos preguntan cómo repartir algo equitativamente o cuántos grupos se pueden formar. El residuo puede tener un significado práctico importante.",
    conceptual: "En problemas de división, identificamos: ¿qué se reparte? (dividendo), ¿entre cuántas partes o en grupos de qué tamaño? (divisor). Si hay residuo, decidimos si se ignora, se redondea o se distribuye de otra forma.",
    desarrollo: [
      "Leer el problema completo.",
      "Identificar lo que se pregunta.",
      "Identificar el dividendo (cantidad total) y el divisor (número de partes o tamaño de grupo).",
      "Elegir la operación: división.",
      "Resolver e interpretar el residuo según el contexto.",
      "Verificar."
    ],
    ejemplos: [
      "Ejemplo 1: \"24 galletas se reparten entre 6 niños. ¿Cuántas recibe cada uno?\" → 24 ÷ 6 = 4 galletas cada uno.",
      "Ejemplo 2: \"Un autobús tiene 40 asientos y cada fila tiene 5 asientos. ¿Cuántas filas hay?\" → 40 ÷ 5 = 8 filas.",
      "Ejemplo 3: \"25 alumnos se dividen en grupos de 4. ¿Cuántos grupos completos hay y cuántos alumnos quedan sin grupo?\" → 25 ÷ 4 = 6 grupos con residuo 1 alumno."
    ],
    errores: [
      "No interpretar el residuo en el contexto del problema.",
      "Confundir dividendo con divisor.",
      "Redondear hacia arriba cuando no debería (ej: no se puede entregar media galleta)."
    ],
    aplicaciones: [
      "Distribuir materiales escolares equitativamente.",
      "Calcular cuántos autos se necesitan para transportar un grupo.",
      "Dividir una pizza entre varias personas."
    ],
    resumen: "En problemas de división, identificamos el dividendo y el divisor, resolvemos e interpretamos el residuo según el contexto del problema.",
    ejercicios: [
      "Problema: 36 lápices se reparten entre 9 estudiantes. ¿Cuántos lápices recibe cada uno?",
      "Problema: Un autobús tiene 48 asientos, cada fila tiene 6. ¿Cuántas filas hay?",
      "Problema: 29 alumnos forman grupos de 5. ¿Cuántos grupos completos hay y cuántos alumnos sobran?"
    ],
    evaluacion: [
      "Pregunta 1: Resuelve: \"20 manzanas se reparten en 4 canastas. ¿Cuántas manzanas en cada canasta?\"",
      "Pregunta 2: Explica qué significa el residuo en el problema de los 29 alumnos en grupos de 5."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 4.",
      "Khan Academy. \"Division word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 5: Propiedades ---
  {
    archivo: "modulo-5-propiedades/L021.html",
    modulo: "Módulo 5 · Propiedades de las operaciones",
    numero: "L021",
    titulo: "Propiedad conmutativa",
    objetivos: [
      "Entender que el orden de los factores no altera el producto en la multiplicación.",
      "Entender que el orden de los sumandos no altera la suma en la adición.",
      "Aplicar la propiedad conmutativa para facilitar cálculos."
    ],
    previos: "L020: problemas de división.",
    intro: "Algunas operaciones nos permiten cambiar el orden de los números sin cambiar el resultado. Esto nos da flexibilidad para calcular de forma más cómoda.",
    conceptual: "La propiedad conmutativa dice que: en la suma, a + b = b + a; en la multiplicación, a × b = b × a. No se aplica a la resta ni a la división (el orden sí importa ahí).",
    desarrollo: [
      "Identificar la operación (suma o multiplicación).",
      "Cambiar el orden de los números.",
      "Verificar que el resultado sea el mismo.",
      "Usar la propiedad para hacer cálculos más fáciles."
    ],
    ejemplos: [
      "Ejemplo 1: 3 + 7 = 7 + 3 = 10 (conmutativa de la suma).",
      "Ejemplo 2: 4 × 6 = 6 × 4 = 24 (conmutativa de la multiplicación).",
      "Ejemplo 3: 8 - 3 ≠ 3 - 8 (la resta NO es conmutativa: 8-3=5, 3-8=-5).",
      "Ejemplo 4: 12 ÷ 4 ≠ 4 ÷ 12 (la división NO es conmutativa)."
    ],
    errores: [
      "Aplicar la conmutativa a la resta o la división.",
      "Pensar que cambiar el orden siempre da el mismo resultado en cualquier operación.",
      "Confundir con la propiedad asociativa."
    ],
    aplicaciones: [
      "Sumar en el orden que resulte más fácil (ej: 2 + 8 + 5 es más fácil como 8 + 2 + 5 = 10 + 5).",
      "Multiplicar en el orden que resulte más fácil.",
      "Organizar cálculos mentales."
    ],
    resumen: "La propiedad conmutativa se aplica a la suma y la multiplicación: cambiar el orden no cambia el resultado. No se aplica a la resta ni a la división.",
    ejercicios: [
      "Escribe la suma conmutativa: 5 + 8 = __ + __.",
      "Escribe la multiplicación conmutativa: 7 × 3 = __ × __.",
      "¿Es conmutativa la resta? 9 - 4 = __, 4 - 9 = __."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 6 + 9? ¿Y 9 + 6? ¿Es el mismo resultado?",
      "Pregunta 2: Explica con un ejemplo por qué la resta no es conmutativa."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 5.",
      "Khan Academy. \"Commutative property\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-5-propiedades/L022.html",
    modulo: "Módulo 5 · Propiedades de las operaciones",
    numero: "L022",
    titulo: "Propiedad asociativa",
    objetivos: [
      "Entender que agrupar números de forma distinta no altera el resultado en suma y multiplicación.",
      "Aplicar la propiedad asociativa para facilitar cálculos."
    ],
    previos: "L021: propiedad conmutativa.",
    intro: "Cuando sumamos o multiplicamos tres o más números, podemos agruparlos de diferentes formas sin cambiar el resultado. Esto nos ayuda a hacer cálculos más sencillos.",
    conceptual: "La propiedad asociativa dice que: en la suma, (a + b) + c = a + (b + c); en la multiplicación, (a × b) × c = a × (b × c). Los paréntesis indican qué operación se hace primero.",
    desarrollo: [
      "Identificar la operación (suma o multiplicación) con tres o más números.",
      "Cambiar el agrupamiento usando paréntesis.",
      "Verificar que el resultado sea el mismo.",
      "Usar el agrupamiento que haga el cálculo más fácil."
    ],
    ejemplos: [
      "Ejemplo 1: (2 + 3) + 4 = 5 + 4 = 9; 2 + (3 + 4) = 2 + 7 = 9 (asociativa de la suma).",
      "Ejemplo 2: (2 × 3) × 4 = 6 × 4 = 24; 2 × (3 × 4) = 2 × 12 = 24 (asociativa de la multiplicación).",
      "Ejemplo 3: Calcular (25 + 15) + 5 es más fácil como 25 + (15 + 5) = 25 + 20 = 45."
    ],
    errores: [
      "Aplicar la asociativa a la resta o la división.",
      "Confundir el orden de las operaciones dentro de los paréntesis.",
      "Pensar que cambiar el paréntesis cambia el resultado en resta/división."
    ],
    aplicaciones: [
      "Agrupar números para formar decenas o centenas (ej: 7 + 8 + 3 = 7 + (8 + 3) = 7 + 11 = 18).",
      "Agrupar factores para formar productos fáciles (ej: 4 × 25 × 2 = 4 × (25 × 2) = 4 × 50 = 200).",
      "Simplificar cálculos mentales."
    ],
    resumen: "La propiedad asociativa se aplica a la suma y la multiplicación con tres o más números: cambiar el agrupamiento no cambia el resultado.",
    ejercicios: [
      "Escribe la suma asociativa: (4 + 5) + 6 = 4 + (__ + __).",
      "Escribe la multiplicación asociativa: (3 × 2) × 5 = 3 × (__ × __).",
      "Calcula más fácil: 8 + 12 + 5 usando la asociativa."
    ],
    evaluacion: [
      "Pregunta 1: Calcula (15 + 25) + 5 y 15 + (25 + 5). ¿Son iguales?",
      "Pregunta 2: Explica con un ejemplo por qué la división no es asociativa."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 5.",
      "Khan Academy. \"Associative property\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-5-propiedades/L023.html",
    modulo: "Módulo 5 · Propiedades de las operaciones",
    numero: "L023",
    titulo: "Propiedad distributiva",
    objetivos: [
      "Entender que multiplicar por una suma es lo mismo que multiplicar por cada sumando y luego sumar.",
      "Aplicar la propiedad distributiva para descomponer multiplicaciones difíciles."
    ],
    previos: "L022: propiedad asociativa.",
    intro: "La propiedad distributiva nos permite \"repartir\" una multiplicación sobre una suma o resta. Es muy útil para calcular mentalmente números grandes.",
    conceptual: "La propiedad distributiva dice que: a × (b + c) = (a × b) + (a × c) y a × (b - c) = (a × b) - (a × c). Multiplicamos por cada término dentro del paréntesis y luego sumamos o restamos los resultados.",
    desarrollo: [
      "Identificar una multiplicación por una suma o resta (a × (b + c)).",
      "Multiplicar a por cada término dentro del paréntesis.",
      "Sumar o restar los resultados parciales.",
      "Verificar que el resultado sea el mismo que calcular directamente."
    ],
    ejemplos: [
      "Ejemplo 1: 3 × (4 + 5) = (3 × 4) + (3 × 5) = 12 + 15 = 27. Verificación: 3 × 9 = 27 ✓.",
      "Ejemplo 2: 6 × (10 + 2) = (6 × 10) + (6 × 2) = 60 + 12 = 72.",
      "Ejemplo 3: 4 × 23 = 4 × (20 + 3) = (4 × 20) + (4 × 3) = 80 + 12 = 92 (cálculo mental)."
    ],
    errores: [
      "Olvidar multiplicar por todos los términos dentro del paréntesis.",
      "Multiplicar solo el primer término.",
      "Confundir con la propiedad asociativa."
    ],
    aplicaciones: [
      "Cálculo mental de multiplicaciones (ej: 7 × 16 = 7 × (10 + 6) = 70 + 42 = 112).",
      "Descomponer números grandes en partes más fáciles.",
      "Factorizar expresiones."
    ],
    resumen: "La propiedad distributiva reparte una multiplicación sobre una suma o resta: a × (b + c) = (a × b) + (a × c).",
    ejercicios: [
      "Aplica la distributiva: 5 × (3 + 7) = (5 × __) + (5 × __).",
      "Aplica la distributiva: 4 × (6 + 2) = (4 × __) + (4 × __).",
      "Calcula mentalmente: 8 × 14 = 8 × (10 + 4) = __ + __ = __."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 7 × 15 usando la propiedad distributiva.",
      "Pregunta 2: Escribe con tus propias palabras qué hace la propiedad distributiva."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 5.",
      "Khan Academy. \"Distributive property\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-5-propiedades/L024.html",
    modulo: "Módulo 5 · Propiedades de las operaciones",
    numero: "L024",
    titulo: "Elemento neutro e identidad",
    objetivos: [
      "Identificar el elemento neutro de la suma (0) y de la multiplicación (1).",
      "Entender que sumar 0 o multiplicar por 1 no cambia el número.",
      "Aplicar estos elementos en cálculos."
    ],
    previos: "L023: propiedad distributiva.",
    intro: "Hay números especiales que, al usarse en una operación con otro número, no lo cambian. Se llaman elementos neutros o de identidad.",
    conceptual: "El elemento neutro de la suma es 0: cualquier número más 0 sigue siendo el mismo número (a + 0 = a). El elemento neutro de la multiplicación es 1: cualquier número por 1 sigue siendo el mismo número (a × 1 = a).",
    desarrollo: [
      "Identificar el elemento neutro de la suma: 0.",
      "Identificar el elemento neutro de la multiplicación: 1.",
      "Aplicar a + 0 = a en sumas.",
      "Aplicar a × 1 = a en multiplicaciones.",
      "Verificar con ejemplos numéricos."
    ],
    ejemplos: [
      "Ejemplo 1: 15 + 0 = 15 (el 0 no cambia el 15).",
      "Ejemplo 2: 0 + 42 = 42 (el 0 no cambia el 42).",
      "Ejemplo 3: 23 × 1 = 23 (el 1 no cambia el 23).",
      "Ejemplo 4: 1 × 100 = 100 (el 1 no cambia el 100).",
      "Ejemplo 5: 7 × 0 = 0 (multiplicar por 0 da 0, esto es diferente al elemento neutro)."
    ],
    errores: [
      "Confundir el elemento neutro de la suma (0) con el de la multiplicación (1).",
      "Creer que multiplicar por 0 da el mismo número (en realidad da 0).",
      "Creer que sumar 1 da el mismo número (en realidad cambia el número)."
    ],
    aplicaciones: [
      "Simplificar expresiones algebraicas.",
      "Entender por qué sumar 0 no cambia un presupuesto.",
      "Entender por qué multiplicar por 1 no cambia una cantidad."
    ],
    resumen: "El elemento neutro de la suma es 0 (a + 0 = a) y el de la multiplicación es 1 (a × 1 = a). Multiplicar por 0 da 0, no es el elemento neutro.",
    ejercicios: [
      "Completa: 47 + 0 = __, 0 + 83 = __.",
      "Completa: 36 × 1 = __, 1 × 92 = __.",
      "¿Cuánto es 15 × 0?",
      "¿Cuánto es 15 + 0?"
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuál es el elemento neutro de la suma? ¿Y de la multiplicación?",
      "Pregunta 2: Explica por qué 7 × 0 = 0 no es usar el elemento neutro de la multiplicación."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 5.",
      "Khan Academy. \"Identity property\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 6: Enteros ---
  {
    archivo: "modulo-6-enteros/L025.html",
    modulo: "Módulo 6 · Números enteros",
    numero: "L025",
    titulo: "Números positivos y negativos",
    objetivos: [
      "Identificar números positivos y negativos.",
      "Entender qué representan los números negativos en contextos reales.",
      "Escribir números enteros con su signo."
    ],
    previos: "L024: elemento neutro e identidad.",
    intro: "Hasta ahora hemos trabajado con números naturales (positivos). Pero hay situaciones donde necesitamos números menores que cero, como temperaturas bajo cero o deudas.",
    conceptual: "Los números enteros incluyen los números positivos (>0), el cero y los números negativos (<0). Los negativos se escriben con un signo menos delante (-5, -10, -100) y representan cantidades en dirección opuesta o por debajo de un punto de referencia.",
    desarrollo: [
      "Identificar números positivos (mayores que cero).",
      "Identificar números negativos (menores que cero).",
      "Escribir números negativos con el signo menos.",
      "Entender el cero como punto de referencia (ni positivo ni negativo)."
    ],
    ejemplos: [
      "Ejemplo 1: Temperatura de -5°C significa 5 grados bajo cero.",
      "Ejemplo 2: Una deuda de $50 se representa como -50.",
      "Ejemplo 3: 100 metros sobre el nivel del mar = +100; 20 metros bajo el nivel del mar = -20.",
      "Ejemplo 4: +7 y -7 son opuestos (mismo valor absoluto, signo distinto)."
    ],
    errores: [
      "Olvidar el signo menos en los números negativos.",
      "Pensar que -5 es mayor que -2 (en realidad -5 < -2).",
      "Confundir el signo de resta con el signo de número negativo."
    ],
    aplicaciones: [
      "Temperaturas bajo cero.",
      "Deudas y saldos bancarios negativos.",
      "Elevación sobre o bajo el nivel del mar.",
      "Puntos perdidos en un juego."
    ],
    resumen: "Los números enteros incluyen positivos, cero y negativos. Los negativos se escriben con signo menos y representan cantidades en dirección opuesta a un punto de referencia.",
    ejercicios: [
      "Escribe como número entero: 5 grados bajo cero.",
      "Escribe como número entero: una deuda de $30.",
      "¿Es -8 mayor o menor que -3?",
      "Escribe el opuesto de +12."
    ],
    evaluacion: [
      "Pregunta 1: Representa como número entero: 15 metros bajo el nivel del mar.",
      "Pregunta 2: ¿El cero es positivo o negativo? Explica."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 6.",
      "Khan Academy. \"Negative numbers\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-6-enteros/L026.html",
    modulo: "Módulo 6 · Números enteros",
    numero: "L026",
    titulo: "La recta numérica con enteros",
    objetivos: [
      "Ubicar números enteros en una recta numérica.",
      "Comparar números enteros usando la recta numérica.",
      "Identificar el valor absoluto de un número entero."
    ],
    previos: "L025: números positivos y negativos.",
    intro: "La recta numérica nos ayuda a visualizar los números enteros y entender su orden relativa. El cero está en el centro, los positivos a la derecha y los negativos a la izquierda.",
    conceptual: "En una recta numérica, los números a la derecha son mayores que los de la izquierda. El valor absoluto de un número es su distancia desde el cero, sin importar el signo. |−5| = 5 y |5| = 5.",
    desarrollo: [
      "Dibujar una recta numérica con cero en el centro.",
      "Ubicar números positivos a la derecha del cero.",
      "Ubicar números negativos a la izquierda del cero.",
      "Comparar: el más a la derecha es mayor.",
      "Calcular valor absoluto: distancia desde el cero."
    ],
    ejemplos: [
      "Ejemplo 1: En la recta, -3 está a la izquierda de -2, así que -3 < -2.",
      "Ejemplo 2: +5 está a la derecha de +2, así que +5 > +2.",
      "Ejemplo 3: |-7| = 7 (distancia de -7 al cero es 7).",
      "Ejemplo 4: El opuesto de -4 es +4 (están a la misma distancia del cero en lados opuestos)."
    ],
    errores: [
      "Pensar que -10 es mayor que -2 porque 10 > 2 (en la recta, -10 está más a la izquierda).",
      "Olvidar que el valor absoluto siempre es positivo o cero.",
      "Ubicar los negativos a la derecha en lugar de a la izquierda."
    ],
    aplicaciones: [
      "Comparar temperaturas: -10°C es más frío que -2°C.",
      "Comparar saldos bancarios: -$100 es una deuda mayor que -$20.",
      "Calcular distancias sin importar la dirección."
    ],
    resumen: "En la recta numérica, los números a la derecha son mayores. Los negativos van a la izquierda del cero. El valor absoluto es la distancia desde el cero.",
    ejercicios: [
      "Ubica en una recta: -3, 0, +2, -5, +4.",
      "Compara: -7 ___ -3 (usa > o <).",
      "Calcula: |-6|, |+8|, |0|.",
      "¿Cuál es el opuesto de -9?"
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuál es mayor, -4 o -6? Explica usando la recta numérica.",
      "Pregunta 2: ¿Cuál es el valor absoluto de -15?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 6.",
      "Khan Academy. \"Number line\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-6-enteros/L027.html",
    modulo: "Módulo 6 · Números enteros",
    numero: "L027",
    titulo: "Suma de números enteros",
    objetivos: [
      "Sumar números enteros con el mismo signo.",
      "Sumar números enteros con signos diferentes.",
      "Aplicar reglas de signos en sumas."
    ],
    previos: "L026: recta numérica con enteros.",
    intro: "Sumar números enteros requiere atención a los signos. Dependiendo de si los números tienen el mismo signo o signos diferentes, la regla cambia.",
    conceptual: "Reglas para sumar enteros: (1) Mismo signo: sumar los valores absolutos y mantener el signo. (2) Signos diferentes: restar el valor absoluto menor del mayor y mantener el signo del número con mayor valor absoluto.",
    desarrollo: [
      "Identificar los signos de los números a sumar.",
      "Si tienen el mismo signo: sumar valores absolutos, mantener el signo.",
      "Si tienen signos diferentes: restar valores absolutos, mantener el signo del mayor.",
      "Verificar el resultado en la recta numérica."
    ],
    ejemplos: [
      "Ejemplo 1: 5 + 3 = 8 (mismo signo positivo, sumar 5+3=8, mantener +).",
      "Ejemplo 2: -5 + (-3) = -8 (mismo signo negativo, sumar 5+3=8, mantener -).",
      "Ejemplo 3: 7 + (-4) = 3 (signos diferentes, 7-4=3, el mayor valor absoluto es 7 positivo, resultado +3).",
      "Ejemplo 4: -7 + 4 = -3 (signos diferentes, 7-4=3, el mayor valor absoluto es 7 negativo, resultado -3)."
    ],
    errores: [
      "Sumar los valores absolutos sin importar los signos.",
      "Mantener el signo del número menor en lugar del mayor.",
      "Confundir las reglas de suma con las de multiplicación."
    ],
    aplicaciones: [
      "Calcular saldo bancario con depósitos y retiros.",
      "Calcular temperatura neta después de cambios.",
      "Calcular puntos en un juego con ganancias y pérdidas."
    ],
    resumen: "Para sumar enteros: mismo signo → sumar valores absolutos y mantener signo; signos diferentes → restar valores absolutos y mantener el signo del mayor.",
    ejercicios: [
      "Calcula: 6 + 4.",
      "Calcula: -6 + (-4).",
      "Calcula: 10 + (-6).",
      "Calcula: -10 + 6.",
      "Calcula: -3 + (-7)."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es -8 + 5?",
      "Pregunta 2: Explica con un ejemplo la regla para sumar enteros con signos diferentes."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 6.",
      "Khan Academy. \"Adding negative numbers\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-6-enteros/L028.html",
    modulo: "Módulo 6 · Números enteros",
    numero: "L028",
    titulo: "Resta de números enteros",
    objetivos: [
      "Entender que restar un número es lo mismo que sumar su opuesto.",
      "Restar números enteros transformando la resta en suma.",
      "Aplicar reglas de signos en restas."
    ],
    previos: "L027: suma de números enteros.",
    intro: "Restar números enteros puede parecer complicado, pero hay un truco: restar un número es equivalente a sumar su opuesto (cambiarle el signo).",
    conceptual: "La regla para restar enteros es: a - b = a + (-b). Cambiamos la resta por suma y cambiamos el signo del segundo número. Luego aplicamos las reglas de suma de enteros aprendidas.",
    desarrollo: [
      "Cambiar la resta por suma (a - b → a + (-b)).",
      "Cambiar el signo del segundo número.",
      "Aplicar las reglas de suma de enteros.",
      "Verificar el resultado."
    ],
    ejemplos: [
      "Ejemplo 1: 7 - 3 = 7 + (-3) = 4.",
      "Ejemplo 2: -5 - 3 = -5 + (-3) = -8.",
      "Ejemplo 3: 7 - (-3) = 7 + 3 = 10 (restar un negativo es sumar un positivo).",
      "Ejemplo 4: -7 - (-3) = -7 + 3 = -4."
    ],
    errores: [
      "Olvidar cambiar el signo del segundo número.",
      "Confundir restar un negativo con sumar un negativo.",
      "No transformar la resta en suma antes de aplicar reglas."
    ],
    aplicaciones: [
      "Calcular cambios de temperatura (ej: de 5°C a -3°C, ¿cuánto bajó?).",
      "Calcular diferencias de saldos bancarios.",
      "Calcular diferencias de elevación."
    ],
    resumen: "Para restar enteros, transformamos la resta en suma cambiando el signo del segundo número: a - b = a + (-b). Restar un negativo es sumar un positivo.",
    ejercicios: [
      "Calcula: 9 - 4.",
      "Calcula: -9 - 4.",
      "Calcula: 9 - (-4).",
      "Calcula: -9 - (-4).",
      "Calcula: 5 - (-8)."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es -6 - (-3)?",
      "Pregunta 2: Explica por qué restar un número negativo es lo mismo que sumar un positivo."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 6.",
      "Khan Academy. \"Subtracting negative numbers\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-6-enteros/L029.html",
    modulo: "Módulo 6 · Números enteros",
    numero: "L029",
    titulo: "Problemas con números enteros",
    objetivos: [
      "Leer un problema verbal e identificar cuándo usar números enteros.",
      "Traducir el problema a una expresión con enteros.",
      "Resolver e interpretar el resultado en el contexto."
    ],
    previos: "L028: resta de números enteros.",
    intro: "Los problemas con números enteros aparecen en contextos donde hay direcciones opuestas: temperaturas, deudas, alturas, puntos ganados y perdidos.",
    conceptual: "Para resolver problemas con enteros, identificamos qué representa el cero (punto de referencia), qué es positivo y qué es negativo, y luego aplicamos las operaciones aprendidas.",
    desarrollo: [
      "Identificar el punto de referencia (cero).",
      "Identificar qué cantidades son positivas y cuáles negativas.",
      "Traducir el problema a una expresión matemática.",
      "Resolver aplicando reglas de enteros.",
      "Interpretar el resultado en el contexto del problema."
    ],
    ejemplos: [
      "Ejemplo 1: \"La temperatura era de 5°C y bajó 8 grados. ¿Cuál es la temperatura ahora?\" → 5 + (-8) = -3°C.",
      "Ejemplo 2: \"Un submarino está a -40 metros y asciende 15 metros. ¿A qué profundidad está ahora?\" → -40 + 15 = -25 metros.",
      "Ejemplo 3: \"Tienes $20 y debes $35. ¿Cuál es tu saldo neto?\" → 20 + (-35) = -15 (debes $15).",
      "Ejemplo 4: \"La temperatura pasó de -10°C a 5°C. ¿Cuánto subió?\" → 5 - (-10) = 15°C."
    ],
    errores: [
      "No identificar correctamente el punto de referencia (cero).",
      "Asignar el signo incorrecto a las cantidades.",
      "No interpretar el resultado negativo en el contexto (ej: temperatura negativa es frío, no «cantidad negativa de frío»)."
    ],
    aplicaciones: [
      "Gestión de finanzas personales (ingresos y gastos).",
      "Control de temperaturas en refrigeración o calefacción.",
      "Puntuación en deportes o juegos.",
      "Altura sobre o bajo el nivel del mar."
    ],
    resumen: "Los problemas con enteros requieren identificar el punto de referencia, asignar signos correctos, aplicar operaciones de enteros e interpretar el resultado.",
    ejercicios: [
      "Problema: La temperatura es de 3°C y baja 7 grados. ¿Cuál es la temperatura ahora?",
      "Problema: Un buzo está a -12 metros y sube 5 metros. ¿A qué profundidad está?",
      "Problema: Tienes $50 y debes $70. ¿Cuál es tu saldo?",
      "Problema: La temperatura pasó de -5°C a 10°C. ¿Cuánto subió?"
    ],
    evaluacion: [
      "Pregunta 1: Resuelve: \"La temperatura es de -2°C y baja 6 grados más. ¿Cuál es la temperatura?\"",
      "Pregunta 2: Explica qué significa un saldo bancario de -$100."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 6.",
      "Khan Academy. \"Negative number word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 7: Fracciones ---
  {
    archivo: "modulo-7-fracciones/L030.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L030",
    titulo: "¿Qué es una fracción?",
    objetivos: [
      "Entender que una fracción representa partes de un todo.",
      "Identificar numerador y denominador.",
      "Representar fracciones con dibujos."
    ],
    previos: "L029: problemas con números enteros.",
    intro: "Las fracciones nos permiten hablar de partes de un todo, no solo de números enteros. Son útiles cuando algo se divide en partes iguales.",
    conceptual: "Una fracción tiene dos partes: el numerador (arriba) indica cuántas partes tomamos, y el denominador (abajo) indica en cuántas partes iguales se divide el todo. La fracción 3/4 significa \"3 de 4 partes iguales\".",
    desarrollo: [
      "Identificar el todo que se divide.",
      "Dividir el todo en partes iguales.",
      "Contar cuántas partes se toman (numerador).",
      "Contar en cuántas partes se divide el todo (denominador).",
      "Escribir la fracción como numerador/denominador."
    ],
    ejemplos: [
      "Ejemplo 1: Una pizza dividida en 8 partes iguales, se toman 3 → 3/8.",
      "Ejemplo 2: Una barra de chocolate dividida en 6 partes, se toman 2 → 2/6.",
      "Ejemplo 3: En 4/5, el numerador es 4 y el denominador es 5."
    ],
    errores: [
      "Confundir numerador con denominador.",
      "Dividir en partes no iguales (las fracciones requieren partes iguales).",
      "Pensar que un denominador mayor significa una fracción mayor (en realidad es al contrario si el numerador es el mismo)."
    ],
    aplicaciones: [
      "Dividir una pizza entre varios amigos.",
      "Medir ingredientes en recetas de cocina.",
      "Leer el progreso de una tarea (3 de 5 páginas leídas)."
    ],
    resumen: "Una fracción representa partes iguales de un todo. El numerador indica cuántas partes se toman y el denominador en cuántas partes iguales se divide el todo.",
    ejercicios: [
      "Identifica numerador y denominador en 5/8.",
      "Representa 2/3 con un dibujo de un círculo dividido en 3 partes.",
      "Si una torta se divide en 12 partes y se toman 5, ¿qué fracción se tomó?",
      "¿Qué representa el denominador en 3/7?"
    ],
    evaluacion: [
      "Pregunta 1: Escribe la fracción que representa tomar 3 partes de un todo dividido en 10 partes iguales.",
      "Pregunta 2: Explica con tus propias palabras qué es el numerador y qué es el denominador."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Fractions intro\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-7-fracciones/L031.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L031",
    titulo: "Fracciones propias, impropias y mixtas",
    objetivos: [
      "Diferenciar fracciones propias, impropias y mixtas.",
      "Convertir una fracción impropia en un número mixto.",
      "Convertir un número mixto en una fracción impropia."
    ],
    previos: "L030: ¿qué es una fracción?",
    intro: "No todas las fracciones son menores que 1. Algunas son iguales a 1 o mayores, y se pueden expresar de diferentes formas.",
    conceptual: "Una fracción propia tiene numerador menor que el denominador (es menor que 1). Una impropia tiene numerador mayor o igual al denominador (es mayor o igual a 1). Un número mixto combina un número entero y una fracción propia.",
    desarrollo: [
      "Identificar si el numerador es menor, igual o mayor que el denominador.",
      "Clasificar como propia, impropia o mixta.",
      "Para convertir impropia a mixto: dividir el numerador entre el denominador, el cociente es la parte entera y el residuo es el nuevo numerador.",
      "Para convertir mixto a impropia: multiplicar la parte entera por el denominador, sumar el numerador, escribir sobre el mismo denominador."
    ],
    ejemplos: [
      "Ejemplo 1: 3/4 es propia (3 < 4).",
      "Ejemplo 2: 9/4 es impropia (9 > 4), como mixto es 2 1/4 (9÷4=2 con residuo 1).",
      "Ejemplo 3: 2 1/3 como impropia es 7/3 (2×3+1=7, sobre 3).",
      "Ejemplo 4: 5/5 es impropia (es igual a 1)."
    ],
    errores: [
      "Confundir fracción propia con impropia.",
      "Al convertir a mixto, olvidar que el denominador se mantiene igual.",
      "Al convertir a impropia, olvidar sumar el numerador después de multiplicar."
    ],
    aplicaciones: [
      "Medidas en cocina (ej: 2 1/2 tazas de harina).",
      "Medidas de construcción (ej: 3 3/4 pulgadas).",
      "Distribución de recursos (ej: 7/3 de un recurso)."
    ],
    resumen: "Fracción propia: numerador < denominador (<1). Fracción impropia: numerador ≥ denominador (≥1). Número mixto: entero + fracción propia. Se convierten entre sí dividiendo o multiplicando y sumando.",
    ejercicios: [
      "Clasifica: 2/5, 7/4, 1 1/2, 8/8.",
      "Convierte a mixto: 11/3.",
      "Convierte a impropia: 3 2/5.",
      "¿Es 5/3 propia o impropia?"
    ],
    evaluacion: [
      "Pregunta 1: Convierte 17/5 a número mixto.",
      "Pregunta 2: Convierte 4 1/4 a fracción impropia.",
      "Pregunta 3: Explica la diferencia entre una fracción propia y una impropia."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Mixed numbers\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-7-fracciones/L032.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L032",
    titulo: "Fracciones equivalentes",
    objetivos: [
      "Entender que diferentes fracciones pueden representar la misma cantidad.",
      "Identificar fracciones equivalentes.",
      "Generar fracciones equivalentes multiplicando o dividiendo numerador y denominador por el mismo número."
    ],
    previos: "L031: fracciones propias, impropias y mixtas.",
    intro: "La misma cantidad puede escribirse como diferentes fracciones. Por ejemplo, medio puede escribirse como 1/2, 2/4, 3/6, etc. Todas son equivalentes.",
    conceptual: "Dos fracciones son equivalentes si representan la misma parte de un todo. Se obtienen multiplicando o dividiendo tanto el numerador como el denominador por el mismo número distinto de cero. Esto se basa en el principio de que cualquier número dividido por sí mismo da 1.",
    desarrollo: [
      "Identificar una fracción dada.",
      "Multiplicar numerador y denominador por el mismo número para obtener una equivalente.",
      "Dividir numerador y denominador por su factor común para simplificar.",
      "Verificar que fracciones sean equivalentes multiplicando en cruz."
    ],
    ejemplos: [
      "Ejemplo 1: 1/2 = 2/4 = 3/6 = 4/8 (multiplicar numerador y denominador por 2, 3, 4...).",
      "Ejemplo 2: 4/8 = 1/2 (dividir ambos entre 4).",
      "Ejemplo 3: ¿Son equivalentes 2/3 y 4/6? 2×6=12 y 3×4=12, sí son equivalentes.",
      "Ejemplo 4: ¿Son equivalentes 3/5 y 6/10? 3×10=30 y 5×6=30, sí son equivalentes."
    ],
    errores: [
      "Multiplicar o dividir solo el numerador o solo el denominador (debe ser ambos).",
      "Pensar que fracciones con números diferentes no pueden ser equivalentes.",
      "Dividir por un número que no divide exactamente a ambos."
    ],
    aplicaciones: [
      "Comparar recetas con diferentes medidas (ej: 1/2 taza = 2/4 taza).",
      "Entender que diferentes cortes de pizza pueden dar la misma cantidad.",
      "Simplificar fracciones para trabajar con números más pequeños."
    ],
    resumen: "Fracciones equivalentes representan la misma cantidad. Se obtienen multiplicando o dividiendo numerador y denominador por el mismo número. Se verifican multiplicando en cruz.",
    ejercicios: [
      "Escribe dos fracciones equivalentes a 1/3.",
      "Escribe dos fracciones equivalentes a 3/4.",
      "Simplifica: 8/12.",
      "¿Son equivalentes 2/5 y 6/15? Verifica."
    ],
    evaluacion: [
      "Pregunta 1: Escribe tres fracciones equivalentes a 2/3.",
      "Pregunta 2: Simplifica la fracción 18/24 a su forma irreducible.",
      "Pregunta 3: Explica cómo verificar si dos fracciones son equivalentes."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Equivalent fractions\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-7-fracciones/L033.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L033",
    titulo: "Simplificación de fracciones",
    objetivos: [
      "Simplificar una fracción a su forma irreducible.",
      "Identificar el máximo común divisor (MCD) del numerador y denominador.",
      "Dividir ambos por el MCD para simplificar."
    ],
    previos: "L032: fracciones equivalentes.",
    intro: "Trabajar con fracciones simplificadas (números más pequeños) hace más fáciles los cálculos y las comparaciones.",
    conceptual: "Simplificar una fracción significa escribirla de forma equivalente con números más pequeños. Dividimos tanto el numerador como el denominador por su máximo común divisor (MCD). Una fracción irreducible no se puede simplificar más (MCD = 1).",
    desarrollo: [
      "Encontrar los factores del numerador y del denominador.",
      "Identificar el máximo común divisor (MCD).",
      "Dividir numerador y denominador por el MCD.",
      "Verificar que la fracción resultante sea irreducible (MCD = 1)."
    ],
    ejemplos: [
      "Ejemplo 1: Simplificar 8/12. Factores de 8: 1,2,4,8. Factores de 12: 1,2,3,4,6,12. MCD = 4. 8÷4=2, 12÷4=3. Resultado: 2/3.",
      "Ejemplo 2: Simplificar 15/25. MCD = 5. 15÷5=3, 25÷5=5. Resultado: 3/5.",
      "Ejemplo 3: Simplificar 7/13. MCD = 1 (ya es irreducible).",
      "Ejemplo 4: Simplificar 20/30. MCD = 10. 20÷10=2, 30÷10=3. Resultado: 2/3."
    ],
    errores: [
      "No dividir por el MCD completo (quedar con una fracción que aún se puede simplificar).",
      "Dividir solo el numerador o solo el denominador.",
      "Pensar que una fracción con números primos no se puede simplificar (siempre se puede intentar)."
    ],
    aplicaciones: [
      "Expresar resultados de cálculos de forma más simple.",
      "Comparar fracciones más fácilmente.",
      "Estándar en matemáticas: siempre simplificar el resultado final."
    ],
    resumen: "Simplificar una fracción divide numerador y denominador por su MCD para obtener la forma irreducible (no se puede simplificar más).",
    ejercicios: [
      "Simplifica: 10/15.",
      "Simplifica: 18/24.",
      "Simplifica: 16/20.",
      "¿Está 7/11 en forma irreducible?"
    ],
    evaluacion: [
      "Pregunta 1: Simplifica 24/36 a su forma irreducible.",
      "Pregunta 2: ¿Qué significa que una fracción sea irreducible?",
      "Pregunta 3: Explica cómo encontrar el MCD para simplificar una fracción."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Simplifying fractions\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-7-fracciones/L034.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L034",
    titulo: "Suma y resta de fracciones con mismo denominador",
    objetivos: [
      "Sumar fracciones con el mismo denominador.",
      "Restar fracciones con el mismo denominador.",
      "Simplificar el resultado si es necesario."
    ],
    previos: "L033: simplificación de fracciones.",
    intro: "Sumar y restar fracciones con el mismo denominador es sencillo: solo sumamos o restamos los numeradores y mantenemos el denominador.",
    conceptual: "Cuando las fracciones tienen el mismo denominador, representan partes del mismo tamaño. Para sumarlas, sumamos los numeradores (cuántas partes tomamos en total) y mantenemos el denominador (el tamaño de cada parte). Para restar, restamos los numeradores.",
    desarrollo: [
      "Verificar que las fracciones tengan el mismo denominador.",
      "Sumar o restar los numeradores.",
      "Mantener el denominador igual.",
      "Simplificar el resultado si es posible."
    ],
    ejemplos: [
      "Ejemplo 1: 2/7 + 3/7 = 5/7 (2+3=5, denominador 7).",
      "Ejemplo 2: 5/9 - 2/9 = 3/9 = 1/3 (5-2=3, simplificar 3/9=1/3).",
      "Ejemplo 3: 4/11 + 5/11 = 9/11.",
      "Ejemplo 4: 7/8 - 3/8 = 4/8 = 1/2."
    ],
    errores: [
      "Sumar o restar también los denominadores (incorrecto).",
      "Olvidar simplificar el resultado final.",
      "Intentar sumar fracciones con denominador diferente sin convertirlas primero."
    ],
    aplicaciones: [
      "Sumar porciones de una misma pizza (ej: 2/8 + 3/8 de pizza).",
      "Calcular fracciones de una hora (ej: 1/4 de hora + 1/4 de hora = 2/4 = 1/2 hora).",
      "Sumar medidas del mismo tipo."
    ],
    resumen: "Para sumar o restar fracciones con mismo denominador, operamos los numeradores y mantenemos el denominador. Luego simplificamos si es necesario.",
    ejercicios: [
      "Calcula: 3/10 + 4/10.",
      "Calcula: 7/12 - 3/12.",
      "Calcula: 5/6 + 2/6.",
      "Calcula: 9/14 - 4/14."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 5/8 + 2/8?",
      "Pregunta 2: ¿Cuánto es 11/15 - 4/15? Simplifica el resultado.",
      "Pregunta 3: Explica por qué no se suman los denominadores al sumar fracciones con mismo denominador."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Adding and subtracting fractions with like denominators\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-7-fracciones/L035.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L035",
    titulo: "Suma y resta de fracciones con distinto denominador",
    objetivos: [
      "Encontrar un denominador común para sumar o restar fracciones.",
      "Convertir fracciones a equivalentes con denominador común.",
      "Sumar o restar fracciones con distinto denominador."
    ],
    previos: "L034: suma y resta con mismo denominador.",
    intro: "Cuando las fracciones tienen denominadores diferentes, no podemos sumarlas directamente. Primero necesitamos convertirlas a fracciones equivalentes con el mismo denominador.",
    conceptual: "Para sumar o restar fracciones con distinto denominador, buscamos el mínimo común múltiplo (MCM) de los denominadores, convertimos cada fracción a un equivalente con ese denominador, y luego sumamos o restamos los numeradores.",
    desarrollo: [
      "Encontrar el MCM de los denominadores (denominador común).",
      "Convertir cada fracción a una equivalente con el denominador común.",
      "Sumar o restar los numeradores.",
      "Mantener el denominador común.",
      "Simplificar el resultado si es posible."
    ],
    ejemplos: [
      "Ejemplo 1: 1/2 + 1/3. MCM de 2 y 3 es 6. 1/2 = 3/6, 1/3 = 2/6. 3/6 + 2/6 = 5/6.",
      "Ejemplo 2: 3/4 - 1/6. MCM de 4 y 6 es 12. 3/4 = 9/12, 1/6 = 2/12. 9/12 - 2/12 = 7/12.",
      "Ejemplo 3: 2/3 + 1/4. MCM de 3 y 4 es 12. 2/3 = 8/12, 1/4 = 3/12. 8/12 + 3/12 = 11/12."
    ],
    errores: [
      "Sumar los denominadores directamente (incorrecto).",
      "No encontrar el MCM mínimo (pueden funcionar otros denominadores comunes, pero el MCM es el más eficiente).",
      "Olvidar convertir ambas fracciones antes de operar."
    ],
    aplicaciones: [
      "Sumar ingredientes de recetas con diferentes medidas (ej: 1/2 taza + 1/3 taza).",
      "Sumar tiempos de diferentes unidades (ej: 1/4 de hora + 1/6 de hora).",
      "Combinar fracciones de diferentes recursos."
    ],
    resumen: "Para sumar o restar fracciones con distinto denominador, encontrar el MCM, convertir a equivalentes con ese denominador, operar los numeradores y simplificar.",
    ejercicios: [
      "Calcula: 1/2 + 1/4.",
      "Calcula: 2/3 - 1/4.",
      "Calcula: 3/5 + 1/2.",
      "Calcula: 5/6 - 1/3."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 1/3 + 1/6?",
      "Pregunta 2: ¿Cuál es el denominador común mínimo de 1/4 y 1/6?",
      "Pregunta 3: Explica el proceso para sumar fracciones con distinto denominador."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Adding and subtracting fractions with unlike denominators\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-7-fracciones/L036.html",
    modulo: "Módulo 7 · Fracciones",
    numero: "L036",
    titulo: "Multiplicación y división de fracciones",
    objetivos: [
      "Multiplicar fracciones multiplicando numeradores y denominadores.",
      "Dividir fracciones multiplicando por la fracción recíproca.",
      "Simplificar el resultado."
    ],
    previos: "L035: suma y resta con distinto denominador.",
    intro: "Multiplicar y dividir fracciones tiene reglas diferentes a sumar y restar. No necesitamos denominador común para multiplicar o dividir.",
    conceptual: "Para multiplicar fracciones: multiplicamos numerador por numerador y denominador por denominador. Para dividir fracciones: multiplicamos por la recíproca (invertimos la segunda fracción) y luego multiplicamos.",
    desarrollo: [
      "Multiplicación: (a/b) × (c/d) = (a×c)/(b×d).",
      "División: (a/b) ÷ (c/d) = (a/b) × (d/c) (invertir la segunda fracción).",
      "Simplificar el resultado final si es posible.",
      "Opcional: simplificar antes de multiplicar (cancelar factores comunes)."
    ],
    ejemplos: [
      "Ejemplo 1: 2/3 × 3/4 = (2×3)/(3×4) = 6/12 = 1/2.",
      "Ejemplo 2: 3/5 × 4/7 = 12/35 (ya está simplificado).",
      "Ejemplo 3: 2/3 ÷ 4/5 = 2/3 × 5/4 = (2×5)/(3×4) = 10/12 = 5/6.",
      "Ejemplo 4: 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2 = 1 1/2."
    ],
    errores: [
      "Buscar denominador común para multiplicar (no es necesario).",
      "Olvidar inverter la segunda fracción al dividir.",
      "Multiplicar en cruz en lugar de multiplicar en línea (numerador×numerador, denominador×denominador)."
    ],
    aplicaciones: [
      "Calcular fracciones de fracciones (ej: 2/3 de 3/4 de una pizza).",
      "Ajustar recetas (ej: hacer la mitad de una receta que usa 3/4 taza).",
      "Dividir recursos fraccionarios."
    ],
    resumen: "Para multiplicar fracciones: numerador×numerador, denominador×denominador. Para dividir: multiplicar por la recíproca de la segunda fracción.",
    ejercicios: [
      "Calcula: 1/2 × 3/4.",
      "Calcula: 2/5 × 3/7.",
      "Calcula: 3/4 ÷ 2/3.",
      "Calcula: 5/6 ÷ 1/3."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 2/3 × 3/5?",
      "Pregunta 2: ¿Cuánto es 3/4 ÷ 1/2?",
      "Pregunta 3: Explica por qué al dividir fracciones invertimos la segunda."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 7.",
      "Khan Academy. \"Multiplying and dividing fractions\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 8: Decimales ---
  {
    archivo: "modulo-8-decimales/L037.html",
    modulo: "Módulo 8 · Decimales",
    numero: "L037",
    titulo: "¿Qué son los decimales?",
    objetivos: [
      "Entender que un decimal representa partes de un todo basado en potencias de 10.",
      "Identificar la parte entera y la parte decimal de un número decimal.",
      "Leer y escribir números decimales correctamente."
    ],
    previos: "L036: multiplicación y división de fracciones.",
    intro: "Los decimales son otra forma de escribir fracciones cuyos denominadores son potencias de 10 (10, 100, 1000, etc.). Se usan mucho en medidas, dinero y cálculos precisos.",
    conceptual: "Un número decimal tiene una parte entera (antes del punto) y una parte decimal (después del punto). El punto decimal separa las unidades de las décimas, centésimas, milésimas, etc. Ejemplo: 3.14 tiene parte entera 3 y parte decimal .14.",
    desarrollo: [
      "Identificar el punto decimal.",
      "Identificar la parte entera (antes del punto).",
      "Identificar la parte decimal (después del punto).",
      "Leer el número: parte entera, \"punto\", luego cada dígito por separado.",
      "Relacionar con fracciones: 0.5 = 5/10, 0.25 = 25/100."
    ],
    ejemplos: [
      "Ejemplo 1: 3.14 se lee \"tres punto catorce\". Parte entera: 3, parte decimal: 14.",
      "Ejemplo 2: 0.75 = 75/100 = 3/4.",
      "Ejemplo 3: 5.6 = 5 + 6/10 = 5 6/10.",
      "Ejemplo 4: 0.003 = 3/1000."
    ],
    errores: [
      "Leer la parte decimal como un número entero (ej: leer 0.25 como \"veinticinco\" en lugar de \"cero punto veinticinco\" o \"cero punto dos cinco\").",
      "Confundir el punto decimal con la coma (en algunos países se usa coma).",
      "Pensar que más dígitos después del punto significa un número mayor (0.5 > 0.123 aunque 123 > 5)."
    ],
    aplicaciones: [
      "Dinero: $12.50 (doce pesos con cincuenta centavos).",
      "Medidas: 1.75 metros de estatura.",
      "Pesos: 0.5 kilogramos = 500 gramos.",
      "Tiempos: 9.58 segundos en una carrera."
    ],
    resumen: "Un número decimal tiene parte entera y parte decimal separadas por el punto. Los decimales representan fracciones con denominador potencia de 10.",
    ejercicios: [
      "Escribe la parte entera y la parte decimal de: 7.25, 0.8, 15.003.",
      "Lee en voz alta: 4.5, 0.75, 12.03.",
      "Escribe como decimal: 3/10, 47/100, 5/1000.",
      "¿Cuál es la parte entera de 0.99?"
    ],
    evaluacion: [
      "Pregunta 1: Escribe 0.375 como fracción.",
      "Pregunta 2: Explica con un ejemplo la diferencia entre la parte entera y la parte decimal.",
      "Pregunta 3: ¿Por qué 0.5 es mayor que 0.12 aunque 12 > 5?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 8.",
      "Khan Academy. \"Decimals intro\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-8-decimales/L038.html",
    modulo: "Módulo 8 · Decimales",
    numero: "L038",
    titulo: "Leer y escribir decimales",
    objetivos: [
      "Leer números decimales correctamente.",
      "Escribir números decimales dictados en palabras.",
      "Identificar el valor posicional de cada dígito decimal."
    ],
    previos: "L037: ¿qué son los decimales?",
    intro: "Leer y escribir decimales correctamente es fundamental para comunicar medidas, precios y datos precisos sin errores de interpretación.",
    conceptual: "Cada posición después del punto decimal tiene un nombre: décimas (1.ª posición), centésimas (2.ª), milésimas (3.ª), etc. Un decimal como 0.456 se lee \"cero punto cuatro cinco seis\" o \"cuatrocientas cincuenta y seis milésimas\".",
    desarrollo: [
      "Identificar cada posición decimal: décimas, centésimas, milésimas.",
      "Leer la parte entera, decir \"punto\", leer cada dígito decimal por separado.",
      "Escribir un decimal a partir de su lectura en palabras.",
      "Identificar el valor de cada dígito según su posición."
    ],
    ejemplos: [
      "Ejemplo 1: 0.5 se lee \"cero punto cinco\" o \"cinco décimas\".",
      "Ejemplo 2: 3.14 se lee \"tres punto catorce\" o \"tres y catorce centésimas\".",
      "Ejemplo 3: 12.003 se lee \"doce punto cero cero tres\" o \"doce y tres milésimas\".",
      "Ejemplo 4: En 7.328, el 3 está en décimas, el 2 en centésimas, el 8 en milésimas."
    ],
    errores: [
      "Omitir ceros en el medio del decimal (ej: 12.03 no es 12.3).",
      "Leer el decimal como un número entero después del punto.",
      "Confundir décimas con centésimas al leer."
    ],
    aplicaciones: [
      "Leer precios: $19.99 (diecinueve punto noventa y nueve).",
      "Leer mediciones: 1.75 m (uno punto setenta y cinco metros).",
      "Leer tiempos en carreras: 9.58 s.",
      "Leer pesos: 0.250 kg."
    ],
    resumen: "Cada posición después del punto tiene un valor posicional (décimas, centésimas, milésimas). Se lee la parte entera, se dice \"punto\" y se lee cada dígito decimal por separado.",
    ejercicios: [
      "Escribe en palabras: 0.6, 2.75, 0.004.",
      "Escribe en números: \"cinco punto veinticinco\", \"cero punto siete cinco\", \"diez punto cero cero uno\".",
      "En el número 5.432, ¿qué dígito está en centésimas?",
      "¿Cuál es el valor del 7 en 0.07?"
    ],
    evaluacion: [
      "Pregunta 1: Escribe en palabras el número 8.125.",
      "Pregunta 2: Escribe en número decimal: \"siete y tres centésimas\".",
      "Pregunta 3: Explica la diferencia entre leer 0.5 como \"cero punto cinco\" y como \"cinco décimas\"."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 8.",
      "Khan Academy. \"Decimals on the number line\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-8-decimales/L039.html",
    modulo: "Módulo 8 · Decimales",
    numero: "L039",
    titulo: "Comparar y ordenar decimales",
    objetivos: [
      "Comparar dos números decimales.",
      "Ordenar una lista de decimales de menor a mayor o viceversa.",
      "Entender que más dígitos no significa un número mayor."
    ],
    previos: "L038: leer y escribir decimales.",
    intro: "Comparar decimales requiere atención al valor posicional. No basta con mirar cuántos dígitos tiene cada uno; hay que comparar posición por posición.",
    conceptual: "Para comparar decimales, alineamos los puntos decimales y comparamos dígito por dígito de izquierda a derecha (primero la parte entera, luego décimas, centésimas, etc.). El primero que difiera determina cuál es mayor.",
    desarrollo: [
      "Alinear los puntos decimales.",
      "Comparar la parte entera: el mayor tiene mayor parte entera.",
      "Si son iguales, comparar las décimas.",
      "Si son iguales, comparar las centésimas, y así sucesivamente.",
      "Agregar ceros al final para tener la misma cantidad de dígitos decimales si ayuda."
    ],
    ejemplos: [
      "Ejemplo 1: 0.5 vs 0.123. Parte entera igual (0). Décimas: 5 > 1, así que 0.5 > 0.123 (aunque 0.123 tiene más dígitos).",
      "Ejemplo 2: 3.14 vs 3.2. Parte entera igual (3). Décimas: 1 < 2, así que 3.14 < 3.2.",
      "Ejemplo 3: Ordenar 0.5, 0.12, 0.45 de menor a mayor: 0.12, 0.45, 0.5.",
      "Ejemplo 4: 7.3 vs 7.30 son iguales (agregar cero al final no cambia el valor)."
    ],
    errores: [
      "Pensar que más dígitos decimales = número mayor (0.123 > 0.5 es falso).",
      "No alinear los puntos decimales al comparar.",
      "Olvidar que 7.3 = 7.30 = 7.300."
    ],
    aplicaciones: [
      "Comparar precios: $12.5 vs $12.45 (12.5 es más caro).",
      "Comparar tiempos de carrera: 9.58 s vs 9.6 s (9.58 es más rápido).",
      "Comparar mediciones: 1.75 m vs 1.8 m (1.8 es más alto).",
      "Ordenar pesos de productos."
    ],
    resumen: "Para comparar decimales, alineamos el punto decimal y comparamos dígito por dígito de izquierda a derecha. Más dígitos no significa un número mayor.",
    ejercicios: [
      "Compara: 0.7 ___ 0.68.",
      "Compara: 3.45 ___ 3.5.",
      "Ordena de menor a mayor: 0.3, 0.25, 0.35, 0.2.",
      "¿Son iguales 4.5 y 4.50?"
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuál es mayor, 0.75 o 0.8? Explica por qué.",
      "Pregunta 2: Ordena de mayor a menor: 1.2, 1.15, 1.25, 1.1.",
      "Pregunta 3: Explica por qué 0.5 es mayor que 0.125 aunque 125 > 5."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 8.",
      "Khan Academy. \"Comparing decimals\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-8-decimales/L040.html",
    modulo: "Módulo 8 · Decimales",
    numero: "L040",
    titulo: "Suma y resta de decimales",
    objetivos: [
      "Sumar números decimales alineando el punto decimal.",
      "Restar números decimales alineando el punto decimal.",
      "Agregar ceros para igualar la cantidad de dígitos decimales si es necesario."
    ],
    previos: "L039: comparar y ordenar decimales.",
    intro: "Sumar y restar decimales es similar a hacerlo con números enteros, pero debemos alinear los puntos decimales para que las posiciones coincidan.",
    conceptual: "Para sumar o restar decimales, alineamos los puntos decimales verticalmente. Si los números tienen diferente cantidad de dígitos decimales, agregamos ceros al final del que tiene menos para igualarlos. Luego sumamos o restamos como números enteros y colocamos el punto decimal en el resultado en la misma posición.",
    desarrollo: [
      "Alinear los puntos decimales verticalmente.",
      "Agregar ceros al final si es necesario para igualar la cantidad de dígitos decimales.",
      "Sumar o restar como números enteros (ignorando el punto temporalmente).",
      "Colocar el punto decimal en el resultado en la misma posición."
    ],
    ejemplos: [
      "Ejemplo 1: 3.5 + 2.25. Alinear: 3.50 + 2.25 = 5.75.",
      "Ejemplo 2: 7.8 - 3.45. Alinear: 7.80 - 3.45 = 4.35.",
      "Ejemplo 3: 12.5 + 0.003. Alinear: 12.500 + 0.003 = 12.503.",
      "Ejemplo 4: 5.2 - 1.75. Alinear: 5.20 - 1.75 = 3.45."
    ],
    errores: [
      "No alinear los puntos decimales (sumar décimas con centésimas).",
      "Olvidar agregar ceros para igualar dígitos decimales.",
      "Colocar el punto decimal en la posición equivocada del resultado."
    ],
    aplicaciones: [
      "Sumar precios con centavos: $12.50 + $8.75 = $21.25.",
      "Calcular longitudes: 1.5 m + 0.75 m = 2.25 m.",
      "Calcular pesos: 0.5 kg + 0.25 kg = 0.75 kg.",
      "Restar dinero: $50.00 - $23.45 = $26.55."
    ],
    resumen: "Para sumar o restar decimales, alineamos el punto decimal, agregamos ceros si es necesario, operamos como enteros y colocamos el punto decimal en el resultado.",
    ejercicios: [
      "Calcula: 4.5 + 2.35.",
      "Calcula: 8.7 - 3.45.",
      "Calcula: 12.5 + 0.003.",
      "Calcula: 5.2 - 1.75."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 7.25 + 3.8?",
      "Pregunta 2: ¿Cuánto es 10.5 - 4.35?",
      "Pregunta 3: Explica por qué es importante alinear el punto decimal al sumar decimales."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 8.",
      "Khan Academy. \"Adding decimals\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-8-decimales/L041.html",
    modulo: "Módulo 8 · Decimales",
    numero: "L041",
    titulo: "Multiplicación y división de decimales",
    objetivos: [
      "Multiplicar números decimales.",
      "Dividir números decimales.",
      "Ubicar correctamente el punto decimal en el resultado."
    ],
    previos: "L040: suma y resta de decimales.",
    intro: "Multiplicar y dividir decimales sigue reglas específicas para ubicar el punto decimal en el resultado final.",
    conceptual: "Para multiplicar decimales, multiplicamos como si fueran enteros y luego contamos el total de dígitos decimales en los factores; ese es el número de dígitos decimales del resultado. Para dividir, movemos el punto decimal del divisor para hacerlo entero y movemos el mismo número de posiciones el dividendo.",
    desarrollo: [
      "Multiplicación: multiplicar como enteros, contar dígitos decimales totales, ubicar el punto en el resultado.",
      "División: mover el punto del divisor a la derecha hasta hacerlo entero, mover el mismo número de posiciones el dividendo, dividir como enteros.",
      "Ubicar el punto decimal en el cociente directamente arriba del punto del dividendo.",
      "Verificar el resultado."
    ],
    ejemplos: [
      "Ejemplo 1: 2.5 × 3.2. 25 × 32 = 800. Hay 2 dígitos decimales totales (1+1), así que 8.00 = 8.",
      "Ejemplo 2: 0.4 × 0.3. 4 × 3 = 12. Hay 2 dígitos decimales, así que 0.12.",
      "Ejemplo 3: 4.8 ÷ 1.2. Mover punto 1 posición: 48 ÷ 12 = 4.",
      "Ejemplo 4: 0.75 ÷ 0.25. Mover punto 2 posiciones: 75 ÷ 25 = 3."
    ],
    errores: [
      "Ubicar el punto decimal en la posición equivocada al multiplicar.",
      "No mover el punto del dividendo la misma cantidad que el divisor al dividir.",
      "Olvidar que el resultado de multiplicar dos decimales menores que 1 es más pequeño que cada uno."
    ],
    aplicaciones: [
      "Calcular precios con descuentos porcentuales.",
      "Calcular áreas con medidas decimales.",
      "Convertir unidades (ej: metros a kilómetros).",
      "Calcular promedios con valores decimales."
    ],
    resumen: "Al multiplicar decimales, contamos los dígitos decimales totales de los factores y ese es el número de dígitos decimales del resultado. Al dividir, movemos el punto para hacer entero al divisor.",
    ejercicios: [
      "Calcula: 1.5 × 2.4.",
      "Calcula: 0.6 × 0.5.",
      "Calcula: 6.4 ÷ 0.8.",
      "Calcula: 0.84 ÷ 0.7."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es 3.2 × 1.5?",
      "Pregunta 2: ¿Cuántos dígitos decimales tiene el resultado de 0.25 × 0.4?",
      "Pregunta 3: Explica el proceso para dividir decimales."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 8.",
      "Khan Academy. \"Multiplying decimals\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 9: Porcentajes ---
  {
    archivo: "modulo-9-porcentajes/L042.html",
    modulo: "Módulo 9 · Porcentajes",
    numero: "L042",
    titulo: "Porcentaje como fracción de 100",
    objetivos: [
      "Entender que un porcentaje es una fracción con denominador 100.",
      "Convertir entre porcentajes y fracciones.",
      "Representar porcentajes visualmente."
    ],
    previos: "L041: multiplicación y división de decimales.",
    intro: "El porcentaje es una forma de expresar una fracción con denominador 100. Se usa mucho para comparar, descuentos, impuestos y estadísticas.",
    conceptual: "Un porcentaje (simbolo %) significa \"por cada 100\". El 25% significa 25 de cada 100, o 25/100, o 0.25. Para convertir un porcentaje a fracción, escribimos el número sobre 100 y simplificamos.",
    desarrollo: [
      "Escribir el porcentaje como fracción sobre 100.",
      "Simplificar la fracción si es posible.",
      "Convertir a decimal dividiendo entre 100.",
      "Representar visualmente con cuadrículas de 100 casillas."
    ],
    ejemplos: [
      "Ejemplo 1: 25% = 25/100 = 1/4 = 0.25.",
      "Ejemplo 2: 50% = 50/100 = 1/2 = 0.5.",
      "Ejemplo 3: 5% = 5/100 = 1/20 = 0.05.",
      "Ejemplo 4: 120% = 120/100 = 6/5 = 1.2 (más del 100%)."
    ],
    errores: [
      "Olvidar que el denominador siempre es 100 al convertir de porcentaje a fracción.",
      "Confundir 50% con 0.50 (son iguales) vs 5% con 0.5 (no son iguales, 5% = 0.05).",
      "Pensar que un porcentaje no puede ser mayor que 100% (puede, significa más del todo)."
    ],
    aplicaciones: [
      "Descuentos en tiendas: 20% de descuento.",
      "Impuestos: 21% de IVA.",
      "Estadísticas: el 60% de los estudiantes aprobó.",
      "Propinas: 10% de la cuenta."
    ],
    resumen: "Un porcentaje es una fracción con denominador 100. El 25% = 25/100 = 1/4 = 0.25. Se puede ser mayor que 100%.",
    ejercicios: [
      "Escribe como fracción: 30%, 75%, 5%.",
      "Escribe como decimal: 40%, 15%, 125%.",
      "Representa 30% en una cuadrícula de 100 casillas (cuántas se pintan).",
      "¿Cuánto es 100% de una cantidad?"
    ],
    evaluacion: [
      "Pregunta 1: Convierte 65% a fracción simplificada y a decimal.",
      "Pregunta 2: ¿Qué significa que algo aumente un 150%?",
      "Pregunta 3: Explica la relación entre porcentaje, fracción y decimal."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 9.",
      "Khan Academy. \"Percent intro\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-9-porcentajes/L043.html",
    modulo: "Módulo 9 · Porcentajes",
    numero: "L043",
    titulo: "Calcular el porcentaje de una cantidad",
    objetivos: [
      "Calcular el x% de una cantidad.",
      "Aplicar la fórmula: porcentaje × cantidad = valor.",
      "Resolver problemas de porcentajes de cantidades."
    ],
    previos: "L042: porcentaje como fracción de 100.",
    intro: "Calcular el porcentaje de una cantidad nos permite saber cuánto representa una parte proporcional de un total, como descuentos, propinas o porciones de un grupo.",
    conceptual: "Para calcular el x% de una cantidad, convertimos el porcentaje a decimal o fracción y multiplicamos por la cantidad. Fórmula: valor = (porcentaje/100) × cantidad.",
    desarrollo: [
      "Convertir el porcentaje a decimal (dividir entre 100) o a fracción simplificada.",
      "Multiplicar por la cantidad total.",
      "El resultado es el valor que representa ese porcentaje de la cantidad.",
      "Verificar que el resultado tenga sentido (ej: el 50% de algo es la mitad)."
    ],
    ejemplos: [
      "Ejemplo 1: El 20% de 50 = 0.20 × 50 = 10.",
      "Ejemplo 2: El 15% de 200 = 0.15 × 200 = 30.",
      "Ejemplo 3: El 50% de 80 = 0.5 × 80 = 40 (la mitad de 80).",
      "Ejemplo 4: El 5% de 1000 = 0.05 × 1000 = 50."
    ],
    errores: [
      "Multiplicar por el porcentaje sin convertir a decimal (ej: 20 × 50 en lugar de 0.20 × 50).",
      "Olvidar que el 100% de una cantidad es la cantidad completa.",
      "Confundir el porcentaje de una cantidad con el porcentaje que representa una parte de otra."
    ],
    aplicaciones: [
      "Calcular descuentos: 20% de descuento en $100 = $20 de descuento.",
      "Calcular propinas: 10% de una cuenta de $500 = $50.",
      "Calcular impuestos: 21% de IVA sobre $200 = $42.",
      "Calcular porciones de un grupo: el 30% de 50 alumnos = 15 alumnos."
    ],
    resumen: "Para calcular el x% de una cantidad, convertimos el porcentaje a decimal y multiplicamos por la cantidad. El 100% es la cantidad completa, el 50% es la mitad.",
    ejercicios: [
      "Calcula: el 25% de 80.",
      "Calcula: el 10% de 250.",
      "Calcula: el 50% de 60.",
      "Calcula: el 5% de 400.",
      "Calcula: el 30% de 150."
    ],
    evaluacion: [
      "Pregunta 1: ¿Cuánto es el 15% de 200?",
      "Pregunta 2: Una tienda ofrece 30% de descuento en una camisa de $500. ¿Cuánto es el descuento?",
      "Pregunta 3: Explica por qué el 50% de una cantidad es la mitad de esa cantidad."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 9.",
      "Khan Academy. \"Percent of a number\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-9-porcentajes/L044.html",
    modulo: "Módulo 9 · Porcentajes",
    numero: "L044",
    titulo: "Convertir entre fracciones, decimales y porcentajes",
    objetivos: [
      "Convertir fracciones a porcentajes.",
      "Convertir decimales a porcentajes.",
      "Convertir porcentajes a fracciones y decimales.",
      "Moverse fluidamente entre las tres representaciones."
    ],
    previos: "L043: calcular el porcentaje de una cantidad.",
    intro: "Una misma proporción puede expresarse como fracción, decimal o porcentaje. Saber convertir entre ellas nos da flexibilidad para resolver problemas.",
    conceptual: "Fracción → decimal: dividir numerador entre denominador. Decimal → porcentaje: multiplicar por 100 (mover el punto 2 posiciones a la derecha). Porcentaje → fracción: escribir sobre 100 y simplificar. Porcentaje → decimal: dividir entre 100 (mover el punto 2 posiciones a la izquierda).",
    desarrollo: [
      "Fracción a decimal: dividir numerador/denominador.",
      "Decimal a porcentaje: multiplicar por 100.",
      "Porcentaje a decimal: dividir entre 100.",
      "Porcentaje a fracción: escribir sobre 100 y simplificar.",
      "Fracción a porcentaje: primero a decimal, luego multiplicar por 100."
    ],
    ejemplos: [
      "Ejemplo 1: 3/4 = 0.75 = 75%.",
      "Ejemplo 2: 0.2 = 20%.",
      "Ejemplo 3: 60% = 0.60 = 3/5.",
      "Ejemplo 4: 1/8 = 0.125 = 12.5%.",
      "Ejemplo 5: 125% = 1.25 = 5/4."
    ],
    errores: [
      "Mover el punto decimal en la dirección equivocada al convertir de decimal a porcentaje o viceversa.",
      "Olvidar simplificar la fracción al convertir de porcentaje a fracción.",
      "Confundir 0.5 (50%) con 5 (500%)."
    ],
    aplicaciones: [
      "Interpretar estadísticas presentadas en diferentes formatos.",
      "Leer etiquetas de productos con información nutricional en porcentajes.",
      "Comparar ofertas que usan diferentes representaciones.",
      "Trabajar con datos financieros."
    ],
    resumen: "Fracción → decimal (dividir), decimal → porcentaje (×100), porcentaje → decimal (÷100), porcentaje → fracción (/100 y simplificar).",
    ejercicios: [
      "Convierte 2/5 a decimal y porcentaje.",
      "Convierte 0.35 a porcentaje y fracción.",
      "Convierte 40% a decimal y fracción simplificada.",
      "Convierte 7/8 a decimal y porcentaje.",
      "Convierte 0.125 a porcentaje y fracción."
    ],
    evaluacion: [
      "Pregunta 1: Expresa 3/20 como decimal y como porcentaje.",
      "Pregunta 2: Expresa 62.5% como fracción simplificada y como decimal.",
      "Pregunta 3: Explica el proceso para convertir un decimal a porcentaje."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 9.",
      "Khan Academy. \"Convert between fractions, decimals, and percents\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-9-porcentajes/L045.html",
    modulo: "Módulo 9 · Porcentajes",
    numero: "L045",
    titulo: "Problemas de porcentajes",
    objetivos: [
      "Resolver problemas verbales que involucran porcentajes.",
      "Identificar qué representa el 100% en cada problema.",
      "Calcular descuentos, aumentos y proporciones porcentuales."
    ],
    previos: "L044: convertir entre fracciones, decimales y porcentajes.",
    intro: "Los problemas porcentuales aparecen en la vida cotidiana: descuentos, aumentos de precio, impuestos, propinas, estadísticas. La clave es identificar qué representa el 100% (el total).",
    conceptual: "En un problema porcentual, identificamos: ¿cuál es el total (100%)?, ¿qué porcentaje se aplica?, ¿qué se pide calcular? Luego aplicamos las fórmulas aprendidas según el caso.",
    desarrollo: [
      "Identificar el total o cantidad base (representa el 100%).",
      "Identificar el porcentaje involucrado.",
      "Identificar qué se pide: el valor porcentual, el total, o el porcentaje.",
      "Aplicar la operación correspondiente.",
      "Verificar que el resultado tenga sentido."
    ],
    ejemplos: [
      "Ejemplo 1: \"Una camisa cuesta $400 y tiene 25% de descuento. ¿Cuánto se paga?\" → Descuento: 25% de 400 = 100. Precio final: 400 - 100 = 300.",
      "Ejemplo 2: \"De 40 estudiantes, 16 aprobaron. ¿Qué porcentaje aprobó?\" → 16/40 = 0.4 = 40%.",
      "Ejemplo 3: \"Un producto subió de $100 a $120. ¿Cuál es el porcentaje de aumento?\" → Aumento: 20. 20/100 = 20%.",
      "Ejemplo 4: \"El 30% de un número es 45. ¿Cuál es el número?\" → 45/0.30 = 150."
    ],
    errores: [
      "No identificar correctamente qué representa el 100% (la base).",
      "Calcular el porcentaje de la cantidad equivocada.",
      "Olvidar que un aumento porcentual se suma al original y un descuento se resta."
    ],
    aplicaciones: [
      "Descuentos y ofertas en tiendas.",
      "Aumentos de precio o salario.",
      "Impuestos (IVA, ingresos).",
      "Estadísticas de encuestas y resultados.",
      "Propinas en restaurantes."
    ],
    resumen: "En problemas porcentuales, identificamos la base (100%), el porcentaje y lo que se pide, luego aplicamos las operaciones aprendidas.",
    ejercicios: [
      "Problema: Una tienda ofrece 15% de descuento en un artículo de $200. ¿Cuánto se paga?",
      "Problema: De 30 alumnos, 6 obtuvieron la nota máxima. ¿Qué porcentaje es?",
      "Problema: Un producto costaba $80 y ahora cuesta $100. ¿Cuál es el porcentaje de aumento?",
      "Problema: El 20% de un número es 30. ¿Cuál es el número?"
    ],
    evaluacion: [
      "Pregunta 1: Una laptop cuesta $1000 con 10% de descuento. ¿Cuál es el precio final?",
      "Pregunta 2: De 25 productos, 5 están defectuosos. ¿Qué porcentaje está defectuoso?",
      "Pregunta 3: Explica cómo identificar qué representa el 100% en un problema porcentual."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 9.",
      "Khan Academy. \"Percent word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 10: Problemas ---
  {
    archivo: "modulo-10-problemas/L046.html",
    modulo: "Módulo 10 · Resolución de problemas",
    numero: "L046",
    titulo: "Traducir problemas verbales a cálculo",
    objetivos: [
      "Leer un problema verbal e identificar qué operación usar.",
      "Traducir el problema a una expresión matemática.",
      "Resolver y verificar la respuesta."
    ],
    previos: "L045: problemas de porcentajes.",
    intro: "Traducir un problema de palabras a matemáticas es una habilidad clave. No se trata solo de calcular, sino de entender qué se pide y cómo modelarlo.",
    conceptual: "Las palabras clave nos guían: \"total\", \"juntos\", \"suma\" → adición; \"diferencia\", \"cuántos quedan\", \"menos\" → sustracción; \"grupos iguales\", \"cada uno\" → multiplicación; \"repartir\", \"cuántos grupos\" → división; \"x% de\" → porcentaje.",
    desarrollo: [
      "Leer el problema completo dos o tres veces.",
      "Identificar qué se pregunta (el desconocido).",
      "Identificar los datos relevantes y descartar los irrelevantes.",
      "Elegir la operación (o operaciones) según las palabras clave.",
      "Escribir la expresión matemática.",
      "Resolver y verificar que la respuesta tenga sentido."
    ],
    ejemplos: [
      "Ejemplo 1: \"María tiene 12 manzanas y compra 8 más. ¿Cuántas tiene?\" → 12 + 8 = 20.",
      "Ejemplo 2: \"Un autobús tiene 45 pasajeros, se bajan 12. ¿Cuántos quedan?\" → 45 - 12 = 33.",
      "Ejemplo 3: \"Hay 5 cajas con 6 manzanas cada una. ¿Cuántas manzanas en total?\" → 5 × 6 = 30.",
      "Ejemplo 4: \"24 galletas se reparten entre 6 niños. ¿Cuántas recibe cada uno?\" → 24 ÷ 6 = 4."
    ],
    errores: [
      "No leer el problema completo y asumir qué se pide.",
      "Usar todos los números del problema aunque algunos sean irrelevantes.",
      "Elegir la operación incorrecta por no identificar las palabras clave.",
      "No verificar si la respuesta tiene sentido en el contexto."
    ],
    aplicaciones: [
      "Resolver problemas de la vida diaria (compras, viajes, cocina).",
      "Resolver problemas en otras materias (ciencia, economía).",
      "Tomar decisiones basadas en cálculos cuantitativos."
    ],
    resumen: "Para traducir problemas verbales, identificamos qué se pregunta, elegimos la operación según las palabras clave, escribimos la expresión y verificamos el resultado.",
    ejercicios: [
      "Problema: Lucas tiene 15 figuritas y recibe 7 más. ¿Cuántas tiene ahora?",
      "Problema: Una caja tiene 50 lápices, se entregan 18. ¿Cuántos quedan?",
      "Problema: Hay 8 mesas con 4 sillas cada una. ¿Cuántas sillas en total?",
      "Problema: 36 estudiantes se dividen en grupos de 6. ¿Cuántos grupos hay?"
    ],
    evaluacion: [
      "Pregunta 1: Traduce y resuelve: \"Una tienda vende 25 camisas el lunes y 38 el martes. ¿Cuántas vende en total?\"",
      "Pregunta 2: Explica cómo decides qué operación usar en un problema verbal.",
      "Pregunta 3: ¿Por qué es importante verificar que la respuesta tenga sentido?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 10.",
      "Khan Academy. \"Word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-10-problemas/L047.html",
    modulo: "Módulo 10 · Resolución de problemas",
    numero: "L047",
    titulo: "Problemas de varias etapas",
    objetivos: [
      "Resolver problemas que requieren más de una operación.",
      "Identificar el orden correcto de las operaciones.",
      "Resolver paso a paso y verificar cada paso."
    ],
    previos: "L046: traducir problemas verbales a cálculo.",
    intro: "Muchos problemas de la vida real requieren varios pasos para resolverse. Es importante resolver en el orden correcto y no saltarse pasos.",
    conceptual: "Un problema de varias etapas se divide en subproblemas más pequeños. Resolvemos cada subproblema en orden y usamos el resultado parcial para el siguiente paso. Debemos llevar registro de qué representa cada número intermedio.",
    desarrollo: [
      "Dividir el problema en pasos o etapas.",
      "Identificar qué se calcula en cada paso.",
      "Resolver el primer paso y obtener un resultado intermedio.",
      "Usar ese resultado para el siguiente paso.",
      "Continuar hasta obtener la respuesta final.",
      "Verificar cada paso y el resultado final."
    ],
    ejemplos: [
      "Ejemplo 1: \"María compra 3 libros a $12 cada uno y paga con un billete de $50. ¿Cuánto cambio recibe?\" → Paso 1: 3 × 12 = 36 (costo total). Paso 2: 50 - 36 = 14 (cambio).",
      "Ejemplo 2: \"Una fábrica produce 250 juguetes por día y trabaja 5 días a la semana. Cada caja contiene 25 juguetes. ¿Cuántas cajas se llenan en una semana?\" → Paso 1: 250 × 5 = 1250 (juguetes por semana). Paso 2: 1250 ÷ 25 = 50 (cajas).",
      "Ejemplo 3: \"Un grupo de 4 amigos compra 2 pizzas grandes a $450 cada una y 6 refrescos a $30 cada uno. Si dividen la cuenta en partes iguales, ¿cuánto paga cada uno?\" → Paso 1: 2 × 450 = 900. Paso 2: 6 × 30 = 180. Paso 3: 900 + 180 = 1080 (total). Paso 4: 1080 ÷ 4 = 270 (cada uno)."
    ],
    errores: [
      "Intentar resolver todo en una sola operación.",
      "Olvidar usar el resultado de un paso anterior en el siguiente.",
      "No llevar registro de qué representa cada número intermedio.",
      "Resolver en el orden incorrecto."
    ],
    aplicaciones: [
      "Presupuestos familiares con varios gastos.",
      "Planificación de viajes con múltiples costos.",
      "Cálculo de inventario con varias entradas y salidas.",
      "Proyectos escolares con varias fases."
    ],
    resumen: "Los problemas de varias etapas se resuelven dividiéndolos en subproblemas, resolviendo cada uno en orden y usando los resultados intermedios para el siguiente paso.",
    ejercicios: [
      "Problema: Una tienda vende 15 libretas a $12 cada una y 10 bolígrafos a $8 cada uno. ¿Cuál es el total de ventas?",
      "Problema: Un autobús viaja a 60 km/h durante 3 horas, luego a 40 km/h durante 2 horas. ¿Cuántos kilómetros recorrió en total?",
      "Problema: Ana gana $200 por semana, gasta $45 en comida y $30 en transporte. ¿Cuánto le queda después de 4 semanas?"
    ],
    evaluacion: [
      "Pregunta 1: Resuelve: \"Un paquete de 6 galletas cuesta $90. ¿Cuánto cuesta cada galleta? Si compras 4 paquetes, ¿cuánto pagas?\"",
      "Pregunta 2: Explica por qué es importante resolver los problemas de varias etapas paso a paso en lugar de de una sola vez.",
      "Pregunta 3: ¿Cómo llevas registro de los resultados intermedios?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 10.",
      "Khan Academy. \"Multi-step word problems\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-10-problemas/L048.html",
    modulo: "Módulo 10 · Resolución de problemas",
    numero: "L048",
    titulo: "Verificación de resultados",
    objetivos: [
      "Verificar que el resultado de un cálculo sea correcto.",
      "Usar la operación inversa para verificar.",
      "Estimar el resultado para comprobar que tenga sentido."
    ],
    previos: "L047: problemas de varias etapas.",
    intro: "Un cálculo puede estar bien hecho pero dar un resultado que no tiene sentido en el contexto. Verificar nos permite detectar errores antes de presentar una respuesta final.",
    conceptual: "Para verificar un resultado, usamos la operación inversa: si sumamos, verificamos restando; si multiplicamos, verificamos dividiendo. También estimamos el resultado esperado para comprobar que el cálculo esté en el rango correcto.",
    desarrollo: [
      "Identificar la operación usada en el cálculo original.",
      "Aplicar la operación inversa con el resultado y uno de los operandos.",
      "Verificar que se obtenga el otro operando.",
      "Estimar el resultado antes de calcular para tener una referencia.",
      "Comprobar que el resultado final tenga sentido en el contexto del problema."
    ],
    ejemplos: [
      "Ejemplo 1: 23 + 17 = 40. Verificación: 40 - 17 = 23 ✓ o 40 - 23 = 17 ✓.",
      "Ejemplo 2: 8 × 7 = 56. Verificación: 56 ÷ 7 = 8 ✓ o 56 ÷ 8 = 7 ✓.",
      "Ejemplo 3: 100 ÷ 4 = 25. Verificación: 25 × 4 = 100 ✓.",
      "Ejemplo 4: Estimación: 49 × 3 es aproximadamente 50 × 3 = 150. El resultado exacto 147 está cerca, tiene sentido.",
      "Ejemplo 5: Si calculamos el 20% de 50 y obtenemos 200, sabemos que está mal porque el 20% debe ser menor que 50."
    ],
    errores: [
      "No verificar el resultado y asumir que el cálculo es correcto.",
      "Usar la operación equivocada para verificar.",
      "No estimar antes de calcular y no darse cuenta de un resultado absurdo.",
      "Verificar solo el resultado final sin revisar los pasos intermedios."
    ],
    aplicaciones: [
      "Verificar cálculos de cambio en compras.",
      "Verificar cálculos de presupuestos y gastos.",
      "Verificar cálculos en exámenes y tareas.",
      "Verificar datos en reportes y estadísticas."
    ],
    resumen: "Para verificar resultados, usamos la operación inversa y estimamos para comprobar que el resultado tenga sentido en el contexto.",
    ejercicios: [
      "Verifica: 34 + 28 = 62 (usa resta).",
      "Verifica: 7 × 6 = 42 (usa división).",
      "Estima: 48 × 4 ≈ __. Calcula el resultado exacto y compáralo.",
      "¿Tiene sentido que el 10% de 200 sea 20? Explica."
    ],
    evaluacion: [
      "Pregunta 1: Calcula 56 ÷ 8 y verifica usando multiplicación.",
      "Pregunta 2: Explica cómo usarías la estimación para verificar si 23 × 7 = 161 es correcto.",
      "Pregunta 3: ¿Por qué es importante verificar que un resultado tenga sentido en el contexto del problema?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 10.",
      "Khan Academy. \"Checking answers\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },
  {
    archivo: "modulo-10-problemas/L049.html",
    modulo: "Módulo 10 · Resolución de problemas",
    numero: "L049",
    titulo: "Estrategias de resolución de problemas",
    objetivos: [
      "Aplicar diferentes estrategias para resolver problemas.",
      "Elegir la estrategia más adecuada según el problema.",
      "Desarrollar flexibilidad en el pensamiento matemático."
    ],
    previos: "L048: verificación de resultados.",
    intro: "No hay una sola forma de resolver un problema. Conocer varias estrategias nos permite elegir la más eficiente según el caso y ser más flexibles matemáticamente.",
    conceptual: "Estrategias comunes: (1) Dibujar un diagrama o esquema, (2) Hacer una tabla o lista, (3) Probar y ajustar (ensayo y error), (4) Trabajar hacia atrás desde el resultado, (5) Resolver un problema más simple similar, (6) Buscar un patrón.",
    desarrollo: [
      "Leer y entender el problema.",
      "Elegir una estrategia adecuada según el tipo de problema.",
      "Aplicar la estrategia paso a paso.",
      "Si una estrategia no funciona, probar otra.",
      "Resolver y verificar el resultado.",
      "Reflexionar sobre qué estrategia fue más eficiente."
    ],
    ejemplos: [
      "Ejemplo 1 (dibujar): Un problema de áreas se resuelve dibujando el rectángulo y etiquetando los lados.",
      "Ejemplo 2 (tabla): Un problema de patrones se resuelve haciendo una tabla de valores para ver la secuencia.",
      "Ejemplo 3 (trabajar hacia atrás): \"Después de gastar la mitad y luego $10 más, me quedan $20. ¿Cuánto tenía al principio?\" → Desde $20, sumar $10 = $30, duplicar = $60.",
      "Ejemplo 4 (problema simple): Para resolver 25 × 16, primero resolver 25 × 4 = 100, luego 100 × 4 = 400 (ya que 16 = 4 × 4)."
    ],
    errores: [
      "Quedarse atrapado en una sola estrategia cuando no funciona.",
      "No entender el problema antes de elegir una estrategia.",
      "No verificar el resultado al final.",
      "No reflexionar sobre qué estrategia fue mejor para futuros problemas."
    ],
    aplicaciones: [
      "Resolver problemas en exámenes matemáticos.",
      "Resolver problemas en otras disciplinas (ciencia, economía, ingeniería).",
      "Tomar decisiones cotidianas que requieren análisis cuantitativo.",
      "Programación y pensamiento algorítmico."
    ],
    resumen: "Existen múltiples estrategias para resolver problemas: dibujar, hacer tablas, probar y ajustar, trabajar hacia atrás, simplificar y buscar patrones. Elegir la adecuada mejora la eficiencia.",
    ejercicios: [
      "Resuelve usando \"trabajar hacia atrás\": \"Después de triplicar un número y restar 5, el resultado es 22. ¿Cuál era el número?\"",
      "Resuelve haciendo una tabla: ¿Cuál es el siguiente número en la secuencia 2, 6, 18, 54, ...?",
      "Resuelve dibujando: Un jardín rectangular mide 8 m de largo y 5 m de ancho. ¿Cuál es su perímetro?",
      "¿Qué estrategia usarías para resolver: \"Tengo algunas monedas. Si las agrupo de 3 en 3, sobra 1. Si las agrupo de 4 en 4, sobra 1. ¿Cuántas monedas tengo como máximo si son menos de 50?\""
    ],
    evaluacion: [
      "Pregunta 1: Resuelve el problema de las monedas (menos de 50, grupos de 3 y 4 sobra 1).",
      "Pregunta 2: Explica con un ejemplo la estrategia de \"trabajar hacia atrás\".",
      "Pregunta 3: ¿Por qué es útil conocer múltiples estrategias en lugar de una sola?"
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 10.",
      "Khan Academy. \"Problem solving strategies\" (https://www.khanacademy.org/math/arithmetic)."
    ]
  },

  // --- Módulo 11: Proyecto integrador ---
  {
    archivo: "modulo-11-proyecto/L050.html",
    modulo: "Módulo 11 · Proyecto integrador",
    numero: "L050",
    titulo: "Proyecto: Mi presupuesto familiar",
    objetivos: [
      "Aplicar todos los conocimientos del curso en un proyecto integrado.",
      "Construir una tabla de ingresos y gastos mensuales.",
      "Calcular sumas, restas, porcentajes y presentar un resumen justificado."
    ],
    previos: "L049: estrategias de resolución de problemas.",
    intro: "El proyecto final consiste en crear un presupuesto familiar mensual que integre todos los temas del curso: números naturales, operaciones, enteros, fracciones, decimales y porcentajes.",
    conceptual: "Un presupuesto familiar registra ingresos (dinero que entra) y gastos (dinero que sale). La diferencia entre ambos es el ahorro o déficit. Podemos calcular porcentajes de cada gasto respecto al total y representar la información en tablas y resúmenes.",
    desarrollo: [
      "Paso 1: Listar los ingresos mensuales (sueldo, otros ingresos).",
      "Paso 2: Listar los gastos mensuales (alquiler, comida, transporte, servicios, ocio, otros).",
      "Paso 3: Calcular el total de ingresos y el total de gastos (suma de números naturales y decimales).",
      "Paso 4: Calcular el ahorro/déficit (ingresos - gastos, puede ser entero positivo o negativo).",
      "Paso 5: Calcular qué porcentaje representa cada gasto respecto al total de gastos (porcentajes).",
      "Paso 6: Calcular qué fracción del ingreso representa cada categoría de gasto (fracciones).",
      "Paso 7: Presentar una tabla resumen con todos los cálculos justificados.",
      "Paso 8: Escribir una conclusión con observaciones y recomendaciones."
    ],
    ejemplos: [
      "Ejemplo de tabla:",
      "| Concepto | Monto | % del total |",
      "| Sueldo | $800 | 100% (ingresos)|",
      "| Alquiler | $300 | 37.5% (300/800) |",
      "| Comida | $200 | 25% (200/800) |",
      "| Transporte | $100 | 12.5% (100/800) |",
      "| Servicios | $100 | 12.5% (100/800) |",
      "| Ocio | $100 | 12.5% (100/800) |",
      "| Total gastos | $800 | 100% |",
      "| Ahorro | $0 | 0% |",
      "",
      "Justificación: 300/800 = 0.375 = 37.5%. 200/800 = 0.25 = 25%."
    ],
    errores: [
      "No incluir todos los ingresos o gastos.",
      "No alinear decimales al sumar montos.",
      "Calcular porcentajes sobre la base equivocada (ingresos vs gastos totales).",
      "No justificar los cálculos en el resumen final."
    ],
    aplicaciones: [
      "Gestión financiera personal y familiar.",
      "Toma de decisiones de compra basadas en el presupuesto.",
      "Planificación de ahorro para metas a corto y mediano plazo.",
      "Hábitos financieros responsables."
    ],
    resumen: "El proyecto integrador combina todos los temas del curso: números naturales, operaciones, enteros, fracciones, decimales y porcentajes, aplicados a un presupuesto familiar realista.",
    ejercicios: [
      "Crea tu propio presupuesto familiar con al menos 3 ingresos y 5 gastos.",
      "Calcula el total de ingresos y el total de gastos.",
      "Calcula el ahorro o déficit (ingresos - gastos).",
      "Calcula qué porcentaje representa cada gasto respecto al total de gastos.",
      "Presenta una tabla resumen y escribe una conclusión con recomendaciones."
    ],
    evaluacion: [
      "Pregunta 1: Presenta tu tabla de presupuesto con al menos 5 categorías de gasto.",
      "Pregunta 2: Calcula y justifica el porcentaje de cada gasto respecto al total.",
      "Pregunta 3: Escribe una conclusión con al menos 3 observaciones y recomendaciones basadas en tus cálculos.",
      "Pregunta 4: Autoevalúa tu proyecto usando el checklist de 13 ítems del estándar de lecciones."
    ],
    fuentes: [
      "Lial et al. (2019). Cap. 1-9 (todos los capítulos aplicados).",
      "Khan Academy. \"Budgeting\" (https://www.khanacademy.org/economics-finance-domain/core-finance/interest-tutorial/basic-interest-tutorial/v/introduction-to-interest)."
    ]
  }
];

// Template HTML de una lección con los 13 bloques del COURSE_STANDARD.md §5
function leccionHTML(leccion, curso, moduloTitulo, prevArchivo, nextArchivo) {
  const bloques = {
    objetivos: leccion.objetivos.map(o => `<li>${o}</li>`).join(""),
    previos: leccion.previos,
    desarrollo: leccion.desarrollo.map(d => `<li>${d}</li>`).join(""),
    ejemplos: leccion.ejemplos.map(e => `<p>${e}</p>`).join(""),
    errores: leccion.errores.map(e => `<li>${e}</li>`).join(""),
    aplicaciones: leccion.aplicaciones.map(a => `<li>${a}</li>`).join(""),
    ejercicios: leccion.ejercicios.map(e => `<li>${e}</li>`).join(""),
    evaluacion: leccion.evaluacion.map(e => `<li>${e}</li>`).join(""),
    fuentes: leccion.fuentes.map(f => `<li>${f}</li>`).join("")
  };

  const prevLink = prevArchivo ? `<a href="../${path.dirname(leccion.archivo).split("/").pop()}/${prevArchivo}" class="nav-link prev">← Anterior</a>` : '<span class="nav-link prev disabled">← Inicio</span>';
  const nextLink = nextArchivo ? `<a href="../${path.dirname(leccion.archivo).split("/").pop()}/${nextArchivo}" class="nav-link next">Siguiente →</a>` : '<span class="nav-link next disabled">Siguiente → Fin</span>';

  const moduloDir = path.dirname(leccion.archivo);
  const cssRelativo = "../../../../assets/css/style.css";
  const jsRelativo = "../../../../assets/js/lesson.js";

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${leccion.titulo} - ${curso}</title>
<link rel="stylesheet" href="${cssRelativo}">
</head>
<body class="lesson-page">
<header class="lesson-topbar">
  <span class="course-name">${curso}</span>
  <span class="lesson-tag">${moduloTitulo}</span>
</header>
<main class="lesson-content">
<h1>${leccion.numero} - ${leccion.titulo}</h1>
<p class="lead">${leccion.intro}</p>

<!-- Bloque 2: Objetivos específicos -->
<h2>2. Objetivos específicos</h2>
<ul>${bloques.objetivos}</ul>

<!-- Bloque 3: Conocimientos previos -->
<h2>3. Conocimientos previos</h2>
<p>${bloques.previos}</p>

<!-- Bloque 4: Introducción y contexto -->
<h2>4. Introducción y contexto</h2>
<p>${leccion.intro}</p>

<!-- Bloque 5: Explicación conceptual -->
<h2>5. Explicación conceptual</h2>
<p>${leccion.conceptual}</p>

<!-- Bloque 6: Desarrollo detallado -->
<h2>6. Desarrollo detallado</h2>
<ul>${bloques.desarrollo}</ul>

<!-- Bloque 7: Ejemplos -->
<h2>7. Ejemplos</h2>
${bloques.ejemplos}

<!-- Bloque 8: Errores frecuentes -->
<h2>8. Errores frecuentes</h2>
<div class="callout warn"><strong class="tag">Cuidado</strong><ul>${bloques.errores}</ul></div>

<!-- Bloque 9: Aplicaciones reales -->
<h2>9. Aplicaciones reales</h2>
<ul>${bloques.aplicaciones}</ul>

<!-- Bloque 10: Resumen -->
<h2>10. Resumen</h2>
<p>${leccion.resumen}</p>

<!-- Bloque 11: Ejercicios -->
<h2>11. Ejercicios</h2>
<ol>${bloques.ejercicios}</ol>

<!-- Bloque 12: Evaluación -->
<h2>12. Evaluación</h2>
<ol>${bloques.evaluacion}</ol>

<!-- Bloque 13: Fuentes -->
<h2>13. Fuentes</h2>
<ul>${bloques.fuentes}</ul>
</main>
<footer class="lesson-nav">
  ${prevLink}
  <button id="markDone" class="btn-done">Marcar como completada</button>
  ${nextLink}
</footer>
<script src="${jsRelativo}"></script>
</body>
</html>`;
}

// Generar carpetas y archivos
function generar() {
  let generadas = 0;
  let errores = 0;

  for (let i = 0; i < lecciones.length; i++) {
    const lec = lecciones[i];
    const dir = path.join(LECCIONES_DIR, path.dirname(lec.archivo));
    const filePath = path.join(LECCIONES_DIR, lec.archivo);

    try {
      fs.mkdirSync(dir, { recursive: true });

      const prevArchivo = i > 0 ? path.basename(lecciones[i - 1].archivo) : null;
      const nextArchivo = i < lecciones.length - 1 ? path.basename(lecciones[i + 1].archivo) : null;

      const html = leccionHTML(lec, "Aritmética desde cero", lec.modulo, prevArchivo, nextArchivo);
      fs.writeFileSync(filePath, html, "utf8");
      generadas++;
    } catch (err) {
      console.error(`Error generando ${lec.archivo}:`, err.message);
      errores++;
    }
  }

  console.log(`\n=== Generación completada ===`);
  console.log(`Lecciones generadas: ${generadas}`);
  console.log(`Errores: ${errores}`);
  console.log(`Directorio: ${LECCIONES_DIR}`);
}

generar();
