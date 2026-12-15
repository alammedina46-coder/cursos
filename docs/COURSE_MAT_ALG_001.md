# COURSE_MAT_ALG_001.md
**Ficha académica y contenido del curso: Álgebra elemental**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | MAT-ALG-001 |
| **slug** | algebra-elemental |
| **title** | Álgebra elemental |
| **faculty_id** | MAT |
| **department_id** | MAT-ALG |
| **description** | Curso introductorio de álgebra para estudiantes que ya dominan aritmética básica. Cubre lenguaje algebraico, monomios y polinomios, ecuaciones de primer grado, sistemas de ecuaciones lineales, desigualdades, funciones lineales y exponenciación. |
| **academic_level** | L0-L1 |
| **depth_levels** | ["L0", "L1"] |
| **audience** | ["beginners", "estudiantes_secundaria", "adultos", "personas_con_aritmetica_basica"] |
| **estimated_duration** | 6-8 semanas (40-50 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| MAT-ARI-001 | required | Se requiere dominio de operaciones con números naturales, enteros, fracciones, decimales y porcentajes. |
| Ninguno | — | Este es un curso de nivel L0. |

### Objetivos de aprendizaje

1. Usar el lenguaje algebraico (variables, constantes, coeficientes, términos) para representar situaciones reales.
2. Operar con monomios y polinomios (suma, resta, multiplicación, división simple).
3. Resolver ecuaciones de primer grado con una incógnita.
4. Resolver sistemas de dos ecuaciones lineales con dos incógnitas por sustitución, igualación y reducción.
5. Plantear y resolver desigualdades de primer grado.
6. Graficar funciones lineales en el plano cartesiano e interpretar pendiente e intersección.
7. Aplicar potencias con exponentes enteros positivos y sus propiedades.
8. Modelar problemas verbales usando ecuaciones y desigualdades de primer grado.

### Competencias

- Traducir situaciones del mundo real a expresiones y ecuaciones algebraicas.
- Manipular expresiones algebraicas con rigor y verificar resultados.
- Resolver problemas de optimización simple y de desconocido único usando álgebra elemental.
- Interpretar gráficas de funciones lineales en contextos prácticos.

### Módulos

10 módulos (ver sección 3).

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M01 | MAT-ALG-001-M01 | Lenguaje algebraico | Variables, constantes, coeficientes, términos semejantes | L001-L004 |
| M02 | MAT-ALG-001-M02 | Monomios | Operaciones con monomios | L005-L008 |
| M03 | MAT-ALG-001-M03 | Polinomios | Suma, resta y multiplicación de polinomios | L009-L012 |
| M04 | MAT-ALG-001-M04 | Ecuaciones de primer grado | Planteo y resolución de ecuaciones lineales | L013-L017 |
| M05 | MAT-ALG-001-M05 | Sistemas de ecuaciones | Dos ecuaciones, dos incógnitas | L018-L022 |
| M06 | MAT-ALG-001-M06 | Desigualdades | Desigualdades de primer grado | L023-L025 |
| M07 | MAT-ALG-001-M07 | Funciones lineales | Plano cartesiano, pendiente, intersecciones | L026-L029 |
| M08 | MAT-ALG-001-M08 | Potencias | Exponentes enteros positivos y sus propiedades | L030-L033 |
| M09 | MAT-ALG-001-M09 | Modelado de problemas | De palabras a ecuaciones | L034-L037 |
| M10 | MAT-ALG-001-M10 | Proyecto integrador | Plan de ahorro y gastos con álgebra | L038 |

Total: 38 lecciones.

### Evaluaciones

- Diagnóstica (al inicio).
- Formativa (al final de cada módulo).
- Práctica (ejercicios en cada lección).
- Integradora (proyecto final).
- Final (examen de dominio).

### Proyecto final

**"Mi plan financiero mensual"**: El estudiante diseña un plan de ahorro usando ecuaciones de primer grado, modela ingresos y gastos como expresiones algebraicas, y calcula cuánto tiempo necesita para alcanzar una meta de ahorro usando sistemas de ecuaciones.

### Bibliografía

- *Álgebra Elemental* – Baldor. Editorial Hispanoamericana.
- Khan Academy – Algebra basics (https://www.khanacademy.org/math/algebra-basics).
- *Matemáticas: Álgebra* – Gelfand. Editorial Mir.

---

## 2. Estructura de módulos

Los módulos se presentan como unidades conceptuales secuenciadas. Cada módulo contiene entre 3 y 5 lecciones.

---

## 3. Contenido de lecciones

Cada lección sigue el estándar de 13 bloques:

1. Título  
2. Objetivos específicos  
3. Conocimientos previos  
4. Introducción y contexto  
5. Explicación conceptual  
6. Desarrollo detallado  
7. Ejemplos  
8. Errores frecuentes  
9. Aplicaciones reales  
10. Resumen  
11. Ejercicios  
12. Evaluación  
13. Fuentes  

---

### Módulo 1 — Lenguaje algebraico

#### Lección L001 — ¿Qué es una variable?

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | ¿Qué es una variable? |
| **2. Objetivos específicos** | - Entender qué es una variable y para qué se usa.<br>- Diferenciar una variable de una constante.<br>- Usar letras para representar cantidades desconocidas o variables. |
| **3. Conocimientos previos** | MAT-ARI-001: operaciones con números naturales y enteros. |
| **4. Introducción y contexto** | Si no sabemos cuántas manzanas hay en una caja, podemos usar una letra (como "x") para representar esa cantidad desconocida y trabajar con ella aunque no sepamos su valor exacto. |
| **5. Explicación conceptual** | Una **variable** es un símbolo (generalmente una letra) que representa un número que puede cambiar o que aún no conocemos. Una **constante** es un número que no cambia. En la expresión 3x + 5, x es la variable, 3 es el coeficiente y 5 es la constante. |
| **6. Desarrollo detallado** | - Identificar letras que representan incógnitas en una expresión.<br>- Distinguir términos con variable de términos constantes.<br>- Identificar el coeficiente de un término (el número que multiplica a la variable). |
| **7. Ejemplos** | Ejemplo 1: En 5x + 2, x es la variable, 5 es el coeficiente, 2 es la constante.<br>Ejemplo 2: Si una caja tiene x dulces y agregamos 3 más, el total es x + 3. |
| **8. Errores frecuentes** | - Creer que x siempre debe ser 10 o algún número específico.<br>- Sumar términos con variable y términos constantes (ej: pensar que 2x + 3 = 5x). |
| **9. Aplicaciones reales** | Representar una edad desconocida, una distancia por recorrer, una cantidad de dinero por ahorrar. |
| **10. Resumen** | Una variable es una letra que representa un número desconocido o que varía. La constante no cambia. El coeficiente es el número que acompaña a la variable. |
| **11. Ejercicios** | a) En la expresión 4x - 7, identifica la variable, el coeficiente y la constante.<br>b) Escribe con álgebra: "un número aumentado en 5".<br>c) ¿Se pueden sumar 3x y 4? ¿Por qué? |
| **12. Evaluación** | Pregunta 1 (opción múltiple): En 7y + 3, ¿cuál es el coeficiente? a) 3, b) 7, c) y, d) 10.<br>Pregunta 2 (respuesta corta): Escribe con letras "el doble de un número". |
| **13. Fuentes** | - Baldor, A. (2007). *Álgebra Elemental*. Cap. 1.<br>- Khan Academy. "Introduction to variables". |

