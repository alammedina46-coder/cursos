// ============================================================================
// Open Knowledge - Definición de cursos DAT faltantes (18 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIENCIA E INGENIERÍA DE DATOS — 18 cursos ============

  {
    "id": "dat-ds-002",
    "cursoId": "DAT-DS-002",
    "titulo": "Python para análisis de datos",
    "descripcion": "Uso de Python para manipulación de datos, estructuras de datos, funciones, librerías estándar para análisis, introducción a NumPy y pandas.",
    "facultad": "DAT",
    "nivel": "L1",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Estructuras de datos en Python", "lecciones": [
        { "titulo": "Listas y tuplas en Python", "archivo": "L001.html" },
        { "titulo": "Diccionarios y sets", "archivo": "L002.html" },
        { "titulo": "Comprensión de listas y diccionarios", "archivo": "L003.html" },
        { "titulo": "Manipulación de colecciones", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Funciones para análisis", "lecciones": [
        { "titulo": "Definición de funciones", "archivo": "L006.html" },
        { "titulo": "Argumentos y parámetros", "archivo": "L007.html" },
        { "titulo": "Funciones lambda", "archivo": "L008.html" },
        { "titulo": "Funciones de orden superior", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L010.html" }
      ]},
      { "titulo": "Introducción a NumPy", "lecciones": [
        { "titulo": "¿Qué es NumPy?", "archivo": "L011.html" },
        { "titulo": "Instalación y arrays básicos", "archivo": "L012.html" },
        { "titulo": "Operaciones con arrays", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L014.html" }
      ]},
      { "titulo": "Introducción a pandas", "lecciones": [
        { "titulo": "¿Qué es pandas?", "archivo": "L015.html" },
        { "titulo": "Series y DataFrames", "archivo": "L016.html" },
        { "titulo": "Carga de datos con pandas", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L018.html" }
      ]},
      { "titulo": "Manejo de archivos CSV y Excel", "lecciones": [
        { "titulo": "Lectura de archivos CSV", "archivo": "L019.html" },
        { "titulo": "Lectura de archivos Excel", "archivo": "L020.html" },
        { "titulo": "Exportación de datos", "archivo": "L021.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L022.html" }
      ]},
      { "titulo": "Análisis exploratorio básico", "lecciones": [
        { "titulo": "Inspección de DataFrames", "archivo": "L023.html" },
        { "titulo": "Estadísticas descriptivas con pandas", "archivo": "L024.html" },
        { "titulo": "Filtrado de datos básicos", "archivo": "L025.html" },
        { "titulo": "Proyecto: Análisis de un dataset de ventas", "archivo": "L026.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-003",
    "cursoId": "DAT-DS-003",
    "titulo": "NumPy",
    "descripcion": "Arrays de NumPy, operaciones vectorizadas, indexación y slicing, broadcasting, funciones matemáticas, álgebra lineal con NumPy.",
    "facultad": "DAT",
    "nivel": "L1",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Arrays de NumPy", "lecciones": [
        { "titulo": "Creación de arrays", "archivo": "L001.html" },
        { "titulo": "Atributos de arrays", "archivo": "L002.html" },
        { "titulo": "Tipos de datos en NumPy", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Operaciones vectorizadas", "lecciones": [
        { "titulo": "Aritmética vectorizada", "archivo": "L005.html" },
        { "titulo": "Funciones universales (ufunc)", "archivo": "L006.html" },
        { "titulo": "Operaciones entre arrays", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Indexación y slicing", "lecciones": [
        { "titulo": "Indexación básica", "archivo": "L009.html" },
        { "titulo": "Slicing unidimensional", "archivo": "L010.html" },
        { "titulo": "Slicing multidimensional", "archivo": "L011.html" },
        { "titulo": "Indexación booleana", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Broadcasting", "lecciones": [
        { "titulo": "Concepto de broadcasting", "archivo": "L014.html" },
        { "titulo": "Broadcasting con escalares", "archivo": "L015.html" },
        { "titulo": "Broadcasting con arrays", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Álgebra lineal con NumPy", "lecciones": [
        { "titulo": "Producto punto y matriz", "archivo": "L018.html" },
        { "titulo": "Resolución de sistemas lineales", "archivo": "L019.html" },
        { "titulo": "Valores y vectores propios", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Funciones matemáticas", "lecciones": [
        { "titulo": "Funciones trigonométricas", "archivo": "L022.html" },
        { "titulo": "Funciones exponenciales y logarítmicas", "archivo": "L023.html" },
        { "titulo": "Redondeo y manipulación de valores", "archivo": "L024.html" },
        { "titulo": "Proyecto: Procesamiento de señales con NumPy", "archivo": "L025.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-004",
    "cursoId": "DAT-DS-004",
    "titulo": "Pandas",
    "descripcion": "Series y DataFrames, indexación, filtrado, agregación, groupby, merge/join, manejo de valores faltantes, series temporales básicas.",
    "facultad": "DAT",
    "nivel": "L1-L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Series y DataFrames", "lecciones": [
        { "titulo": "Creación de Series", "archivo": "L001.html" },
        { "titulo": "Creación de DataFrames", "archivo": "L002.html" },
        { "titulo": "Acceso a datos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Indexación y filtrado", "lecciones": [
        { "titulo": "Indexación con loc e iloc", "archivo": "L005.html" },
        { "titulo": "Filtrado booleano", "archivo": "L006.html" },
        { "titulo": "Condiciones compuestas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Agregación y groupby", "lecciones": [
        { "titulo": "Funciones de agregación", "archivo": "L009.html" },
        { "titulo": "GroupBy básico", "archivo": "L010.html" },
        { "titulo": "Agregaciones múltiples", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Merge y join", "lecciones": [
        { "titulo": "Merge de DataFrames", "archivo": "L013.html" },
        { "titulo": "Join de DataFrames", "archivo": "L014.html" },
        { "titulo": "Concatenación", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Manejo de datos faltantes", "lecciones": [
        { "titulo": "Detección de valores nulos", "archivo": "L017.html" },
        { "titulo": "Relleno de valores nulos", "archivo": "L018.html" },
        { "titulo": "Eliminación de valores nulos", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Series temporales básicas", "lecciones": [
        { "titulo": "Tipos datetime en pandas", "archivo": "L021.html" },
        { "titulo": "Indexación temporal", "archivo": "L022.html" },
        { "titulo": "Resampleo y frecuencias", "archivo": "L023.html" },
        { "titulo": "Proyecto: Limpieza y combinación de datasets", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-005",
    "cursoId": "DAT-DS-005",
    "titulo": "Visualización de datos",
    "descripcion": "Principios de visualización, matplotlib, seaborn, plotly, gráficos de barras, líneas, dispersión, histogramas, mapas de calor, paneles interactivos.",
    "facultad": "DAT",
    "nivel": "L1-L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Principios de visualización", "lecciones": [
        { "titulo": "Por qué visualizar datos", "archivo": "L001.html" },
        { "titulo": "Elegir el gráfico adecuado", "archivo": "L002.html" },
        { "titulo": "Principios de diseño visual", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Matplotlib", "lecciones": [
        { "titulo": "Introducción a matplotlib", "archivo": "L005.html" },
        { "titulo": "Gráficos de líneas", "archivo": "L006.html" },
        { "titulo": "Gráficos de barras", "archivo": "L007.html" },
        { "titulo": "Gráficos de dispersión", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Seaborn", "lecciones": [
        { "titulo": "Introducción a seaborn", "archivo": "L010.html" },
        { "titulo": "Gráficos estadísticos con seaborn", "archivo": "L011.html" },
        { "titulo": "Personalización de seaborn", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Plotly y gráficos interactivos", "lecciones": [
        { "titulo": "Introducción a plotly", "archivo": "L014.html" },
        { "titulo": "Gráficos interactivos", "archivo": "L015.html" },
        { "titulo": "Personalización de plotly", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Paneles (dashboards)", "lecciones": [
        { "titulo": "Diseño de paneles", "archivo": "L018.html" },
        { "titulo": "KPIs en paneles", "archivo": "L019.html" },
        { "titulo": "Filtros y controles", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Buenas prácticas de visualización", "lecciones": [
        { "titulo": "Accesibilidad en visualizaciones", "archivo": "L022.html" },
        { "titulo": "Narrativa visual", "archivo": "L023.html" },
        { "titulo": "Proyecto: Dashboard ejecutivo", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-006",
    "cursoId": "DAT-DS-006",
    "titulo": "Análisis exploratorio",
    "descripcion": "Análisis exploratorio de datos (EDA), perfilado de datos, detección de outliers, análisis de correlaciones, pruebas de hipótesis básicas, generación de hipótesis.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Perfilado de datos", "lecciones": [
        { "titulo": "Qué es el perfilado de datos", "archivo": "L001.html" },
        { "titulo": "Estadísticas resumidas", "archivo": "L002.html" },
        { "titulo": "Distribuciones de variables", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Detección de outliers", "lecciones": [
        { "titulo": "Qué es un outlier", "archivo": "L005.html" },
        { "titulo": "Métodos de detección univariados", "archivo": "L006.html" },
        { "titulo": "Métodos de detección multivariados", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis de correlaciones", "lecciones": [
        { "titulo": "Correlación de Pearson", "archivo": "L009.html" },
        { "titulo": "Correlación de Spearman", "archivo": "L010.html" },
        { "titulo": "Mapas de calor de correlación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Pruebas de hipótesis básicas", "lecciones": [
        { "titulo": "Conceptos de prueba de hipótesis", "archivo": "L013.html" },
        { "titulo": "Prueba t de Student", "archivo": "L014.html" },
        { "titulo": "Prueba chi-cuadrado", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Generación de hipótesis", "lecciones": [
        { "titulo": "De datos a hipótesis", "archivo": "L017.html" },
        { "titulo": "Validación de hipótesis", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Reporte de EDA", "lecciones": [
        { "titulo": "Estructura de un reporte EDA", "archivo": "L020.html" },
        { "titulo": "Visualizaciones en el reporte", "archivo": "L021.html" },
        { "titulo": "Proyecto: Informe de EDA de un dataset público", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-007",
    "cursoId": "DAT-DS-007",
    "titulo": "Estadística aplicada",
    "descripcion": "Aplicación de estadística a problemas reales, pruebas de hipótesis, intervalos de confianza, ANOVA, regresión, análisis de supervivencia, no paramétrica.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Pruebas de hipótesis aplicadas", "lecciones": [
        { "titulo": "Formulación de hipótesis", "archivo": "L001.html" },
        { "titulo": "Nivel de significancia y valor p", "archivo": "L002.html" },
        { "titulo": "Errores tipo I y tipo II", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Intervalos de confianza", "lecciones": [
        { "titulo": "Concepto de intervalo de confianza", "archivo": "L005.html" },
        { "titulo": "Intervalo para medias", "archivo": "L006.html" },
        { "titulo": "Intervalo para proporciones", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "ANOVA", "lecciones": [
        { "titulo": "Análisis de varianza de un factor", "archivo": "L009.html" },
        { "titulo": "ANOVA de dos factores", "archivo": "L010.html" },
        { "titulo": "Pruebas post hoc", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Regresión aplicada", "lecciones": [
        { "titulo": "Regresión lineal simple", "archivo": "L013.html" },
        { "titulo": "Regresión lineal múltiple", "archivo": "L014.html" },
        { "titulo": "Diagnóstico de modelos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Análisis de supervivencia", "lecciones": [
        { "titulo": "Conceptos de supervivencia", "archivo": "L017.html" },
        { "titulo": "Función de supervivencia", "archivo": "L018.html" },
        { "titulo": "Modelo de Kaplan-Meier", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Métodos no paramétricos", "lecciones": [
        { "titulo": "Prueba de Wilcoxon", "archivo": "L021.html" },
        { "titulo": "Prueba de Mann-Whitney", "archivo": "L022.html" },
        { "titulo": "Proyecto: Análisis de efectividad de un tratamiento", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-008",
    "cursoId": "DAT-DS-008",
    "titulo": "SQL para análisis",
    "descripcion": "Consultas SQL para análisis de datos, JOINs, agregaciones, funciones de ventana, subconsultas, CTEs, optimización de consultas analíticas.",
    "facultad": "DAT",
    "nivel": "L1",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "JOINs para análisis", "lecciones": [
        { "titulo": "INNER JOIN", "archivo": "L001.html" },
        { "titulo": "LEFT y RIGHT JOIN", "archivo": "L002.html" },
        { "titulo": "FULL OUTER JOIN", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Agrupación y agregación", "lecciones": [
        { "titulo": "GROUP BY básico", "archivo": "L005.html" },
        { "titulo": "Funciones de agregación", "archivo": "L006.html" },
        { "titulo": "HAVING", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Funciones de ventana", "lecciones": [
        { "titulo": "ROW_NUMBER y RANK", "archivo": "L009.html" },
        { "titulo": "LAG y LEAD", "archivo": "L010.html" },
        { "titulo": "Ventanas deslizantes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Subconsultas y CTEs", "lecciones": [
        { "titulo": "Subconsultas", "archivo": "L013.html" },
        { "titulo": "CTEs (Common Table Expressions)", "archivo": "L014.html" },
        { "titulo": "CTEs recursivas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Optimización de consultas analíticas", "lecciones": [
        { "titulo": "Plan de ejecución", "archivo": "L017.html" },
        { "titulo": "Índices para analítica", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Exportación de resultados", "lecciones": [
        { "titulo": "Exportar a CSV y Excel", "archivo": "L020.html" },
        { "titulo": "Proyecto: Reporte de ventas con SQL", "archivo": "L021.html" }
      ]}
    ]
  },

  {
    "id": "dat-ds-009",
    "cursoId": "DAT-DS-009",
    "titulo": "Data Mining",
    "descripcion": "Minería de datos, descubrimiento de patrones, reglas de asociación, clustering, detección de anomalías, evaluación de modelos de minería, aplicaciones en negocios.",
    "facultad": "DAT",
    "nivel": "L2-L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Descubrimiento de patrones", "lecciones": [
        { "titulo": "¿Qué es la minería de datos?", "archivo": "L001.html" },
        { "titulo": "Tipos de patrones", "archivo": "L002.html" },
        { "titulo": "Ciclo de vida del data mining", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Reglas de asociación", "lecciones": [
        { "titulo": "Soporte, confianza y lift", "archivo": "L005.html" },
        { "titulo": "Algoritmo Apriori", "archivo": "L006.html" },
        { "titulo": "Aplicación en cesta de compras", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Clustering", "lecciones": [
        { "titulo": "K-means", "archivo": "L009.html" },
        { "titulo": "Clustering jerárquico", "archivo": "L010.html" },
        { "titulo": "DBSCAN", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Detección de anomalías", "lecciones": [
        { "titulo": "¿Qué es una anomalía?", "archivo": "L013.html" },
        { "titulo": "Métodos estadísticos", "archivo": "L014.html" },
        { "titulo": "Métodos basados en densidad", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Evaluación de modelos de minería", "lecciones": [
        { "titulo": "Métricas de evaluación", "archivo": "L017.html" },
        { "titulo": "Validación cruzada en minería", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Aplicaciones en negocios", "lecciones": [
        { "titulo": "Segmentación de clientes", "archivo": "L020.html" },
        { "titulo": "Proyecto: Análisis de cesta de compras", "archivo": "L021.html" }
      ]}
    ]
  },

  {
    "id": "dat-de-001",
    "cursoId": "DAT-DE-001",
    "titulo": "Ingeniería de datos",
    "descripcion": "Pipelines de datos, ingestión, transformación, carga (ETL), calidad de datos, orquestación, almacenamiento, data lakes, data warehouses.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Pipelines de datos", "lecciones": [
        { "titulo": "¿Qué es un pipeline de datos?", "archivo": "L001.html" },
        { "titulo": "Componentes de un pipeline", "archivo": "L002.html" },
        { "titulo": "Diseño de pipelines", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Ingestión de datos", "lecciones": [
        { "titulo": "Fuentes de datos", "archivo": "L005.html" },
        { "titulo": "Ingestión por lotes", "archivo": "L006.html" },
        { "titulo": "Ingestión en tiempo real", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Transformación", "lecciones": [
        { "titulo": "Limpieza de datos", "archivo": "L009.html" },
        { "titulo": "Enriquecimiento de datos", "archivo": "L010.html" },
        { "titulo": "Normalización de datos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Carga (ETL)", "lecciones": [
        { "titulo": "Proceso ETL", "archivo": "L013.html" },
        { "titulo": "Carga en destino", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Calidad de datos", "lecciones": [
        { "titulo": "Dimensiones de calidad", "archivo": "L016.html" },
        { "titulo": "Validación de datos", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Orquestación", "lecciones": [
        { "titulo": "Programación de pipelines", "archivo": "L019.html" },
        { "titulo": "Dependencias entre tareas", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L021.html" }
      ]},
      { "titulo": "Almacenamiento de datos", "lecciones": [
        { "titulo": "Data lakes", "archivo": "L022.html" },
        { "titulo": "Data warehouses", "archivo": "L023.html" },
        { "titulo": "Proyecto: Pipeline de datos para una startup", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "dat-de-002",
    "cursoId": "DAT-DE-002",
    "titulo": "ETL y ELT",
    "descripcion": "Procesos ETL (extraer, transformar, cargar) vs ELT (extraer, cargar, transformar), herramientas de ETL, transformación en destino, orquestación de flujos, monitoreo de pipelines.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "ETL vs ELT", "lecciones": [
        { "titulo": "Proceso ETL", "archivo": "L001.html" },
        { "titulo": "Proceso ELT", "archivo": "L002.html" },
        { "titulo": "Comparativa ETL vs ELT", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Herramientas de ETL", "lecciones": [
        { "titulo": "Herramientas comerciales", "archivo": "L005.html" },
        { "titulo": "Herramientas de código abierto", "archivo": "L006.html" },
        { "titulo": "Selección de herramientas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Transformación en destino", "lecciones": [
        { "titulo": "Transformación en el data warehouse", "archivo": "L009.html" },
        { "titulo": "SQL como herramienta de transformación", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Orquestación de flujos", "lecciones": [
        { "titulo": "Workflow de ETL", "archivo": "L012.html" },
        { "titulo": "Programación de flujos", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Monitoreo de pipelines", "lecciones": [
        { "titulo": "Monitoreo de ejecución", "archivo": "L015.html" },
        { "titulo": "Alertas y notificaciones", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L017.html" }
      ]},
      { "titulo": "Casos de uso", "lecciones": [
        { "titulo": "Casos reales de ETL", "archivo": "L018.html" },
        { "titulo": "Proyecto: Pipeline ETL de datos de sensores", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "dat-de-003",
    "cursoId": "DAT-DE-003",
    "titulo": "Data Warehousing",
    "descripcion": "Data warehouses, modelado dimensional (estrella, copo de nieve), tablas de hechos y dimensiones, almacenamiento columnar, optimización de consultas analíticas.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Data warehouses", "lecciones": [
        { "titulo": "¿Qué es un data warehouse?", "archivo": "L001.html" },
        { "titulo": "Arquitectura de data warehouse", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Modelado dimensional", "lecciones": [
        { "titulo": "Conceptos de modelado dimensional", "archivo": "L004.html" },
        { "titulo": "Hechos y dimensiones", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Tablas de hechos y dimensiones", "lecciones": [
        { "titulo": "Diseño de tablas de hechos", "archivo": "L007.html" },
        { "titulo": "Diseño de tablas de dimensión", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Esquema estrella y copo de nieve", "lecciones": [
        { "titulo": "Esquema estrella", "archivo": "L010.html" },
        { "titulo": "Esquema copo de nieve", "archivo": "L011.html" },
        { "titulo": "Cuándo usar cada uno", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Almacenamiento columnar", "lecciones": [
        { "titulo": "Concepto de almacenamiento columnar", "archivo": "L014.html" },
        { "titulo": "Ventajas del almacenamiento columnar", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Optimización de consultas OLAP", "lecciones": [
        { "titulo": "Consultas OLAP", "archivo": "L017.html" },
        { "titulo": "Optimización de rendimiento", "archivo": "L018.html" },
        { "titulo": "Proyecto: Data warehouse de ventas minoristas", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "dat-de-004",
    "cursoId": "DAT-DE-004",
    "titulo": "Big Data",
    "descripcion": "Big Data, volumen, velocidad, variedad, veracidad, Hadoop, MapReduce, Spark, computación distribuida, almacenamiento distribuido, procesamiento en streaming.",
    "facultad": "DAT",
    "nivel": "L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Conceptos de Big Data", "lecciones": [
        { "titulo": "Las 5 V del Big Data", "archivo": "L001.html" },
        { "titulo": "Desafíos del Big Data", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Hadoop y HDFS", "lecciones": [
        { "titulo": "Introducción a Hadoop", "archivo": "L004.html" },
        { "titulo": "HDFS", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "MapReduce", "lecciones": [
        { "titulo": "Modelo MapReduce", "archivo": "L007.html" },
        { "titulo": "Map y Reduce", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Apache Spark", "lecciones": [
        { "titulo": "Introducción a Spark", "archivo": "L010.html" },
        { "titulo": "Arquitectura de Spark", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Computación distribuida", "lecciones": [
        { "titulo": "Cluster computing", "archivo": "L013.html" },
        { "titulo": "Particionamiento de datos", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Procesamiento en streaming", "lecciones": [
        { "titulo": "Procesamiento por lotes vs streaming", "archivo": "L016.html" },
        { "titulo": "Sistemas de streaming", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Aplicaciones de Big Data", "lecciones": [
        { "titulo": "Casos de uso de Big Data", "archivo": "L019.html" },
        { "titulo": "Proyecto: Análisis de logs de servidor con Spark", "archivo": "L020.html" }
      ]}
    ]
  },

  {
    "id": "dat-de-005",
    "cursoId": "DAT-DE-005",
    "titulo": "Apache Spark",
    "descripcion": "Arquitectura de Spark, RDDs, DataFrames, Spark SQL, Spark Streaming, MLlib, optimización de jobs, despliegue en cluster.",
    "facultad": "DAT",
    "nivel": "L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Arquitectura de Spark", "lecciones": [
        { "titulo": "Componentes de Spark", "archivo": "L001.html" },
        { "titulo": "Driver y executores", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "RDDs", "lecciones": [
        { "titulo": "¿Qué son los RDDs?", "archivo": "L004.html" },
        { "titulo": "Creación de RDDs", "archivo": "L005.html" },
        { "titulo": "Operaciones en RDDs", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "DataFrames", "lecciones": [
        { "titulo": "Creación de DataFrames", "archivo": "L008.html" },
        { "titulo": "Operaciones en DataFrames", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Spark SQL", "lecciones": [
        { "titulo": "Consultas SQL con Spark", "archivo": "L011.html" },
        { "titulo": "Tablas temporales", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Spark Streaming", "lecciones": [
        { "titulo": "DStreams", "archivo": "L014.html" },
        { "titulo": "Operaciones en streaming", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "MLlib", "lecciones": [
        { "titulo": "Introducción a MLlib", "archivo": "L017.html" },
        { "titulo": "Algoritmos de MLlib", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L019.html" }
      ]},
      { "titulo": "Optimización y despliegue", "lecciones": [
        { "titulo": "Optimización de jobs", "archivo": "L020.html" },
        { "titulo": "Despliegue en cluster", "archivo": "L021.html" },
        { "titulo": "Proyecto: Procesamiento de eventos en tiempo real con Spark Streaming", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "dat-de-006",
    "cursoId": "DAT-DE-006",
    "titulo": "Series temporales",
    "descripcion": "Análisis de series temporales, estacionalidad, tendencia, modelos ARIMA, predicción, detección de anomalías en series temporales, análisis de frecuencia.",
    "facultad": "DAT",
    "nivel": "L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Estructuras de series temporales", "lecciones": [
        { "titulo": "Componentes de una serie temporal", "archivo": "L001.html" },
        { "titulo": "Estacionariedad", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Tendencia y estacionalidad", "lecciones": [
        { "titulo": "Identificación de tendencia", "archivo": "L004.html" },
        { "titulo": "Identificación de estacionalidad", "archivo": "L005.html" },
        { "titulo": "Descomposición de series", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Modelos ARIMA", "lecciones": [
        { "titulo": "Modelo ARIMA", "archivo": "L008.html" },
        { "titulo": "Identificación de parámetros", "archivo": "L009.html" },
        { "titulo": "Ajuste de modelo ARIMA", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Predicción", "lecciones": [
        { "titulo": "Predicción con ARIMA", "archivo": "L012.html" },
        { "titulo": "Intervalos de confianza", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Detección de anomalías", "lecciones": [
        { "titulo": "Anomalías en series temporales", "archivo": "L015.html" },
        { "titulo": "Métodos de detección", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L017.html" }
      ]},
      { "titulo": "Análisis de frecuencia", "lecciones": [
        { "titulo": "Análisis de Fourier", "archivo": "L018.html" },
        { "titulo": "Proyecto: Pronóstico de demanda de energía", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "dat-bi-001",
    "cursoId": "DAT-BI-001",
    "titulo": "Data Governance",
    "descripcion": "Gobernanza de datos, políticas de datos, calidad de datos, metadatos, linaje de datos, cumplimiento (GDPR, etc.), gestión de datos maestros.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Gobernanza de datos", "lecciones": [
        { "titulo": "¿Qué es la gobernanza de datos?", "archivo": "L001.html" },
        { "titulo": "Marco de gobernanza", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Políticas de datos", "lecciones": [
        { "titulo": "Definición de políticas", "archivo": "L004.html" },
        { "titulo": "Implementación de políticas", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Calidad de datos", "lecciones": [
        { "titulo": "Dimensiones de calidad", "archivo": "L007.html" },
        { "titulo": "Medición de calidad", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Metadatos y linaje", "lecciones": [
        { "titulo": "Gestión de metadatos", "archivo": "L010.html" },
        { "titulo": "Linaje de datos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Cumplimiento normativo", "lecciones": [
        { "titulo": "GDPR y regulaciones", "archivo": "L013.html" },
        { "titulo": "Auditoría de cumplimiento", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Gestión de datos maestros", "lecciones": [
        { "titulo": "MDM", "archivo": "L016.html" },
        { "titulo": "Proyecto: Framework de gobernanza de datos para una empresa", "archivo": "L017.html" }
      ]}
    ]
  },

  {
    "id": "dat-bi-002",
    "cursoId": "DAT-BI-002",
    "titulo": "Business Intelligence",
    "descripcion": "Inteligencia de negocios, dashboards, reportes, KPIs, OLAP, herramientas de BI (Tableau, Power BI, Looker), análisis de negocio, toma de decisiones basada en datos.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Inteligencia de negocios", "lecciones": [
        { "titulo": "¿Qué es el BI?", "archivo": "L001.html" },
        { "titulo": "Ciclo de vida del BI", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Dashboards y reportes", "lecciones": [
        { "titulo": "Diseño de dashboards", "archivo": "L004.html" },
        { "titulo": "Creación de reportes", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "KPIs", "lecciones": [
        { "titulo": "Definición de KPIs", "archivo": "L007.html" },
        { "titulo": "Medición de KPIs", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "OLAP", "lecciones": [
        { "titulo": "Conceptos OLAP", "archivo": "L010.html" },
        { "titulo": "Operaciones OLAP", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Herramientas de BI", "lecciones": [
        { "titulo": "Tableau", "archivo": "L013.html" },
        { "titulo": "Power BI", "archivo": "L014.html" },
        { "titulo": "Looker", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Toma de decisiones basada en datos", "lecciones": [
        { "titulo": "Cultura data-driven", "archivo": "L017.html" },
        { "titulo": "Proyecto: Dashboard ejecutivo de ventas", "archivo": "L018.html" }
      ]}
    ]
  },

  {
    "id": "dat-bi-003",
    "cursoId": "DAT-BI-003",
    "titulo": "Storytelling con datos",
    "descripcion": "Comunicación de datos, narrativa con datos, diseño de presentaciones, estructuración de argumentos con datos, visualizaciones persuasivas, comunicación a stakeholders.",
    "facultad": "DAT",
    "nivel": "L1-L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Narrativa con datos", "lecciones": [
        { "titulo": "Qué es el storytelling con datos", "archivo": "L001.html" },
        { "titulo": "Elementos de una narrativa", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Diseño de presentaciones", "lecciones": [
        { "titulo": "Diseño de diapositivas", "archivo": "L004.html" },
        { "titulo": "Jerarquía visual", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Estructuración de argumentos", "lecciones": [
        { "titulo": "Argumentos basados en evidencia", "archivo": "L007.html" },
        { "titulo": "Flujo lógico de la presentación", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Visualizaciones persuasivas", "lecciones": [
        { "titulo": "Gráficos para persuadir", "archivo": "L010.html" },
        { "titulo": "Uso del color en persuasión", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Comunicación a stakeholders", "lecciones": [
        { "titulo": "Identificación de stakeholders", "archivo": "L013.html" },
        { "titulo": "Adaptación del mensaje", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Casos de uso", "lecciones": [
        { "titulo": "Casos reales de storytelling", "archivo": "L016.html" },
        { "titulo": "Proyecto: Presentación de datos para dirección ejecutiva", "archivo": "L017.html" }
      ]}
    ]
  },

  {
    "id": "dat-bi-004",
    "cursoId": "DAT-BI-004",
    "titulo": "Experimentación y análisis causal",
    "descripcion": "Diseño de experimentos, pruebas A/B, inferencia causal, variables confusoras, métodos de diferencias en diferencias, variables instrumentales, evaluación de impacto.",
    "facultad": "DAT",
    "nivel": "L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Diseño de experimentos", "lecciones": [
        { "titulo": "Principios de diseño experimental", "archivo": "L001.html" },
        { "titulo": "Grupos de control y tratamiento", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Pruebas A/B", "lecciones": [
        { "titulo": "Diseño de pruebas A/B", "archivo": "L004.html" },
        { "titulo": "Análisis de resultados A/B", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Inferencia causal", "lecciones": [
        { "titulo": "Correlación vs causalidad", "archivo": "L007.html" },
        { "titulo": "Modelos de inferencia causal", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Variables confusoras", "lecciones": [
        { "titulo": "Identificación de confusores", "archivo": "L010.html" },
        { "titulo": "Control de confusores", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Diferencias en diferencias", "lecciones": [
        { "titulo": "Método DiD", "archivo": "L013.html" },
        { "titulo": "Suposiciones de DiD", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Variables instrumentales", "lecciones": [
        { "titulo": "Variables instrumentales", "archivo": "L016.html" },
        { "titulo": "Aplicación de IV", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Evaluación de impacto", "lecciones": [
        { "titulo": "Diseño de evaluación de impacto", "archivo": "L019.html" },
        { "titulo": "Proyecto: Evaluación de impacto de una función de producto", "archivo": "L020.html" }
      ]}
    ]
  }
];