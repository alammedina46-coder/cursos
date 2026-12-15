# ESPECIFICACIONES_CURSOS_RESTANTES.md
**Fichas académicas de todos los cursos restantes de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Formato de cada ficha

| Campo | Contenido |
|-------|-----------|
| ID | Identificador permanente |
| Nombre | Título oficial |
| Facultad / Departamento | Área académica |
| Nivel | Profundidad académica (L0-L4) |
| Descripción | De qué trata (2-3 oraciones) |
| Prerrequisitos | Cursos requeridos (obligatorios / recomendados) |
| Objetivos | Qué aprenderá (3-5 puntos medibles) |
| Competencias | Qué podrá hacer (3-5 puntos) |
| Duración | Tiempo estimado |
| Módulos | Títulos de los módulos principales |
| Proyecto final | Aplicación integradora |
| Bibliografía | Fuentes verificables (2-3) |

> Los cursos existentes del ZIP (SWE-BAC-001, SWE-FRO-001, DAT-DS-001, SEC-GEN-001, SEC-APP-001) ya tienen su ficha en `CATALOGO_CURSOS.md` y quedan pendientes de revalidación del ZIP. Este documento cubre los **324 cursos nuevos**.

---

## 2. Facultad MAT — Matemáticas (24 cursos)

### MAT-ARI-001 Aritmética desde cero
Ya desarrollado completamente en `COURSE_MAT_ARI_001.md`.

### MAT-ALG-001 Álgebra elemental
- **Nivel:** L0-L1
- **Descripción:** Números enteros, operaciones con enteros, valor absoluto, orden de operaciones, expresiones algebraicas básicas, ecuaciones lineales de una variable.
- **Prerrequisitos:** MAT-ARI-001 (obligatorio)
- **Objetivos:** Operar con enteros, simplificar expresiones algebraicas, resolver ecuaciones lineales, aplicar el orden de operaciones.
- **Competencias:** Resolver problemas verbales con ecuaciones lineales, simplificar expresiones con paréntesis, graficar soluciones en recta numérica.
- **Duración:** 4-6 semanas
- **Módulos:** Enteros y valor absoluto | Expresiones algebraicas | Ecuaciones lineales | Problemas con ecuaciones | Repaso y evaluación
- **Proyecto final:** "Mi plan de ahorro" — modelo algebraico de ingresos y gastos mensuales.
- **Bibliografía:** Lial et al. (2019) Cap. 2-3; Khan Academy "Algebra foundations".

### MAT-ALG-002 Ecuaciones y desigualdades
- **Nivel:** L0-L1
- **Descripción:** Ecuaciones lineales de una y dos variables, desigualdades lineales, sistemas de ecuaciones lineales, aplicación a problemas.
- **Prerrequisitos:** MAT-ALG-001 (obligatorio)
- **Objetivos:** Resolver ecuaciones lineales, resolver desigualdades, resolver sistemas por sustitución y eliminación, graficar rectas.
- **Competencias:** Modelar problemas reales con sistemas de ecuaciones, interpretar soluciones gráficamente.
- **Duración:** 4-6 semanas
- **Módulos:** Ecuaciones lineales una variable | Desigualdades lineales | Ecuaciones con dos variables | Sistemas de ecuaciones | Aplicaciones a problemas
- **Proyecto final:** "Comparación de planes telefónicos" — modelo con dos variables y sistema de ecuaciones.
- **Bibliografía:** Lial et al. (2019) Cap. 4; Cantoral & Farfán (2010) Cap. 3.

### MAT-GEO-001 Geometría plana y espacial
- **Nivel:** L0-L1
- **Descripción:** Puntos, rectas, ángulos, triángulos, cuadriláteros, círculos, perímetro, área, volumen de sólidos simples.
- **Prerrequisitos:** MAT-ALG-001 (recomendado)
- **Objetivos:** Identificar figuras geométricas, calcular perímetros y áreas, calcular volúmenes, aplicar el teorema de Pitágoras.
- **Competencias:** Resolver problemas de medición, demostrar propiedades geométricas básicas.
- **Duración:** 4-6 semanas
- **Módulos:** Elementos fundamentales | Ángulos y líneas | Triángulos | Cuadriláteros y círculos | Áreas y volúmenes
- **Proyecto final:** "Plano de una habitación" — cálculo de áreas y volúmenes reales.
- **Bibliografía:** Lial et al. (2019) Cap. 8; Euclides "Los Elementos" (libros I-IV).

### MAT-GEO-002 Trigonometría
- **Nivel:** L0-L1
- **Descripción:** Razones trigonométricas en triángulos rectángulos, círculo unitario, identidades básicas, resolución de triángulos.
- **Prerrequisitos:** MAT-ALG-001 (obligatorio), MAT-GEO-001 (recomendado)
- **Objetivos:** Calcular seno, coseno y tangente, resolver triángulos rectángulos, aplicar identidades pitagóricas.
- **Competencias:** Resolver problemas de altura y distancia, modelar fenómenos periódicos simples.
- **Duración:** 4-6 semanas
- **Módulos:** Razones trigonométricas | Círculo unitario | Identidades | Resolución de triángulos | Aplicaciones
- **Proyecto final:** "Medición indirecta de alturas" — uso de tangente para medir edificios o árboles.
- **Bibliografía:** Lial et al. (2019) Cap. 9; Keller (2018) "Trigonometría".

### MAT-CAL-001 Cálculo diferencial
- **Nivel:** L1-L2
- **Descripción:** Límites, continuidad, derivada, reglas de derivación, aplicaciones de la derivada (máximos, mínimos, tasas de cambio).
- **Prerrequisitos:** MAT-ALG-002 (obligatorio), MAT-GEO-002 (recomendado)
- **Objetivos:** Calcular límites, determinar continuidad, derivar funciones, aplicar derivada a optimización.
- **Competencias:** Resolver problemas de optimización, interpretar la derivada como tasa de cambio instantáneo.
- **Duración:** 8-10 semanas
- **Módulos:** Límites | Continuidad | Derivada | Reglas de derivación | Aplicaciones de la derivada
- **Proyecto final:** "Optimización de una lata cilíndrica" — minimizar material con volumen fijo.
- **Bibliografía:** Stewart (2015) "Cálculo de una variable"; Spivak (2008) "Cálculo".

### MAT-CAL-002 Cálculo integral
- **Nivel:** L1-L2
- **Descripción:** Integrales indefinidas y definidas, Teorema Fundamental del Cálculo, técnicas de integración, aplicaciones (áreas, volúmenes).
- **Prerrequisitos:** MAT-CAL-001 (obligatorio)
- **Objetivos:** Calcular integrales, aplicar el Teorema Fundamental, calcular áreas entre curvas, volúmenes de revolución.
- **Competencias:** Resolver problemas de acumulación, calcular áreas y volúmenes geométricos.
- **Duración:** 8-10 semanas
- **Módulos:** Integral indefinida | Integral definida | Teorema Fundamental | Técnicas de integración | Aplicaciones
- **Proyecto final:** "Volumen de un jarrón" — cálculo por revolución de una curva.
- **Bibliografía:** Stewart (2015) Cap. 5-7; Thomas (2018) "Cálculo".

### MAT-LIN-003 Álgebra lineal
- **Nivel:** L1-L3
- **Descripción:** Vectores, matrices, sistemas lineales, determinantes, espacios vectoriales, transformaciones lineales, autovalores.
- **Prerrequisitos:** MAT-ALG-002 (obligatorio), MAT-CAL-001 (recomendado)
- **Objetivos:** Operar con matrices, calcular determinantes, resolver sistemas lineales, calcular autovalores.
- **Competencias:** Representar datos como vectores, aplicar descomposición matricial a problemas de datos.
- **Duración:** 10-12 semanas
- **Módulos:** Vectores y operaciones | Matrices | Sistemas lineales | Determinantes | Espacios vectoriales | Transformaciones lineales | Autovalores | Aplicaciones en ML
- **Proyecto final:** "Reducción de dimensionalidad con PCA" — aplicación a dataset real.
- **Bibliografía:** Strang (2016) "Introduction to Linear Algebra"; Lay (2015) "Linear Algebra and Its Applications".

### MAT-CAL-003 Cálculo multivariable
- **Nivel:** L2-L3
- **Descripción:** Funciones de varias variables, derivadas parciales, gradiente, integrales múltiples, integrales de línea y superficie.
- **Prerrequisitos:** MAT-CAL-002 (obligatorio), MAT-LIN-003 (recomendado)
- **Objetivos:** Calcular derivadas parciales, calcular gradiente, integrar sobre regiones, aplicar integrales múltiples.
- **Competencias:** Optimizar funciones de varias variables, calcular flujo a través de superficies.
- **Duración:** 8-10 semanas
- **Módulos:** Funciones de varias variables | Derivadas parciales | Gradiente | Integrales dobles y triples | Integrales de línea | Teoremas de Green, Stokes, divergencia
- **Proyecto final:** "Campo de temperaturas en una placa" — análisis de gradientes y flujo de calor.
- **Bibliografía:** Stewart (2015) "Cálculo con varias variables"; Marsden (2012) "Vector Calculus".

### MAT-PRO-001 Probabilidad
- **Nivel:** L1-L2
- **Descripción:** Espacios muestrales, eventos, probabilidad condicional, independencia, variables aleatorias, distribuciones discretas y continuas.
- **Prerrequisitos:** MAT-ALG-002 (obligatorio), MAT-CAL-001 (recomendado)
- **Objetivos:** Calcular probabilidades, trabajar con variables aleatorias, usar distribuciones binomial, normal, exponencial.
- **Competencias:** Modelar incertidumbre, calcular valores esperados y varianzas.
- **Duración:** 6-8 semanas
- **Módulos:** Espacios muestrales | Probabilidad condicional | Variables aleatorias | Distribuciones discretas | Distribuciones continuas | Valor esperado y varianza
- **Proyecto final:** "Análisis de riesgos en un juego de azar" — cálculo de valor esperado y varianza.
- **Bibliografía:** Ross (2014) "A First Course in Probability"; DeGroot (2012) "Probability and Statistics".

### MAT-STA-001 Estadística descriptiva
- **Nivel:** L1-L2
- **Descripción:** Medidas de tendencia central, dispersión, formas de distribución, gráficos estadísticos, análisis exploratorio de datos.
- **Prerrequisitos:** MAT-ALG-002 (obligatorio), MAT-PRO-001 (recomendado)
- **Objetivos:** Calcular media, mediana, moda, desviación estándar, interpretar gráficos, resumir datos.
- **Competencias:** Resumir datasets, identificar outliers, comunicar hallazgos estadísticos.
- **Duración:** 4-6 semanas
- **Módulos:** Tipos de datos | Medidas de tendencia central | Medidas de dispersión | Gráficos estadísticos | Análisis exploratorio
- **Proyecto final:** "Análisis de un dataset público" — resumen estadístico completo con visualizaciones.
- **Bibliografía:** DeGroot (2012) Cap. 1-2; Freedman (2007) "Statistics".

### MAT-STA-002 Estadística inferencial
- **Nivel:** L2-L3
- **Descripción:** Muestreo, estimación puntual e intervalal, pruebas de hipótesis, intervalos de confianza, ANOVA simple, correlación y regresión lineal simple.
- **Prerrequisitos:** MAT-STA-001 (obligatorio), MAT-PRO-001 (obligatorio)
- **Objetivos:** Construir intervalos de confianza, realizar pruebas de hipótesis, calcular correlación, ajustar regresión lineal simple.
- **Competencias:** Extraer conclusiones de muestras, validar afirmaciones con datos, modelar relaciones lineales.
- **Duración:** 6-8 semanas
- **Módulos:** Muestreo | Estimación | Pruebas de hipótesis | Intervalos de confianza | Correlación | Regresión lineal simple
- **Proyecto final:** "Encuesta de opinión pública" — diseño, recolección, análisis e inferencia.
- **Bibliografía:** DeGroot (2012) Cap. 3-6; Moore (2018) "The Practice of Statistics".

### MAT-DIS-001 Matemática discreta
- **Nivel:** L1-L2
- **Descripción:** Conjuntos, relaciones, funciones, lógica proposicional, conteo, principio de inclusión-exclusión, principio del palomar, inducción matemática.
- **Prerrequisitos:** MAT-ALG-001 (obligatorio)
- **Objetivos:** Operar con conjuntos, usar lógica proposicional, contar elementos, demostrar por inducción.
- **Competencias:** Demostrar propiedades matemáticas, contar configuraciones combinatorias.
- **Duración:** 6-8 semanas
- **Módulos:** Conjuntos | Relaciones y funciones | Lógica proposicional | Conteo combinatorio | Inducción matemática | Grafos básicos
- **Proyecto final:** "Demostración de propiedades de grafos" — demostración formal de teoremas básicos.
- **Bibliografía:** Rosen (2018) "Discrete Mathematics"; Epp (2010) "Discrete Mathematics with Applications".

### MAT-DIS-002 Lógica matemática
- **Nivel:** L0-L1
- **Descripción:** Lógica proposicional, conectivos lógicos, tablas de verdad, equivalencias lógicas, cuantificadores, lógica de predicados, demostraciones formales.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Construir tablas de verdad, demostrar equivalencias, usar cuantificadores, escribir demostraciones simples.
- **Competencias:** Analizar argumentos, detectar falacias, construir demostraciones válidas.
- **Duración:** 4-6 semanas
- **Módulos:** Proposiciones y conectivos | Tablas de verdad | Equivalencias lógicas | Cuantificadores | Demostraciones formales | Falacias comunes
- **Proyecto final:** "Análisis de un argumento filosófico" — formalización y evaluación de validez.
- **Bibliografía:** Copi (2010) "Introduction to Logic"; Velleman (2006) "How to Prove It".

### MAT-OPT-001 Optimización matemática
- **Nivel:** L2-L3
- **Descripción:** Optimización sin restricciones, optimización con restricciones (multiplicadores de Lagrange), programación lineal, método simplex, dualidad.
- **Prerrequisitos:** MAT-CAL-001 (obligatorio), MAT-LIN-003 (obligatorio)
- **Objetivos:** Optimizar funciones de varias variables, usar multiplicadores de Lagrange, resolver problemas de programación lineal.
- **Competencias:** Resolver problemas de asignación de recursos, optimizar funciones objetivo con restricciones.
- **Duración:** 6-8 semanas
- **Módulos:** Optimización sin restricciones | Multiplicadores de Lagrange | Programación lineal | Método simplex | Dualidad | Aplicaciones
- **Proyecto final:** "Asignación óptima de recursos en una fábrica" — modelo de programación lineal.
- **Bibliografía:** Chong (2013) "An Introduction to Optimization"; Chvátal (1983) "Linear Programming".

### MAT-OPT-002 Métodos numéricos
- **Nivel:** L2-L3
- **Descripción:** Aproximación de raíces, interpolación, integración numérica, derivación numérica, resolución de ecuaciones diferenciales numéricas, error y estabilidad.
- **Prerrequisitos:** MAT-CAL-001 (obligatorio), CSC-PRO-003 (obligatorio)
- **Objetivos:** Aproximar raíces de funciones, interpolar datos, integrar y derivar numéricamente, resolver EDO numéricamente.
- **Competencias:** Implementar algoritmos numéricos en Python, estimar errores de aproximación.
- **Duración:** 6-8 semanas
- **Módulos:** Aproximación de raíces | Interpolación | Integración numérica | Derivación numérica | Ecuaciones diferenciales numéricas | Error y estabilidad
- **Proyecto final:** "Simulación de caída libre con resistencia del aire" — resolución numérica de EDO.
- **Bibliografía:** Burden (2015) "Numerical Analysis"; Chapra (2018) "Numerical Methods for Engineers".

### MAT-OPT-003 Matemática financiera
- **Nivel:** L1-L2
- **Descripción:** Interés simple y compuesto, valor presente y futuro, anualidades, amortización de préstamos, bonos, tasas efectivas y nominales.
- **Prerrequisitos:** MAT-ALG-002 (obligatorio)
- **Objetivos:** Calcular intereses, valor presente y futuro, amortizar deudas, valorar bonos.
- **Competencias:** Comparar opciones de financiación, calcular cuotas de préstamo, evaluar inversiones.
- **Duración:** 4-6 semanas
- **Módulos:** Interés simple y compuesto | Valor presente y futuro | Anualidades | Amortización | Bonos y tasas
- **Proyecto final:** "Simulador de hipoteca" — cálculo de cuotas y costo total de un préstamo hipotecario.
- **Bibliografía:** Broverman (2018) "Mathematics of Investment and Credit"; Kellison (2008) "Theory of Interest".

### MAT-DIS-003 Teoría de números
- **Nivel:** L2-L3
- **Descripción:** Divisibilidad, números primos, congruencias, teorema fundamental de la aritmética, criptografía básica (RSA), funciones arithméticas.
- **Prerrequisitos:** MAT-ALG-002 (obligatorio), MAT-DIS-001 (recomendado)
- **Objetivos:** Trabajar con congruencias, identificar primos, aplicar teorema fundamental, entender RSA básico.
- **Competencias:** Implementar algoritmos de criptografía simple, demostrar propiedades de divisibilidad.
- **Duración:** 6-8 semanas
- **Módulos:** Divisibilidad | Números primos | Congruencias | Teorema fundamental | Criptografía básica | Funciones arithméticas
- **Proyecto final:** "Implementación de cifrado RSA simple" — generación de claves y cifrado/descifrado.
- **Bibliografía:** Burton (2011) "Elementary Number Theory"; Rosen (2018) "Elementary Number Theory".

### MAT-DIS-004 Teoría de grafos
- **Nivel:** L2-L3
- **Descripción:** Grafos dirigidos y no dirigidos, caminos, ciclos, conectividad, árboles, recorridos, algoritmos de camino más corto, árboles de expansión mínima.
- **Prerrequisitos:** MAT-ALG-002 (obligatorio), MAT-DIS-001 (recomendado)
- **Objetivos:** Modelar problemas con grafos, aplicar BFS y DFS, encontrar caminos más cortos, construir árboles de expansión mínima.
- **Competencias:** Modelar redes de transporte o comunicación, optimizar rutas en grafos.
- **Duración:** 6-8 semanas
- **Módulos:** Grafos básicos | Recorridos (BFS, DFS) | Caminos más cortos | Árboles de expansión mínima | Conectividad | Aplicaciones en redes
- **Proyecto final:** "Red de transporte urbano" — modelado y optimización de rutas de autobuses.
- **Bibliografía:** West (2001) "Introduction to Graph Theory"; Diestel (2017) "Graph Theory".

### MAT-ANA-001 Análisis matemático avanzado
- **Nivel:** L3-L4
- **Descripción:** Espacios métricos, sucesiones y series, continuidad uniforme, diferenciación en R^n, integración de Riemann, espacios de Banach e Hilbert (intro).
- **Prerrequisitos:** MAT-CAL-003 (obligatorio), MAT-LIN-003 (obligatorio)
- **Objetivos:** Trabajar en espacios métricos, demostrar convergencia, integrar funciones de varias variables, entender espacios de Banach.
- **Competencias:** Demostrar teoremas de análisis, trabajar con funciones en espacios abstractos.
- **Duración:** 10-12 semanas
- **Módulos:** Espacios métricos | Sucesiones y series | Continuidad uniforme | Diferenciación en R^n | Integración de Riemann | Espacios de Banach e Hilbert (intro)
- **Proyecto final:** "Demostración del Teorema de Convergencia Dominada" — trabajo de análisis avanzado.
- **Bibliografía:** Rudin (1976) "Principles of Mathematical Analysis"; Apostol (1974) "Mathematical Analysis".

### MAT-ECU-001 Ecuaciones diferenciales
- **Nivel:** L2-L3
- **Descripción:** Ecuaciones diferenciales ordinarias de primer orden, ecuaciones lineales de orden superior, sistemas de EDO, series de potencias, transformada de Laplace.
- **Prerrequisitos:** MAT-CAL-002 (obligatorio), MAT-LIN-003 (recomendado)
- **Objetivos:** Resolver EDO de primer orden, resolver EDO lineales, usar transformada de Laplace, modelar con EDO.
- **Competencias:** Modelar fenómenos físicos con EDO, resolver sistemas dinámicos simples.
- **Duración:** 6-8 semanas
- **Módulos:** EDO de primer orden | EDO lineales orden superior | Sistemas de EDO | Series de potencias | Transformada de Laplace | Aplicaciones
- **Proyecto final:** "Modelo de población depredador-presa" — sistema de EDO y análisis de equilibrio.
- **Bibliografía:** Boyce (2017) "Elementary Differential Equations"; Zill (2017) "Differential Equations".

### MAT-NUM-001 Teoría de números avanzada
- **Nivel:** L3-L4
- **Descripción:** Teorema de los restos chinos, reciprocidad cuadrática, fracciones continuas, números algebraicos, campos numéricos (intro).
- **Prerrequisitos:** MAT-DIS-003 (obligatorio), MAT-ALG-004 (recomendado)
- **Objetivos:** Aplicar teorema de restos chinos, trabajar con fracciones continuas, entender campos numéricos básicos.
- **Competencias:** Resolver sistemas de congruencias, demostrar teoremas de reciprocidad.
- **Duración:** 8-10 semanas
- **Módulos:** Teorema de restos chinos | Reciprocidad cuadrática | Fracciones continuas | Números algebraicos | Campos numéricos | Aplicaciones en criptografía
- **Proyecto final:** "Criptografía basada en teoría de números" — análisis de seguridad de un sistema criptográfico.
- **Bibliografía:** Ireland (1990) "A Classical Introduction to Modern Number Theory"; Marcus (1977) "Number Fields".

### MAT-FIN-001 Matemática financiera avanzada
- **Nivel:** L2-L3
- **Descripción:** Valor del dinero en el tiempo, tasas de interés compuestas, valoración de bonos, opciones básicas (modelo binomial), duración y convexidad.
- **Prerrequisitos:** MAT-OPT-003 (obligatorio), MAT-PRO-001 (recomendado)
- **Objetivos:** Valorar activos financieros, calcular duración y convexidad, entender opciones básicas.
- **Competencias:** Valorar bonos y acciones, gestionar riesgo de tasas de interés.
- **Duración:** 6-8 semanas
- **Módulos:** Valor del dinero en el tiempo | Valoración de bonos | Opciones básicas | Duración y convexidad | Gestión de riesgo financiero
- **Proyecto final:** "Portafolio de inversión simulado" — valoración y gestión de riesgo.
- **Bibliografía:** Hull (2018) "Options, Futures, and Other Derivatives"; McCutcheon (2000) "An Introduction to the Mathematics of Finance".

---

## 3. Facultad CSC — Ciencias de la Computación (26 cursos)

### CSC-FOU-001 Introducción a la computación
- **Nivel:** L0-L1
- **Descripción:** Historia de la computación, componentes de una computadora (hardware y software), sistemas operativos básicos, representación de información (binario), redes básicas.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Identificar componentes de hardware y software, entender representación binaria, usar sistemas operativos básicos, entender redes básicas.
- **Competencias:** Armar y desarmar una computadora básica, instalar sistemas operativos, configurar redes domésticas.
- **Duración:** 4-6 semanas
- **Módulos:** Historia de la computación | Hardware | Software | Sistemas operativos | Representación binaria | Redes básicas
- **Proyecto final:** "Armado y configuración de una PC" — ensamblaje y puesta en marcha.
- **Bibliografía:** White (2016) "Computer Architecture"; Tanenbaum (2016) "Structured Computer Organization".

### CSC-PRO-001 Fundamentos de programación
- **Nivel:** L1
- **Descripción:** Variables, tipos de datos, operadores, estructuras de control (condicionales, bucles), funciones, recursividad básica, resolución de problemas con pseudocódigo.
- **Prerrequisitos:** CSC-FOU-001 (recomendado), MAT-DIS-002 (recomendado)
- **Objetivos:** Escribir programas con estructuras de control, usar funciones, aplicar recursividad, resolver problemas con pseudocódigo.
- **Competencias:** Implementar algoritmos simples, depurar código, traducir problemas a pseudocódigo.
- **Duración:** 6-8 semanas
- **Módulos:** Variables y tipos | Operadores | Estructuras de control | Funciones | Recursividad | Resolución de problemas
- **Proyecto final:** "Calculadora de operaciones básicas" — programa interactivo con menú.
- **Bibliografía:** Downey (2012) "Think Python"; Zelle (2016) "Python Programming: An Introduction to Computer Science".

### CSC-PRO-002 Programación en C
- **Nivel:** L1-L2
- **Descripción:** Sintaxis de C, tipos de datos, punteros, gestión de memoria, estructuras, archivos, compilación y enlazado, makefiles.
- **Prerrequisitos:** CSC-PRO-001 (obligatorio)
- **Objetivos:** Escribir programas en C, usar punteros, gestionar memoria, trabajar con archivos, compilar y enlazar.
- **Competencias:** Programar de bajo nivel, manejar memoria manualmente, entender compilación.
- **Duración:** 6-8 semanas
- **Módulos:** Sintaxis de C | Punteros | Memoria dinámica | Estructuras | Archivos | Compilación y enlazado
- **Proyecto final:** "Gestor de contactos en C" — programa con almacenamiento en archivo.
- **Bibliografía:** Kernighan (1988) "The C Programming Language"; Deitel (2016) "C: How to Program".

### CSC-PRO-003 Programación con Python
- **Nivel:** L1-L2
- **Descripción:** Sintaxis de Python, tipos de datos, estructuras de control, funciones, módulos, programación orientada a objetos, manejo de excepciones, bibliotecas estándar.
- **Prerrequisitos:** CSC-PRO-001 (obligatorio)
- **Objetivos:** Escribir programas en Python, usar POO, manejar excepciones, usar bibliotecas estándar, trabajar con archivos.
- **Competencias:** Desarrollar aplicaciones en Python, usar pip y entornos virtuales, leer y escribir archivos.
- **Duración:** 6-8 semanas
- **Módulos:** Sintaxis de Python | Estructuras de control | Funciones y módulos | POO en Python | Excepciones | Bibliotecas estándar
- **Proyecto final:** "Agenda de contactos con Python" — aplicación con interfaz de línea de comandos.
- **Bibliografía:** Lutz (2013) "Learning Python"; Ramalho (2015) "Fluent Python".

### CSC-PRO-004 Programación en C++
- **Nivel:** L1-L2
- **Descripción:** Sintaxis de C++, clases y objetos, herencia, polimorfismo, plantillas, STL, gestión de memoria, punteros inteligentes.
- **Prerrequisitos:** CSC-PRO-002 (obligatorio)
- **Objetivos:** Escribir programas en C++, usar POO avanzada, plantillas, STL, gestionar memoria moderna.
- **Competencias:** Desarrollar software de sistemas, usar contenedores STL, aplicar RAII.
- **Duración:** 6-8 semanas
- **Módulos:** Sintaxis de C++ | Clases y objetos | Herencia y polimorfismo | Plantillas | STL | Memoria moderna
- **Proyecto final:** "Sistema de gestión de inventario" — aplicación en C++ con STL.
- **Bibliografía:** Stroustrup (2013) "The C++ Programming Language"; Meyers (2014) "Effective Modern C++".

### CSC-PRO-005 Programación en Java
- **Nivel:** L1-L2
- **Descripción:** Sintaxis de Java, POO, interfaces, colecciones, manejo de excepciones, I/O, hilos, JVM, build tools (Maven/Gradle).
- **Prerrequisitos:** CSC-PRO-001 (obligatorio)
- **Objetivos:** Escribir programas en Java, usar POO, colecciones, hilos, construir proyectos con Maven/Gradle.
- **Competencias:** Desarrollar aplicaciones Java, usar entornos de construcción, trabajar con concurrencia básica.
- **Duración:** 6-8 semanas
- **Módulos:** Sintaxis de Java | POO en Java | Colecciones | Excepciones e I/O | Hilos | Herramientas de construcción
- **Proyecto final:** "Sistema bancario en Java" — aplicación con POO y persistencia simple.
- **Bibliografía:** Horstmann (2018) "Core Java"; Sierra (2005) "Head First Java".

### CSC-PRO-006 Programación en JavaScript
- **Nivel:** L1-L2
- **Descripción:** Sintaxis de JavaScript, tipos de datos, funciones, closure, alcance, DOM, eventos, programación asíncrona (promesas, async/await), módulos ES6.
- **Prerrequisitos:** CSC-PRO-001 (obligatorio)
- **Objetivos:** Escribir JavaScript moderno, manipular el DOM, manejar eventos, programar asíncronamente, usar módulos ES6.
- **Competencias:** Desarrollar interactividad web, consumir APIs, manejar estado del navegador.
- **Duración:** 6-8 semanas
- **Módulos:** Sintaxis de JavaScript | Funciones y closure | DOM y eventos | Programación asíncrona | Módulos ES6 | Herramientas de desarrollo
- **Proyecto final:** "Lista de tareas (To-Do) en vanilla JS" — aplicación con persistencia en localStorage.
- **Bibliografía:** Flanagan (2020) "JavaScript: The Definitive Guide"; Marijn (2018) "Eloquent JavaScript".

### CSC-PRO-007 TypeScript
- **Nivel:** L1-L2
- **Descripción:** Tipado estático, interfaces, tipos genéricos, decoradores, compilación, integración con JavaScript, configuración de tsconfig.
- **Prerrequisitos:** CSC-PRO-006 (obligatorio)
- **Objetivos:** Escribir TypeScript con tipado estático, usar interfaces y genéricos, compilar a JavaScript, configurar proyectos.
- **Competencias:** Desarrollar aplicaciones con tipado estático, migrar código JavaScript a TypeScript.
- **Duración:** 4-6 semanas
- **Módulos:** Tipado estático | Interfaces | Tipos genéricos | Decoradores | Compilación | Configuración de proyectos
- **Proyecto final:** "Conversión de una app JS a TypeScript" — migración y tipado de una aplicación existente.
- **Bibliografía:** Boris (2020) "Effective TypeScript"; Han (2021) "TypeScript in 50 Lessons".

### CSC-PRO-008 Programación orientada a objetos
- **Nivel:** L2
- **Descripción:** Principios SOLID, patrones de diseño creacionales, estructurales, comportamentales, UML, diseño orientado a objetos.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Aplicar principios SOLID, usar patrones de diseño, modelar con UML, diseñar sistemas orientados a objetos.
- **Competencias:** Diseñar sistemas mantenibles, aplicar patrones de diseño, comunicar diseños con UML.
- **Duración:** 6-8 semanas
- **Módulos:** Principios SOLID | Patrones creacionales | Patrones estructurales | Patrones comportamentales | UML | Diseño orientado a objetos
- **Proyecto final:** "Diseño de un sistema de gestión de biblioteca" — modelo UML e implementación con patrones.
- **Bibliografía:** Gamma (1994) "Design Patterns"; Martin (2003) "Agile Software Development, Principles, Patterns, and Practices".

### CSC-PRO-009 Programación funcional
- **Nivel:** L2
- **Descripción:** Inmutabilidad, funciones puras, funciones de orden superior, map/filter/reduce, recursión, patrones funcionales, lazy evaluation.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Escribir código funcional, usar funciones de orden superior, aplicar inmutabilidad, trabajar con recursión.
- **Competencias:** Desarrollar código más predecible, usar paradigmas funcionales en Python/JavaScript.
- **Duración:** 4-6 semanas
- **Módulos:** Inmutabilidad | Funciones puras | Funciones de orden superior | Map/filter/reduce | Recursión | Patrones funcionales
- **Proyecto final:** "Procesamiento de datos con programación funcional" — pipeline de transformación de datos.
- **Bibliography:** Bird (2015) "Thinking Functionally with Haskell"; Chiusano (2014) "Functional Programming in Scala".

### CSC-PRO-010 Paradigmas de programación
- **Nivel:** L2-L3
- **Descripción:** Paradigma imperativo, declarativo, orientado a objetos, funcional, lógico, concurrente, comparación y selección de paradigmos.
- **Prerrequisitos:** CSC-PRO-008, CSC-PRO-009
- **Objetivos:** Comparar paradigmos, elegir el paradigma adecuado, entender las fortalezas y limitaciones de cada uno.
- **Competencias:** Diseñar sistemas usando múltiples paradigmos, justificar decisiones de diseño.
- **Duración:** 4-6 semanas
- **Módulos:** Paradigma imperativo | Paradigma declarativo | POO | Funcional | Lógico | Concurrente | Comparación
- **Proyecto final:** "Implementación del mismo problema en 4 paradigmas" — comparación de enfoques.
- **Bibliography:** van Roy (2004) "Concepts, Techniques, and Models of Computer Programming".

### CSC-DBS-001 Bases de datos
- **Nivel:** L1-L2
- **Descripción:** Modelos de datos, modelo relacional, SQL (DDL, DML, DCL), normalización, integridad, transacciones, índices, vistas.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Diseñar bases de datos relacionales, escribir consultas SQL, normalizar datos, gestionar transacciones.
- **Competencias:** Diseñar esquemas de base de datos, optimizar consultas, garantizar integridad de datos.
- **Duración:** 6-8 semanas
- **Módulos:** Modelos de datos | Modelo relacional | SQL DDL | SQL DML | Normalización | Integridad y transacciones | Índices y vistas
- **Proyecto final:** "Base de datos de una librería" — diseño completo con normalización y consultas.
- **Bibliography:** Elmasri (2016) "Fundamentals of Database Systems"; Date (2003) "An Introduction to Database Systems".

### CSC-DBS-002 SQL para análisis
- **Nivel:** L1
- **Descripción:** Consultas SQL avanzadas para análisis, JOINs complejos, subconsultas, CTEs, funciones de ventana, agregación, análisis de series temporales en SQL.
- **Prerrequisitos:** CSC-DBS-001 (obligatorio)
- **Objetivos:** Escribir consultas SQL avanzadas, usar funciones de ventana, analizar datos con SQL, trabajar con series temporales.
- **Competencias:** Extraer insights de bases de datos, crear reportes con SQL, optimizar consultas analíticas.
- **Duración:** 4-6 semanas
- **Módulos:** JOINs avanzados | Subconsultas | CTEs | Funciones de ventana | Agrupación avanzada | Series temporales en SQL
- **Proyecto final:** "Análisis de ventas con SQL" — reporte completo con consultas complejas.
- **Bibliography:** Fehily (2018) "SQL: Visual QuickStart Guide"; Sanders (2019) "Practical SQL".

### CSC-NET-001 Redes informáticas
- **Nivel:** L1
- **Descripción:** Modelo OSI, modelo TCP/IP, protocolos (HTTP, DNS, DHCP, FTP, SMTP), direccionamiento IP, máscaras de subred, enrutamiento básico, conmutación.
- **Prerrequisitos:** CSC-FOU-001 (recomendado)
- **Objetivos:** Entender modelos de redes, configurar direccionamiento IP, entender protocolos principales, diagnosticar conectividad básica.
- **Competencias:** Configurar redes domésticas, diagnosticar problemas de red, entender arquitectura de Internet.
- **Duración:** 4-6 semanas
- **Módulos:** Modelo OSI y TCP/IP | Direccionamiento IP | Protocolos principales | Enrutamiento y conmutación | Diagnóstico de redes | Seguridad básica de redes
- **Proyecto final:** "Diseño de red de oficina pequeña" — plan de direccionamiento y topología.
- **Bibliography:** Kurose (2017) "Computer Networking"; Tanenbaum (2011) "Computer Networks".

### CSC-NET-002 Sistemas distribuidos
- **Nivel:** L2-L3
- **Descripción:** Arquitecturas distribuidas, consistencia, disponibilidad, particionamiento (CAP), replicación, consenso (Paxos, Raft), mensajería, RPC, APIs distribuidas.
- **Prerrequisitos:** CSC-NET-001 (obligatorio), CSC-OPS-001 (obligatorio)
- **Objetivos:** Diseñar sistemas distribuidos, entender trade-offs de CAP, implementar replicación, usar sistemas de mensajería.
- **Competencias:** Diseñar sistemas tolerantes a fallos, implementar comunicación entre servicios.
- **Duración:** 8-10 semanas
- **Módulos:** Arquitecturas distribuidas | Teorema CAP | Replicación | Consenso | Mensajería | RPC y APIs distribuidas
- **Proyecto final:** "Sistema de mensajería distribuida" — implementación con cola de mensajes y replicación.
- **Bibliography:** Coulouris (2011) "Distributed Systems"; Kleppmann (2017) "Designing Data-Intensive Applications".

### CSC-OPS-001 Sistemas operativos
- **Nivel:** L1-L2
- **Descripción:** Estructura de SO, procesos, hilos, planificación, sincronización, memoria virtual, sistemas de archivos, entrada/salida, seguridad de SO.
- **Prerrequisitos:** CSC-FOU-001 (obligatorio)
- **Objetivos:** Entender estructura de SO, gestionar procesos y hilos, entender memoria virtual, trabajar con sistemas de archivos.
- **Competencias:** Administrar sistemas operativos, escribir scripts de administración, entender concurrency a nivel de SO.
- **Duración:** 6-8 semanas
- **Módulos:** Estructura de SO | Procesos e hilos | Planificación | Sincronización | Memoria virtual | Sistemas de archivos
- **Proyecto final:** "Simulador de planificador de procesos" — implementación de algoritmos de planificación.
- **Bibliography:** Silberschatz (2018) "Operating System Concepts"; Tanenbaum (2015) "Modern Operating Systems".

### CSC-OPS-002 Concurrencia y paralelismo
- **Nivel:** L2-L3
- **Descripción:** Hilos, procesos, memoria compartida, paso de mensajes, sincronización (mutex, semáforos, condiciones), deadlock, paralelismo de datos, modelos de memoria.
- **Prerrequisitos:** CSC-OPS-001 (obligatorio), CSC-PRO-003 (obligatorio)
- **Objetivos:** Escribir programas concurrentes, usar sincronización, evitar deadlocks, implementar paralelismo de datos.
- **Competencias:** Desarrollar aplicaciones multihilo, optimizar rendimiento con paralelismo, detectar condiciones de carrera.
- **Duración:** 6-8 semanas
- **Módulos:** Hilos y procesos | Memoria compartida | Sincronización | Deadlock | Paralelismo de datos | Modelos de memoria
- **Proyecto final:** "Procesamiento paralelo de imágenes" — implementación con hilos y memoria compartida.
- **Bibliography:** Butenhof (1997) "Programming with POSIX Threads"; McCool (2012) "Structured Parallel Programming".

### CSC-ARC-001 Arquitectura de computadoras
- **Nivel:** L1-L2
- **Descripción:** Arquitectura von Neumann, CPU, ALU, unidad de control, memoria caché, memoria principal, dispositivos de E/S, buses, rendimiento, pipeline.
- **Prerrequisitos:** CSC-FOU-001 (obligatorio)
- **Objetivos:** Entender arquitectura von Neumann, diseñar componentes básicos de CPU, entender jerarquía de memoria, analizar rendimiento.
- **Competencias:** Diseñar arquitecturas simples, optimizar código para caché, entender bottlenecks de hardware.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura von Neumann | CPU y ALU | Jerarquía de memoria | Dispositivos de E/S | Buses | Rendimiento y pipeline
- **Proyecto final:** "Diseño de una CPU simple" — diseño lógico de un procesador básico.
- **Bibliography:** Patterson (2014) "Computer Organization and Design"; Harris (2012) "Digital Design and Computer Architecture".