*(Lecciones L002 a L004: expresiones algebraicas, términos semejantes, evaluación de expresiones...)*

---

### Módulo 2 — Monomios

#### Lección L005 — ¿Qué es un monomio?

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | ¿Qué es un monomio? |
| **2. Objetivos específicos** | - Identificar un monomio y sus partes (coeficiente, parte literal, grado).<br>- Diferenciar monomios semejantes y no semejantes.<br>- Calcular el grado de un monomio. |
| **3. Conocimientos previos** | L001: lenguaje algebraico, variables y coeficientes. |
| **4. Introducción y contexto** | Un monomio es una expresión algebraica de un solo término, como 4x² o -3ab. Es la unidad básica de los polinomios. |
| **5. Explicación conceptual** | Un **monomio** es una expresión algebraica formada por un solo término: un coeficiente numérico multiplicado por una o más variables elevadas a exponentes enteros positivos. Sus partes son: coeficiente, parte literal (las variables) y grado (suma de los exponentes). |
| **6. Desarrollo detallado** | - Identificar el coeficiente (el número).<br>- Identificar la parte literal (las letras con sus exponentes).<br>- Calcular el grado sumando todos los exponentes de las variables.<br>- Identificar si dos monomios son semejantes (misma parte literal). |
| **7. Ejemplos** | Ejemplo 1: 5x² → coeficiente 5, literal x², grado 2.<br>Ejemplo 2: -3ab → coeficiente -3, literal ab, grado 2 (1+1).<br>Ejemplo 3: 7 → coeficiente 7, literal vacía, grado 0 (es un monomio). |
| **8. Errores frecuentes** | - Confundir el grado con el coeficiente.<br>- Creer que 2x y 2x² son semejantes (no lo son, los exponentes difieren). |
| **9. Aplicaciones reales** | Calcular áreas (lado × lado = x²), volumen de un cubo (arista³). |
| **10. Resumen** | Un monomio tiene coeficiente, parte literal y grado. Dos monomios son semejantes si tienen la misma parte literal. |
| **11. Ejercicios** | a) Identifica coeficiente, literal y grado de: 6x³y².<br>b) ¿Son 4xy y -7xy semejantes? ¿Y 4xy y 4x²y?<br>c) Calcula el grado de -2a²b³. |
| **12. Evaluación** | Escribe un monomio de coeficiente 3, parte literal x²y y grado 3. |
| **13. Fuentes** | - Baldor. Cap. 2.<br>- Khan Academy. "Monomials". |

