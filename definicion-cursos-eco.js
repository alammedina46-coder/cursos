// ============================================================================
// Open Knowledge - Definición de cursos ECO (10 cursos)
// Facultad: Economía del Comportamiento | Color: #0891b2
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ ECONOMÍA DEL COMPORTAMIENTO — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "eco-001",
    "cursoId": "ECO-001",
    "titulo": "Principios de Economía del Comportamiento",
    "descripcion": "Introducción a la economía conductual: heurísticos, sesgos cognitivos, toma de decisiones y diferencias con la economía tradicional.",
    "facultad": "ECO",
    "nivel": "L0-L1",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Introducción a la Economía Conductual", "lecciones": [
        { "titulo": "¿Qué es la economía del comportamiento?", "archivo": "L001.html" },
        { "titulo": "Diferencias con la economía tradicional", "archivo": "L002.html" },
        { "titulo": "Historia de la economía conductual", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Heurísticos y Sesgos", "lecciones": [
        { "titulo": "Heurísticos de disponibilidad y representatividad", "archivo": "L005.html" },
        { "titulo": "Anclaje y ajuste", "archivo": "L006.html" },
        { "titulo": "Sesgo de confirmación y exceso de confianza", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Toma de Decisiones bajo Incertidumbre", "lecciones": [
        { "titulo": "Teoría de la perspectiva (Prospect Theory)", "archivo": "L009.html" },
        { "titulo": "Aversión a las pérdidas", "archivo": "L010.html" },
        { "titulo": "Efecto de enmarcado (framing)", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Cotidianas", "lecciones": [
        { "titulo": "Decisiones de consumo y ahorro", "archivo": "L013.html" },
        { "titulo": "Comportamiento en mercados cotidianos", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "eco-002",
    "cursoId": "ECO-002",
    "titulo": "Finanzas Conductuales",
    "descripcion": "Aplicación de la psicología a los mercados financieros: burbujas, crashes, comportamiento del inversor y anomalías de mercado.",
    "facultad": "ECO",
    "nivel": "L1",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Fundamentos de Finanzas Conductuales", "lecciones": [
        { "titulo": "¿Qué son las finanzas conductuales?", "archivo": "L001.html" },
        { "titulo": "Hipótesis de mercado eficiente vs. conductual", "archivo": "L002.html" },
        { "titulo": "Historia de burbujas y crashes", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Comportamiento del Inversor", "lecciones": [
        { "titulo": "Sesgos en la toma de decisiones de inversión", "archivo": "L005.html" },
        { "titulo": "Efecto de disposición y aversión a la pérdida", "archivo": "L006.html" },
        { "titulo": "Sobreconfianza y trading excesivo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Anomalías de Mercado", "lecciones": [
        { "titulo": "Efecto enero, lunes y tamaño", "archivo": "L009.html" },
        { "titulo": "Momentum y reversión a la media", "archivo": "L010.html" },
        { "titulo": "Burbujas especulativas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Inversión Racional", "lecciones": [
        { "titulo": "Estrategias para evitar sesgos", "archivo": "L013.html" },
        { "titulo": "Portafolios y diversificación conductual", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eco-003",
    "cursoId": "ECO-003",
    "titulo": "Psicología de las Decisiones",
    "descripcion": "Procesos psicológicos detrás de la toma de decisiones: juicio, riesgo, preferencias, tiempo y contexto en la elección humana.",
    "facultad": "ECO",
    "nivel": "L1-L2",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Procesos de Juicio y Decisión", "lecciones": [
        { "titulo": "Modelos de toma de decisiones", "archivo": "L001.html" },
        { "titulo": "Sistemas 1 y 2 de pensamiento", "archivo": "L002.html" },
        { "titulo": "Juicio bajo incertidumbre", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Preferencias y Utilidad", "lecciones": [
        { "titulo": "Teoría de la utilidad esperada", "archivo": "L005.html" },
        { "titulo": "Preferencias inconsistentes", "archivo": "L006.html" },
        { "titulo": "Preferencias temporales y descuento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Contexto y Elección", "lecciones": [
        { "titulo": "Efecto de anclaje y enmarcado", "archivo": "L009.html" },
        { "titulo": "Efecto de posesión y aversión a la pérdida", "archivo": "L010.html" },
        { "titulo": "Nudges y arquitectura de elección", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Decisiones Complejas", "lecciones": [
        { "titulo": "Decisiones en grupo y sociales", "archivo": "L013.html" },
        { "titulo": "Toma de decisiones bajo presión", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eco-004",
    "cursoId": "ECO-004",
    "titulo": "Economía Experimental",
    "descripcion": "Diseño y realización de experimentos económicos: juegos de laboratorio, comportamiento en mercados, altruismo y cooperación.",
    "facultad": "ECO",
    "nivel": "L2",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Fundamentos de la Economía Experimental", "lecciones": [
        { "titulo": "¿Qué es la economía experimental?", "archivo": "L001.html" },
        { "titulo": "Diseño de experimentos económicos", "archivo": "L002.html" },
        { "titulo": "Validez interna y externa", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Juegos de Laboratorio", "lecciones": [
        { "titulo": "Juego del ultimátum y del dictador", "archivo": "L005.html" },
        { "titulo": "Dilema del prisionero y cooperación", "archivo": "L006.html" },
        { "titulo": "Juegos de confianza y negociación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Experimentos de Mercado", "lecciones": [
        { "titulo": "Mercados experimentales y subastas", "archivo": "L009.html" },
        { "titulo": "Comportamiento en mercados de doble subasta", "archivo": "L010.html" },
        { "titulo": "Burbujas experimentales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Experimental", "lecciones": [
        { "titulo": "Diseño de un experimento propio", "archivo": "L013.html" },
        { "titulo": "Ejecución y análisis de resultados", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eco-005",
    "cursoId": "ECO-005",
    "titulo": "Nudges y Arquitectura de Elección",
    "descripcion": "Diseño de intervenciones suaves para influir en el comportamiento: teoría del nudge, aplicaciones en política pública y salud.",
    "facultad": "ECO",
    "nivel": "L2-L3",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Teoría del Nudge", "lecciones": [
        { "titulo": "¿Qué es un nudge?", "archivo": "L001.html" },
        { "titulo": "Libertad paternalista", "archivo": "L002.html" },
        { "titulo": "Arquitectura de elección", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Tipos de Nudges", "lecciones": [
        { "titulo": "Valores por defecto y opciones predeterminadas", "archivo": "L005.html" },
        { "titulo": "Retroalimentación y recordatorios", "archivo": "L006.html" },
        { "titulo": "Efecto de anclaje en el diseño de opciones", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Aplicaciones en Política Pública", "lecciones": [
        { "titulo": "Nudges en salud y nutrición", "archivo": "L009.html" },
        { "titulo": "Nudges en ahorro y jubilación", "archivo": "L010.html" },
        { "titulo": "Nudges en medio ambiente", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ética y Limitaciones", "lecciones": [
        { "titulo": "Ética de los nudges", "archivo": "L013.html" },
        { "titulo": "Críticas y limitaciones de la arquitectura de elección", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eco-006",
    "cursoId": "ECO-006",
    "titulo": "Economía de la Felicidad y Bienestar",
    "descripcion": "Estudio de la relación entre ingresos, felicidad, satisfacción con la vida y bienestar subjetivo desde la economía conductual.",
    "facultad": "ECO",
    "nivel": "L3",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Economía del Bienestar", "lecciones": [
        { "titulo": "¿Qué es la economía de la felicidad?", "archivo": "L001.html" },
        { "titulo": "Medición del bienestar subjetivo", "archivo": "L002.html" },
        { "titulo": "Ingresos y felicidad: paradoja de Easterlin", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Determinantes del Bienestar", "lecciones": [
        { "titulo": "Relaciones sociales y bienestar", "archivo": "L005.html" },
        { "titulo": "Trabajo, ocio y satisfacción", "archivo": "L006.html" },
        { "titulo": "Salud y bienestar", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Políticas de Bienestar", "lecciones": [
        { "titulo": "PIB vs. indicadores de bienestar", "archivo": "L009.html" },
        { "titulo": "Políticas públicas para el bienestar", "archivo": "L010.html" },
        { "titulo": "Países más felices del mundo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Prácticas", "lecciones": [
        { "titulo": "Bienestar en el lugar de trabajo", "archivo": "L013.html" },
        { "titulo": "Proyecto: Medición de bienestar en una comunidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eco-007",
    "cursoId": "ECO-007",
    "titulo": "Economía Cognitiva",
    "descripcion": "Estudio de los procesos cognitivos en la toma de decisiones económicas: atención, memoria, carga cognitiva y racionalidad limitada.",
    "facultad": "ECO",
    "nivel": "L3",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Fundamentos de la Economía Cognitiva", "lecciones": [
        { "titulo": "¿Qué es la economía cognitiva?", "archivo": "L001.html" },
        { "titulo": "Racionalidad limitada y satisficing", "archivo": "L002.html" },
        { "titulo": "Carga cognitiva y decisiones", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Atención y Percepción", "lecciones": [
        { "titulo": "Atención selectiva en decisiones económicas", "archivo": "L005.html" },
        { "titulo": "Efectos de la escasez de atención", "archivo": "L006.html" },
        { "titulo": "Memoria y elecciones económicas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Procesamiento de Información", "lecciones": [
        { "titulo": "Simplificación de información compleja", "archivo": "L009.html" },
        { "titulo": "Elección entre demasiadas opciones", "archivo": "L010.html" },
        { "titulo": "Reglas prácticas (heurísticos) de decisión", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones en Mercados", "lecciones": [
        { "titulo": "Diseño de productos para decisiones cognitivas", "archivo": "L013.html" },
        { "titulo": "Proyecto: Arquitectura cognitiva de un mercado", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eco-008",
    "cursoId": "ECO-008",
    "titulo": "Proyecto de Economía Conductual Integrador",
    "descripcion": "Desarrollo de un proyecto completo de economía conductual: hipótesis, diseño experimental, recolección de datos y análisis de resultados.",
    "facultad": "ECO",
    "nivel": "L3-L4",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Diseño del Proyecto", "lecciones": [
        { "titulo": "Selección del tema de investigación", "archivo": "L001.html" },
        { "titulo": "Formulación de hipótesis conductuales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Metodología Experimental", "lecciones": [
        { "titulo": "Diseño experimental o de campo", "archivo": "L004.html" },
        { "titulo": "Recolección de datos", "archivo": "L005.html" },
        { "titulo": "Análisis de resultados", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Informe y Presentación", "lecciones": [
        { "titulo": "Redacción del informe final", "archivo": "L008.html" },
        { "titulo": "Visualización de datos conductuales", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa del Proyecto", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa del proyecto de economía conductual", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "eco-009",
    "cursoId": "ECO-009",
    "titulo": "Proyecto de Economía Conductual Integrador",
    "descripcion": "Desarrollo de un proyecto completo de economía conductual: hipótesis, diseño experimental, recolección de datos y análisis de resultados.",
    "facultad": "ECO",
    "nivel": "L3-L4",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Diseño del Proyecto", "lecciones": [
        { "titulo": "Selección del tema de investigación", "archivo": "L001.html" },
        { "titulo": "Formulación de hipótesis conductuales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Metodología Experimental", "lecciones": [
        { "titulo": "Diseño experimental o de campo", "archivo": "L004.html" },
        { "titulo": "Recolección de datos", "archivo": "L005.html" },
        { "titulo": "Análisis de resultados", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Informe y Presentación", "lecciones": [
        { "titulo": "Redacción del informe final", "archivo": "L008.html" },
        { "titulo": "Visualización de datos conductuales", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa del Proyecto", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa del proyecto de economía conductual", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "eco-010",
    "cursoId": "ECO-010",
    "titulo": "Tesis de Economía del Comportamiento",
    "descripcion": "Trabajo de investigación de nivel superior en economía conductual: diseño, recolección de datos, análisis y defensa ante jurado.",
    "facultad": "ECO",
    "nivel": "L4",
    "color": "#0891b2",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema de investigación en economía conductual", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica conductual", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación conductual", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de datos conductuales", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de economía del comportamiento", "archivo": "L013.html" }
      ]}
    ]
  }
];