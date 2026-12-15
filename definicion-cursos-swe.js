// ============================================================================
// Open Knowledge - Definición de cursos SWE faltantes (23 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ INGENIERÍA DE SOFTWARE — 23 cursos ============

  // ---------- L0 (van en cursos-l0) ----------
  {
    "id": "swe-fro-002",
    "cursoId": "SWE-FRO-002",
    "titulo": "HTML y CSS",
    "descripcion": "Estructura HTML, semántica, CSS básico, selectores, caja (box model), posicionamiento, flexbox, diseño responsivo básico.",
    "facultad": "SWE",
    "nivel": "L0-L1",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "HTML semántico", "lecciones": [
        { "titulo": "Estructura de HTML", "archivo": "L001.html" },
        { "titulo": "Elementos semánticos", "archivo": "L002.html" },
        { "titulo": "Formularios HTML", "archivo": "L003.html" },
        { "titulo": "Tablas y multimedia", "archivo": "L004.html" },
        { "titulo": "Accesibilidad básica", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L006.html" }
      ]},
      { "titulo": "CSS básico", "lecciones": [
        { "titulo": "Introducción a CSS", "archivo": "L007.html" },
        { "titulo": "Selectores y propiedades", "archivo": "L008.html" },
        { "titulo": "Colores y fuentes", "archivo": "L009.html" },
        { "titulo": "Modelo de caja", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L011.html" }
      ]},
      { "titulo": "Selectores y caja", "lecciones": [
        { "titulo": "Selectores avanzados", "archivo": "L012.html" },
        { "titulo": "Pseudo-clases y pseudo-elementos", "archivo": "L013.html" },
        { "titulo": "Box-sizing y bordes", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L015.html" }
      ]},
      { "titulo": "Posicionamiento", "lecciones": [
        { "titulo": "Posicionamiento estático y relativo", "archivo": "L016.html" },
        { "titulo": "Posicionamiento absoluto y fijo", "archivo": "L017.html" },
        { "titulo": "Z-index y contexto de apilamiento", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L019.html" }
      ]},
      { "titulo": "Flexbox", "lecciones": [
        { "titulo": "Conceptos de Flexbox", "archivo": "L020.html" },
        { "titulo": "Contenedor flex", "archivo": "L021.html" },
        { "titulo": "Ítems flexibles", "archivo": "L022.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L023.html" }
      ]},
      { "titulo": "Diseño responsivo básico", "lecciones": [
        { "titulo": "Media queries", "archivo": "L024.html" },
        { "titulo": "Breakpoints", "archivo": "L025.html" },
        { "titulo": "Imágenes responsivas", "archivo": "L026.html" },
        { "titulo": "Proyecto: Página de presentación personal", "archivo": "L027.html" }
      ]}
    ]
  },
  {
    "id": "swe-bac-002",
    "cursoId": "SWE-BAC-002",
    "titulo": "Node.js",
    "descripcion": "Entorno de ejecución Node.js, módulos, sistema de archivos, eventos, streams, Express.js, creación de APIs REST básicas, manejo de errores.",
    "facultad": "SWE",
    "nivel": "L1-L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Introducción a Node.js", "lecciones": [
        { "titulo": "Qué es Node.js", "archivo": "L001.html" },
        { "titulo": "Instalación y entorno", "archivo": "L002.html" },
        { "titulo": "Tu primer servidor", "archivo": "L003.html" },
        { "titulo": "Event loop", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Módulos y sistema de archivos", "lecciones": [
        { "titulo": "Módulos CommonJS y ES", "archivo": "L006.html" },
        { "titulo": "Sistema de archivos (fs)", "archivo": "L007.html" },
        { "titulo": "Rutas y directorios", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Eventos y streams", "lecciones": [
        { "titulo": "EventEmitter", "archivo": "L010.html" },
        { "titulo": "Streams de lectura", "archivo": "L011.html" },
        { "titulo": "Streams de escritura", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Express.js", "lecciones": [
        { "titulo": "Introducción a Express", "archivo": "L014.html" },
        { "titulo": "Rutas y middleware", "archivo": "L015.html" },
        { "titulo": "Manejo de solicitudes", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "APIs REST básicas", "lecciones": [
        { "titulo": "Endpoints CRUD", "archivo": "L018.html" },
        { "titulo": "Códigos de estado HTTP", "archivo": "L019.html" },
        { "titulo": "Manejo de errores", "archivo": "L020.html" },
        { "titulo": "Proyecto: API REST de tareas", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "swe-bac-003",
    "cursoId": "SWE-BAC-003",
    "titulo": "FastAPI",
    "descripcion": "FastAPI, Python, creación de APIs REST rápidas, validación de datos con Pydantic, documentación automática (Swagger), manejo de dependencias, pruebas.",
    "facultad": "SWE",
    "nivel": "L1-L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Introducción a FastAPI", "lecciones": [
        { "titulo": "Qué es FastAPI", "archivo": "L001.html" },
        { "titulo": "Instalación y entorno", "archivo": "L002.html" },
        { "titulo": "Tu primera API", "archivo": "L003.html" },
        { "titulo": "Servidor de desarrollo", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Rutas y métodos", "lecciones": [
        { "titulo": "Rutas con path parameters", "archivo": "L006.html" },
        { "titulo": "Métodos HTTP", "archivo": "L007.html" },
        { "titulo": "Query parameters", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Validación con Pydantic", "lecciones": [
        { "titulo": "Modelos Pydantic", "archivo": "L010.html" },
        { "titulo": "Validación de datos", "archivo": "L011.html" },
        { "titulo": "Campos opcionales y por defecto", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Documentación automática", "lecciones": [
        { "titulo": "Swagger UI", "archivo": "L014.html" },
        { "titulo": "ReDoc", "archivo": "L015.html" },
        { "titulo": "Personalización de docs", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Dependencias y pruebas", "lecciones": [
        { "titulo": "Inyección de dependencias", "archivo": "L018.html" },
        { "titulo": "Pruebas de endpoints", "archivo": "L019.html" },
        { "titulo": "Proyecto: API de libros con FastAPI", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "swe-tst-002",
    "cursoId": "SWE-TST-002",
    "titulo": "Git y GitHub",
    "descripcion": "Control de versiones con Git, repositorios, commits, ramas, merge, rebase, resolución de conflictos, GitHub, pull requests, issues, collaboration.",
    "facultad": "SWE",
    "nivel": "L0-L1",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Introducción a Git", "lecciones": [
        { "titulo": "Qué es Git", "archivo": "L001.html" },
        { "titulo": "Instalación y configuración", "archivo": "L002.html" },
        { "titulo": "Tu primer repositorio", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Repositorios y commits", "lecciones": [
        { "titulo": "Staging y commit", "archivo": "L005.html" },
        { "titulo": "Historial de commits", "archivo": "L006.html" },
        { "titulo": "Deshacer cambios", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ramas y merge", "lecciones": [
        { "titulo": "Crear y cambiar ramas", "archivo": "L009.html" },
        { "titulo": "Merge de ramas", "archivo": "L010.html" },
        { "titulo": "Conflictos de merge", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Rebase y conflictos", "lecciones": [
        { "titulo": "Rebase interactivo", "archivo": "L013.html" },
        { "titulo": "Cherry-pick", "archivo": "L014.html" },
        { "titulo": "Resolver conflictos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "GitHub y colaboración", "lecciones": [
        { "titulo": "Repositorios remotos", "archivo": "L017.html" },
        { "titulo": "Pull requests", "archivo": "L018.html" },
        { "titulo": "Issues y proyectos", "archivo": "L019.html" },
        { "titulo": "Proyecto: Contribución a open source", "archivo": "L020.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------
  {
    "id": "swe-fro-003",
    "cursoId": "SWE-FRO-003",
    "titulo": "JavaScript moderno",
    "descripcion": "JavaScript ES6+, let/const, arrow functions, desestructuración, módulos, promesas, async/await, manejo de errores, manipulación del DOM.",
    "facultad": "SWE",
    "nivel": "L1",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "JavaScript ES6+", "lecciones": [
        { "titulo": "let y const", "archivo": "L001.html" },
        { "titulo": "Arrow functions", "archivo": "L002.html" },
        { "titulo": "Desestructuración", "archivo": "L003.html" },
        { "titulo": "Template literals", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Funciones modernas", "lecciones": [
        { "titulo": "Parámetros por defecto", "archivo": "L006.html" },
        { "titulo": "Rest y spread", "archivo": "L007.html" },
        { "titulo": "Funciones como ciudadanos de primera clase", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Módulos", "lecciones": [
        { "titulo": "Import y export", "archivo": "L010.html" },
        { "titulo": "Módulos ES6", "archivo": "L011.html" },
        { "titulo": "Bundlers", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Promesas y async/await", "lecciones": [
        { "titulo": "Promesas", "archivo": "L014.html" },
        { "titulo": "Encadenamiento de promesas", "archivo": "L015.html" },
        { "titulo": "Async/await", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Manipulación del DOM", "lecciones": [
        { "titulo": "Seleccionar elementos", "archivo": "L018.html" },
        { "titulo": "Modificar el DOM", "archivo": "L019.html" },
        { "titulo": "Eventos", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Manejo de errores", "lecciones": [
        { "titulo": "Try-catch", "archivo": "L022.html" },
        { "titulo": "Errores personalizados", "archivo": "L023.html" },
        { "titulo": "Proyecto: Aplicación de clima con API externa", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "swe-fro-004",
    "cursoId": "SWE-FRO-004",
    "titulo": "React",
    "descripcion": "Componentes de React, JSX, props, estado, hooks (useState, useEffect, useContext), ciclo de vida, routing, gestión de estado básico.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Componentes y JSX", "lecciones": [
        { "titulo": "Qué es React", "archivo": "L001.html" },
        { "titulo": "JSX", "archivo": "L002.html" },
        { "titulo": "Componentes funcionales", "archivo": "L003.html" },
        { "titulo": "Componentes de clase", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Props y estado", "lecciones": [
        { "titulo": "Props", "archivo": "L006.html" },
        { "titulo": "useState", "archivo": "L007.html" },
        { "titulo": "Elevación de estado", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Hooks", "lecciones": [
        { "titulo": "useEffect", "archivo": "L010.html" },
        { "titulo": "useContext", "archivo": "L011.html" },
        { "titulo": "Hooks personalizados", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Ciclo de vida", "lecciones": [
        { "titulo": "Mount, update, unmount", "archivo": "L014.html" },
        { "titulo": "useLayoutEffect", "archivo": "L015.html" },
        { "titulo": "useImperativeHandle", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Routing", "lecciones": [
        { "titulo": "React Router", "archivo": "L018.html" },
        { "titulo": "Rutas anidadas", "archivo": "L019.html" },
        { "titulo": "Protección de rutas", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Gestión de estado básica", "lecciones": [
        { "titulo": "useReducer", "archivo": "L022.html" },
        { "titulo": "Context API", "archivo": "L023.html" },
        { "titulo": "Proyecto: Aplicación de tareas con React", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "swe-fro-005",
    "cursoId": "SWE-FRO-005",
    "titulo": "Next.js",
    "descripcion": "Next.js, renderizado del lado del servidor (SSR), generación estática (SSG), routing de páginas, API routes, optimización de rendimiento, despliegue en Vercel.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Introducción a Next.js", "lecciones": [
        { "titulo": "Qué es Next.js", "archivo": "L001.html" },
        { "titulo": "Instalación", "archivo": "L002.html" },
        { "titulo": "Tu primera aplicación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "SSR y SSG", "lecciones": [
        { "titulo": "Server-Side Rendering", "archivo": "L005.html" },
        { "titulo": "Static Site Generation", "archivo": "L006.html" },
        { "titulo": "Incremental Static Regeneration", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Routing de páginas", "lecciones": [
        { "titulo": "Pages Router", "archivo": "L009.html" },
        { "titulo": "App Router", "archivo": "L010.html" },
        { "titulo": "Rutas dinámicas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "API routes", "lecciones": [
        { "titulo": "API routes en Next.js", "archivo": "L013.html" },
        { "titulo": "Middleware", "archivo": "L014.html" },
        { "titulo": "Server Actions", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Optimización de rendimiento", "lecciones": [
        { "titulo": "Optimización de imágenes", "archivo": "L017.html" },
        { "titulo": "Carga de fuentes", "archivo": "L018.html" },
        { "titulo": "Core Web Vitals", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Despliegue en Vercel", "lecciones": [
        { "titulo": "Despliegue en Vercel", "archivo": "L021.html" },
        { "titulo": "Variables de entorno", "archivo": "L022.html" },
        { "titulo": "Proyecto: Blog con Next.js", "archivo": "L023.html" }
      ]}
    ]
  },
  {
    "id": "swe-fro-006",
    "cursoId": "SWE-FRO-006",
    "titulo": "Desarrollo frontend avanzado",
    "descripcion": "Gestión de estado avanzada (Redux, Zustand), rendimiento de React, code splitting, lazy loading, testing de componentes, accesibilidad web (WCAG), PWA.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Gestión de estado avanzada", "lecciones": [
        { "titulo": "Redux Toolkit", "archivo": "L001.html" },
        { "titulo": "Zustand", "archivo": "L002.html" },
        { "titulo": "Comparativa de librerías", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Rendimiento de React", "lecciones": [
        { "titulo": "React.memo", "archivo": "L005.html" },
        { "titulo": "useMemo y useCallback", "archivo": "L006.html" },
        { "titulo": "Virtualización de listas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Code splitting y lazy loading", "lecciones": [
        { "titulo": "React.lazy y Suspense", "archivo": "L009.html" },
        { "titulo": "División de código por ruta", "archivo": "L010.html" },
        { "titulo": "Carga dinámica de componentes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Testing de componentes", "lecciones": [
        { "titulo": "Jest y React Testing Library", "archivo": "L013.html" },
        { "titulo": "Pruebas unitarias", "archivo": "L014.html" },
        { "titulo": "Pruebas de integración", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Accesibilidad web", "lecciones": [
        { "titulo": "WCAG", "archivo": "L017.html" },
        { "titulo": "ARIA", "archivo": "L018.html" },
        { "titulo": "Teclado y lectores de pantalla", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "PWA", "lecciones": [
        { "titulo": "Progressive Web Apps", "archivo": "L021.html" },
        { "titulo": "Service Workers", "archivo": "L022.html" },
        { "titulo": "Proyecto: Dashboard de analytics avanzado", "archivo": "L023.html" }
      ]}
    ]
  },
  {
    "id": "swe-bac-004",
    "cursoId": "SWE-BAC-004",
    "titulo": "APIs REST",
    "descripcion": "Principios REST, recursos, métodos HTTP, códigos de estado, autenticación (JWT, OAuth2), versionado de APIs, documentación (OpenAPI/Swagger), pruebas de APIs.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Principios REST", "lecciones": [
        { "titulo": "Arquitectura REST", "archivo": "L001.html" },
        { "titulo": "Recursos y URI", "archivo": "L002.html" },
        { "titulo": "Métodos HTTP", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Recursos y métodos HTTP", "lecciones": [
        { "titulo": "GET, POST, PUT, PATCH, DELETE", "archivo": "L005.html" },
        { "titulo": "Idempotencia", "archivo": "L006.html" },
        { "titulo": "Seguridad de métodos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Códigos de estado", "lecciones": [
        { "titulo": "2xx Éxito", "archivo": "L009.html" },
        { "titulo": "4xx Error del cliente", "archivo": "L010.html" },
        { "titulo": "5xx Error del servidor", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Autenticación (JWT, OAuth2)", "lecciones": [
        { "titulo": "JWT", "archivo": "L013.html" },
        { "titulo": "OAuth2", "archivo": "L014.html" },
        { "titulo": "Refresh tokens", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Versionado de APIs", "lecciones": [
        { "titulo": "Estrategias de versionado", "archivo": "L017.html" },
        { "titulo": "Deprecación de endpoints", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Documentación OpenAPI", "lecciones": [
        { "titulo": "OpenAPI/Swagger", "archivo": "L020.html" },
        { "titulo": "Pruebas de APIs", "archivo": "L021.html" },
        { "titulo": "Proyecto: API REST de comercio electrónico", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "swe-bac-005",
    "cursoId": "SWE-BAC-005",
    "titulo": "Desarrollo backend avanzado",
    "descripcion": "Arquitectura de microservicios, colas de mensajes, workers, tareas programadas, caché (Redis), optimización de consultas de BD, monitoreo de backend, logging estructurado.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Arquitectura de microservicios", "lecciones": [
        { "titulo": "Monolito vs microservicios", "archivo": "L001.html" },
        { "titulo": "Diseño de servicios", "archivo": "L002.html" },
        { "titulo": "Fronteras de servicio", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Colas de mensajes", "lecciones": [
        { "titulo": "RabbitMQ", "archivo": "L005.html" },
        { "titulo": "Apache Kafka", "archivo": "L006.html" },
        { "titulo": "Pub/Sub", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Workers y tareas programadas", "lecciones": [
        { "titulo": "Workers en segundo plano", "archivo": "L009.html" },
        { "titulo": "Cron jobs", "archivo": "L010.html" },
        { "titulo": "Colas de tareas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Caché (Redis)", "lecciones": [
        { "titulo": "Redis", "archivo": "L013.html" },
        { "titulo": "Caché de consultas", "archivo": "L014.html" },
        { "titulo": "Invalidación de caché", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Optimización de consultas", "lecciones": [
        { "titulo": "Índices de base de datos", "archivo": "L017.html" },
        { "titulo": "Query optimization", "archivo": "L018.html" },
        { "titulo": "Conexiones a BD", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Monitoreo y logging", "lecciones": [
        { "titulo": "Logging estructurado", "archivo": "L021.html" },
        { "titulo": "Métricas de backend", "archivo": "L022.html" },
        { "titulo": "Proyecto: Sistema de procesamiento de pagos", "archivo": "L023.html" }
      ]}
    ]
  },
  {
    "id": "swe-bac-006",
    "cursoId": "SWE-BAC-006",
    "titulo": "GraphQL",
    "descripcion": "GraphQL, esquema, tipos, consultas, mutaciones, suscripciones, resolvers, Apollo Client/Server, comparación con REST, caché en GraphQL.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Introducción a GraphQL", "lecciones": [
        { "titulo": "Qué es GraphQL", "archivo": "L001.html" },
        { "titulo": "GraphQL vs REST", "archivo": "L002.html" },
        { "titulo": "Ventajas y desventajas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Esquema y tipos", "lecciones": [
        { "titulo": "Type system", "archivo": "L005.html" },
        { "titulo": "Scalar types", "archivo": "L006.html" },
        { "titulo": "Object types", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Consultas y mutaciones", "lecciones": [
        { "titulo": "Queries", "archivo": "L009.html" },
        { "titulo": "Mutations", "archivo": "L010.html" },
        { "titulo": "Variables y argumentos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Resolvers", "lecciones": [
        { "titulo": "Qué son los resolvers", "archivo": "L013.html" },
        { "titulo": "Implementar resolvers", "archivo": "L014.html" },
        { "titulo": "Resolvers asíncronos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Apollo Client/Server", "lecciones": [
        { "titulo": "Apollo Server", "archivo": "L017.html" },
        { "titulo": "Apollo Client", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Comparación con REST", "lecciones": [
        { "titulo": "Cuándo usar GraphQL", "archivo": "L020.html" },
        { "titulo": "Caché en GraphQL", "archivo": "L021.html" },
        { "titulo": "Proyecto: API GraphQL para una red social", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "swe-ful-001",
    "cursoId": "SWE-FUL-001",
    "titulo": "Microservicios",
    "descripcion": "Arquitectura de microservicios, descomposición de sistemas, comunicación entre servicios, descubrimiento de servicios, puertas de enlace (API Gateway), patrones de microservicios, desafíos operativos.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Arquitectura de microservicios", "lecciones": [
        { "titulo": "Fundamentos", "archivo": "L001.html" },
        { "titulo": "Ventajas y desafíos", "archivo": "L002.html" },
        { "titulo": "Cuándo usar microservicios", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Descomposición de sistemas", "lecciones": [
        { "titulo": "Domain-Driven Design", "archivo": "L005.html" },
        { "titulo": "Bounded Contexts", "archivo": "L006.html" },
        { "titulo": "Estrategias de descomposición", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Comunicación entre servicios", "lecciones": [
        { "titulo": "Síncrona vs asíncrona", "archivo": "L009.html" },
        { "titulo": "HTTP y gRPC", "archivo": "L010.html" },
        { "titulo": "Mensajería", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Descubrimiento de servicios", "lecciones": [
        { "titulo": "Service Discovery", "archivo": "L013.html" },
        { "titulo": "Client-side discovery", "archivo": "L014.html" },
        { "titulo": "Server-side discovery", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "API Gateway", "lecciones": [
        { "titulo": "Patrón API Gateway", "archivo": "L017.html" },
        { "titulo": "Kong y NGINX", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Patrones de microservicios", "lecciones": [
        { "titulo": "Saga", "archivo": "L020.html" },
        { "titulo": "CQRS", "archivo": "L021.html" },
        { "titulo": "Proyecto: Sistema de comercio electrónico con microservicios", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "swe-ful-002",
    "cursoId": "SWE-FUL-002",
    "titulo": "Desarrollo full-stack",
    "descripcion": "Integración frontend y backend, autenticación end-to-end, despliegue de aplicaciones full-stack, variables de entorno, CI/CD para full-stack, monitoreo de aplicación completa.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Integración frontend-backend", "lecciones": [
        { "titulo": "Conectar frontend y backend", "archivo": "L001.html" },
        { "titulo": "CORS", "archivo": "L002.html" },
        { "titulo": "Proxy de desarrollo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Autenticación end-to-end", "lecciones": [
        { "titulo": "Login y registro", "archivo": "L005.html" },
        { "titulo": "Sesiones y tokens", "archivo": "L006.html" },
        { "titulo": "Protección de rutas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Despliegue de aplicaciones full-stack", "lecciones": [
        { "titulo": "Build de producción", "archivo": "L009.html" },
        { "titulo": "Servidor de producción", "archivo": "L010.html" },
        { "titulo": "Variables de entorno", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "CI/CD para full-stack", "lecciones": [
        { "titulo": "Pipeline full-stack", "archivo": "L013.html" },
        { "titulo": "Despliegue automatizado", "archivo": "L014.html" },
        { "titulo": "Rollback", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Monitoreo de aplicación completa", "lecciones": [
        { "titulo": "Monitoreo frontend y backend", "archivo": "L017.html" },
        { "titulo": "Error tracking", "archivo": "L018.html" },
        { "titulo": "Proyecto: Aplicación full-stack de gestión de proyectos", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "swe-ful-003",
    "cursoId": "SWE-FUL-003",
    "titulo": "Arquitectura de software",
    "descripcion": "Patrones de arquitectura (capas, hexagonal, limpia, basada en eventos), principios de diseño, trade-offs de arquitectura, documentación de arquitectura, evaluación de arquitecturas.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Patrones de arquitectura", "lecciones": [
        { "titulo": "Arquitectura en capas", "archivo": "L001.html" },
        { "titulo": "Arquitectura hexagonal", "archivo": "L002.html" },
        { "titulo": "Arquitectura limpia", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Arquitectura basada en eventos", "lecciones": [
        { "titulo": "Event-driven architecture", "archivo": "L005.html" },
        { "titulo": "Event sourcing", "archivo": "L006.html" },
        { "titulo": "CQRS", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Principios de diseño", "lecciones": [
        { "titulo": "Separación de preocupaciones", "archivo": "L009.html" },
        { "titulo": "Acoplamiento y cohesión", "archivo": "L010.html" },
        { "titulo": "Principios SOLID", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Trade-offs de arquitectura", "lecciones": [
        { "titulo": "Decisiones de diseño", "archivo": "L013.html" },
        { "titulo": "CAP theorem", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Documentación de arquitectura", "lecciones": [
        { "titulo": "ADR (Architecture Decision Records)", "archivo": "L016.html" },
        { "titulo": "Diagramas C4", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Evaluación de arquitecturas", "lecciones": [
        { "titulo": "ATAM", "archivo": "L019.html" },
        { "titulo": "Proyecto: Documento de arquitectura de sistema empresarial", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "swe-ful-004",
    "cursoId": "SWE-FUL-004",
    "titulo": "Diseño de sistemas",
    "descripcion": "Diseño de sistemas a escala, escalabilidad, disponibilidad, consistencia, particionamiento, caché, balanceo de carga, diseño de APIs a escala, estudios de caso (Twitter, Uber, Netflix).",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Escalabilidad", "lecciones": [
        { "titulo": "Escalabilidad vertical y horizontal", "archivo": "L001.html" },
        { "titulo": "Sharding", "archivo": "L002.html" },
        { "titulo": "Replicación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Disponibilidad y consistencia", "lecciones": [
        { "titulo": "Disponibilidad", "archivo": "L005.html" },
        { "titulo": "Consistencia", "archivo": "L006.html" },
        { "titulo": "Partition tolerance", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Particionamiento", "lecciones": [
        { "titulo": "Particionamiento de datos", "archivo": "L009.html" },
        { "titulo": "Consistent hashing", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Caché", "lecciones": [
        { "titulo": "Caché distribuida", "archivo": "L012.html" },
        { "titulo": "CDN", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Balanceo de carga", "lecciones": [
        { "titulo": "Load balancing", "archivo": "L015.html" },
        { "titulo": "Algoritmos de balanceo", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L017.html" }
      ]},
      { "titulo": "Estudios de caso", "lecciones": [
        { "titulo": "Twitter, Uber, Netflix", "archivo": "L018.html" },
        { "titulo": "Proyecto: Diseño de sistema tipo Twitter", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "swe-tst-001",
    "cursoId": "SWE-TST-001",
    "titulo": "Testing de software",
    "descripcion": "Tipos de pruebas (unidad, integración, sistema, aceptación), TDD, BDD, frameworks de prueba (Jest, pytest, JUnit), mocks, cobertura de pruebas, pruebas de rendimiento.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Tipos de pruebas", "lecciones": [
        { "titulo": "Pruebas de unidad", "archivo": "L001.html" },
        { "titulo": "Pruebas de integración", "archivo": "L002.html" },
        { "titulo": "Pruebas de sistema", "archivo": "L003.html" },
        { "titulo": "Pruebas de aceptación", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "TDD y BDD", "lecciones": [
        { "titulo": "Test Driven Development", "archivo": "L006.html" },
        { "titulo": "Behavior Driven Development", "archivo": "L007.html" },
        { "titulo": "Ciclo rojo-verde-refactor", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Frameworks de prueba", "lecciones": [
        { "titulo": "Jest", "archivo": "L010.html" },
        { "titulo": "pytest", "archivo": "L011.html" },
        { "titulo": "JUnit", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Mocks y stubs", "lecciones": [
        { "titulo": "Mocks", "archivo": "L014.html" },
        { "titulo": "Stubs", "archivo": "L015.html" },
        { "titulo": "Spies", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Cobertura de pruebas", "lecciones": [
        { "titulo": "Code coverage", "archivo": "L018.html" },
        { "titulo": "Medición de cobertura", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Pruebas de rendimiento", "lecciones": [
        { "titulo": "Pruebas de carga", "archivo": "L021.html" },
        { "titulo": "Pruebas de estrés", "archivo": "L022.html" },
        { "titulo": "Proyecto: Suite de pruebas para una aplicación completa", "archivo": "L023.html" }
      ]}
    ]
  },
  {
    "id": "swe-dev-001",
    "cursoId": "SWE-DEV-001",
    "titulo": "Docker y contenedores",
    "descripcion": "Contenedores, Docker, imágenes, contenedores, Dockerfile, docker-compose, registros de imágenes, orquestación básica, mejores prácticas de contenedores.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Introducción a contenedores", "lecciones": [
        { "titulo": "Qué son los contenedores", "archivo": "L001.html" },
        { "titulo": "Contenedores vs máquinas virtuales", "archivo": "L002.html" },
        { "titulo": "Docker Desktop", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Docker imágenes y contenedores", "lecciones": [
        { "titulo": "Imágenes de Docker", "archivo": "L005.html" },
        { "titulo": "Ejecutar contenedores", "archivo": "L006.html" },
        { "titulo": "Gestión de contenedores", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Dockerfile", "lecciones": [
        { "titulo": "Escribir Dockerfile", "archivo": "L009.html" },
        { "titulo": "Capas de imagen", "archivo": "L010.html" },
        { "titulo": "Multi-stage builds", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Docker-compose", "lecciones": [
        { "titulo": "docker-compose.yml", "archivo": "L013.html" },
        { "titulo": "Servicios múltiples", "archivo": "L014.html" },
        { "titulo": "Redes de Docker", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Registros de imágenes", "lecciones": [
        { "titulo": "Docker Hub", "archivo": "L017.html" },
        { "titulo": "Private registries", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Mejores prácticas", "lecciones": [
        { "titulo": "Seguridad en contenedores", "archivo": "L020.html" },
        { "titulo": "Proyecto: Containerización de una aplicación full-stack", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "swe-dev-002",
    "cursoId": "SWE-DEV-002",
    "titulo": "CI/CD",
    "descripcion": "Integración continua, despliegue continuo, pipelines de CI/CD, GitHub Actions, GitLab CI, Jenkins, pruebas automáticas, despliegue automatizado, rollback.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "CI/CD fundamentales", "lecciones": [
        { "titulo": "Integración continua", "archivo": "L001.html" },
        { "titulo": "Despliegue continuo", "archivo": "L002.html" },
        { "titulo": "Entrega continua", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Pipelines de CI/CD", "lecciones": [
        { "titulo": "Etapas de un pipeline", "archivo": "L005.html" },
        { "titulo": "Jobs y steps", "archivo": "L006.html" },
        { "titulo": "Variables de entorno", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "GitHub Actions", "lecciones": [
        { "titulo": "Flujos de trabajo", "archivo": "L009.html" },
        { "titulo": "Acciones reutilizables", "archivo": "L010.html" },
        { "titulo": "Secretos y variables", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "GitLab CI y Jenkins", "lecciones": [
        { "titulo": "GitLab CI", "archivo": "L013.html" },
        { "titulo": "Jenkins", "archivo": "L014.html" },
        { "titulo": "Comparativa", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Pruebas automáticas y despliegue", "lecciones": [
        { "titulo": "Pruebas en CI", "archivo": "L017.html" },
        { "titulo": "Despliegue automatizado", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Rollback", "lecciones": [
        { "titulo": "Estrategias de rollback", "archivo": "L020.html" },
        { "titulo": "Despliegues blue-green", "archivo": "L021.html" },
        { "titulo": "Proyecto: Pipeline CI/CD para una aplicación", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "swe-dev-003",
    "cursoId": "SWE-DEV-003",
    "titulo": "Cloud Computing",
    "descripcion": "Computación en la nube, IaaS, PaaS, SaaS, AWS/Azure/GCP, máquinas virtuales, contenedores en la nube, funciones sin servidor (serverless), almacenamiento en la nube, bases de datos gestionadas.",
    "facultad": "SWE",
    "nivel": "L2-L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Computación en la nube", "lecciones": [
        { "titulo": "Qué es la nube", "archivo": "L001.html" },
        { "titulo": "Modelos de servicio", "archivo": "L002.html" },
        { "titulo": "Modelos de despliegue", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "IaaS, PaaS, SaaS", "lecciones": [
        { "titulo": "IaaS", "archivo": "L005.html" },
        { "titulo": "PaaS", "archivo": "L006.html" },
        { "titulo": "SaaS", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Proveedores de nube", "lecciones": [
        { "titulo": "AWS", "archivo": "L009.html" },
        { "titulo": "Azure", "archivo": "L010.html" },
        { "titulo": "GCP", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Máquinas virtuales y contenedores", "lecciones": [
        { "titulo": "EC2 y máquinas virtuales", "archivo": "L013.html" },
        { "titulo": "EKS, AKS, GKE", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Serverless", "lecciones": [
        { "titulo": "Funciones sin servidor", "archivo": "L016.html" },
        { "titulo": "AWS Lambda", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Almacenamiento y bases de datos en la nube", "lecciones": [
        { "titulo": "S3 y almacenamiento", "archivo": "L019.html" },
        { "titulo": "RDS y bases de datos gestionadas", "archivo": "L020.html" },
        { "titulo": "Proyecto: Despliegue de aplicación en AWS", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "swe-dev-004",
    "cursoId": "SWE-DEV-004",
    "titulo": "DevOps",
    "descripcion": "Cultura DevOps, infraestructura como código (Terraform), configuración management (Ansible), monitoreo, observabilidad, incident response, post-mortems, cultura de blameless.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Cultura DevOps", "lecciones": [
        { "titulo": "Qué es DevOps", "archivo": "L001.html" },
        { "titulo": "Cultura de colaboración", "archivo": "L002.html" },
        { "titulo": "DevOps vs SRE", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Infraestructura como código (Terraform)", "lecciones": [
        { "titulo": "Terraform", "archivo": "L005.html" },
        { "titulo": "HCL", "archivo": "L006.html" },
        { "titulo": "Estado de Terraform", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Gestión de configuración (Ansible)", "lecciones": [
        { "titulo": "Ansible", "archivo": "L009.html" },
        { "titulo": "Playbooks", "archivo": "L010.html" },
        { "titulo": "Roles", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Monitoreo y observabilidad", "lecciones": [
        { "titulo": "Prometheus", "archivo": "L013.html" },
        { "titulo": "Grafana", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Incident response", "lecciones": [
        { "titulo": "Respuesta a incidentes", "archivo": "L016.html" },
        { "titulo": "Post-mortems", "archivo": "L017.html" },
        { "titulo": "Cultura blameless", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto final", "lecciones": [
        { "titulo": "Infraestructura como código para una aplicación", "archivo": "L020.html" },
        { "titulo": "Terraform + Ansible + monitoreo", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "swe-dev-005",
    "cursoId": "SWE-DEV-005",
    "titulo": "Observabilidad y monitoreo",
    "descripcion": "Observabilidad vs monitoreo, métricas, logging, tracing distribuido, alertas, dashboards operativos, SLOs/SLIs, análisis de incidentes.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Observabilidad vs monitoreo", "lecciones": [
        { "titulo": "Observabilidad", "archivo": "L001.html" },
        { "titulo": "Monitoreo", "archivo": "L002.html" },
        { "titulo": "Los tres pilares", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Métricas", "lecciones": [
        { "titulo": "Métricas de sistema", "archivo": "L005.html" },
        { "titulo": "Métricas de aplicación", "archivo": "L006.html" },
        { "titulo": "Prometheus", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Logging", "lecciones": [
        { "titulo": "Logs estructurados", "archivo": "L009.html" },
        { "titulo": "Centralización de logs", "archivo": "L010.html" },
        { "titulo": "ELK stack", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Tracing distribuido", "lecciones": [
        { "titulo": "Distributed tracing", "archivo": "L013.html" },
        { "titulo": "Jaeger y Zipkin", "archivo": "L014.html" },
        { "titulo": "OpenTelemetry", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Alertas", "lecciones": [
        { "titulo": "Alertas y notificaciones", "archivo": "L017.html" },
        { "titulo": "Umbrales", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "SLOs/SLIs y dashboards", "lecciones": [
        { "titulo": "SLOs y SLIs", "archivo": "L020.html" },
        { "titulo": "Dashboards operativos", "archivo": "L021.html" },
        { "titulo": "Proyecto: Sistema de observabilidad completo", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "swe-mob-001",
    "cursoId": "SWE-MOB-001",
    "titulo": "Desarrollo de aplicaciones móviles",
    "descripcion": "Arquitectura de aplicaciones móviles, ciclo de vida, interfaces de usuario, almacenamiento local, APIs REST desde móvil, despliegue a tiendas, Flutter o React Native.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Arquitectura móvil", "lecciones": [
        { "titulo": "Arquitectura de apps móviles", "archivo": "L001.html" },
        { "titulo": "Patrones de arquitectura móvil", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ciclo de vida", "lecciones": [
        { "titulo": "Ciclo de vida de una app", "archivo": "L004.html" },
        { "titulo": "Estados de la app", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Interfaces de usuario", "lecciones": [
        { "titulo": "Diseño de UI móvil", "archivo": "L007.html" },
        { "titulo": "Componentes móviles", "archivo": "L008.html" },
        { "titulo": "Navegación", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Almacenamiento local", "lecciones": [
        { "titulo": "Almacenamiento local", "archivo": "L011.html" },
        { "titulo": "Bases de datos locales", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "APIs desde móvil", "lecciones": [
        { "titulo": "Consumir APIs REST", "archivo": "L014.html" },
        { "titulo": "WebSockets", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Despliegue a tiendas", "lecciones": [
        { "titulo": "App Store y Google Play", "archivo": "L017.html" },
        { "titulo": "Despliegue", "archivo": "L018.html" },
        { "titulo": "Proyecto: Aplicación móvil de tareas con sincronización", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "swe-gam-001",
    "cursoId": "SWE-GAM-001",
    "titulo": "Desarrollo de videojuegos",
    "descripcion": "Motores de juegos (Unity o Godot), ciclo de juego, física, renderizado 2D/3D, entrada de usuario, sonido, publicación de juegos, diseño de niveles.",
    "facultad": "SWE",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Motores de juegos", "lecciones": [
        { "titulo": "Unity y Godot", "archivo": "L001.html" },
        { "titulo": "Elegir un motor", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ciclo de juego", "lecciones": [
        { "titulo": "Game loop", "archivo": "L004.html" },
        { "titulo": "Update y render", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Física", "lecciones": [
        { "titulo": "Física 2D y 3D", "archivo": "L007.html" },
        { "titulo": "Colisiones", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Renderizado 2D/3D", "lecciones": [
        { "titulo": "Renderizado 2D", "archivo": "L010.html" },
        { "titulo": "Renderizado 3D", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Entrada de usuario", "lecciones": [
        { "titulo": "Input handling", "archivo": "L013.html" },
        { "titulo": "Controles", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Sonido", "lecciones": [
        { "titulo": "Audio en juegos", "archivo": "L016.html" },
        { "titulo": "Efectos de sonido", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Publicación de juegos", "lecciones": [
        { "titulo": "Publicar juegos", "archivo": "L019.html" },
        { "titulo": "Proyecto: Videojuego de plataformas 2D", "archivo": "L020.html" }
      ]}
    ]
  }
];