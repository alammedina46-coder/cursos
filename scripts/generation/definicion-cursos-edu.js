// ============================================================================
// Open Knowledge - Definición de cursos EDU (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ EDUCACIÓN — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "edu-001",
    "cursoId": "EDU-001",
    "titulo": "Aprender a Aprender",
    "descripcion": "Cómo aprende el ser humano, técnicas de estudio efectivas, metacognición, organización del aprendizaje autónomo, estrategias de memorización y concentración.",
    "facultad": "EDU",
    "nivel": "L0-L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Cómo Aprendemos", "lecciones": [
        { "titulo": "Procesos de aprendizaje humano", "archivo": "L001.html" },
        { "titulo": "Memoria y retención", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Técnicas de Estudio", "lecciones": [
        { "titulo": "Toma de notas y resumen", "archivo": "L004.html" },
        { "titulo": "Mapas conceptuales y mentales", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Metacognición", "lecciones": [
        { "titulo": "Pensar sobre el propio pensamiento", "archivo": "L007.html" },
        { "titulo": "Autoevaluación del aprendizaje", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Organización del Estudio", "lecciones": [
        { "titulo": "Planificación del tiempo de estudio", "archivo": "L010.html" },
        { "titulo": "Entorno de estudio efectivo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Aprendizaje", "lecciones": [
        { "titulo": "Diseño de plan de estudio personal", "archivo": "L013.html" },
        { "titulo": "Proyecto final: plan integral", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "edu-002",
    "cursoId": "EDU-002",
    "titulo": "Fundamentos de la Pedagogía",
    "descripcion": "Fundamentos de la pedagogía, teorías del aprendizaje, principios de enseñanza, diseño de secuencias didácticas, métodos de instrucción.",
    "facultad": "EDU",
    "nivel": "L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "¿Qué es la Pedagogía?", "lecciones": [
        { "titulo": "Definición y alcance de la pedagogía", "archivo": "L001.html" },
        { "titulo": "Historia del pensamiento pedagógico", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Teorías del Aprendizaje", "lecciones": [
        { "titulo": "Conductismo y cognitivismo", "archivo": "L004.html" },
        { "titulo": "Constructivismo y conectivismo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Principios de Enseñanza", "lecciones": [
        { "titulo": "Principios generales de instrucción", "archivo": "L007.html" },
        { "titulo": "Motivación y participación estudiantil", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Secuencias Didácticas", "lecciones": [
        { "titulo": "Planeación de una clase", "archivo": "L010.html" },
        { "titulo": "Diseño de unidad didáctica", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Pedagógico", "lecciones": [
        { "titulo": "Secuencia didáctica de una asignatura", "archivo": "L013.html" },
        { "titulo": "Proyecto final: planeación integral", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edu-003",
    "cursoId": "EDU-003",
    "titulo": "Psicología del Desarrollo y Aprendizaje",
    "descripcion": "Desarrollo cognitivo y psicosocial, etapas del desarrollo humano, aplicación de principios de desarrollo a la enseñanza, necesidades educativas especiales.",
    "facultad": "EDU",
    "nivel": "L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Desarrollo Cognitivo", "lecciones": [
        { "titulo": "Etapas de Piaget", "archivo": "L001.html" },
        { "titulo": "Desarrollo del lenguaje y pensamiento", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Desarrollo Psicosocial", "lecciones": [
        { "titulo": "Etapas de Erikson", "archivo": "L004.html" },
        { "titulo": "Vygotsky y el contexto social", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Aplicación a la Enseñanza", "lecciones": [
        { "titulo": "Enseñanza según etapa evolutiva", "archivo": "L007.html" },
        { "titulo": "Zona de desarrollo próximo", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Necesidades Educativas", "lecciones": [
        { "titulo": "Diversidad en el aula", "archivo": "L010.html" },
        { "titulo": "Barreras de aprendizaje", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Desarrollo", "lecciones": [
        { "titulo": "Perfil de desarrollo del estudiante", "archivo": "L013.html" },
        { "titulo": "Proyecto final: análisis evolutivo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edu-004",
    "cursoId": "EDU-004",
    "titulo": "Diseño Curricular",
    "descripcion": "Diseño de currículos escolares, planeación de clases y unidades didácticas, alineación de objetivos-contenidos-evaluación, secuenciación de contenidos.",
    "facultad": "EDU",
    "nivel": "L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos Curriculares", "lecciones": [
        { "titulo": "¿Qué es el currículo?", "archivo": "L001.html" },
        { "titulo": "Modelos curriculares", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Planeación de Clases", "lecciones": [
        { "titulo": "Objetivos de aprendizaje", "archivo": "L004.html" },
        { "titulo": "Contenidos y actividades", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Unidades Didácticas", "lecciones": [
        { "titulo": "Diseño de unidad didáctica", "archivo": "L007.html" },
        { "titulo": "Secuenciación de contenidos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Alineación Curricular", "lecciones": [
        { "titulo": "Objetivos-contenidos-evaluación", "archivo": "L010.html" },
        { "titulo": "Diseño de instrumentos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Curricular", "lecciones": [
        { "titulo": "Currículo de una asignatura", "archivo": "L013.html" },
        { "titulo": "Proyecto final: diseño curricular integral", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edu-005",
    "cursoId": "EDU-005",
    "titulo": "Tecnología Educativa",
    "descripcion": "Uso de tecnología educativa en el aula, creación de recursos digitales, gestión de plataformas LMS, gamificación educativa, contenido multimedia.",
    "facultad": "EDU",
    "nivel": "L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Tecnología en la Enseñanza", "lecciones": [
        { "titulo": "Herramientas digitales educativas", "archivo": "L001.html" },
        { "titulo": "LMS y plataformas virtuales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Recursos Digitales", "lecciones": [
        { "titulo": "Creación de contenido multimedia", "archivo": "L004.html" },
        { "titulo": "Recursos educativos abiertos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Gamificación", "lecciones": [
        { "titulo": "Gamificación educativa", "archivo": "L007.html" },
        { "titulo": "Juegos serios y simulación", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Aula Digital", "lecciones": [
        { "titulo": "Diseño de aula digital", "archivo": "L010.html" },
        { "titulo": "Proyecto final: curso en plataforma", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Tecnológico", "lecciones": [
        { "titulo": "Recurso multimedia educativo", "archivo": "L012.html" },
        { "titulo": "Proyecto final: aula digital completa", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "edu-006",
    "cursoId": "EDU-006",
    "titulo": "Evaluación del Aprendizaje",
    "descripcion": "Diseño de instrumentos de evaluación, evaluación formativa y sumativa, rúbricas y portafolios, retroalimentación efectiva, calificación justa.",
    "facultad": "EDU",
    "nivel": "L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Tipos de Evaluación", "lecciones": [
        { "titulo": "Evaluación diagnóstica y formativa", "archivo": "L001.html" },
        { "titulo": "Evaluación sumativa", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Instrumentos de Evaluación", "lecciones": [
        { "titulo": "Pruebas objetivas y ensayos", "archivo": "L004.html" },
        { "titulo": "Rúbricas y portafolios", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Retroalimentación", "lecciones": [
        { "titulo": "Retroalimentación formativa", "archivo": "L007.html" },
        { "titulo": "Calificación justa y transparente", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Sistema de Evaluación", "lecciones": [
        { "titulo": "Diseño de plan de evaluación", "archivo": "L010.html" },
        { "titulo": "Proyecto final: sistema integral", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Evaluativo", "lecciones": [
        { "titulo": "Instrumentos de una asignatura", "archivo": "L012.html" },
        { "titulo": "Proyecto final: rúbricas y portafolio", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "edu-007",
    "cursoId": "EDU-007",
    "titulo": "Educación Inclusiva",
    "descripcion": "Educación inclusiva, necesidades educativas especiales, diseño universal de aprendizaje (UDL), adaptación de currículos, gestión de la diversidad en el aula.",
    "facultad": "EDU",
    "nivel": "L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de la Inclusión", "lecciones": [
        { "titulo": "Educación inclusiva y equidad", "archivo": "L001.html" },
        { "titulo": "Derecho a la educación para todos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Necesidades Educativas Especiales", "lecciones": [
        { "titulo": "Tipos de NEE", "archivo": "L004.html" },
        { "titulo": "Identificación y detección temprana", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Diseño Universal de Aprendizaje", "lecciones": [
        { "titulo": "Principios del UDL", "archivo": "L007.html" },
        { "titulo": "Aplicación del UDL en el aula", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Adaptaciones Curriculares", "lecciones": [
        { "titulo": "Adaptaciones de acceso y currículo", "archivo": "L010.html" },
        { "titulo": "Proyecto final: aula inclusiva", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Inclusivo", "lecciones": [
        { "titulo": "Plan de adaptaciones curriculares", "archivo": "L012.html" },
        { "titulo": "Proyecto final: estrategia UDL completa", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "edu-008",
    "cursoId": "EDU-008",
    "titulo": "Gestión de Aula",
    "descripcion": "Gestión del aula y clima escolar, técnicas de disciplina positiva, resolución de conflictos, fomento de la participación estudiantil, convivencia escolar.",
    "facultad": "EDU",
    "nivel": "L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Clima del Aula", "lecciones": [
        { "titulo": "Creación de clima de aprendizaje", "archivo": "L001.html" },
        { "titulo": "Relaciones maestro-estudiante", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Disciplina Positiva", "lecciones": [
        { "titulo": "Técnicas de disciplina positiva", "archivo": "L004.html" },
        { "titulo": "Normas y rutinas de aula", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Resolución de Conflictos", "lecciones": [
        { "titulo": "Tipos de conflictos en el aula", "archivo": "L007.html" },
        { "titulo": "Estrategias de resolución", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Participación Estudiantil", "lecciones": [
        { "titulo": "Fomento de la participación", "archivo": "L010.html" },
        { "titulo": "Proyecto final: gestión de aula", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Gestión", "lecciones": [
        { "titulo": "Plan de normas y rutinas", "archivo": "L012.html" },
        { "titulo": "Proyecto final: plan integral de aula", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "edu-009",
    "cursoId": "EDU-009",
    "titulo": "Investigación Educativa",
    "descripcion": "Diseño de investigación educativa, recolección y análisis de datos educativos, redacción de informe de investigación, presentación de hallazgos.",
    "facultad": "EDU",
    "nivel": "L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Diseño de Investigación", "lecciones": [
        { "titulo": "Métodos de investigación educativa", "archivo": "L001.html" },
        { "titulo": "Pregunta y objetivos de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Recolección de Datos", "lecciones": [
        { "titulo": "Instrumentos de recolección", "archivo": "L004.html" },
        { "titulo": "Análisis de datos educativos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Redacción de Investigación", "lecciones": [
        { "titulo": "Estructura de informe educativo", "archivo": "L007.html" },
        { "titulo": "Presentación de hallazgos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Proyecto de Investigación", "lecciones": [
        { "titulo": "Estudio de campo educativo", "archivo": "L010.html" },
        { "titulo": "Proyecto final: investigación aplicada", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Final", "lecciones": [
        { "titulo": "Informe de investigación", "archivo": "L012.html" },
        { "titulo": "Defensa de proyecto educativo", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "edu-010",
    "cursoId": "EDU-010",
    "titulo": "Práctica Docente",
    "descripcion": "Aplicación de todos los aprendizajes en contexto real, planificación y ejecución de clases, evaluación del impacto de la enseñanza, reflexión sobre la práctica docente.",
    "facultad": "EDU",
    "nivel": "L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Planeación Docente", "lecciones": [
        { "titulo": "Planificación de clases reales", "archivo": "L001.html" },
        { "titulo": "Diseño de secuencias de enseñanza", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ejecución en Aula", "lecciones": [
        { "titulo": "Enseñanza en contexto real", "archivo": "L004.html" },
        { "titulo": "Gestión de clase en práctica", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Evaluación del Impacto", "lecciones": [
        { "titulo": "Evaluación del aprendizaje del estudiante", "archivo": "L007.html" },
        { "titulo": "Impacto de la intervención docente", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Reflexión Profesional", "lecciones": [
        { "titulo": "Práctica reflexiva docente", "archivo": "L010.html" },
        { "titulo": "Proyecto final: practicum docente", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Práctica", "lecciones": [
        { "titulo": "Intervención en aula real", "archivo": "L012.html" },
        { "titulo": "Proyecto final: informe y defensa", "archivo": "L013.html" }
      ]}
    ]
  }
];