### CSC-ARC-002 Compiladores e intérpretes
- **Nivel:** L2-L3
- **Descripción:** Analizador léxico, analizador sintáctico, tabla de símbolos, código intermedio, optimización, generación de código, intérpretes, máquinas virtuales.
- **Prerrequisitos:** CSC-PRO-002 (obligatorio), CSC-ARC-001 (obligatorio)
- **Objetivos:** Construir analizador léxico y sintáctico, generar código intermedio, optimizar código, entender intérpretes.
- **Competencias:** Implementar un compilador simple, generar código para máquina virtual, optimizar código intermedio.
- **Duración:** 8-10 semanas
- **Módulos:** Análisis léxico | Análisis sintáctico | Tabla de símbolos | Código intermedio | Optimización | Generación de código | Intérpretes
- **Proyecto final:** "Compilador de un lenguaje simple" — implementación completa de un compilador para un lenguaje educativo.
- **Bibliography:** Aho (2006) "Compilers: Principles, Techniques, and Tools"; Torczon (2007) "Engineering a Compiler".

### CSC-SWE-001 Ingeniería de software
- **Nivel:** L2
- **Descripción:** Ciclo de vida del software, metodologías (cascada, ágil, Scrum, Kanban), requisitos, diseño, pruebas, mantenimiento, estimación de proyectos, gestión de configuración.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Entender ciclo de vida del software, aplicar metodologías ágiles, gestionar requisitos, diseñar sistemas, planificar pruebas.
- **Competencias:** Gestionar proyectos de software, escribir especificaciones de requisitos, planificar pruebas.
- **Duración:** 6-8 semanas
- **Módulos:** Ciclo de vida | Metodologías ágiles | Requisitos | Diseño de software | Pruebas | Mantenimiento | Gestión de proyectos
- **Proyecto final:** "Plan de desarrollo de una aplicación" — documento completo de requisitos y planificación.
- **Bibliography:** Pressman (2014) "Software Engineering"; Sommerville (2015) "Software Engineering".

### CSC-SWE-002 Patrones de diseño
- **Nivel:** L2
- **Descripción:** Patrones de diseño GoF (creacionales, estructurales, comportamentales), anti-patrones, refactoring, aplicación práctica en proyectos reales.
- **Prerrequisitos:** CSC-PRO-008 (obligatorio)
- **Objetivos:** Identificar cuándo aplicar patrones, implementar patrones GoF, reconocer anti-patrones, aplicar refactoring.
- **Competencias:** Diseñar sistemas con patrones de diseño, refactorizar código existente, comunicar diseños con patrones.
- **Duración:** 4-6 semanas
- **Módulos:** Patrones creacionales | Patrones estructurales | Patrones comportamentales | Anti-patrones | Refactoring | Aplicación práctica
- **Proyecto final:** "Refactoring de código legacy" — aplicación de patrones para mejorar código existente.
- **Bibliography:** Gamma (1994) "Design Patterns"; Fowler (1999) "Refactoring".

### CSC-TST-001 Teoría de la computación
- **Nivel:** L2-L3
- **Descripción:** Autómatas finitos, expresiones regulares, gramáticas libres de contexto, máquinas de Turing, decidibilidad, complejidad computacional (P, NP, NP-completo).
- **Prerrequisitos:** MAT-DIS-001 (obligatorio), CSC-PRO-001 (obligatorio)
- **Objetivos:** Construir autómatas finitos, trabajar con expresiones regulares, entender máquinas de Turing, clasificar problemas por complejidad.
- **Competencias:** Demostrar decidibilidad, analizar complejidad de problemas, diseñar lenguajes formales.
- **Duración:** 6-8 semanas
- **Módulos:** Autómatas finitos | Expresiones regulares | Gramáticas libres de contexto | Máquinas de Turing | Decidibilidad | Complejidad computacional
- **Proyecto final:** "Diseño de un analizador léxico" — implementación de autómatas finitos para reconocimiento de tokens.
- **Bibliography:** Sipser (2012) "Introduction to the Theory of Computation"; Hopcroft (2006) "Introduction to Automata Theory".

### CSC-EMB-001 Sistemas embebidos
- **Nivel:** L2
- **Descripción:** Arquitectura de sistemas embebidos, microcontroladores, programación en C para embebidos, interrupciones, temporizadores, comunicación (I2C, SPI, UART), sensores y actuadores.
- **Prerrequisitos:** CSC-PRO-002 (obligatorio), CSC-OPS-001 (obligatorio)
- **Objetivos:** Programar microcontroladores, usar interrupciones y temporizadores, comunicar con sensores, diseñar sistemas embebidos simples.
- **Competencias:** Desarrollar firmware para microcontroladores, integrar sensores y actuadores, depurar sistemas embebidos.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura embebida | Microcontroladores | Programación en C para embebidos | Interrupciones y temporizadores | Comunicación | Sensores y actuadores
- **Proyecto final:** "Estación meteorológica embebida" — sistema con sensores y visualización de datos.
- **Bibliography:** Mazidi (2015) "The AVR Microcontroller and Embedded Systems"; Bulck (2019) "Embedded Systems".

### CSC-MOB-001 Desarrollo móvil
- **Nivel:** L2
- **Descripción:** Arquitectura de aplicaciones móviles, ciclo de vida, interfaces de usuario, almacenamiento local, APIs REST desde móvil, despliegue a tiendas, Flutter o React Native.
- **Prerrequisitos:** CSC-PRO-006 (obligatorio), SWE-FRO-004 (obligatorio)
- **Objetivos:** Desarrollar aplicaciones móviles, gestionar ciclo de vida, consumir APIs, desplegar a tiendas de aplicaciones.
- **Competencias:** Crear aplicaciones móviles funcionales, integrar con backend, publicar aplicaciones.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura móvil | Ciclo de vida | Interfaces de usuario | Almacenamiento local | APIs desde móvil | Despliegue
- **Proyecto final:** "Aplicación móvil de tareas" — app completa con sincronización a backend.
- **Bibliography:** Griffiths (2021) "Head First Flutter"; Agarwal (2020) "React Native in Action".

---

## 4. Facultad IAI — Inteligencia Artificial (29 cursos)

### IAI-FOU-001 Introducción a la inteligencia artificial
- **Nivel:** L0-L1
- **Descripción:** Historia de la IA, definición de IA, tipos de IA (estrecha vs general), agentes inteligentes, búsqueda no informada, búsqueda informada, aplicaciones actuales.
- **Prerrequisitos:** CSC-PRO-001 (recomendado)
- **Objetivos:** Entender qué es la IA, distinguir tipos de IA, describir agentes inteligentes, aplicar algoritmos de búsqueda básicos.
- **Competencias:** Diseñar agentes simples, implementar búsqueda en anchura y profundidad, identificar aplicaciones de IA.
- **Duración:** 4-6 semanas
- **Módulos:** Historia de la IA | Tipos de IA | Agentes inteligentes | Búsqueda no informada | Búsqueda informada | Aplicaciones actuales
- **Proyecto final:** "Agente de navegación en laberinto" — implementación de búsqueda en un grafo.
- **Bibliography:** Russell (2020) "Artificial Intelligence: A Modern Approach"; Poole (2010) "Artificial Intelligence: Foundations of Computational Agents".

### IAI-FOU-002 Historia y evolución de la IA
- **Nivel:** L0-L1
- **Descripción:** Orígenes de la IA, conferencia de Dartmouth, eras de la IA (inviernos de la IA), aprendizaje automático temprano, redes neuronales tempranas, revolución del deep learning, IA actual.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Conocer la historia de la IA, identificar hitos principales, entender ciclos de auge y declive, contextualizar la IA actual.
- **Competencias:** Analizar el desarrollo histórico de la IA, prever tendencias basadas en patrones históricos.
- **Duración:** 2-3 semanas
- **Módulos:** Orígenes y Dartmouth | Eras de la IA | Aprendizaje temprano | Redes neuronales tempranas | Revolución del deep learning | IA actual y futuro
- **Proyecto final:** "Línea de tiempo de la IA" — investigación y presentación de hitos históricos.
- **Bibliography:** Nilsson (2009) "The Quest for Artificial Intelligence"; Crevier (1993) "AI: The Tumultuous Search for Artificial Intelligence".

### IAI-ML-001 Machine Learning
- **Nivel:** L2-L4
- **Descripción:** Aprendizaje supervisado vs no supervisado, regresión lineal, regresión logística, k-vecinos más cercanos, máquinas de soporte vectorial, árboles de decisión, bosques aleatorios, evaluación de modelos, validación cruzada.
- **Prerrequisitos:** DAT-DS-001, MAT-LIN-003, MAT-CAL-001, MAT-PRO-001 (todos obligatorios)
- **Objetivos:** Implementar algoritmos de ML, evaluar modelos, hacer validación cruzada, seleccionar características, interpretar resultados.
- **Competencias:** Desarrollar modelos de ML, evaluar desempeño, prevenir sobreajuste, comunicar resultados.
- **Duración:** 8-10 semanas
- **Módulos:** Introducción a ML | Regresión lineal y logística | k-NN y SVM | Árboles y bosques aleatorios | Evaluación de modelos | Validación cruzada | Aplicaciones prácticas
- **Proyecto final:** "Predicción de precios de viviendas" — pipeline completo de ML con dataset real.
- **Bibliography:** Murphy (2012) "Machine Learning: A Probabilistic Perspective"; Géron (2019) "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow".

### IAI-ML-002 Aprendizaje supervisado
- **Nivel:** L2-L3
- **Descripción:** Profundización en algoritmos supervisados, SVM con kernels, boosting (AdaBoost, XGBoost), redes neuronales simples, calibración de modelos, análisis de error.
- **Prerrequisitos:** IAI-ML-001 (obligatorio)
- **Objetivos:** Implementar SVM con kernels, usar boosting, construir redes neuronales simples, calibrar modelos, analizar errores.
- **Competencias:** Optimizar modelos supervisados, diagnosticar problemas de sesgo-varianza, mejorar desempeño predictivo.
- **Duración:** 6-8 semanas
- **Módulos:** SVM con kernels | Boosting | Redes neuronales simples | Calibración de modelos | Análisis de error | Aplicaciones avanzadas
- **Proyecto final:** "Clasificación de crédito" — modelo de scoring crediticio con validación rigurosa.
- **Bibliography:** Hastie (2009) "The Elements of Statistical Learning"; James (2013) "An Introduction to Statistical Learning".

### IAI-ML-003 Aprendizaje no supervisado
- **Nivel:** L2-L3
- **Descripción:** Clustering (k-means, jerárquico, DBSCAN), reducción de dimensionalidad (PCA, t-SNE, UMAP), detección de anomalías, reglas de asociación, aprendizaje por asociación.
- **Prerrequisitos:** IAI-ML-001 (obligatorio)
- **Objetivos:** Aplicar algoritmos de clustering, reducir dimensionalidad, detectar anomalías, extraer reglas de asociación.
- **Competencias:** Descubrir patrones en datos no etiquetados, visualizar datos de alta dimensión, identificar outliers.
- **Duración:** 6-8 semanas
- **Módulos:** Clustering | Reducción de dimensionalidad | Detección de anomalías | Reglas de asociación | Aprendizaje por asociación | Aplicaciones
- **Proyecto final:** "Segmentación de clientes" — clustering de datos de compras con interpretación de segmentos.
- **Bibliography:** Hastie (2009) Cap. 14; Tan (2005) "Introduction to Data Mining".

### IAI-ML-004 Aprendizaje por refuerzo
- **Nivel:** L3
- **Descripción:** Procesos de decisión de Markov, Q-learning, SARSA, gradientes de política, actor-critic, DQN, exploración vs explotación, aplicaciones en juegos y robótica.
- **Prerrequisitos:** IAI-ML-001, MAT-OPT-001 (ambos obligatorios)
- **Objetivos:** Implementar Q-learning y SARSA, usar gradientes de política, entender DQN, equilibrar exploración y explotación.
- **Competencias:** Entrenar agentes de RL, aplicar RL a problemas de control, evaluar políticas de agentes.
- **Duración:** 6-8 semanas
- **Módulos:** Procesos de decisión de Markov | Q-learning y SARSA | Gradientes de política | Actor-critic | DQN | Exploración vs explotación | Aplicaciones
- **Proyecto final:** "Agente que juega al juego de la serpiente" — entrenamiento con Q-learning o DQN.
- **Bibliography:** Sutton (2018) "Reinforcement Learning: An Introduction"; Szepesvári (2010) "Algorithms for Reinforcement Learning".

### IAI-DL-001 Deep Learning
- **Nivel:** L3-L4
- **Descripción:** Redes neuronales artificiales, retropropagación, funciones de activación, optimizadores (SGD, Adam), normalización por lotes, dropout, arquitecturas CNN, RNN, LSTM.
- **Prerrequisitos:** IAI-ML-001, MAT-LIN-003 (ambos obligatorios)
- **Objetivos:** Construir redes neuronales, aplicar retropropagación, usar optimizadores, implementar CNN y RNN, prevenir sobreajuste.
- **Competencias:** Desarrollar modelos de deep learning, entrenar redes neuronales, ajustar hiperparámetros.
- **Duración:** 8-10 semanas
- **Módulos:** Redes neuronales artificiales | Retropropagación | Funciones de activación | Optimizadores | CNN | RNN y LSTM | Regularización
- **Proyecto final:** "Clasificador de imágenes con CNN" — entrenamiento de una red convolucional en dataset de imágenes.
- **Bibliography:** Goodfellow (2016) "Deep Learning"; Nielsen (2015) "Neural Networks and Deep Learning".

### IAI-DL-002 Redes neuronales desde cero
- **Nivel:** L2-L3
- **Descripción:** Implementación de redes neuronales sin librerías de alto nivel, forward pass, backward pass, gradientes, inicialización de pesos, funciones de pérdida, optimización desde cero en Python/NumPy.
- **Prerrequisitos:** MAT-LIN-003, CSC-PRO-003 (ambos obligatorios)
- **Objetivos:** Implementar forward y backward pass, calcular gradientes manualmente, optimizar pesos, entender el funcionamiento interno de las redes.
- **Competencias:** Programar redes neuronales desde cero, depurar problemas de entrenamiento, entender la matemática detrás del deep learning.
- **Duración:** 6-8 semanas
- **Módulos:** Forward pass | Backward pass | Gradientes | Inicialización de pesos | Funciones de pérdida | Optimización desde cero | Implementación completa en NumPy
- **Proyecto final:** "Red neuronal desde cero para clasificación de dígitos" — implementación completa en NumPy sin frameworks.
- **Bibliography:** Nielsen (2015) "Neural Networks and Deep Learning"; Raschka (2015) "Python Machine Learning".

### IAI-NLP-001 Procesamiento del lenguaje natural
- **Nivel:** L3
- **Descripción:** Tokenización, lematización, análisis morfológico, modelos de lenguaje n-gram, bolsas de palabras, TF-IDF, word embeddings (Word2Vec, GloVe), análisis de sentimientos, reconocimiento de entidades nombradas.
- **Prerrequisitos:** IAI-DL-001 (obligatorio)
- **Objetivos:** Preprocesar texto, crear representaciones vectoriales de palabras, aplicar análisis de sentimientos, reconocer entidades.
- **Competencias:** Construir pipelines de NLP, usar embeddings, analizar sentimientos de texto, extraer información de documentos.
- **Duración:** 6-8 semanas
- **Módulos:** Preprocesamiento de texto | Modelos n-gram | Bolsas de palabras y TF-IDF | Word embeddings | Análisis de sentimientos | Reconocimiento de entidades
- **Proyecto final:** "Analizador de sentimientos de reseñas" — sistema de clasificación de opiniones de productos.
- **Bibliography:** Jurafsky (2009) "Speech and Language Processing"; Bird (2009) "Natural Language Processing with Python".

### IAI-NLP-002 Transformers
- **Nivel:** L3-L4
- **Descripción:** Mecanismo de atención, autoatención, arquitectura Transformer, codificador-decodificador, BERT, GPT, fine-tuning de modelos Transformer, tokenización moderna.
- **Prerrequisitos:** IAI-DL-001, IAI-NLP-001 (ambos obligatorios)
- **Objetivos:** Entender arquitectura Transformer, usar BERT y GPT, hacer fine-tuning, trabajar con tokenización moderna.
- **Competencias:** Implementar modelos Transformer, adaptar modelos preentrenados, construir aplicaciones de NLP avanzadas.
- **Duración:** 6-8 semanas
- **Módulos:** Atención y autoatención | Arquitectura Transformer | BERT | GPT | Fine-tuning | Tokenización moderna | Aplicaciones
- **Proyecto final:** "Chatbot con Transformer fine-tuneado" — adaptación de un modelo preentrenado a un dominio específico.
- **Bibliography:** Vaswani (2017) "Attention Is All You Need"; Devlin (2018) "BERT: Pre-training of Deep Bidirectional Transformers".

### IAI-CV-001 Computer Vision
- **Nivel:** L3
- **Descripción:** Procesamiento de imágenes, detección de bordes, descriptores de características, CNN para visión, detección de objetos (YOLO, SSD), segmentación semántica, reconocimiento facial, aumento de datos.
- **Prerrequisitos:** IAI-DL-001 (obligatorio)
- **Objetivos:** Procesar imágenes, detectar objetos, segmentar imágenes, reconocer rostros, aumentar datos de entrenamiento.
- **Competencias:** Construir sistemas de visión por computadora, detectar y clasificar objetos en imágenes, segmentar regiones de interés.
- **Duración:** 6-8 semanas
- **Módulos:** Procesamiento de imágenes | Detección de bordes y características | CNN para visión | Detección de objetos | Segmentación semántica | Reconocimiento facial | Aumento de datos
- **Proyecto final:** "Detector de objetos en tiempo real" — sistema con YOLO o similar para detección de objetos.
- **Bibliography:** Szeliski (2010) "Computer Vision: Algorithms and Applications"; Goodfellow (2016) Cap. 9.

### IAI-GEN-001 Modelos fundacionales y LLM
- **Nivel:** L3-L4
- **Descripción:** Modelos de lenguaje a gran escala, arquitectura de GPT, entrenamiento de modelos fundacionales, escalado, capacidades emergentes, limitaciones, alineación básica.
- **Prerrequisitos:** IAI-DL-001, IAI-NLP-001 (ambos obligatorios)
- **Objetivos:** Entender modelos fundacionales, trabajar con LLMs, entender entrenamiento a gran escala, identificar limitaciones.
- **Competencias:** Usar LLMs en aplicaciones, entender costos de entrenamiento, evaluar capacidades de modelos grandes.
- **Duración:** 6-8 semanas
- **Módulos:** Modelos de lenguaje a gran escala | Arquitectura GPT | Entrenamiento de modelos fundacionales | Escalado | Capacidades emergentes | Limitaciones y alineación básica
- **Proyecto final:** "Aplicación con LLM" — integración de un modelo de lenguaje en una aplicación práctica.
- **Bibliography:** Brown (2020) "Language Models are Few-Shot Learners"; Bommasani (2021) "On the Opportunities and Risks of Foundation Models".

### IAI-GEN-002 IA generativa
- **Nivel:** L3-L4
- **Descripción:** GANs, VAEs, modelos de difusión, generación de imágenes, generación de texto, generación de audio, generación de video, ética en IA generativa.
- **Prerrequisitos:** IAI-GEN-001 (obligatorio)
- **Objetivos:** Entender GANs, VAEs y modelos de difusión, generar contenido (imagen, texto, audio), entender ética de IA generativa.
- **Competencias:** Implementar modelos generativos simples, generar contenido sintético, evaluar calidad de generación.
- **Duración:** 6-8 semanas
- **Módulos:** GANs | VAEs | Modelos de difusión | Generación de imágenes | Generación de texto y audio | Ética en IA generativa
- **Proyecto final:** "Generador de imágenes con modelos de difusión" — generación de imágenes a partir de texto.
- **Bibliography:** Goodfellow (2014) "Generative Adversarial Networks"; Ho (2020) "Denoising Diffusion Probabilistic Models".

### IAI-GEN-003 Ingeniería de prompts
- **Nivel:** L1-L2
- **Descripción:** Diseño de prompts para LLMs, few-shot prompting, chain-of-thought, prompting estructurado, optimización de prompts, evaluación de respuestas, limitaciones de prompts.
- **Prerrequisitos:** IAI-FOU-001 (obligatorio)
- **Objetivos:** Diseñar prompts efectivos, usar few-shot y chain-of-thought, estructurar prompts, optimizar respuestas de LLMs.
- **Competencias:** Obtener mejores resultados de LLMs, diseñar interacciones con modelos de lenguaje, evaluar calidad de respuestas.
- **Duración:** 2-3 semanas
- **Módulos:** Fundamentos de prompting | Few-shot prompting | Chain-of-thought | Prompting estructurado | Optimización de prompts | Evaluación de respuestas
- **Proyecto final:** "Biblioteca de prompts para un caso de uso" — colección de prompts optimizados para un dominio específico.
- **Bibliography:** White (2023) "Prompt Engineering for LLMs"; Schulman (2022) "Prompt Engineering Guide".

### IAI-GEN-004 RAG y recuperación de información
- **Nivel:** L2-L3
- **Descripción:** Generación aumentada por recuperación, bases de datos vectoriales, embeddings para búsqueda, indexación semántica, re-ranking, pipelines RAG, evaluación de RAG.
- **Prerrequisitos:** IAI-GEN-001, CSC-DBS-001 (ambos obligatorios)
- **Objetivos:** Implementar pipelines RAG, usar bases de datos vectoriales, generar embeddings, evaluar sistemas RAG.
- **Competencias:** Construir sistemas de preguntas y respuestas sobre documentos propios, integrar recuperación con generación.
- **Duración:** 6-8 semanas
- **Módulos:** Fundamentos de RAG | Bases de datos vectoriales | Embeddings para búsqueda | Indexación semántica | Pipelines RAG | Evaluación de RAG
- **Proyecto final:** "Asistente de documentos empresariales" — sistema RAG para responder preguntas sobre documentos internos.
- **Bibliography:** Lewis (2020) "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"; Karpukhin (2020) "Dense Passage Retrieval".

### IAI-AGT-001 Agentes inteligentes
- **Nivel:** L3
- **Descripción:** Arquitectura de agentes, percepción, acción, razonamiento, planificación, uso de herramientas, memoria de agentes, agentes autónomos vs reactivos.
- **Prerrequisitos:** IAI-ML-001, IAI-GEN-001 (ambos obligatorios)
- **Objetivos:** Diseñar arquitecturas de agentes, implementar razonamiento y planificación, usar herramientas, gestionar memoria de agentes.
- **Competencias:** Construir agentes autónomos, integrar LLMs con herramientas, diseñar flujos de trabajo de agentes.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura de agentes | Percepción y acción | Razonamiento y planificación | Uso de herramientas | Memoria de agentes | Agentes autónomos vs reactivos
- **Proyecto final:** "Agente de investigación autónomo" — agente que busca información, sintetiza y genera informes.
- **Bibliography:** Wooldridge (2009) "An Introduction to MultiAgent Systems"; Shoham (2014) "Multiagent Systems: Algorithmic, Game-Theoretic, and Logical Foundations".

### IAI-AGT-002 Agentes autónomos
- **Nivel:** L3-L4
- **Descripción:** Agentes con autonomía total, toma de decisiones, aprendizaje en línea, interacción con el entorno, seguridad de agentes autónomos, monitoreo y control.
- **Prerrequisitos:** IAI-AGT-001 (obligatorio)
- **Objetivos:** Diseñar agentes autónomos, implementar aprendizaje en línea, asegurar operaciones autónomas, monitorear comportamiento.
- **Competencias:** Crear sistemas autónomos seguros, implementar bucles de retroalimentación, gestionar riesgos de autonomía.
- **Duración:** 6-8 semanas
- **Módulos:** Autonomía en agentes | Toma de decisiones autónoma | Aprendizaje en línea | Interacción con el entorno | Seguridad de agentes autónomos | Monitoreo y control
- **Proyecto final:** "Robot autónomo de navegación" — agente que navega y toma decisiones en un entorno simulado.
- **Bibliography:** Russell (2020) Cap. 2; Wooldridge (2009) Cap. 6-8.

### IAI-AGT-003 Sistemas multiagente
- **Nivel:** L3-L4
- **Descripción:** Sistemas de múltiples agentes, comunicación entre agentes, coordinación, negociación, subastas, mecanismos de consenso, aplicaciones en simulación y robótica.
- **Prerrequisitos:** IAI-AGT-002 (obligatorio)
- **Objetivos:** Diseñar sistemas multiagente, implementar comunicación entre agentes, coordinar acciones, aplicar mecanismos de consenso.
- **Competencias:** Construir sistemas de agentes que colaboren, simular entornos multiagente, resolver problemas de coordinación.
- **Duración:** 6-8 semanas
- **Módulos:** Sistemas multiagente | Comunicación entre agentes | Coordinación | Negociación y subastas | Mecanismos de consenso | Aplicaciones en simulación
- **Proyecto final:** "Simulación de tráfico con agentes autónomos" — sistema multiagente para gestión de tráfico urbano.
- **Bibliography:** Shoham (2014) "Multiagent Systems"; Wooldridge (2009) "An Introduction to MultiAgent Systems".

### IAI-RES-001 Fine-tuning de modelos
- **Nivel:** L3
- **Descripción:** Fine-tuning de modelos preentrenados, LoRA, QLoRA, ajuste de hiperparámetros, datos de entrenamiento para fine-tuning, evaluación de modelos fine-tuneados.
- **Prerrequisitos:** IAI-GEN-001 (obligatorio)
- **Objetivos:** Hacer fine-tuning de modelos, usar LoRA/QLoRA, preparar datos de entrenamiento, evaluar modelos ajustados.
- **Competencias:** Adaptar modelos preentrenados a dominios específicos, optimizar recursos de fine-tuning, evaluar desempeño post-ajuste.
- **Duración:** 4-6 semanas
- **Módulos:** Fine-tuning de modelos | LoRA y QLoRA | Hiperparámetros | Datos de entrenamiento | Evaluación de modelos fine-tuneados | Buenas prácticas
- **Proyecto final:** "Modelo de lenguaje para dominio médico" — fine-tuning de un modelo base a texto médico.
- **Bibliography:** Hu (2021) "LoRA: Low-Rank Adaptation of Large Language Models"; Dettmers (2023) "QLoRA: Efficient Finetuning of Quantized LLMs".

### IAI-RES-002 Evaluación de modelos de IA
- **Nivel:** L3
- **Descripción:** Métricas de evaluación (precisión, recuento, F1, AUC-ROC, MAE, RMSE, R²), benchmarks, validación cruzada, prueba A/B, evaluación de modelos generativos, equidad y sesgo.
- **Prerrequisitos:** IAI-ML-001, MAT-STA-002 (ambos obligatorios)
- **Objetivos:** Calcular métricas de evaluación, usar benchmarks, realizar pruebas A/B, evaluar equidad, detectar sesgo.
- **Competencias:** Evaluar rigurosamente modelos de IA, comparar modelos, garantizar evaluación ética.
- **Duración:** 4-6 semanas
- **Módulos:** Métricas de clasificación | Métricas de regresión | Benchmarks | Validación cruzada | Pruebas A/B | Equidad y sesgo en IA
- **Proyecto final:** "Comparativa de modelos de clasificación" — evaluación exhaustiva de múltiples modelos con métricas éticas.
- **Bibliography:** Provost (2013) "Data Science for Business"; Barocas (2019) "Fairness and Machine Learning".

### IAI-RES-003 MLOps
- **Nivel:** L3
- **Descripción:** Operaciones de ML, CI/CD para ML, monitoreo de modelos, drift de datos y concepto, versionado de modelos, despliegue de modelos, ML en producción, pipelines de ML.
- **Prerrequisitos:** IAI-ML-001, SWE-DEV-001 (ambos obligatorios)
- **Objetivos:** Implementar pipelines de ML en producción, monitorear modelos, gestionar versiones, desplegar modelos, detectar drift.
- **Competencias:** Operar sistemas de ML en producción, automatizar entrenamiento y despliegue, monitorear desempeño de modelos.
- **Duración:** 6-8 semanas
- **Módulos:** Operaciones de ML | CI/CD para ML | Monitoreo de modelos | Drift de datos y concepto | Versionado de modelos | Despliegue de modelos | Pipelines de ML
- **Proyecto final:** "Pipeline de MLOps completo" — entrenamiento automático, despliegue y monitoreo de un modelo.
- **Bibliography:** Mark (2020) "Machine Learning Engineering"; Burkov (2020) "Machine Learning Engineering".

### IAI-RES-004 IA multimodal
- **Nivel:** L3-L4
- **Descripción:** Modelos que procesan múltiples modalidades (texto, imagen, audio, video), CLIP, DALL-E, modelos de visión-lenguaje, generación multimodal, alineación entre modalidades.
- **Prerrequisitos:** IAI-DL-001, IAI-NLP-001, IAI-CV-001 (todos obligatorios)
- **Objetivos:** Entender modelos multimodales, usar CLIP y modelos visión-lenguaje, generar contenido multimodal, alinear modalidades.
- **Competencias:** Construir aplicaciones que integren texto, imagen y audio, usar modelos preentrenados multimodales.
- **Duración:** 6-8 semanas
- **Módulos:** Modelos multimodales | CLIP | Visión-lenguaje | Generación multimodal | Alineación entre modalidades | Aplicaciones
- **Proyecto final:** "Asistente multimodal" — sistema que procesa texto e imágenes para responder preguntas.
- **Bibliography:** Radford (2021) "Learning Transferable Visual Models From Natural Language Supervision"; Alayrac (2022) "Flamingo: a Visual Language Model for Few-Shot Learning".

### IAI-RES-005 Robótica inteligente
- **Nivel:** L3
- **Descripción:** Cinemática de robots, sensores robóticos, actuadores, planificación de movimiento, SLAM, navegación autónoma, manipulación, ROS (Robot Operating System).
- **Prerrequisitos:** IAI-DL-001, ENG-ROB-001 (ambos obligatorios)
- **Objetivos:** Entender cinemática robótica, usar sensores y actuadores, planificar movimiento, implementar SLAM, usar ROS.
- **Competencias:** Programar robots, implementar navegación autónoma, integrar sensores en sistemas robóticos.
- **Duración:** 8-10 semanas
- **Módulos:** Cinemática robótica | Sensores y actuadores | Planificación de movimiento | SLAM | Navegación autónoma | Manipulación | ROS
- **Proyecto final:** "Robot navegador autónomo" — implementación de navegación y evitación de obstáculos en un robot simulado o real.
- **Bibliography:** Siciliano (2009) "Robotics: Modelling, Planning and Control"; Corke (2011) "Robotics, Vision and Control".

### IAI-RES-006 IA explicable
- **Nivel:** L3
- **Descripción:** Interpretabilidad vs explicabilidad, métodos post-hoc (LIME, SHAP), importancia de características, reglas de decisión, modelos intrínsecamente interpretable, ética de la explicabilidad.
- **Prerrequisitos:** IAI-ML-001 (obligatorio)
- **Objetivos:** Aplicar métodos de explicabilidad, interpretar modelos de caja negra, usar LIME y SHAP, comunicar decisiones de modelos.
- **Competencias:** Explicar predicciones de modelos de IA, auditar modelos para sesgo, comunicar resultados a stakeholders no técnicos.
- **Duración:** 4-6 semanas
- **Módulos:** Interpretabilidad vs explicabilidad | LIME y SHAP | Importancia de características | Modelos intrínsecamente interpretable | Ética de la explicabilidad | Aplicaciones
- **Proyecto final:** "Informe de explicabilidad para un modelo de crédito" — explicación de decisiones de un modelo de scoring.
- **Bibliography:** Molnar (2022) "Interpretable Machine Learning"; Rudin (2019) "Stop Explaining Black Box Machine Learning Models".

### IAI-RES-007 Seguridad y alineamiento de IA
- **Nivel:** L3-L4
- **Descripción:** Seguridad de sistemas de IA, ataques adversariales, defensa contra ataques, alineamiento de valores, IA segura, gobernanza de IA, riesgos existenciales, principios éticos.
- **Prerrequisitos:** IAI-FOU-001, SEC-GEN-001 (ambos obligatorios)
- **Objetivos:** Entender ataques adversariales, defender modelos, aplicar principios de alineación, entender gobernanza de IA.
- **Competencias:** Proteger modelos de IA contra ataques, evaluar riesgos de seguridad, aplicar principios éticos en desarrollo de IA.
- **Duración:** 4-6 semanas
- **Módulos:** Seguridad de sistemas de IA | Ataques adversariales | Defensa contra ataques | Alineamiento de valores | Gobernanza de IA | Riesgos y ética
- **Proyecto final:** "Auditoría de seguridad de un modelo de IA" — evaluación de vulnerabilidades y propuestas de mitigación.
- **Bibliography:** Goodfellow (2014) "Explaining and Harnessing Adversarial Examples"; Russell (2019) "Human Compatible".

### IAI-RES-008 Investigación en inteligencia artificial
- **Nivel:** L4
- **Descripción:** Metodología de investigación en IA, lectura de papers, reproducción de experimentos, formulación de hipótesis, diseño de experimentos, escritura de papers, revisión por pares.
- **Prerrequisitos:** IAI-RES-002, IAI-RES-003 (ambos obligatorios)
- **Objetivos:** Leer y entender papers de IA, reproducir experimentos, formular hipótesis de investigación, diseñar experimentos, escribir papers académicos.
- **Competencias:** Conducir investigación original en IA, reproducir resultados publicados, comunicar hallazgos científicos.
- **Duración:** 8-10 semanas
- **Módulos:** Metodología de investigación en IA | Lectura de papers | Reproducción de experimentos | Formulación de hipótesis | Diseño de experimentos | Escritura de papers | Revisión por pares
- **Proyecto final:** "Paper de investigación en IA" — trabajo de investigación original con experimentos y análisis.
- **Bibliography:** Craswell (2009) "Experimental Design for Information Retrieval Machines"; Wohlin (2012) "Experimentation in Software Engineering".

---

## 5. Facultad DAT — Ciencia e Ingeniería de Datos (18 cursos nuevos)

### DAT-DS-002 Python para análisis de datos
- **Nivel:** L1
- **Descripción:** Uso de Python para manipulación de datos, estructuras de datos, funciones, librerías estándar para análisis, introducción a NumPy y pandas.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Manipular datos con Python, usar estructuras de datos, aplicar funciones de análisis, introducirse a NumPy y pandas.
- **Competencias:** Escribir scripts de análisis de datos, manejar datasets en memoria, usar librerías básicas de análisis.
- **Duración:** 4-6 semanas
- **Módulos:** Estructuras de datos en Python | Funciones para análisis | Introducción a NumPy | Introducción a pandas | Manejo de archivos CSV y Excel | Análisis exploratorio básico
- **Proyecto final:** "Análisis de un dataset de ventas" — limpieza y resumen de datos con Python.
- **Bibliography:** McKinney (2022) "Python for Data Analysis"; VanderPlas (2016) "Python Data Science Handbook".

### DAT-DS-003 NumPy
- **Nivel:** L1
- **Descripción:** Arrays de NumPy, operaciones vectorizadas, indexación y slicing, broadcasting, funciones matemáticas, álgebra lineal con NumPy.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio), MAT-LIN-003 (recomendado)
- **Objetivos:** Crear y manipular arrays de NumPy, usar operaciones vectorizadas, aplicar broadcasting, hacer álgebra lineal básica.
- **Competencias:** Procesar datos numéricos eficientemente, implementar operaciones matriciales, optimizar cálculos numéricos.
- **Duración:** 3-4 semanas
- **Módulos:** Arrays de NumPy | Operaciones vectorizadas | Indexación y slicing | Broadcasting | Álgebra lineal con NumPy | Funciones matemáticas
- **Proyecto final:** "Procesamiento de señales con NumPy" — operaciones sobre datos de sensores.
- **Bibliography:** Harris (2020) "Array programming with NumPy"; Oliphant (2006) "A guide to NumPy".

### DAT-DS-004 Pandas
- **Nivel:** L1
- **Descripción:** Series y DataFrames, indexación, filtrado, agregación, groupby, merge/join, manejo de valores faltantes, series temporales básicas.
- **Prerrequisitos:** DAT-DS-002, DAT-DS-003
- **Objetivos:** Crear y manipular DataFrames, filtrar y agregar datos, hacer joins, manejar datos faltantes, trabajar con fechas.
- **Competencias:** Limpiar y transformar datos, combinar datasets, preparar datos para análisis.
- **Duración:** 4-6 semanas
- **Módulos:** Series y DataFrames | Indexación y filtrado | Agregación y groupby | Merge y join | Manejo de datos faltantes | Series temporales básicas
- **Proyecto final:** "Limpieza y combinación de datasets" — preparación de datos de múltiples fuentes.
- **Bibliography:** McKinney (2022) "Python for Data Analysis"; Chen (2022) "Pandas for Everyone".

### DAT-DS-005 Visualización de datos
- **Nivel:** L1-L2
- **Descripción:** Principios de visualización, matplotlib, seaborn, plotly, gráficos de barras, líneas, dispersión, histogramas, mapas de calor, paneles interactivos.
- **Prerrequisitos:** DAT-DS-004 (obligatorio)
- **Objetivos:** Crear visualizaciones efectivas, usar matplotlib y seaborn, hacer gráficos interactivos con plotly, diseñar paneles.
- **Competencias:** Comunicar datos visualmente, elegir el gráfico adecuado, crear dashboards interactivos.
- **Duración:** 4-6 semanas
- **Módulos:** Principios de visualización | Matplotlib | Seaborn | Plotly y gráficos interactivos | Paneles (dashboards) | Buenas prácticas de visualización
- **Proyecto final:** "Dashboard ejecutivo" — panel interactivo con KPIs de un negocio.
- **Bibliography:** Cairo (2016) "The Functional Art"; Few (2012) "Show Me the Numbers".

### DAT-DS-006 Análisis exploratorio
- **Nivel:** L2
- **Descripción:** Análisis exploratorio de datos (EDA), perfilado de datos, detección de outliers, análisis de correlaciones, pruebas de hipótesis básicas, generación de hipótesis.
- **Prerrequisitos:** DAT-DS-005, MAT-STA-001 (ambos obligatorios)
- **Objetivos:** Realizar EDA completo, detectar outliers, analizar correlaciones, generar hipótesis a partir de datos.
- **Competencias:** Explorar datasets de forma sistemática, identificar patrones y anomalías, formular preguntas de investigación.
- **Duración:** 4-6 semanas
- **Módulos:** Perfilado de datos | Detección de outliers | Análisis de correlaciones | Pruebas de hipótesis básicas | Generación de hipótesis | Reporte de EDA
- **Proyecto final:** "Informe de EDA de un dataset público" — análisis exploratorio completo con visualizaciones y hallazgos.
- **Bibliography:** Healy (2018) "Data Visualization"; Wickham (2014) "Tidy Data".

