// ============================================================================
// Open Knowledge - Definición de cursos ELD (10 cursos)
// Facultad: Derecho Ambiental y Sostenibilidad | Color: #16a34a
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ DERECHO AMBIENTAL Y SOSTENIBILIDAD — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "eld-001",
    "cursoId": "ELD-001",
    "titulo": "Fundamentos de Derecho Ambiental",
    "descripcion": "Introducción al marco legal ambiental: principios, fuentes, instituciones y protección jurídica del medio ambiente.",
    "facultad": "ELD",
    "nivel": "L0-L1",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Introducción al Derecho Ambiental", "lecciones": [
        { "titulo": "¿Qué es el derecho ambiental?", "archivo": "L001.html" },
        { "titulo": "Historia y evolución del derecho ambiental", "archivo": "L002.html" },
        { "titulo": "Principios del derecho ambiental", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Fuentes del Derecho Ambiental", "lecciones": [
        { "titulo": "Constitución y normas internacionales", "archivo": "L005.html" },
        { "titulo": "Leyes y reglamentos nacionales", "archivo": "L006.html" },
        { "titulo": "Normas locales y municipales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Instituciones Ambientales", "lecciones": [
        { "titulo": "Organismos reguladores ambientales", "archivo": "L009.html" },
        { "titulo": "Competencias y funciones", "archivo": "L010.html" },
        { "titulo": "Participación ciudadana", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Protección Jurídica del Medio Ambiente", "lecciones": [
        { "titulo": "Derecho a un ambiente sano", "archivo": "L013.html" },
        { "titulo": "Responsabilidad ambiental", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "eld-002",
    "cursoId": "ELD-002",
    "titulo": "Cambio Climático y Políticas Públicas",
    "descripcion": "Marco legal del cambio climático, acuerdos internacionales, políticas de mitigación y adaptación, y gobernanza climática.",
    "facultad": "ELD",
    "nivel": "L1",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Marco Legal del Clima", "lecciones": [
        { "titulo": "Convención Marco de las Naciones Unidas", "archivo": "L001.html" },
        { "titulo": "Acuerdo de París", "archivo": "L002.html" },
        { "titulo": "Protocolos y enmiendas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Políticas de Mitigación", "lecciones": [
        { "titulo": "Reducción de emisiones de gases de efecto invernadero", "archivo": "L005.html" },
        { "titulo": "Energías renovables y regulación", "archivo": "L006.html" },
        { "titulo": "Eficiencia energética", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Políticas de Adaptación", "lecciones": [
        { "titulo": "Vulnerabilidad y resiliencia climática", "archivo": "L009.html" },
        { "titulo": "Planes nacionales de adaptación", "archivo": "L010.html" },
        { "titulo": "Financiamiento climático", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Gobernanza Climática", "lecciones": [
        { "titulo": "Gobernanza multinivel del clima", "archivo": "L013.html" },
        { "titulo": "Monitoreo, reporte y verificación", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-003",
    "cursoId": "ELD-003",
    "titulo": "Derecho de los Recursos Naturales",
    "descripcion": "Regulación jurídica del agua, suelos, bosques, biodiversidad y recursos naturales renovables y no renovables.",
    "facultad": "ELD",
    "nivel": "L1-L2",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Agua y Saneamiento", "lecciones": [
        { "titulo": "Derecho al agua y saneamiento", "archivo": "L001.html" },
        { "titulo": "Gestión de cuencas hidrográficas", "archivo": "L002.html" },
        { "titulo": "Contaminación del agua", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Bosques y Biodiversidad", "lecciones": [
        { "titulo": "Protección de bosques y selvas", "archivo": "L005.html" },
        { "titulo": "Conservación de la biodiversidad", "archivo": "L006.html" },
        { "titulo": "Especies en peligro de extinción", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Suelos y Minerales", "lecciones": [
        { "titulo": "Uso sostenible del suelo", "archivo": "L009.html" },
        { "titulo": "Minería y regulación ambiental", "archivo": "L010.html" },
        { "titulo": "Restauración de ecosistemas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Gestión Integrada", "lecciones": [
        { "titulo": "Gestión integrada de recursos naturales", "archivo": "L013.html" },
        { "titulo": "Conflictos por el uso de recursos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-004",
    "cursoId": "ELD-004",
    "titulo": "Regulación de Residuos y Economía Circular",
    "descripcion": "Marco legal de gestión de residuos, economía circular, responsabilidad extendida del productor y ciclo de vida de productos.",
    "facultad": "ELD",
    "nivel": "L2",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Gestión de Residuos Sólidos", "lecciones": [
        { "titulo": "Clasificación de residuos", "archivo": "L001.html" },
        { "titulo": "Generación y manejo de residuos", "archivo": "L002.html" },
        { "titulo": "Disposición final y rellenos sanitarios", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Economía Circular", "lecciones": [
        { "titulo": "Principios de economía circular", "archivo": "L005.html" },
        { "titulo": "Diseño de productos sostenibles", "archivo": "L006.html" },
        { "titulo": "Reutilización y reciclaje", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Responsabilidad y Regulación", "lecciones": [
        { "titulo": "Responsabilidad extendida del productor", "archivo": "L009.html" },
        { "titulo": "Reglamentos de envases y embalajes", "archivo": "L010.html" },
        { "titulo": "Residuos peligrosos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ciclo de Vida y Sostenibilidad", "lecciones": [
        { "titulo": "Análisis de ciclo de vida de productos", "archivo": "L013.html" },
        { "titulo": "Certificaciones ambientales", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-005",
    "cursoId": "ELD-005",
    "titulo": "Evaluación de Impacto Ambiental",
    "descripcion": "Procedimientos legales de evaluación de impacto, estudios ambientales, participación ciudadana y autorizaciones ambientales.",
    "facultad": "ELD",
    "nivel": "L2-L3",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Marco Legal de la EIA", "lecciones": [
        { "titulo": "¿Qué es la evaluación de impacto ambiental?", "archivo": "L001.html" },
        { "titulo": "Marco legal y procedimental", "archivo": "L002.html" },
        { "titulo": "Sujetos obligados y proyectos sujetos a EIA", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estudios Ambientales", "lecciones": [
        { "titulo": "Línea base ambiental", "archivo": "L005.html" },
        { "titulo": "Identificación de impactos", "archivo": "L006.html" },
        { "titulo": "Medidas de mitigación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Participación y Autorizaciones", "lecciones": [
        { "titulo": "Consulta y participación ciudadana", "archivo": "L009.html" },
        { "titulo": "Licencias y autorizaciones ambientales", "archivo": "L010.html" },
        { "titulo": "Seguimiento y monitoreo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Apelación y Cumplimiento", "lecciones": [
        { "titulo": "Recursos y apelaciones ambientales", "archivo": "L013.html" },
        { "titulo": "Cumplimiento y sanciones", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-006",
    "cursoId": "ELD-006",
    "titulo": "Derecho de la Energía Sostenible",
    "descripcion": "Regulación jurídica de energías renovables, eficiencia energética, transición energética y acceso a la energía.",
    "facultad": "ELD",
    "nivel": "L3",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Marco Regulatorio Energético", "lecciones": [
        { "titulo": "Derecho energético y sostenibilidad", "archivo": "L001.html" },
        { "titulo": "Mercado eléctrico y regulación", "archivo": "L002.html" },
        { "titulo": "Acceso universal a la energía", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Energías Renovables", "lecciones": [
        { "titulo": "Regulación de solar, eólica e hidroeléctrica", "archivo": "L005.html" },
        { "titulo": "Biomasa, geotermia y mareomotriz", "archivo": "L006.html" },
        { "titulo": "Incentivos y subsidios", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Transición Energética", "lecciones": [
        { "titulo": "Descarbonización del sector energético", "archivo": "L009.html" },
        { "titulo": "Almacenamiento y redes inteligentes", "archivo": "L010.html" },
        { "titulo": "Movilidad eléctrica y regulación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sostenibilidad Energética", "lecciones": [
        { "titulo": "Eficiencia energética en edificios", "archivo": "L013.html" },
        { "titulo": "Estándares y certificaciones energéticas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-007",
    "cursoId": "ELD-007",
    "titulo": "Derecho de la Biodiversidad",
    "descripcion": "Protección jurídica de la biodiversidad, especies en peligro, áreas protegidas, acceso a recursos genéticos y reparto de beneficios.",
    "facultad": "ELD",
    "nivel": "L3",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Marco Legal de la Biodiversidad", "lecciones": [
        { "titulo": "Convención sobre la Diversidad Biológica", "archivo": "L001.html" },
        { "titulo": "Nagoya y Protocolo de Cartagena", "archivo": "L002.html" },
        { "titulo": "Leyes nacionales de biodiversidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Especies y Áreas Protegidas", "lecciones": [
        { "titulo": "Especies amenazadas y en peligro", "archivo": "L005.html" },
        { "titulo": "Sistema de áreas protegidas", "archivo": "L006.html" },
        { "titulo": "Parques nacionales y reservas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Recursos Genéticos", "lecciones": [
        { "titulo": "Acceso a recursos genéticos", "archivo": "L009.html" },
        { "titulo": "Reparto justo y equitativo de beneficios", "archivo": "L010.html" },
        { "titulo": "Conocimientos tradicionales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Conservación y Uso Sostenible", "lecciones": [
        { "titulo": "Uso sostenible de componentes de la biodiversidad", "archivo": "L013.html" },
        { "titulo": "Prevención de especies invasoras", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-008",
    "cursoId": "ELD-008",
    "titulo": "Responsabilidad Ambiental y Sanciones",
    "descripcion": "Responsabilidad civil y penal por daños ambientales, reparación, sanciones administrativas y justicia ambiental.",
    "facultad": "ELD",
    "nivel": "L3-L4",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Responsabilidad Civil Ambiental", "lecciones": [
        { "titulo": "Daño ambiental y reparación", "archivo": "L001.html" },
        { "titulo": "Responsabilidad objetiva y subjetiva", "archivo": "L002.html" },
        { "titulo": "Obligación de restaurar y compensar", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Responsabilidad Penal y Administrativa", "lecciones": [
        { "titulo": "Delitos ambientales", "archivo": "L005.html" },
        { "titulo": "Sanciones administrativas ambientales", "archivo": "L006.html" },
        { "titulo": "Responsabilidad de personas jurídicas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Justicia Ambiental", "lecciones": [
        { "titulo": "Acceso a la justicia ambiental", "archivo": "L009.html" },
        { "titulo": "Litigio estratégico ambiental", "archivo": "L010.html" },
        { "titulo": "Tribunales ambientales especializados", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Reparación y Remediación", "lecciones": [
        { "titulo": "Planes de remediación ambiental", "archivo": "L013.html" },
        { "titulo": "Seguimiento de cumplimiento de sentencias", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "eld-009",
    "cursoId": "ELD-009",
    "titulo": "Proyecto de Derecho Ambiental Integrador",
    "descripcion": "Desarrollo de un proyecto jurídico ambiental completo: análisis de caso, propuesta normativa, documentación y presentación pública.",
    "facultad": "ELD",
    "nivel": "L3-L4",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Análisis del Caso", "lecciones": [
        { "titulo": "Selección del caso ambiental", "archivo": "L001.html" },
        { "titulo": "Análisis normativo y jurisprudencial", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Propuesta Normativa", "lecciones": [
        { "titulo": "Diagnóstico del vacío legal", "archivo": "L004.html" },
        { "titulo": "Redacción de propuesta normativa", "archivo": "L005.html" },
        { "titulo": "Impacto esperado de la propuesta", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Documentación y Presentación", "lecciones": [
        { "titulo": "Memoria jurídica del proyecto", "archivo": "L008.html" },
        { "titulo": "Argumentación legal", "archivo": "L009.html" },
        { "titulo": "Antecedentes y comparado", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa del Proyecto", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa del proyecto ambiental", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "eld-010",
    "cursoId": "ELD-010",
    "titulo": "Tesis de Derecho Ambiental",
    "descripcion": "Trabajo de investigación de nivel superior en derecho ambiental: problema jurídico, marco teórico, metodología y defensa ante jurado.",
    "facultad": "ELD",
    "nivel": "L4",
    "color": "#16a34a",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema jurídico ambiental", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica jurídica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación jurídica", "archivo": "L005.html" },
        { "titulo": "Análisis normativo y jurisprudencial", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de hallazgos", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de derecho ambiental", "archivo": "L013.html" }
      ]}
    ]
  }
];