*(Lecciones L006 a L008: operaciones con monomios, potencia de un monomio, división de monomios...)*

---

### Módulo 3 — Polinomios

#### Lección L009 — ¿Qué es un polinomio?

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | ¿Qué es un polinomio? |
| **2. Objetivos específicos** | - Identificar un polinomio y sus términos.<br>- Calcular el grado de un polinomio.<br>- Ordenar un polinomio de forma creciente o decreciente. |
| **3. Conocimientos previos** | M02: monomios y sus operaciones. |
| **4. Introducción y contexto** | Un polinomio es la suma de varios monomios, como 3x² + 2x - 5. Aparece cuando modelamos situaciones con varias cantidades relacionadas. |
| **5. Explicación conceptual** | Un **polinomio** es una suma o resta de monomios. Cada monomio del polinomio se llama **término**. El grado del polinomio es el mayor grado de sus términos. |
| **6. Desarrollo detallado** | - Identificar cada término del polinomio.<br>- Identificar el término independiente (sin variable).<br>- Calcular el grado del polinomio.<br>- Ordenar los términos de mayor a menor grado (decreciente) o viceversa. |
| **7. Ejemplos** | Ejemplo 1: 3x² + 2x - 5 tiene 3 términos, grado 2, término independiente -5.<br>Ejemplo 2: x³ - 4x + 1 está ordenado de forma decreciente. |
| **8. Errores frecuentes** | - Confundir el grado del polinomio con el número de términos.<br>- No identificar el término independiente cuando falta. |
| **9. Aplicaciones reales** | Modelar el área de un terreno con varias dimensiones, calcular costos con varios componentes. |
| **10. Resumen** | Un polinomio es una suma de monomios. Su grado es el grado de su término de mayor grado. |
| **11. Ejercicios** | a) ¿Cuántos términos tiene 2x³ - 5x + 7? ¿Cuál es su grado?<br>b) Ordena de forma decreciente: 3 + x² - 4x.<br>c) Identifica el término independiente de x² + 3x - 8. |
| **12. Evaluación** | Escribe un polinomio de grado 3 con término independiente 4. |
| **13. Fuentes** | - Baldor. Cap. 3.<br>- Khan Academy. "Polynomials intro". |

*(Lecciones L010 a L012: suma y resta de polinomios, multiplicación de polinomios, divisiones simples...)*

---

### Módulo 4 — Ecuaciones de primer grado

#### Lección L013 — Planteo de ecuaciones de primer grado

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Planteo de ecuaciones de primer grado |
| **2. Objetivos específicos** | - Identificar qué es una ecuación y qué es una igualdad.<br>- Plantear una ecuación de primer grado a partir de un problema verbal.<br>- Identificar la incógnita y los datos conocidos. |
| **3. Conocimientos previos** | M01: lenguaje algebraico. M03: polinomios. |
| **4. Introducción y contexto** | Si sabemos que un número aumentado en 7 da 15, podemos escribirlo como x + 7 = 15 y buscar el valor de x. Eso es una ecuación. |
| **5. Explicación conceptual** | Una **ecuación** es una igualdad que contiene una o más incógnitas. Una **ecuación de primer grado** es aquella en la que la incógnita tiene exponente 1 (no aparece elevada al cuadrado ni a potencias mayores). |
| **6. Desarrollo detallado** | - Leer el problema y identificar lo que se desconoce (la incógnita).<br>- Asignar una letra a la incógnita.<br>- Traducir las relaciones del problema a una igualdad algebraica.<br>- Verificar que la ecuación sea de primer grado. |
| **7. Ejemplos** | Ejemplo 1: "Un número más 5 es igual a 12" → x + 5 = 12.<br>Ejemplo 2: "El doble de un número menos 3 es 11" → 2x - 3 = 11. |
| **8. Errores frecuentes** | - Plantear una expresión en lugar de una ecuación (olvidar el signo =).<br>- Elegir la letra incorrecta o no definir qué representa. |
| **9. Aplicaciones reales** | Calcular cuánto falta para alcanzar una meta de ahorro, determinar una edad desconocida. |
| **10. Resumen** | Una ecuación de primer grado iguala dos expresiones donde la incógnita tiene exponente 1. Se plantea identificando la incógnita y traduciendo la relación a álgebra. |
| **11. Ejercicios** | a) Plantea: "Un número disminuido en 8 es igual a 20".<br>b) Plantea: "El triple de un número más 4 es igual a 19".<br>c) ¿Es 3x + 5 una ecuación? ¿Por qué? |
| **12. Evaluación** | Plantea una ecuación: "Cinco veces un número, disminuido en 7, da 23". |
| **13. Fuentes** | - Baldor. Cap. 5.<br>- Khan Academy. "One-step equations". |

