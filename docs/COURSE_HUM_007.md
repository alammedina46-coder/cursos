# COURSE_HUM_007.md
**Ficha académica y contenido del curso: Lógica formal**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | HUM-007 |
| **slug** | logica-formal |
| **title** | Lógica formal |
| **faculty_id** | HUM |
| **department_id** | HUM-LÓG |
| **description** | Curso introductorio de lógica formal para estudiantes sin conocimientos previos. Cubre lógica proposicional, conectivos lógicos, tablas de verdad, validez, equivalencias lógicas, silogismos, lógica de predicados básica y demostraciones formales. |
| **academic_level** | L0 |
| **depth_levels** | ["L0", "L1"] |
| **audience** | ["beginners", "estudiantes_secundaria", "preuniversitarios", "estudiantes_informatica", "personas_interesadas_en_razonamiento"] |
| **estimated_duration** | 4-6 semanas (30-40 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| MAT-DIS-002 | Recomendado | Conocimientos de lógica matemática ayudan a entender símbolos formales y demostraciones. |

### Objetivos de aprendizaje

1. Usar lógica proposicional para representar argumentos en lenguaje simbólico.
2. Construir y leer tablas de verdad para conectivos lógicos.
3. Evaluar la validez de argumentos usando tablas de verdad y reglas de inferencia.
4. Aplicar equivalencias lógicas para simplificar y transformar expresiones.
5. Entender silogismos categóricos y sus reglas.
6. Introducirse a la lógica de predicados básica (cuantificadores y predicados).

### Competencias

- Evaluar validez de argumentos formales e informales.
- Construir demostraciones lógicas simples usando reglas de inferencia.
- Identificar errores de razonamiento formal en textos y discursos.
- Traducir oraciones del lenguaje natural a notación lógica simbólica.

### Módulos

7 módulos (ver sección 2).

### Evaluaciones

- Diagnóstica (al inicio).
- Formativa (al final de cada módulo).
- Práctica (ejercicios de tablas de verdad y demostraciones en cada lección).
- Integradora (proyecto final de demostración de validez de un argumento).
- Final (examen de dominio de lógica formal).

### Proyecto final

**"Demostración de validez de un argumento"**: análisis formal de un argumento con tablas de verdad y reglas de inferencia.

### Bibliografía

- Copi (2010) "Introduction to Logic". Pearson.
- Hurley (2014) "A Concise Introduction to Logic". Cengage.
- Khan Academy – Algebra foundations / Logic (https://www.khanacademy.org)

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M01 | HUM-007-M01 | Lógica proposicional | Proposiciones, valores de verdad, negación, conjunción, disyunción | L001-L004 |
| M02 | HUM-007-M02 | Conectivos lógicos | Condicional, bicondicional, conectivos complejos, prioridad de operadores | L005-L007 |
| M03 | HUM-007-M03 | Tablas de verdad | Construcción, evaluación de proposiciones compuestas, tautologías y contradicciones | L008-L010 |
| M04 | HUM-007-M04 | Validez de argumentos | Argumentos válidos e inválidos, modus ponens, modus tollens, falacias formales | L011-L013 |
| M05 | HUM-007-M05 | Equivalencias lógicas | Leyes de De Morgan, distributiva, asociativa, conmutativa, simplificación | L014-L016 |
| M06 | HUM-007-M06 | Silogismos | Silogismos categóricos, figuras y modos, reglas de validez, diagramas de Venn | L017-L019 |
| M07 | HUM-007-M07 | Lógica de predicados básica | Predicados, cuantificadores (universal y existencial), dominio del discurso | L020-L022 |

Total: 22 lecciones.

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

### Módulo 1 — Lógica proposicional

#### Lección L001 — Proposiciones y valores de verdad

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Proposiciones y valores de verdad |
| **2. Objetivos específicos** | - Definir qué es una proposición.<br>- Diferenciar proposiciones de no-proposiciones (preguntas, órdenes, exclamaciones).<br>- Asignar valores de verdad (V/F) a proposiciones simples. |
| **3. Conocimientos previos** | Ninguno (nivel L0). MAT-DIS-002 recomendado. |
| **4. Introducción y contexto** | La lógica formal estudia la estructura de los razonamientos para determinar cuándo una conclusión se sigue necesariamente de las premisas. Todo empieza por identificar qué puede ser verdadero o falso. |
| **5. Explicación conceptual** | Una proposición es una afirmación declarativa que puede ser verdadera o falsa, pero no ambas a la vez. Las preguntas, órdenes y exclamaciones no son proposiciones porque no tienen valor de verdad. |
| **6. Desarrollo detallado** | - Proposición: oración declarativa con valor de verdad definido (V o F).<br>- No-proposiciones: preguntas (¿Qué hora es?), órdenes (Cierra la puerta), exclamaciones (¡Qué frío!), oraciones con variables sin valor asignado (x + 2 = 5 sin saber x).<br>- Valores de verdad: V (verdadero) o F (falso), principio de no contradicción (no puede ser ambas), principio del tercero excluido (no hay tercer valor).<br>- Variables proposicionales: p, q, r representan proposiciones.<br>- Valor de verdad de una proposición compuesta depende de sus componentes y los conectivos usados. |
| **7. Ejemplos** | Ejemplo 1 (proposición): "Madrid es la capital de España" (V).<br>Ejemplo 2 (no-proposición): "¿Cuánto es 2+2?" (no tiene valor de verdad).<br>Ejemplo 3 (no-proposición): "¡Qué hermoso día!" (exclamación, no afirmación). |
| **8. Errores frecuentes** | - Pensar que toda oración es una proposición.<br>- Confundir "no sabemos si es verdadero" con "no tiene valor de verdad" (toda proposición tiene uno, aunque lo desconozcamos). |
| **9. Aplicaciones reales** | Programación (condicionales if/then), bases de datos (consultas SQL), circuitos electrónicos, razonamiento legal, argumentación académica. |
| **10. Resumen** | Una proposición es una afirmación declarativa que es verdadera o falsa. Las preguntas, órdenes y exclamaciones no son proposiciones. |
| **11. Ejercicios** | a) ¿Es "Hoy llueve" una proposición?<br>b) ¿Es "¿Eres estudiante?" una proposición? Justifica. |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Cuál de estos NO es una proposición? a) La Tierra gira alrededor del Sol, b) ¿Cuánto es 2+2?, c) El agua hierve a 100°C, d) Madrid está en España. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 1.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 1.<br>- Stanford Encyclopedia of Philosophy. "Propositional Logic". |