### DAT-DS-007 Estadística aplicada
- **Nivel:** L2
- **Descripción:** Aplicación de estadística a problemas reales, pruebas de hipótesis, intervalos de confianza, ANOVA, regresión, análisis de supervivencia, no paramétrica.
- **Prerrequisitos:** MAT-STA-002 (obligatorio)
- **Objetivos:** Aplicar técnicas estadísticas a datos reales, interpretar resultados, tomar decisiones basadas en evidencia estadística.
- **Competencias:** Diseñar experimentos, analizar resultados estadísticos, comunicar conclusiones estadísticas.
- **Duración:** 6-8 semanas
- **Módulos:** Pruebas de hipótesis aplicadas | Intervalos de confianza | ANOVA | Regresión aplicada | Análisis de supervivencia | Métodos no paramétricos
- **Proyecto final:** "Análisis de efectividad de un tratamiento" — estudio estadístico completo con datos reales o simulados.
- **Bibliography:** Altman (1999) "Practical Statistics for Medical Research"; Crawley (2012) "Statistics: An Introduction using R".

### DAT-DS-008 SQL para análisis
- **Nivel:** L1
- **Descripción:** Consultas SQL para análisis de datos, JOINs, agregaciones, funciones de ventana, subconsultas, CTEs, optimización de consultas analíticas.
- **Prerrequisitos:** CSC-DBS-002 (obligatorio)
- **Objetivos:** Escribir consultas SQL para análisis, usar funciones de ventana, optimizar consultas, extraer insights de bases de datos.
- **Competencias:** Extraer datos para análisis, crear reportes con SQL, optimizar rendimiento de consultas.
- **Duración:** 3-4 semanas
- **Módulos:** JOINs para análisis | Agrupación y agregación | Funciones de ventana | Subconsultas y CTEs | Optimización de consultas analíticas | Exportación de resultados
- **Proyecto final:** "Reporte de ventas con SQL" — consultas complejas para análisis de negocio.
- **Bibliography:** Fehily (2018) "SQL: Visual QuickStart Guide"; Castro (2012) "SQL: Visual QuickStart Guide".

### DAT-DS-009 Data Mining
- **Nivel:** L2-L3
- **Descripción:** Minería de datos, descubrimiento de patrones, reglas de asociación, clustering, detección de anomalías, evaluación de modelos de minería, aplicaciones en negocios.
- **Prerrequisitos:** DAT-DS-001, IAI-ML-001 (recomendado)
- **Objetivos:** Descubrir patrones en datos, aplicar reglas de asociación, hacer clustering, detectar anomalías, evaluar modelos de minería.
- **Competencias:** Extraer conocimiento de grandes datasets, identificar patrones ocultos, aplicar técnicas de minería a problemas de negocio.
- **Duración:** 6-8 semanas
- **Módulos:** Descubrimiento de patrones | Reglas de asociación | Clustering | Detección de anomalías | Evaluación de modelos de minería | Aplicaciones en negocios
- **Proyecto final:** "Análisis de cesta de compras" — descubrimiento de reglas de asociación en datos de transacciones.
- **Bibliography:** Tan (2005) "Introduction to Data Mining"; Han (2011) "Data Mining: Concepts and Techniques".

### DAT-DE-001 Ingeniería de datos
- **Nivel:** L2
- **Descripción:** Pipelines de datos, ingestión, transformación, carga (ETL), calidad de datos, orquestación, almacenamiento, data lakes, data warehouses.
- **Prerrequisitos:** CSC-DBS-001, CSC-PRO-003 (ambos obligatorios)
- **Objetivos:** Construir pipelines de datos, implementar ETL, garantizar calidad de datos, orquestar procesos, diseñar almacenamiento de datos.
- **Competencias:** Construir infraestructura de datos, automatizar flujos de datos, garantizar confiabilidad de datos.
- **Duración:** 6-8 semanas
- **Módulos:** Pipelines de datos | Ingestión de datos | Transformación | Carga (ETL) | Calidad de datos | Orquestación | Almacenamiento de datos
- **Proyecto final:** "Pipeline de datos para una startup" — arquitectura completa de ingesta y transformación.
- **Bibliography:** Kleppmann (2017) "Designing Data-Intensive Applications"; Moniruzzaman (2012) "Data Engineering".

### DAT-DE-002 ETL y ELT
- **Nivel:** L2
- **Descripción:** Procesos ETL (extraer, transformar, cargar) vs ELT (extraer, cargar, transformar), herramientas de ETL, transformación en destino, orquestación de flujos, monitoreo de pipelines.
- **Prerrequisitos:** DAT-DE-001 (obligatorio)
- **Objetivos:** Implementar procesos ETL y ELT, usar herramientas de orquestación, transformar datos en destino, monitorear pipelines.
- **Competencias:** Diseñar flujos de extracción y carga, automatizar transformaciones, garantizar integridad en pipelines.
- **Duración:** 4-6 semanas
- **Módulos:** ETL vs ELT | Herramientas de ETL | Transformación en destino | Orquestación de flujos | Monitoreo de pipelines | Casos de uso
- **Proyecto final:** "Pipeline ETL de datos de sensores" — extracción, transformación y carga de datos IoT.
- **Bibliography:** Kimball (2008) "The Data Warehouse ETL Toolkit"; Wrembel (2014) "Data Warehouses and OLAP".

### DAT-DE-003 Data Warehousing
- **Nivel:** L2
- **Descripción:** Data warehouses, modelado dimensional (estrella, copo de nieve), tablas de hechos y dimensiones, almacenamiento columnar, optimización de consultas analíticas.
- **Prerrequisitos:** DAT-DE-001 (obligatorio)
- **Objetivos:** Diseñar data warehouses, aplicar modelado dimensional, optimizar consultas analíticas, entender almacenamiento columnar.
- **Competencias:** Diseñar esquemas de data warehouse, optimizar consultas OLAP, gestionar grandes volúmenes de datos analíticos.
- **Duración:** 6-8 semanas
- **Módulos:** Data warehouses | Modelado dimensional | Tablas de hechos y dimensiones | Esquema estrella y copo de nieve | Almacenamiento columnar | Optimización de consultas OLAP
- **Proyecto final:** "Data warehouse de ventas minoristas" — diseño completo con modelado dimensional.
- **Bibliography:** Kimball (2002) "The Data Warehouse Toolkit"; Inmon (2005) "Building the Data Warehouse".

### DAT-DE-004 Big Data
- **Nivel:** L3
- **Descripción:** Big Data, volumen, velocidad, variedad, veracidad, Hadoop, MapReduce, Spark, computación distribuida, almacenamiento distribuido, procesamiento en streaming.
- **Prerrequisitos:** DAT-DE-002, CSC-NET-002 (ambos obligatorios)
- **Objetivos:** Entender conceptos de Big Data, usar Hadoop y Spark, procesar datos distribuidos, trabajar con streaming.
- **Competencias:** Procesar grandes volúmenes de datos, implementar jobs de Spark, diseñar arquitecturas de Big Data.
- **Duración:** 6-8 semanas
- **Módulos:** Conceptos de Big Data | Hadoop y HDFS | MapReduce | Apache Spark | Computación distribuida | Procesamiento en streaming | Aplicaciones de Big Data
- **Proyecto final:** "Análisis de logs de servidor con Spark" — procesamiento distribuido de grandes volúmenes de datos.
- **Bibliography:** White (2012) "Hadoop: The Definitive Guide"; Zaharia (2015) "Spark: The Definitive Guide".

### DAT-DE-005 Apache Spark
- **Nivel:** L3
- **Descripción:** Arquitectura de Spark, RDDs, DataFrames, Spark SQL, Spark Streaming, MLlib, optimización de jobs, despliegue en cluster.
- **Prerrequisitos:** DAT-DE-001, CSC-PRO-003 (ambos obligatorios)
- **Objetivos:** Usar Spark para procesamiento distribuido, trabajar con DataFrames, hacer consultas con Spark SQL, procesar streaming.
- **Competencias:** Desarrollar aplicaciones de Spark, optimizar jobs distribuidos, desplegar en clusters.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura de Spark | RDDs | DataFrames | Spark SQL | Spark Streaming | MLlib | Optimización y despliegue
- **Proyecto final:** "Procesamiento de eventos en tiempo real con Spark Streaming" — pipeline de streaming con agregaciones.
- **Bibliography:** Konwinski (2020) "Learning Spark"; Karau (2017) "High Performance Spark".

### DAT-DE-006 Series temporales
- **Nivel:** L3
- **Descripción:** Análisis de series temporales, estacionalidad, tendencia, modelos ARIMA, predicción, detección de anomalías en series temporales, análisis de frecuencia.
- **Prerrequisitos:** MAT-STA-002, DAT-DS-005 (ambos obligatorios)
- **Objetivos:** Analizar series temporales, identificar tendencia y estacionalidad, ajustar modelos ARIMA, hacer predicciones, detectar anomalías.
- **Competencias:** Modelar datos temporales, pronosticar valores futuros, identificar patrones estacionales.
- **Duración:** 6-8 semanas
- **Módulos:** Estructuras de series temporales | Tendencia y estacionalidad | Modelos ARIMA | Predicción | Detección de anomalías | Análisis de frecuencia
- **Proyecto final:** "Pronóstico de demanda de energía" — modelo de series temporales para predicción de consumo.
- **Bibliography:** Hyndman (2018) "Forecasting: Principles and Practice"; Shumway (2017) "Time Series Analysis and Its Applications".

### DAT-BI-001 Data Governance
- **Nivel:** L2
- **Descripción:** Gobernanza de datos, políticas de datos, calidad de datos, metadatos, linaje de datos, cumplimiento (GDPR, etc.), gestión de datos maestros.
- **Prerrequisitos:** DAT-DE-001 (obligatorio)
- **Objetivos:** Implementar gobernanza de datos, definir políticas, gestionar calidad, asegurar cumplimiento, rastrear linaje de datos.
- **Competencias:** Establecer frameworks de gobernanza, auditar calidad de datos, cumplir regulaciones de privacidad.
- **Duración:** 4-6 semanas
- **Módulos:** Gobernanza de datos | Políticas de datos | Calidad de datos | Metadatos y linaje | Cumplimiento normativo | Gestión de datos maestros
- **Proyecto final:** "Framework de gobernanza de datos para una empresa" — políticas y procedimientos de gobernanza.
- **Bibliography:** Ladley (2019) "Data Governance"; Taylor (2017) "Data Governance: How to Design, Deploy and Sustain an Effective Data Governance Program".

### DAT-BI-002 Business Intelligence
- **Nivel:** L2
- **Descripción:** Inteligencia de negocios, dashboards, reportes, KPIs, OLAP, herramientas de BI (Tableau, Power BI, Looker), análisis de negocio, toma de decisiones basada en datos.
- **Prerrequisitos:** DAT-DS-005, DAT-DS-006 (ambos obligatorios)
- **Objetivos:** Crear dashboards de BI, definir KPIs, usar herramientas de BI, hacer análisis OLAP, apoyar toma de decisiones.
- **Competencias:** Construir informes de negocio, diseñar dashboards ejecutivos, extraer insights para decisiones de negocio.
- **Duración:** 6-8 semanas
- **Módulos:** Inteligencia de negocios | Dashboards y reportes | KPIs | OLAP | Herramientas de BI | Toma de decisiones basada en datos
- **Proyecto final:** "Dashboard ejecutivo de ventas" — dashboard completo con KPIs y drill-down.
- **Bibliography:** Cokins (2008) "Performance Management"; Perdana (2020) "Business Intelligence Guidebook".

### DAT-BI-003 Storytelling con datos
- **Nivel:** L1-L2
- **Descripción:** Comunicación de datos, narrativa con datos, diseño de presentaciones, estructuración de argumentos con datos, visualizaciones persuasivas, comunicación a stakeholders.
- **Prerrequisitos:** DAT-DS-005 (obligatorio)
- **Objetivos:** Contar historias con datos, diseñar presentaciones efectivas, estructurar argumentos basados en evidencia, comunicar a stakeholders.
- **Competencias:** Presentar datos de forma persuasiva, diseñar narrativas con datos, adaptar mensajes a diferentes audiencias.
- **Duración:** 3-4 semanas
- **Módulos:** Narrativa con datos | Diseño de presentaciones | Estructuración de argumentos | Visualizaciones persuasivas | Comunicación a stakeholders | Casos de uso
- **Proyecto final:** "Presentación de datos para dirección ejecutiva" — presentación narrativa con visualizaciones y recomendaciones.
- **Bibliography:** Cole (2015) "Storytelling with Data"; Reynolds (2011) "Presentation Zen".

### DAT-BI-004 Experimentación y análisis causal
- **Nivel:** L3
- **Descripción:** Diseño de experimentos, pruebas A/B, inferencia causal, variables confusoras, métodos de diferencias en diferencias, variables instrumentales, evaluación de impacto.
- **Prerrequisitos:** MAT-STA-002, DAT-DS-007 (ambos obligatorios)
- **Objetivos:** Diseñar experimentos, hacer pruebas A/B, inferir causalidad, controlar confusores, evaluar impacto de intervenciones.
- **Competencias:** Diseñar estudios experimentales y cuasi-experimentales, inferir relaciones causales, evaluar políticas y productos.
- **Duración:** 6-8 semanas
- **Módulos:** Diseño de experimentos | Pruebas A/B | Inferencia causal | Variables confusoras | Diferencias en diferencias | Variables instrumentales | Evaluación de impacto
- **Proyecto final:** "Evaluación de impacto de una función de producto" — experimento A/B con análisis causal.
- **Bibliography:** Imbens (2015) "Causal Inference for Statistics, Social, and Biomedical Sciences"; Kohavi (2020) "Trustworthy Online Controlled Experiments".

---

## 6. Facultad SWE — Ingeniería de Software (23 cursos nuevos)

*(Continuación de los 2 cursos existentes del ZIP: SWE-BAC-001 Backend y SWE-FRO-001 Frontend)*

### SWE-FRO-002 HTML y CSS
- **Nivel:** L0-L1
- **Descripción:** Estructura HTML, semántica, CSS básico, selectores, caja (box model), posicionamiento, flexbox, diseño responsivo básico.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Crear páginas web con HTML semántico, aplicar estilos con CSS, usar flexbox, hacer diseño responsivo básico.
- **Competencias:** Maquetar páginas web, aplicar estilos consistentes, crear sitios que se adapten a pantallas.
- **Duración:** 3-4 semanas
- **Módulos:** HTML semántico | CSS básico | Selectores y caja | Posicionamiento | Flexbox | Diseño responsivo básico
- **Proyecto final:** "Página de presentación personal" — sitio estático con HTML y CSS.
- **Bibliography:** Duckett (2011) "HTML and CSS: Design and Build Websites"; Meyer (2018) "CSS: The Definitive Guide".

### SWE-FRO-003 JavaScript moderno
- **Nivel:** L1
- **Descripción:** JavaScript ES6+, let/const, arrow functions, desestructuración, módulos, promesas, async/await, manejo de errores, manipulación del DOM.
- **Prerrequisitos:** CSC-PRO-006 (obligatorio)
- **Objetivos:** Escribir JavaScript moderno, usar características ES6+, manejar promesas, manipular el DOM, manejar errores.
- **Competencias:** Desarrollar interactividad web moderna, consumir APIs, manejar estado del navegador.
- **Duración:** 4-6 semanas
- **Módulos:** JavaScript ES6+ | Funciones modernas | Módulos | Promesas y async/await | Manipulación del DOM | Manejo de errores
- **Proyecto final:** "Aplicación de clima con API externa" — app que consume una API y muestra datos.
- **Bibliography:** Flanagan (2020) "JavaScript: The Definitive Guide"; Marijn (2018) "Eloquent JavaScript".

### SWE-FRO-004 React
- **Nivel:** L2
- **Descripción:** Componentes de React, JSX, props, estado, hooks (useState, useEffect, useContext), ciclo de vida, routing, gestión de estado básico.
- **Prerrequisitos:** SWE-FRO-003 (obligatorio)
- **Objetivos:** Construir componentes de React, manejar estado con hooks, usar routing, gestionar estado básico, construir SPA.
- **Competencias:** Desarrollar aplicaciones frontend con React, crear interfaces reutilizables, manejar estado de aplicación.
- **Duración:** 6-8 semanas
- **Módulos:** Componentes y JSX | Props y estado | Hooks | Ciclo de vida | Routing | Gestión de estado básica
- **Proyecto final:** "Aplicación de tareas con React" — SPA con CRUD de tareas y routing.
- **Bibliography:** Banks (2020) "Learning React"; Robin (2022) "The Road to React".

### SWE-FRO-005 Next.js
- **Nivel:** L2
- **Descripción:** Next.js, renderizado del lado del servidor (SSR), generación estática (SSG), routing de páginas, API routes, optimización de rendimiento, despliegue en Vercel.
- **Prerrequisitos:** SWE-FRO-004 (obligatorio)
- **Objetivos:** Construir aplicaciones con Next.js, usar SSR y SSG, crear API routes, optimizar rendimiento, desplegar en plataformas serverless.
- **Competencias:** Desarrollar aplicaciones full-stack frontend con Next.js, optimizar SEO y rendimiento, desplegar aplicaciones serverless.
- **Duración:** 4-6 semanas
- **Módulos:** Introducción a Next.js | SSR y SSG | Routing de páginas | API routes | Optimización de rendimiento | Despliegue en Vercel
- **Proyecto final:** "Blog con Next.js" — sitio con renderizado híbrido y API de comentarios.
- **Bibliography:** Sharma (2021) "Next.js Cookwright"; Lucero (2022) "Production-Ready Next.js".

### SWE-FRO-006 Desarrollo frontend avanzado
- **Nivel:** L3
- **Descripción:** Gestión de estado avanzada (Redux, Zustand), rendimiento de React, code splitting, lazy loading, testing de componentes, accesibilidad web (WCAG), PWA.
- **Prerrequisitos:** SWE-FRO-004 (obligatorio)
- **Objetivos:** Gestionar estado complejo, optimizar rendimiento, hacer testing de componentes, asegurar accesibilidad, construir PWA.
- **Competencias:** Desarrollar aplicaciones frontend a escala, optimizar carga y renderizado, asegurar accesibilidad web.
- **Duración:** 6-8 semanas
- **Módulos:** Gestión de estado avanzada | Rendimiento de React | Code splitting y lazy loading | Testing de componentes | Accesibilidad web | PWA
- **Proyecto final:** "Dashboard de analytics avanzado" — aplicación con estado complejo, testing y accesibilidad.
- **Bibliography:** Boduch (2021) "React Projects"; Wade (2021) "Pure React".

### SWE-BAC-002 Node.js
- **Nivel:** L1-L2
- **Descripción:** Entorno de ejecución Node.js, módulos, sistema de archivos, eventos, streams, Express.js, creación de APIs REST básicas, manejo de errores.
- **Prerrequisitos:** CSC-PRO-006 (obligatorio)
- **Objetivos:** Entender Node.js, crear servidores con Express, manejar archivos y streams, construir APIs REST básicas.
- **Competencias:** Desarrollar servidores backend con Node.js, crear APIs REST, manejar operaciones de I/O asíncronas.
- **Duración:** 4-6 semanas
- **Módulos:** Introducción a Node.js | Módulos y sistema de archivos | Eventos y streams | Express.js | APIs REST básicas | Manejo de errores
- **Proyecto final:** "API REST de tareas" — servidor con endpoints CRUD y persistencia simple.
- **Bibliography:** Brown (2018) "Web Development with Node and Express"; Hunter (2012) "Node.js in Action".

### SWE-BAC-003 FastAPI
- **Nivel:** L1-L2
- **Descripción:** FastAPI, Python, creación de APIs REST rápidas, validación de datos con Pydantic, documentación automática (Swagger), manejo de dependencias, pruebas.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Crear APIs con FastAPI, validar datos con Pydantic, documentar automáticamente, probar endpoints.
- **Competencias:** Desarrollar APIs rápidas y tipadas en Python, documentar APIs automáticamente, hacer pruebas de endpoints.
- **Duración:** 3-4 semanas
- **Módulos:** Introducción a FastAPI | Rutas y métodos | Validación con Pydantic | Documentación automática | Dependencias | Pruebas de API
- **Proyecto final:** "API de libros con FastAPI" — API REST con validación y documentación automática.
- **Bibliography:** Kluyver (2021) "FastAPI: Build Python Web Applications"; Ramalho (2022) "FastAPI Essentials".

### SWE-BAC-004 APIs REST
- **Nivel:** L2
- **Descripción:** Principios REST, recursos, métodos HTTP, códigos de estado, autenticación (JWT, OAuth2), versionado de APIs, documentación (OpenAPI/Swagger), pruebas de APIs.
- **Prerrequisitos:** SWE-BAC-002 o SWE-BAC-003 (obligatorio)
- **Objetivos:** Diseñar APIs RESTful, usar métodos HTTP correctamente, autenticar con JWT/OAuth2, documentar con OpenAPI, probar APIs.
- **Competencias:** Diseñar APIs web profesionales, implementar autenticación, documentar y probar APIs.
- **Duración:** 4-6 semanas
- **Módulos:** Principios REST | Recursos y métodos HTTP | Códigos de estado | Autenticación (JWT, OAuth2) | Versionado de APIs | Documentación OpenAPI
- **Proyecto final:** "API REST de comercio electrónico" — API completa con autenticación y documentación.
- **Bibliography:** Richardson (2013) "RESTful Web APIs"; Feldman (2018) "Designing Web APIs".

### SWE-BAC-005 Desarrollo backend avanzado
- **Nivel:** L3
- **Descripción:** Arquitectura de microservicios, colas de mensajes, workers, tareas programadas, caché (Redis), optimización de consultas de BD, monitoreo de backend, logging estructurado.
- **Prerrequisitos:** SWE-BAC-004 (obligatorio)
- **Objetivos:** Diseñar arquitecturas de backend escalables, usar colas de mensajes, implementar caché, monitorear servicios, hacer logging estructurado.
- **Competencias:** Desarrollar backend a escala, optimizar consultas y rendimiento, operar servicios en producción.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura de microservicios | Colas de mensajes | Workers y tareas programadas | Caché (Redis) | Optimización de consultas | Monitoreo y logging
- **Proyecto final:** "Sistema de procesamiento de pagos" — backend con colas, caché y monitoreo.
- **Bibliography:** Newman (2015) "Building Microservices"; Richardson (2018) "Microservices Patterns".

### SWE-BAC-006 GraphQL
- **Nivel:** L2
- **Descripción:** GraphQL, esquema, tipos, consultas, mutaciones, suscripciones, resolvers, Apollo Client/Server, comparación con REST, caché en GraphQL.
- **Prerrequisitos:** SWE-BAC-004 (obligatorio)
- **Objetivos:** Diseñar esquemas GraphQL, escribir consultas y mutaciones, implementar resolvers, usar Apollo, comparar con REST.
- **Competencias:** Desarrollar APIs con GraphQL, consultar datos de forma eficiente, integrar con frontend.
- **Duración:** 4-6 semanas
- **Módulos:** Introducción a GraphQL | Esquema y tipos | Consultas y mutaciones | Resolvers | Apollo Client/Server | Comparación con REST
- **Proyecto final:** "API GraphQL para una red social" — esquema completo con consultas, mutaciones y suscripciones.
- **Bibliography:** Road (2019) "The GraphQL Guide"; Mecia (2019) "Production Ready GraphQL".

### SWE-FUL-001 Microservicios
- **Nivel:** L3
- **Descripción:** Arquitectura de microservicios, descomposición de sistemas, comunicación entre servicios, descubrimiento de servicios, puertas de enlace (API Gateway), patrones de microservicios, desafíos operativos.
- **Prerrequisitos:** SWE-BAC-004, SWE-FRO-004 (ambos obligatorios)
- **Objetivos:** Diseñar arquitecturas de microservicios, implementar comunicación entre servicios, usar API Gateway, manejar desafíos operativos.
- **Competencias:** Diseñar sistemas distribuidos de servicios, implementar comunicación inter-servicio, gestionar complejidad operativa.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura de microservicios | Descomposición de sistemas | Comunicación entre servicios | Descubrimiento de servicios | API Gateway | Patrones de microservicios
- **Proyecto final:** "Sistema de comercio electrónico con microservicios" — arquitectura con múltiples servicios independientes.
- **Bibliography:** Newman (2015) "Building Microservices"; Richardson (2018) "Microservices Patterns".

### SWE-FUL-002 Desarrollo full-stack
- **Nivel:** L3
- **Descripción:** Integración frontend y backend, autenticación end-to-end, despliegue de aplicaciones full-stack, variables de entorno, CI/CD para full-stack, monitoreo de aplicación completa.
- **Prerrequisitos:** SWE-FRO-004, SWE-BAC-004 (ambos obligatorios)
- **Objetivos:** Integrar frontend y backend, implementar autenticación completa, desplegar aplicaciones full-stack, configurar CI/CD.
- **Competencias:** Desarrollar aplicaciones web completas, desplegar en producción, operar aplicaciones full-stack.
- **Duración:** 6-8 semanas
- **Módulos:** Integración frontend-backend | Autenticación end-to-end | Despliegue de aplicaciones full-stack | Variables de entorno | CI/CD para full-stack | Monitoreo de aplicación completa
- **Proyecto final:** "Aplicación full-stack de gestión de proyectos" — aplicación completa desplegada en producción.
- **Bibliography:** Semmy (2020) "Full-Stack React Projects"; Hoang (2021) "Full-Stack Vue.js 2".

### SWE-FUL-003 Arquitectura de software
- **Nivel:** L3
- **Descripción:** Patrones de arquitectura (capas, hexagonal, limpia, basada en eventos), principios de diseño, trade-offs de arquitectura, documentación de arquitectura, evaluación de arquitecturas.
- **Prerrequisitos:** SWE-FUL-001 (obligatorio)
- **Objetivos:** Aplicar patrones de arquitectura, documentar arquitecturas, evaluar trade-offs, diseñar sistemas a escala.
- **Competencias:** Diseñar arquitecturas de software complejas, documentar decisiones de arquitectura, evaluar diseños.
- **Duración:** 6-8 semanas
- **Módulos:** Patrones de arquitectura | Principios de diseño | Trade-offs de arquitectura | Documentación de arquitectura | Evaluación de arquitecturas | Casos de estudio
- **Proyecto final:** "Documento de arquitectura de sistema empresarial" — diseño y documentación completa.
- **Bibliography:** Richards (2020) "Fundamentals of Software Architecture"; Bass (2012) "Software Architecture in Practice".

### SWE-FUL-004 Diseño de sistemas
- **Nivel:** L3
- **Descripción:** Diseño de sistemas a escala, escalabilidad, disponibilidad, consistencia, particionamiento, caché, balanceo de carga, diseño de APIs a escala, estudios de caso (Twitter, Uber, Netflix).
- **Prerrequisitos:** SWE-FUL-002 (obligatorio)
- **Objetivos:** Diseñar sistemas escalables, aplicar principios de escalabilidad, disponibilidad y consistencia, diseñar balanceo de carga y caché.
- **Competencias:** Diseñar sistemas que soporten millones de usuarios, tomar decisiones de arquitectura bajo restricciones, analizar estudios de caso.
- **Duración:** 6-8 semanas
- **Módulos:** Escalabilidad | Disponibilidad y consistencia | Particionamiento | Caché | Balanceo de carga | Estudios de caso
- **Proyecto final:** "Diseño de sistema tipo Twitter" — documento de diseño completo con diagramas y justificaciones.
- **Bibliography:** Xu (2021) "System Design Interview"; Lee (2022) "Designing Data-Intensive Applications" (capítulos de diseño de sistemas).

### SWE-TST-001 Testing de software
- **Nivel:** L2
- **Descripción:** Tipos de pruebas (unidad, integración, sistema, aceptación), TDD, BDD, frameworks de prueba (Jest, pytest, JUnit), mocks, cobertura de pruebas, pruebas de rendimiento.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Escribir pruebas de unidad y integración, aplicar TDD/BDD, usar frameworks de prueba, hacer mocks, medir cobertura.
- **Competencias:** Desarrollar software con pruebas automatizadas, garantizar calidad de código, medir efectividad de pruebas.
- **Duración:** 4-6 semanas
- **Módulos:** Tipos de pruebas | TDD y BDD | Frameworks de prueba | Mocks y stubs | Cobertura de pruebas | Pruebas de rendimiento
- **Proyecto final:** "Suite de pruebas para una aplicación completa" — pruebas de unidad, integración y sistema con cobertura > 80%.
- **Bibliography:** Beck (2003) "Test Driven Development"; Meszaros (2007) "xUnit Test Patterns".

### SWE-TST-002 Git y GitHub
- **Nivel:** L0-L1
- **Descripción:** Control de versiones con Git, repositorios, commits, ramas, merge, rebase, resolución de conflictos, GitHub, pull requests, issues, collaboration.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Usar Git para control de versiones, colaborar con GitHub, hacer pull requests, resolver conflictos, gestionar issues.
- **Competencias:** Gestionar código fuente con versiones, colaborar en equipos de desarrollo, contribuir a proyectos open source.
- **Duración:** 2-3 semanas
- **Módulos:** Introducción a Git | Repositorios y commits | Ramas y merge | Rebase y conflictos | GitHub y colaboración | Pull requests e issues
- **Proyecto final:** "Contribución a un proyecto open source" — fork, mejora y pull request en un repositorio real.
- **Bibliography:** Chacon (2014) "Pro Git"; Loeliger (2012) "Version Control with Git".

### SWE-DEV-001 Docker y contenedores
- **Nivel:** L2
- **Descripción:** Contenedores, Docker, imágenes, contenedores, Dockerfile, docker-compose, registros de imágenes, orquestación básica, mejores prácticas de contenedores.
- **Prerrequisitos:** CSC-OPS-001 (recomendado)
- **Objetivos:** Crear imágenes de Docker, ejecutar contenedores, usar docker-compose, gestionar registros, aplicar mejores prácticas.
- **Competencias:** Containerizar aplicaciones, desplegar con contenedores, gestionar entornos de desarrollo y producción consistentes.
- **Duración:** 3-4 semanas
- **Módulos:** Introducción a contenedores | Docker imágenes y contenedores | Dockerfile | Docker-compose | Registros de imágenes | Mejores prácticas
- **Proyecto final:** "Containerización de una aplicación full-stack" — Dockerfile y docker-compose para app completa.
- **Bibliography:** Kane (2015) "Docker: Up and Running"; Merkel (2014) "Docker: lightweight Linux containers".

### SWE-DEV-002 CI/CD
- **Nivel:** L2
- **Descripción:** Integración continua, despliegue continuo, pipelines de CI/CD, GitHub Actions, GitLab CI, Jenkins, pruebas automáticas, despliegue automatizado, rollback.
- **Prerrequisitos:** SWE-DEV-001, SWE-TST-001 (ambos obligatorios)
- **Objetivos:** Configurar pipelines de CI/CD, automatizar pruebas y despliegue, usar GitHub Actions/GitLab CI, hacer rollback.
- **Competencias:** Automatizar entrega de software, implementar pruebas continuas, desplegar aplicaciones de forma segura.
- **Duración:** 4-6 semanas
- **Módulos:** CI/CD fundamentales | Pipelines de CI/CD | GitHub Actions | GitLab CI | Jenkins | Pruebas automáticas y despliegue | Rollback
- **Proyecto final:** "Pipeline CI/CD para una aplicación" — configuración completa de integración y despliegue continuo.
- **Bibliography:** Humble (2010) "Continuous Delivery"; Forsgren (2018) "Accelerate".

### SWE-DEV-003 Cloud Computing
- **Nivel:** L2-L3
- **Descripción:** Computación en la nube, IaaS, PaaS, SaaS, AWS/Azure/GCP, máquinas virtuales, contenedores en la nube, funciones sin servidor (serverless), almacenamiento en la nube, bases de datos gestionadas.
- **Prerrequisitos:** SWE-DEV-001, CSC-NET-001 (ambos obligatorios)
- **Objetivos:** Entender modelos de nube, desplegar en AWS/Azure/GCP, usar servicios gestionados, implementar serverless, gestionar almacenamiento en la nube.
- **Competencias:** Desplegar aplicaciones en la nube, usar servicios de nube gestionados, optimizar costos de nube.
- **Duración:** 6-8 semanas
- **Módulos:** Computación en la nube | IaaS, PaaS, SaaS | Proveedores de nube | Máquinas virtuales y contenedores | Serverless | Almacenamiento y bases de datos en la nube
- **Proyecto final:** "Despliegue de aplicación en AWS" — aplicación completa desplegada en la nube con servicios gestionados.
- **Bibliography:** Krutz (2018) "Cloud Security"; Haley (2020) "Cloud Computing: Concepts, Technology & Architecture".

### SWE-DEV-004 DevOps
- **Nivel:** L3
- **Descripción:** Cultura DevOps, infraestructura como código (Terraform), configuración management (Ansible), monitoreo, observabilidad, incident response, post-mortems, cultura de blameless.
- **Prerrequisitos:** SWE-DEV-002, SWE-DEV-003 (ambos obligatorios)
- **Objetivos:** Implementar infraestructura como código, configurar monitoreo y observabilidad, manejar incidentes, aplicar cultura DevOps.
- **Competencias:** Gestionar infraestructura como código, operar sistemas en producción, responder a incidentes de forma efectiva.
- **Duración:** 6-8 semanas
- **Módulos:** Cultura DevOps | Infraestructura como código (Terraform) | Gestión de configuración (Ansible) | Monitoreo y observabilidad | Incident response | Post-mortems y cultura blameless
- **Proyecto final:** "Infraestructura como código para una aplicación" — Terraform + Ansible + monitoreo completo.
- **Bibliography:** Kim (2014) "The Phoenix Project"; Davis (2016) "Effective DevOps".

### SWE-DEV-005 Observabilidad y monitoreo
- **Nivel:** L3
- **Descripción:** Observabilidad vs monitoreo, métricas, logging, tracing distribuido, alertas, dashboards operativos, SLOs/SLIs, análisis de incidentes.
- **Prerrequisitos:** SWE-DEV-004 (obligatorio)
- **Objetivos:** Implementar observabilidad, recolectar métricas y logs, hacer tracing distribuido, definir SLOs/SLIs, crear dashboards operativos.
- **Competencias:** Operar sistemas con observabilidad completa, diagnosticar problemas en producción, definir objetivos de nivel de servicio.
- **Duración:** 4-6 semanas
- **Módulos:** Observabilidad vs monitoreo | Métricas | Logging | Tracing distribuido | Alertas | SLOs/SLIs | Dashboards operativos
- **Proyecto final:** "Sistema de observabilidad completo" — métricas, logs, tracing y alertas para una aplicación.
- **Bibliography:** Rodriguez (2018) "Observability Engineering"; Sutton (2016) "Site Reliability Engineering".

### SWE-MOB-001 Desarrollo de aplicaciones móviles
- **Nivel:** L2
- **Descripción:** Arquitectura de aplicaciones móviles, ciclo de vida, interfaces de usuario, almacenamiento local, APIs REST desde móvil, despliegue a tiendas, Flutter o React Native.
- **Prerrequisitos:** CSC-PRO-006, SWE-FRO-004 (ambos obligatorios)
- **Objetivos:** Desarrollar aplicaciones móviles, gestionar ciclo de vida, consumir APIs, desplegar a tiendas de aplicaciones.
- **Competencias:** Crear aplicaciones móviles funcionales, integrar con backend, publicar aplicaciones.
- **Duración:** 6-8 semanas
- **Módulos:** Arquitectura móvil | Ciclo de vida | Interfaces de usuario | Almacenamiento local | APIs desde móvil | Despliegue a tiendas
- **Proyecto final:** "Aplicación móvil de tareas con sincronización" — app completa con backend y despliegue.
- **Bibliography:** Griffiths (2021) "Head First Flutter"; Agarwal (2020) "React Native in Action".

### SWE-GAM-001 Desarrollo de videojuegos
- **Nivel:** L2
- **Descripción:** Motores de juegos (Unity o Godot), ciclo de juego, física, renderizado 2D/3D, entrada de usuario, sonido, publicación de juegos, diseño de niveles.
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Desarrollar videojuegos simples, usar motores de juegos, implementar física y renderizado, publicar juegos.
- **Competencias:** Crear videojuegos funcionales, integrar activos multimedia, desplegar juegos en múltiples plataformas.
- **Duración:** 6-8 semanas
- **Módulos:** Motores de juegos | Ciclo de juego | Física | Renderizado 2D/3D | Entrada de usuario | Sonido | Publicación de juegos
- **Proyecto final:** "Videojuego de plataformas 2D" — juego completo con niveles, física y sonido.
- **Bibliography:** Schell (2008) "The Art of Game Design"; Tånnander (2020) "Godot Engine Game Development Projects".

---

## 7. Facultad SEC — Ciberseguridad (19 cursos nuevos)

*(Continuación de los 2 cursos existentes del ZIP: SEC-GEN-001 Ciberseguridad y SEC-APP-001 Seguridad web)*

### SEC-GEN-002 Redes para ciberseguridad
- **Nivel:** L1-L2
- **Descripción:** Protocolos de red desde perspectiva de seguridad, TCP/IP, puertos, servicios, topologías, dispositivos de red, análisis de tráfico con Wireshark, detección de anomalías en red.
- **Prerrequisitos:** CSC-NET-001 (obligatorio)
- **Objetivos:** Analizar tráfico de red, identificar puertos y servicios, usar Wireshark, detectar anomalías en red.
- **Competencias:** Realizar análisis de tráfico, identificar vulnerabilidades de red, diagnosticar incidentes de red.
- **Duración:** 4-6 semanas
- **Módulos:** Protocolos de red y seguridad | Puertos y servicios | Topologías y dispositivos | Análisis de tráfico con Wireshark | Detección de anomalías en red
- **Proyecto final:** "Análisis forense de tráfico de red" — captura y análisis de paquetes con identificación de actividad sospechosa.
- **Bibliography:** Sanders (2017) "Practical Packet Analysis"; Bejtlich (2013) "The Practice of Network Security Monitoring".

### SEC-GEN-003 Linux para seguridad
- **Nivel:** L1
- **Descripción:** Linux desde perspectiva de seguridad, permisos de archivos, usuarios y grupos, SSH, cortafuegos (iptables, nftables), servicios, hardening básico de Linux, auditoría de logs.
- **Prerrequisitos:** CSC-OPS-001 (recomendado)
- **Objetivos:** Gestionar permisos y usuarios en Linux, configurar SSH, aplicar cortafuegos, hacer hardening básico, auditar logs.
- **Competencias:** Asegurar sistemas Linux, gestionar accesos, detectar actividades sospechosas en logs.
- **Duración:** 3-4 semanas
- **Módulos:** Linux y seguridad | Permisos y usuarios | SSH | Cortafuegos (iptables, nftables) | Servicios y hardening | Auditoría de logs
- **Proyecto final:** "Hardening de un servidor Linux" — configuración segura de un servidor Linux básico.
- **Bibliography:** Donald (2018) "Linux Basics for Hackers"; Umbach (2017) "Linux Hardening in Hostile Networks".

