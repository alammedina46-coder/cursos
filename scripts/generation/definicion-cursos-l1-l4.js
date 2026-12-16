// ============================================================================
// Open Knowledge - Definición de cursos L1-L4 para generación de lecciones HTML
// Basado en las fichas académicas de docs/COURSE_*.md
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // SWE-FRO-003: JavaScript Moderno para la Web (L1)
  // ------------------------------------------------------------
  {
    "id": "swe-fro-003",
    "cursoId": "SWE-FRO-003",
    "titulo": "JavaScript Moderno para la Web",
    "descripcion": "JavaScript moderno en el navegador: funciones, arrays, objetos, DOM, eventos, fetch, async/await, ES modules, bundlers con Vite. Curso de nivel L1 que lleva al estudiante de JavaScript básico a intermedio para desarrollo web.",
    "facultad": "SWE",
    "nivel": "L1",
    "color": "#8b5cf6",
    "fichaAcademica": "docs/COURSE_SWE_FRO_003.md",
    "modulos": [
      {
        "titulo": "JavaScript Moderno",
        "lecciones": [
          { "titulo": "Repaso de JavaScript básico", "archivo": "L001.html" },
          { "titulo": "let, const y arrow functions", "archivo": "L002.html" },
          { "titulo": "Desestructuración y spread/rest", "archivo": "L003.html" },
          { "titulo": "Métodos de arrays (map, filter, reduce)", "archivo": "L004.html" },
          { "titulo": "Objetos y clases en ES6+", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 1", "archivo": "L006.html" }
        ]
      },
      {
        "titulo": "DOM y Eventos",
        "lecciones": [
          { "titulo": "Seleccionar elementos del DOM", "archivo": "L001.html" },
          { "titulo": "Modificar contenido y estilos", "archivo": "L002.html" },
          { "titulo": "Eventos del navegador", "archivo": "L003.html" },
          { "titulo": "Delegación de eventos", "archivo": "L004.html" },
          { "titulo": "Formularios y validación", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
        ]
      },
      {
        "titulo": "Consumo de APIs",
        "lecciones": [
          { "titulo": "Qué es una API REST", "archivo": "L001.html" },
          { "titulo": "Fetch API y promesas", "archivo": "L002.html" },
          { "titulo": "async/await", "archivo": "L003.html" },
          { "titulo": "Manejo de errores en fetch", "archivo": "L004.html" },
          { "titulo": "Consumir una API pública", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 3", "archivo": "L006.html" }
        ]
      },
      {
        "titulo": "Módulos y Build Tools",
        "lecciones": [
          { "titulo": "ES modules (import/export)", "archivo": "L001.html" },
          { "titulo": "Qué es un bundler", "archivo": "L002.html" },
          { "titulo": "Vite: configuración y uso", "archivo": "L003.html" },
          { "titulo": "Variables de entorno", "archivo": "L004.html" },
          { "titulo": "Proyecto final: app web con JavaScript", "archivo": "L005.html" },
          { "titulo": "Evaluación final", "archivo": "L006.html" }
        ]
      }
    ]
  },

  // ------------------------------------------------------------
  // SWE-BAC-002: Bases de Datos y SQL (L1)
  // ------------------------------------------------------------
  {
    "id": "swe-bac-002",
    "cursoId": "SWE-BAC-002",
    "titulo": "Bases de Datos y SQL",
    "descripcion": "Diseño de bases de datos relacionales, SQL avanzado, modelado de datos, normalización, transacciones, índices, optimización de consultas, NoSQL básico. Curso de nivel L1 para desarrollar habilidades en bases de datos.",
    "facultad": "SWE",
    "nivel": "L1",
    "color": "#14b8a6",
    "fichaAcademica": "docs/COURSE_SWE_BAC_002.md",
    "modulos": [
      {
        "titulo": "Fundamentos de Bases de Datos",
        "lecciones": [
          { "titulo": "Qué es una base de datos", "archivo": "L001.html" },
          { "titulo": "Modelos de datos (relacional, NoSQL)", "archivo": "L002.html" },
          { "titulo": "Diseño de esquemas relacionales", "archivo": "L003.html" },
          { "titulo": "Tipos de datos en SQL", "archivo": "L004.html" },
          { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
        ]
      },
      {
        "titulo": "SQL Esencial",
        "lecciones": [
          { "titulo": "Consultas SELECT básicas", "archivo": "L001.html" },
          { "titulo": "Filtrado y ordenamiento (WHERE, ORDER BY)", "archivo": "L002.html" },
          { "titulo": "Agrupación y agregación (GROUP BY, HAVING)", "archivo": "L003.html" },
          { "titulo": "Joins internos y externos", "archivo": "L004.html" },
          { "titulo": "Subconsultas", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
        ]
      },
      {
        "titulo": "SQL Avanzado",
        "lecciones": [
          { "titulo": "Common Table Expressions (CTEs)", "archivo": "L001.html" },
          { "titulo": "Funciones de ventana", "archivo": "L002.html" },
          { "titulo": "Transacciones y ACID", "archivo": "L003.html" },
          { "titulo": "Índices y optimización", "archivo": "L004.html" },
          { "titulo": "Vistas y procedimientos almacenados", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 3", "archivo": "L006.html" }
        ]
      },
      {
        "titulo": "Diseño y NoSQL",
        "lecciones": [
          { "titulo": "Normalización (1NF, 2NF, 3NF)", "archivo": "L001.html" },
          { "titulo": "Modelado entidad-relación (ER)", "archivo": "L002.html" },
          { "titulo": "Introducción a NoSQL", "archivo": "L003.html" },
          { "titulo": "MongoDB básico", "archivo": "L004.html" },
          { "titulo": "Proyecto final: diseño de base de datos completa", "archivo": "L005.html" },
          { "titulo": "Evaluación final", "archivo": "L006.html" }
        ]
      }
    ]
  },

  // ------------------------------------------------------------
  // DAT-DS-002: Machine Learning con Python (L2)
  // ------------------------------------------------------------
  {
    "id": "dat-ds-002",
    "cursoId": "DAT-DS-002",
    "titulo": "Machine Learning con Python",
    "descripcion": "Algoritmos de machine learning supervisado y no supervisado, scikit-learn, preprocessing, feature engineering, validación cruzada, métricas, ensambles, despliegue de modelos. Curso de nivel L2 para construir modelos predictivos con Python.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "fichaAcademica": "docs/COURSE_DAT_DS_002.md",
    "modulos": [
      {
        "titulo": "Regresión",
        "lecciones": [
          { "titulo": "Regresión lineal simple y múltiple", "archivo": "L001.html" },
          { "titulo": "Regularización (Ridge, Lasso)", "archivo": "L002.html" },
          { "titulo": "Métricas de regresión (MSE, RMSE, R²)", "archivo": "L003.html" },
          { "titulo": "Validación de modelos de regresión", "archivo": "L004.html" },
          { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
        ]
      },
      {
        "titulo": "Clasificación",
        "lecciones": [
          { "titulo": "Regresión logística", "archivo": "L001.html" },
          { "titulo": "Árboles de decisión", "archivo": "L002.html" },
          { "titulo": "K-Nearest Neighbors (KNN)", "archivo": "L003.html" },
          { "titulo": "Máquinas de vectores de soporte (SVM)", "archivo": "L004.html" },
          { "titulo": "Métricas de clasificación", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
        ]
      },
      {
        "titulo": "Aprendizaje No Supervisado",
        "lecciones": [
          { "titulo": "Clustering (K-Means, DBSCAN)", "archivo": "L001.html" },
          { "titulo": "Reducción de dimensionalidad (PCA)", "archivo": "L002.html" },
          { "titulo": "Detección de anomalías", "archivo": "L003.html" },
          { "titulo": "Evaluación módulo 3", "archivo": "L004.html" }
        ]
      },
      {
        "titulo": "Ensambles y Despliegue",
        "lecciones": [
          { "titulo": "Random Forest y Gradient Boosting", "archivo": "L001.html" },
          { "titulo": "Validación cruzada", "archivo": "L002.html" },
          { "titulo": "Feature importance", "archivo": "L003.html" },
          { "titulo": "Desplegar modelo con FastAPI", "archivo": "L004.html" },
          { "titulo": "Proyecto final: modelo predictivo completo", "archivo": "L005.html" },
          { "titulo": "Evaluación final", "archivo": "L006.html" }
        ]
      }
    ]
  },

  // ------------------------------------------------------------
  // SEC-GEN-002: Seguridad de Redes y Sistemas (L2)
  // ------------------------------------------------------------
  {
    "id": "sec-gen-002",
    "cursoId": "SEC-GEN-002",
    "titulo": "Seguridad de Redes y Sistemas",
    "descripcion": "Hardening de Linux y Windows, gestión de identidad y accesos (IAM), gestión de vulnerabilidades, monitoreo y logging, seguridad de bases de datos, firewalls, segmentación de red, VPN. Curso de nivel L2 para asegurar redes y sistemas empresariales.",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "fichaAcademica": "docs/COURSE_SEC_GEN_002.md",
    "modulos": [
      {
        "titulo": "Hardening de Sistemas",
        "lecciones": [
          { "titulo": "Hardening de Linux", "archivo": "L001.html" },
          { "titulo": "Hardening de Windows", "archivo": "L002.html" },
          { "titulo": "Gestión de parches y actualizaciones", "archivo": "L003.html" },
          { "titulo": "Configuración segura de servicios", "archivo": "L004.html" },
          { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
        ]
      },
      {
        "titulo": "Identidad y Accesos",
        "lecciones": [
          { "titulo": "Qué es IAM", "archivo": "L001.html" },
          { "titulo": "Autenticación y autorización", "archivo": "L002.html" },
          { "titulo": "Control de acceso basado en roles (RBAC)", "archivo": "L003.html" },
          { "titulo": "Gestión de contraseñas y MFA", "archivo": "L004.html" },
          { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
        ]
      },
      {
        "titulo": "Gestión de Vulnerabilidades",
        "lecciones": [
          { "titulo": "Escaneo de vulnerabilidades", "archivo": "L001.html" },
          { "titulo": "Gestión de parches", "archivo": "L002.html" },
          { "titulo": "Evaluación de riesgos", "archivo": "L003.html" },
          { "titulo": "Herramientas de escaneo (Nessus, OpenVAS)", "archivo": "L004.html" },
          { "titulo": "Evaluación módulo 3", "archivo": "L005.html" }
        ]
      },
      {
        "titulo": "Seguridad de Red",
        "lecciones": [
          { "titulo": "Firewalls y segmentación", "archivo": "L001.html" },
          { "titulo": "VPN y túneles", "archivo": "L002.html" },
          { "titulo": "Monitoreo y logging", "archivo": "L003.html" },
          { "titulo": "SIEM básico", "archivo": "L004.html" },
          { "titulo": "Proyecto final: infraestructura segura", "archivo": "L005.html" },
          { "titulo": "Evaluación final", "archivo": "L006.html" }
        ]
      }
    ]
  }
];