*(Lecciones L002 a L004: valor de verdad de proposiciones negadas, compuestas simples, ambigüedad del lenguaje natural...)*

---

### Módulo 2 — Conectivos lógicos

#### Lección L005 — Negación, conjunción y disyunción

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Negación, conjunción y disyunción |
| **2. Objetivos específicos** | - Definir los conectivos negación (¬), conjunción (∧) y disyunción (∨).<br>- Construir proposiciones compuestas usando estos conectivos.<br>- Determinar el valor de verdad de proposiciones compuestas simples. |
| **3. Conocimientos previos** | L001: proposiciones y valores de verdad. |
| **4. Introducción y contexto** | Los conectivos lógicos nos permiten combinar proposiciones simples en proposiciones más complejas, preservando de forma precisa el significado lógico. |
| **5. Explicación conceptual** | La negación invierte el valor de verdad. La conjunción es verdadera solo si ambas proposiciones son verdaderas. La disyunción inclusiva es verdadera si al menos una de las dos es verdadera. |
| **6. Desarrollo detallado** | - Negación (¬p o ~p): "no p", invierte el valor de verdad. Si p es V, ¬p es F; si p es F, ¬p es V.<br>- Conjunción (p ∧ q): "p y q", verdadera solo si p V y q V.<br>- Disyunción inclusiva (p ∨ q): "p o q (o ambas)", falsa solo si ambas son F.<br>- Disyunción exclusiva (p ⊕ q): "p o q pero no ambas", verdadera si exactamente una es V.<br>- Prioridad de operadores: ¬ tiene prioridad sobre ∧ y ∨; paréntesis para aclarar.<br>- Traducción de lenguaje natural: "y" = ∧, "o" (inclusivo) = ∨, "no" = ¬. |
| **7. Ejemplos** | Ejemplo 1: p = "Hace sol", q = "Hace calor". p ∧ q = "Hace sol y hace calor".<br>Ejemplo 2: ¬p = "No hace sol".<br>Ejemplo 3: p ∨ q = "Hace sol o hace calor (o ambos)". |
| **8. Errores frecuentes** | - Confundir disyunción inclusiva con exclusiva (en lenguaje natural "o" puede ser exclusivo, en lógica formal es inclusivo salvo que se especifique).<br>- Olvidar que ¬ se aplica solo a lo que sigue inmediatamente salvo paréntesis. |
| **9. Aplicaciones reales** | Consultas en bases de datos (WHERE edad > 18 AND ciudad = 'Madrid'), condiciones de programación (if (a && b)), filtros de búsqueda. |
| **10. Resumen** | La negación invierte el valor de verdad; la conjunción requiere que ambos componentes sean verdaderos; la disyunción inclusiva es verdadera si al menos un componente lo es. |
| **11. Ejercicios** | a) Si p es V y q es F, ¿cuál es el valor de p ∧ q?<br>b) Escribe en notación lógica: "No hace sol y no hace calor". |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Cuándo es verdadera una conjunción p ∧ q? a) Cuando al menos una es verdadera, b) Solo cuando ambas son verdaderas, c) Nunca, d) Siempre. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 3.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 3.<br>- Stanford Encyclopedia of Philosophy. "Propositional Logic". |