#### Lección L014 — Resolución de ecuaciones de primer grado (despeje simple)

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Resolución de ecuaciones de primer grado (despeje simple) |
| **2. Objetivos específicos** | - Resolver ecuaciones de la forma x + a = b y x - a = b.<br>- Verificar la solución sustituyendo en la ecuación original. |
| **3. Conocimientos previos** | L013: planteo de ecuaciones. MAT-ARI-001: operaciones con enteros. |
| **4. Introducción y contexto** | Resolver una ecuación significa encontrar el valor de la incógnita que hace verdadera la igualdad. Para eso, "despejamos" la incógnita usando operaciones inversas. |
| **5. Explicación conceptual** | Para despejar la incógnita, aplicamos la operación inversa a ambos lados de la ecuación por igual. Si sumamos 5, restamos 5 en ambos lados. La regla de oro es: lo que hagas a un lado, hazlo al otro. |
| **6. Desarrollo detallado** | - Identificar la operación que afecta a la incógnita.<br>- Aplicar la operación inversa a ambos lados.<br>- Simplificar.<br>- Verificar sustituyendo el valor encontrado en la ecuación original. |
| **7. Ejemplos** | Ejemplo 1: x + 7 = 15 → restamos 7: x = 8. Verificación: 8 + 7 = 15 ✓.<br>Ejemplo 2: x - 4 = 10 → sumamos 4: x = 14. Verificación: 14 - 4 = 10 ✓. |
| **8. Errores frecuentes** | - Aplicar la operación inversa solo a un lado de la ecuación.<br>- Cambiar el signo incorrectamente al pasar un término al otro lado. |
| **9. Aplicaciones reales** | Determinar cuánto dinero falta para completar un pago, calcular una edad a partir de una suma conocida. |
| **10. Resumen** | Para resolver x + a = b, restamos a de ambos lados. Para x - a = b, sumamos a ambos lados. Siempre verificamos la solución. |
| **11. Ejercicios** | a) Resuelve: x + 9 = 17.<br>b) Resuelve: x - 6 = 13.<br>c) Verifica tu respuesta en la ecuación original. |
| **12. Evaluación** | Resuelve: x + 12 = 30. Muestra cada paso y verifica. |
| **13. Fuentes** | - Baldor. Cap. 5.<br>- Khan Academy. "One-step addition & subtraction equations". |

*(Lecciones L015 a L017: ecuaciones con multiplicación/división, ecuaciones con términos en ambos lados, ecuaciones con paréntesis...)*

---

### Módulo 5 — Sistemas de ecuaciones