### SEC-GEN-004 Criptografía
- **Nivel:** L2
- **Descripción:** Criptografía simétrica y asimétrica, funciones hash, firmas digitales, PKI, certificados, protocolos criptográficos (TLS/SSL), ataques criptográficos, mejores prácticas.
- **Prerrequisitos:** MAT-ALG-002, MAT-NUM-001 (recomendado)
- **Objetivos:** Entender criptografía simétrica y asimétrica, usar funciones hash y firmas digitales, entender PKI, configurar TLS/SSL.
- **Competencias:** Implementar cifrado básico, gestionar certificados, asegurar comunicaciones con criptografía.
- **Duración:** 6-8 semanas
- **Módulos:** Criptografía simétrica | Criptografía asimétrica | Funciones hash | Firmas digitales | PKI y certificados | Protocolos TLS/SSL | Ataques criptográficos
- **Proyecto final:** "Sistema de cifrado de archivos" — implementación de cifrado simétrico y asimétrico para protección de archivos.
- **Bibliography:** Stallings (2017) "Cryptography and Network Security"; Paar (2010) "Understanding Cryptography".

### SEC-GEN-005 Seguridad de sistemas operativos
- **Nivel:** L2
- **Descripción:** Seguridad de Windows y Linux, control de acceso, permisos, registro (Windows Registry), políticas de grupo, actualizaciones, antivirus, EDR, sandboxing, contenedores seguros.
- **Prerrequisitos:** SEC-GEN-003, CSC-OPS-001 (ambos obligatorios)
- **Objetivos:** Asegurar sistemas operativos Windows y Linux, gestionar control de acceso, aplicar políticas de seguridad, usar herramientas EDR.
- **Competencias:** Endurecer sistemas operativos, gestionar accesos y permisos, detectar y responder amenazas en endpoints.
- **Duración:** 6-8 semanas
- **Módulos:** Seguridad de Windows | Seguridad de Linux | Control de acceso y permisos | Políticas de seguridad | Actualizaciones y parches | Antivirus y EDR | Sandboxing y contenedores seguros
- **Proyecto final:** "Endurecimiento de endpoints corporativos" — configuración de seguridad para estaciones de trabajo y servidores.
- **Bibliography:** Yokota (2020) "Windows Security Monitoring"; Dusik (2018) "Linux Hardening in Hostile Networks".

### SEC-GEN-006 Seguridad de redes
- **Nivel:** L2
- **Descripción:** Firewalls, IDS/IPS, VPN, segmentación de redes, DMZ, NAC, seguridad inalámbrica, análisis de vulnerabilidades de red, herramientas de escaneo (Nmap, Nessus).
- **Prerrequisitos:** SEC-GEN-002 (obligatorio)
- **Objetivos:** Configurar firewalls, usar IDS/IPS, implementar VPN, segmentar redes, escanear vulnerabilidades de red.
- **Competencias:** Diseñar arquitecturas de red seguras, configurar perímetros de seguridad, realizar escaneos de vulnerabilidades.
- **Duración:** 6-8 semanas
- **Módulos:** Firewalls | IDS/IPS | VPN | Segmentación de redes y DMZ | NAC | Seguridad inalámbrica | Escaneo de vulnerabilidades de red
- **Proyecto final:** "Diseño de red segura para una empresa" — arquitectura de red con firewalls, DMZ y segmentación.
- **Bibliography:** Wasserman (2014) "Network Security: A Beginner's Guide"; Foster (2014) "Network Security Assessment".

### SEC-GEN-007 Ethical Hacking
- **Nivel:** L2-L3
- **Descripción:** Hacking ético, fases de un test de penetración, reconocimiento, escaneo, enumeración, explotación, post-explotación, reportes, marcos legales y éticos, laboratorios autorizados.
- **Prerrequisitos:** SEC-GEN-006 (obligatorio)
- **Objetivos:** Realizar hacking ético siguiendo metodología, usar herramientas de reconocimiento y explotación, escribir reportes de seguridad, respetar marcos legales.
- **Competencias:** Conducir pruebas de penetración autorizadas, identificar vulnerabilidades, comunicar hallazgos de seguridad.
- **Duración:** 6-8 semanas
- **Módulos:** Hacking ético y legalidad | Fases de pentesting | Reconocimiento | Escaneo y enumeración | Explotación | Post-explotación | Reportes de seguridad
- **Proyecto final:** "Test de penetración autorizado a una aplicación de prueba" — pentest completo en entorno de laboratorio.
- **Bibliography:** Engebretson (2013) "The Basics of Hacking and Penetration Testing"; Patrick (2013) "Penetration Testing: A Hands-On Introduction to Hacking".

### SEC-GEN-008 Pentesting
- **Nivel:** L3
- **Descripción:** Pruebas de penetración avanzadas, redes, aplicaciones web, sistemas operativos, redes inalámbricas, ingeniería social, escalación de privilegios, movimiento lateral, reportes ejecutivos.
- **Prerrequisitos:** SEC-GEN-007 (obligatorio)
- **Objetivos:** Realizar pentesting avanzado, escalar privilegios, moverse lateralmente, aplicar ingeniería social, escribir reportes ejecutivos.
- **Competencias:** Conducir pentests complejos, evadir controles de seguridad, comunicar riesgos a dirección ejecutiva.
- **Duración:** 6-8 semanas
- **Módulos:** Pentesting avanzado | Redes y sistemas | Aplicaciones web | Redes inalámbricas | Ingeniería social | Escalación de privilegios | Movimiento lateral | Reportes ejecutivos
- **Proyecto final:** "Pentest completo a una infraestructura simulada" — prueba de penetración integral con reporte ejecutivo.
- **Bibliography:** Whitaker (2014) "Penetration Testing: A Hands-On Introduction to Hacking"; OWASP (2023) "OWASP Testing Guide".

### SEC-GEN-009 Análisis de malware
- **Nivel:** L3
- **Descripción:** Tipos de malware, análisis estático, análisis dinámico, ingeniería inversa básica, sandboxing, detección de malware, respuesta ante incidentes de malware, herramientas de análisis (IDA Pro, Ghidra, Wireshark).
- **Prerrequisitos:** SEC-GEN-003, CSC-PRO-002 (ambos obligatorios)
- **Objetivos:** Analizar malware estática y dinámicamente, hacer ingeniería inversa básica, usar sandboxing, detectar malware, responder incidentes.
- **Competencias:** Analizar muestras de malware, entender comportamiento malicioso, desarrollar firmas de detección.
- **Duración:** 6-8 semanas
- **Módulos:** Tipos de malware | Análisis estático | Análisis dinámico | Ingeniería inversa básica | Sandboxing | Detección de malware | Respuesta ante incidentes de malware
- **Proyecto final:** "Análisis de una muestra de malware" — análisis completo de una muestra en entorno aislado.
- **Bibliography:** Sikorski (2012) "Practical Malware Analysis"; Honan (2015) "The Art of Memory Forensics".

### SEC-GEN-010 Forense digital
- **Nivel:** L3
- **Descripción:** Forense digital, adquisición de evidencia, cadena de custodia, análisis de sistemas de archivos, recuperación de archivos borrados, análisis de memoria, forense de redes, herramientas forense (Autopsy, FTK).
- **Prerrequisitos:** SEC-GEN-003 (obligatorio)
- **Objetivos:** Adquirir evidencia digital, mantener cadena de custodia, analizar sistemas de archivos, recuperar archivos, hacer forense de memoria y red.
- **Competencias:** Realizar investigaciones forenses digitales, preservar evidencia, presentar hallazgos forenses.
- **Duración:** 6-8 semanas
- **Módulos:** Forense digital y cadena de custodia | Adquisición de evidencia | Análisis de sistemas de archivos | Recuperación de archivos | Análisis de memoria | Forense de redes | Herramientas forense
- **Proyecto final:** "Investigación forense simulada" — adquisición y análisis de evidencia digital en un escenario simulado.
- **Bibliography:** Carrier (2005) "File System Forensic Analysis"; Kent (2006) "Guide to Integrating Forensic Techniques into Incident Response".

### SEC-GEN-011 SOC y Blue Team
- **Nivel:** L2-L3
- **Descripción:** Centro de operaciones de seguridad (SOC), Blue Team, monitoreo de seguridad, SIEM, respuesta a incidentes, threat hunting, inteligencia de amenazas, playbooks de respuesta.
- **Prerrequisitos:** SEC-GEN-006, SEC-GEN-010 (ambos obligatorios)
- **Objetivos:** Operar un SOC, usar SIEM, hacer threat hunting, responder incidentes, usar inteligencia de amenazas, crear playbooks.
- **Competencias:** Monitorear seguridad de forma continua, detectar y responder incidentes, hacer búsqueda proactiva de amenazas.
- **Duración:** 6-8 semanas
- **Módulos:** SOC y Blue Team | Monitoreo de seguridad | SIEM | Respuesta a incidentes | Threat hunting | Inteligencia de amenazas | Playbooks de respuesta
- **Proyecto final:** "Operación de SOC simulada" — detección y respuesta a incidentes en un entorno de laboratorio.
- **Bibliography:** Ondrej (2019) "The Practice of Network Security Monitoring"; Scarfone (2012) "Guide to Security Information and Event Management".

### SEC-GEN-012 Red Team
- **Nivel:** L3
- **Descripción:** Red Team, simulación de adversarios, tacticas, técnicas y procedimientos (TTPs), frameworks MITRE ATT&CK, operaciones de equipo rojo, ejercicios de equipo púrpura, reporte de hallazgos.
- **Prerrequisitos:** SEC-GEN-008 (obligatorio)
- **Objetivos:** Realizar operaciones de Red Team, usar frameworks MITRE ATT&CK, simular adversarios, hacer ejercicios de equipo púrpura.
- **Competencias:** Simular ataques realistas, evaluar defensas de seguridad, mejorar postura de seguridad mediante ejercicios ofensivos autorizados.
- **Duración:** 6-8 semanas
- **Módulos:** Red Team y simulación de adversarios | TTPs y MITRE ATT&CK | Operaciones de equipo rojo | Ejercicios de equipo púrpura | Reporte de hallazgos ofensivos | Ética y legalidad en Red Team
- **Proyecto final:** "Ejercicio de Red Team autorizado" — simulación de ataque con reporte de hallazgos y recomendaciones.
- **Bibliography:** Weaver (2020) "Red Team Development and Operations"; Mitre (2023) "MITRE ATT&CK Framework".

### SEC-GEN-013 Respuesta a incidentes
- **Nivel:** L2-L3
- **Descripción:** Ciclo de vida de respuesta a incidentes, preparación, detección y análisis, contención, erradicación, recuperación, lecciones aprendidas, plan de respuesta a incidentes, comunicación durante incidentes.
- **Prerrequisitos:** SEC-GEN-011 (obligatorio)
- **Objetivos:** Implementar ciclo de respuesta a incidentes, preparar planes de respuesta, detectar y analizar incidentes, contener y erradicar amenazas, recuperar sistemas.
- **Competencias:** Gestionar incidentes de seguridad, coordenar respuesta, comunicar durante crisis, aprender de incidentes.
- **Duración:** 4-6 semanas
- **Módulos:** Ciclo de vida de respuesta a incidentes | Preparación | Detección y análisis | Contención | Erradicación y recuperación | Lecciones aprendidas | Plan de respuesta a incidentes
- **Proyecto final:** "Plan de respuesta a incidentes para una empresa" — documento completo con procedimientos y comunicación.
- **Bibliography:** Tame (2016) "Incident Response & Computer Forensics"; NIST (2012) "Computer Security Incident Handling Guide".

### SEC-GEN-014 Cloud Security
- **Nivel:** L2-L3
- **Descripción:** Seguridad en la nube, modelo de responsabilidad compartida, IAM en la nube, seguridad de contenedores en la nube, almacenamiento seguro en la nube, cumplimiento en la nube, herramientas de seguridad de nube (CSPM, CWPP).
- **Prerrequisitos:** SWE-DEV-003, SEC-GEN-006 (ambos obligatorios)
- **Objetivos:** Asegurar entornos de nube, gestionar IAM en la nube, asegurar contenedores y almacenamiento, cumplir normativa en la nube.
- **Competencias:** Diseñar arquitecturas de nube seguras, gestionar accesos en la nube, proteger datos en entornos cloud.
- **Duración:** 6-8 semanas
- **Módulos:** Seguridad en la nube | Modelo de responsabilidad compartida | IAM en la nube | Seguridad de contenedores en la nube | Almacenamiento seguro en la nube | Cumplimiento en la nube | Herramientas CSPM y CWPP
- **Proyecto final:** "Arquitectura de nube segura" — diseño de entorno cloud con controles de seguridad.
- **Bibliography:** NIST (2021) "Cloud Computing Security"; CSA (2020) "Cloud Controls Matrix".

### SEC-GEN-015 DevSecOps
- **Nivel:** L3
- **Descripción:** DevSecOps, seguridad en CI/CD, escaneo de dependencias, análisis estático de código (SAST), análisis dinámico (DAST), seguridad de contenedores en pipelines, políticas de seguridad como código.
- **Prerrequisitos:** SWE-DEV-004, SEC-GEN-009 (ambos obligatorios)
- **Objetivos:** Integrar seguridad en pipelines de CI/CD, hacer escaneo de dependencias, aplicar SAST/DAST, asegurar contenedores en pipelines.
- **Competencias:** Implementar seguridad continua en desarrollo, escanear vulnerabilidades en código y dependencias, asegurar entrega de software.
- **Duración:** 6-8 semanas
- **Módulos:** DevSecOps fundamentales | Seguridad en CI/CD | Escaneo de dependencias | SAST y DAST | Seguridad de contenedores en pipelines | Seguridad como código
- **Proyecto final:** "Pipeline DevSecOps completo" — integración de seguridad en CI/CD con escaneo y análisis.
- **Bibliography:** Hirsch (2021) "DevSecOps: A Comprehensive Guide"; Stewart (2020) "Practical DevSecOps".

### SEC-GEN-016 Gestión de riesgos
- **Nivel:** L2
- **Descripción:** Gestión de riesgos de ciberseguridad, identificación de activos, evaluación de riesgos, matriz de riesgos, mitigación, transferencia, aceptación, evitación, marcos de riesgo (NIST, ISO 27005).
- **Prerrequisitos:** SEC-GEN-001 (obligatorio)
- **Objetivos:** Identificar activos, evaluar riesgos, crear matriz de riesgos, aplicar estrategias de mitigación, usar marcos de riesgo.
- **Competencias:** Gestionar riesgos de seguridad, priorizar mitigaciones, comunicar riesgos a la dirección.
- **Duración:** 4-6 semanas
- **Módulos:** Gestión de riesgos de ciberseguridad | Identificación de activos | Evaluación de riesgos | Matriz de riesgos | Mitigación y estrategias | Marcos de riesgo (NIST, ISO 27005)
- **Proyecto final:** "Evaluación de riesgos de ciberseguridad para una PYME" — matriz de riesgos y plan de mitigación.
- **Bibliography:** NIST (2012) "Guide for Conducting Risk Assessments"; ISO (2018) "ISO 27005".

### SEC-GEN-017 Gobierno y cumplimiento
- **Nivel:** L2
- **Descripción:** Gobierno de TI, cumplimiento normativo, marcos (ISO 27001, NIST CSF, SOC2, PCI-DSS, GDPR), auditoría de seguridad, controles de seguridad, documentación de cumplimiento.
- **Prerrequisitos:** SEC-GEN-016 (obligatorio)
- **Objetivos:** Implementar gobierno de TI, aplicar marcos de cumplimiento, hacer auditoría de seguridad, documentar controles, asegurar cumplimiento normativo.
- **Competencias:** Gestionar cumplimiento de seguridad, aplicar marcos internacionales, preparar organizaciones para auditorías.
- **Duración:** 4-6 semanas
- **Módulos:** Gobierno de TI | Marcos de cumplimiento (ISO 27001, NIST CSF, SOC2, PCI-DSS, GDPR) | Auditoría de seguridad | Controles de seguridad | Documentación de cumplimiento
- **Proyecto final:** "Plan de cumplimiento ISO 27001" — documento de alcances y controles para certificación.
- **Bibliography:** ISO (2022) "ISO/IEC 27001"; NIST (2020) "NIST Cybersecurity Framework".

### SEC-APP-002 OWASP y vulnerabilidades
- **Nivel:** L2
- **Descripción:** OWASP Top 10, inyección SQL, XSS, CSRF, autenticación rota, exposición de datos sensibles, vulnerabilidades comunes de aplicaciones web, mitigación.
- **Prerrequisitos:** SEC-APP-001 (obligatorio)
- **Objetivos:** Identificar vulnerabilidades OWASP Top 10, explicar inyección SQL, XSS, CSRF, aplicar mitigaciones.
- **Competencias:** Auditar aplicaciones web para vulnerabilidades comunes, proponer correcciones, implementar controles de seguridad.
- **Duración:** 4-6 semanas
- **Módulos:** OWASP Top 10 | Inyección SQL | XSS | CSRF | Autenticación rota | Exposición de datos sensibles | Mitigación de vulnerabilidades
- **Proyecto final:** "Auditoría OWASP de una aplicación web" — análisis de vulnerabilidades y reporte con mitigaciones.
- **Bibliography:** OWASP (2023) "OWASP Top 10"; Dafoulas (2021) "Web Application Security".

### SEC-APP-003 Seguridad de APIs
- **Nivel:** L2
- **Descripción:** Seguridad de APIs REST y GraphQL, autenticación y autorización de APIs, rate limiting, validación de entrada, protección contra inyección, cifrado de tráfico (TLS), documentación segura de APIs.
- **Prerrequisitos:** SWE-BAC-004, SEC-APP-001 (ambos obligatorios)
- **Objetivos:** Asegurar APIs, implementar autenticación y autorización, aplicar rate limiting, validar entrada, cifrar tráfico.
- **Competencias:** Proteger APIs contra ataques comunes, implementar controles de acceso, documentar APIs de forma segura.
- **Duración:** 4-6 semanas
- **Módulos:** Seguridad de APIs REST y GraphQL | Autenticación y autorización de APIs | Rate limiting | Validación de entrada | Protección contra inyección | Cifrado de tráfico (TLS) | Documentación segura de APIs
- **Proyecto final:** "API segura con autenticación y rate limiting" — implementación de controles de seguridad en una API REST.
- **Bibliography:** Richardson (2013) "RESTful Web APIs"; OWASP (2023) "OWASP API Security Top 10".

### SEC-APP-004 Secure coding
- **Nivel:** L2
- **Descripción:** Programación segura, validación de entrada, manejo de errores seguro, almacenamiento seguro de secretos, prevención de vulnerabilidades comunes, revisión de código seguro, estándares de codificación segura (CERT, OWASP).
- **Prerrequisitos:** CSC-PRO-003 (obligatorio)
- **Objetivos:** Aplicar principios de programación segura, validar entrada, manejar errores de forma segura, almacenar secretos, revisar código para vulnerabilidades.
- **Competencias:** Escribir código seguro, identificar vulnerabilidades en código fuente, aplicar estándares de codificación segura.
- **Duración:** 4-6 semanas
- **Módulos:** Programación segura | Validación de entrada | Manejo de errores seguro | Almacenamiento de secretos | Prevención de vulnerabilidades | Revisión de código seguro | Estándares de codificación (CERT, OWASP)
- **Proyecto final:** "Revisión de código segura" — análisis de una base de código para identificar y corregir vulnerabilidades.
- **Bibliography:** Howard (2005) "The Secure Coding Standard"; OWASP (2023) "OWASP Secure Coding Practices".

### SEC-APP-005 Auditoría de aplicaciones
- **Nivel:** L3
- **Descripción:** Auditoría de aplicaciones de software, revisión de código, pruebas de penetración a aplicaciones, revisión de arquitectura de seguridad, documentación de auditoría, reporte de hallazgos, remediación.
- **Prerrequisitos:** SEC-APP-002, SEC-APP-003 (ambos obligatorios)
- **Objetivos:** Auditar aplicaciones de software, hacer revisión de código y pruebas de penetración, documentar auditorías, comunicar hallazgos, gestionar remediación.
- **Competencias:** Conducir auditorías de seguridad de aplicaciones, identificar vulnerabilidades de software, gestionar procesos de remediación.
- **Duración:** 6-8 semanas
- **Módulos:** Auditoría de aplicaciones | Revisión de código | Pruebas de penetración a aplicaciones | Revisión de arquitectura de seguridad | Documentación de auditoría | Reporte de hallazgos | Remediación
- **Proyecto final:** "Auditoría completa de una aplicación web" — auditoría de seguridad con reporte y plan de remediación.
- **Bibliography:** OWASP (2023) "OWASP Testing Guide"; Mitre (2023) "MITRE ATT&CK for Applications".

### SEC-AI-001 Seguridad de sistemas de IA
- **Nivel:** L3
- **Descripción:** Seguridad de modelos de IA, ataques adversariales a modelos de ML, envenenamiento de datos, extracción de modelos, inferencia de membresía, alineación de modelos, gobernanza de IA segura.
- **Prerrequisitos:** IAI-ML-001, SEC-GEN-001 (ambos obligatorios)
- **Objetivos:** Entender ataques adversariales a IA, proteger modelos de envenenamiento, prevenir extracción de modelos, aplicar gobernanza de IA segura.
- **Competencias:** Evaluar seguridad de modelos de IA, implementar defensas contra ataques adversariales, gobernar sistemas de IA de forma segura.
- **Duración:** 6-8 semanas
- **Módulos:** Seguridad de modelos de IA | Ataques adversariales a ML | Envenenamiento de datos | Extracción de modelos | Inferencia de membresía | Alineación de modelos | Gobernanza de IA segura
- **Proyecto final:** "Evaluación de seguridad de un modelo de ML" — análisis de vulnerabilidades y propuestas de defensa.
- **Bibliography:** Papernot (2018) "Deep Learning: A Technical Overview"; Russell (2019) "Human Compatible".

---

## 8. Facultad PHY/ENG — Física e Ingeniería (18 cursos)

*(Los cursos de esta facultad son todos nuevos. La lista completa se detalla a continuación.)*

### PHY-001 Física desde cero
- **Nivel:** L0-L1
- **Descripción:** Introducción a la física, unidades y medidas, movimiento rectilíneo, fuerzas básicas, energía, trabajo, conceptos fundamentales para estudiantes sin base previa.
- **Prerrequisitos:** MAT-ALG-001 (recomendado)
- **Objetivos:** Entender conceptos físicos básicos, usar unidades y medidas, analizar movimiento simple, comprender trabajo y energía.
- **Competencias:** Resolver problemas físicos simples, hacer mediciones básicas, aplicar conceptos de mecánica elemental.
- **Duración:** 4-6 semanas
- **Módulos:** Unidades y medidas | Movimiento rectilíneo | Fuerzas básicas | Trabajo y energía | Conceptos fundamentales
- **Proyecto final:** "Experimento de medición de aceleración" — medición experimental de aceleración de gravedad.
- **Bibliography:** Hewitt (2014) "Conceptual Physics"; Serway (2018) "Physics for Scientists and Engineers".

### PHY-002 Mecánica clásica
- **Nivel:** L1-L2
- **Descripción:** Leyes de Newton, dinámica, sistemas de partículas, conservación de energía y momento, movimiento circular, oscilaciones, gravitación.
- **Prerrequisitos:** PHY-001, MAT-CAL-001 (ambos obligatorios)
- **Objetivos:** Aplicar leyes de Newton, resolver problemas de dinámica, usar leyes de conservación, analizar movimiento circular y oscilatorio.
- **Competencias:** Modelar sistemas mecánicos, resolver problemas de dinámica, analizar oscilaciones y movimientos periódicos.
- **Duración:** 6-8 semanas
- **Módulos:** Leyes de Newton | Dinámica | Sistemas de partículas | Conservación de energía y momento | Movimiento circular | Oscilaciones | Gravitación
- **Proyecto final:** "Análisis de un péndulo real" — medición y modelado del movimiento de un péndulo.
- **Bibliography:** Halliday (2013) "Fundamentals of Physics"; Kleppner (2010) "An Introduction to Mechanics".

### PHY-003 Cinemática y dinámica
- **Nivel:** L1
- **Descripción:** Cinemática en una y dos dimensiones, velocidad, aceleración, movimiento de proyectiles, leyes de Newton aplicadas, fricción, fuerzas de contacto.
- **Prerrequisitos:** PHY-002 (obligatorio)
- **Objetivos:** Analizar movimiento en 1D y 2D, calcular velocidad y aceleración, aplicar leyes de Newton a problemas de contacto y fricción.
- **Competencias:** Resolver problemas de movimiento, analizar fuerzas de contacto, modelar proyectiles.
- **Duración:** 4-6 semanas
- **Módulos:** Cinemática 1D | Cinemática 2D | Movimiento de proyectiles | Leyes de Newton en contacto | Fricción | Fuerzas de contacto
- **Proyecto final:** "Lanzamiento de proyectiles" — medición experimental y teórica de trayectoria de proyectiles.
- **Bibliography:** Halliday (2013) "Fundamentals of Physics".

### PHY-004 Trabajo y energía
- **Nivel:** L1
- **Descripción:** Trabajo realizado por fuerzas, energía cinética y potencial, conservación de energía, potencia, máquinas simples, eficiencia energética.
- **Prerrequisitos:** PHY-002 (obligatorio)
- **Objetivos:** Calcular trabajo y energía, aplicar conservación de energía, calcular potencia, analizar máquinas simples.
- **Competencias:** Resolver problemas de trabajo y energía, analizar eficiencia de sistemas mecánicos.
- **Duración:** 3-4 semanas
- **Módulos:** Trabajo realizado | Energía cinética y potencial | Conservación de energía | Potencia | Máquinas simples | Eficiencia energética
- **Proyecto final:** "Análisis de eficiencia de una polea" — medición de trabajo y eficiencia en un sistema de poleas.
- **Bibliography:** Halliday (2013) "Fundamentals of Physics".

### PHY-005 Termodinámica
- **Nivel:** L2
- **Descripción:** Temperatura y calor, leyes de la termodinámica, transferencia de calor, motores térmicos, entropia, ciclos termodinámicos.
- **Prerrequisitos:** PHY-002, MAT-CAL-002 (ambos obligatorios)
- **Objetivos:** Entender leyes de termodinámica, analizar transferencia de calor, estudiar motores térmicos, comprender entropia.
- **Competencias:** Resolver problemas termodinámicos, analizar eficiencia de motores térmicos, comprender procesos térmicos.
- **Duración:** 6-8 semanas
- **Módulos:** Temperatura y calor | Leyes de la termodinámica | Transferencia de calor | Motores térmicos | Entropia | Ciclos termodinámicos
- **Proyecto final:** "Análisis de un motor térmico" — cálculo de eficiencia de un ciclo termodinámico real o simulado.
- **Bibliography:** Halliday (2013) "Fundamentals of Physics"; Reif (1965) "Fundamentals of Statistical and Thermal Physics".

### PHY-006 Electromagnetismo
- **Nivel:** L2
- **Descripción:** Carga eléctrica, campo eléctrico, ley de Gauss, potencial eléctrico, capacitores, corriente eléctrica, circuitos DC, ley de Ohm, campo magnético, inducción electromagnética.
- **Prerrequisitos:** PHY-002, MAT-CAL-002 (ambos obligatorios)
- **Objetivos:** Analizar campos eléctricos y magnéticos, aplicar leyes de Gauss y Ohm, analizar circuitos DC, entender inducción electromagnética.
- **Competencias:** Resolver problemas de electromagnetismo, analizar circuitos eléctricos, comprender fenómenos magnéticos.
- **Duración:** 6-8 semanas
- **Módulos:** Carga y campo eléctrico | Ley de Gauss | Potencial eléctrico | Capacitores | Corriente y circuitos DC | Campo magnético | Inducción electromagnética
- **Proyecto final:** "Diseño de un circuito DC" — diseño y medición de un circuito eléctrico simple.
- **Bibliography:** Halliday (2013) "Fundamentals of Physics"; Griffiths (2017) "Introduction to Electrodynamics".

### PHY-007 Óptica
- **Nivel:** L2
- **Descripción:** Naturaleza de la luz, reflexión y refracción, lentes y espejos, instrumentos ópticos, interferencia, difracción, polarización.
- **Prerrequisitos:** PHY-006 (obligatorio)
- **Objetivos:** Analizar fenómenos ópticos, diseñar sistemas con lentes y espejos, entender interferencia y difracción, aplicar polarización.
- **Competencias:** Resolver problemas de óptica geométrica y ondulatoria, diseñar instrumentos ópticos simples.
- **Duración:** 4-6 semanas
- **Módulos:** Naturaleza de la luz | Reflexión y refracción | Lentes y espejos | Instrumentos ópticos | Interferencia | Difracción | Polarización
- **Proyecto final:** "Construcción de un telescopio simple" — montaje y análisis de un sistema óptico básico.
- **Bibliography:** Hecht (2016) "Optics"; Halliday (2013) "Fundamentals of Physics".

### PHY-008 Ondas y acústica
- **Nivel:** L2
- **Descripción:** Ondas mecánicas, ecuación de onda, sonido, acústica de espacios, interferencia de ondas, efecto Doppler, ondas estacionarias.
- **Prerrequisitos:** PHY-002 (obligatorio)
- **Objetivos:** Analizar ondas mecánicas, entender propagación del sonido, analizar acústica de espacios, aplicar efecto Doppler.
- **Competencias:** Resolver problemas de ondas, analizar fenómenos acústicos, diseñar espacios con consideraciones acústicas.
- **Duración:** 4-6 semanas
- **Módulos:** Ondas mecánicas | Ecuación de onda | Sonido | Acústica de espacios | Interferencia de ondas | Efecto Doppler | Ondas estacionarias
- **Proyecto final:** "Análisis acústico de una habitación" — medición de reverberación y diseño de tratamiento acústico.
- **Bibliography:** Halliday (2013) "Fundamentals of Physics"; Rossing (2007) "Springer Handbook of Acoustics".

### PHY-009 Física moderna
- **Nivel:** L3
- **Descripción:** Relatividad especial, dualidad onda-partícula, efecto fotoeléctrico, modelo atómico de Bohr, física nuclear básica, partículas elementales.
- **Prerrequisitos:** PHY-005, PHY-006 (ambos obligatorios)
- **Objetivos:** Entender relatividad especial, comprender dualidad onda-partícula, analizar efecto fotoeléctrico, entender modelo atómico básico.
- **Competencias:** Resolver problemas de física moderna, aplicar conceptos cuánticos básicos, entender estructura atómica.
- **Duración:** 6-8 semanas
- **Módulos:** Relatividad especial | Dualidad onda-partícula | Efecto fotoeléctrico | Modelo atómico de Bohr | Física nuclear básica | Partículas elementales
- **Proyecto final:** "Análisis del efecto fotoeléctrico" — experimento o simulación del efecto fotoeléctrico con análisis de datos.
- **Bibliography:** Krane (2012) "Modern Physics"; Tipler (2002) "Modern Physics".

### PHY-010 Mecánica cuántica
- **Nivel:** L3-L4
- **Descripción:** Formalismo cuántico, ecuación de Schrödinger, estados propios, operadores, túnel cuántico, espín, átomo de hidrógeno, perturbación (intro).
- **Prerrequisitos:** PHY-009, MAT-LIN-003 (ambos obligatorios)
- **Objetivos:** Aplicar formalismo cuántico, resolver ecuación de Schrödinger simple, entender estados propios y operadores, analizar túnel cuántico.
- **Competencias:** Resolver problemas de mecánica cuántica elemental, interpretar estados cuánticos, entender fenómenos cuánticos.
- **Duración:** 8-10 semanas
- **Módulos:** Formalismo cuántico | Ecuación de Schrödinger | Estados propios y operadores | Túnel cuántico | Espín | Átomo de hidrógeno | Perturbación (intro)
- **Proyecto final:** "Simulación de un pozo de potencial cuántico" — resolución numérica de la ecuación de Schrödinger para un sistema simple.
- **Bibliography:** Griffiths (2018) "Introduction to Quantum Mechanics"; Sakurai (2010) "Modern Quantum Mechanics".

### ENG-001 Ingeniería de materiales
- **Nivel:** L2
- **Descripción:** Propiedades de materiales, metales, polímeros, cerámicas, compuestos, selección de materiales, pruebas mecánicas, tratamiento térmico, corrosión.
- **Prerrequisitos:** PHY-002, CHM-001 (ambos obligatorios)
- **Objetivos:** Entender propiedades de materiales, clasificar materiales, seleccionar materiales para aplicaciones, hacer pruebas mecánicas básicas.
- **Competencias:** Seleccionar materiales para diseños de ingeniería, interpretar pruebas mecánicas, entender comportamiento de materiales.
- **Duración:** 6-8 semanas
- **Módulos:** Propiedades de materiales | Metales | Polímeros | Cerámicas | Compuestos | Selección de materiales | Pruebas mecánicas | Tratamiento térmico y corrosión
- **Proyecto final:** "Selección de materiales para un componente mecánico" — análisis de requisitos y selección óptima de material.
- **Bibliography:** Callister (2018) "Materials Science and Engineering"; Ashby (2011) "Materials Selection in Mechanical Design".

### ENG-002 Circuitos eléctricos
- **Nivel:** L1-L2
- **Descripción:** Circuitos DC, ley de Ohm, leyes de Kirchhoff, análisis de nodos y mallas, teoremas (Thevenin, Norton), capacitores e inductores en DC, respuesta transitoria simple.
- **Prerrequisitos:** PHY-006 (obligatorio)
- **Objetivos:** Analizar circuitos DC, aplicar leyes de Kirchhoff, usar teoremas de Thevenin y Norton, analizar respuesta transitoria simple.
- **Competencias:** Diseñar y analizar circuitos eléctricos, calcular voltajes y corrientes, simplificar circuitos complejos.
- **Duración:** 4-6 semanas
- **Módulos:** Circuitos DC | Ley de Ohm | Leyes de Kirchhoff | Análisis de nodos y mallas | Teoremas de Thevenin y Norton | Capacitores e inductores | Respuesta transitoria simple
- **Proyecto final:** "Diseño de un circuito de alimentación" — diseño y simulación de un circuito de suministro de energía.
- **Bibliography:** Nilsson (2015) "Electric Circuits"; Boylestad (2019) "Introductory Circuit Analysis".

### ENG-003 Electrónica
- **Nivel:** L2
- **Descripción:** Diodos, transistores (BJT, MOSFET), amplificadores, puertas lógicas, circuitos integrados, fuentes de alimentación, osciladores simples.
- **Prerrequisitos:** ENG-002 (obligatorio)
- **Objetivos:** Analizar circuitos con diodos y transistores, diseñar amplificadores simples, entender puertas lógicas, analizar fuentes de alimentación.
- **Competencias:** Diseñar circuitos electrónicos básicos, analizar amplificadores, trabajar con componentes discretos e integrados.
- **Duración:** 6-8 semanas
- **Módulos:** Diodos | Transistores BJT y MOSFET | Amplificadores | Puertas lógicas | Circuitos integrados | Fuentes de alimentación | Osciladores simples
- **Proyecto final:** "Amplificador de audio simple" — diseño y montaje de un amplificador de audio básico.
- **Bibliography:** Sedra (2016) "Microelectronic Circuits"; Boylestad (2020) "Electronic Devices and Circuit Theory".

### ENG-004 Señales y sistemas
- **Nivel:** L2
- **Descripción:** Señales continuas y discretas, sistemas LTI, convolución, serie de Fourier, transformada de Fourier, transformada Z, respuesta en frecuencia.
- **Prerrequisitos:** MAT-CAL-002, PHY-006 (ambos obligatorios)
- **Objetivos:** Analizar señales y sistemas, aplicar convolución, usar series y transformadas de Fourier, analizar respuesta en frecuencia.
- **Competencias:** Analizar señales en tiempo y frecuencia, diseñar sistemas LTI simples, interpretar espectros de frecuencia.
- **Duración:** 6-8 semanas
- **Módulos:** Señales continuas y discretas | Sistemas LTI | Convolución | Serie de Fourier | Transformada de Fourier | Transformada Z | Respuesta en frecuencia
- **Proyecto final:** "Análisis de frecuencia de una señal de audio" — transformación de Fourier de una señal de sonido y análisis de componentes de frecuencia.
- **Bibliography:** Oppenheim (2010) "Signals and Systems"; Haykin (2014) "Signals and Systems".

### ENG-005 Control automático
- **Nivel:** L3
- **Descripción:** Sistemas de control, lazo abierto vs cerrado, función de transferencia, diagrama de bloques, estabilidad (criterio de Routh-Hurwitz, lugar de las raíces), control PID, diseño de controladores.
- **Prerrequisitos:** ENG-004, MAT-OPT-001 (ambos obligatorios)
- **Objetivos:** Analizar sistemas de control, usar funciones de transferencia, evaluar estabilidad, diseñar controladores PID.
- **Competencias:** Diseñar sistemas de control básicos, analizar estabilidad, implementar control PID.
- **Duración:** 6-8 semanas
- **Módulos:** Sistemas de control | Función de transferencia | Diagrama de bloques | Estabilidad | Lugar de las raíces | Control PID | Diseño de controladores
- **Proyecto final:** "Control de temperatura con PID" — implementación de un controlador PID para regulación de temperatura.
- **Bibliography:** Ogata (2010) "Modern Control Engineering"; Nise (2019) "Control Systems Engineering".

### ENG-ROB-001 Robótica
- **Nivel:** L3
- **Descripción:** Cinemática directa e inversa, dinámica de robots, sensores robóticos, actuadores, planificación de trayectorias, control de brazos robóticos, introducción a ROS.
- **Prerrequisitos:** ENG-003, CSC-PRO-003, ENG-005 (todos obligatorios)
- **Objetivos:** Aplicar cinemática de robots, usar sensores y actuadores, planificar trayectorias, controlar brazos robóticos, introducirse a ROS.
- **Competencias:** Programar robots simples, calcular cinemática, integrar sensores en sistemas robóticos.
- **Duración:** 8-10 semanas
- **Módulos:** Cinemática de robots | Dinámica robótica | Sensores y actuadores | Planificación de trayectorias | Control de brazos robóticos | Introducción a ROS
- **Proyecto final:** "Brazo robótico controlado" — implementación de control de un brazo robótico con cinemática inversa.
- **Bibliography:** Siciliano (2009) "Robotics: Modelling, Planning and Control"; Corke (2011) "Robotics, Vision and Control".

### ENG-006 Automatización industrial
- **Nivel:** L3
- **Descripción:** Automatización de procesos industriales, PLC (Controladores Lógicos Programables), programación en lenguaje de escalera, SCADA, sensores industriales, actuadores industriales, HMI.
- **Prerrequisitos:** ENG-002, ENG-003 (ambos obligatorios)
- **Objetivos:** Programar PLC, diseñar sistemas de automatización, usar SCADA, integrar sensores y actuadores industriales, crear HMIs.
- **Competencias:** Desarrollar sistemas de automatización industrial, programar PLC, integrar sistemas de control de planta.
- **Duración:** 6-8 semanas
- **Módulos:** Automatización industrial | PLC y lenguaje de escalera | SCADA | Sensores industriales | Actuadores industriales | HMI | Integración de sistemas
- **Proyecto final:** "Sistema de automatización de línea de producción" — diseño y programación de un sistema automatizado.
- **Bibliography:** Bolton (2015) "Programmable Logic Controllers"; Hughes (2016) "Programmable Controllers".

