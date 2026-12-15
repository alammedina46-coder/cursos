// ============================================================================
// Open Knowledge - Definición de cursos GOV (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ GOBIERNO Y POLÍTICA PÚBLICA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "gov-001",
    "cursoId": "GOV-001",
    "titulo": "Introducción al Gobierno y Política Pública",
    "descripcion": "Conceptos fundamentales de gobierno, política pública, Estado, democracia, ciudadanía, instituciones, participación política y procesos de toma de decisiones públicas.",
    "facultad": "GOV",
    "nivel": "L0-L1",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "El Estado y el Gobierno", "lecciones": [
        { "titulo": "¿Qué es el Estado?", "archivo": "L001.html" },
        { "titulo": "Formas de gobierno", "archivo": "L002.html" },
        { "titulo": "Poder político y autoridad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Democracia y Ciudadanía", "lecciones": [
        { "titulo": "Democracia representativa y directa", "archivo": "L005.html" },
        { "titulo": "Derechos y deberes del ciudadano", "archivo": "L006.html" },
        { "titulo": "Participación política", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Instituciones Públicas", "lecciones": [
        { "titulo": "Poder ejecutivo, legislativo y judicial", "archivo": "L009.html" },
        { "titulo": "Gobiernos locales y regionales", "archivo": "L010.html" },
        { "titulo": "Servicio público y burocracia", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Política Pública Básica", "lecciones": [
        { "titulo": "Ciclo de la política pública", "archivo": "L013.html" },
        { "titulo": "Agenda pública y formulación", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "gov-002",
    "cursoId": "GOV-002",
    "titulo": "Constitución y Derechos Humanos",
    "descripcion": "Estudio de la constitución, derechos humanos, garantías constitucionales, estado de derecho, control de convencionalidad y protección de derechos fundamentales.",
    "facultad": "GOV",
    "nivel": "L1",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Fundamentos Constitucionales", "lecciones": [
        { "titulo": "¿Qué es una constitución?", "archivo": "L001.html" },
        { "titulo": "Supremacía constitucional", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Derechos Humanos", "lecciones": [
        { "titulo": "Derechos civiles y políticos", "archivo": "L004.html" },
        { "titulo": "Derechos económicos, sociales y culturales", "archivo": "L005.html" },
        { "titulo": "Derechos colectivos y de los pueblos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Garantías y Protección", "lecciones": [
        { "titulo": "Recursos de protección constitucional", "archivo": "L008.html" },
        { "titulo": "Control de convencionalidad", "archivo": "L009.html" },
        { "titulo": "Sistema interamericano de derechos humanos", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Derechos", "lecciones": [
        { "titulo": "Análisis de caso de derechos humanos", "archivo": "L012.html" },
        { "titulo": "Proyecto: Informe de protección de derechos", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-003",
    "cursoId": "GOV-003",
    "titulo": "Administración Pública",
    "descripcion": "Teoría y práctica de la administración pública: gestión pública, recursos humanos públicos, presupuestos, licitaciones, transparencia, rendición de cuentas y reforma del Estado.",
    "facultad": "GOV",
    "nivel": "L1-L2",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Introducción a la Administración Pública", "lecciones": [
        { "titulo": "Administración pública vs privada", "archivo": "L001.html" },
        { "titulo": "Funciones del Estado", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Gestión de Recursos Públicos", "lecciones": [
        { "titulo": "Presupuesto público", "archivo": "L004.html" },
        { "titulo": "Contratación estatal y licitaciones", "archivo": "L005.html" },
        { "titulo": "Gestión de recursos humanos públicos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Transparencia y Rendición de Cuentas", "lecciones": [
        { "titulo": "Acceso a la información pública", "archivo": "L008.html" },
        { "titulo": "Rendición de cuentas y control", "archivo": "L009.html" },
        { "titulo": "Anticorrupción e integridad", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Gestión Pública", "lecciones": [
        { "titulo": "Diagnóstico de una institución pública", "archivo": "L012.html" },
        { "titulo": "Proyecto: Plan de mejora institucional", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-004",
    "cursoId": "GOV-004",
    "titulo": "Derecho Administrativo",
    "descripcion": "Normas que rigen la actividad administrativa: actos administrativos, procedimiento administrativo, recursos administrativos, responsabilidad del Estado y contratos estatales.",
    "facultad": "GOV",
    "nivel": "L2",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Fundamentos del Derecho Administrativo", "lecciones": [
        { "titulo": "¿Qué es el Derecho Administrativo?", "archivo": "L001.html" },
        { "titulo": "Principios del Derecho Administrativo", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Actos Administrativos", "lecciones": [
        { "titulo": "Elementos y tipos de actos", "archivo": "L004.html" },
        { "titulo": "Eficacia y validez de actos", "archivo": "L005.html" },
        { "titulo": "Nulidad y anulación", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Procedimiento y Recursos", "lecciones": [
        { "titulo": "Procedimiento administrativo", "archivo": "L008.html" },
        { "titulo": "Recursos administrativos", "archivo": "L009.html" },
        { "titulo": "Responsabilidad del Estado", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Administrativo", "lecciones": [
        { "titulo": "Análisis de acto administrativo", "archivo": "L012.html" },
        { "titulo": "Proyecto: Recurso administrativo", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-005",
    "cursoId": "GOV-005",
    "titulo": "Política Pública y Gestión",
    "descripcion": "Diseño, implementación y evaluación de políticas públicas: agenda pública, formulación, adopción, implementación, evaluación, indicadores y gestión por resultados.",
    "facultad": "GOV",
    "nivel": "L2",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Ciclo de Política Pública", "lecciones": [
        { "titulo": "Etapas del ciclo de política pública", "archivo": "L001.html" },
        { "titulo": "Agenda pública y formulación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Implementación y Evaluación", "lecciones": [
        { "titulo": "Implementación de políticas públicas", "archivo": "L004.html" },
        { "titulo": "Evaluación de políticas públicas", "archivo": "L005.html" },
        { "titulo": "Indicadores de gestión pública", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Gestión por Resultados", "lecciones": [
        { "titulo": "Marco lógico y matriz de resultados", "archivo": "L008.html" },
        { "titulo": "Presupuesto por resultados", "archivo": "L009.html" },
        { "titulo": "Monitoreo y seguimiento", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Política Pública", "lecciones": [
        { "titulo": "Diseño de política pública", "archivo": "L012.html" },
        { "titulo": "Proyecto: Propuesta de política pública", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-006",
    "cursoId": "GOV-006",
    "titulo": "Relaciones Internacionales",
    "descripcion": "Estudio de las relaciones entre Estados, derecho internacional, organizaciones internacionales, política exterior, cooperación internacional y conflictos globales.",
    "facultad": "GOV",
    "nivel": "L2-L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Fundamentos de Relaciones Internacionales", "lecciones": [
        { "titulo": "¿Qué son las Relaciones Internacionales?", "archivo": "L001.html" },
        { "titulo": "Sistema internacional y soberanía", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Derecho Internacional y Organizaciones", "lecciones": [
        { "titulo": "Derecho internacional público", "archivo": "L004.html" },
        { "titulo": "Organizaciones internacionales (ONU, OEA)", "archivo": "L005.html" },
        { "titulo": "Tratados y convenciones", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Política Exterior y Cooperación", "lecciones": [
        { "titulo": "Política exterior y diplomacia", "archivo": "L008.html" },
        { "titulo": "Cooperación internacional para el desarrollo", "archivo": "L009.html" },
        { "titulo": "Conflictos y resolución pacífica", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Internacional", "lecciones": [
        { "titulo": "Análisis de conflicto internacional", "archivo": "L012.html" },
        { "titulo": "Proyecto: Informe de política exterior", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-007",
    "cursoId": "GOV-007",
    "titulo": "Gobierno y Gobernanza",
    "descripcion": "Conceptos de gobernanza, buen gobierno, transparencia, participación ciudadana, accountability, gobierno abierto y reformas institucionales para la mejora del sector público.",
    "facultad": "GOV",
    "nivel": "L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Buen Gobierno y Gobernanza", "lecciones": [
        { "titulo": "Conceptos de gobernanza", "archivo": "L001.html" },
        { "titulo": "Buen gobierno y principios éticos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Transparencia y Participación", "lecciones": [
        { "titulo": "Gobierno abierto y datos abiertos", "archivo": "L004.html" },
        { "titulo": "Participación ciudadana y accountability", "archivo": "L005.html" },
        { "titulo": "Sociedad civil y políticas públicas", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Reformas Institucionales", "lecciones": [
        { "titulo": "Reforma del Estado y sector público", "archivo": "L008.html" },
        { "titulo": "Descentralización y autonomía", "archivo": "L009.html" },
        { "titulo": "Innovación en el sector público", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Gobernanza", "lecciones": [
        { "titulo": "Diagnóstico de gobernanza local", "archivo": "L012.html" },
        { "titulo": "Proyecto: Plan de mejora de gobernanza", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-008",
    "cursoId": "GOV-008",
    "titulo": "Políticas Sociales y Desarrollo",
    "descripcion": "Diseño e implementación de políticas sociales: salud, educación, vivienda, empleo, protección social, lucha contra la pobreza y desarrollo humano.",
    "facultad": "GOV",
    "nivel": "L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Fundamentos de Políticas Sociales", "lecciones": [
        { "titulo": "Estado de bienestar y políticas sociales", "archivo": "L001.html" },
        { "titulo": "Derechos sociales y protección social", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Salud, Educación y Vivienda", "lecciones": [
        { "titulo": "Políticas de salud pública", "archivo": "L004.html" },
        { "titulo": "Políticas educativas", "archivo": "L005.html" },
        { "titulo": "Políticas de vivienda y hábitat", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Empleo y Lucha contra la Pobreza", "lecciones": [
        { "titulo": "Políticas de empleo y trabajo", "archivo": "L008.html" },
        { "titulo": "Reducción de la pobreza y desigualdad", "archivo": "L009.html" },
        { "titulo": "Programas de transferencias condicionadas", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Social", "lecciones": [
        { "titulo": "Diseño de política social", "archivo": "L012.html" },
        { "titulo": "Proyecto: Programa de desarrollo local", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-009",
    "cursoId": "GOV-009",
    "titulo": "Proyecto de Gestión Pública",
    "descripcion": "Desarrollo de un proyecto integral de gestión pública: diagnóstico, diseño de intervención, implementación, monitoreo, evaluación y presentación de resultados.",
    "facultad": "GOV",
    "nivel": "L3-L4",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Concepción del Proyecto", "lecciones": [
        { "titulo": "Diagnóstico del problema público", "archivo": "L001.html" },
        { "titulo": "Definición de objetivos e indicadores", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Diseño e Implementación", "lecciones": [
        { "titulo": "Diseño de la intervención pública", "archivo": "L004.html" },
        { "titulo": "Plan de implementación", "archivo": "L005.html" },
        { "titulo": "Gestión de stakeholders", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Monitoreo y Evaluación", "lecciones": [
        { "titulo": "Sistema de monitoreo y seguimiento", "archivo": "L008.html" },
        { "titulo": "Evaluación de impacto", "archivo": "L009.html" },
        { "titulo": "Informes de resultados", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación de Resultados", "lecciones": [
        { "titulo": "Comunicación de resultados públicos", "archivo": "L012.html" },
        { "titulo": "Proyecto: Presentación final de gestión pública", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "gov-010",
    "cursoId": "GOV-010",
    "titulo": "Tesis de Gobierno y Políticas Públicas",
    "descripcion": "Trabajo de investigación de nivel superior sobre gobierno y políticas públicas: marco teórico, metodología, recopilación de datos, análisis, memoria escrita y defensa.",
    "facultad": "GOV",
    "nivel": "L4",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Marco Teórico e Investigación", "lecciones": [
        { "titulo": "Pregunta de investigación en políticas públicas", "archivo": "L001.html" },
        { "titulo": "Revisión de literatura y referentes", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Metodología y Recolección de Datos", "lecciones": [
        { "titulo": "Metodología de investigación en gobierno", "archivo": "L004.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L005.html" },
        { "titulo": "Documentación del proceso", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Memoria Escrita", "lecciones": [
        { "titulo": "Redacción de la memoria de tesis", "archivo": "L008.html" },
        { "titulo": "Análisis crítico de hallazgos", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa y Evaluación", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de tesis de gobierno", "archivo": "L013.html" }
      ]}
    ]
  }
];