*(Lecciones L006 a L007: condicional, bicondicional, conectivos complejos, prioridad de operadores...)*

---

### Módulo 3 — Tablas de verdad

#### Lección L008 — Construcción de tablas de verdad

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Construcción de tablas de verdad |
| **2. Objetivos específicos** | - Construir tablas de verdad para proposiciones compuestas.<br>- Identificar el número de filas necesarias (2^n para n proposiciones).<br>- Evaluar el valor de verdad de una proposición compuesta bajo cada combinación. |
| **3. Conocimientos previos** | L005: conectivos lógicos. L001: proposiciones. |
| **4. Introducción y contexto** | Una tabla de verdad muestra exhaustivamente todos los posibles valores de verdad de una proposición compuesta, permitiendo evaluar su comportamiento lógico en cada caso. |
| **5. Explicación conceptual** | Para n proposiciones simples, hay 2^n combinaciones posibles de valores de verdad. La tabla de verdad enumera todas esas combinaciones y calcula el valor de verdad de la proposición compuesta para cada una, aplicando los conectivos paso a paso. |
| **6. Desarrollo detallado** | - Número de filas: 2^n donde n es el número de proposiciones simples distintas.<br>- Orden de las filas: alternar V/F de forma sistemática (primera columna divide en dos mitades iguales, segunda en cuartos, etc.).<br>- Evaluación paso a paso: calcular primero las subexpresiones entre paréntesis, luego aplicar conectivos según prioridad.<br>- Columnas intermedias: útiles para proposiciones complejas con múltiples conectivos.<br>- Tautología: proposición compuesta verdadera en todas las filas.<br>- Contradicción: proposición compuesta falsa en todas las filas.<br>- Contingencia: proposición verdadera en algunas filas y falsa en otras. |
| **7. Ejemplos** | Ejemplo 1: Para p ∨ ¬p, hay 2 filas (p=V, p=F). En ambas, el resultado es V → tautología.<br>Ejemplo 2: Para p ∧ ¬p, hay 2 filas. En ambas, el resultado es F → contradicción. |
| **8. Errores frecuentes** | - Olvidar algunas combinaciones de valores de verdad.<br>- Aplicar los conectivos en el orden incorrecto (no respetar paréntesis ni prioridad). |
| **9. Aplicaciones reales** | Verificación de circuitos digitales, validación de condiciones de programación, pruebas de equivalencia lógica en diseño de software. |
| **10. Resumen** | Una tabla de verdad enumera todas las combinaciones posibles de valores de verdad para las proposiciones simples y calcula el resultado de la proposición compuesta, identificando tautologías, contradicciones y contingencias. |
| **11. Ejercicios** | a) ¿Cuántas filas tiene una tabla de verdad para 3 proposiciones?<br>b) Construye la tabla de verdad para ¬(p ∧ q). |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Cuántas filas tiene una tabla de verdad con 2 proposiciones simples? a) 2, b) 4, c) 6, d) 8. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 4.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 4.<br>- Stanford Encyclopedia of Philosophy. "Truth Tables". |