### ENG-007 Internet de las cosas
- **Nivel:** L2
- **Descripción:** Arquitectura de IoT, dispositivos IoT, protocolos (MQTT, CoAP, LoRaWAN), conectividad, plataformas IoT, seguridad de IoT, prototipado con microcontroladores.
- **Prerrequisitos:** CSC-NET-001, ENG-003 (ambos obligatorios)
- **Objetivos:** Diseñar arquitecturas de IoT, usar protocolos de IoT, conectar dispositivos, prototipar con microcontroladores, asegurar sistemas IoT.
- **Competencias:** Desarrollar proyectos de IoT, integrar dispositivos conectados, implementar seguridad básica en IoT.
- **Duración:** 4-6 semanas
- **Módulos:** Arquitectura de IoT | Dispositivos IoT | Protocolos de IoT | Conectividad | Plataformas IoT | Seguridad de IoT | Prototipado con microcontroladores
- **Proyecto final:** "Estación meteorológica IoT" — dispositivo conectado que envía datos a una plataforma en la nube.
- **Bibliography:** Honbo (2016) "The Internet of Things in the Cloud"; Raj (2017) "Internet of Things: A Hands-on Approach".

### ENG-008 Sistemas de energía
- **Nivel:** L2
- **Descripción:** Generación de energía eléctrica, transmisión y distribución, sistemas de potencia, energía renovable (solar, eólica), almacenamiento de energía, redes inteligentes (smart grids).
- **Prerrequisitos:** PHY-005, ENG-002 (ambos obligatorios)
- **Objetivos:** Entender sistemas de generación y distribución de energía, analizar sistemas de potencia, comprender energías renovables, analizar almacenamiento y redes inteligentes.
- **Competencias:** Diseñar sistemas básicos de distribución de energía, evaluar opciones de energía renovable, entender operación de redes eléctricas.
- **Duración:** 6-8 semanas
- **Módulos:** Generación de energía | Transmisión y distribución | Sistemas de potencia | Energía renovable (solar, eólica) | Almacenamiento de energía | Redes inteligentes (smart grids)
- **Proyecto final:** "Diseño de un sistema solar residencial" — dimensionamiento y diseño de una instalación solar para una vivienda.
- **Bibliography:** Grainger (1994) "Power System Analysis"; Twidell (2006) "Renewable Energy Resources".

---

## 9. Facultad CHM/BIO — Química y Ciencias Naturales (16 cursos)

### CHM-001 Química general
- **Nivel:** L0-L1
- **Descripción:** Átomo, tabla periódica, enlaces químicos, reacciones químicas, estequiometría, soluciones, ácidos y bases, estados de la materia.
- **Prerrequisitos:** MAT-ALG-001 (obligatorio)
- **Objetivos:** Entender estructura atómica, tipos de enlaces, balancear reacciones, hacer estequiometría básica, entender soluciones y ácidos/bases.
- **Competencias:** Realizar cálculos estequiométricos, predecir productos de reacciones, entender comportamiento de soluciones.
- **Duración:** 6-8 semanas
- **Módulos:** Estructura atómica | Tabla periódica | Enlaces químicos | Reacciones químicas | Estequiometría | Soluciones | Ácidos y bases | Estados de la materia
- **Proyecto final:** "Análisis de una reacción química" — experimento de laboratorio con cálculo de rendimiento.
- **Bibliography:** Chang (2019) "Chemistry"; Brown (2017) "Chemistry: The Central Science".

### CHM-002 Química orgánica
- **Nivel:** L1-L2
- **Descripción:** Hidrocarburos, grupos funcionales, isomería, reacciones orgánicas básicas, espectroscopía simple, biomoléculas (intro).
- **Prerrequisitos:** CHM-001 (obligatorio)
- **Objetivos:** Identificar grupos funcionales, predecir reacciones orgánicas simples, entender isomería, interpretar espectros básicos.
- **Competencias:** Clasificar compuestos orgánicos, predecir productos de reacciones, interpretar datos espectroscópicos simples.
- **Duración:** 6-8 semanas
- **Módulos:** Hidrocarburos | Grupos funcionales | Isomería | Reacciones orgánicas básicas | Espectroscopía simple | Biomoléculas (intro)
- **Proyecto final:** "Síntesis de un compuesto orgánico simple" — plan de síntesis y análisis de producto.
- **Bibliography:** McMurry (2015) "Organic Chemistry"; Wade (2016) "Organic Chemistry".

### CHM-003 Química inorgánica
- **Nivel:** L1-L2
- **Descripción:** Compuestos inorgánicos, metales de transición, complejos de coordinación, química del estado sólido, minerales, química de materiales inorgánicos.
- **Prerrequisitos:** CHM-001 (obligatorio)
- **Objetivos:** Entender química inorgánica, trabajar con complejos de coordinación, entender química de estado sólido, clasificar minerales.
- **Competencias:** Predecir propiedades de compuestos inorgánicos, entender estructura de materiales inorgánicos, trabajar con minerales.
- **Duración:** 6-8 semanas
- **Módulos:** Compuestos inorgánicos | Metales de transición | Complejos de coordinación | Química del estado sólido | Minerales | Química de materiales inorgánicos
- **Proyecto final:** "Síntesis de un complejo de coordinación" — preparación y caracterización de un complejo metálico.
- **Bibliography:** Housecroft (2018) "Inorganic Chemistry"; Miessler (2014) "Inorganic Chemistry".

### CHM-004 Química analítica
- **Nivel:** L2
- **Descripción:** Análisis químico, métodos volumétricos, métodos gravimétricos, espectroscopía (UV-Vis, IR), cromatografía, análisis de errores, validación de métodos.
- **Prerrequisitos:** CHM-001 (obligatorio)
- **Objetivos:** Realizar análisis químicos volumétricos y gravimétricos, usar espectroscopía y cromatografía, analizar errores, validar métodos.
- **Competencias:** Realizar análisis cuantitativo de muestras, usar instrumentos de análisis químico, validar procedimientos analíticos.
- **Duración:** 6-8 semanas
- **Módulos:** Análisis químico | Métodos volumétricos | Métodos gravimétricos | Espectroscopía (UV-Vis, IR) | Cromatografía | Análisis de errores | Validación de métodos
- **Proyecto final:** "Análisis de una muestra real" — análisis químico completo de una muestra de interés ambiental o industrial.
- **Bibliography:** Skoog (2017) "Principles of Instrumental Analysis"; Harris (2015) "Quantitative Chemical Analysis".

### CHM-005 Fisicoquímica
- **Nivel:** L3
- **Descripción:** Termodinámica química, cinética química, equilibrio químico, electroquímica, química cuántica (intro), espectroscopía teórica.
- **Prerrequisitos:** CHM-001, MAT-CAL-002, PHY-005 (todos obligatorios)
- **Objetivos:** Aplicar termodinámica a sistemas químicos, analizar cinética de reacciones, entender equilibrio, aplicar electroquímica, introducirse a química cuántica.
- **Competencias:** Calcular cambios termodinámicos, modelar velocidades de reacción, entender equilibrio y electroquímica.
- **Duración:** 8-10 semanas
- **Módulos:** Termodinámica química | Cinética química | Equilibrio químico | Electroquímica | Química cuántica (intro) | Espectroscopía teórica
- **Proyecto final:** "Estudio cinético de una reacción" — medición de velocidad de reacción y determinación de orden y constante de velocidad.
- **Bibliography:** Atkins (2017) "Physical Chemistry"; Engel (2019) "Physical Chemistry".

### CHM-006 Bioquímica
- **Nivel:** L2
- **Descripción:** Biomoléculas (carbohidratos, lípidos, proteínas, ácidos nucleicos), metabolismo, enzimas, vías metabólicas principales, bioenergética.
- **Prerrequisitos:** CHM-002, BIO-002 (ambos obligatorios)
- **Objetivos:** Entender estructura y función de biomoléculas, entender metabolismo y vías metabólicas, entender función de enzimas, comprender bioenergética.
- **Competencias:** Analizar rutas metabólicas, entender función enzimática, relacionar estructura y función de biomoléculas.
- **Duración:** 6-8 semanas
- **Módulos:** Carbohidratos y lípidos | Proteínas | Ácidos nucleicos | Enzimas | Metabolismo | Vías metabólicas principales | Bioenergética
- **Proyecto final:** "Análisis de una vía metabólica" — descripción detallada de una vía metabólica con regulación y enzimas clave.
- **Bibliography:** Berg (2015) "Biochemistry"; Voet (2016) "Fundamentals of Biochemistry".

### CHM-007 Ciencias ambientales
- **Nivel:** L1-L2
- **Descripción:** Ecosistemas, biodiversidad, contaminación (aire, agua, suelo), cambio climático, gestión de residuos, energía renovable, sostenibilidad.
- **Prerrequisitos:** CHM-001, BIO-005 (ambos obligatorios)
- **Objetivos:** Entender ecosistemas, identificar tipos de contaminación, comprender cambio climático, proponer soluciones de sostenibilidad.
- **Competencias:** Analizar problemas ambientales, proponer medidas de mitigación, entender conceptos de sostenibilidad.
- **Duración:** 4-6 semanas
- **Módulos:** Ecosistemas y biodiversidad | Contaminación del aire | Contaminación del agua y suelo | Cambio climático | Gestión de residuos | Energía renovable | Sostenibilidad
- **Proyecto final:** "Plan de sostenibilidad para una comunidad" — propuesta de medidas ambientales para una localidad.
- **Bibliography:** Cunningham (2019) "Environmental Science"; Miller (2018) "Living in the Environment".

### BIO-001 Biología celular
- **Nivel:** L0-L1
- **Descripción:** Célula como unidad de vida, orgánulos, membrana celular, transporte celular, ciclo celular, mitosis y meiosis (intro).
- **Prerrequisitos:** CHM-001 (recomendado)
- **Objetivos:** Identificar partes de la célula, entender funciones de orgánulos, describir transporte celular, entender ciclo celular básico.
- **Competencias:** Describir estructura celular, explicar funciones celulares básicas, diferenciar mitosis y meiosis.
- **Duración:** 4-6 semanas
- **Módulos:** La célula como unidad de vida | Orgánulos celulares | Membrana celular | Transporte celular | Ciclo celular | Mitosis y meiosis (intro)
- **Proyecto final:** "Modelo de una célula" — construcción de modelo celular con identificación de orgánulos y funciones.
- **Bibliography:** Alberts (2014) "Molecular Biology of the Cell"; Cooper (2018) "The Cell: A Molecular Approach".

### BIO-002 Genética
- **Nivel:** L1-L2
- **Descripción:** Herencia mendeliana, cromosomas, ADN, ARN, síntesis de proteínas, mutaciones, genética de poblaciones (intro), ingeniería genética básica.
- **Prerrequisitos:** BIO-001 (obligatorio)
- **Objetivos:** Aplicar leyes de Mendel, entender estructura de ADN y ARN, describir síntesis de proteínas, entender mutaciones básicas.
- **Competencias:** Resolver problemas de herencia, explicar flujo de información genética, entender bases de la ingeniería genética.
- **Duración:** 6-8 semanas
- **Módulos:** Herencia mendeliana | Cromosomas | ADN y ARN | Síntesis de proteínas | Mutaciones | Genética de poblaciones (intro) | Ingeniería genética básica
- **Proyecto final:** "Árbol genealógico y herencia de un rasgo" — análisis de herencia en una familia o población simulada.
- **Bibliography:** Klug (2019) "Essentials of Genetics"; Pierce (2017) "Genetics: A Conceptual Approach".

### BIO-003 Biología molecular
- **Nivel:** L2
- **Descripción:** Replicación del ADN, transcripción, traducción, regulación génica, técnicas de biología molecular (PCR, electroforesis), clonación básica, edición génica (CRISPR intro).
- **Prerrequisitos:** BIO-002, CHM-006 (ambos obligatorios)
- **Objetivos:** Entender replicación, transcripción y traducción, regular expresión génica, usar técnicas de biología molecular básica, entender CRISPR.
- **Competencias:** Diseñar experimentos de biología molecular básica, interpretar resultados de PCR y electroforesis, entender edición génica.
- **Duración:** 6-8 semanas
- **Módulos:** Replicación del ADN | Transcripción | Traducción | Regulación génica | Técnicas de biología molecular | Clonación básica | Edición génica (CRISPR intro)
- **Proyecto final:** "Diseño de un experimento de PCR" — diseño completo de un protocolo de PCR con justificación de cada paso.
- **Bibliography:** Lodish (2016) "Molecular Cell Biology"; Brown (2018) "Molecular Biology".

### BIO-004 Microbiología
- **Nivel:** L2
- **Descripción:** Microorganismos (bacterias, virus, hongos, parásitos), cultivos microbianos, identificación, control microbiano, inmunología básica, microbiología aplicada.
- **Prerrequisitos:** BIO-001 (obligatorio)
- **Objetivos:** Clasificar microorganismos, hacer cultivos microbianos, identificar patógenos, entender control microbiano, entender inmunología básica.
- **Competencias:** Trabajar con microorganismos en laboratorio, identificar agentes infecciosos, aplicar medidas de control microbiano.
- **Duración:** 6-8 semanas
- **Módulos:** Microorganismos | Cultivos microbianos | Identificación de microorganismos | Control microbiano | Inmunología básica | Microbiología aplicada
- **Proyecto final:** "Identificación de un microorganismo" — proceso completo de cultivo, tinción e identificación de una muestra microbiana.
- **Bibliography:** Tortora (2019) "Microbiology: An Introduction"; Madigan (2017) "Brock Biology of Microorganisms".

### BIO-005 Ecología
- **Nivel:** L1-L2
- **Descripción:** Ecosistemas, comunidades, poblaciones, interacciones ecológicas, ciclos biogeoquímicos, sucesión ecológica, biodiversidad, conservación.
- **Prerrequisitos:** BIO-001 (obligatorio)
- **Objetivos:** Entender estructura de ecosistemas, analizar interacciones ecológicas, entender ciclos biogeoquímicos, comprender sucesión y conservación.
- **Competencias:** Analizar ecosistemas, evaluar interacciones entre especies, proponer medidas de conservación.
- **Duración:** 4-6 semanas
- **Módulos:** Ecosistemas | Comunidades y poblaciones | Interacciones ecológicas | Ciclos biogeoquímicos | Sucesión ecológica | Biodiversidad y conservación
- **Proyecto final:** "Estudio de un ecosistema local" — caracterización de un ecosistema con análisis de interacciones y biodiversidad.
- **Bibliography:** Begon (2006) "Ecology: From Individuals to Ecosystems"; Molles (2016) "Ecology: Concepts and Applications".

### BIO-006 Evolución
- **Nivel:** L1-L2
- **Descripción:** Teoría de la evolución, selección natural, especiación, filogenia, evidencia de la evolución, evolución humana, controversias y mitos.
- **Prerrequisitos:** BIO-002 (obligatorio)
- **Objetivos:** Entender teoría de la evolución, explicar selección natural, entender especiación, interpretar filogenias, evaluar evidencia evolutiva.
- **Competencias:** Analizar evidencia de evolución, construir filogenias simples, explicar procesos evolutivos.
- **Duración:** 4-6 semanas
- **Módulos:** Teoría de la evolución | Selección natural | Especiación | Filogenia | Evidencia de la evolución | Evolución humana | Controversias y mitos
- **Proyecto final:** "Árbol filogenético de un grupo de organismos" — construcción y análisis de un árbol filogenético basado en características morfológicas o moleculares.
- **Bibliography:** Futuyma (2017) "Evolution"; Ridley (2004) "Evolution".

### BIO-007 Neurociencia
- **Nivel:** L2-L3
- **Descripción:** Sistema nervioso, neuronas, potenciales de acción, sinapsis, neurotransmisores, sistemas sensoriales y motores, cerebro y comportamiento, trastornos neurológicos (intro).
- **Prerrequisitos:** BIO-001, PHY-001 (ambos obligatorios)
- **Objetivos:** Entender estructura y función del sistema nervioso, describir potenciales de acción y sinapsis, entender sistemas sensoriales y motores, relacionar cerebro y comportamiento.
- **Competencias:** Explicar comunicación neuronal, analizar funciones cerebrales básicas, entender bases biológicas del comportamiento.
- **Duración:** 6-8 semanas
- **Módulos:** Sistema nervioso | Neuronas | Potenciales de acción y sinapsis | Neurotransmisores | Sistemas sensoriales y motores | Cerebro y comportamiento | Trastornos neurológicos (intro)
- **Proyecto final:** "Análisis de una función cerebral" — descripción detallada de una función cerebral con bases neuronales y evidencia científica.
- **Bibliography:** Kandel (2012) "Principles of Neural Science"; Bear (2015) "Neuroscience: Exploring the Brain".

---

## 10. Facultad BUS — Negocios y Economía (30 cursos)

### BUS-ADM-001 Administración de empresas
- **Nivel:** L1
- **Descripción:** Funciones de la administración (planear, organizar, dirigir, controlar), estructuras organizacionales, liderazgo, toma de decisiones, gestión de recursos.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender funciones administrativas, diseñar estructuras organizacionales, aplicar liderazgo, tomar decisiones de gestión.
- **Competencias:** Administrar recursos de una organización, diseñar estructuras simples, liderar equipos de trabajo.
- **Duración:** 4-6 semanas
- **Módulos:** Funciones de la administración | Estructuras organizacionales | Liderazgo | Toma de decisiones | Gestión de recursos | Cultura organizacional
- **Proyecto final:** "Plan administrativo para una pequeña empresa" — documento con funciones, estructura y procesos de gestión.
- **Bibliography:** Robbins (2018) "Management"; Daft (2019) "Organization Theory and Design".

### BUS-ECO-001 Fundamentos de economía
- **Nivel:** L0-L1
- **Descripción:** Escasez, elección, costo de oportunidad, oferta y demanda, equilibrio de mercado, sistemas económicos, indicadores económicos básicos.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender escasez y elección, analizar oferta y demanda, entender equilibrio de mercado, interpretar indicadores económicos.
- **Competencias:** Analizar mercados simples, interpretar datos económicos básicos, entender sistemas económicos.
- **Duración:** 4-6 semanas
- **Módulos:** Escasez y elección | Costo de oportunidad | Oferta y demanda | Equilibrio de mercado | Sistemas económicos | Indicadores económicos básicos
- **Proyecto final:** "Análisis de un mercado local" — estudio de oferta y demanda en un mercado concreto.
- **Bibliography:** Mankiw (2020) "Principles of Economics"; Krugman (2017) "Economics".

### BUS-ECO-002 Microeconomía
- **Nivel:** L1-L2
- **Descripción:** Teoría del consumidor, teoría de la empresa, estructuras de mercado (perfecta competencia, monopolio, competencia monopolística, oligopolio), bienestar económico, fallas de mercado.
- **Prerrequisitos:** BUS-ECO-001 (obligatorio)
- **Objetivos:** Analizar comportamiento del consumidor y la empresa, comparar estructuras de mercado, evaluar bienestar económico, identificar fallas de mercado.
- **Competencias:** Modelar decisiones de consumidores y empresas, analizar competencia en mercados, proponer políticas para corrección de fallas.
- **Duración:** 6-8 semanas
- **Módulos:** Teoría del consumidor | Teoría de la empresa | Estructuras de mercado | Bienestar económico | Fallas de mercado | Políticas microeconómicas
- **Proyecto final:** "Análisis de estructura de mercado de una industria" — estudio de competencia y poder de mercado en un sector.
- **Bibliography:** Varian (2014) "Intermediate Microeconomics"; Pindyck (2017) "Microeconomics".

### BUS-ECO-003 Macroeconomía
- **Nivel:** L1-L2
- **Descripción:** PIB, inflación, desempleo, política fiscal, política monetaria, modelo IS-LM, crecimiento económico, ciclos económicos, comercio internacional.
- **Prerrequisitos:** BUS-ECO-001 (obligatorio)
- **Objetivos:** Calcular e interpretar PIB, inflación y desempleo, entender política fiscal y monetaria, analizar modelos macroeconómicos, interpretar ciclos económicos.
- **Competencias:** Analizar indicadores macroeconómicos, evaluar políticas económicas, comprender crecimiento y ciclos.
- **Duración:** 6-8 semanas
- **Módulos:** PIB e inflación | Desempleo | Política fiscal | Política monetaria | Modelo IS-LM | Crecimiento económico | Ciclos económicos | Comercio internacional
- **Proyecto final:** "Análisis macroeconómico de un país" — reporte con indicadores principales y evaluación de políticas.
- **Bibliography:** Mankiw (2019) "Macroeconomics"; Blanchard (2017) "Macroeconomics".

### BUS-ACC-001 Contabilidad desde cero
- **Nivel:** L0-L1
- **Descripción:** Principios contables, ciclo contable, asientos, libros contables, balance general, estado de resultados, flujo de caja básico.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender principios contables, registrar asientos, llevar libros contables, preparar estados financieros básicos.
- **Competencias:** Llevar contabilidad básica de una pequeña empresa, interpretar estados financieros simples.
- **Duración:** 4-6 semanas
- **Módulos:** Principios contables | Ciclo contable | Asientos contables | Libros contables | Balance general | Estado de resultados | Flujo de caja básico
- **Proyecto final:** "Libros contables de un pequeño negocio" — registro contable completo de un mes de operaciones.
- **Bibliography:** Warren (2019) "Accounting"; Horngren (2017) "Introduction to Financial Accounting".

### BUS-ACC-002 Contabilidad financiera
- **Nivel:** L1-L2
- **Descripción:** Estados financieros completos, análisis de estados financieros, razonamientos contables, cuentas por cobrar y pagar, inventarios, activos fijos, depreciación.
- **Prerrequisitos:** BUS-ACC-001 (obligatorio)
- **Objetivos:** Preparar estados financieros completos, analizarlos, manejar cuentas por cobrar/pagar, gestionar inventarios y activos fijos.
- **Competencias:** Elaborar y analizar estados financieros, gestionar activos y pasivos, calcular depreciación.
- **Duración:** 6-8 semanas
- **Módulos:** Estados financieros | Análisis de estados financieros | Cuentas por cobrar y pagar | Inventarios | Activos fijos y depreciación | Razonamientos contables
- **Proyecto final:** "Estado financiero de una empresa mediana" — elaboración y análisis de estados financieros anuales.
- **Bibliography:** Libby (2019) "Financial Accounting"; Harrison (2018) "Financial Accounting".

### BUS-ACC-003 Contabilidad de costos
- **Nivel:** L2
- **Descripción:** Sistemas de costos, costeo por órdenes de trabajo, costeo por procesos, costeo basado en actividades (ABC), análisis costo-volumen-utilidad, presupuestos de costos.
- **Prerrequisitos:** BUS-ACC-002 (obligatorio)
- **Objetivos:** Aplicar sistemas de costos, calcular costos de productos, usar análisis CVP, preparar presupuestos de costos.
- **Competencias:** Determinar costos de productos, analizar rentabilidad por producto, preparar presupuestos de costos.
- **Duración:** 6-8 semanas
- **Módulos:** Sistemas de costos | Costeo por órdenes de trabajo | Costeo por procesos | Costeo basado en actividades | Análisis costo-volumen-utilidad | Presupuestos de costos
- **Proyecto final:** "Sistema de costos para una empresa manufacturera" — diseño e implementación de un sistema de costeo.
- **Bibliography:** Horngren (2017) "Cost Accounting"; Drury (2018) "Management and Cost Accounting".

### BUS-FIN-001 Finanzas personales
- **Nivel:** L0-L1
- **Descripción:** Presupuesto personal, ahorro, endeudamiento, inversiones básicas, seguros, planificación jubilación, educación financiera.
- **Prerrequisitos:** BUS-ACC-001 (recomendado)
- **Objetivos:** Crear presupuesto personal, manejar ahorro y deuda, entender inversiones básicas, elegir seguros, planificar jubilación.
- **Competencias:** Gestionar finanzas personales, tomar decisiones de ahorro e inversión, protegerse con seguros.
- **Duración:** 3-4 semanas
- **Módulos:** Presupuesto personal | Ahorro y endeudamiento | Inversiones básicas | Seguros | Planificación de jubilación | Educación financiera
- **Proyecto final:** "Presupuesto personal anual" — plan financiero completo con metas de ahorro e inversión.
- **Bibliography:** Ramsey (2009) "The Total Money Makeover"; Tyson (2019) "Personal Finance For Dummies".

### BUS-FIN-002 Finanzas empresariales
- **Nivel:** L1-L2
- **Descripción:** Finanzas de la empresa, valor del dinero en el tiempo, análisis de inversiones, costo de capital, estructura de capital, decisiones de financiación, dividendos.
- **Prerrequisitos:** BUS-ACC-002 (obligatorio)
- **Objetivos:** Aplicar valor del dinero en el tiempo, evaluar inversiones, calcular costo de capital, tomar decisiones de financiación y dividendos.
- **Competencias:** Evaluar proyectos de inversión, determinar costo de capital, decidir estructura de financiación.
- **Duración:** 6-8 semanas
- **Módulos:** Finanzas de la empresa | Valor del dinero en el tiempo | Análisis de inversiones | Costo de capital | Estructura de capital | Decisiones de financiación | Dividendos
- **Proyecto final:** "Evaluación de un proyecto de inversión" — análisis de viabilidad financiera con VAN, TIR y período de recuperación.
- **Bibliography:** Ross (2019) "Fundamentals of Corporate Finance"; Brealey (2019) "Principles of Corporate Finance".

### BUS-FIN-003 Finanzas corporativas
- **Nivel:** L2-L3
- **Descripción:** Fusiones y adquisiciones, valoración de empresas, gestión de riesgo financiero, derivados, finanzas internacionales, gobierno corporativo.
- **Prerrequisitos:** BUS-FIN-002 (obligatorio)
- **Objetivos:** Entender fusiones y adquisiciones, valorar empresas, gestionar riesgo financiero, entender derivados y finanzas internacionales.
- **Competencias:** Valorar empresas para M&A, gestionar exposición a riesgos financieros, entender mercados internacionales.
- **Duración:** 6-8 semanas
- **Módulos:** Fusiones y adquisiciones | Valoración de empresas | Gestión de riesgo financiero | Derivados | Finanzas internacionales | Gobierno corporativo
- **Proyecto final:** "Valoración de una empresa para adquisición" — modelo de valoración completo con múltiplos y flujo de caja descontado.
- **Bibliography:** Damodaran (2012) "Investment Valuation"; Koller (2015) "Valuation: Measuring and Managing the Value of Companies".

### BUS-FIN-004 Análisis de inversiones
- **Nivel:** L3
- **Descripción:** Análisis de acciones, bonos, fondos mutuos, ETFs, cartera de inversión, diversificación, modelo CAPM, análisis técnico y fundamental, gestión de portafolios.
- **Prerrequisitos:** BUS-FIN-002, MAT-STA-001 (ambos obligatorios)
- **Objetivos:** Analizar activos financieros, construir carteras diversificadas, aplicar modelo CAPM, hacer análisis técnico y fundamental, gestionar portafolios.
- **Competencias:** Evaluar inversiones, construir carteras, gestionar riesgo de inversión, tomar decisiones de asignación de activos.
- **Duración:** 6-8 semanas
- **Módulos:** Análisis de acciones y bonos | Fondos mutuos y ETFs | Carteras de inversión | Diversificación | Modelo CAPM | Análisis técnico y fundamental | Gestión de portafolios
- **Proyecto final:** "Construcción de una cartera de inversión" — diseño de cartera con justificación de activos y gestión de riesgo.
- **Bibliography:** Bodie (2018) "Investments"; Reilly (2019) "Investment Analysis and Portfolio Management".

### BUS-MKT-001 Marketing
- **Nivel:** L1
- **Descripción:** Conceptos de marketing, mezcla de marketing (4Ps), comportamiento del consumidor, investigación de mercado básica, segmentación, posicionamiento, marca.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender conceptos de marketing, aplicar mezcla de marketing, analizar comportamiento del consumidor, segmentar mercados, posicionar marcas.
- **Competencias:** Diseñar estrategias de marketing básicas, investigar mercados, desarrollar posicionamiento de marca.
- **Duración:** 4-6 semanas
- **Módulos:** Conceptos de marketing | Mezcla de marketing (4Ps) | Comportamiento del consumidor | Investigación de mercado básica | Segmentación | Posicionamiento | Marca
- **Proyecto final:** "Plan de marketing para un producto" — estrategia de marketing completa con mezcla de marketing y posicionamiento.
- **Bibliography:** Kotler (2019) "Marketing Management"; Armstrong (2018) "Principles of Marketing".

### BUS-MKT-002 Marketing digital
- **Nivel:** L2
- **Descripción:** Marketing en redes sociales, SEO, SEM, email marketing, marketing de contenidos, analítica web, publicidad digital, embudo de conversión.
- **Prerrequisitos:** BUS-MKT-001 (obligatorio)
- **Objetivos:** Ejecutar campañas en redes sociales, aplicar SEO y SEM, hacer email marketing, crear contenidos, medir con analítica web.
- **Competencias:** Gestionar presencia digital, optimizar para motores de búsqueda, ejecutar publicidad online, analizar conversiones.
- **Duración:** 6-8 semanas
- **Módulos:** Marketing en redes sociales | SEO | SEM | Email marketing | Marketing de contenidos | Analítica web | Publicidad digital | Embudo de conversión
- **Proyecto final:** "Campaña de marketing digital" — ejecución y medición de una campaña completa en canales digitales.
- **Bibliography:** Ryan (2016) "Understanding Digital Marketing"; Chaffey (2019) "Digital Marketing".

### BUS-SAL-001 Ventas profesionales
- **Nivel:** L1
- **Descripción:** Proceso de venta, prospección, acercamiento, presentación, manejo de objeciones, cierre, postventa, ética en ventas.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Aplicar proceso de venta, hacer prospección, manejar objeciones, cerrar ventas, gestionar postventa.
- **Competencias:** Vender productos o servicios, gestionar relaciones con clientes, aplicar técnicas de cierre.
- **Duración:** 3-4 semanas
- **Módulos:** Proceso de venta | Prospección | Acercamiento y presentación | Manejo de objeciones | Cierre de ventas | Postventa | Ética en ventas
- **Proyecto final:** "Simulación de ventas" — role play completo de un proceso de ventas desde prospección hasta cierre.
- **Bibliography:** Tracy (2014) "The Psychology of Selling"; Gitomer (2010) "Little Red Book of Selling".

### BUS-SAL-002 Negociación
- **Nivel:** L1
- **Descripción:** Proceso de negociación, preparación, estrategias de negociación, tácticas, manejo de conflictos, acuerdos ganar-ganar, ética en negociación.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Preparar negociaciones, aplicar estrategias y tácticas, manejar conflictos, alcanzar acuerdos ganar-ganar.
- **Competencias:** Negociar acuerdos, resolver conflictos, crear valor en negociaciones.
- **Duración:** 3-4 semanas
- **Módulos:** Proceso de negociación | Preparación | Estrategias y tácticas | Manejo de conflictos | Acuerdos ganar-ganar | Ética en negociación
- **Proyecto final:** "Simulación de negociación comercial" — negociación completa con preparación, ejecución y análisis de resultados.
- **Bibliography:** Fisher (2011) "Getting to Yes"; Lewicki (2019) "Negotiation".

### BUS-SAL-003 Copywriting
- **Nivel:** L1
- **Descripción:** Escritura persuasiva, copy para publicidad, copy para web, copy para email, storytelling en copy, edición y revisión de copy, medición de efectividad.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Escribir copy persuasivo, crear anuncios efectivos, escribir para web y email, aplicar storytelling, medir resultados.
- **Competencias:** Escribir textos que vendan, crear copy para diferentes canales, optimizar copy basado en datos.
- **Duración:** 3-4 semanas
- **Módulos:** Escritura persuasiva | Copy para publicidad | Copy para web | Copy para email | Storytelling en copy | Edición y revisión | Medición de efectividad
- **Proyecto final:** "Campaña de copywriting" — creación de copy completo para una campaña publicitaria con múltiples piezas.
- **Bibliography:** Ray (2011) "The Copywriter's Handbook"; Sugarman (1998) "The Adweek Copywriting Handbook".

### BUS-SAL-004 Investigación de mercado
- **Nivel:** L2
- **Descripción:** Proceso de investigación de mercado, diseño de encuestas, grupos focales, análisis de datos de mercado, segmentación basada en investigación, reporte de hallazgos.
- **Prerrequisitos:** BUS-MKT-001, MAT-STA-001 (ambos obligatorios)
- **Objetivos:** Diseñar investigaciones de mercado, crear encuestas, conducir grupos focales, analizar datos, reportar hallazgos.
- **Competencias:** Realizar estudios de mercado, recolectar y analizar datos de consumidores, comunicar insights de mercado.
- **Duración:** 4-6 semanas
- **Módulos:** Proceso de investigación | Diseño de encuestas | Grupos focales | Análisis de datos de mercado | Segmentación basada en investigación | Reporte de hallazgos
- **Proyecto final:** "Estudio de mercado para un nuevo producto" — investigación completa con diseño, recolección y análisis.
- **Bibliography:** Aaker (2011) "Marketing Research"; Malhotra (2019) "Marketing Research: An Applied Orientation".

### BUS-PRO-001 Emprendimiento
- **Nivel:** L1-L2
- **Descripción:** Proceso emprendedor, generación de ideas, validación de oportunidades, modelo de negocio, plan de negocio, financiación emprendedora, lanzamiento de startups.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Generar ideas de negocio, validar oportunidades, crear modelo de negocio, elaborar plan de negocio, buscar financiación.
- **Competencias:** Identificar oportunidades de negocio, validar ideas con clientes, crear modelos de negocio viables.
- **Duración:** 4-6 semanas
- **Módulos:** Proceso emprendedor | Generación de ideas | Validación de oportunidades | Modelo de negocio | Plan de negocio | Financiación emprendedora | Lanzamiento de startups
- **Proyecto final:** "Plan de negocio para una startup" — documento completo con modelo de negocio, validación y proyecciones.
- **Bibliography:** Blank (2012) "The Four Steps to the Epiphany"; Ries (2011) "The Lean Startup".

### BUS-PRO-002 Modelos de negocio
- **Nivel:** L1
- **Descripción:** Canvas de modelo de negocio, propuestas de valor, segmentos de clientes, canales, flujos de ingresos, estructura de costos, recursos clave, actividades clave, socios clave.
- **Prerrequisitos:** BUS-PRO-001 (recomendado)
- **Objetivos:** Usar Canvas de modelo de negocio, definir propuesta de valor, identificar segmentos, diseñar flujos de ingresos y estructura de costos.
- **Competencias:** Crear modelos de negocio, comunicar propuestas de valor, validar modelos con clientes.
- **Duración:** 2-3 semanas
- **Módulos:** Canvas de modelo de negocio | Propuesta de valor | Segmentos de clientes | Canales | Flujos de ingresos | Estructura de costos | Recursos, actividades y socios clave
- **Proyecto final:** "Canvas de modelo de negocio para una idea propia" — completado y validado con entrevistas a clientes potenciales.
- **Bibliography:** Osterwalder (2010) "Business Model Generation"; Maurya (2012) "Running Lean".

### BUS-PRO-003 Lean Startup
- **Nivel:** L2
- **Descripción:** Metodología Lean Startup, MVP (Producto Mínimo Viable), ciclo construir-medir-aprender, pivote, métricas de innovación, validación de problemas y soluciones.
- **Prerrequisitos:** BUS-PRO-001 (obligatorio)
- **Objetivos:** Aplicar metodología Lean Startup, construir MVP, medir innovación, decidir pivote o perseverar, validar problemas y soluciones.
- **Competencias:** Desarrollar productos con metodología ágil de validación, medir progreso de startups, tomar decisiones basadas en datos.
- **Duración:** 4-6 semanas
- **Módulos:** Lean Startup fundamentales | MVP | Ciclo construir-medir-aprender | Pivote | Métricas de innovación | Validación de problemas y soluciones
- **Proyecto final:** "MVP de una startup" — construcción y validación de un producto mínimo viable con usuarios reales.
- **Bibliography:** Ries (2011) "The Lean Startup"; Maurya (2012) "Running Lean".

### BUS-PRO-004 Gestión de productos
- **Nivel:** L2
- **Descripción:** Gestión de productos, ciclo de vida del producto, roadmap, requisitos de producto, priorización, métricas de producto, trabajo con equipos de desarrollo y diseño.
- **Prerrequisitos:** BUS-PRO-001 (obligatorio)
- **Objetivos:** Gestionar ciclo de vida de producto, crear roadmaps, definir requisitos, priorizar funcionalidades, medir éxito de producto.
- **Competencias:** Liderar desarrollo de productos, definir visión y estrategia de producto, colaborar con equipos técnicos y de diseño.
- **Duración:** 4-6 semanas
- **Módulos:** Gestión de productos | Ciclo de vida del producto | Roadmap | Requisitos de producto | Priorización | Métricas de producto | Trabajo con equipos técnicos y de diseño
- **Proyecto final:** "Roadmap de producto para una startup" — planificación de producto con roadmap, métricas y priorización.
- **Bibliography:** Cagan (2018) "Inspired"; Horowitz (2019) "The Product Book".

### BUS-PRO-005 Product Management
- **Nivel:** L2
- **Descripción:** Product Management estratégico, descubrimiento de producto, entrega de producto, estrategia de producto, crecimiento de producto, métricas de crecimiento, product-led growth.
- **Prerrequisitos:** BUS-PRO-004 (obligatorio)
- **Objetivos:** Aplicar product management estratégico, hacer descubrimiento y entrega de producto, definir estrategia, impulsar crecimiento.
- **Competencias:** Liderar productos desde la visión hasta el crecimiento, descubrir necesidades de usuarios, entregar valor continuamente.
- **Duración:** 4-6 semanas
- **Módulos:** Product Management estratégico | Descubrimiento de producto | Entrega de producto | Estrategia de producto | Crecimiento de producto | Métricas de crecimiento | Product-led growth
- **Proyecto final:** "Estrategia de producto y crecimiento" — plan estratégico de producto con hoja de ruta de crecimiento.
- **Bibliography:** Cagan (2018) "Inspired"; Patel (2020) "Hooked".

### BUS-PRO-006 SaaS y negocios digitales
- **Nivel:** L2
- **Descripción:** Modelo de negocio SaaS, métricas SaaS (CAC, LTV, churn, MRR), adquisición de clientes, retención, precios de suscripción, escalabilidad de negocios digitales.
- **Prerrequisitos:** BUS-PRO-005 (obligatorio)
- **Objetivos:** Entender modelo SaaS, calcular métricas clave, diseñar estrategias de adquisición y retención, definir precios de suscripción.
- **Competencias:** Gestionar negocios de suscripción, optimizar métricas SaaS, escalar productos digitales.
- **Duración:** 4-6 semanas
- **Módulos:** Modelo SaaS | Métricas SaaS (CAC, LTV, churn, MRR) | Adquisición de clientes | Retención | Precios de suscripción | Escalabilidad de negocios digitales
- **Proyecto final:** "Plan de negocio SaaS" — modelo completo con métricas, precios y estrategia de crecimiento.
- **Bibliography:** Lincoln (2015) "The SaaS Sales Method"; Yasufuku (2018) "Lean Analytics".