#### Lección L018 — ¿Qué es un sistema de ecuaciones?

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | ¿Qué es un sistema de ecuaciones? |
| **2. Objetivos específicos** | - Identificar un sistema de dos ecuaciones lineales con dos incógnitas.<br>- Entender que la solución es el par de valores que satisface ambas ecuaciones simultáneamente.<br>- Diferenciar sistemas compatibles determinados, incompatibles y compatibles indeterminados (concepto intuitivo). |
| **3. Conocimientos previos** | M04: ecuaciones de primer grado. M03: polinomios. |
| **4. Introducción y contexto** | A veces necesitamos encontrar dos números desconocidos a la vez, y tenemos dos pistas diferentes sobre ellos. Eso es un sistema de ecuaciones. |
| **5. Explicación conceptual** | Un **sistema de ecuaciones** es un conjunto de dos o más ecuaciones que se resuelven al mismo tiempo. En un sistema de 2 ecuaciones con 2 incógnitas (x e y), la solución es un par ordenado (x, y) que hace verdaderas ambas ecuaciones. |
| **6. Desarrollo detallado** | - Identificar las dos ecuaciones del sistema.<br>- Identificar las dos incógnitas.<br>- Entender que buscar una solución significa encontrar valores para ambas incógnitas que funcionen en ambas ecuaciones.<br>- Verificar una solución propuesta sustituyéndola en ambas ecuaciones. |
| **7. Ejemplos** | Ejemplo: {x + y = 10, x - y = 2}. La solución x = 6, y = 4 funciona: 6 + 4 = 10 ✓ y 6 - 4 = 2 ✓. |
| **8. Errores frecuentes** | - Buscar un valor para x que funcione en una ecuación y otro para y en la otra (deben funcionar en ambas simultáneamente).<br>- Creer que todo sistema tiene solución. |
| **9. Aplicaciones reales** | Calcular el precio de dos productos diferentes a partir de dos compras combinadas. |
| **10. Resumen** | Un sistema de dos ecuaciones con dos incógnitas se resuelve buscando el par (x, y) que satisface ambas ecuaciones al mismo tiempo. |
| **11. Ejercicios** | a) ¿Es x = 3, y = 2 solución de x + y = 5 y x - y = 1? Verifica.<br>b) Plantea un sistema: "Dos números suman 20 y su diferencia es 4".<br>c) ¿Cuántas incógnitas tiene un sistema de 2 ecuaciones? |
| **12. Evaluación** | Verifica si x = 5, y = 3 es solución de: 2x + y = 13 y x - y = 2. |
| **13. Fuentes** | - Baldor. Cap. 7.<br>- Khan Academy. "Systems of equations intro". |

*(Lecciones L019 a L022: sustitución, igualación, reducción, sistemas aplicados a problemas...)*

---

### Módulo 6 — Desigualdades

#### Lección L023 — Desigualdades de primer grado

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Desigualdades de primer grado |
| **2. Objetivos específicos** | - Identificar los símbolos de desigualdad (>, <, ≥, ≤).<br>- Resolver desigualdades de primer grado con una incógnita.<br>- Representar la solución en una recta numérica. |
| **3. Conocimientos previos** | M04: ecuaciones de primer grado. MAT-ARI-001: orden de números enteros. |
| **4. Introducción y contexto** | No siempre buscamos un valor exacto; a veces buscamos todos los valores que cumplen una condición, como "necesito al menos $500 para comprar algo". Eso es una desigualdad. |
| **5. Explicación conceptual** | Una **desigualdad** es una sentencia matemática que compara dos expresiones usando >, <, ≥ o ≤ en lugar de =. Una desigualdad de primer grado tiene la incógnita elevada al exponente 1. Su solución no es un único valor, sino un rango de valores. |
| **6. Desarrollo detallado** | - Plantear la desigualdad a partir del problema.<br>- Despejar la incógnita como en una ecuación.<br>- **Regla clave:** si multiplicamos o dividimos por un número negativo, el sentido de la desigualdad se invierte.<br>- Representar la solución en la recta numérica (círculo abierto o cerrado). |
| **7. Ejemplos** | Ejemplo 1: 2x + 3 > 7 → 2x > 4 → x > 2.<br>Ejemplo 2: -3x ≤ 9 → dividimos por -3 (invertimos): x ≥ -3. |
| **8. Errores frecuentes** | - Olvidar invertir el signo al multiplicar/dividir por negativo.<br>- Usar círculo cerrado cuando debería ser abierto (o viceversa). |
| **9. Aplicaciones reales** | Determinar cuántas horas mínimo hay que trabajar para ganar cierto monto, calcular rangos de temperatura seguros. |
| **10. Resumen** | Una desigualdad de primer grado se resuelve como una ecuación, pero al multiplicar/dividir por negativo se invierte el signo. La solución es un rango representado en la recta numérica. |
| **11. Ejercicios** | a) Resuelve: 3x - 5 < 10.<br>b) Resuelve: -2x ≥ 8.<br>c) Representa en recta numérica: x > -2. |
| **12. Evaluación** | Resuelve y representa: 4x + 1 ≤ 13. Explica el significado de la solución. |
| **13. Fuentes** | - Baldor. Cap. 6.<br>- Khan Academy. "One-step inequalities". |

*(Lecciones L024 a L025: desigualdades con dos pasos, aplicaciones de desigualdades...)*

---

### Módulo 7 — Funciones lineales

