// ============================================================================
// Open Knowledge - Definición de cursos LDR (Liderazgo y Gestión de Equipos)
// Facultad: LDR - Color: #ea580c
// 10 cursos: ldr-001 (L0-L1 → cursos-l0), ldr-002 a ldr-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // LDR-001: Fundamentos de Liderazgo (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "ldr-001",
    cursoId: "LDR-001",
    titulo: "Fundamentos de Liderazgo",
    descripcion: "Introducción al liderazgo: qué es un líder, estilos de liderazgo, diferencias entre líder y jefe, autoconocimiento y primeros pasos para liderar equipos. Curso de nivel L0 para personas sin experiencia en liderazgo.",
    facultad: "LDR",
    nivel: "L0-L1",
    color: "#ea580c",
    modulos: [
      { titulo: "Qué es el liderazgo", lecciones: [
        { titulo: "Definición de liderazgo", archivo: "L001.html" },
        { titulo: "Líder vs jefe o jefe de área", archivo: "L002.html" },
        { titulo: "Importancia del liderazgo en equipos", archivo: "L003.html" },
        { titulo: "Mitos sobre el liderazgo", archivo: "L004.html" },
        { titulo: "El ecosistema del liderazgo", archivo: "L005.html" }
      ]},
      { titulo: "Estilos de liderazgo", lecciones: [
        { titulo: "Liderazgo autocrático", archivo: "L006.html" },
        { titulo: "Liderazgo democrático", archivo: "L007.html" },
        { titulo: "Liderazgo laissez-faire", archivo: "L008.html" },
        { titulo: "Liderazgo transformacional", archivo: "L009.html" },
        { titulo: "Cuándo usar cada estilo", archivo: "L010.html" }
      ]},
      { titulo: "Autoconocimiento del líder", lecciones: [
        { titulo: "Conocer tus fortalezas y debilidades", archivo: "L011.html" },
        { titulo: "Inteligencia emocional del líder", archivo: "L012.html" },
        { titulo: "Valores y principios de liderazgo", archivo: "L013.html" },
        { titulo: "Tu primer rol de liderazgo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-002: Gestión de Equipos (L1)
  // ------------------------------------------------------------
  {
    id: "ldr-002",
    cursoId: "LDR-002",
    titulo: "Gestión de Equipos",
    descripcion: "Cómo formar, organizar y gestionar equipos de trabajo, definir roles y responsabilidades, delegar eficazmente y mantener la cohesión del equipo. Nivel L1.",
    facultad: "LDR",
    nivel: "L1",
    color: "#ea580c",
    modulos: [
      { titulo: "Formar equipos", lecciones: [
        { titulo: "Qué es un equipo de trabajo", archivo: "L001.html" },
        { titulo: "Etapas de formación de equipos", archivo: "L002.html" },
        { titulo: "Seleccionar miembros del equipo", archivo: "L003.html" },
        { titulo: "Definir roles y responsabilidades", archivo: "L004.html" },
        { titulo: "Establecer normas del equipo", archivo: "L005.html" }
      ]},
      { titulo: "Organizar el equipo", lecciones: [
        { titulo: "Estructura del equipo", archivo: "L006.html" },
        { titulo: "Asignar tareas y cargas de trabajo", archivo: "L007.html" },
        { titulo: "Delegar eficazmente", archivo: "L008.html" },
        { titulo: "Dar autonomía al equipo", archivo: "L009.html" },
        { titulo: "Seguimiento de entregas", archivo: "L010.html" }
      ]},
      { titulo: "Cohesión del equipo", lecciones: [
        { titulo: "Crear confianza en el equipo", archivo: "L011.html" },
        { titulo: "Fomentar la colaboración", archivo: "L012.html" },
        { titulo: "Celebrar logros del equipo", archivo: "L013.html" },
        { titulo: "Mantener la motivación del equipo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-003: Liderazgo Situacional (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ldr-003",
    cursoId: "LDR-003",
    titulo: "Liderazgo Situacional",
    descripcion: "Cómo adaptar tu estilo de liderazgo según la situación, el nivel de madurez del equipo y el tipo de tarea, basado en el modelo de liderazgo situacional. Nivel L1-L2.",
    facultad: "LDR",
    nivel: "L1-L2",
    color: "#ea580c",
    modulos: [
      { titulo: "Modelo de liderazgo situacional", lecciones: [
        { titulo: "Qué es el liderazgo situacional", archivo: "L001.html" },
        { titulo: "Cuatro estilos de liderazgo situacional", archivo: "L002.html" },
        { titulo: "Niveles de madurez del colaborador", archivo: "L003.html" },
        { titulo: "Diagnosticar la situación", archivo: "L004.html" },
        { titulo: "Adaptar tu estilo al colaborador", archivo: "L005.html" }
      ]},
      { titulo: "Aplicar el liderazgo situacional", lecciones: [
        { titulo: "Dirigir (estilo S1)", archivo: "L006.html" },
        { titulo: "Convencer (estilo S2)", archivo: "L007.html" },
        { titulo: "Participar (estilo S3)", archivo: "L008.html" },
        { titulo: "Delegar (estilo S4)", archivo: "L009.html" },
        { titulo: "Cambiar de estilo según el contexto", archivo: "L010.html" }
      ]},
      { titulo: "Liderazgo flexible", lecciones: [
        { titulo: "Reconocer cuándo cambiar de estilo", archivo: "L011.html" },
        { titulo: "Liderar equipos diversos", archivo: "L012.html" },
        { titulo: "Liderazgo en diferentes culturas", archivo: "L013.html" },
        { titulo: "Desarrollar flexibilidad de liderazgo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-004: Motivación y Compromiso (L2)
  // ------------------------------------------------------------
  {
    id: "ldr-004",
    cursoId: "LDR-004",
    titulo: "Motivación y Compromiso",
    descripcion: "Cómo motivar a tu equipo, comprender qué impulsa a las personas, crear un entorno de trabajo atractivo y mantener el compromiso a largo plazo. Nivel L2.",
    facultad: "LDR",
    nivel: "L2",
    color: "#ea580c",
    modulos: [
      { titulo: "Teorías de motivación", lecciones: [
        { titulo: "Qué es la motivación en el trabajo", archivo: "L001.html" },
        { titulo: "Teorías clásicas de motivación", archivo: "L002.html" },
        { titulo: "Motivación intrínseca vs extrínseca", archivo: "L003.html" },
        { titulo: "Jerarquía de necesidades de Maslow", archivo: "L004.html" },
        { titulo: "Teoría de los dos factores de Herzberg", archivo: "L005.html" }
      ]},
      { titulo: "Motivar al equipo", lecciones: [
        { titulo: "Identificar qué motiva a cada persona", archivo: "L006.html" },
        { titulo: "Reconocimiento y apreciación", archivo: "L007.html" },
        { titulo: "Incentivos y recompensas", archivo: "L008.html" },
        { titulo: "Sentido de propósito en el trabajo", archivo: "L009.html" },
        { titulo: "Autonomía y empoderamiento", archivo: "L010.html" }
      ]},
      { titulo: "Compromiso a largo plazo", lecciones: [
        { titulo: "Compromiso del empleado vs satisfacción", archivo: "L011.html" },
        { titulo: "Factores que generan compromiso", archivo: "L012.html" },
        { titulo: "Prevenir el desmotivación", archivo: "L013.html" },
        { titulo: "Mantener el compromiso en tiempos difíciles", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-005: Resolución de Conflictos (L2)
  // ------------------------------------------------------------
  {
    id: "ldr-005",
    cursoId: "LDR-005",
    titulo: "Resolución de Conflictos",
    descripcion: "Cómo identificar, prevenir y resolver conflictos en equipos de trabajo, técnicas de mediación, negociación interna y restaurar relaciones laborales. Nivel L2.",
    facultad: "LDR",
    nivel: "L2",
    color: "#ea580c",
    modulos: [
      { titulo: "Entender los conflictos", lecciones: [
        { titulo: "Qué es un conflicto laboral", archivo: "L001.html" },
        { titulo: "Tipos de conflictos en equipos", archivo: "L002.html" },
        { titulo: "Causas comunes de conflictos", archivo: "L003.html" },
        { titulo: "Señales tempranas de conflicto", archivo: "L004.html" },
        { titulo: "Conflicto constructivo vs destructivo", archivo: "L005.html" }
      ]},
      { titulo: "Prevenir conflictos", lecciones: [
        { titulo: "Comunicación clara para prevenir conflictos", archivo: "L006.html" },
        { titulo: "Expectativas y roles definidos", archivo: "L007.html" },
        { titulo: "Procesos y reglas del equipo", archivo: "L008.html" },
        { titulo: "Cultura de respeto y diálogo", archivo: "L009.html" },
        { titulo: "Abordar tensiones antes de que escalen", archivo: "L010.html" }
      ]},
      { titulo: "Resolver conflictos", lecciones: [
        { titulo: "Técnicas de mediación", archivo: "L011.html" },
        { titulo: "Conversaciones difíciles", archivo: "L012.html" },
        { titulo: "Buscar soluciones ganar-ganar", archivo: "L013.html" },
        { titulo: "Restaurar relaciones después del conflicto", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-006: Delegación y Empoderamiento (L2-L3)
  // ------------------------------------------------------------
  {
    id: "ldr-006",
    cursoId: "LDR-006",
    titulo: "Delegación y Empoderamiento",
    descripcion: "Cómo delegar tareas eficazmente, empoderar a tu equipo para tomar decisiones, soltar el control cuando es necesario y desarrollar la autonomía de tus colaboradores. Nivel L2-L3.",
    facultad: "LDR",
    nivel: "L2-L3",
    color: "#ea580c",
    modulos: [
      { titulo: "Fundamentos de delegación", lecciones: [
        { titulo: "Qué es delegar y por qué importa", archivo: "L001.html" },
        { titulo: "Barreras para delegar", archivo: "L002.html" },
        { titulo: "Qué delegar y qué no delegar", archivo: "L003.html" },
        { titulo: "A quién delegar cada tarea", archivo: "L004.html" },
        { titulo: "Beneficios de la delegación", archivo: "L005.html" }
      ]},
      { titulo: "Proceso de delegación", lecciones: [
        { titulo: "Pasos para delegar eficazmente", archivo: "L006.html" },
        { titulo: "Instrucciones claras y expectativas", archivo: "L007.html" },
        { titulo: "Recursos y autoridad para ejecutar", archivo: "L008.html" },
        { titulo: "Seguimiento sin micromanagement", archivo: "L009.html" },
        { titulo: "Feedback sobre el trabajo delegado", archivo: "L010.html" }
      ]},
      { titulo: "Empoderar al equipo", lecciones: [
        { titulo: "Qué es empoderar a tu equipo", archivo: "L011.html" },
        { titulo: "Dar autonomía para tomar decisiones", archivo: "L012.html" },
        { titulo: "Desarrollar habilidades del equipo", archivo: "L013.html" },
        { titulo: "Confiar en tu equipo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-007: Coaching y Mentoring (L3)
  // ------------------------------------------------------------
  {
    id: "ldr-007",
    cursoId: "LDR-007",
    titulo: "Coaching y Mentoring",
    descripcion: "Cómo usar técnicas de coaching y mentoring para desarrollar a tu equipo, hacer preguntas poderosas, dar retroalimentación de desarrollo y crecer juntos. Nivel L3.",
    facultad: "LDR",
    nivel: "L3",
    color: "#ea580c",
    modulos: [
      { titulo: "Coaching para líderes", lecciones: [
        { titulo: "Qué es el coaching de liderazgo", archivo: "L001.html" },
        { titulo: "Diferencia entre coaching y mentoring", archivo: "L002.html" },
        { titulo: "Habilidades de coaching para líderes", archivo: "L003.html" },
        { titulo: "Hacer preguntas poderosas", archivo: "L004.html" },
        { titulo: "Escuchar activamente en coaching", archivo: "L005.html" }
      ]},
      { titulo: "Sesiones de coaching", lecciones: [
        { titulo: "Estructura de una sesión de coaching", archivo: "L006.html" },
        { titulo: "Establecer objetivos de desarrollo", archivo: "L007.html" },
        { titulo: "Acompañar el progreso del colaborador", archivo: "L008.html" },
        { titulo: "Retroalimentación de desarrollo", archivo: "L009.html" },
        { titulo: "Cerrar sesiones de coaching", archivo: "L010.html" }
      ]},
      { titulo: "Mentoring", lecciones: [
        { titulo: "Qué es el mentoring", archivo: "L011.html" },
        { titulo: "Ser un mentor para tu equipo", archivo: "L012.html" },
        { titulo: "Compartir experiencia y conocimiento", archivo: "L013.html" },
        { titulo: "Desarrollar futuros líderes", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-008: Liderazgo de Cambio (L3)
  // ------------------------------------------------------------
  {
    id: "ldr-008",
    cursoId: "LDR-008",
    titulo: "Liderazgo de Cambio",
    descripcion: "Cómo liderar procesos de cambio en tu organización, manejar la resistencia al cambio, comunicar transiciones y guiar a tu equipo a través de transformaciones. Nivel L3.",
    facultad: "LDR",
    nivel: "L3",
    color: "#ea580c",
    modulos: [
      { titulo: "Liderar el cambio", lecciones: [
        { titulo: "Qué es el liderazgo de cambio", archivo: "L001.html" },
        { titulo: "Tipos de cambio organizacional", archivo: "L002.html" },
        { titulo: "El rol del líder en el cambio", archivo: "L003.html" },
        { titulo: "Curva de transición al cambio", archivo: "L004.html" },
        { titulo: "Preparar al equipo para el cambio", archivo: "L005.html" }
      ]},
      { titulo: "Gestionar la resistencia", lecciones: [
        { titulo: "Por qué las personas resisten el cambio", archivo: "L006.html" },
        { titulo: "Identificar fuentes de resistencia", archivo: "L007.html" },
        { titulo: "Comunicar el cambio eficazmente", archivo: "L008.html" },
        { titulo: "Involucrar al equipo en el cambio", archivo: "L009.html" },
        { titulo: "Superar la resistencia", archivo: "L010.html" }
      ]},
      { titulo: "Implementar el cambio", lecciones: [
        { titulo: "Planificar la implementación del cambio", archivo: "L011.html" },
        { titulo: "Ejecutar el cambio paso a paso", archivo: "L012.html" },
        { titulo: "Consolidar el cambio en la organización", archivo: "L013.html" },
        { titulo: "Aprender de procesos de cambio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-009: Cultura Organizacional (L3-L4)
  // ------------------------------------------------------------
  {
    id: "ldr-009",
    cursoId: "LDR-009",
    titulo: "Cultura Organizacional",
    descripcion: "Cómo definir, construir y mantener la cultura de tu empresa o equipo, valores, normas no escritas y crear un entorno donde las personas quieran trabajar. Nivel L3-L4.",
    facultad: "LDR",
    nivel: "L3-L4",
    color: "#ea580c",
    modulos: [
      { titulo: "Fundamentos de cultura organizacional", lecciones: [
        { titulo: "Qué es la cultura organizacional", archivo: "L001.html" },
        { titulo: "Elementos de la cultura (valores, normas, símbolos)", archivo: "L002.html" },
        { titulo: "Tipos de cultura organizacional", archivo: "L003.html" },
        { titulo: "Impacto de la cultura en el desempeño", archivo: "L004.html" },
        { titulo: "Diagnosticar la cultura actual", archivo: "L005.html" }
      ]},
      { titulo: "Construir cultura", lecciones: [
        { titulo: "Definir valores de la organización", archivo: "L006.html" },
        { titulo: "Liderar con el ejemplo (modelar la cultura)", archivo: "L007.html" },
        { titulo: "Rituales y tradiciones del equipo", archivo: "L008.html" },
        { titulo: "Contratar por ajuste cultural", archivo: "L009.html" },
        { titulo: "Reconocer comportamientos alineados", archivo: "L010.html" }
      ]},
      { titulo: "Mantener y evolucionar", lecciones: [
        { titulo: "Mantener la cultura al crecer", archivo: "L011.html" },
        { titulo: "Evolucionar la cultura con el tiempo", archivo: "L012.html" },
        { titulo: "Subculturas dentro de la organización", archivo: "L013.html" },
        { titulo: "Tu legado cultural como líder", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LDR-010: Liderazgo Ejecutivo (L4)
  // ------------------------------------------------------------
  {
    id: "ldr-010",
    cursoId: "LDR-010",
    titulo: "Liderazgo Ejecutivo",
    descripcion: "Liderazgo de alto nivel: liderar organizaciones enteras, toma de decisiones estratégicas, gestión de stakeholders, visión a largo plazo y legado de liderazgo. Nivel L4.",
    facultad: "LDR",
    nivel: "L4",
    color: "#ea580c",
    modulos: [
      { titulo: "Liderazgo de alto nivel", lecciones: [
        { titulo: "Qué es el liderazgo ejecutivo", archivo: "L001.html" },
        { titulo: "Responsabilidades del líder ejecutivo", archivo: "L002.html" },
        { titulo: "Toma de decisiones estratégicas", archivo: "L003.html" },
        { titulo: "Gestionar stakeholders y junta directiva", archivo: "L004.html" },
        { titulo: "Visión a largo plazo de la organización", archivo: "L005.html" }
      ]},
      { titulo: "Liderar organizaciones", lecciones: [
        { titulo: "Liderar equipos de líderes", archivo: "L006.html" },
        { titulo: "Estructura organizacional y liderazgo", archivo: "L007.html" },
        { titulo: "Gestionar el cambio a gran escala", archivo: "L008.html" },
        { titulo: "Cultura organizacional a nivel ejecutivo", archivo: "L009.html" },
        { titulo: "Liderazgo en crisis organizacionales", archivo: "L010.html" }
      ]},
      { titulo: "Legado de liderazgo", lecciones: [
        { titulo: "Construir tu legado como líder", archivo: "L011.html" },
        { titulo: "Desarrollar sucesión de liderazgo", archivo: "L012.html" },
        { titulo: "Mentorizar a futuros ejecutivos", archivo: "L013.html" },
        { titulo: "Tu impacto como líder ejecutivo", archivo: "L014.html" }
      ]}
    ]
  }
];