### BUS-PRO-007 Estrategia empresarial
- **Nivel:** L3
- **Descripción:** Estrategia competitiva, análisis FODA, cinco fuerzas de Porter, ventajas competitivas, estrategias de crecimiento, estrategia corporativa, ejecución de estrategia.
- **Prerrequisitos:** BUS-FIN-002, BUS-MKT-001 (ambos obligatorios)
- **Objetivos:** Aplicar marcos de estrategia, analizar competencia, definir ventajas competitivas, diseñar estrategias de crecimiento, ejecutar estrategia.
- **Competencias:** Desarrollar estrategias empresariales, analizar entornos competitivos, tomar decisiones estratégicas.
- **Duración:** 6-8 semanas
- **Módulos:** Estrategia competitiva | Análisis FODA | Cinco fuerzas de Porter | Ventajas competitivas | Estrategias de crecimiento | Estrategia corporativa | Ejecución de estrategia
- **Proyecto final:** "Plan estratégico empresarial" — documento completo con análisis externo, interno y plan de acción estratégico.
- **Bibliography:** Porter (1998) "Competitive Strategy"; Kim (2005) "Blue Ocean Strategy".

### BUS-OPS-001 Gestión de operaciones
- **Nivel:** L2
- **Descripción:** Gestión de operaciones, diseño de procesos, capacidad de producción, gestión de inventarios, control de calidad, cadena de suministro, logística.
- **Prerrequisitos:** BUS-ADM-001 (obligatorio)
- **Objetivos:** Gestionar operaciones, diseñar procesos, planificar capacidad, gestionar inventarios, controlar calidad, entender cadena de suministro.
- **Competencias:** Optimizar procesos operativos, gestionar inventarios, asegurar calidad, coordinar cadena de suministro.
- **Duración:** 6-8 semanas
- **Módulos:** Gestión de operaciones | Diseño de procesos | Capacidad de producción | Gestión de inventarios | Control de calidad | Cadena de suministro | Logística
- **Proyecto final:** "Diseño de procesos operativos para una empresa" — análisis y mejora de procesos operativos con medición de indicadores.
- **Bibliography:** Heizer (2017) "Operations Management"; Slack (2019) "Operations Management".

### BUS-OPS-002 Recursos humanos
- **Nivel:** L1-L2
- **Descripción:** Gestión de recursos humanos, reclutamiento y selección, capacitación y desarrollo, evaluación de desempeño, compensación y beneficios, relaciones laborales, cultura organizacional.
- **Prerrequisitos:** BUS-ADM-001 (obligatorio)
- **Objetivos:** Gestionar reclutamiento y selección, diseñar capacitación, evaluar desempeño, administrar compensación, gestionar relaciones laborales.
- **Competencias:** Contratar y desarrollar talento, evaluar desempeño, administrar compensaciones, mantener buen clima laboral.
- **Duración:** 4-6 semanas
- **Módulos:** Gestión de RRHH | Reclutamiento y selección | Capacitación y desarrollo | Evaluación de desempeño | Compensación y beneficios | Relaciones laborales | Cultura organizacional
- **Proyecto final:** "Plan de recursos humanos para una empresa" — política completa de RRHH con procesos de selección, capacitación y evaluación.
- **Bibliography:** Noe (2019) "Human Resource Management"; Dessler (2020) "Human Resource Management".

### BUS-OPS-003 Gestión de proyectos
- **Nivel:** L2
- **Descripción:** Gestión de proyectos, ciclo de vida del proyecto, alcance, tiempo, costo, calidad, recursos, riesgos, comunicaciones, partes interesadas, metodologías (PMBOK, ágil).
- **Prerrequisitos:** BUS-ADM-001 (obligatorio)
- **Objetivos:** Gestionar proyectos, definir alcance, planificar tiempo y costo, controlar calidad, gestionar riesgos y comunicaciones.
- **Competencias:** Planificar y ejecutar proyectos, gestionar alcance, tiempo y costo, controlar riesgos y calidad.
- **Duración:** 6-8 semanas
- **Módulos:** Gestión de proyectos | Ciclo de vida del proyecto | Alcance | Tiempo y costo | Calidad | Recursos y riesgos | Comunicaciones y partes interesadas | Metodologías
- **Proyecto final:** "Plan de gestión de proyectos" — documento completo con todos los áreas de conocimiento del proyecto.
- **Bibliography:** PMI (2017) "PMBOK Guide"; Kerzner (2017) "Project Management: A Systems Approach".

### BUS-OPS-004 Business Analytics
- **Nivel:** L3
- **Descripción:** Análisis de negocios con datos, minería de datos para negocios, modelado predictivo, optimización de decisiones, tableros ejecutivos, storytelling de datos para negocios.
- **Prerrequisitos:** MAT-STA-002, DAT-DS-005 (ambos obligatorios)
- **Objetivos:** Aplicar análisis de negocios con datos, hacer modelado predictivo, optimizar decisiones, crear tableros ejecutivos, comunicar insights de negocio.
- **Competencias:** Tomar decisiones basadas en datos, construir modelos predictivos para negocios, crear dashboards ejecutivos.
- **Duración:** 6-8 semanas
- **Módulos:** Análisis de negocios con datos | Minería de datos para negocios | Modelado predictivo | Optimización de decisiones | Tableros ejecutivos | Storytelling de datos para negocios
- **Proyecto final:** "Proyecto de business analytics" — análisis de datos de negocio con modelo predictivo y dashboard ejecutivo.
- **Bibliography:** Evans (2016) "Business Analytics"; Ragsdale (2018) "Spreadsheet Modeling and Decision Analysis".

---

## 11. Facultad DES — Diseño y Creatividad (19 cursos)

### DES-001 Fundamentos del diseño
- **Nivel:** L0-L1
- **Descripción:** Elementos del diseño (línea, forma, color, textura, espacio), principios del diseño (equilibrio, contraste, énfasis, ritmo, unidad), proceso de diseño, pensamiento de diseño.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Identificar elementos y principios del diseño, aplicar el proceso de diseño, usar pensamiento de diseño para resolver problemas.
- **Competencias:** Analizar diseños, crear composiciones básicas, aplicar proceso de diseño a proyectos simples.
- **Duración:** 3-4 semanas
- **Módulos:** Elementos del diseño | Principios del diseño | Proceso de diseño | Pensamiento de diseño | Análisis de diseños | Proyecto inicial
- **Proyecto final:** "Cartel con principios de diseño" — composición aplicando equilibrio, contraste y énfasis.
- **Bibliography:** Lidwell (2010) "Universal Principles of Design"; Samara (2015) "Design Elements".

### DES-002 Teoría del color
- **Nivel:** L0-L1
- **Descripción:** Rueda de colores, armonías de color, psicología del color, modelos de color (RGB, CMYK), uso del color en diseño, accesibilidad de color.
- **Prerrequisitos:** DES-001 (obligatorio)
- **Objetivos:** Usar la rueda de colores, crear armonías de color, aplicar psicología del color, trabajar con modelos RGB y CMYK, asegurar accesibilidad de color.
- **Competencias:** Seleccionar paletas de color efectivas, aplicar color con propósito, garantizar legibilidad y accesibilidad.
- **Duración:** 2-3 semanas
- **Módulos:** Rueda de colores | Armonías de color | Psicología del color | Modelos RGB y CMYK | Uso del color en diseño | Accesibilidad de color
- **Proyecto final:** "Paletas de color para una marca" — creación de paletas con justificación de psicología y accesibilidad.
- **Bibliography:** Eiseman (2000) "Color: Messages and Meanings"; Itten (1970) "The Art of Color".

### DES-003 Tipografía
- **Nivel:** L0-L1
- **Descripción:** Anatomía de la letra, clasificación tipográfica, familias tipográficas, jerarquía tipográfica, legibilidad, combinación de fuentes, uso del texto en diseño.
- **Prerrequisitos:** DES-001 (obligatorio)
- **Objetivos:** Identificar anatomía tipográfica, clasificar fuentes, crear jerarquía tipográfica, combinar fuentes, asegurar legibilidad.
- **Competencias:** Seleccionar fuentes apropiadas, crear sistemas tipográficos, diseñar con texto de manera efectiva.
- **Duración:** 3-4 semanas
- **Módulos:** Anatomía de la letra | Clasificación tipográfica | Familias tipográficas | Jerarquía tipográfica | Legibilidad | Combinación de fuentes
- **Proyecto final:** "Sistema tipográfico para una publicación" — diseño de jerarquía tipográfica para un documento editorial.
- **Bibliography:** Lupton (2010) "Thinking with Type"; Bringhurst (2004) "The Elements of Typographic Style".

### DES-004 Diseño gráfico
- **Nivel:** L1-L2
- **Descripción:** Diseño de piezas gráficas, carteles, flyers, logos, identidad visual básica, composición, uso de imágenes, herramientas de diseño gráfico (Adobe o alternativas gratuitas).
- **Prerrequisitos:** DES-002, DES-003 (ambos obligatorios)
- **Objetivos:** Diseñar piezas gráficas, crear logos básicos, aplicar composición, usar herramientas de diseño gráfico.
- **Competencias:** Crear piezas gráficas efectivas, desarrollar identidades visuales simples, usar software de diseño.
- **Duración:** 4-6 semanas
- **Módulos:** Piezas gráficas | Logos e identidad visual básica | Composición | Uso de imágenes | Herramientas de diseño gráfico | Preparación para impresión y digital
- **Proyecto final:** "Identidad visual para un emprendimiento" — logo, tarjeta de presentación y piezas gráficas básicas.
- **Bibliography:** Samara (2015) "Design Elements"; Lupton (2010) "Graphic Design: The New Basics".

### DES-005 Diseño editorial
- **Nivel:** L2
- **Descripción:** Diseño de publicaciones, libros, revistas, periódicos, diseño de página, cuadrículas, tipografía editorial, flujo de trabajo editorial, preparación para impresión.
- **Prerrequisitos:** DES-004 (obligatorio)
- **Objetivos:** Diseñar publicaciones, usar cuadrículas, aplicar tipografía editorial, gestionar flujo editorial, preparar archivos para impresión.
- **Competencias:** Diseñar libros y revistas, crear sistemas de página, preparar archivos para imprenta.
- **Duración:** 4-6 semanas
- **Módulos:** Diseño de publicaciones | Cuadrículas | Tipografía editorial | Flujo de trabajo editorial | Preparación para impresión | Proyecto editorial
- **Proyecto final:** "Diseño de una revista" — maquetación completa de una publicación periódica con múltiples secciones.
- **Bibliography:** Samara (2016) "Typography Workbook"; McCrae (2011) "Book Design".

### DES-006 Diseño de identidad visual
- **Nivel:** L2
- **Descripción:** Identidad de marca, manual de marca, logo, sistemas visuales, aplicaciones de marca, desarrollo de marca, gestión de activos visuales.
- **Prerrequisitos:** DES-004 (obligatorio)
- **Objetivos:** Desarrollar identidades de marca, crear manuales de marca, diseñar sistemas visuales, gestionar aplicaciones de marca.
- **Competencias:** Crear marcas completas, desarrollar sistemas visuales coherentes, documentar uso de marca.
- **Duración:** 4-6 semanas
- **Módulos:** Identidad de marca | Manual de marca | Logo | Sistemas visuales | Aplicaciones de marca | Gestión de activos visuales
- **Proyecto final:** "Manual de marca completo" — identidad visual con manual de uso y aplicaciones.
- **Bibliography:** Wheeler (2017) "Designing Brand Identity"; Airey (2015) "Logo Design Love".

### DES-007 Diseño web
- **Nivel:** L1-L2
- **Descripción:** Diseño de interfaces web, usabilidad web, navegación, wireframes, mockups, diseño responsivo, herramientas de diseño web (Figma, Adobe XD o similares).
- **Prerrequisitos:** SWE-FRO-002 (obligatorio)
- **Objetivos:** Diseñar interfaces web, crear wireframes y mockups, aplicar usabilidad web, diseñar responsivamente, usar herramientas de diseño web.
- **Competencias:** Diseñar sitios web funcionales y estéticos, crear prototipos de interfaz, asegurar usabilidad web.
- **Duración:** 4-6 semanas
- **Módulos:** Interfaces web | Usabilidad web | Navegación | Wireframes y mockups | Diseño responsivo | Herramientas de diseño web
- **Proyecto final:** "Diseño de un sitio web completo" — wireframes, mockups y prototipo navegable de un sitio web.
- **Bibliography:** Krug (2014) "Don't Make Me Think"; Nielsen (2000) "Designing Web Usability".

### DES-008 UI/UX
- **Nivel:** L2
- **Descripción:** Experiencia de usuario, interfaz de usuario, investigación de usuarios, personas, journey maps, pruebas de usabilidad, diseño de interacción, arquitectura de información.
- **Prerrequisitos:** DES-007, LRN-STU-001 (recomendado)
- **Objetivos:** Entender UX y UI, investigar usuarios, crear personas y journey maps, hacer pruebas de usabilidad, diseñar interacciones, estructurar información.
- **Competencias:** Diseñar experiencias de usuario, investigar necesidades de usuarios, crear prototipos centrados en el usuario.
- **Duración:** 6-8 semanas
- **Módulos:** UX y UI | Investigación de usuarios | Personas y journey maps | Pruebas de usabilidad | Diseño de interacción | Arquitectura de información
- **Proyecto final:** "Proyecto UX completo" — investigación, diseño y pruebas de usabilidad de una aplicación o sitio web.
- **Bibliography:** Norman (2013) "The Design of Everyday Things"; Garrett (2011) "The Elements of User Experience".

### DES-009 Diseño de interfaces
- **Nivel:** L2
- **Descripción:** Diseño de sistemas de interfaz, componentes de UI, bibliotecas de componentes, guías de estilo, diseño de sistemas, patrones de interacción, microinteracciones.
- **Prerrequisitos:** DES-008 (obligatorio)
- **Objetivos:** Diseñar sistemas de interfaz, crear bibliotecas de componentes, desarrollar guías de estilo, aplicar patrones de interacción, diseñar microinteracciones.
- **Competencias:** Crear sistemas de diseño, desarrollar componentes reutilizables, documentar guías de estilo.
- **Duración:** 4-6 semanas
- **Módulos:** Sistemas de interfaz | Componentes de UI | Bibliotecas de componentes | Guías de estilo | Diseño de sistemas | Patrones de interacción | Microinteracciones
- **Proyecto final:** "Sistema de diseño para una aplicación" — biblioteca de componentes y guía de estilo completa.
- **Bibliography:** Alla (2019) "Atomic Design"; Kaindl (2020) "Design Systems".

### DES-010 Figma
- **Nivel:** L1
- **Descripción:** Figma como herramienta de diseño, frames, componentes, variantes, auto-layout, prototipado, colaboración en tiempo real, entrega a desarrollo (handoff).
- **Prerrequisitos:** DES-008 (obligatorio)
- **Objetivos:** Usar Figma para diseñar interfaces, crear componentes y variantes, aplicar auto-layout, prototipar, hacer handoff a desarrollo.
- **Competencias:** Diseñar interfaces en Figma, crear sistemas de componentes, colaborar en tiempo real, entregar diseños a desarrolladores.
- **Duración:** 2-3 semanas
- **Módulos:** Figma básico | Frames y componentes | Variantes | Auto-layout | Prototipado | Colaboración y handoff
- **Proyecto final:** "Prototipo de aplicación en Figma" — diseño completo con prototipo navegable y handoff.
- **Bibliography:** McGaw (2020) "Figma for UI Designers"; Figma (2023) "Figma Help Center".

### DES-011 Investigación de usuarios
- **Nivel:** L2
- **Descripción:** Métodos de investigación de usuarios, entrevistas, encuestas, pruebas de usabilidad, contextual inquiry, análisis de datos cualitativos, reporte de hallazgos de investigación.
- **Prerrequisitos:** DES-008 (obligatorio)
- **Objetivos:** Conducir investigación de usuarios, hacer entrevistas y encuestas, hacer pruebas de usabilidad, analizar datos cualitativos, reportar hallazgos.
- **Competencias:** Investigar necesidades de usuarios, recolectar insights cualitativos, comunicar resultados de investigación.
- **Duración:** 4-6 semanas
- **Módulos:** Métodos de investigación | Entrevistas y encuestas | Pruebas de usabilidad | Contextual inquiry | Análisis de datos cualitativos | Reporte de hallazgos
- **Proyecto final:** "Informe de investigación de usuarios" — estudio completo con método, hallazgos y recomendaciones de diseño.
- **Bibliography:** Goodman (2012) "Observing the User Experience"; Kuniavsky (2003) "Observing the User Experience".

### DES-012 Diseño de productos
- **Nivel:** L2
- **Descripción:** Diseño de productos digitales, ciclo de vida del producto, diseño centrado en el usuario, validación de conceptos, prototipado de bajo y alta fidelidad, lanzamiento de producto.
- **Prerrequisitos:** DES-011 (obligatorio)
- **Objetivos:** Diseñar productos digitales, aplicar diseño centrado en el usuario, validar conceptos, crear prototipos, planificar lanzamiento.
- **Competencias:** Diseñar productos digitales completos, validar ideas con usuarios, crear prototipos de diferentes fidelidades.
- **Duración:** 6-8 semanas
- **Módulos:** Diseño de productos digitales | Ciclo de vida del producto | Diseño centrado en el usuario | Validación de conceptos | Prototipado de baja y alta fidelidad | Lanzamiento de producto
- **Proyecto final:** "Diseño de un producto digital" — desde investigación hasta prototipo de alta fidelidad y plan de lanzamiento.
- **Bibliography:** Cagan (2018) "Inspired"; Olson (2015) "The Lean Product Playbook".

### DES-013 Diseño de sistemas
- **Nivel:** L3
- **Descripción:** Sistemas de diseño, gobernanza de diseño, documentación de sistemas de diseño, adopción en organizaciones, evolución de sistemas de diseño, diseño a escala.
- **Prerrequisitos:** DES-009, DES-012 (ambos obligatorios)
- **Objetivos:** Crear sistemas de diseño, gobernar sistemas de diseño, documentar sistemas, adoptar sistemas en organizaciones, diseñar a escala.
- **Competencias:** Construir sistemas de diseño organizacionales, documentar y mantener sistemas de diseño, escalar diseño en equipos grandes.
- **Duración:** 6-8 semanas
- **Módulos:** Sistemas de diseño | Gobernanza de diseño | Documentación de sistemas de diseño | Adopción en organizaciones | Evolución de sistemas de diseño | Diseño a escala
- **Proyecto final:** "Sistema de diseño organizacional" — documento completo con componentes, patrones y gobernanza.
- **Bibliography:** Alla (2019) "Atomic Design"; Kaindl (2020) "Design Systems".

### DES-014 Diseño accesible
- **Nivel:** L1-L2
- **Descripción:** Accesibilidad web, WCAG, diseño inclusivo, lectores de pantalla, navegación por teclado, contraste de color, texto alternativo, formularios accesibles.
- **Prerrequisitos:** DES-008 (obligatorio)
- **Objetivos:** Aplicar WCAG, diseñar de forma inclusiva, asegurar navegación por teclado, usar contraste adecuado, crear formularios accesibles.
- **Competencias:** Diseñar productos accesibles, evaluar accesibilidad de diseños, cumplir estándares de accesibilidad.
- **Duración:** 3-4 semanas
- **Módulos:** Accesibilidad web y WCAG | Diseño inclusivo | Lectores de pantalla | Navegación por teclado | Contraste de color | Texto alternativo y formularios accesibles
- **Proyecto final:** "Auditoría de accesibilidad de un sitio web" — evaluación completa con recomendaciones de mejora.
- **Bibliography:** Horton (2018) "Web Accessibility"; Lawson (2017) "Designing for Accessibility".

### DES-015 Fotografía
- **Nivel:** L0-L1
- **Descripción:** Fundamentos de fotografía, exposición (diafragma, obturación, ISO), composición fotográfica, iluminación básica, edición fotográfica básica, flujo de trabajo fotográfico.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender exposición fotográfica, aplicar reglas de composición, usar iluminación básica, editar fotos básicamente.
- **Competencias:** Tomar fotografías bien expuestas y compuestas, editar imágenes básicamente, gestionar flujo de trabajo fotográfico.
- **Duración:** 3-4 semanas
- **Módulos:** Fundamentos de fotografía | Exposición | Composición fotográfica | Iluminación básica | Edición fotográfica básica | Flujo de trabajo fotográfico
- **Proyecto final:** "Serie fotográfica temática" — conjunto de fotos con concepto unificado y edición coherente.
- **Bibliography:** Peterson (2010) "Understanding Exposure"; Lange (2014) "The Photographer's Eye".

### DES-016 Ilustración
- **Nivel:** L1
- **Descripción:** Dibujo a mano, ilustración digital, estilo personal, composición ilustrativa, uso de color en ilustración, herramientas de ilustración digital.
- **Prerrequisitos:** DES-001 (recomendado)
- **Objetivos:** Dibujar a mano y digitalmente, desarrollar estilo personal, aplicar composición ilustrativa, usar herramientas digitales.
- **Competencias:** Crear ilustraciones originales, desarrollar estilo propio, usar herramientas de ilustración digital.
- **Duración:** 4-6 semanas
- **Módulos:** Dibujo a mano | Ilustración digital | Estilo personal | Composición ilustrativa | Color en ilustración | Herramientas digitales
- **Proyecto final:** "Serie de ilustraciones para un cuento" — conjunto de ilustraciones con estilo coherente para una narrativa.
- **Bibliography:** Loomis (2011) "Figure Drawing for All It's Worth"; Loish (2018) "The Art of Loish".

### DES-017 Edición de video
- **Nivel:** L1
- **Descripción:** Edición de video, corte y ensamble, transición, efectos básicos, corrección de color, mezcla de audio, exportación para diferentes plataformas.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Editar videos, aplicar cortes y transiciones, usar efectos básicos, corregir color, mezclar audio, exportar para plataformas.
- **Competencias:** Producir videos editados, crear narrativas visuales con video, optimizar videos para distribución.
- **Duración:** 3-4 semanas
- **Módulos:** Edición de video | Corte y ensamble | Transiciones y efectos básicos | Corrección de color | Mezcla de audio | Exportación para plataformas
- **Proyecto final:** "Video promocional corto" — video editado de 1-2 minutos con efectos y audio.
- **Bibliography:** Murch (2001) "In the Blink of an Eye"; Dancyger (2018) "The Technique of Film and Video Editing".

### DES-018 Animación
- **Nivel:** L1-L2
- **Descripción:** Principios de animación, animación 2D, animación frame-by-frame, animación por computadora (After Effects o similar), personajes simples, motion graphics.
- **Prerrequisitos:** DES-017 (obligatorio)
- **Objetivos:** Aplicar principios de animación, crear animación 2D, hacer motion graphics, animar personajes simples.
- **Competencias:** Producir animaciones simples, crear motion graphics, animar personajes básicos.
- **Duración:** 4-6 semanas
- **Módulos:** Principios de animación | Animación 2D | Frame-by-frame | Animación por computadora | Personajes simples | Motion graphics
- **Proyecto final:** "Animación corta de 30 segundos" — pieza animada con personajes y motion graphics.
- **Bibliography:** Williams (2012) "The Animator's Survival Kit"; Lasseter (1987) "Principles of Traditional Animation Applied to 3D Computer Animation".

### DES-019 Modelado 3D
- **Nivel:** L2
- **Descripción:** Modelado 3D, polígonos, NURBS, texturizado, iluminación 3D, renderizado, modelado para impresión 3D, herramientas de modelado 3D (Blender o similares).
- **Prerrequisitos:** DES-001 (obligatorio)
- **Objetivos:** Modelar objetos 3D, aplicar texturas, iluminar escenas, renderizar, preparar modelos para impresión 3D, usar herramientas de modelado 3D.
- **Competencias:** Crear modelos 3D, texturizar e iluminar escenas, renderizar imágenes, preparar para impresión 3D.
- **Duración:** 6-8 semanas
- **Módulos:** Modelado 3D | Polígonos y NURBS | Texturizado | Iluminación 3D | Renderizado | Modelado para impresión 3D | Herramientas de modelado 3D
- **Proyecto final:** "Modelo 3D de un objeto del mundo real" — modelo completo con texturas, iluminación y renderizado.
- **Bibliography:** Blender Foundation (2023) "Blender Manual"; Hoschek (1993) "Curves and Surfaces for CAGD".

---

## 12. Facultad LNG — Idiomas y Comunicación (27 cursos)

### LNG-ESP-001 Español: escritura y gramática
- **Nivel:** L0-L1
- **Descripción:** Ortografía, puntuación, gramática española, estructura de oraciones, párrafos, redacción básica, estilos de escritura.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Escribir con ortografía y puntuación correctas, aplicar gramática española, estructurar oraciones y párrafos, redactar textos básicos.
- **Competencias:** Escribir textos claros y correctos en español, aplicar reglas de ortografía y puntuación, estructurar ideas por escrito.
- **Duración:** 4-6 semanas
- **Módulos:** Ortografía | Puntuación | Gramática española | Estructura de oraciones | Párrafos | Redacción básica | Estilos de escritura
- **Proyecto final:** "Ensayo corto en español" — texto de 500-800 palabras con corrección ortográfica y gramatical.
- **Bibliography:** RAE (2010) "Ortografía de la lengua española"; Seco (2000) "Diccionario de dudas y dificultades de la lengua española".

### LNG-ENG-001 Inglés A1
- **Nivel:** L0
- **Descripción:** Nivel principiante de inglés, saludos, presentaciones, vocabulario básico, presente simple, preguntas simples, interacciones cotidianas básicas.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Saludar y presentarse, usar vocabulario básico, formar oraciones en presente simple, hacer preguntas simples, interactuar en situaciones cotidianas.
- **Competencias:** Comunicarse en inglés en situaciones básicas, entender expresiones frecuentes, escribir textos simples.
- **Duración:** 4-6 semanas
- **Módulos:** Saludos y presentaciones | Vocabulario básico | Presente simple | Preguntas simples | Interacciones cotidianas | Comprensión auditiva básica
- **Proyecto final:** "Presentación personal en inglés" — presentación oral y escrita de uno mismo con vocabulario básico.
- **Bibliography:** Murphy (2019) "English Grammar in Use"; Oxenden (2019) "English File".

### LNG-ENG-002 Inglés A2
- **Nivel:** L0-L1
- **Descripción:** Nivel elemental, pasado simple, futuro simple, vocabulario extendido, descripciones, comparativos, instrucciones, interacciones sociales simples.
- **Prerrequisitos:** LNG-ENG-001 (obligatorio)
- **Objetivos:** Usar pasado y futuro simple, ampliar vocabulario, describir personas y cosas, usar comparativos, dar instrucciones simples.
- **Competencias:** Comunicarse en inglés en situaciones cotidianas, describir experiencias pasadas y planes futuros.
- **Duración:** 4-6 semanas
- **Módulos:** Pasado simple | Futuro simple | Vocabulario extendido | Descripciones | Comparativos | Instrucciones simples | Interacciones sociales
- **Proyecto final:** "Descripción de un viaje" — relato oral y escrito de un viaje en pasado y futuro.
- **Bibliography:** Murphy (2019) "English Grammar in Use"; Oxenden (2019) "English File".

### LNG-ENG-003 Inglés B1
- **Nivel:** L1
- **Descripción:** Nivel intermedio, presente perfecto, condicionales, vocabulario temático, opiniones, argumentos simples, interacciones laborales básicas.
- **Prerrequisitos:** LNG-ENG-002 (obligatorio)
- **Objetivos:** Usar presente perfecto y condicionales, ampliar vocabulario temático, expresar opiniones, hacer argumentos simples, interactuar en contextos laborales.
- **Competencias:** Comunicarse con soltura en situaciones familiares, expresar opiniones y argumentos, entender textos y conversaciones de nivel intermedio.
- **Duración:** 6-8 semanas
- **Módulos:** Presente perfecto | Condicionales | Vocabulario temático | Opiniones | Argumentos simples | Interacciones laborales básicas
- **Proyecto final:** "Debate sobre un tema de interés" — participación en un debate estructurado en inglés con argumentos y opiniones.
- **Bibliography:** Murphy (2019) "English Grammar in Use"; Oxenden (2019) "English File".

### LNG-ENG-004 Inglés B2
- **Nivel:** L1-L2
- **Descripción:** Nivel intermedio-alto, discurso reportado, voz pasiva, vocabulario avanzado, escritura académica básica, presentaciones, interacciones profesionales.
- **Prerrequisitos:** LNG-ENG-003 (obligatorio)
- **Objetivos:** Usar discurso reportado y voz pasiva, ampliar vocabulario avanzado, escribir textos académicos básicos, dar presentaciones, interactuar profesionalmente.
- **Competencias:** Comunicarse con fluidez en la mayoría de situaciones, escribir textos claros y detallados, dar presentaciones estructuradas.
- **Duración:** 6-8 semanas
- **Módulos:** Discurso reportado | Voz pasiva | Vocabulario avanzado | Escritura académica básica | Presentaciones | Interacciones profesionales
- **Proyecto final:** "Presentación profesional en inglés" — presentación de 10 minutos con diapositivas y sesión de preguntas.
- **Bibliography:** Murphy (2019) "English Grammar in Use"; Oxenden (2019) "English File".

### LNG-ENG-005 Inglés C1
- **Nivel:** L2
- **Descripción:** Nivel avanzado, estructuras complejas, vocabulario especializado, escritura formal, análisis de textos, discusiones académicas, inglés para contextos profesionales avanzados.
- **Prerrequisitos:** LNG-ENG-004 (obligatorio)
- **Objetivos:** Usar estructuras gramaticales complejas, manejar vocabulario especializado, escribir formalmente, analizar textos, participar en discusiones académicas.
- **Competencias:** Comunicarse con flexibilidad y eficacia para propósitos sociales, académicos y profesionales, producir textos claros y bien estructurados.
- **Duración:** 6-8 semanas
- **Módulos:** Estructuras gramaticales complejas | Vocabulario especializado | Escritura formal | Análisis de textos | Discusiones académicas | Inglés profesional avanzado
- **Proyecto final:** "Ensayo académico en inglés" — texto de 1500-2000 palabras con citas y referencias.
- **Bibliography:** Swan (2016) "Practical English Usage"; McCarthy (2017) "English Vocabulary in Use".

### LNG-ENG-006 Inglés C2
- **Nivel:** L2-L3
- **Descripción:** Nivel de dominio, uso idiomático, matices del significado, escritura creativa, interpretación de textos complejos, negociación avanzada, inglés para investigación.
- **Prerrequisitos:** LNG-ENG-005 (obligatorio)
- **Objetivos:** Usar inglés con precisión y matices, entender usos idiomáticos, escribir creativamente, interpretar textos complejos, negociar en inglés avanzado.
- **Competencias:** Comunicarse con precisión y sutileza, entender casi todo lo que se lee u oye, producir textos complejos y bien estructurados.
- **Duración:** 8-10 semanas
- **Módulos:** Uso idiomático | Matices del significado | Escritura creativa | Interpretación de textos complejos | Negociación avanzada | Inglés para investigación
- **Proyecto final:** "Artículo de opinión en inglés" — texto complejo y bien argumentado sobre un tema de actualidad o investigación.
- **Bibliography:** Swan (2016) "Practical English Usage"; McCarthy (2017) "English Vocabulary in Use".

### LNG-ENG-007 Inglés técnico
- **Nivel:** L1-L2
- **Descripción:** Inglés para ciencia y tecnología, vocabulario técnico, lectura de documentación técnica, escritura de reportes técnicos, presentaciones técnicas, comunicación en entornos STEM.
- **Prerrequisitos:** LNG-ENG-003 (obligatorio)
- **Objetivos:** Entender vocabulario técnico, leer documentación técnica, escribir reportes técnicos, dar presentaciones técnicas, comunicar en entornos STEM.
- **Competencias:** Leer y escribir documentación técnica, comunicar conceptos científicos y tecnológicos en inglés, presentar resultados técnicos.
- **Duración:** 4-6 semanas
- **Módulos:** Vocabulario técnico | Lectura de documentación técnica | Escritura de reportes técnicos | Presentaciones técnicas | Comunicación en entornos STEM
- **Proyecto final:** "Reporte técnico en inglés" — documento técnico completo con resumen, metodología, resultados y conclusiones.
- **Bibliography:** Henderson (2000) "English for Science and Technology"; Glendinning (2006) "Oxford English for Electrical and Mechanical Engineering".

### LNG-ENG-008 Inglés académico
- **Nivel:** L2
- **Descripción:** Escritura académica en inglés, estructura de ensayos y artículos, citas y referencias, revisión por pares, presentación de investigaciones, inglés para publicación académica.
- **Prerrequisitos:** LNG-ENG-004 (obligatorio)
- **Objetivos:** Escribir ensayos y artículos académicos, usar citas y referencias, participar en revisión por pares, presentar investigaciones, escribir para publicación.
- **Competencias:** Producir textos académicos en inglés, seguir normas de citación, presentar investigaciones, escribir para revistas académicas.
- **Duración:** 6-8 semanas
- **Módulos:** Escritura académica | Estructura de ensayos y artículos | Citas y referencias | Revisión por pares | Presentación de investigaciones | Inglés para publicación
- **Proyecto final:** "Artículo académico en inglés" — artículo completo con estructura de publicación (resumen, introducción, método, resultados, discusión, referencias).
- **Bibliography:** Swales (2012) "Academic Writing for Graduate Students"; Bailey (2018) "Academic Writing: A Handbook for International Students".

### LNG-ENG-009 Inglés profesional
- **Nivel:** L2
- **Descripción:** Inglés para el entorno laboral, correos electrónicos profesionales, reuniones, negociaciones, presentaciones de negocios, redacción de informes laborales, networking.
- **Prerrequisitos:** LNG-ENG-004 (obligatorio)
- **Objetivos:** Escribir correos profesionales, conducir reuniones, negociar en inglés, presentar negocios, redactar informes laborales, hacer networking.
- **Competencias:** Comunicarse eficazmente en entornos profesionales, conducir reuniones y negociaciones, redactar documentos laborales.
- **Duración:** 4-6 semanas
- **Módulos:** Correos electrónicos profesionales | Reuniones en inglés | Negociaciones | Presentaciones de negocios | Informes laborales | Networking en inglés
- **Proyecto final:** "Reunión de negocios en inglés" — simulación completa de una reunión con agenda, discusión y acta.
- **Bibliography:** Bob Dignen (2013) "Communicating in Business"; Simon Sweeney (2003) "English for Business Communication".

### LNG-POR-001 Portugués
- **Nivel:** L0-L1
- **Descripción:** Portugués para hispanohablantes, diferencias y similitudes con español, pronunciación, gramática básica, vocabulario, conversación simple.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Comunicarse en portugués básico, entender diferencias con español, usar gramática básica, mantener conversaciones simples.
- **Competencias:** Comunicarse en portugués en situaciones cotidianas, entender textos simples, escribir textos básicos.
- **Duración:** 4-6 semanas
- **Módulos:** Portugués para hispanohablantes | Pronunciación | Gramática básica | Vocabulario | Conversación simple | Diferencias con español
- **Proyecto final:** "Conversación en portugués" — diálogo grabado o en vivo de 5 minutos sobre temas cotidianos.
- **Bibliography:** Kellerman (2015) "Ponto de Encontro"; Whitlam (2012) "Modern Portuguese: A Reference Grammar".

### LNG-FRA-001 Francés
- **Nivel:** L0-L1
- **Descripción:** Francés para principiantes, pronunciación francesa, gramática básica, vocabulario esencial, conversación básica, cultura francófona.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Comunicarse en francés básico, pronunciar correctamente, usar gramática esencial, mantener conversaciones simples, entender cultura francófona.
- **Competencias:** Comunicarse en francés en situaciones cotidianas, entender y producir textos simples.
- **Duración:** 4-6 semanas
- **Módulos:** Pronunciación francesa | Gramática básica | Vocabulario esencial | Conversación básica | Cultura francófona | Comprensión auditiva básica
- **Proyecto final:** "Presentación en francés" — presentación oral y escrita de uno mismo con vocabulario y gramática básica.
- **Bibliography:** Grevisse (2016) "Le Bon Usage"; Gougenheim (2010) "Grammaire française".

### LNG-GER-001 Alemán
- **Nivel:** L0-L1
- **Descripción:** Alemán para principiantes, pronunciación alemana, casos gramaticales, verbos, vocabulario básico, conversación simple, cultura germánica.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Comunicarse en alemán básico, entender casos gramaticales, usar verbos esenciales, mantener conversaciones simples.
- **Competencias:** Comunicarse en alemán en situaciones cotidianas, entender estructuras gramaticales básicas.
- **Duración:** 4-6 semanas
- **Módulos:** Pronunciación alemana | Casos gramaticales | Verbos | Vocabulario básico | Conversación simple | Cultura germánica
- **Proyecto final:** "Entrevista en alemán" — simulación de una entrevista básica con preguntas y respuestas.
- **Bibliography:** Hammer (2011) "German Grammar and Usage"; Duden (2020) "Duden: Die Grammatik".

### LNG-ITA-001 Italiano
- **Nivel:** L0-L1
- **Descripción:** Italiano para hispanohablantes, pronunciación italiana, gramática básica, vocabulario esencial, conversación simple, cultura italiana.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Comunicarse en italiano básico, usar pronunciación correcta, aplicar gramática esencial, mantener conversaciones simples.
- **Competencias:** Comunicarse en italiano en situaciones cotidianas, entender y producir textos simples.
- **Duración:** 4-6 semanas
- **Módulos:** Italiano para hispanohablantes | Pronunciación italiana | Gramática básica | Vocabulario esencial | Conversación simple | Cultura italiana
- **Proyecto final:** "Descripción de una ciudad italiana" — texto oral y escrito describiendo una ciudad con vocabulario de viaje.
- **Bibliography:** Progoy (2014) "Italiano per spagnoli"; Serie (2015) "Grammatica italiana".

### LNG-CHI-001 Chino mandarín
- **Nivel:** L0-L1
- **Descripción:** Chino mandarín para principiantes, pinyin, tonos, caracteres básicos, gramática elemental, conversación simple, cultura china.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender pinyin y tonos, reconocer caracteres básicos, usar gramática elemental, mantener conversaciones simples en mandarín.
- **Competencias:** Comunicarse en chino básico, entender y producir frases simples, reconocer caracteres frecuentes.
- **Duración:** 6-8 semanas
- **Módulos:** Pinyin y tonos | Caracteres básicos | Gramática elemental | Conversación simple | Cultura china | Comprensión auditiva básica
- **Proyecto final:** "Conversación básica en mandarín" — diálogo grabado de 3 minutos sobre temas cotidianos.
- **Bibliography:** Liu (2010) "Integrated Chinese"; Ross (2016) "Chinese: A Comprehensive Grammar".