#### Lección L026 — El plano cartesiano

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | El plano cartesiano |
| **2. Objetivos específicos** | - Identificar los ejes X e Y y el origen.<br>- Ubicar un punto dado sus coordenadas (x, y).<br>- Identificar en qué cuadrante se encuentra un punto. |
| **3. Conocimientos previos** | MAT-ARI-001: números enteros y recta numérica. M01: variables. |
| **4. Introducción y contexto** | Para ubicar un punto en una superficie plana (como un mapa o una pantalla), necesitamos dos números: uno para la posición horizontal y otro para la vertical. Eso son las coordenadas cartesianas. |
| **5. Explicación conceptual** | El **plano cartesiano** se forma por dos rectas numéricas perpendiculares: el eje X (horizontal) y el eje Y (vertical). Se cruzan en el **origen** (0, 0). Cada punto se identifica por un par ordenado (x, y): x es la coordenada horizontal, y la vertical. El plano se divide en 4 cuadrantes. |
| **6. Desarrollo detallado** | - Dibujar los ejes X e Y con el origen en el centro.<br>- Marcar una escala en cada eje.<br>- Ubicar un punto moviéndose x unidades horizontalmente y y unidades verticalmente desde el origen.<br>- Identificar el cuadrante según los signos de x e y. |
| **7. Ejemplos** | Ejemplo 1: El punto (3, 2) se ubica 3 unidades a la derecha y 2 hacia arriba (cuadrante I).<br>Ejemplo 2: El punto (-2, 4) está 2 a la izquierda y 4 arriba (cuadrante II). |
| **8. Errores frecuentes** | - Confundir el orden de las coordenadas (escribir (y, x) en lugar de (x, y)).<br>- Moverse en la dirección equivocada para coordenadas negativas. |
| **9. Aplicaciones reales** | Mapas con coordenadas, pantallas de computadora (pixeles), tablero de ajedrez. |
| **10. Resumen** | En el plano cartesiano, cada punto se ubica con un par (x, y). El primer número es la posición horizontal, el segundo la vertical. |
| **11. Ejercicios** | a) Ubica los puntos: (2, 3), (-1, 4), (0, -2).<br>b) ¿En qué cuadrante está (-3, -5)?<br>c) ¿Cuáles son las coordenadas del origen? |
| **12. Evaluación** | Dibuja un plano cartesiano y ubica los puntos: (1, 1), (-2, 3), (4, -1), (-3, -2). |
| **13. Fuentes** | - Baldor. Cap. 9.<br>- Khan Academy. "Coordinate plane". |

*(Lecciones L027 a L029: pendiente de una recta, ecuación de la recta (y = mx + b), graficar funciones lineales...)*

---

### Módulo 8 — Potencias

#### Lección L030 — Potencias con exponentes enteros positivos

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Potencias con exponentes enteros positivos |
| **2. Objetivos específicos** | - Entender qué es una potencia (base, exponente, potencia).<br>- Calcular el valor de potencias con exponentes pequeños.<br>- Aplicar las propiedades básicas de las potencias (producto, cociente, potencia de una potencia). |
| **3. Conocimientos previos** | MAT-ARI-001: multiplicación. M01: lenguaje algebraico. |
| **4. Introducción y contexto** | En lugar de escribir 2 × 2 × 2 × 2, podemos escribir 2⁴. Esto se llama potencia y nos permite escribir productos repetidos de forma compacta. |
| **5. Explicación conceptual** | Una **potencia** es una expresión que representa un producto repetido del mismo factor. Tiene tres partes: la **base** (el número que se multiplica), el **exponente** (cuántas veces se multiplica) y la **potencia** (el resultado). Ejemplo: 2⁴ = 2 × 2 × 2 × 2 = 16. |
| **6. Desarrollo detallado** | - Identificar base y exponente.<br>- Escribir la potencia como producto repetido.<br>- Calcular el resultado paso a paso.<br>- Aplicar propiedades: aᵐ × aⁿ = a^(m+n), aᵐ ÷ aⁿ = a^(m-n), (aᵐ)ⁿ = a^(m×n). |
| **7. Ejemplos** | Ejemplo 1: 3³ = 3 × 3 × 3 = 27.<br>Ejemplo 2: x² × x³ = x^(2+3) = x⁵.<br>Ejemplo 3: (x²)³ = x^(2×3) = x⁶. |
| **8. Errores frecuentes** | - Creer que 2³ = 2 × 3 = 6 (es 2 × 2 × 2 = 8).<br>- Sumar exponentes cuando las bases son diferentes. |
| **9. Aplicaciones reales** | Calcular el número de combinaciones, crecimiento de poblaciones, tamaño de pantallas (pixeles). |
| **10. Resumen** | Una potencia representa multiplicación repetida. Las propiedades permiten simplificar expresiones con potencias de la misma base. |
| **11. Ejercicios** | a) Escribe como potencia: 5 × 5 × 5.<br>b) Calcula: 2⁵.<br>c) Simplifica: x⁴ × x². |
| **12. Evaluación** | Simplifica: (3²)² × 3³. Explica cada paso usando las propiedades. |
| **13. Fuentes** | - Baldor. Cap. 4.<br>- Khan Academy. "Exponents intro". |