*(Lecciones L009 a L010: tablas de verdad para condicionales, equivalencia de proposiciones, argumentos compuestos...)*

---

### Módulo 4 — Validez de argumentos

#### Lección L011 — Argumentos válidos e inválidos

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Argumentos válidos e inválidos |
| **2. Objetivos específicos** | - Definir validez de un argumento deductivo.<br>- Distinguir validez de verdad de las premisas.<br>- Usar tablas de verdad para probar validez de argumentos. |
| **3. Conocimientos previos** | L008: tablas de verdad. L005: conectivos lógicos. |
| **4. Introducción y contexto** | Un argumento es válido si la conclusión se sigue necesariamente de las premisas. La validez es una propiedad de la estructura del argumento, no de si las premisas son realmente verdaderas. |
| **5. Explicación conceptual** | Un argumento deductivo es válido cuando es imposible que todas las premisas sean verdaderas y la conclusión falsa al mismo tiempo. Es inválido cuando existe al menos una situación posible en que las premisas son verdaderas y la conclusión falsa. Las tablas de verdad permiten probar esto de forma mecánica. |
| **6. Desarrollo detallado** | - Validez: si premisas V → conclusión V en todos los casos. No requiere que las premisas sean realmente verdaderas.<br>- Invalidez: existe al menos una fila donde premisas son V y conclusión es F.<br>- Prueba con tablas de verdad: buscar una fila donde todas las premisas sean V y la conclusión sea F. Si no existe, el argumento es válido.<br>- Formas válidas clásicas: modus ponens, modus tollens, silogismo hipotético, silogismo disyuntivo.<br>- Formas inválidas clásicas: afirmar el consecuente, negar el antecedente.<br>- Contraejemplo: ejemplo concreto que muestra invalidez (premisas verdaderas, conclusión falsa en una situación real o posible). |
| **7. Ejemplos** | Ejemplo 1 (modus ponens, válido): "Si llueve, la calle está mojada. Llueve. Por lo tanto, la calle está mojada."<br>Ejemplo 2 (afirmar el consecuente, inválido): "Si llueve, la calle está mojada. La calle está mojada. Por lo tanto, llueve." (podría estar mojada por otra razón). |
| **8. Errores frecuentes** | - Confundir validez con solidez (un argumento válido puede tener premisas falsas).<br>- Pensar que una conclusión verdadera hace al argumento válido (la validez depende de la estructura, no del resultado). |
| **9. Aplicaciones reales** | Análisis de argumentos legales, depuración de condiciones lógicas en software, evaluación de anuncios publicitarios, razonamiento matemático. |
| **10. Resumen** | Un argumento es válido si es imposible que las premisas sean verdaderas y la conclusión falsa. Las tablas de verdad permiten probar validez buscando contraejemplos sistemáticamente. |
| **11. Ejercicios** | a) ¿Puede un argumento válido tener una conclusión falsa? Sí, si al menos una premisa es falsa.<br>b) ¿Es válido el argumento: "Si p entonces q. q. Por lo tanto, p"? |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Qué significa que un argumento deductivo sea válido? a) Sus premisas son verdaderas, b) Su conclusión es verdadera, c) Si las premisas son verdaderas, la conclusión no puede ser falsa, d) Tiene muchas premisas. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 6.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 6.<br>- Stanford Encyclopedia of Philosophy. "Validity and Soundness". |

*(Lecciones L012 a L013: modus ponens, modus tollens, falacias formales, reglas de inferencia...)*

---

### Módulo 5 — Equivalencias lógicas