### LNG-COM-001 Comunicación oral
- **Nivel:** L0-L1
- **Descripción:** Comunicación verbal y no verbal, escucha activa, claridad en el mensaje, estructura de presentaciones orales, manejo de la ansiedad, retroalimentación.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Comunicar oralmente con claridad, practicar escucha activa, estructurar presentaciones, manejar ansiedad, dar y recibir retroalimentación.
- **Competencias:** Hablar en público con confianza, escuchar activamente, estructurar mensajes orales efectivos.
- **Duración:** 3-4 semanas
- **Módulos:** Comunicación verbal y no verbal | Escucha activa | Claridad del mensaje | Estructura de presentaciones orales | Manejo de ansiedad | Retroalimentación
- **Proyecto final:** "Presentación oral de 5 minutos" — presentación estructurada con retroalimentación de pares e instructores.
- **Bibliography:** Lucas (2019) "The Art of Public Speaking"; Gallo (2014) "Talk Like TED".

### LNG-COM-002 Oratoria
- **Nivel:** L1
- **Descripción:** Técnicas de oratoria, estructura de discursos, persuasión, lenguaje corporal, manejo de audiencia, preguntas y respuestas, discursos ceremoniales y persuasivos.
- **Prerrequisitos:** LNG-COM-001 (obligatorio)
- **Objetivos:** Estructurar discursos, aplicar técnicas de persuasión, usar lenguaje corporal efectivo, manejar audiencias, responder preguntas.
- **Competencias:** Dar discursos persuasivos y ceremoniales, conectar con la audiencia, manejar sesiones de preguntas.
- **Duración:** 4-6 semanas
- **Módulos:** Técnicas de oratoria | Estructura de discursos | Persuasión | Lenguaje corporal | Manejo de audiencia | Preguntas y respuestas | Discursos ceremoniales y persuasivos
- **Proyecto final:** "Discurso persuasivo" — discurso de 7-10 minutos con estructura clara y técnicas de persuasión aplicadas.
- **Bibliography:** Lucas (2019) "The Art of Public Speaking"; Gallo (2014) "Talk Like TED".

### LNG-COM-003 Escritura académica
- **Nivel:** L1-L2
- **Descripción:** Escritura de ensayos académicos, estructura de artículos, tesis y argumentos, citas y referencias, revisión y edición de textos académicos, estilo académico.
- **Prerrequisitos:** LNG-ESP-001 (obligatorio)
- **Objetivos:** Escribir ensayos académicos, estructurar argumentos, usar citas y referencias, revisar y editar textos, aplicar estilo académico.
- **Competencias:** Producir textos académicos bien estructurados, argumentar de forma coherente, citar fuentes correctamente.
- **Duración:** 4-6 semanas
- **Módulos:** Ensayos académicos | Estructura de artículos | Tesis y argumentos | Citas y referencias | Revisión y edición | Estilo académico
- **Proyecto final:** "Ensayo académico de 1500 palabras" — texto completo con tesis, argumentos, citas y referencias.
- **Bibliography:** Bailey (2018) "Academic Writing: A Handbook for International Students"; Swales (2012) "Academic Writing for Graduate Students".

### LNG-COM-004 Escritura profesional
- **Nivel:** L1-L2
- **Descripción:** Escritura para el entorno laboral, correos electrónicos, memorandos, informes, propuestas, escritura clara y concisa, tono profesional, revisión de documentos laborales.
- **Prerrequisitos:** LNG-ESP-001 (obligatorio)
- **Objetivos:** Escribir correos, memorandos, informes y propuestas profesionales, usar tono claro y conciso, revisar documentos laborales.
- **Competencias:** Comunicarse por escrito en entornos profesionales, redactar documentos laborales efectivos, revisar y editar textos de trabajo.
- **Duración:** 3-4 semanas
- **Módulos:** Correos electrónicos profesionales | Memorandos | Informes | Propuestas | Escritura clara y concisa | Tono profesional | Revisión de documentos laborales
- **Proyecto final:** "Portafolio de escritura profesional" — colección de documentos laborales (correo, memo, informe, propuesta) con revisiones.
- **Bibliography:** Gurak (2019) "A Concise Guide to Technical Communication"; Alred (2018) "Handbook of Technical Writing".

### LNG-COM-005 Argumentación
- **Nivel:** L1
- **Descripción:** Estructura de argumentos, premisas y conclusiones, falacias lógicas, evidencia, razonamiento deductivo e inductivo, construcción de argumentos sólidos.
- **Prerrequisitos:** LNG-COM-001 (obligatorio)
- **Objetivos:** Estructurar argumentos, identificar premisas y conclusiones, detectar falacias, usar evidencia, aplicar razonamiento deductivo e inductivo.
- **Competencias:** Construir argumentos sólidos, evaluar argumentos de otros, detectar errores de razonamiento.
- **Duración:** 3-4 semanas
- **Módulos:** Estructura de argumentos | Premisas y conclusiones | Falacias lógicas | Evidencia | Razonamiento deductivo e inductivo | Construcción de argumentos sólidos
- **Proyecto final:** "Ensayo argumentativo" — texto de 1000-1500 palabras con estructura de argumento completa y evidencia.
- **Bibliography:** Weston (2009) "A Rulebook for Arguments"; Hurley (2014) "A Concise Introduction to Logic".

### LNG-COM-006 Debate
- **Nivel:** L2
- **Descripción:** Formato de debate, roles en un debate, preparación de casos, réplicas, trámites de discurso, evaluación de debates, ética en el debate.
- **Prerrequisitos:** LNG-COM-005 (obligatorio)
- **Objetivos:** Participar en debates, preparar casos, hacer réplicas, aplicar trámites de discurso, evaluar debates, aplicar ética del debate.
- **Competencias:** Argumentar de forma estructurada, refutar argumentos contrarios, participar en debates formales.
- **Duración:** 4-6 semanas
- **Módulos:** Formato de debate | Roles en un debate | Preparación de casos | Réplicas | Trámites de discurso | Evaluación de debates | Ética en el debate
- **Proyecto final:** "Debate académico" — participación en un debate estructurado con preparación, intervención y réplica.
- **Bibliography:** Freeley (2013) "Argumentation and Debate"; Snider (2011) "The Code of the Debater".

### LNG-COM-007 Negociación interpersonal
- **Nivel:** L2
- **Descripción:** Negociación en contextos personales y profesionales, preparación de negociaciones, estrategias colaborativas, manejo de emociones, acuerdos duraderos, cierre de negociaciones.
- **Prerrequisitos:** LNG-COM-001, BUS-SAL-002 (recomendado)
- **Objetivos:** Preparar negociaciones interpersonales, aplicar estrategias colaborativas, manejar emociones, alcanzar acuerdos duraderos, cerrar negociaciones.
- **Competencias:** Negociar en contextos personales y profesionales, crear acuerdos mutuamente beneficiosos, gestionar emociones en negociaciones.
- **Duración:** 3-4 semanas
- **Módulos:** Negociación interpersonal | Preparación de negociaciones | Estrategias colaborativas | Manejo de emociones | Acuerdos duraderos | Cierre de negociaciones
- **Proyecto final:** "Simulación de negociación interpersonal" — negociación completa con preparación, ejecución y análisis de resultados.
- **Bibliography:** Fisher (2011) "Getting to Yes"; Ury (2007) "Getting Past No".

---

## 13. Facultad HLT — Salud y Rendimiento (16 cursos)

### HLT-001 Anatomía humana
- **Nivel:** L0-L1
- **Descripción:** Estructura del cuerpo humano, sistemas corporales, órganos principales, terminología anatómica, planos y regiones del cuerpo.
- **Prerrequisitos:** BIO-001 (recomendado)
- **Objetivos:** Identificar sistemas corporales, usar terminología anatómica, localizar órganos principales, entender planos y regiones del cuerpo.
- **Competencias:** Describir la estructura del cuerpo humano, usar vocabulario anatómico, localizar estructuras anatómicas.
- **Duración:** 4-6 semanas
- **Módulos:** Sistemas corporales | Terminología anatómica | Órganos principales | Planos y regiones del cuerpo | Sistema óseo | Sistema muscular | Sistema nervioso | Sistema circulatorio
- **Proyecto final:** "Mapa anatómico del cuerpo humano" — identificación y etiquetado de sistemas y órganos principales.
- **Bibliography:** Marieb (2018) "Human Anatomy"; Tortora (2017) "Principles of Human Anatomy".

### HLT-002 Fisiología humana
- **Nivel:** L1
- **Descripción:** Funciones del cuerpo humano, homeostasis, sistemas fisiológicos, regulación de funciones, integración de sistemas, fisiología del ejercicio básica.
- **Prerrequisitos:** HLT-001 (obligatorio)
- **Objetivos:** Entender funciones corporales, explicar homeostasis, describir sistemas fisiológicos, entender regulación e integración.
- **Competencias:** Explicar cómo funcionan los sistemas corporales, entender mecanismos de regulación, relacionar estructura y función.
- **Duración:** 4-6 semanas
- **Módulos:** Funciones corporales | Homeostasis | Sistemas fisiológicos | Regulación de funciones | Integración de sistemas | Fisiología del ejercicio básica
- **Proyecto final:** "Informe de fisiología de un sistema corporal" — descripción detallada de la fisiología de un sistema específico.
- **Bibliography:** Marieb (2018) "Human Anatomy & Physiology"; Guyton (2016) "Textbook of Medical Physiology".

### HLT-003 Biomecánica
- **Nivel:** L2
- **Descripción:** Aplicación de la mecánica al cuerpo humano, movimiento articular, fuerzas en el cuerpo, análisis del movimiento, ergonomía, prevención de lesiones biomecánicas.
- **Prerrequisitos:** HLT-002, PHY-002 (ambos obligatorios)
- **Objetivos:** Aplicar mecánica al movimiento humano, analizar fuerzas en el cuerpo, entender ergonomía, prevenir lesiones biomecánicas.
- **Competencias:** Analizar movimiento humano desde la física, evaluar riesgos biomecánicos, aplicar principios ergonómicos.
- **Duración:** 4-6 semanas
- **Módulos:** Mecánica del cuerpo humano | Movimiento articular | Fuerzas en el cuerpo | Análisis del movimiento | Ergonomía | Prevención de lesiones biomecánicas
- **Proyecto final:** "Análisis biomecánico de un gesto deportivo" — análisis de fuerzas y movimiento en un gesto deportivo específico.
- **Bibliography:** Hall (2018) "Basic Biomechanics"; Nordin (2012) "Basic Biomechanics of the Musculoskeletal System".

### HLT-004 Fisiología del ejercicio
- **Nivel:** L2
- **Descripción:** Respuesta del cuerpo al ejercicio, sistemas energéticos, adaptación al entrenamiento, fatiga, recuperación, límites del rendimiento humano.
- **Prerrequisitos:** HLT-002 (obligatorio)
- **Objetivos:** Entender respuesta fisiológica al ejercicio, describir sistemas energéticos, entender adaptación al entrenamiento, analizar fatiga y recuperación.
- **Competencias:** Explicar cómo el cuerpo responde al ejercicio, diseñar principios básicos de entrenamiento, entender límites del rendimiento.
- **Duración:** 4-6 semanas
- **Módulos:** Respuesta al ejercicio | Sistemas energéticos | Adaptación al entrenamiento | Fatiga | Recuperación | Límites del rendimiento humano
- **Proyecto final:** "Análisis de respuesta fisiológica al ejercicio" — medición y análisis de respuestas cardíacas y respiratorias al ejercicio.
- **Bibliography:** McArdle (2018) "Exercise Physiology"; Powers (2019) "Exercise Physiology".

### HLT-005 Nutrición humana
- **Nivel:** L1
- **Descripción:** Nutrientes esenciales, macronutrientes y micronutrientes, digestión y absorción, requerimientos nutricionales, etiquetado de alimentos, dietas equilibradas.
- **Prerrequisitos:** CHM-001 (recomendado)
- **Objetivos:** Identificar nutrientes esenciales, entender digestión y absorción, conocer requerimientos nutricionales, leer etiquetas de alimentos, planificar dietas equilibradas.
- **Competencias:** Evaluar calidad nutricional de alimentos, planificar dietas básicas, entender funciones de nutrientes.
- **Duración:** 3-4 semanas
- **Módulos:** Nutrientes esenciales | Macronutrientes y micronutrientes | Digestión y absorción | Requerimientos nutricionales | Etiquetado de alimentos | Dietas equilibradas
- **Proyecto final:** "Plan de alimentación equilibrada" — diseño de un plan de comidas para una semana con balance de macronutrientes.
- **Bibliography:** Whitney (2019) "Understanding Nutrition"; Brown (2018) "Nutrition: Concepts and Controversies".

### HLT-006 Bioquímica humana
- **Nivel:** L2
- **Descripción:** Procesos bioquímicos en el cuerpo humano, metabolismo de carbohidratos, lípidos y proteínas, bioenergética, enzimas humanas, vitaminas y cofactores.
- **Prerrequisitos:** HLT-005, CHM-006 (ambos obligatorios)
- **Objetivos:** Entender metabolismo de nutrientes, describir bioenergética humana, entender función de enzimas, conocer papel de vitaminas y cofactores.
- **Competencias:** Explicar rutas metabólicas humanas, relacionar bioquímica con nutrición y salud, entender función enzimática.
- **Duración:** 6-8 semanas
- **Módulos:** Metabolismo de carbohidratos | Metabolismo de lípidos | Metabolismo de proteínas | Bioenergética humana | Enzimas humanas | Vitaminas y cofactores
- **Proyecto final:** "Análisis de una ruta metabólica humana" — descripción detallada de una vía metabólica con regulación y relación con la salud.
- **Bibliography:** Berg (2015) "Biochemistry"; Mathews (2012) "Biochemistry".

### HLT-007 Ciencias del entrenamiento
- **Nivel:** L2
- **Descripción:** Principios del entrenamiento, periodización, tipos de entrenamiento (fuerza, resistencia, flexibilidad), evaluación de condición física, diseño de programas de entrenamiento.
- **Prerrequisitos:** HLT-002, HLT-004 (ambos obligatorios)
- **Objetivos:** Aplicar principios de entrenamiento, diseñar periodización, diferenciar tipos de entrenamiento, evaluar condición física, crear programas de entrenamiento.
- **Competencias:** Diseñar programas de entrenamiento, evaluar nivel de condición física, aplicar principios de periodización.
- **Duración:** 6-8 semanas
- **Módulos:** Principios del entrenamiento | Periodización | Entrenamiento de fuerza | Entrenamiento de resistencia | Entrenamiento de flexibilidad | Evaluación de condición física | Diseño de programas
- **Proyecto final:** "Programa de entrenamiento personalizado" — diseño de un programa de 12 semanas con objetivos, periodización y evaluación.
- **Bibliography:** Bompa (2015) "Periodization Training for Sports"; NSCA (2016) "Essentials of Strength Training and Conditioning".

### HLT-008 Hipertrofia muscular
- **Nivel:** L2
- **Descripción:** Mecanismos de hipertrofia, entrenamiento de fuerza para hipertrofia, volumen e intensidad, progresión, nutrición para hipertrofia, suplementación básica.
- **Prerrequisitos:** HLT-007 (obligatorio)
- **Objetivos:** Entender mecanismos de hipertrofia, diseñar entrenamiento de fuerza para hipertrofia, manejar volumen e intensidad, aplicar progresión, entender nutrición para hipertrofia.
- **Competencias:** Diseñar programas de hipertrofia, ajustar variables de entrenamiento, recomendar nutrición básica para ganancia muscular.
- **Duración:** 4-6 semanas
- **Módulos:** Mecanismos de hipertrofia | Entrenamiento de fuerza para hipertrofia | Volumen e intensidad | Progresión | Nutrición para hipertrofia | Suplementación básica
- **Proyecto final:** "Programa de hipertrofia de 8 semanas" — diseño completo con ejercicios, series, repeticiones, progresión y pautas nutricionales.
- **Bibliography:** Schoenfeld (2016) "Science and Development of Muscle Hypertrophy"; Zatsiorsky (2006) "Science and Practice of Strength Training".

### HLT-009 Fuerza y potencia
- **Nivel:** L2
- **Descripción:** Entrenamiento de fuerza máxima, potencia explosiva, pliometría, levantamiento olímpico (intro), prueba de fuerza (1RM), programación de fuerza y potencia.
- **Prerrequisitos:** HLT-007 (obligatorio)
- **Objetivos:** Entrenar fuerza máxima y potencia, aplicar pliometría, entender levantamiento olímpico básico, probar fuerza (1RM), programar fuerza y potencia.
- **Competencias:** Diseñar programas de fuerza y potencia, ejecutar ejercicios pliométricos, evaluar fuerza máxima.
- **Duración:** 4-6 semanas
- **Módulos:** Fuerza máxima | Potencia explosiva | Pliometría | Levantamiento olímpico (intro) | Prueba de fuerza (1RM) | Programación de fuerza y potencia
- **Proyecto final:** "Programa de fuerza y potencia para un atleta" — diseño específico para un deporte con pruebas y programación.
- **Bibliography:** Stone (2007) "Periodization-Ready Strength Training Programs"; Haff (2015) "Periodization: Theory and Methodology of Training".

### HLT-010 Resistencia cardiovascular
- **Nivel:** L2
- **Descripción:** Entrenamiento de resistencia aeróbica, zonas de frecuencia cardíaca, entrenamiento continuo vs intervalos, prueba de VO2 máx (intro), programación de resistencia, monitoreo del esfuerzo.
- **Prerrequisitos:** HLT-004, HLT-007 (ambos obligatorios)
- **Objetivos:** Entrenar resistencia aeróbica, usar zonas de frecuencia cardíaca, diferenciar entrenamiento continuo e intervalos, entender VO2 máx, programar resistencia.
- **Competencias:** Diseñar programas de resistencia cardiovascular, monitorear intensidad de esfuerzo, evaluar capacidad aeróbica.
- **Duración:** 4-6 semanas
- **Módulos:** Entrenamiento de resistencia aeróbica | Zonas de frecuencia cardíaca | Entrenamiento continuo vs intervalos | Prueba de VO2 máx (intro) | Programación de resistencia | Monitoreo del esfuerzo
- **Proyecto final:** "Programa de resistencia para una carrera de 10K" — diseño de entrenamiento progresivo con monitoreo de intensidad.
- **Bibliography:** Daniels (2013) "Daniels' Running Formula"; Friel (2019) "The Cyclist's Training Bible".

### HLT-011 Movilidad y flexibilidad
- **Nivel:** L1
- **Descripción:** Movilidad articular, flexibilidad muscular, estiramientos estáticos y dinámicos, rango de movimiento, prevención de lesiones por falta de movilidad, rutinas de movilidad.
- **Prerrequisitos:** HLT-002 (obligatorio)
- **Objetivos:** Mejorar movilidad articular y flexibilidad, aplicar estiramientos estáticos y dinámicos, evaluar rango de movimiento, prevenir lesiones por falta de movilidad.
- **Competencias:** Diseñar rutinas de movilidad, realizar estiramientos adecuados, evaluar limitaciones de movimiento.
- **Duración:** 2-3 semanas
- **Módulos:** Movilidad articular | Flexibilidad muscular | Estiramientos estáticos y dinámicos | Rango de movimiento | Prevención de lesiones | Rutinas de movilidad
- **Proyecto final:** "Rutina de movilidad personalizada" — diseño de una rutina diaria de movilidad para una articulación o región corporal específica.
- **Bibliography:** Kiely (2019) "The Complete Guide to Mobility Training"; Spector (2017) "Stretching Anatomy".

### HLT-012 Recuperación
- **Nivel:** L1
- **Descripción:** Recuperación post-entrenamiento, sueño, descanso activo, técnicas de recuperación (masaje, crioterapia, compresión), señalamiento de fatiga sobreentrenamiento, equilibrio entrenamiento-recuperación.
- **Prerrequisitos:** HLT-007 (obligatorio)
- **Objetivos:** Entender procesos de recuperación, aplicar técnicas de recuperación, reconocer signos de sobreentrenamiento, equilibrar entrenamiento y recuperación.
- **Competencias:** Diseñar estrategias de recuperación, identificar sobreentrenamiento, optimizar descanso para rendimiento.
- **Duración:** 2-3 semanas
- **Módulos:** Recuperación post-entrenamiento | Sueño y rendimiento | Descanso activo | Técnicas de recuperación | Señalamiento de fatiga y sobreentrenamiento | Equilibrio entrenamiento-recuperación
- **Proyecto final:** "Plan de recuperación para un atleta" — diseño de estrategias de recuperación integradas a un programa de entrenamiento.
- **Bibliography:** Peake (2018) "Recovery for Performance in Sport"; Hausswirth (2011) "Recovery for Performance in Sport".

### HLT-013 Sueño
- **Nivel:** L1
- **Descripción:** Fisiología del sueño, ciclos del sueño, higiene del sueño, trastornos del sueño (intro), relación sueño-rendimiento, estrategias para mejorar el sueño.
- **Prerrequisitos:** HLT-002 (obligatorio)
- **Objetivos:** Entender fisiología del sueño, describir ciclos del sueño, aplicar higiene del sueño, entender relación sueño-rendimiento, usar estrategias para mejorar el sueño.
- **Competencias:** Evaluar calidad del sueño, recomendar mejoras de higiene del sueño, entender impacto del sueño en salud y rendimiento.
- **Duración:** 2-3 semanas
- **Módulos:** Fisiología del sueño | Ciclos del sueño | Higiene del sueño | Trastornos del sueño (intro) | Sueño y rendimiento | Estrategias para mejorar el sueño
- **Proyecto final:** "Diario de sueño y plan de mejora" — registro de sueño durante 2 semanas con análisis y plan de mejoras.
- **Bibliography:** Walker (2017) "Why We Sleep"; Hirshkowitz (2015) "National Sleep Foundation's sleep time duration recommendations".

### HLT-014 Psicología deportiva
- **Nivel:** L2
- **Descripción:** Aspectos psicológicos del deporte, motivación, concentración, ansiedad competitiva, visualización, establecimiento de metas, resiliencia deportiva.
- **Prerrequisitos:** HLT-007 (obligatorio)
- **Objetivos:** Entender factores psicológicos en el deporte, aplicar técnicas de motivación y concentración, manejar ansiedad competitiva, usar visualización, establecer metas deportivas.
- **Competencias:** Aplicar técnicas psicológicas para mejorar rendimiento deportivo, gestionar ansiedad, fomentar resiliencia.
- **Duración:** 4-6 semanas
- **Módulos:** Motivación deportiva | Concentración | Ansiedad competitiva | Visualización | Establecimiento de metas | Resiliencia deportiva
- **Proyecto final:** "Plan de habilidades mentales para un atleta" — diseño de estrategias psicológicas para mejorar el rendimiento deportivo.
- **Bibliography:** Weinberg (2018) "Foundations of Sport and Exercise Psychology"; Gill (2017) "Psychological Dynamics of Sport and Exercise".

### HLT-015 Medicina basada en evidencia
- **Nivel:** L3
- **Descripción:** Principios de medicina basada en evidencia, búsqueda de evidencia científica, evaluación de estudios clínicos, jerarquía de evidencia, aplicación clínica, limitaciones de la evidencia.
- **Prerrequisitos:** MAT-STA-002, BIO-001 (ambos obligatorios)
- **Objetivos:** Aplicar principios de medicina basada en evidencia, buscar y evaluar evidencia científica, entender jerarquía de evidencia, aplicar resultados a decisiones de salud.
- **Competencias:** Buscar y evaluar evidencia científica, interpretar estudios clínicos, tomar decisiones de salud basadas en evidencia.
- **Duración:** 4-6 semanas
- **Módulos:** Medicina basada en evidencia | Búsqueda de evidencia científica | Evaluación de estudios clínicos | Jerarquía de evidencia | Aplicación clínica | Limitaciones de la evidencia
- **Proyecto final:** "Revisión de evidencia sobre una intervención de salud" — búsqueda, evaluación y síntesis de evidencia sobre un tema de salud específico.
- **Bibliography:** Sackett (2000) "Evidence-Based Medicine"; Greenhalgh (2019) "How to Read a Paper".

### HLT-016 Neurofisiología
- **Nivel:** L3
- **Descripción:** Funcionamiento del sistema nervioso, potenciales de acción, transmisión sináptica, sistemas sensoriales y motores, reflejos, sistema nervioso autónomo, fisiología de trastornos neurológicos.
- **Prerrequisitos:** HLT-002, BIO-007 (ambos obligatorios)
- **Objetivos:** Entender fisiología del sistema nervioso, describir transmisión sináptica, analizar sistemas sensoriales y motores, entender sistema nervioso autónomo.
- **Competencias:** Explicar comunicación neuronal, entender bases fisiológicas de la función y disfunción neurológica.
- **Duración:** 6-8 semanas
- **Módulos:** Funcionamiento del sistema nervioso | Potenciales de acción | Transmisión sináptica | Sistemas sensoriales y motores | Reflejos | Sistema nervioso autónomo | Fisiología de trastornos neurológicos
- **Proyecto final:** "Análisis de una función neurológica" — descripción detallada de una función del sistema nervioso con base fisiológica y evidencia científica.
- **Bibliography:** Kandel (2012) "Principles of Neural Science"; Bear (2015) "Neuroscience: Exploring the Brain".

> Los cursos de salud son educativos, con bibliografía científica y límites claros respecto del diagnóstico y tratamiento profesional.

---

## 14. Facultad HSS — Psicología y Ciencias Sociales (14 cursos)

### HSS-PSY-001 Introducción a la psicología
- **Nivel:** L0-L1
- **Descripción:** Áreas de la psicología, historia de la psicología, métodos de investigación, bases biológicas de la conducta, sensación y percepción, aprendizaje, memoria.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Conocer áreas principales de la psicología, entender métodos de investigación, describir bases biológicas de la conducta, explicar sensación y percepción, aprendizaje y memoria.
- **Competencias:** Aplicar conceptos psicológicos básicos, entender cómo se investiga la conducta, relacionar biología y conducta.
- **Duración:** 4-6 semanas
- **Módulos:** Áreas de la psicología | Historia de la psicología | Métodos de investigación | Bases biológicas de la conducta | Sensación y percepción | Aprendizaje | Memoria
- **Proyecto final:** "Observación de conducta" — registro y análisis de una conducta cotidiana con conceptos psicológicos.
- **Bibliography:** Myers (2019) "Psychology"; Ciccarelli (2018) "Psychology: An Exploration".

### HSS-PSY-002 Psicología cognitiva
- **Nivel:** L1-L2
- **Descripción:** Procesos mentales, atención, memoria, lenguaje, pensamiento, resolución de problemas, toma de decisiones, neurociencia cognitiva básica.
- **Prerrequisitos:** HSS-PSY-001 (obligatorio)
- **Objetivos:** Entender procesos cognitivos, explicar atención y memoria, describir lenguaje y pensamiento, aplicar resolución de problemas y toma de decisiones.
- **Competencias:** Analizar procesos mentales, aplicar estrategias de memoria y resolución de problemas, entender bases cognitivas de la conducta.
- **Duración:** 4-6 semanas
- **Módulos:** Procesos mentales | Atención | Memoria | Lenguaje | Pensamiento | Resolución de problemas | Toma de decisiones | Neurociencia cognitiva básica
- **Proyecto final:** "Análisis de un proceso cognitivo" — descripción detallada de un proceso cognitivo con evidencia de investigación.
- **Bibliography:** Sternberg (2011) "Cognitive Psychology"; Matlin (2012) "Cognitive Psychology".

### HSS-PSY-003 Psicología del aprendizaje
- **Nivel:** L1-L2
- **Descripción:** Teorías del aprendizaje, condicionamiento clásico y operante, aprendizaje social, aprendizaje significativo, motivación en el aprendizaje, aplicación educativa.
- **Prerrequisitos:** HSS-PSY-001 (obligatorio)
- **Objetivos:** Aplicar teorías del aprendizaje, diferenciar condicionamiento clásico y operante, entender aprendizaje social, aplicar motivación al aprendizaje.
- **Competencias:** Diseñar estrategias de aprendizaje basadas en teoría, entender cómo se aprende, aplicar principios educativos.
- **Duración:** 4-6 semanas
- **Módulos:** Teorías del aprendizaje | Condicionamiento clásico y operante | Aprendizaje social | Aprendizaje significativo | Motivación en el aprendizaje | Aplicación educativa
- **Proyecto final:** "Plan de intervención de aprendizaje" — diseño de una estrategia de aprendizaje basada en teorías psicológicas para un contexto educativo.
- **Bibliography:** Ormrod (2019) "Human Learning"; Schunk (2019) "Learning Theories: An Educational Perspective".

### HSS-PSY-004 Neuropsicología
- **Nivel:** L2
- **Descripción:** Relación cerebro-conducta, funciones cerebrales, neuropsicología de la memoria, lenguaje y cerebro, funciones ejecutivas, evaluación neuropsicológica básica, trastornos neurológicos y psicológicos.
- **Prerrequisitos:** HSS-PSY-001, BIO-007 (ambos obligatorios)
- **Objetivos:** Entender relación cerebro-conducta, describir funciones cerebrales, entender neuropsicología de memoria y lenguaje, conocer funciones ejecutivas, conocer evaluación neuropsicológica básica.
- **Competencias:** Relacionar estructuras cerebrales con funciones psicológicas, entender bases neurológicas de trastornos, aplicar conceptos de evaluación neuropsicológica.
- **Duración:** 6-8 semanas
- **Módulos:** Relación cerebro-conducta | Funciones cerebrales | Neuropsicología de la memoria | Lenguaje y cerebro | Funciones ejecutivas | Evaluación neuropsicológica básica | Trastornos neurológicos y psicológicos
- **Proyecto final:** "Informe de caso neuropsicológico" — análisis de un caso (real o simulado) con correlación cerebro-conducta.
- **Bibliography:** Kolb (2015) "Fundamentals of Human Neuropsychology"; Pinel (2018) "Biopsychology".

### HSS-PSY-005 Psicología social
- **Nivel:** L1-L2
- **Descripción:** Pensamiento social, influencia social, relaciones sociales, prejuicios y discriminación, grupos, actitudes, persuasión, comportamiento prosocial y agresión.
- **Prerrequisitos:** HSS-PSY-001 (obligatorio)
- **Objetivos:** Entender pensamiento e influencia social, analizar relaciones sociales, comprender prejuicios y discriminación, estudiar grupos y actitudes, aplicar persuasión.
- **Competencias:** Analizar comportamiento social, entender dinámicas grupales, aplicar principios de persuasión, reconocer prejuicios.
- **Duración:** 4-6 semanas
- **Módulos:** Pensamiento social | Influencia social | Relaciones sociales | Prejuicios y discriminación | Grupos y actitudes | Persuasión | Comportamiento prosocial y agresión
- **Proyecto final:** "Análisis de un fenómeno social" — aplicación de conceptos de psicología social a un evento o fenómeno social real.
- **Bibliography:** Aronson (2018) "The Social Animal"; Myers (2018) "Social Psychology".

### HSS-PSY-006 Psicología organizacional
- **Nivel:** L2
- **Descripción:** Psicología en el lugar de trabajo, selección de personal, entrenamiento, evaluación de desempeño, motivación laboral, liderazgo, clima organizacional, bienestar en el trabajo.
- **Prerrequisitos:** HSS-PSY-001, BUS-ADM-001 (ambos obligatorios)
- **Objetivos:** Aplicar psicología organizacional, entender selección y entrenamiento de personal, evaluar desempeño, motivar empleados, entender liderazgo y clima organizacional.
- **Competencias:** Aplicar principios de psicología a organizaciones, mejorar desempeño laboral, entender factores de bienestar laboral.
- **Duración:** 4-6 semanas
- **Módulos:** Psicología en el lugar de trabajo | Selección de personal | Entrenamiento y desarrollo | Evaluación de desempeño | Motivación laboral | Liderazgo | Clima organizacional | Bienestar en el trabajo
- **Proyecto final:** "Plan de mejora de clima organizacional" — diagnóstico y propuesta de intervención para una organización real o simulada.
- **Bibliography:** Jex (2017) "Organizational Psychology"; Spector (2012) "Industrial and Organizational Psychology".

### HSS-SOC-001 Sociología
- **Nivel:** L0-L1
- **Descripción:** Estudio de la sociedad, cultura, socialización, instituciones sociales, estratificación social, desviación, cambio social, métodos de investigación sociológica.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender conceptos sociológicos básicos, analizar cultura y socialización, entender instituciones sociales, comprender estratificación y desviación.
- **Competencias:** Analizar fenómenos sociales, entender estructura de la sociedad, aplicar métodos de investigación sociológica básica.
- **Duración:** 4-6 semanas
- **Módulos:** Estudio de la sociedad | Cultura | Socialización | Instituciones sociales | Estratificación social | Desviación | Cambio social | Métodos de investigación sociológica
- **Proyecto final:** "Análisis de una institución social" — estudio de una institución (familia, escuela, religión) con conceptos sociológicos.
- **Bibliography:** Giddens (2018) "Sociology"; Macionis (2017) "Society: The Basics".

### HSS-SOC-002 Psicología social (avanzada)
- **Nivel:** L2
- **Descripción:** Teorías de la psicología social moderna, identidad social, estereotipos, prejuicios, dinámicas grupales avanzadas, resolución de conflictos, intervención social.
- **Prerrequisitos:** HSS-PSY-005 (obligatorio)
- **Objetivos:** Aplicar teorías de psicología social moderna, entender identidad social, analizar estereotipos y prejuicios, gestionar dinámicas grupales, resolver conflictos.
- **Competencias:** Analizar procesos sociales complejos, intervenir en conflictos grupales, entender formación de identidad y prejuicios.
- **Duración:** 6-8 semanas
- **Módulos:** Teorías de la psicología social moderna | Identidad social | Estereotipos y prejuicios | Dinámicas grupales avanzadas | Resolución de conflictos | Intervención social
- **Proyecto final:** "Intervención en un conflicto grupal" — diseño e implementación de una estrategia de resolución de conflictos basada en teoría de la psicología social.
- **Bibliography:** Hewstone (2015) "Social Psychology: An Introduction"; Brown (2000) "Group Processes: Dynamics within and Between Groups".

### HSS-SOC-003 Psicología social aplicada a organizaciones
- **Nivel:** L2
- **Descripción:** Aplicación de la psicología social a organizaciones, cultura organizacional, liderazgo social, cambio organizacional, comunicación organizacional, equipos de trabajo.
- **Prerrequisitos:** HSS-PSY-005, BUS-ADM-001 (ambos obligatorios)
- **Objetivos:** Aplicar psicología social a organizaciones, entender cultura organizacional, analizar liderazgo social, gestionar cambio organizacional, mejorar comunicación organizacional.
- **Competencias:** Aplicar principios de psicología social al contexto organizacional, facilitar cambio organizacional, mejorar dinámicas de equipos.
- **Duración:** 4-6 semanas
- **Módulos:** Psicología social en organizaciones | Cultura organizacional | Liderazgo social | Cambio organizacional | Comunicación organizacional | Equipos de trabajo
- **Proyecto final:** "Diagnóstico de cultura organizacional" — evaluación de la cultura de una organización con recomendaciones de mejora.
- **Bibliography:** Schein (2010) "Organizational Culture and Leadership"; Hatch (2018) "Organization Theory".

### HSS-POL-001 Ciencia política
- **Nivel:** L0-L1
- **Descripción:** Estudio de la política, sistemas políticos, teorías del Estado, democracia, autoritarismo, partidos políticos, elecciones, comportamiento político.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender conceptos políticos básicos, analizar sistemas políticos, comprender teorías del Estado, diferenciar democracia y autoritarismo, entender partidos y elecciones.
- **Competencias:** Analizar fenómenos políticos, entender funcionamiento de sistemas políticos, evaluar procesos democráticos.
- **Duración:** 4-6 semanas
- **Módulos:** Estudio de la política | Sistemas políticos | Teorías del Estado | Democracia y autoritarismo | Partidos políticos | Elecciones | Comportamiento político
- **Proyecto final:** "Análisis de un sistema político" — estudio de un sistema político concreto con aplicación de conceptos del curso.
- **Bibliography:** Heywood (2019) "Politics"; Roskin (2017) "Political Science: An Introduction".

### HSS-POL-002 Relaciones internacionales
- **Nivel:** L2
- **Descripción:** Sistema internacional, teorías de relaciones internacionales, poder y seguridad, organizaciones internacionales, derecho internacional, conflictos y cooperación, globalización.
- **Prerrequisitos:** HSS-POL-001 (obligatorio)
- **Objetivos:** Entender sistema internacional, aplicar teorías de relaciones internacionales, analizar poder y seguridad, entender organizaciones internacionales, analizar conflictos y cooperación.
- **Competencias:** Analizar eventos internacionales, entender dinámicas de poder global, evaluar papel de organizaciones internacionales.
- **Duración:** 6-8 semanas
- **Módulos:** Sistema internacional | Teorías de relaciones internacionales | Poder y seguridad | Organizaciones internacionales | Derecho internacional | Conflictos y cooperación | Globalización
- **Proyecto final:** "Análisis de un conflicto internacional" — estudio de un conflicto contemporáneo con teorías de relaciones internacionales.
- **Bibliography:** Baylis (2017) "The Globalization of World Politics"; Goldstein (2018) "International Relations".

### HSS-COM-001 Comunicación social
- **Nivel:** L1
- **Descripción:** Procesos de comunicación, medios de comunicación, opinión pública, comunicación de masas, redes sociales y sociedad, efectos de los medios, ética en comunicación.
- **Prerrequisitos:** HSS-SOC-001 (obligatorio)
- **Objetivos:** Entender procesos de comunicación, analizar medios de comunicación, comprender opinión pública, estudiar comunicación de masas, entender efectos de los medios.
- **Competencias:** Analizar procesos comunicacionales, entender papel de los medios en la sociedad, evaluar efectos comunicacionales.
- **Duración:** 4-6 semanas
- **Módulos:** Procesos de comunicación | Medios de comunicación | Opinión pública | Comunicación de masas | Redes sociales y sociedad | Efectos de los medios | Ética en comunicación
- **Proyecto final:** "Análisis de un medio de comunicación" — estudio de un medio (periódico, televisión, red social) con conceptos de comunicación social.
- **Bibliography:** McQuail (2010) "McQuail's Mass Communication Theory"; Baran (2019) "Introduction to Mass Communication".

### HSS-EDU-001 Educación y pedagogía
- **Nivel:** L1
- **Descripción:** Fundamentos de la educación, teorías del aprendizaje educativo, diseño instruccional, evaluación educativa, gestión del aula, inclusión educativa.
- **Prerrequisitos:** HSS-PSY-003 (obligatorio)
- **Objetivos:** Entender fundamentos de la educación, aplicar teorías del aprendizaje educativo, diseñar instrucción, evaluar aprendizajes, gestionar aulas, promover inclusión.
- **Competencias:** Diseñar experiencias de aprendizaje, evaluar estudiantes, gestionar entornos educativos, aplicar principios de inclusión.
- **Duración:** 4-6 semanas
- **Módulos:** Fundamentos de la educación | Teorías del aprendizaje educativo | Diseño instruccional | Evaluación educativa | Gestión del aula | Inclusión educativa
- **Proyecto final:** "Plan de clase completo" — diseño de una unidad de enseñanza con objetivos, actividades y evaluación.
- **Bibliography:** Woolfolk (2019) "Educational Psychology"; Bruner (1996) "The Culture of Education".