*(Lecciones L031 a L033: potencia de un producto, potencia de un cociente, exponente cero...)*

---

### Módulo 9 — Modelado de problemas

#### Lección L034 — De problemas verbales a ecuaciones

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | De problemas verbales a ecuaciones |
| **2. Objetivos específicos** | - Identificar palabras clave que indican cada operación.<br>- Plantear una ecuación de primer grado a partir de un problema en palabras.<br>- Resolver e interpretar la respuesta en el contexto del problema. |
| **3. Conocimientos previos** | M04: ecuaciones de primer grado. Todos los módulos anteriores. |
| **4. Introducción y contexto** | Los problemas de la vida real no vienen escritos como ecuaciones. Hay que leer, entender qué se pregunta, identificar los datos y traducir todo a álgebra. |
| **5. Explicación conceptual** | Para modelar un problema con una ecuación: (1) identificar la incógnita, (2) asignar una letra, (3) identificar las relaciones entre cantidades, (4) escribir la igualdad, (5) resolver, (6) verificar que tenga sentido. |
| **6. Desarrollo detallado** | - Leer el problema dos veces.<br>- Identificar el desconocido y asignarle una variable.<br>- Identificar los datos conocidos.<br>- Detectar palabras clave (suma, resta, multiplicación, división).<br>- Escribir la ecuación y resolverla.<br>- Verificar la respuesta en el contexto. |
| **7. Ejemplos** | Ejemplo 1: "María tiene x pesos, gasta 200 y le quedan 800. ¿Cuánto tenía?" → x - 200 = 800 → x = 1000.<br>Ejemplo 2: "El doble de un número es 14" → 2x = 14 → x = 7. |
| **8. Errores frecuentes** | - Elegir la operación incorrecta por no leer bien.<br>- Resolver y obtener un número que no tiene sentido (ej: 2.5 personas).<br>- No verificar la respuesta. |
| **9. Aplicaciones reales** | Presupuestos, mezclas, movimientos, edades, geometría simple. |
| **10. Resumen** | Modelar un problema con álgebra requiere identificar la incógnita, traducir palabras a operaciones, escribir la ecuación, resolver y verificar. |
| **11. Ejercicios** | a) "Un número aumentado en 12 es 35. ¿Cuál es el número?" Plantea y resuelve.<br>b) "Tres veces un número menos 5 es igual a 16." Plantea y resuelve.<br>c) "Tengo x pesos y compro algo por 150. Me quedan 350." Plantea y resuelve. |
| **12. Evaluación** | Un pintor cobra $200 por día más $50 por cada habitación pintada. Si cobró $500 en total, ¿cuántas habitaciones pintó? Plantea la ecuación, resuelve y verifica. |
| **13. Fuentes** | - Polya, G. (1945). *Cómo plantear y resolver problemas*.<br>- Baldor. Cap. 5. |

*(Lecciones L035 a L037: problemas de edades, problemas de mezcla, problemas de geometría con álgebra...)*

---

### Módulo 10 — Proyecto integrador