#### Lección L014 — Leyes de De Morgan y distributiva

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Leyes de De Morgan y distributiva |
| **2. Objetivos específicos** | - Aplicar las leyes de De Morgan para negar proposiciones compuestas.<br>- Usar la ley distributiva para expandir o factorizar expresiones lógicas.<br>- Reconocer equivalencias lógicas entre diferentes formas de escribir una proposición. |
| **3. Conocimientos previos** | L005: conectivos lógicos. L008: tablas de verdad. |
| **4. Introducción y contexto** | Muchas proposiciones lógicas pueden escribirse de diferentes formas que son equivalentes (tienen la misma tabla de verdad). Conocer estas equivalencias permite simplificar argumentos y pruebas. |
| **5. Explicación conceptual** | Dos proposiciones son lógicamente equivalentes si tienen la misma tabla de verdad (mismo valor de verdad en cada combinación). Las leyes de De Morgan transforman negaciones de conjunciones y disyunciones, y la ley distributiva permite distribuir un conectivo sobre otro. |
| **6. Desarrollo detallado** | - Equivalencia lógica: p ≡ q si p y q tienen los mismos valores de verdad en todas las filas de la tabla de verdad.<br>- Leyes de De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q.<br>- Ley distributiva: p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r); p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r).<br>- Leyes conmutativas: p ∧ q ≡ q ∧ p; p ∨ q ≡ q ∨ p.<br>- Leyes asociativas: (p ∧ q) ∧ r ≡ p ∧ (q ∧ r); (p ∨ q) ∨ r ≡ p ∨ (q ∨ r).<br>- Leyes de identidad: p ∧ V ≡ p; p ∨ F ≡ p.<br>- Leyes de complemento: p ∧ ¬p ≡ F; p ∨ ¬p ≡ V.<br>- Doble negación: ¬(¬p) ≡ p.<br>- Ley de absorción: p ∧ (p ∨ q) ≡ p; p ∨ (p ∧ q) ≡ p. |
| **7. Ejemplos** | Ejemplo 1: ¬(p ∧ q) es equivalente a ¬p ∨ ¬q ("no (llueve y hace frío)" = "no llueve o no hace frío").<br>Ejemplo 2: p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r). |
| **8. Errores frecuentes** | - Aplicar mal las leyes de De Morgan (olvidar cambiar ∧ por ∨ al negar).<br>- Pensar que la distributiva funciona igual que en aritmética para todos los conectivos (sí funciona, pero hay que tener cuidado con las formas). |
| **9. Aplicaciones reales** | Simplificación de circuitos lógicos, optimización de consultas de bases de datos, verificación de condiciones de software, diseño de compiladores. |
| **10. Resumen** | Dos proposiciones son lógicamente equivalentes si tienen la misma tabla de verdad. Las leyes de De Morgan y distributiva permiten transformar y simplificar expresiones lógicas preservando su significado. |
| **11. Ejercicios** | a) Usa las leyes de De Morgan para reescribir ¬(p ∨ q).<br>b) Muestra que p ∧ (q ∨ r) es equivalente a (p ∧ q) ∨ (p ∧ r). |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Qué establece la primera ley de De Morgan? a) ¬(p ∧ q) ≡ ¬p ∨ ¬q, b) ¬(p ∨ q) ≡ ¬p ∧ ¬q, c) p ∧ q ≡ q ∧ p, d) p ∨ ¬p ≡ V. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 5.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 5.<br>- Stanford Encyclopedia of Philosophy. "Logical Constants". |

*(Lecciones L015 a L016: simplificación de expresiones, normas de reemplazo, pruebas de equivalencia...)*

---

### Módulo 6 — Silogismos

