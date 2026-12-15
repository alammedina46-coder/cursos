// ============================================================================
// Open Knowledge - Definición de cursos JUR (10 cursos)
// Facultad: Jurimetría y Legal Tech | Color: #4f46e5
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ JURIMETRÍA Y LEGAL TECH — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "jur-001",
    "cursoId": "JUR-001",
    "titulo": "Introducción a la Jurimetría y Legal Tech",
    "descripcion": "Fundamentos de la jurimetría: análisis legal basado en datos, tecnología jurídica, herramientas de automatización legal y gestión de despachos digitales. Curso de nivel L0 para abogados y profesionales del derecho sin conocimientos técnicos previos.",
    "facultad": "JUR",
    "nivel": "L0-L1",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Fundamentos de Jurimetría", "lecciones": [
        { "titulo": "¿Qué es la jurimetría?", "archivo": "L001.html" },
        { "titulo": "Historia del análisis legal", "archivo": "L002.html" },
        { "titulo": "Análisis legal basado en datos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Legal Tech Básico", "lecciones": [
        { "titulo": "Introducción a Legal Tech", "archivo": "L005.html" },
        { "titulo": "Categorías de Legal Tech", "archivo": "L006.html" },
        { "titulo": "Herramientas de automatización legal", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Gestión de Despachos Digitales", "lecciones": [
        { "titulo": "Gestión documental digital", "archivo": "L009.html" },
        { "titulo": "Firma electrónica y digital", "archivo": "L010.html" },
        { "titulo": "Flujos de trabajo en despachos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ética y Tecnología Legal", "lecciones": [
        { "titulo": "Ética en el uso de tecnología legal", "archivo": "L013.html" },
        { "titulo": "Confidencialidad y protección de datos", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "jur-002",
    "cursoId": "JUR-002",
    "titulo": "Automatización de Documentos Legales",
    "descripcion": "Creación y gestión de documentos legales automatizados: plantillas inteligentes, cláusulas parametrizables, generación automática de contratos y flujos de trabajo de documentación.",
    "facultad": "JUR",
    "nivel": "L1",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Documentos Inteligentes", "lecciones": [
        { "titulo": "Plantillas de documentos legales", "archivo": "L001.html" },
        { "titulo": "Cláusulas parametrizables", "archivo": "L002.html" },
        { "titulo": "Lógica condicional en documentos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Generación Automática", "lecciones": [
        { "titulo": "Generación de contratos", "archivo": "L005.html" },
        { "titulo": "Generación de escritos procesales", "archivo": "L006.html" },
        { "titulo": "Integración con bases de datos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Flujos de Documentación", "lecciones": [
        { "titulo": "Workflows de aprobación", "archivo": "L009.html" },
        { "titulo": "Control de versiones de documentos", "archivo": "L010.html" },
        { "titulo": "Firma y envío automatizado", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Automatización", "lecciones": [
        { "titulo": "Diseño de plantilla compleja", "archivo": "L013.html" },
        { "titulo": "Implementación de flujo completo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-003",
    "cursoId": "JUR-003",
    "titulo": "Análisis Predictivo Jurídico",
    "descripcion": "Uso de datos históricos de sentencias para predecir resultados de procesos: modelos predictivos, análisis de jurisprudencia, scoring de casos y toma de decisiones basada en evidencia.",
    "facultad": "JUR",
    "nivel": "L1-L2",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Datos Jurídicos", "lecciones": [
        { "titulo": "Recolección de datos de sentencias", "archivo": "L001.html" },
        { "titulo": "Limpieza de datos jurídicos", "archivo": "L002.html" },
        { "titulo": "Estructuración de bases de datos legales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Modelos Predictivos", "lecciones": [
        { "titulo": "Regresión logística en derecho", "archivo": "L005.html" },
        { "titulo": "Árboles de decisión jurídicos", "archivo": "L006.html" },
        { "titulo": "Validación de modelos predictivos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Scoring de Casos", "lecciones": [
        { "titulo": "Scoring de probabilidad de éxito", "archivo": "L009.html" },
        { "titulo": "Análisis de factores de riesgo", "archivo": "L010.html" },
        { "titulo": "Toma de decisiones basada en datos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicación Práctica", "lecciones": [
        { "titulo": "Análisis de un caso real", "archivo": "L013.html" },
        { "titulo": "Informe predictivo jurídico", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-004",
    "cursoId": "JUR-004",
    "titulo": "Contratos Inteligentes y Blockchain Legal",
    "descripcion": "Contratos inteligentes en blockchain: Solidity, ejecución automática de cláusulas, oracle legales, tokenización de activos y aplicaciones legales de DLT.",
    "facultad": "JUR",
    "nivel": "L2",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Blockchain para el Derecho", "lecciones": [
        { "titulo": "Fundamentos de blockchain", "archivo": "L001.html" },
        { "titulo": "Blockchain y derecho", "archivo": "L002.html" },
        { "titulo": "DLT y registros distribuidos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Contratos Inteligentes", "lecciones": [
        { "titulo": "Qué son los contratos inteligentes", "archivo": "L005.html" },
        { "titulo": "Solidity para abogados", "archivo": "L006.html" },
        { "titulo": "Ejecución automática de cláusulas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Oracle y Tokenización", "lecciones": [
        { "titulo": "Oracles legales", "archivo": "L009.html" },
        { "titulo": "Tokenización de activos", "archivo": "L010.html" },
        { "titulo": "NFTs y propiedad intelectual", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Blockchain Legal", "lecciones": [
        { "titulo": "Diseño de contrato inteligente", "archivo": "L013.html" },
        { "titulo": "Implementación y despliegue", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-005",
    "cursoId": "JUR-005",
    "titulo": "Gestión de Despachos y Despachos Virtuales",
    "descripcion": "Administración de despachos de abogados en entornos digitales: gestión de casos, facturación electrónica, comunicación con clientes, portales de clientes y gestión remota.",
    "facultad": "JUR",
    "nivel": "L2-L3",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Gestión de Casos Digital", "lecciones": [
        { "titulo": "Software de gestión de despachos", "archivo": "L001.html" },
        { "titulo": "Expedientes digitales", "archivo": "L002.html" },
        { "titulo": "Seguimiento de procesos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Facturación y Pagos", "lecciones": [
        { "titulo": "Facturación electrónica legal", "archivo": "L005.html" },
        { "titulo": "Pagos en línea y pasarelas", "archivo": "L006.html" },
        { "titulo": "Control de honorarios", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Comunicación con Clientes", "lecciones": [
        { "titulo": "Portales de clientes", "archivo": "L009.html" },
        { "titulo": "Comunicación segura", "archivo": "L010.html" },
        { "titulo": "Atención al cliente digital", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Despacho Virtual", "lecciones": [
        { "titulo": "Trabajo remoto en despachos", "archivo": "L013.html" },
        { "titulo": "Seguridad de la información legal", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-006",
    "cursoId": "JUR-006",
    "titulo": "Legal Analytics y Business Intelligence Legal",
    "descripcion": "Análisis de datos para despachos y departamentos legales: métricas de desempeño, benchmarking, análisis de rentabilidad, dashboards legales y toma de decisiones estratégica.",
    "facultad": "JUR",
    "nivel": "L2-L3",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Métricas Legales", "lecciones": [
        { "titulo": "KPIs para despachos", "archivo": "L001.html" },
        { "titulo": "Métricas de productividad legal", "archivo": "L002.html" },
        { "titulo": "Análisis de rentabilidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Business Intelligence Legal", "lecciones": [
        { "titulo": "Dashboards legales", "archivo": "L005.html" },
        { "titulo": "Visualización de datos jurídicos", "archivo": "L006.html" },
        { "titulo": "Reportes gerenciales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Benchmarking y Estrategia", "lecciones": [
        { "titulo": "Benchmarking legal", "archivo": "L009.html" },
        { "titulo": "Análisis de competencia", "archivo": "L010.html" },
        { "titulo": "Toma de decisiones estratégica", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Análisis", "lecciones": [
        { "titulo": "Diseño de dashboard legal", "archivo": "L013.html" },
        { "titulo": "Informe de inteligencia legal", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-007",
    "cursoId": "JUR-007",
    "titulo": "Resolución de Disputas Online (ODR)",
    "descripcion": "Mecanismos de resolución de disputas en línea: mediación virtual, arbitraje electrónico, plataformas ODR, negociación asistida por tecnología y justicia digital.",
    "facultad": "JUR",
    "nivel": "L3",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "ODR Fundamentos", "lecciones": [
        { "titulo": "¿Qué es la ODR?", "archivo": "L001.html" },
        { "titulo": "Mediación virtual", "archivo": "L002.html" },
        { "titulo": "Arbitraje electrónico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Plataformas ODR", "lecciones": [
        { "titulo": "Plataformas de resolución online", "archivo": "L005.html" },
        { "titulo": "Negociación asistida por IA", "archivo": "L006.html" },
        { "titulo": "Firma de acuerdos digitales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Justicia Digital", "lecciones": [
        { "titulo": "Tribunales en línea", "archivo": "L009.html" },
        { "titulo": "Justicia predictiva", "archivo": "L010.html" },
        { "titulo": "Acceso a la justicia digital", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto ODR", "lecciones": [
        { "titulo": "Diseño de proceso ODR", "archivo": "L013.html" },
        { "titulo": "Implementación de plataforma", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-008",
    "cursoId": "JUR-008",
    "titulo": "Protección de Datos y Privacidad Legal",
    "descripcion": "Marco legal de protección de datos personales: GDPR, leyes nacionales, compliance de privacidad, evaluación de impacto, gestión de brechas y oficial de protección de datos.",
    "facultad": "JUR",
    "nivel": "L3-L4",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Marco Normativo", "lecciones": [
        { "titulo": "GDPR y normativa internacional", "archivo": "L001.html" },
        { "titulo": "Leyes de protección de datos", "archivo": "L002.html" },
        { "titulo": "Principios de privacidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Compliance de Privacidad", "lecciones": [
        { "titulo": "Evaluación de impacto de privacidad", "archivo": "L005.html" },
        { "titulo": "Registros de actividades de tratamiento", "archivo": "L006.html" },
        { "titulo": "Gestión de consentimientos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Brechas y Incidentes", "lecciones": [
        { "titulo": "Gestión de brechas de datos", "archivo": "L009.html" },
        { "titulo": "Notificación a autoridades", "archivo": "L010.html" },
        { "titulo": "Respuesta a incidentes de privacidad", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Oficial de Protección", "lecciones": [
        { "titulo": "Rol del DPO", "archivo": "L013.html" },
        { "titulo": "Auditoría de privacidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-009",
    "cursoId": "JUR-009",
    "titulo": "Legal Tech Avanzado e IA en el Derecho",
    "descripcion": "Inteligencia artificial aplicada al derecho: revisión de contratos con IA, investigación legal automatizada, chatbots legales, IA generativa para documentos y ética de la IA jurídica.",
    "facultad": "JUR",
    "nivel": "L3-L4",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "IA para Revisión de Contratos", "lecciones": [
        { "titulo": "Revisión de contratos con IA", "archivo": "L001.html" },
        { "titulo": "Extracción de cláusulas", "archivo": "L002.html" },
        { "titulo": "Detección de riesgos contractuales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Investigación Legal Automatizada", "lecciones": [
        { "titulo": "Búsqueda legal con IA", "archivo": "L005.html" },
        { "titulo": "Análisis de jurisprudencia", "archivo": "L006.html" },
        { "titulo": "Redacción asistida por IA", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Chatbots y IA Generativa", "lecciones": [
        { "titulo": "Chatbots legales", "archivo": "L009.html" },
        { "titulo": "IA generativa para documentos", "archivo": "L010.html" },
        { "titulo": "Ética de la IA jurídica", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto IA Legal", "lecciones": [
        { "titulo": "Implementación de solución IA", "archivo": "L013.html" },
        { "titulo": "Validación y despliegue", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "jur-010",
    "cursoId": "JUR-010",
    "titulo": "Proyecto de Jurimetría Aplicada",
    "descripcion": "Desarrollo de un proyecto integral de jurimetría: definición del problema legal, recolección de datos, análisis predictivo, implementación de solución tecnológica y presentación de resultados.",
    "facultad": "JUR",
    "nivel": "L4",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Definición del Proyecto", "lecciones": [
        { "titulo": "Planteamiento del problema legal", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Datos y Análisis", "lecciones": [
        { "titulo": "Recolección de datos legales", "archivo": "L005.html" },
        { "titulo": "Análisis predictivo", "archivo": "L006.html" },
        { "titulo": "Resultados y hallazgos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Implementación Tecnológica", "lecciones": [
        { "titulo": "Desarrollo de solución Legal Tech", "archivo": "L009.html" },
        { "titulo": "Integración de herramientas", "archivo": "L010.html" },
        { "titulo": "Pruebas y validación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación Final", "lecciones": [
        { "titulo": "Informe técnico legal", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto", "archivo": "L014.html" }
      ]}
    ]
  }
];