#### Lección L038 — Proyecto: Mi plan financiero mensual

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Proyecto: Mi plan financiero mensual |
| **2. Objetivos específicos** | - Aplicar ecuaciones de primer grado en una situación de finanzas personales.<br>- Modelar ingresos y gastos como expresiones algebraicas.<br>- Calcular el tiempo necesario para alcanzar una meta de ahorro.<br>- Presentar los resultados en una tabla y un resumen escrito. |
| **3. Conocimientos previos** | Todos los módulos anteriores. |
| **4. Introducción y contexto** | Un plan financiero ayuda a saber cuánto se ahorra cada mes y cuánto tiempo se necesita para alcanzar una meta (comprar algo, crear un fondo de emergencia, etc.). Este proyecto aplica todo el álgebra aprendida. |
| **5. Explicación conceptual** | El estudiante define un ingreso mensual, lista gastos fijos y variables, calcula el ahorro mensual (ingreso - gastos) como una expresión algebraica, y usa una ecuación para determinar cuántos meses se necesitan para alcanzar una meta de ahorro dada. |
| **6. Desarrollo detallado** | Paso 1: Definir el ingreso mensual (variable o número fijo).<br>Paso 2: Listar gastos fijos (alquiler, servicios, transporte).<br>Paso 3: Listar gastos variables (comida, entretenimiento).<br>Paso 4: Escribir el ahorro mensual como expresión: A = Ingreso - Gastos.<br>Paso 5: Definir una meta de ahorro M.<br>Paso 6: Plantear la ecuación: A × m = M, donde m es el número de meses.<br>Paso 7: Resolver para m e interpretar.<br>Paso 8: Presentar tabla y resumen escrito. |
| **7. Ejemplos** | Ejemplo: Ingreso $1000, gastos $700. Ahorro A = 1000 - 700 = 300. Meta M = $3000. Ecuación: 300m = 3000 → m = 10 meses. |
| **8. Errores frecuentes** | - No incluir todos los gastos en el cálculo.<br>- Confundir el ahorro mensual con el ahorro total.<br>- No verificar que la respuesta tenga sentido (meses negativos o fraccionarios sin justificación). |
| **9. Aplicaciones reales** | Planeación de finanzas personales, metas de ahorro, control de gastos. |
| **10. Resumen** | El proyecto integra ecuaciones de primer grado, expresiones algebraicas y resolución de problemas en una aplicación práctica de finanzas personales. |
| **11. Ejercicios** | (El proyecto es el ejercicio final. Se entrega la tabla completa, la ecuación planteada, la solución y el resumen escrito.) |
| **12. Evaluación** | Rúbrica de evaluación:<br>- Tabla de ingresos y gastos correctamente llenada (30%).<br>- Ecuación correctamente planteada (20%).<br>- Cálculo correcto del tiempo para alcanzar la meta (20%).<br>- Resumen escrito con conclusiones (30%).<br>Nota mínima para aprobar: 70%. |
| **13. Fuentes** | - Baldor. Cap. 5.<br>- Material propio de Open Knowledge: plantilla de plan financiero. |

---

## 4. Evaluaciones del curso

| Tipo | Descripción | Cuándo se aplica | Ponderación |
|------|-------------|------------------|-------------|
| Diagnóstica | 10 preguntas sobre lenguaje algebraico y operaciones básicas. | Inicio del curso | 0% (solo ubicar) |
| Formativa | 5 preguntas al final de cada módulo. | Cada módulo | 20% |
| Práctica | Ejercicios en cada lección. | Cada lección | 20% |
| Integradora | Proyecto final: Mi plan financiero mensual. | Módulo 10 | 30% |
| Final | Examen de 25 preguntas cubriendo todos los módulos. | Fin del curso | 30% |

**Nota mínima para aprobar:** 70% (estado `Dominado` en todas las lecciones obligatorias y proyecto aprobado).

---

## 5. Estados de progreso

| Estado | Criterio |
|--------|----------|
| No iniciado | El estudiante no ha accedido a la lección. |
| En curso | El estudiante ha leído la lección pero no ha hecho los ejercicios. |
| Practicado | El estudiante completó los ejercicios de la lección. |
| Dominado | El estudiante aprobó la evaluación de la lección (nota ≥ 70%). |

---

## 6. Checklist de publicación (0/13)

| # | Ítem | Estado |
|---|------|--------|
| 1 | Tiene objetivos de aprendizaje medibles | Pendiente |
| 2 | Tiene prerrequisitos correctamente definidos | Pendiente |
| 3 | La secuencia pedagógica es coherente | Pendiente |
| 4 | No presupone conocimientos no enseñados | Pendiente |
| 5 | Las explicaciones son completas y correctas | Pendiente |
| 6 | Los ejemplos están verificados | Pendiente |
| 7 | Los ejercicios tienen soluciones o criterios de corrección | Pendiente |
| 8 | Las evaluaciones miden los objetivos del curso | Pendiente |
| 9 | Tiene un proyecto o aplicación integradora cuando corresponde | Pendiente |
| 10 | Tiene fuentes bibliográficas verificables | Pendiente |
| 11 | Tiene revisión de actualidad cuando corresponde | Pendiente |
| 12 | Tiene revisión de accesibilidad y legibilidad | Pendiente |
| 13 | Tiene versión y responsable de revisión | Pendiente |

---

## 7. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del curso completo | Open Knowledge |

---

## 8. Nota sobre uso como plantilla

Este curso sigue la plantilla maestra de `COURSE_MAT_ARI_001.md`. Cada nuevo curso de Open Knowledge debe replicar esta estructura:

1. Ficha académica completa (17 campos).  
2. Módulos como unidades conceptuales.  
3. Lecciones con los 13 bloques obligatorios.  
4. Evaluaciones clasificadas (diagnóstica, formativa, práctica, integradora, final).  
5. Estados de progreso (No iniciado, En curso, Practicado, Dominado).  
6. Bibliografía verificable.  
7. Checklist de publicación con 13 ítems.  
8. Versión y responsable de revisión.