#### Lección L017 — Silogismos categóricos

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Silogismos categóricos |
| **2. Objetivos específicos** | - Definir silogismo categórico y sus componentes.<br>- Identificar los cuatro tipos de proposiciones categóricas (A, E, I, O).<br>- Aplicar las reglas de validez de silogismos. |
| **3. Conocimientos previos** | L001: proposiciones. L011: validez de argumentos. |
| **4. Introducción y contexto** | Los silogismos categóricos, desarrollados por Aristóteles, son argumentos con dos premisas y una conclusión, donde todas las proposiciones relacionan categorías o clases de cosas. |
| **5. Explicación conceptual** | Un silogismo categórico tiene exactamente tres términos (mayor, menor, medio) que aparecen dos veces cada uno en dos premisas y una conclusión. Las proposiciones categóricas se clasifican en cuatro tipos según cantidad (universal/particular) y calidad (afirmativa/negativa). |
| **6. Desarrollo detallado** | - Términos: mayor (predicado de la conclusión), menor (sujeto de la conclusión), medio (aparece en ambas premisas, no en la conclusión).<br>- Proposiciones categóricas: A (universal afirmativa: "Todo S es P"), E (universal negativa: "Ningún S es P"), I (particular afirmativa: "Algún S es P"), O (particular negativa: "Algún S no es P").<br>- Estructura: premisa mayor (contiene término mayor), premisa menor (contiene término menor), conclusión.<br>- Reglas de validez: (1) el término medio debe distribuirse al menos una vez, (2) cualquier término distribuido en la conclusión debe distribuirse en la premisa, (3) no se pueden tener dos premisas negativas, (4) si una premisa es negativa, la conclusión debe ser negativa, (5) de dos premisas afirmativas no se puede obtener una conclusión negativa.<br>- Falacias del silogismo: término medio no distribuido, proceso ilícito del mayor/menor, dos premisas negativas, conclusión afirmativa con premisa negativa, existencia ilícita.<br>- Diagramas de Venn: representación visual de clases y sus relaciones para probar validez. |
| **7. Ejemplos** | Ejemplo 1 (válido): "Todos los hombres son mortales. Sócrates es hombre. Por lo tanto, Sócrates es mortal."<br>Ejemplo 2 (inválido - término medio no distribuido): "Todos los gatos son mamíferos. Todos los perros son mamíferos. Por lo tanto, todos los gatos son perros." |
| **8. Errores frecuentes** | - Pensar que un silogismo con conclusión verdadera es necesariamente válido.<br>- No distribuir el término medio (falacia común). |
| **9. Aplicaciones reales** | Argumentación legal, debates filosóficos, razonamiento matemático, análisis de políticas públicas, resolución de problemas de clasificación. |
| **10. Resumen** | Un silogismo categórico tiene dos premisas y una conclusión con tres términos. Su validez se prueba con reglas formales y diagramas de Venn. Las proposiciones categóricas son A, E, I, O. |
| **11. Ejercicios** | a) Identifica el término medio en: "Todos los humanos son mortales. Sócrates es humano. Por lo tanto, Sócrates es mortal."<br>b) ¿Qué tipo de proposición es "Algunos estudiantes son inteligentes"? |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Qué tipo de proposición categórica es "Ningún ser humano es inmortal"? a) A, b) E, c) I, d) O. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 7.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 7.<br>- Aristóteles. "Organon - Analíticos primeros". |

*(Lecciones L018 a L019: figuras y modos del silogismo, diagramas de Venn, falacias del silogismo...)*

---

### Módulo 7 — Lógica de predicados básica

