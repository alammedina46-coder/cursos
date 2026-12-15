// ============================================================================
// Open Knowledge - Definición de cursos LAW (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ DERECHO — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "law-001",
    "cursoId": "LAW-001",
    "titulo": "Introducción al Derecho",
    "descripcion": "Conceptos fundamentales del derecho, fuentes del derecho, ramas del derecho, interpretación jurídica, derecho público y privado, sistema jurídico.",
    "facultad": "LAW",
    "nivel": "L0-L1",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "¿Qué es el Derecho?", "lecciones": [
        { "titulo": "Definición y función del derecho", "archivo": "L001.html" },
        { "titulo": "Derecho, moral y justicia", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Fuentes del Derecho", "lecciones": [
        { "titulo": "La ley como fuente", "archivo": "L004.html" },
        { "titulo": "La costumbre y la jurisprudencia", "archivo": "L005.html" },
        { "titulo": "La doctrina y los principios generales", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Ramas del Derecho", "lecciones": [
        { "titulo": "Derecho público y privado", "archivo": "L008.html" },
        { "titulo": "Ramas principales del derecho", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Interpretación y Aplicación", "lecciones": [
        { "titulo": "Reglas de interpretación jurídica", "archivo": "L011.html" },
        { "titulo": "Lagunas del derecho y analogía", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Sistema Jurídico", "lecciones": [
        { "titulo": "El sistema jurídico y sus operadores", "archivo": "L014.html" },
        { "titulo": "Proyecto: Análisis de una norma jurídica", "archivo": "L015.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "law-002",
    "cursoId": "LAW-002",
    "titulo": "Derecho Constitucional",
    "descripcion": "La Constitución como norma suprema, derechos fundamentales, estructura del estado, separación de poderes, control de constitucionalidad, tutela de derechos.",
    "facultad": "LAW",
    "nivel": "L1",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "La Constitución y su supremacía", "lecciones": [
        { "titulo": "Constitución como norma suprema", "archivo": "L001.html" },
        { "titulo": "Rigidez y flexibilidad constitucional", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Derechos Fundamentales", "lecciones": [
        { "titulo": "Derechos civiles y políticos", "archivo": "L004.html" },
        { "titulo": "Derechos económicos, sociales y culturales", "archivo": "L005.html" },
        { "titulo": "Tutela de derechos fundamentales", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Estructura del Estado", "lecciones": [
        { "titulo": "Separación de poderes", "archivo": "L008.html" },
        { "titulo": "Formas de gobierno", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Control de Constitucionalidad", "lecciones": [
        { "titulo": "Control difuso y concentrado", "archivo": "L011.html" },
        { "titulo": "Tribunales constitucionales", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Proyecto Constitucional", "lecciones": [
        { "titulo": "Casos emblemáticos de derechos fundamentales", "archivo": "L014.html" },
        { "titulo": "Proyecto: Acción constitucional", "archivo": "L015.html" }
      ]}
    ]
  },
  {
    "id": "law-003",
    "cursoId": "LAW-003",
    "titulo": "Derecho Civil: Obligaciones y Contratos",
    "descripcion": "Persona y familia en el derecho civil, bienes y propiedad, obligaciones, contratos, elementos esenciales, responsabilidad civil, redacción contractual.",
    "facultad": "LAW",
    "nivel": "L1",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Persona y Familia", "lecciones": [
        { "titulo": "Capacidad jurídica y personería", "archivo": "L001.html" },
        { "titulo": "Familia y matrimonio", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Bienes y Propiedad", "lecciones": [
        { "titulo": "Clasificación de bienes", "archivo": "L004.html" },
        { "titulo": "Derecho de propiedad", "archivo": "L005.html" },
        { "titulo": "Posesión y usucapiión", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Obligaciones", "lecciones": [
        { "titulo": "Naturaleza de las obligaciones", "archivo": "L008.html" },
        { "titulo": "Fuentes de las obligaciones", "archivo": "L009.html" },
        { "titulo": "Extinción de obligaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Contratos", "lecciones": [
        { "titulo": "Elementos esenciales del contrato", "archivo": "L012.html" },
        { "titulo": "Vicios del consentimiento", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Proyecto Contractual", "lecciones": [
        { "titulo": "Redacción de contrato de servicios", "archivo": "L015.html" },
        { "titulo": "Proyecto final: contrato integral", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "law-004",
    "cursoId": "LAW-004",
    "titulo": "Derecho Penal",
    "descripcion": "Teoría del delito, elementos del delito, tipos de penas, medidas de seguridad, etapas del proceso penal, derechos del imputado y de la víctima.",
    "facultad": "LAW",
    "nivel": "L2",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Teoría del Delito", "lecciones": [
        { "titulo": "Elementos del delito", "archivo": "L001.html" },
        { "titulo": "Tipicidad, antijuricidad y culpabilidad", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Penas y Medidas de Seguridad", "lecciones": [
        { "titulo": "Tipos de penas", "archivo": "L004.html" },
        { "titulo": "Suspensión condicional de la pena", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Proceso Penal", "lecciones": [
        { "titulo": "Etapas del proceso penal", "archivo": "L007.html" },
        { "titulo": "Derechos del imputado y de la víctima", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Delitos Comunes", "lecciones": [
        { "titulo": "Delitos contra la vida y la persona", "archivo": "L010.html" },
        { "titulo": "Delitos contra el patrimonio", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Penal", "lecciones": [
        { "titulo": "Caso penal simulado", "archivo": "L013.html" },
        { "titulo": "Proyecto: Acusación o defensa", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "law-005",
    "cursoId": "LAW-005",
    "titulo": "Derecho Laboral",
    "descripcion": "Contrato de trabajo, derechos y obligaciones de empleador y trabajador, jornada laboral, salario, prestaciones, seguridad social, sindicatos, reglamento interno.",
    "facultad": "LAW",
    "nivel": "L2",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Contrato de Trabajo", "lecciones": [
        { "titulo": "Elementos del contrato de trabajo", "archivo": "L001.html" },
        { "titulo": "Tipos de contratos laborales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Jornada y Salario", "lecciones": [
        { "titulo": "Jornada laboral y descansos", "archivo": "L004.html" },
        { "titulo": "Salario y prestaciones", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Seguridad Social y Sindicatos", "lecciones": [
        { "titulo": "Sistema de seguridad social", "archivo": "L007.html" },
        { "titulo": "Libertad sindical y negociación colectiva", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Terminación y Reglamento", "lecciones": [
        { "titulo": "Terminación del contrato de trabajo", "archivo": "L010.html" },
        { "titulo": "Reglamento interno de trabajo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Laboral", "lecciones": [
        { "titulo": "Redacción de reglamento interno", "archivo": "L013.html" },
        { "titulo": "Proyecto final: reglamento integral", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "law-006",
    "cursoId": "LAW-006",
    "titulo": "Derecho Comercial",
    "descripcion": "Comerciante y empresa, tipos de sociedades mercantiles, contratos comerciales, títulos valores, propiedad industrial, competencia desleal.",
    "facultad": "LAW",
    "nivel": "L2",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Comerciante y Empresa", "lecciones": [
        { "titulo": "El comerciante y sus obligaciones", "archivo": "L001.html" },
        { "titulo": "El libro de comercio", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Sociedades Mercantiles", "lecciones": [
        { "titulo": "Tipos de sociedades", "archivo": "L004.html" },
        { "titulo": "Constitución de sociedades", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Contratos Comerciales", "lecciones": [
        { "titulo": "Contrato de compraventa", "archivo": "L007.html" },
        { "titulo": "Contrato de agencia y distribución", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Propiedad Industrial y Competencia", "lecciones": [
        { "titulo": "Marcas y patentes", "archivo": "L010.html" },
        { "titulo": "Competencia desleal", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Comercial", "lecciones": [
        { "titulo": "Escritura de constitución de sociedad", "archivo": "L013.html" },
        { "titulo": "Proyecto final: constitución integral", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "law-007",
    "cursoId": "LAW-007",
    "titulo": "Derecho Internacional Público",
    "descripcion": "Fuentes del derecho internacional público, elementos del estado, reconocimiento, jurisdicción e inmunidades, solución pacífica de controversias, tribunales internacionales.",
    "facultad": "LAW",
    "nivel": "L3",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Fuentes del Derecho Internacional", "lecciones": [
        { "titulo": "Tratados y costumbre internacional", "archivo": "L001.html" },
        { "titulo": "Principios generales y doctrina", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "El Estado y el Reconocimiento", "lecciones": [
        { "titulo": "Elementos del estado", "archivo": "L004.html" },
        { "titulo": "Reconocimiento de estados y gobiernos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Jurisdicción e Inmunidades", "lecciones": [
        { "titulo": "Jurisdicción estatal", "archivo": "L007.html" },
        { "titulo": "Inmunidades estatales y diplomáticas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Solución de Controversias", "lecciones": [
        { "titulo": "Mecanismos pacíficos", "archivo": "L010.html" },
        { "titulo": "Tribunales internacionales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Internacional", "lecciones": [
        { "titulo": "Caso de derecho internacional", "archivo": "L013.html" },
        { "titulo": "Proyecto: Memoria jurídica internacional", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "law-008",
    "cursoId": "LAW-008",
    "titulo": "Derecho de las Tecnologías",
    "descripcion": "Protección de datos personales, privacidad digital, comercio electrónico, firmas electrónicas, ciberdelitos, inteligencia artificial y derecho.",
    "facultad": "LAW",
    "nivel": "L3",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Protección de Datos", "lecciones": [
        { "titulo": "Datos personales y privacidad", "archivo": "L001.html" },
        { "titulo": "Avisos de privacidad y consentimiento", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Comercio Electrónico", "lecciones": [
        { "titulo": "Contratos electrónicos", "archivo": "L004.html" },
        { "titulo": "Firmas electrónicas y certificados", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Ciberdelitos", "lecciones": [
        { "titulo": "Tipos de ciberdelitos", "archivo": "L007.html" },
        { "titulo": "Investigación y perseución de ciberdelitos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "IA y Derecho", "lecciones": [
        { "titulo": "Inteligencia artificial y regulación", "archivo": "L010.html" },
        { "titulo": "Responsabilidad por algoritmos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Tecnológico", "lecciones": [
        { "titulo": "Aviso de privacidad para plataforma digital", "archivo": "L013.html" },
        { "titulo": "Proyecto: Documentos de cumplimiento digital", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "law-009",
    "cursoId": "LAW-009",
    "titulo": "Litigación y Argumentación Jurídica",
    "descripcion": "Teoría de la argumentación jurídica, teoría de la prueba, técnicas de litigación oral, interrogatorio y contrainterrogatorio, alegatos, ética profesional.",
    "facultad": "LAW",
    "nivel": "L3",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Argumentación Jurídica", "lecciones": [
        { "titulo": "Teoría de la argumentación", "archivo": "L001.html" },
        { "titulo": "Silogismo jurídico y reglas de derivación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Teoría de la Prueba", "lecciones": [
        { "titulo": "Carga de la prueba y estándar probatorio", "archivo": "L004.html" },
        { "titulo": "Medios de prueba", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Litigación Oral", "lecciones": [
        { "titulo": "Alegatos de apertura y cierre", "archivo": "L007.html" },
        { "titulo": "Interrogatorio y contrainterrogatorio", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Ética Profesional", "lecciones": [
        { "titulo": "Deontología del abogado", "archivo": "L010.html" },
        { "titulo": "Confidencialidad y conflicto de intereses", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Litigación", "lecciones": [
        { "titulo": "Juicio simulado", "archivo": "L013.html" },
        { "titulo": "Proyecto: Alegatos en juicio simulado", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "law-010",
    "cursoId": "LAW-010",
    "titulo": "Investigación Jurídica",
    "descripcion": "Metodología de la investigación jurídica, recolección y análisis de fuentes, redacción académica jurídica, presentación y defensa de proyectos de investigación.",
    "facultad": "LAW",
    "nivel": "L4",
    "color": "#4f46e5",
    "modulos": [
      { "titulo": "Metodología de Investigación", "lecciones": [
        { "titulo": "Diseño de investigación jurídica", "archivo": "L001.html" },
        { "titulo": "Pregunta de investigación y objetivos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Fuentes Jurídicas", "lecciones": [
        { "titulo": "Legislación, jurisprudencia y doctrina", "archivo": "L004.html" },
        { "titulo": "Búsqueda y uso de fuentes", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Redacción Académica", "lecciones": [
        { "titulo": "Estructura de un artículo jurídico", "archivo": "L007.html" },
        { "titulo": "Citas y referencias bibliográficas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Defensa de Investigación", "lecciones": [
        { "titulo": "Presentación oral de investigación", "archivo": "L010.html" },
        { "titulo": "Defensa ante tribunal académico", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Investigación", "lecciones": [
        { "titulo": "Artículo de investigación jurídica", "archivo": "L013.html" },
        { "titulo": "Proyecto final: artículo y defensa", "archivo": "L014.html" }
      ]}
    ]
  }
];