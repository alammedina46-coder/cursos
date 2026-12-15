// ============================================================================
// Open Knowledge - Definición de cursos MAT faltantes (18 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ MATEMÁTICAS — 18 cursos faltantes ============

  {
    "id": "mat-alg-002",
    "cursoId": "MAT-ALG-002",
    "titulo": "Ecuaciones y desigualdades",
    "descripcion": "Ecuaciones lineales de una y dos variables, desigualdades lineales, sistemas de ecuaciones lineales, aplicación a problemas.",
    "facultad": "MAT",
    "nivel": "L0-L1",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Ecuaciones lineales una variable", "lecciones": [
        { "titulo": "Planteo de ecuaciones lineales", "archivo": "L001.html" },
        { "titulo": "Resolución por despeje", "archivo": "L002.html" },
        { "titulo": "Ecuaciones con fracciones", "archivo": "L003.html" },
        { "titulo": "Ecuaciones con paréntesis", "archivo": "L004.html" },
        { "titulo": "Problemas con ecuaciones lineales", "archivo": "L005.html" }
      ]},
      { "titulo": "Desigualdades lineales", "lecciones": [
        { "titulo": "Desigualdades de primer grado", "archivo": "L006.html" },
        { "titulo": "Representación en recta numérica", "archivo": "L007.html" },
        { "titulo": "Desigualdades compuestas", "archivo": "L008.html" },
        { "titulo": "Problemas con desigualdades", "archivo": "L009.html" }
      ]},
      { "titulo": "Ecuaciones con dos variables", "lecciones": [
        { "titulo": "Ecuaciones de dos variables", "archivo": "L010.html" },
        { "titulo": "Graficar rectas en el plano", "archivo": "L011.html" },
        { "titulo": "Pendiente e intersecciones", "archivo": "L012.html" },
        { "titulo": "Ecuación general de la recta", "archivo": "L013.html" }
      ]},
      { "titulo": "Sistemas de ecuaciones", "lecciones": [
        { "titulo": "Sistemas de dos ecuaciones lineales", "archivo": "L014.html" },
        { "titulo": "Método de sustitución", "archivo": "L015.html" },
        { "titulo": "Método de igualación", "archivo": "L016.html" },
        { "titulo": "Método de reducción", "archivo": "L017.html" },
        { "titulo": "Problemas con sistemas", "archivo": "L018.html" }
      ]},
      { "titulo": "Aplicaciones a problemas", "lecciones": [
        { "titulo": "Modelado con ecuaciones", "archivo": "L019.html" },
        { "titulo": "Modelado con sistemas de ecuaciones", "archivo": "L020.html" },
        { "titulo": "Proyecto: Comparación de planes telefónicos", "archivo": "L021.html" }
      ]}
    ]
  },

  {
    "id": "mat-cal-001",
    "cursoId": "MAT-CAL-001",
    "titulo": "Cálculo diferencial",
    "descripcion": "Límites, continuidad, derivada, reglas de derivación, aplicaciones de la derivada (máximos, mínimos, tasas de cambio).",
    "facultad": "MAT",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Límites", "lecciones": [
        { "titulo": "Concepto de límite", "archivo": "L001.html" },
        { "titulo": "Cálculo de límites", "archivo": "L002.html" },
        { "titulo": "Límites laterales", "archivo": "L003.html" },
        { "titulo": "Límites en el infinito", "archivo": "L004.html" },
        { "titulo": "Continuidad", "archivo": "L005.html" }
      ]},
      { "titulo": "Derivada", "lecciones": [
        { "titulo": "Derivada como tasa de cambio", "archivo": "L006.html" },
        { "titulo": "Definición formal de derivada", "archivo": "L007.html" },
        { "titulo": "Interpretación geométrica", "archivo": "L008.html" },
        { "titulo": "Regla del potencia", "archivo": "L009.html" }
      ]},
      { "titulo": "Reglas de derivación", "lecciones": [
        { "titulo": "Regla del producto", "archivo": "L010.html" },
        { "titulo": "Regla del cociente", "archivo": "L011.html" },
        { "titulo": "Regla de la cadena", "archivo": "L012.html" },
        { "titulo": "Derivadas de funciones trigonométricas", "archivo": "L013.html" },
        { "titulo": "Derivadas de funciones exponenciales y logarítmicas", "archivo": "L014.html" }
      ]},
      { "titulo": "Aplicaciones de la derivada", "lecciones": [
        { "titulo": "Tasas de cambio relacionadas", "archivo": "L015.html" },
        { "titulo": "Máximos y mínimos locales", "archivo": "L016.html" },
        { "titulo": "Optimización", "archivo": "L017.html" },
        { "titulo": "Proyecto: Optimización de una lata cilíndrica", "archivo": "L018.html" }
      ]}
    ]
  },

  {
    "id": "mat-cal-002",
    "cursoId": "MAT-CAL-002",
    "titulo": "Cálculo integral",
    "descripcion": "Integrales indefinidas y definidas, Teorema Fundamental del Cálculo, técnicas de integración, aplicaciones (áreas, volúmenes).",
    "facultad": "MAT",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Integral indefinida", "lecciones": [
        { "titulo": "Antiderivadas", "archivo": "L001.html" },
        { "titulo": "Integral indefinida", "archivo": "L002.html" },
        { "titulo": "Propiedades de la integral", "archivo": "L003.html" },
        { "titulo": "Integrales básicas", "archivo": "L004.html" }
      ]},
      { "titulo": "Integral definida", "lecciones": [
        { "titulo": "Integral definida como área", "archivo": "L005.html" },
        { "titulo": "Propiedades de la integral definida", "archivo": "L006.html" },
        { "titulo": "Teorema Fundamental del Cálculo", "archivo": "L007.html" }
      ]},
      { "titulo": "Técnicas de integración", "lecciones": [
        { "titulo": "Integración por sustitución", "archivo": "L008.html" },
        { "titulo": "Integración por partes", "archivo": "L009.html" },
        { "titulo": "Fracciones parciales", "archivo": "L010.html" },
        { "titulo": "Integración trigonométrica", "archivo": "L011.html" }
      ]},
      { "titulo": "Aplicaciones", "lecciones": [
        { "titulo": "Áreas entre curvas", "archivo": "L012.html" },
        { "titulo": "Volúmenes de revolución", "archivo": "L013.html" },
        { "titulo": "Proyecto: Volumen de un jarrón", "archivo": "L014.html" }
      ]}
    ]
  },

  {
    "id": "mat-lin-003",
    "cursoId": "MAT-LIN-003",
    "titulo": "Álgebra lineal",
    "descripcion": "Vectores, matrices, sistemas lineales, determinantes, espacios vectoriales, transformaciones lineales, autovalores.",
    "facultad": "MAT",
    "nivel": "L1-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Vectores y operaciones", "lecciones": [
        { "titulo": "Vectores en R^n", "archivo": "L001.html" },
        { "titulo": "Operaciones con vectores", "archivo": "L002.html" },
        { "titulo": "Producto punto", "archivo": "L003.html" },
        { "titulo": "Vectores unitarios", "archivo": "L004.html" }
      ]},
      { "titulo": "Matrices", "lecciones": [
        { "titulo": "Matrices y operaciones", "archivo": "L005.html" },
        { "titulo": "Multiplicación de matrices", "archivo": "L006.html" },
        { "titulo": "Matriz inversa", "archivo": "L007.html" },
        { "titulo": "Matriz transpuesta", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistemas lineales", "lecciones": [
        { "titulo": "Sistemas de ecuaciones lineales", "archivo": "L009.html" },
        { "titulo": "Eliminación de Gauss", "archivo": "L010.html" },
        { "titulo": "Matriz escalonada", "archivo": "L011.html" },
        { "titulo": "Sistemas homogéneos", "archivo": "L012.html" }
      ]},
      { "titulo": "Determinantes", "lecciones": [
        { "titulo": "Determinante de 2x2 y 3x3", "archivo": "L013.html" },
        { "titulo": "Propiedades de determinantes", "archivo": "L014.html" },
        { "titulo": "Regla de Cramer", "archivo": "L015.html" }
      ]},
      { "titulo": "Espacios vectoriales", "lecciones": [
        { "titulo": "Espacios vectoriales", "archivo": "L016.html" },
        { "titulo": "Subespacios", "archivo": "L017.html" },
        { "titulo": "Lineal independencia", "archivo": "L018.html" },
        { "titulo": "Base y dimensión", "archivo": "L019.html" }
      ]},
      { "titulo": "Transformaciones lineales", "lecciones": [
        { "titulo": "Transformaciones lineales", "archivo": "L020.html" },
        { "titulo": "Núcleo e imagen", "archivo": "L021.html" },
        { "titulo": "Matriz de una transformación", "archivo": "L022.html" }
      ]},
      { "titulo": "Autovalores", "lecciones": [
        { "titulo": "Autovalores y autovectores", "archivo": "L023.html" },
        { "titulo": "Diagonalización", "archivo": "L024.html" },
        { "titulo": "Aplicaciones en ML", "archivo": "L025.html" },
        { "titulo": "Proyecto: Reducción de dimensionalidad con PCA", "archivo": "L026.html" }
      ]}
    ]
  },

  {
    "id": "mat-cal-003",
    "cursoId": "MAT-CAL-003",
    "titulo": "Cálculo multivariable",
    "descripcion": "Funciones de varias variables, derivadas parciales, gradiente, integrales múltiples, integrales de línea y superficie.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Funciones de varias variables", "lecciones": [
        { "titulo": "Funciones de dos o más variables", "archivo": "L001.html" },
        { "titulo": "Dominio y rango", "archivo": "L002.html" },
        { "titulo": "Gráficas de funciones de varias variables", "archivo": "L003.html" },
        { "titulo": "Curvas de nivel", "archivo": "L004.html" }
      ]},
      { "titulo": "Derivadas parciales", "lecciones": [
        { "titulo": "Derivadas parciales", "archivo": "L005.html" },
        { "titulo": "Derivadas parciales de orden superior", "archivo": "L006.html" },
        { "titulo": "Regla de la cadena para varias variables", "archivo": "L007.html" }
      ]},
      { "titulo": "Gradiente", "lecciones": [
        { "titulo": "Gradiente y dirección de mayor crecimiento", "archivo": "L008.html" },
        { "titulo": "Derivada direccional", "archivo": "L009.html" },
        { "titulo": "Plano tangente", "archivo": "L010.html" }
      ]},
      { "titulo": "Integrales dobles y triples", "lecciones": [
        { "titulo": "Integrales dobles", "archivo": "L011.html" },
        { "titulo": "Integrales triples", "archivo": "L012.html" },
        { "titulo": "Cambio de variables", "archivo": "L013.html" }
      ]},
      { "titulo": "Integrales de línea", "lecciones": [
        { "titulo": "Campos vectores", "archivo": "L014.html" },
        { "titulo": "Integrales de línea", "archivo": "L015.html" },
        { "titulo": "Campos conservadores", "archivo": "L016.html" }
      ]},
      { "titulo": "Teoremas de Green, Stokes, divergencia", "lecciones": [
        { "titulo": "Teorema de Green", "archivo": "L017.html" },
        { "titulo": "Teorema de la divergencia", "archivo": "L018.html" },
        { "titulo": "Teorema de Stokes", "archivo": "L019.html" },
        { "titulo": "Proyecto: Campo de temperaturas en una placa", "archivo": "L020.html" }
      ]}
    ]
  },

  {
    "id": "mat-pro-001",
    "cursoId": "MAT-PRO-001",
    "titulo": "Probabilidad",
    "descripcion": "Espacios muestrales, eventos, probabilidad condicional, independencia, variables aleatorias, distribuciones discretas y continuas.",
    "facultad": "MAT",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Espacios muestrales", "lecciones": [
        { "titulo": "Experimentos aleatorios", "archivo": "L001.html" },
        { "titulo": "Espacios muestrales", "archivo": "L002.html" },
        { "titulo": "Eventos", "archivo": "L003.html" },
        { "titulo": "Operaciones con eventos", "archivo": "L004.html" }
      ]},
      { "titulo": "Probabilidad condicional", "lecciones": [
        { "titulo": "Probabilidad condicional", "archivo": "L005.html" },
        { "titulo": "Regla de Bayes", "archivo": "L006.html" },
        { "titulo": "Independencia", "archivo": "L007.html" },
        { "titulo": "Experimentos repetidos", "archivo": "L008.html" }
      ]},
      { "titulo": "Variables aleatorias", "lecciones": [
        { "titulo": "Variables aleatorias discretas", "archivo": "L009.html" },
        { "titulo": "Variables aleatorias continuas", "archivo": "L010.html" },
        { "titulo": "Funciones de distribución", "archivo": "L011.html" },
        { "titulo": "Funciones de densidad", "archivo": "L012.html" }
      ]},
      { "titulo": "Distribuciones discretas", "lecciones": [
        { "titulo": "Distribución binomial", "archivo": "L013.html" },
        { "titulo": "Distribución geométrica", "archivo": "L014.html" },
        { "titulo": "Distribución de Poisson", "archivo": "L015.html" }
      ]},
      { "titulo": "Distribuciones continuas", "lecciones": [
        { "titulo": "Distribución normal", "archivo": "L016.html" },
        { "titulo": "Distribución exponencial", "archivo": "L017.html" },
        { "titulo": "Distribución uniforme", "archivo": "L018.html" }
      ]},
      { "titulo": "Valor esperado y varianza", "lecciones": [
        { "titulo": "Valor esperado", "archivo": "L019.html" },
        { "titulo": "Varianza y desviación estándar", "archivo": "L020.html" },
        { "titulo": "Proyecto: Análisis de riesgos en un juego de azar", "archivo": "L021.html" }
      ]}
    ]
  },

  {
    "id": "mat-sta-001",
    "cursoId": "MAT-STA-001",
    "titulo": "Estadística descriptiva",
    "descripcion": "Medidas de tendencia central, dispersión, formas de distribución, gráficos estadísticos, análisis exploratorio de datos.",
    "facultad": "MAT",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Tipos de datos", "lecciones": [
        { "titulo": "Datos cualitativos y cuantitativos", "archivo": "L001.html" },
        { "titulo": "Niveles de medición", "archivo": "L002.html" },
        { "titulo": "Tablas de frecuencias", "archivo": "L003.html" },
        { "titulo": "Gráficos de frecuencias", "archivo": "L004.html" }
      ]},
      { "titulo": "Medidas de tendencia central", "lecciones": [
        { "titulo": "Media aritmética", "archivo": "L005.html" },
        { "titulo": "Mediana", "archivo": "L006.html" },
        { "titulo": "Moda", "archivo": "L007.html" },
        { "titulo": "Medidas de posición", "archivo": "L008.html" }
      ]},
      { "titulo": "Medidas de dispersión", "lecciones": [
        { "titulo": "Rango y rango intercuartílico", "archivo": "L009.html" },
        { "titulo": "Varianza", "archivo": "L010.html" },
        { "titulo": "Desviación estándar", "archivo": "L011.html" },
        { "titulo": "Coeficiente de variación", "archivo": "L012.html" }
      ]},
      { "titulo": "Gráficos estadísticos", "lecciones": [
        { "titulo": "Histogramas", "archivo": "L013.html" },
        { "titulo": "Diagramas de caja", "archivo": "L014.html" },
        { "titulo": "Gráficos de barras y sectores", "archivo": "L015.html" },
        { "titulo": "Diagramas de dispersión", "archivo": "L016.html" }
      ]},
      { "titulo": "Análisis exploratorio", "lecciones": [
        { "titulo": "Identificación de outliers", "archivo": "L017.html" },
        { "titulo": "Formas de distribución", "archivo": "L018.html" },
        { "titulo": "Proyecto: Análisis de un dataset público", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "mat-sta-002",
    "cursoId": "MAT-STA-002",
    "titulo": "Estadística inferencial",
    "descripcion": "Muestreo, estimación puntual e intervalal, pruebas de hipótesis, intervalos de confianza, ANOVA simple, correlación y regresión lineal simple.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Muestreo", "lecciones": [
        { "titulo": "Población y muestra", "archivo": "L001.html" },
        { "titulo": "Métodos de muestreo", "archivo": "L002.html" },
        { "titulo": "Distribución muestral", "archivo": "L003.html" },
        { "titulo": "Teorema del límite central", "archivo": "L004.html" }
      ]},
      { "titulo": "Estimación", "lecciones": [
        { "titulo": "Estimación puntual", "archivo": "L005.html" },
        { "titulo": "Estimadores insesgados", "archivo": "L006.html" },
        { "titulo": "Error estándar", "archivo": "L007.html" }
      ]},
      { "titulo": "Pruebas de hipótesis", "lecciones": [
        { "titulo": "Hipótesis nula y alternativa", "archivo": "L008.html" },
        { "titulo": "Errores Tipo I y Tipo II", "archivo": "L009.html" },
        { "titulo": "Nivel de significancia", "archivo": "L010.html" },
        { "titulo": "Valor p", "archivo": "L011.html" }
      ]},
      { "titulo": "Intervalos de confianza", "lecciones": [
        { "titulo": "Intervalo de confianza para la media", "archivo": "L012.html" },
        { "titulo": "Intervalo de confianza para proporciones", "archivo": "L013.html" },
        { "titulo": "Tamaño de muestra", "archivo": "L014.html" }
      ]},
      { "titulo": "Correlación y regresión", "lecciones": [
        { "titulo": "Correlación lineal", "archivo": "L015.html" },
        { "titulo": "Regresión lineal simple", "archivo": "L016.html" },
        { "titulo": "Coeficiente de determinación", "archivo": "L017.html" },
        { "titulo": "Proyecto: Encuesta de opinión pública", "archivo": "L018.html" }
      ]}
    ]
  },

  {
    "id": "mat-dis-001",
    "cursoId": "MAT-DIS-001",
    "titulo": "Matemática discreta",
    "descripcion": "Conjuntos, relaciones, funciones, lógica proposicional, conteo, principio de inclusión-exclusión, principio del palomar, inducción matemática.",
    "facultad": "MAT",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Conjuntos", "lecciones": [
        { "titulo": "Conjuntos y operaciones", "archivo": "L001.html" },
        { "titulo": "Diagramas de Venn", "archivo": "L002.html" },
        { "titulo": "Propiedades de conjuntos", "archivo": "L003.html" }
      ]},
      { "titulo": "Relaciones y funciones", "lecciones": [
        { "titulo": "Relaciones binarias", "archivo": "L004.html" },
        { "titulo": "Funciones", "archivo": "L005.html" },
        { "titulo": "Funciones inyectivas, sobreyuntivas, biyecciones", "archivo": "L006.html" }
      ]},
      { "titulo": "Lógica proposicional", "lecciones": [
        { "titulo": "Proposiciones y conectivos", "archivo": "L007.html" },
        { "titulo": "Tablas de verdad", "archivo": "L008.html" },
        { "titulo": "Equivalencias lógicas", "archivo": "L009.html" }
      ]},
      { "titulo": "Conteo combinatorio", "lecciones": [
        { "titulo": "Principio de adición y multiplicación", "archivo": "L010.html" },
        { "titulo": "Permutaciones", "archivo": "L011.html" },
        { "titulo": "Combinaciones", "archivo": "L012.html" },
        { "titulo": "Principio de inclusión-exclusión", "archivo": "L013.html" }
      ]},
      { "titulo": "Inducción matemática", "lecciones": [
        { "titulo": "Principio del palomar", "archivo": "L014.html" },
        { "titulo": "Inducción matemática", "archivo": "L015.html" },
        { "titulo": "Inducción fuerte", "archivo": "L016.html" }
      ]},
      { "titulo": "Grafos básicos", "lecciones": [
        { "titulo": "Grafos dirigidos y no dirigidos", "archivo": "L017.html" },
        { "titulo": "Camino y ciclos", "archivo": "L018.html" },
        { "titulo": "Proyecto: Demostración de propiedades de grafos", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "mat-opt-001",
    "cursoId": "MAT-OPT-001",
    "titulo": "Optimización matemática",
    "descripcion": "Optimización sin restricciones, optimización con restricciones (multiplicadores de Lagrange), programación lineal, método simplex, dualidad.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Optimización sin restricciones", "lecciones": [
        { "titulo": "Puntos críticos", "archivo": "L001.html" },
        { "titulo": "Prueba de la segunda derivada", "archivo": "L002.html" },
        { "titulo": "Máximos y mínimos globales", "archivo": "L003.html" }
      ]},
      { "titulo": "Multiplicadores de Lagrange", "lecciones": [
        { "titulo": "Optimización con restricciones", "archivo": "L004.html" },
        { "titulo": "Método de Lagrange", "archivo": "L005.html" },
        { "titulo": "Interpretación económica", "archivo": "L006.html" }
      ]},
      { "titulo": "Programación lineal", "lecciones": [
        { "titulo": "Formulación de problemas", "archivo": "L007.html" },
        { "titulo": "Solución gráfica", "archivo": "L008.html" },
        { "titulo": "Región factible", "archivo": "L009.html" }
      ]},
      { "titulo": "Método simplex", "lecciones": [
        { "titulo": "Método simplex", "archivo": "L010.html" },
        { "titulo": "Tabla simplex", "archivo": "L011.html" },
        { "titulo": "Iteraciones del simplex", "archivo": "L012.html" }
      ]},
      { "titulo": "Dualidad", "lecciones": [
        { "titulo": "Problema dual", "archivo": "L013.html" },
        { "titulo": "Teorema de dualidad fuerte", "archivo": "L014.html" },
        { "titulo": "Complementariedad holgura", "archivo": "L015.html" }
      ]},
      { "titulo": "Aplicaciones", "lecciones": [
        { "titulo": "Asignación de recursos", "archivo": "L016.html" },
        { "titulo": "Proyecto: Asignación óptima de recursos en una fábrica", "archivo": "L017.html" }
      ]}
    ]
  },

  {
    "id": "mat-opt-002",
    "cursoId": "MAT-OPT-002",
    "titulo": "Métodos numéricos",
    "descripcion": "Aproximación de raíces, interpolación, integración numérica, derivación numérica, resolución de ecuaciones diferenciales numéricas, error y estabilidad.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Aproximación de raíces", "lecciones": [
        { "titulo": "Método de bisección", "archivo": "L001.html" },
        { "titulo": "Método de Newton-Raphson", "archivo": "L002.html" },
        { "titulo": "Método de la secante", "archivo": "L003.html" },
        { "titulo": "Punto fijo", "archivo": "L004.html" }
      ]},
      { "titulo": "Interpolación", "lecciones": [
        { "titulo": "Interpolación de Lagrange", "archivo": "L005.html" },
        { "titulo": "Interpolación de Newton", "archivo": "L006.html" },
        { "titulo": "Diferencias divididas", "archivo": "L007.html" }
      ]},
      { "titulo": "Integración numérica", "lecciones": [
        { "titulo": "Regla del trapecio", "archivo": "L008.html" },
        { "titulo": "Regla de Simpson", "archivo": "L009.html" },
        { "titulo": "Integración de Gauss", "archivo": "L010.html" }
      ]},
      { "titulo": "Derivación numérica", "lecciones": [
        { "titulo": "Diferencias finitas", "archivo": "L011.html" },
        { "titulo": "Derivadas numéricas", "archivo": "L012.html" }
      ]},
      { "titulo": "Ecuaciones diferenciales numéricas", "lecciones": [
        { "titulo": "Método de Euler", "archivo": "L013.html" },
        { "titulo": "Métodos de Runge-Kutta", "archivo": "L014.html" },
        { "titulo": "Sistemas de EDO numéricos", "archivo": "L015.html" }
      ]},
      { "titulo": "Error y estabilidad", "lecciones": [
        { "titulo": "Error de troncamiento", "archivo": "L016.html" },
        { "titulo": "Error de redondeo", "archivo": "L017.html" },
        { "titulo": "Estabilidad numérica", "archivo": "L018.html" },
        { "titulo": "Proyecto: Simulación de caída libre con resistencia del aire", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "mat-opt-003",
    "cursoId": "MAT-OPT-003",
    "titulo": "Matemática financiera",
    "descripcion": "Interés simple y compuesto, valor presente y futuro, anualidades, amortización de préstamos, bonos, tasas efectivas y nominales.",
    "facultad": "MAT",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Interés simple y compuesto", "lecciones": [
        { "titulo": "Interés simple", "archivo": "L001.html" },
        { "titulo": "Interés compuesto", "archivo": "L002.html" },
        { "titulo": "Tasas efectivas y nominales", "archivo": "L003.html" },
        { "titulo": "Equivalencia de tasas", "archivo": "L004.html" }
      ]},
      { "titulo": "Valor presente y futuro", "lecciones": [
        { "titulo": "Valor futuro", "archivo": "L005.html" },
        { "titulo": "Valor presente", "archivo": "L006.html" },
        { "titulo": "Valor neto presente (VAN)", "archivo": "L007.html" }
      ]},
      { "titulo": "Anualidades", "lecciones": [
        { "titulo": "Anualidades ciertas", "archivo": "L008.html" },
        { "titulo": "Valor futuro de anualidades", "archivo": "L009.html" },
        { "titulo": "Valor presente de anualidades", "archivo": "L010.html" },
        { "titulo": "Anualidades diferidas", "archivo": "L011.html" }
      ]},
      { "titulo": "Amortización", "lecciones": [
        { "titulo": "Amortización de préstamos", "archivo": "L012.html" },
        { "titulo": "Sistema de cuotas", "archivo": "L013.html" },
        { "titulo": "Sistema francés", "archivo": "L014.html" },
        { "titulo": "Sistema alemán", "archivo": "L015.html" }
      ]},
      { "titulo": "Bonos y tasas", "lecciones": [
        { "titulo": "Bonos y cupones", "archivo": "L016.html" },
        { "titulo": "Valoración de bonos", "archivo": "L017.html" },
        { "titulo": "Proyecto: Simulador de hipoteca", "archivo": "L018.html" }
      ]}
    ]
  },

  {
    "id": "mat-dis-003",
    "cursoId": "MAT-DIS-003",
    "titulo": "Teoría de números",
    "descripcion": "Divisibilidad, números primos, congruencias, teorema fundamental de la aritmética, criptografía básica (RSA), funciones arithméticas.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Divisibilidad", "lecciones": [
        { "titulo": "Divisibilidad en los enteros", "archivo": "L001.html" },
        { "titulo": "Algoritmo de Euclides", "archivo": "L002.html" },
        { "titulo": "Mínimo común múltiplo", "archivo": "L003.html" }
      ]},
      { "titulo": "Números primos", "lecciones": [
        { "titulo": "Números primos", "archivo": "L004.html" },
        { "titulo": "Teorema de Euclides sobre primos", "archivo": "L005.html" },
        { "titulo": "Criba de Eratóstenes", "archivo": "L006.html" }
      ]},
      { "titulo": "Congruencias", "lecciones": [
        { "titulo": "Congruencias modulares", "archivo": "L007.html" },
        { "titulo": "Propiedades de congruencias", "archivo": "L008.html" },
        { "titulo": "Ecuaciones congruenciales", "archivo": "L009.html" }
      ]},
      { "titulo": "Teorema fundamental", "lecciones": [
        { "titulo": "Teorema fundamental de la aritmética", "archivo": "L010.html" },
        { "titulo": "Descomposición en factores primos", "archivo": "L011.html" }
      ]},
      { "titulo": "Criptografía básica", "lecciones": [
        { "titulo": "Cifrado RSA básico", "archivo": "L012.html" },
        { "titulo": "Generación de claves RSA", "archivo": "L013.html" },
        { "titulo": "Cifrado y descifrado RSA", "archivo": "L014.html" }
      ]},
      { "titulo": "Funciones arithméticas", "lecciones": [
        { "titulo": "Función phi de Euler", "archivo": "L015.html" },
        { "titulo": "Teorema de Euler", "archivo": "L016.html" },
        { "titulo": "Proyecto: Implementación de cifrado RSA simple", "archivo": "L017.html" }
      ]}
    ]
  },

  {
    "id": "mat-dis-004",
    "cursoId": "MAT-DIS-004",
    "titulo": "Teoría de grafos",
    "descripcion": "Grafos dirigidos y no dirigidos, caminos, ciclos, conectividad, árboles, recorridos, algoritmos de camino más corto, árboles de expansión mínima.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Grafos básicos", "lecciones": [
        { "titulo": "Grafos dirigidos y no dirigidos", "archivo": "L001.html" },
        { "titulo": "Vértices y aristas", "archivo": "L002.html" },
        { "titulo": "Grado de un vértice", "archivo": "L003.html" },
        { "titulo": "Grafos isomórficos", "archivo": "L004.html" }
      ]},
      { "titulo": "Recorridos (BFS, DFS)", "lecciones": [
        { "titulo": "Recorrido en anchura (BFS)", "archivo": "L005.html" },
        { "titulo": "Recorrido en profundidad (DFS)", "archivo": "L006.html" },
        { "titulo": "Aplicaciones de recorridos", "archivo": "L007.html" }
      ]},
      { "titulo": "Caminos más cortos", "lecciones": [
        { "titulo": "Camino más corto no ponderado", "archivo": "L008.html" },
        { "titulo": "Algoritmo de Dijkstra", "archivo": "L009.html" },
        { "titulo": "Algoritmo de Bellman-Ford", "archivo": "L010.html" }
      ]},
      { "titulo": "Árboles de expansión mínima", "lecciones": [
        { "titulo": "Árboles de expansión", "archivo": "L011.html" },
        { "titulo": "Algoritmo de Prim", "archivo": "L012.html" },
        { "titulo": "Algoritmo de Kruskal", "archivo": "L013.html" }
      ]},
      { "titulo": "Conectividad", "lecciones": [
        { "titulo": "Conectividad de grafos", "archivo": "L014.html" },
        { "titulo": "Componentes conexos", "archivo": "L015.html" },
        { "titulo": "Corte de vértices y aristas", "archivo": "L016.html" }
      ]},
      { "titulo": "Aplicaciones en redes", "lecciones": [
        { "titulo": "Redes de transporte", "archivo": "L017.html" },
        { "titulo": "Redes de comunicación", "archivo": "L018.html" },
        { "titulo": "Proyecto: Red de transporte urbano", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "mat-ana-001",
    "cursoId": "MAT-ANA-001",
    "titulo": "Análisis matemático avanzado",
    "descripcion": "Espacios métricos, sucesiones y series, continuidad uniforme, diferenciación en R^n, integración de Riemann, espacios de Banach e Hilbert (intro).",
    "facultad": "MAT",
    "nivel": "L3-L4",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Espacios métricos", "lecciones": [
        { "titulo": "Espacios métricos", "archivo": "L001.html" },
        { "titulo": "Bolas abiertas y cerradas", "archivo": "L002.html" },
        { "titulo": "Conjuntos abiertos y cerrados", "archivo": "L003.html" },
        { "titulo": "Continuidad en espacios métricos", "archivo": "L004.html" }
      ]},
      { "titulo": "Sucesiones y series", "lecciones": [
        { "titulo": "Sucesiones en espacios métricos", "archivo": "L005.html" },
        { "titulo": "Convergencia de sucesiones", "archivo": "L006.html" },
        { "titulo": "Series numéricas", "archivo": "L007.html" },
        { "titulo": "Criterios de convergencia", "archivo": "L008.html" }
      ]},
      { "titulo": "Continuidad uniforme", "lecciones": [
        { "titulo": "Continuidad uniforme", "archivo": "L009.html" },
        { "titulo": "Teorema de Heine-Cantor", "archivo": "L010.html" },
        { "titulo": "Convergencia uniforme", "archivo": "L011.html" }
      ]},
      { "titulo": "Diferenciación en R^n", "lecciones": [
        { "titulo": "Derivada en R^n", "archivo": "L012.html" },
        { "titulo": "Matriz jacobiana", "archivo": "L013.html" },
        { "titulo": "Regla de la cadena en R^n", "archivo": "L014.html" }
      ]},
      { "titulo": "Integración de Riemann", "lecciones": [
        { "titulo": "Integral de Riemann en R^n", "archivo": "L015.html" },
        { "titulo": "Teorema de Fubini", "archivo": "L016.html" },
        { "titulo": "Cambio de variables", "archivo": "L017.html" }
      ]},
      { "titulo": "Espacios de Banach e Hilbert", "lecciones": [
        { "titulo": "Espacios normados", "archivo": "L018.html" },
        { "titulo": "Espacios de Banach", "archivo": "L019.html" },
        { "titulo": "Espacios de Hilbert", "archivo": "L020.html" },
        { "titulo": "Proyecto: Demostración del Teorema de Convergencia Dominada", "archivo": "L021.html" }
      ]}
    ]
  },

  {
    "id": "mat-ecu-001",
    "cursoId": "MAT-ECU-001",
    "titulo": "Ecuaciones diferenciales",
    "descripcion": "Ecuaciones diferenciales ordinarias de primer orden, ecuaciones lineales de orden superior, sistemas de EDO, series de potencias, transformada de Laplace.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "EDO de primer orden", "lecciones": [
        { "titulo": "EDO de primer orden", "archivo": "L001.html" },
        { "titulo": "EDO separables", "archivo": "L002.html" },
        { "titulo": "EDO lineales de primer orden", "archivo": "L003.html" },
        { "titulo": "EDO exactas", "archivo": "L004.html" }
      ]},
      { "titulo": "EDO lineales orden superior", "lecciones": [
        { "titulo": "EDO lineales homogéneas", "archivo": "L005.html" },
        { "titulo": "EDO lineales no homogéneas", "archivo": "L006.html" },
        { "titulo": "Método de coeficientes indeterminados", "archivo": "L007.html" },
        { "titulo": "Variación de parámetros", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistemas de EDO", "lecciones": [
        { "titulo": "Sistemas de EDO lineales", "archivo": "L009.html" },
        { "titulo": "Sistemas homogéneos con coeficientes constantes", "archivo": "L010.html" },
        { "titulo": "Espacio de fases", "archivo": "L011.html" }
      ]},
      { "titulo": "Series de potencias", "lecciones": [
        { "titulo": "Series de potencias", "archivo": "L012.html" },
        { "titulo": "Soluciones en serie", "archivo": "L013.html" },
        { "titulo": "Ecuación de Bessel", "archivo": "L014.html" }
      ]},
      { "titulo": "Transformada de Laplace", "lecciones": [
        { "titulo": "Transformada de Laplace", "archivo": "L015.html" },
        { "titulo": "Transformada inversa", "archivo": "L016.html" },
        { "titulo": "Aplicación a EDO", "archivo": "L017.html" }
      ]},
      { "titulo": "Aplicaciones", "lecciones": [
        { "titulo": "Modelado con EDO", "archivo": "L018.html" },
        { "titulo": "Proyecto: Modelo de población depredador-presa", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "mat-num-001",
    "cursoId": "MAT-NUM-001",
    "titulo": "Teoría de números avanzada",
    "descripcion": "Teorema de los restos chinos, reciprocidad cuadrática, fracciones continuas, números algebraicos, campos numéricos (intro).",
    "facultad": "MAT",
    "nivel": "L3-L4",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Teorema de restos chinos", "lecciones": [
        { "titulo": "Sistemas de congruencias", "archivo": "L001.html" },
        { "titulo": "Teorema de restos chinos", "archivo": "L002.html" },
        { "titulo": "Aplicaciones", "archivo": "L003.html" }
      ]},
      { "titulo": "Reciprocidad cuadrática", "lecciones": [
        { "titulo": "Residuos cuadráticos", "archivo": "L004.html" },
        { "titulo": "Legendre y Jacobi", "archivo": "L005.html" },
        { "titulo": "Teorema de reciprocidad cuadrática", "archivo": "L006.html" }
      ]},
      { "titulo": "Fracciones continuas", "lecciones": [
        { "titulo": "Fracciones continuas simples", "archivo": "L007.html" },
        { "titulo": "Fracciones continuas periódicas", "archivo": "L008.html" },
        { "titulo": "Aproximación de irracionales", "archivo": "L009.html" }
      ]},
      { "titulo": "Números algebraicos", "lecciones": [
        { "titulo": "Números algebraicos y trascendentes", "archivo": "L010.html" },
        { "titulo": "Cuerpos de números", "archivo": "L011.html" },
        { "titulo": "Enteros algebraicos", "archivo": "L012.html" }
      ]},
      { "titulo": "Campos numéricos", "lecciones": [
        { "titulo": "Extensiones de cuerpos", "archivo": "L013.html" },
        { "titulo": "Grado de una extensión", "archivo": "L014.html" },
        { "titulo": "Teorema fundamental", "archivo": "L015.html" }
      ]},
      { "titulo": "Aplicaciones en criptografía", "lecciones": [
        { "titulo": "Criptografía y teoría de números", "archivo": "L016.html" },
        { "titulo": "Proyecto: Criptografía basada en teoría de números", "archivo": "L017.html" }
      ]}
    ]
  },

  {
    "id": "mat-fin-001",
    "cursoId": "MAT-FIN-001",
    "titulo": "Matemática financiera avanzada",
    "descripcion": "Valor del dinero en el tiempo, tasas de interés compuestas, valoración de bonos, opciones básicas (modelo binomial), duración y convexidad.",
    "facultad": "MAT",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Valor del dinero en el tiempo", "lecciones": [
        { "titulo": "Valor del dinero en el tiempo", "archivo": "L001.html" },
        { "titulo": "Tasas de descuento", "archivo": "L002.html" },
        { "titulo": "Flujo de efectivo descontado", "archivo": "L003.html" }
      ]},
      { "titulo": "Valoración de bonos", "lecciones": [
        { "titulo": "Bonos y cupones", "archivo": "L004.html" },
        { "titulo": "Precio de un bono", "archivo": "L005.html" },
        { "titulo": "Rendimiento al vencimiento", "archivo": "L006.html" }
      ]},
      { "titulo": "Opciones básicas", "lecciones": [
        { "titulo": "Opciones de compra y venta", "archivo": "L007.html" },
        { "titulo": "Modelo binomial", "archivo": "L008.html" },
        { "titulo": "Valoración de opciones", "archivo": "L009.html" }
      ]},
      { "titulo": "Duración y convexidad", "lecciones": [
        { "titulo": "Duración de Macaulay", "archivo": "L010.html" },
        { "titulo": "Duración modificada", "archivo": "L011.html" },
        { "titulo": "Convexidad", "archivo": "L012.html" }
      ]},
      { "titulo": "Gestión de riesgo financiero", "lecciones": [
        { "titulo": "Riesgo de tasas de interés", "archivo": "L013.html" },
        { "titulo": "Cobertura (hedging)", "archivo": "L014.html" },
        { "titulo": "Proyecto: Portafolio de inversión simulado", "archivo": "L015.html" }
      ]}
    ]
  }
];
