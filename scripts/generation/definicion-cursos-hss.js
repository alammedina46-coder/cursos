// ============================================================================
// Open Knowledge - Definición de cursos HSS faltantes (12 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ PSICOLOGÍA — 6 cursos ============

  {
    "id": "hss-psy-002",
    "cursoId": "HSS-PSY-002",
    "titulo": "Psicología cognitiva",
    "descripcion": "Procesos mentales, atención, memoria, lenguaje, pensamiento, resolución de problemas, toma de decisiones, neurociencia cognitiva básica.",
    "facultad": "HSS",
    "nivel": "L1-L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Procesos mentales", "lecciones": [
        { "titulo": "Introducción a la psicología cognitiva", "archivo": "L001.html" },
        { "titulo": "Procesos mentales básicos", "archivo": "L002.html" },
        { "titulo": "Métodos de estudio cognitivo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Atención", "lecciones": [
        { "titulo": "Tipos de atención", "archivo": "L005.html" },
        { "titulo": "Atención selectiva y sostenida", "archivo": "L006.html" },
        { "titulo": "Atención dividida y alternante", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Memoria", "lecciones": [
        { "titulo": "Sistemas de memoria", "archivo": "L009.html" },
        { "titulo": "Memoria a corto y largo plazo", "archivo": "L010.html" },
        { "titulo": "Olvido y recuperación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Lenguaje", "lecciones": [
        { "titulo": "Adquisición del lenguaje", "archivo": "L013.html" },
        { "titulo": "Comprensión y producción del lenguaje", "archivo": "L014.html" },
        { "titulo": "Lenguaje y pensamiento", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Pensamiento", "lecciones": [
        { "titulo": "Tipos de pensamiento", "archivo": "L017.html" },
        { "titulo": "Pensamiento crítico", "archivo": "L018.html" },
        { "titulo": "Pensamiento creativo", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Resolución de problemas", "lecciones": [
        { "titulo": "Estrategias de resolución", "archivo": "L021.html" },
        { "titulo": "Obstáculos en la resolución", "archivo": "L022.html" },
        { "titulo": "Resolución de problemas complejos", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Toma de decisiones", "lecciones": [
        { "titulo": "Procesos de decisión", "archivo": "L025.html" },
        { "titulo": "Heurísticas y sesgos", "archivo": "L026.html" },
        { "titulo": "Toma de decisiones bajo incertidumbre", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]},
      { "titulo": "Neurociencia cognitiva básica", "lecciones": [
        { "titulo": "Bases neurológicas de la cognición", "archivo": "L029.html" },
        { "titulo": "Técnicas de neuroimagen", "archivo": "L030.html" },
        { "titulo": "Cognición y cerebro", "archivo": "L031.html" },
        { "titulo": "Evaluación módulo 8", "archivo": "L032.html" }
      ]}
    ]
  },
  {
    "id": "hss-psy-003",
    "cursoId": "HSS-PSY-003",
    "titulo": "Psicología del aprendizaje",
    "descripcion": "Teorías del aprendizaje, condicionamiento clásico y operante, aprendizaje social, aprendizaje significativo, motivación en el aprendizaje, aplicación educativa.",
    "facultad": "HSS",
    "nivel": "L1-L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Teorías del aprendizaje", "lecciones": [
        { "titulo": "Teorías conductistas", "archivo": "L001.html" },
        { "titulo": "Teorías cognitivistas", "archivo": "L002.html" },
        { "titulo": "Teorías constructivistas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Condicionamiento clásico y operante", "lecciones": [
        { "titulo": "Condicionamiento clásico", "archivo": "L005.html" },
        { "titulo": "Condicionamiento operante", "archivo": "L006.html" },
        { "titulo": "Refuerzo y castigo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Aprendizaje social", "lecciones": [
        { "titulo": "Aprendizaje por observación", "archivo": "L009.html" },
        { "titulo": "Modelado y imitación", "archivo": "L010.html" },
        { "titulo": "Autoeficacia", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aprendizaje significativo", "lecciones": [
        { "titulo": "Teoría del aprendizaje significativo", "archivo": "L013.html" },
        { "titulo": "Estrategias de aprendizaje significativo", "archivo": "L014.html" },
        { "titulo": "Aplicación en educación", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Motivación en el aprendizaje", "lecciones": [
        { "titulo": "Motivación intrínseca y extrínseca", "archivo": "L017.html" },
        { "titulo": "Teorías de la motivación", "archivo": "L018.html" },
        { "titulo": "Fomentar la motivación", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Aplicación educativa", "lecciones": [
        { "titulo": "Aplicación en el aula", "archivo": "L021.html" },
        { "titulo": "Diseño de estrategias de aprendizaje", "archivo": "L022.html" },
        { "titulo": "Evaluación del aprendizaje", "archivo": "L023.html" },
        { "titulo": "Proyecto: Plan de intervención de aprendizaje", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "hss-psy-004",
    "cursoId": "HSS-PSY-004",
    "titulo": "Neuropsicología",
    "descripcion": "Relación cerebro-conducta, funciones cerebrales, neuropsicología de la memoria, lenguaje y cerebro, funciones ejecutivas, evaluación neuropsicológica básica, trastornos neurológicos y psicológicos.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Relación cerebro-conducta", "lecciones": [
        { "titulo": "Introducción a la neuropsicología", "archivo": "L001.html" },
        { "titulo": "Relación cerebro-conducta", "archivo": "L002.html" },
        { "titulo": "Métodos neuropsicológicos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Funciones cerebrales", "lecciones": [
        { "titulo": "Lóbulos cerebrales y sus funciones", "archivo": "L005.html" },
        { "titulo": "Sistema límbico", "archivo": "L006.html" },
        { "titulo": "Corteza cerebral", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Neuropsicología de la memoria", "lecciones": [
        { "titulo": "Sistemas de memoria y cerebro", "archivo": "L009.html" },
        { "titulo": "Hipocampo y memoria", "archivo": "L010.html" },
        { "titulo": "Trastornos de la memoria", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Lenguaje y cerebro", "lecciones": [
        { "titulo": "Áreas del lenguaje", "archivo": "L013.html" },
        { "titulo": "Afasia", "archivo": "L014.html" },
        { "titulo": "Lenguaje y hemisferios", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Funciones ejecutivas", "lecciones": [
        { "titulo": "Corteza prefrontal", "archivo": "L017.html" },
        { "titulo": "Funciones ejecutivas", "archivo": "L018.html" },
        { "titulo": "Trastornos de funciones ejecutivas", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Evaluación neuropsicológica básica", "lecciones": [
        { "titulo": "Técnicas de evaluación", "archivo": "L021.html" },
        { "titulo": "Pruebas neuropsicológicas", "archivo": "L022.html" },
        { "titulo": "Interpretación de resultados", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Trastornos neurológicos y psicológicos", "lecciones": [
        { "titulo": "Trastornos neurológicos comunes", "archivo": "L025.html" },
        { "titulo": "Trastornos psicológicos y cerebro", "archivo": "L026.html" },
        { "titulo": "Rehabilitación neuropsicológica", "archivo": "L027.html" },
        { "titulo": "Proyecto: Informe de caso neuropsicológico", "archivo": "L028.html" }
      ]}
    ]
  },
  {
    "id": "hss-psy-005",
    "cursoId": "HSS-PSY-005",
    "titulo": "Psicología social",
    "descripcion": "Pensamiento social, influencia social, relaciones sociales, prejuicios y discriminación, grupos, actitudes, persuasión, comportamiento prosocial y agresión.",
    "facultad": "HSS",
    "nivel": "L1-L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Pensamiento social", "lecciones": [
        { "titulo": "Introducción a la psicología social", "archivo": "L001.html" },
        { "titulo": "Pensamiento social", "archivo": "L002.html" },
        { "titulo": "Atribución causal", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Influencia social", "lecciones": [
        { "titulo": "Conformidad y obediencia", "archivo": "L005.html" },
        { "titulo": "Influencia normativa e informativa", "archivo": "L006.html" },
        { "titulo": "Estudios clásicos de influencia", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Relaciones sociales", "lecciones": [
        { "titulo": "Atracción interpersonal", "archivo": "L009.html" },
        { "titulo": "Relaciones cercanas", "archivo": "L010.html" },
        { "titulo": "Prosocialidad", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Prejuicios y discriminación", "lecciones": [
        { "titulo": "Orígenes del prejuicio", "archivo": "L013.html" },
        { "titulo": "Discriminación", "archivo": "L014.html" },
        { "titulo": "Reducción del prejuicio", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Grupos y actitudes", "lecciones": [
        { "titulo": "Dinámica de grupos", "archivo": "L017.html" },
        { "titulo": "Actitudes y cambio de actitud", "archivo": "L018.html" },
        { "titulo": "Comportamiento grupal", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Persuasión", "lecciones": [
        { "titulo": "Procesos de persuasión", "archivo": "L021.html" },
        { "titulo": "Técnicas de persuasión", "archivo": "L022.html" },
        { "titulo": "Resistencia a la persuasión", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Comportamiento prosocial y agresión", "lecciones": [
        { "titulo": "Comportamiento prosocial", "archivo": "L025.html" },
        { "titulo": "Agresión", "archivo": "L026.html" },
        { "titulo": "Proyecto: Análisis de un fenómeno social", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]}
    ]
  },
  {
    "id": "hss-psy-006",
    "cursoId": "HSS-PSY-006",
    "titulo": "Psicología organizacional",
    "descripcion": "Psicología en el lugar de trabajo, selección de personal, entrenamiento, evaluación de desempeño, motivación laboral, liderazgo, clima organizacional, bienestar en el trabajo.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Psicología en el lugar de trabajo", "lecciones": [
        { "titulo": "Introducción a la psicología organizacional", "archivo": "L001.html" },
        { "titulo": "Historia y evolución", "archivo": "L002.html" },
        { "titulo": "Contexto laboral actual", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Selección de personal", "lecciones": [
        { "titulo": "Análisis de puestos", "archivo": "L005.html" },
        { "titulo": "Reclutamiento", "archivo": "L006.html" },
        { "titulo": "Selección y entrevistas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Entrenamiento y desarrollo", "lecciones": [
        { "titulo": "Diseño de entrenamiento", "archivo": "L009.html" },
        { "titulo": "Métodos de entrenamiento", "archivo": "L010.html" },
        { "titulo": "Evaluación de entrenamiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Evaluación de desempeño", "lecciones": [
        { "titulo": "Sistemas de evaluación", "archivo": "L013.html" },
        { "titulo": "Métodos de evaluación", "archivo": "L014.html" },
        { "titulo": "Retroalimentación", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Motivación laboral", "lecciones": [
        { "titulo": "Teorías de la motivación laboral", "archivo": "L017.html" },
        { "titulo": "Motivación intrínseca en el trabajo", "archivo": "L018.html" },
        { "titulo": "Incentivos y recompensas", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Liderazgo", "lecciones": [
        { "titulo": "Teorías del liderazgo", "archivo": "L021.html" },
        { "titulo": "Estilos de liderazgo", "archivo": "L022.html" },
        { "titulo": "Desarrollo de líderes", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Clima organizacional", "lecciones": [
        { "titulo": "Clima organizacional", "archivo": "L025.html" },
        { "titulo": "Cultura vs clima", "archivo": "L026.html" },
        { "titulo": "Medición del clima", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]},
      { "titulo": "Bienestar en el trabajo", "lecciones": [
        { "titulo": "Bienestar laboral", "archivo": "L029.html" },
        { "titulo": "Estrés laboral", "archivo": "L030.html" },
        { "titulo": "Proyecto: Plan de mejora de clima organizacional", "archivo": "L031.html" },
        { "titulo": "Evaluación módulo 8", "archivo": "L032.html" }
      ]}
    ]
  },
  // ============ SOCIOLOGÍA — 2 cursos ============

  {
    "id": "hss-soc-002",
    "cursoId": "HSS-SOC-002",
    "titulo": "Psicología social (avanzada)",
    "descripcion": "Teorías de la psicología social moderna, identidad social, estereotipos, prejuicios, dinámicas grupales avanzadas, resolución de conflictos, intervención social.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Teorías de la psicología social moderna", "lecciones": [
        { "titulo": "Teorías contemporáneas", "archivo": "L001.html" },
        { "titulo": "Teoría de la identidad social", "archivo": "L002.html" },
        { "titulo": "Teoría de la autocalificación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Identidad social", "lecciones": [
        { "titulo": "Formación de la identidad social", "archivo": "L005.html" },
        { "titulo": "Pertenencia grupal", "archivo": "L006.html" },
        { "titulo": "Identidad y comportamiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estereotipos y prejuicios", "lecciones": [
        { "titulo": "Formación de estereotipos", "archivo": "L009.html" },
        { "titulo": "Mantenimiento de estereotipos", "archivo": "L010.html" },
        { "titulo": "Cambio de estereotipos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Dinámicas grupales avanzadas", "lecciones": [
        { "titulo": "Procesos grupales", "archivo": "L013.html" },
        { "titulo": "Liderazgo en grupos", "archivo": "L014.html" },
        { "titulo": "Toma de decisiones grupales", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Resolución de conflictos", "lecciones": [
        { "titulo": "Tipos de conflictos", "archivo": "L017.html" },
        { "titulo": "Estrategias de resolución", "archivo": "L018.html" },
        { "titulo": "Negociación", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Intervención social", "lecciones": [
        { "titulo": "Intervención en grupos", "archivo": "L021.html" },
        { "titulo": "Programas de intervención", "archivo": "L022.html" },
        { "titulo": "Proyecto: Intervención en un conflicto grupal", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "hss-soc-003",
    "cursoId": "HSS-SOC-003",
    "titulo": "Psicología social aplicada a organizaciones",
    "descripcion": "Aplicación de la psicología social a organizaciones, cultura organizacional, liderazgo social, cambio organizacional, comunicación organizacional, equipos de trabajo.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Psicología social en organizaciones", "lecciones": [
        { "titulo": "Introducción a la psicología social organizacional", "archivo": "L001.html" },
        { "titulo": "Procesos sociales en organizaciones", "archivo": "L002.html" },
        { "titulo": "Aplicaciones prácticas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cultura organizacional", "lecciones": [
        { "titulo": "Definición de cultura organizacional", "archivo": "L005.html" },
        { "titulo": "Dimensiones de la cultura", "archivo": "L006.html" },
        { "titulo": "Cambio de cultura", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Liderazgo social", "lecciones": [
        { "titulo": "Liderazgo e influencia social", "archivo": "L009.html" },
        { "titulo": "Poder en organizaciones", "archivo": "L010.html" },
        { "titulo": "Liderazgo transformacional", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Cambio organizacional", "lecciones": [
        { "titulo": "Procesos de cambio", "archivo": "L013.html" },
        { "titulo": "Resistencia al cambio", "archivo": "L014.html" },
        { "titulo": "Gestión del cambio", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Comunicación organizacional", "lecciones": [
        { "titulo": "Comunicación en organizaciones", "archivo": "L017.html" },
        { "titulo": "Canales de comunicación", "archivo": "L018.html" },
        { "titulo": "Efectividad comunicacional", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Equipos de trabajo", "lecciones": [
        { "titulo": "Equipos y grupos de trabajo", "archivo": "L021.html" },
        { "titulo": "Efectividad de equipos", "archivo": "L022.html" },
        { "titulo": "Proyecto: Diagnóstico de cultura organizacional", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]}
    ]
  },
  // ============ CIENCIA POLÍTICA — 1 curso ============

  {
    "id": "hss-pol-002",
    "cursoId": "HSS-POL-002",
    "titulo": "Relaciones internacionales",
    "descripcion": "Sistema internacional, teorías de relaciones internacionales, poder y seguridad, organizaciones internacionales, derecho internacional, conflictos y cooperación, globalización.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Sistema internacional", "lecciones": [
        { "titulo": "Introducción a las relaciones internacionales", "archivo": "L001.html" },
        { "titulo": "Sistema internacional moderno", "archivo": "L002.html" },
        { "titulo": "Actores en el sistema internacional", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Teorías de relaciones internacionales", "lecciones": [
        { "titulo": "Realismo y neorrealismo", "archivo": "L005.html" },
        { "titulo": "Liberalismo y neoliberalismo", "archivo": "L006.html" },
        { "titulo": "Constructivismo y otras teorías", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Poder y seguridad", "lecciones": [
        { "titulo": "Conceptos de poder", "archivo": "L009.html" },
        { "titulo": "Seguridad internacional", "archivo": "L010.html" },
        { "titulo": "Dilema de seguridad", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Organizaciones internacionales", "lecciones": [
        { "titulo": "ONU y organizaciones globales", "archivo": "L013.html" },
        { "titulo": "Organizaciones regionales", "archivo": "L014.html" },
        { "titulo": "Papel de las OI", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Derecho internacional", "lecciones": [
        { "titulo": "Fuentes del derecho internacional", "archivo": "L017.html" },
        { "titulo": "Derecho internacional humanitario", "archivo": "L018.html" },
        { "titulo": "Corte Penal Internacional", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Conflictos y cooperación", "lecciones": [
        { "titulo": "Tipos de conflictos internacionales", "archivo": "L021.html" },
        { "titulo": "Mecanismos de cooperación", "archivo": "L022.html" },
        { "titulo": "Resolución de conflictos", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Globalización", "lecciones": [
        { "titulo": "Procesos de globalización", "archivo": "L025.html" },
        { "titulo": "Impacto de la globalización", "archivo": "L026.html" },
        { "titulo": "Proyecto: Análisis de un conflicto internacional", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]}
    ]
  },
  // ============ COMUNICACIÓN — 1 curso ============

  {
    "id": "hss-com-001",
    "cursoId": "HSS-COM-001",
    "titulo": "Comunicación social",
    "descripcion": "Procesos de comunicación, medios de comunicación, opinión pública, comunicación de masas, redes sociales y sociedad, efectos de los medios, ética en comunicación.",
    "facultad": "HSS",
    "nivel": "L1",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Procesos de comunicación", "lecciones": [
        { "titulo": "Introducción a la comunicación social", "archivo": "L001.html" },
        { "titulo": "Proceso de comunicación", "archivo": "L002.html" },
        { "titulo": "Modelos de comunicación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Medios de comunicación", "lecciones": [
        { "titulo": "Tipos de medios", "archivo": "L005.html" },
        { "titulo": "Medios tradicionales", "archivo": "L006.html" },
        { "titulo": "Medios digitales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Opinión pública", "lecciones": [
        { "titulo": "Concepto de opinión pública", "archivo": "L009.html" },
        { "titulo": "Formación de la opinión pública", "archivo": "L010.html" },
        { "titulo": "Encuestas de opinión", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Comunicación de masas", "lecciones": [
        { "titulo": "Teorías de la comunicación de masas", "archivo": "L013.html" },
        { "titulo": "Medios de masas", "archivo": "L014.html" },
        { "titulo": "Audiencias", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Redes sociales y sociedad", "lecciones": [
        { "titulo": "Redes sociales", "archivo": "L017.html" },
        { "titulo": "Impacto social de las redes", "archivo": "L018.html" },
        { "titulo": "Comunicación digital", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Efectos de los medios", "lecciones": [
        { "titulo": "Efectos de los medios en la sociedad", "archivo": "L021.html" },
        { "titulo": "Teorías de efectos", "archivo": "L022.html" },
        { "titulo": "Investigación de efectos", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Ética en comunicación", "lecciones": [
        { "titulo": "Ética periodística", "archivo": "L025.html" },
        { "titulo": "Responsabilidad social de los medios", "archivo": "L026.html" },
        { "titulo": "Proyecto: Análisis de un medio de comunicación", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]}
    ]
  },
  // ============ EDUCACIÓN — 2 cursos ============

  {
    "id": "hss-edu-001",
    "cursoId": "HSS-EDU-001",
    "titulo": "Educación y pedagogía",
    "descripcion": "Fundamentos de la educación, teorías del aprendizaje educativo, diseño instruccional, evaluación educativa, gestión del aula, inclusión educativa.",
    "facultad": "HSS",
    "nivel": "L1",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Fundamentos de la educación", "lecciones": [
        { "titulo": "Introducción a la educación", "archivo": "L001.html" },
        { "titulo": "Historia de la educación", "archivo": "L002.html" },
        { "titulo": "Propósitos de la educación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Teorías del aprendizaje educativo", "lecciones": [
        { "titulo": "Teorías del aprendizaje en educación", "archivo": "L005.html" },
        { "titulo": "Constructivismo educativo", "archivo": "L006.html" },
        { "titulo": "Aplicación en el aula", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Diseño instruccional", "lecciones": [
        { "titulo": "Principios de diseño instruccional", "archivo": "L009.html" },
        { "titulo": "Modelos de diseño", "archivo": "L010.html" },
        { "titulo": "Desarrollo de materiales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Evaluación educativa", "lecciones": [
        { "titulo": "Tipos de evaluación", "archivo": "L013.html" },
        { "titulo": "Instrumentos de evaluación", "archivo": "L014.html" },
        { "titulo": "Calificación y retroalimentación", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Gestión del aula", "lecciones": [
        { "titulo": "Gestión del aula", "archivo": "L017.html" },
        { "titulo": "Disciplina y comportamiento", "archivo": "L018.html" },
        { "titulo": "Ambiente de aprendizaje", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Inclusión educativa", "lecciones": [
        { "titulo": "Educación inclusiva", "archivo": "L021.html" },
        { "titulo": "Diversidad en el aula", "archivo": "L022.html" },
        { "titulo": "Proyecto: Plan de clase completo", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "hss-edu-002",
    "cursoId": "HSS-EDU-002",
    "titulo": "Investigación social",
    "descripcion": "Métodos de investigación social, diseño de estudios, recolección de datos cualitativos y cuantitativos, análisis de datos, ética en investigación, reporte de resultados.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Métodos de investigación social", "lecciones": [
        { "titulo": "Introducción a la investigación social", "archivo": "L001.html" },
        { "titulo": "Métodos cualitativos y cuantitativos", "archivo": "L002.html" },
        { "titulo": "Diseño de investigación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño de estudios", "lecciones": [
        { "titulo": "Diseño experimental", "archivo": "L005.html" },
        { "titulo": "Diseño no experimental", "archivo": "L006.html" },
        { "titulo": "Diseño cuasi-experimental", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Recolección de datos cualitativos", "lecciones": [
        { "titulo": "Entrevistas", "archivo": "L009.html" },
        { "titulo": "Grupos focales", "archivo": "L010.html" },
        { "titulo": "Observación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Recolección de datos cuantitativos", "lecciones": [
        { "titulo": "Encuestas", "archivo": "L013.html" },
        { "titulo": "Cuestionarios", "archivo": "L014.html" },
        { "titulo": "Escalas de medición", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Análisis de datos", "lecciones": [
        { "titulo": "Análisis de datos cualitativos", "archivo": "L017.html" },
        { "titulo": "Análisis de datos cuantitativos", "archivo": "L018.html" },
        { "titulo": "Software de análisis", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Ética en investigación", "lecciones": [
        { "titulo": "Ética en investigación social", "archivo": "L021.html" },
        { "titulo": "Consentimiento informado", "archivo": "L022.html" },
        { "titulo": "Confidencialidad y privacidad", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Reporte de resultados", "lecciones": [
        { "titulo": "Redacción de informes", "archivo": "L025.html" },
        { "titulo": "Presentación de resultados", "archivo": "L026.html" },
        { "titulo": "Proyecto: Proyecto de investigación social", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]}
    ]
  },
  {
    "id": "hss-edu-003",
    "cursoId": "HSS-EDU-003",
    "titulo": "Métodos cuantitativos y cualitativos",
    "descripcion": "Métodos cuantitativos (encuestas, experimentos, análisis estadístico), métodos cualitativos (entrevistas, grupos focales, observación, análisis de contenido), métodos mixtos, integración de datos.",
    "facultad": "HSS",
    "nivel": "L2",
    "color": "#64748b",
    "modulos": [
      { "titulo": "Métodos cuantitativos", "lecciones": [
        { "titulo": "Introducción a los métodos cuantitativos", "archivo": "L001.html" },
        { "titulo": "Encuestas cuantitativas", "archivo": "L002.html" },
        { "titulo": "Experimentos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Métodos cualitativos", "lecciones": [
        { "titulo": "Introducción a los métodos cualitativos", "archivo": "L005.html" },
        { "titulo": "Entrevistas en profundidad", "archivo": "L006.html" },
        { "titulo": "Análisis de contenido", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Métodos mixtos", "lecciones": [
        { "titulo": "Enfoque de métodos mixtos", "archivo": "L009.html" },
        { "titulo": "Diseños de métodos mixtos", "archivo": "L010.html" },
        { "titulo": "Ventajas y desafíos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Integración de datos", "lecciones": [
        { "titulo": "Integración de datos cualitativos y cuantitativos", "archivo": "L013.html" },
        { "titulo": "Triangulación", "archivo": "L014.html" },
        { "titulo": "Interpretación integrada", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Análisis de datos mixtos", "lecciones": [
        { "titulo": "Análisis integrado", "archivo": "L017.html" },
        { "titulo": "Software para métodos mixtos", "archivo": "L018.html" },
        { "titulo": "Validación de resultados", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Diseño de estudios mixtos", "lecciones": [
        { "titulo": "Diseño de estudios mixtos", "archivo": "L021.html" },
        { "titulo": "Implementación", "archivo": "L022.html" },
        { "titulo": "Proyecto: Estudio de métodos mixtos", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]}
    ]
  }
];