#### Lección L020 — Predicados y cuantificadores

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | Predicados y cuantificadores |
| **2. Objetivos específicos** | - Definir predicado y dominio del discurso.<br>- Explicar los cuantificadores universal (∀) y existencial (∃).<br>- Traducir oraciones del lenguaje natural a lógica de predicados. |
| **3. Conocimientos previos** | L001: proposiciones. L005: conectivos lógicos. L017: silogismos. |
| **4. Introducción y contexto** | La lógica proposicional trata proposiciones completas como unidades indivisibles. La lógica de predicados va más allá al analizar la estructura interna de las proposiciones usando sujetos, predicados y cuantificadores. |
| **5. Explicación conceptual** | Un predicado es una propiedad o relación que se atribuye a uno o más objetos. Los cuantificadores universal (∀, "para todo") y existencial (∃, "existe al menos uno") permiten hacer afirmaciones sobre conjuntos de objetos. |
| **6. Desarrollo detallado** | - Predicado: expresión que atribuye una propiedad a un sujeto (ej: "Es humano", "Es mayor que"). Notación: H(x) = "x es humano", M(x,y) = "x es mayor que y".<br>- Dominio del discurso: conjunto de objetos sobre los que se cuantifican (ej: todas las personas, todos los números).<br>- Cuantificador universal (∀x): "para todo x", afirma que el predicado vale para todos los elementos del dominio.<br>- Cuantificador existencial (∃x): "existe un x tal que", afirma que hay al menos un elemento del dominio para el que el predicado vale.<br>- Traducción: "Todos los humanos son mortales" = ∀x(H(x) → M(x)). "Algunos estudiantes son perezosos" = ∃x(E(x) ∧ P(x)).<br>- Negación de cuantificadores: ¬∀x P(x) ≡ ∃x ¬P(x); ¬∃x P(x) ≡ ∀x ¬P(x) (cuantificadores duales).<br>- Orden de cuantificadores importa: ∀x∃y ≠ ∃y∀x en general. |
| **7. Ejemplos** | Ejemplo 1: ∀x(Humano(x) → Mortal(x)) = "Todos los humanos son mortales".<br>Ejemplo 2: ∃x(Estudiante(x) ∧ Perezoso(x)) = "Hay al menos un estudiante perezoso".<br>Ejemplo 3: ¬∀x Humano(x) ≡ ∃x ¬Humano(x) = "No todos son humanos" = "Existe alguien que no es humano". |
| **8. Errores frecuentes** | - Confundir ∀ y ∃ en la traducción (usar ∀ cuando debería ser ∃ o viceversa).<br>- Cambiar el orden de cuantificadores sin entender que el significado cambia. |
| **9. Aplicaciones reales** | Especificación formal de software, verificación de programas, bases de datos (consultas con cuantificación), inteligencia artificial (representación del conocimiento), matemáticas discretas. |
| **10. Resumen** | La lógica de predicados usa predicados (propiedades de objetos) y cuantificadores universales (∀) y existenciales (∃) para expresar afirmaciones sobre conjuntos de objetos, superando los límites de la lógica proposicional. |
| **11. Ejercicios** | a) Traduce a lógica de predicados: "Todo número par es divisible por 2".<br>b) Niega la proposición ∀x P(x) usando cuantificadores. |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Qué cuantificador se usa para decir "existe al menos un x tal que..."? a) ∀, b) ∃, c) ∧, d) ∨. |
| **13. Fuentes** | - Copi (2010) "Introduction to Logic". Cap. 9.<br>- Hurley (2014) "A Concise Introduction to Logic". Cap. 9.<br>- Stanford Encyclopedia of Philosophy. "Classical Logic". |

*(Lecciones L021 a L022: demostraciones formales en lógica de predicados, instanciación y generalización, identidad...)*

---

## Checklist de publicación (13 ítems)

| Ítem | Descripción | Estado |
|------|-------------|--------|
| 1 | ID de curso único y permanente (HUM-007) | ✅ Cumplido |
| 2 | Nombre oficial y slug descriptivo | ✅ Cumplido |
| 3 | Facultad y departamento asignados | ✅ Cumplido |
| 4 | Nivel académico (L0-L1) definido | ✅ Cumplido |
| 5 | Descripción del curso (2-3 oraciones) | ✅ Cumplido |
| 6 | Prerrequisitos especificados (obligatorio/recomendado) | ✅ Cumplido |
| 7 | Objetivos de aprendizaje (3-5, medibles) | ✅ Cumplido |
| 8 | Competencias (3-5, aplicables) | ✅ Cumplido |
| 9 | Duración estimada | ✅ Cumplido |
| 10 | Módulos con títulos y lecciones | ✅ Cumplido |
| 11 | Proyecto final definido | ✅ Cumplido |
| 12 | Bibliografía verificable (2-3 fuentes) | ✅ Cumplido |
| 13 | Lecciones con 13 bloques completos | ⏳ Pendiente de desarrollo completo |

---

## Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 6 de diciembre de 2026 | Versión inicial de la ficha académica | Equipo Open Knowledge |

---

## Estados de progreso del estudiante

| Estado | Significado |
|--------|-------------|
| `not_started` | El estudiante no ha iniciado el curso. |
| `in_progress` | El estudiante está cursando al menos una lección. |
| `completed` | El estudiante ha completado todas las lecciones y evaluaciones. |
| `certified` | El estudiante aprobó la evaluación final y recibió certificación. |

---