### HSS-EDU-002 Investigación social
- **Nivel:** L2
- **Descripción:** Métodos de investigación social, diseño de estudios, recolección de datos cualitativos y cuantitativos, análisis de datos, ética en investigación, reporte de resultados.
- **Prerrequisitos:** HSS-SOC-001, MAT-STA-001 (ambos obligatorios)
- **Objetivos:** Diseñar investigaciones sociales, recolectar datos cualitativos y cuantitativos, analizar datos, aplicar ética en investigación, reportar resultados.
- **Competencias:** Conducir investigaciones sociales, analizar datos de investigación, comunicar hallazgos de manera ética.
- **Duración:** 6-8 semanas
- **Módulos:** Métodos de investigación social | Diseño de estudios | Recolección de datos cualitativos | Recolección de datos cuantitativos | Análisis de datos | Ética en investigación | Reporte de resultados
- **Proyecto final:** "Proyecto de investigación social" — diseño y ejecución de un mini-estudio de investigación con reporte de resultados.
- **Bibliography:** Neuman (2019) "Social Research Methods"; Creswell (2014) "Research Design: Qualitative, Quantitative, and Mixed Methods Approaches".

### HSS-EDU-003 Métodos cuantitativos y cualitativos
- **Nivel:** L2
- **Descripción:** Métodos cuantitativos (encuestas, experimentos, análisis estadístico), métodos cualitativos (entrevistas, grupos focales, observación, análisis de contenido), métodos mixtos, integración de datos.
- **Prerrequisitos:** HSS-EDU-002 (obligatorio)
- **Objetivos:** Aplicar métodos cuantitativos y cualitativos, diseñar estudios de métodos mixtos, integrar datos de diferentes tipos.
- **Competencias:** Diseñar y ejecutar estudios con métodos cuantitativos, cualitativos y mixtos, integrar hallazgos de diferentes enfoques.
- **Duración:** 4-6 semanas
- **Módulos:** Métodos cuantitativos | Métodos cualitativos | Métodos mixtos | Integración de datos | Análisis de datos mixtos | Diseño de estudios mixtos
- **Proyecto final:** "Estudio de métodos mixtos" — diseño de un estudio que combine métodos cuantitativos y cualitativos con integración de resultados.
- **Bibliography:** Creswell (2014) "Research Design"; Bryman (2016) "Social Research Methods".

---

## 15. Facultad HUM — Filosofía, Historia y Humanidades (16 cursos)

### HUM-001 Introducción a la filosofía
- **Nivel:** L0-L1
- **Descripción:** ¿Qué es la filosofía?, ramas de la filosofía, pensamiento crítico básico, argumentos filosóficos, filósofos principales, filosofía en la vida cotidiana.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender qué es la filosofía, identificar ramas filosóficas, aplicar pensamiento crítico básico, analizar argumentos filosóficos, conocer filósofos principales.
- **Competencias:** Pensar filosóficamente, analizar argumentos, aplicar reflexión filosófica a problemas cotidianos.
- **Duración:** 4-6 semanas
- **Módulos:** ¿Qué es la filosofía? | Ramas de la filosofía | Pensamiento crítico básico | Argumentos filosóficos | Filósofos principales | Filosofía en la vida cotidiana
- **Proyecto final:** "Ensayo filosófico corto" — texto de 800-1200 palabras argumentando una posición filosófica.
- **Bibliography:** Russell (1912) "The Problems of Philosophy"; Nagel (1987) "What Does It All Mean?".

### HUM-002 Historia de la filosofía
- **Nivel:** L1
- **Descripción:** Filosofía antigua (griegos), filosofía medieval, filosofía moderna, filosofía contemporánea, movimientos principales, filósofos clave de cada época.
- **Prerrequisitos:** HUM-001 (obligatorio)
- **Objetivos:** Conocer historia de la filosofía, identificar movimientos principales, conocer filósofos clave, entender desarrollo del pensamiento filosófico.
- **Competencias:** Contextualizar ideas filosóficas en su época, comparar filósofos de diferentes períodos, entender evolución del pensamiento.
- **Duración:** 6-8 semanas
- **Módulos:** Filosofía antigua | Filosofía medieval | Filosofía moderna | Filosofía contemporánea | Movimientos principales | Filósofos clave
- **Proyecto final:** "Comparativa de dos filósofos" — análisis comparativo del pensamiento de dos filósofos de diferentes épocas.
- **Bibliography:** Kenny (2010) "A New History of Western Philosophy"; Copleston (2003) "A History of Philosophy".

### HUM-003 Filosofía de la ciencia
- **Nivel:** L2
- **Descripción:** Naturaleza de la ciencia, método científico, demarcación ciencia/pseudociencia, realismo vs instrumentalismo, explicación científica, progreso científico, filosofía de la física y biología.
- **Prerrequisitos:** HUM-001 (obligatorio)
- **Objetivos:** Entender naturaleza de la ciencia, aplicar método científico, distinguir ciencia de pseudociencia, debatir realismo vs instrumentalismo, entender progreso científico.
- **Competencias:** Evaluar afirmaciones científicas, entender fundamentos filosóficos de la ciencia, analizar debates en filosofía de la ciencia.
- **Duración:** 4-6 semanas
- **Módulos:** Naturaleza de la ciencia | Método científico | Demarcación ciencia/pseudociencia | Realismo vs instrumentalismo | Explicación científica | Progreso científico
- **Proyecto final:** "Análisis de un debate en filosofía de la ciencia" — estudio de un controversy (ej: creaciónismo vs evolución, cambio climático) con herramientas filosóficas.
- **Bibliography:** Chalmers (2013) "What Is This Thing Called Science?"; Popper (1959) "The Logic of Scientific Discovery".

### HUM-004 Epistemología
- **Nivel:** L2
- **Descripción:** Teoría del conocimiento, fuentes del conocimiento, escepticismo, justificación, verdad, creencia, teorías de la verdad, conocimiento empírico vs a priori.
- **Prerrequisitos:** HUM-001 (obligatorio)
- **Objetivos:** Entender teoría del conocimiento, analizar fuentes del conocimiento, entender escepticismo, debatir justificación y verdad, comparar teorías de la verdad.
- **Competencias:** Evaluar reclamos de conocimiento, entender límites del conocimiento, argumentar sobre qué es saber algo.
- **Duración:** 4-6 semanas
- **Módulos:** Teoría del conocimiento | Fuentes del conocimiento | Escepticismo | Justificación y verdad | Teorías de la verdad | Conocimiento empírico vs a priori
- **Proyecto final:** "Ensayo epistemológico" — argumento filosófico sobre una cuestión de teoría del conocimiento (ej: ¿podemos saber algo con certeza?).
- **Bibliography:** Audi (2010) "Epistemology: A Contemporary Introduction"; BonJour (2002) "Philosophical Problems of Knowledge".

### HUM-005 Ética
- **Nivel:** L1
- **Descripción:** Teorías éticas principales (utilitarismo, deontología, ética de las virtudes), ética aplicada básica, toma de decisiones éticas, relativismo vs objetivismo moral, ética en la vida cotidiana.
- **Prerrequisitos:** HUM-001 (obligatorio)
- **Objetivos:** Entender teorías éticas principales, aplicar ética a decisiones cotidianas, debatir relativismo vs objetivismo, razonar éticamente.
- **Competencias:** Tomar decisiones éticas fundamentadas, evaluar acciones desde diferentes marcos éticos, reconocer dilemas morales.
- **Duración:** 4-6 semanas
- **Módulos:** Utilitarismo | Deontología | Ética de las virtudes | Ética aplicada básica | Toma de decisiones éticas | Relativismo vs objetivismo moral | Ética en la vida cotidiana
- **Proyecto final:** "Análisis ético de un dilema" — aplicación de teorías éticas a un dilema moral concreto con argumentación fundamentada.
- **Bibliography:** Rachels (2018) "The Elements of Moral Philosophy"; Sandel (2009) "Justice: What's the Right Thing to Do?".

### HUM-006 Ética aplicada a IA
- **Nivel:** L2-L3
- **Descripción:** Ética de la inteligencia artificial, sesgo algorítmico, transparencia, responsabilidad de sistemas autónomos, privacidad en IA, impacto laboral de la IA, gobernanza ética de IA.
- **Prerrequisitos:** HUM-005, IAI-FOU-001 (ambos obligatorios)
- **Objetivos:** Aplicar ética a sistemas de IA, identificar sesgos algorítmicos, debatir responsabilidad de sistemas autónomos, entender privacidad en IA, analizar impacto laboral.
- **Competencias:** Evaluar implicaciones éticas de IA, proponer gobernanza ética de sistemas de IA, identificar y mitigar sesgos algorítmicos.
- **Duración:** 4-6 semanas
- **Módulos:** Ética de la IA | Sesgo algorítmico | Transparencia en IA | Responsabilidad de sistemas autónomos | Privacidad en IA | Impacto laboral de la IA | Gobernanza ética de IA
- **Proyecto final:** "Marco ético para un sistema de IA" — propuesta de principios y controles éticos para una aplicación de IA específica.
- **Bibliography:** Floridi (2018) "Soft Ethics and the Governance of the Digital"; Boddington (2017) "Towards a Code of Ethics for Artificial Intelligence".

### HUM-007 Lógica formal
- **Nivel:** L0-L1
- **Descripción:** Lógica proposicional, conectivos lógicos, tablas de verdad, validez, equivalencias lógicas, silogismos, lógica de predicados básica, demostraciones formales.
- **Prerrequisitos:** MAT-DIS-002 (recomendado)
- **Objetivos:** Usar lógica proposicional, construir tablas de verdad, evaluar validez de argumentos, usar equivalencias lógicas, entender silogismos, introducirse a lógica de predicados.
- **Competencias:** Evaluar validez de argumentos, construir demostraciones lógicas simples, identificar errores de razonamiento formal.
- **Duración:** 4-6 semanas
- **Módulos:** Lógica proposicional | Conectivos lógicos | Tablas de verdad | Validez de argumentos | Equivalencias lógicas | Silogismos | Lógica de predicados básica
- **Proyecto final:** "Demostración de validez de un argumento" — análisis formal de un argumento con tablas de verdad y reglas de inferencia.
- **Bibliography:** Copi (2010) "Introduction to Logic"; Hurley (2014) "A Concise Introduction to Logic".

### HUM-008 Pensamiento crítico
- **Nivel:** L1
- **Descripción:** Habilidades de pensamiento crítico, análisis de argumentos, detección de falacias, evaluación de evidencia, razonamiento científico, toma de decisiones basada en evidencia, metacognición.
- **Prerrequisitos:** HUM-007 (obligatorio)
- **Objetivos:** Aplicar pensamiento crítico, analizar argumentos, detectar falacias, evaluar evidencia, usar razonamiento científico, tomar decisiones basadas en evidencia.
- **Competencias:** Evaluar información críticamente, identificar manipulaciones argumentativas, tomar decisiones fundamentadas en evidencia.
- **Duración:** 4-6 semanas
- **Módulos:** Habilidades de pensamiento crítico | Análisis de argumentos | Detección de falacias | Evaluación de evidencia | Razonamiento científico | Toma de decisiones basada en evidencia | Metacognición
- **Proyecto final:** "Análisis crítico de una noticia o publicación" — evaluación crítica de una fuente de información con detección de falacias y evaluación de evidencia.
- **Bibliography:** Paul (2012) "Critical Thinking: Tools for Taking Charge of Your Learning"; Stanovich (2010) "How to Think Straight About Psychology".

### HUM-009 Historia universal
- **Nivel:** L0-L1
- **Descripción:** Civilizaciones antiguas, edad media, edad moderna, edad contemporánea, eventos históricos principales, procesos históricos, interpretación de fuentes históricas.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Conocer períodos principales de la historia humana, entender eventos históricos principales, interpretar fuentes históricas, comprender procesos de cambio social.
- **Competencias:** Contextualizar eventos históricos, analizar fuentes históricas, entender procesos de cambio a largo plazo.
- **Duración:** 6-8 semanas
- **Módulos:** Civilizaciones antiguas | Edad media | Edad moderna | Edad contemporánea | Eventos históricos principales | Procesos históricos | Interpretación de fuentes históricas
- **Proyecto final:** "Análisis de un período histórico" — estudio profundo de un período con análisis de causas, consecuencias y fuentes primarias.
- **Bibliography:** McNeill (1999) "The Rise of the West"; Spielvogel (2017) "Western Civilization".

### HUM-010 Historia de la ciencia
- **Nivel:** L1-L2
- **Descripción:** Desarrollo histórico de la ciencia, revolución científica, ilustración y ciencia, ciencia en el siglo XIX y XX, mujeres en la ciencia, relación ciencia-sociedad.
- **Prerrequisitos:** HUM-009 (obligatorio)
- **Objetivos:** Entender desarrollo histórico de la ciencia, contextualizar revolución científica, entender relación ciencia-sociedad, reconocer contribuciones históricas.
- **Competencias:** Analizar el desarrollo de ideas científicas, entender interacción entre ciencia y sociedad, contextualizar descubrimientos científicos.
- **Duración:** 4-6 semanas
- **Módulos:** Desarrollo histórico de la ciencia | Revolución científica | Ilustración y ciencia | Ciencia en el siglo XIX y XX | Mujeres en la ciencia | Relación ciencia-sociedad
- **Proyecto final:** "Biografía científica de un descubridor" — investigación y presentación de la vida y obra de un científico histórico.
- **Bibliography:** Dear (2015) "The Intelligibility of Nature"; Shapin (1996) "The Scientific Revolution".

### HUM-011 Historia de la tecnología
- **Nivel:** L1-L2
- **Descripción:** Evolución de la tecnología, revoluciones industriales, tecnologías de la información, impacto social de la tecnología, historia de la computación, ética tecnológica histórica.
- **Prerrequisitos:** HUM-009 (obligatorio)
- **Objetivos:** Entender evolución tecnológica, analizar revoluciones industriales, entender historia de la computación, evaluar impacto social de la tecnología.
- **Competencias:** Contextualizar desarrollos tecnológicos, entender impacto social de tecnologías, analizar historia de la computación.
- **Duración:** 4-6 semanas
- **Módulos:** Evolución de la tecnología | Revoluciones industriales | Tecnologías de la información | Impacto social de la tecnología | Historia de la computación | Ética tecnológica histórica
- **Proyecto final:** "Línea de tiempo de una tecnología" — análisis del desarrollo histórico de una tecnología específica con sus impactos sociales.
- **Bibliography:** McClellan (2006) "Science and Technology in World History"; Pacey (1990) "Technology in World Civilization".

### HUM-012 Historia económica
- **Nivel:** L2
- **Descripción:** Evolución de los sistemas económicos, mercantilismo, capitalismo, socialismo, revoluciones industriales y económicas, crises económicas históricas, pensamiento económico histórico.
- **Prerrequisitos:** HUM-009, BUS-ECO-001 (ambos obligatorios)
- **Objetivos:** Entender evolución de sistemas económicos, analizar mercantilismo, capitalismo y socialismo, entender crisis económicas históricas, conocer pensamiento económico histórico.
- **Competencias:** Analizar desarrollo de sistemas económicos, entender contexto histórico de teorías económicas, evaluar crisis económicas del pasado.
- **Duración:** 4-6 semanas
- **Módulos:** Evolución de sistemas económicos | Mercantilismo | Capitalismo | Socialismo | Revoluciones industriales y económicas | Crisis económicas históricas | Pensamiento económico histórico
- **Proyecto final:** "Análisis de una crisis económica histórica" — estudio de una crisis (ej: Gran Depresión) con causas, consecuencias y lecciones.
- **Bibliography:** Landes (1998) "The Wealth and Poverty of Nations"; Ferguson (2008) "The Ascent of Money".

### HUM-013 Historia del arte
- **Nivel:** L1
- **Descripción:** Historia del arte, movimientos artísticos principales, análisis de obras de arte, contexto histórico del arte, estilos artísticos, apreciación artística.
- **Prerrequisitos:** HUM-009 (obligatorio)
- **Objetivos:** Conocer movimientos artísticos principales, analizar obras de arte, entender contexto histórico del arte, identificar estilos, desarrollar apreciación artística.
- **Competencias:** Analizar obras de arte, contextualizar creaciones artísticas, identificar estilos y movimientos, apreciar el arte históricamente.
- **Duración:** 4-6 semanas
- **Módulos:** Historia del arte | Movimientos artísticos principales | Análisis de obras de arte | Contexto histórico del arte | Estilos artísticos | Apreciación artística
- **Proyecto final:** "Análisis de una obra de arte" — estudio profundo de una obra con contexto histórico, estilo y significado.
- **Bibliography:** Gombrich (1995) "The Story of Art"; Stokstad (2017) "Art History".

### HUM-014 Literatura
- **Nivel:** L1
- **Descripción:** Análisis literario, géneros literarios, elementos narrativos, poesía, teatro, crítica literaria, contexto histórico-literario, grandes autores.
- **Prerrequisitos:** LNG-ESP-001 (obligatorio)
- **Objetivos:** Analizar textos literarios, identificar géneros y elementos narrativos, entender poesía y teatro, aplicar crítica literaria básica, contextualizar obras literarias.
- **Competencias:** Analizar literatura, interpretar textos, escribir análisis literario, entender contexto histórico-literario.
- **Duración:** 4-6 semanas
- **Módulos:** Análisis literario | Géneros literarios | Elementos narrativos | Poesía | Teatro | Crítica literaria | Contexto histórico-literario | Grandes autores
- **Proyecto final:** "Ensayo literario" — análisis de una obra literaria con argumentos, evidencia textual y contexto.
- **Bibliography:** Abrams (2015) "A Glossary of Literary Terms"; Baldick (2015) "The Oxford Dictionary of Literary Terms".

### HUM-015 Estética
- **Nivel:** L2
- **Descripción:** Filosofía del arte, naturaleza de la belleza, juicios estéticos, experiencia estética, arte y emoción, teorías del arte contemporáneo, estética aplicada al diseño y tecnología.
- **Prerrequisitos:** HUM-001, HUM-013 (ambos obligatorios)
- **Objetivos:** Entender filosofía del arte, debatir naturaleza de la belleza, analizar juicios estéticos, entender experiencia estética, aplicar estética al diseño y tecnología.
- **Competencias:** Argumentar sobre arte y belleza, evaluar experiencias estéticas, aplicar criterios estéticos al diseño y tecnología.
- **Duración:** 4-6 semanas
- **Módulos:** Filosofía del arte | Naturaleza de la belleza | Juicios estéticos | Experiencia estética | Arte y emoción | Teorías del arte contemporáneo | Estética aplicada al diseño y tecnología
- **Proyecto final:** "Ensayo estético" — argumento filosófico sobre una cuestión estética (ej: ¿puede ser arte un objeto producido por IA?).
- **Bibliography:** Danto (2013) "What Art Is"; Eaton (2013) "Aesthetics and the Good Life".

### HUM-016 Religión y pensamiento comparado
- **Nivel:** L1-L2
- **Descripción:** Principales tradiciones religiosas, filosofía de la religión, comparaciones entre tradiciones, ateísmo y agnosticismo, religión y sociedad, pluralismo religioso.
- **Prerrequisitos:** HUM-001 (obligatorio)
- **Objetivos:** Conocer tradiciones religiosas principales, entender filosofía de la religión, comparar tradiciones, entender ateísmo y agnosticismo, analizar religión y sociedad.
- **Competencias:** Comparar sistemas de creencias, entender papel de la religión en sociedad, respetar diversidad religiosa y no religiosa.
- **Duración:** 4-6 semanas
- **Módulos:** Tradiciones religiosas principales | Filosofía de la religión | Comparaciones entre tradiciones | Ateísmo y agnosticismo | Religión y sociedad | Pluralismo religioso
- **Proyecto final:** "Comparativa de dos tradiciones" — análisis comparativo de dos sistemas religiosos o filosóficos sobre una cuestión específica (ej: la muerte, la ética).
- **Bibliography:** Smith (1991) "The World's Religions"; Pals (2015) "Eight Theories of Religion".

---

## 16. Facultad LRN — Aprendizaje y Desarrollo Profesional (17 cursos)

### LRN-001 Aprender a aprender
- **Nivel:** L0
- **Descripción:** Cómo funciona el aprendizaje, metacognición, estrategias de estudio efectivas, ciclo de aprendizaje, mentalidad de crecimiento, barreras del aprendizaje.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Entender cómo se aprende, aplicar estrategias de estudio, usar metacognición, desarrollar mentalidad de crecimiento, identificar barreras del aprendizaje.
- **Competencias:** Aprender de forma más efectiva, monitorear propio aprendizaje, aplicar técnicas de estudio basadas en evidencia.
- **Duración:** 2-3 semanas
- **Módulos:** Cómo funciona el aprendizaje | Metacognición | Estrategias de estudio efectivas | Ciclo de aprendizaje | Mentalidad de crecimiento | Barreras del aprendizaje
- **Proyecto final:** "Plan de aprendizaje personal" — diseño de una estrategia de estudio para una habilidad o conocimiento específico.
- **Bibliography:** Oakley (2014) "A Mind for Numbers"; Brown (2014) "Make It Stick".

### LRN-002 Memoria y aprendizaje
- **Nivel:** L0-L1
- **Descripción:** Tipos de memoria, cómo funciona la memoria, técnicas de memorización (espaciado, repetición, mnemotecnia), olvido, consolidación de memoria, aplicación al estudio.
- **Prerrequisitos:** LRN-001 (obligatorio)
- **Objetivos:** Entender tipos de memoria, aplicar técnicas de memorización, entender olvido y consolidación, aplicar al estudio.
- **Competencias:** Memorizar información de forma efectiva, usar repaso espaciado, aplicar mnemotecnia.
- **Duración:** 3-4 semanas
- **Módulos:** Tipos de memoria | Cómo funciona la memoria | Técnicas de memorización | Repaso espaciado y mnemotecnia | Olvido y consolidación | Aplicación al estudio
- **Proyecto final:** "Sistema de memorización personal" — diseño de un sistema de repaso y memorización para un tema específico.
- **Bibliography:** Roediger (2011) "Make It Stick"; Ebbinghaus (1885) "Memory: A Contribution to Experimental Psychology".

### LRN-003 Técnicas de estudio
- **Nivel:** L0-L1
- **Descripción:** Técnicas de estudio activo, lectura crítica, toma de notas, resúmenes, mapas conceptuales, autoexplicación, práctica recuperativa, interleaving.
- **Prerrequisitos:** LRN-001 (obligatorio)
- **Objetivos:** Aplicar técnicas de estudio activo, leer críticamente, tomar notas efectivas, usar mapas conceptuales, practicar recuperación activa.
- **Competencias:** Estudiar de forma activa, retener información mejor, organizar conocimientos visualmente.
- **Duración:** 3-4 semanas
- **Módulos:** Estudio activo | Lectura crítica | Toma de notas | Resúmenes y mapas conceptuales | Autoexplicación | Práctica recuperativa | Interleaving
- **Proyecto final:** "Sistema de notas para un curso" — diseño de un sistema completo de toma de notas y repaso para una materia específica.
- **Bibliography:** Newport (2006) "How to Become a Straight-A Student"; Young (2019) "Ultralearning".

### LRN-004 Metacognición
- **Nivel:** L1
- **Descripción:** Pensar sobre el propio pensamiento, monitoreo del aprendizaje, regulación del aprendizaje, autoconocimiento cognitivo, estrategias de metacognición, transferencia de aprendizaje.
- **Prerrequisitos:** LRN-002 (obligatorio)
- **Objetivos:** Aplicar metacognición, monitorear propio aprendizaje, regular estrategias de estudio, desarrollar autoconocimiento cognitivo, facilitar transferencia de aprendizaje.
- **Competencias:** Monitorear comprensión, ajustar estrategias de estudio, transferir conocimientos a nuevos contextos.
- **Duración:** 3-4 semanas
- **Módulos:** Pensar sobre el pensamiento | Monitoreo del aprendizaje | Regulación del aprendizaje | Autoconocimiento cognitivo | Estrategias de metacognición | Transferencia de aprendizaje
- **Proyecto final:** "Diario de metacognición" — registro de procesos de aprendizaje con reflexión sobre estrategias y resultados.
- **Bibliography:** Flavell (1979) "Metacognition and Cognitive Monitoring"; Zimmerman (2002) "Becoming a Self-Regulated Learner".

### LRN-005 Investigación científica
- **Nivel:** L1-L2
- **Descripción:** Método científico, formulación de hipótesis, diseño de experimentos, recolección y análisis de datos, interpretación de resultados, comunicación científica, ética en investigación.
- **Prerrequisitos:** MAT-STA-001, HUM-004 (ambos obligatorios)
- **Objetivos:** Aplicar método científico, formular hipótesis, diseñar experimentos, analizar datos, comunicar resultados científicos, aplicar ética en investigación.
- **Competencias:** Conducir investigación científica básica, analizar datos de investigación, escribir informes científicos, respetar ética investigativa.
- **Duración:** 6-8 semanas
- **Módulos:** Método científico | Formulación de hipótesis | Diseño de experimentos | Recolección y análisis de datos | Interpretación de resultados | Comunicación científica | Ética en investigación
- **Proyecto final:** "Proyecto de investigación científica" — diseño y ejecución de un mini-estudio científico con informe de resultados.
- **Bibliography:** Popper (1959) "The Logic of Scientific Discovery"; Creswell (2014) "Research Design".

### LRN-006 Lectura académica
- **Nivel:** L0-L1
- **Descripción:** Lectura de textos académicos, estrategias de lectura, comprensión de textos complejos, toma de notas de lectura, identificación de ideas principales, lectura crítica de fuentes académicas.
- **Prerrequisitos:** LNG-ESP-001 (obligatorio)
- **Objetivos:** Leer textos académicos, aplicar estrategias de lectura, comprender textos complejos, tomar notas de lectura, identificar ideas principales, leer críticamente fuentes académicas.
- **Competencias:** Leer y entender textos académicos, extraer información clave, evaluar fuentes académicas.
- **Duración:** 3-4 semanas
- **Módulos:** Lectura de textos académicos | Estrategias de lectura | Comprensión de textos complejos | Toma de notas de lectura | Identificación de ideas principales | Lectura crítica de fuentes académicas
- **Proyecto final:** "Resumen crítico de un artículo académico" — resumen y evaluación de un artículo académico con identificación de argumentos y evidencia.
- **Bibliography:** Graff (2014) "They Say / I Say"; Bean (2011) "Engaging Ideas".

### LRN-007 Gestión del conocimiento
- **Nivel:** L1
- **Descripción:** Gestión del conocimiento personal, sistemas de organización de información, toma de notas digitales, bases de conocimiento personal, captura y recuperación de información, compartición de conocimiento.
- **Prerrequisitos:** LRN-003 (obligatorio)
- **Objetivos:** Gestionar conocimiento personal, organizar información, usar herramientas de toma de notas digitales, construir base de conocimiento personal, capturar y recuperar información.
- **Competencias:** Organizar información de forma efectiva, construir sistemas personales de conocimiento, recuperar información cuando se necesita.
- **Duración:** 3-4 semanas
- **Módulos:** Gestión del conocimiento personal | Sistemas de organización de información | Toma de notas digitales | Bases de conocimiento personal | Captura y recuperación de información | Compartición de conocimiento
- **Proyecto final:** "Sistema de gestión del conocimiento personal" — diseño e implementación de un sistema para organizar y recuperar información de aprendizaje.
- **Bibliography:** Allert (2006) "Personal Knowledge Management"; Tiago (2022) "Building a Second Brain".

### LRN-008 Escritura de investigaciones
- **Nivel:** L1-L2
- **Descripción:** Escritura de artículos de investigación, estructura de papers académicos, revisión de literatura, metodología, resultados, discusión, citas y referencias, publicación académica.
- **Prerrequisitos:** LRN-005, LNG-COM-003 (ambos obligatorios)
- **Objetivos:** Escribir artículos de investigación, estructurar papers académicos, hacer revisión de literatura, describir metodología, presentar resultados y discusión, usar citas y referencias.
- **Competencias:** Escribir artículos de investigación, estructurar papers académicos, comunicar hallazgos de investigación, aplicar normas de citación.
- **Duración:** 6-8 semanas
- **Módulos:** Escritura de artículos de investigación | Estructura de papers académicos | Revisión de literatura | Metodología | Resultados y discusión | Citas y referencias | Publicación académica
- **Proyecto final:** "Artículo de investigación completo" — paper académico completo con todas las secciones estándar.
- **Bibliography:** Swales (2012) "Academic Writing for Graduate Students"; Bailey (2018) "Academic Writing: A Handbook for International Students".

### LRN-009 Gestión del tiempo
- **Nivel:** L0-L1
- **Descripción:** Principios de gestión del tiempo, priorización (matriz de Eisenhower), planificación, combate de la procrastinación, herramientas de productividad, equilibrio vida-trabajo-estudio.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Aplicar principios de gestión del tiempo, priorizar tareas, planificar efectivamente, combatir procrastinación, usar herramientas de productividad, equilibrar vida-trabajo-estudio.
- **Competencias:** Gestionar tiempo de forma efectiva, priorizar tareas importantes, reducir procrastinación, mantener equilibrio.
- **Duración:** 2-3 semanas
- **Módulos:** Principios de gestión del tiempo | Priorización | Planificación | Combate de la procrastinación | Herramientas de productividad | Equilibrio vida-trabajo-estudio
- **Proyecto final:** "Sistema de gestión del tiempo personal" — diseño de un sistema de planificación y priorización para una semana de estudio y trabajo.
- **Bibliography:** Allen (2015) "Getting Things Done"; Covey (1989) "The 7 Habits of Highly Effective People".

### LRN-010 Organización personal
- **Nivel:** L0-L1
- **Descripción:** Organización de espacios físicos y digitales, sistemas de archivo, gestión de tareas, rutinas y hábitos, minimalismo y productividad, herramientas de organización.
- **Prerrequisitos:** LRN-009 (recomendado)
- **Objetivos:** Organizar espacios físicos y digitales, crear sistemas de archivo, gestionar tareas, construir rutinas y hábitos, aplicar minimalismo y productividad.
- **Competencias:** Mantener espacios organizados, gestionar tareas de forma efectiva, construir hábitos productivos.
- **Duración:** 2-3 semanas
- **Módulos:** Organización de espacios | Sistemas de archivo | Gestión de tareas | Rutinas y hábitos | Minimalismo y productividad | Herramientas de organización
- **Proyecto final:** "Sistema de organización personal" — implementación de un sistema de organización para espacio físico y digital.
- **Bibliography:** Kondo (2014) "The Life-Changing Magic of Tidying Up"; Allen (2015) "Getting Things Done".

### LRN-011 Pensamiento sistémico
- **Nivel:** L2
- **Descripción:** Pensamiento sistémico, sistemas dinámicos, bucles de retroalimentación, pensamiento en niveles, sistemas complejos, aplicación a problemas reales.
- **Prerrequisitos:** HUM-008 (obligatorio)
- **Objetivos:** Aplicar pensamiento sistémico, analizar sistemas dinámicos, identificar bucles de retroalimentación, pensar en niveles, aplicar a problemas complejos.
- **Competencias:** Analizar problemas desde perspectiva sistémica, entender interdependencias, identificar puntos de palanca en sistemas.
- **Duración:** 4-6 semanas
- **Módulos:** Pensamiento sistémico | Sistemas dinámicos | Bucles de retroalimentación | Pensamiento en niveles | Sistemas complejos | Aplicación a problemas reales
- **Proyecto final:** "Análisis sistémico de un problema social o ambiental" — modelo de sistemas de un problema complejo con identificación de bucles y puntos de intervención.
- **Bibliography:** Meadows (2008) "Thinking in Systems"; Senge (2006) "The Fifth Discipline".

### LRN-012 Resolución de problemas
- **Nivel:** L1
- **Descripción:** Proceso de resolución de problemas, definición de problemas, generación de soluciones, evaluación de alternativas, implementación, monitoreo, técnicas creativas de resolución de problemas.
- **Prerrequisitos:** HUM-008 (obligatorio)
- **Objetivos:** Aplicar proceso de resolución de problemas, definir problemas claramente, generar soluciones, evaluar alternativas, implementar y monitorear.
- **Competencias:** Resolver problemas de forma estructurada, generar soluciones creativas, tomar decisiones de implementación.
- **Duración:** 3-4 semanas
- **Módulos:** Proceso de resolución de problemas | Definición de problemas | Generación de soluciones | Evaluación de alternativas | Implementación y monitoreo | Técnicas creativas de resolución de problemas
- **Proyecto final:** "Resolución de un problema real" — aplicación completa del proceso de resolución de problemas a un problema personal o académico.
- **Bibliography:** Polya (1945) "How to Solve It"; Shoemaker (2010) "Problem Solving 101".

### LRN-013 Toma de decisiones
- **Nivel:** L2
- **Descripción:** Proceso de toma de decisiones, tipos de decisiones, herramientas de decisión (matriz de decisión, análisis costo-beneficio), sesgos cognitivos, toma de decisiones bajo incertidumbre, decisiones grupales.
- **Prerrequisitos:** LRN-012, MAT-STA-001 (ambos obligatorios)
- **Objetivos:** Aplicar proceso de toma de decisiones, usar herramientas de decisión, identificar sesgos cognitivos, decidir bajo incertidumbre, participar en decisiones grupales.
- **Competencias:** Tomar decisiones estructuradas, evitar sesgos cognitivos, evaluar opciones bajo incertidumbre, facilitar decisiones grupales.
- **Duración:** 4-6 semanas
- **Módulos:** Proceso de toma de decisiones | Tipos de decisiones | Herramientas de decisión | Sesgos cognitivos | Decisiones bajo incertidumbre | Decisiones grupales
- **Proyecto final:** "Análisis de una decisión importante" — aplicación de herramientas de decisión a una decisión personal o profesional con evaluación de sesgos.
- **Bibliography:** Kahneman (2011) "Thinking, Fast and Slow"; Heath (2013) "Decisive".

### LRN-014 Liderazgo
- **Nivel:** L2
- **Descripción:** Teorías del liderazgo, estilos de liderazgo, liderazgo situacional, inteligencia emocional para líderes, liderazgo de equipos, desarrollo de líderes, ética del liderazgo.
- **Prerrequisitos:** BUS-ADM-001 (obligatorio)
- **Objetivos:** Entender teorías de liderazgo, aplicar estilos de liderazgo, usar liderazgo situacional, desarrollar inteligencia emocional, liderar equipos, aplicar ética del liderazgo.
- **Competencias:** Liderar equipos de forma efectiva, adaptar estilo de liderazgo, desarrollar inteligencia emocional, tomar decisiones éticas como líder.
- **Duración:** 4-6 semanas
- **Módulos:** Teorías del liderazgo | Estilos de liderazgo | Liderazgo situacional | Inteligencia emocional para líderes | Liderazgo de equipos | Desarrollo de líderes | Ética del liderazgo
- **Proyecto final:** "Plan de desarrollo de liderazgo" — autoevaluación y plan de crecimiento como líder con metas y estrategias.
- **Bibliography:** Northouse (2019) "Leadership: Theory and Practice"; Goleman (2004) "Primal Leadership".

### LRN-015 Gestión de equipos
- **Nivel:** L2
- **Descripción:** Gestión de equipos, formación de equipos, roles en equipos, dinámica de grupos, resolución de conflictos en equipos, liderazgo de equipos remotos, evaluación de desempeño de equipos.
- **Prerrequisitos:** LRN-014 (obligatorio)
- **Objetivos:** Gestionar equipos, formar equipos efectivos, entender roles y dinámica de grupos, resolver conflictos en equipos, liderar equipos remotos, evaluar desempeño de equipos.
- **Competencias:** Construir y liderar equipos, gestionar conflictos, facilitar colaboración, evaluar desempeño colectivo.
- **Duración:** 4-6 semanas
- **Módulos:** Gestión de equipos | Formación de equipos | Roles y dinámica de grupos | Resolución de conflictos en equipos | Liderazgo de equipos remotos | Evaluación de desempeño de equipos
- **Proyecto final:** "Plan de gestión de un equipo de proyecto" — diseño de estructura, roles, procesos y evaluación para un equipo de trabajo.
- **Bibliography:** Katzenbach (1993) "The Wisdom of Teams"; Lencioni (2002) "The Five Dysfunctions of a Team".

### LRN-016 Desarrollo profesional
- **Nivel:** L2
- **Descripción:** Desarrollo de carrera, autoconocimiento profesional, búsqueda de empleo, redacción de CV y carta de presentación, entrevistas de trabajo, networking profesional, crecimiento de carrera.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Desarrollar carrera profesional, conocer habilidades y fortalezas, buscar empleo efectivamente, crear CV y carta de presentación, tener éxito en entrevistas, hacer networking.
- **Competencias:** Gestionar desarrollo de carrera profesional, presentarse efectivamente a empleadores, construir redes profesionales.
- **Duración:** 3-4 semanas
- **Módulos:** Desarrollo de carrera | Autoconocimiento profesional | Búsqueda de empleo | Redacción de CV y carta de presentación | Entrevistas de trabajo | Networking profesional | Crecimiento de carrera
- **Proyecto final:** "Portafolio profesional" — CV, carta de presentación, perfil de LinkedIn y plan de desarrollo de carrera.
- **Bibliography:** Bolles (2021) "What Color Is Your Parachute?"; Yate (2018) "Knock 'Em Dead Resumes".

### LRN-017 Construcción de portafolio
- **Nivel:** L1
- **Descripción:** Construcción de portafolio profesional, selección de trabajos, presentación de proyectos, documentación de procesos, plataformas de portafolio, presentación de portafolio, uso del portafolio para buscar empleo o clientes.
- **Prerrequisitos:** Ninguno
- **Objetivos:** Construir portafolio profesional, seleccionar trabajos representativos, presentar proyectos, documentar procesos, usar plataformas de portafolio, presentar portafolio efectivamente.
- **Competencias:** Crear portafolio profesional, seleccionar y presentar trabajos, documentar procesos creativos o técnicos, usar portafolio para oportunidades laborales.
- **Duración:** 3-4 semanas
- **Módulos:** Construcción de portafolio | Selección de trabajos | Presentación de proyectos | Documentación de procesos | Plataformas de portafolio | Presentación de portafolio | Uso del portafolio para oportunidades
- **Proyecto final:** "Portafolio profesional completo" — portafolio con al menos 3 proyectos documentados y presentados en una plataforma online.
- **Bibliography:** Curry (2018) "The Portfolio Book"; Lankes (2014) "Portfolios for Professional Development".

---

## 17. Control de versiones del documento

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial con fichas académicas de todos los 324 cursos restantes | Open Knowledge |
