// ============================================================================
// Open Knowledge - Definición de cursos PSY (10 cursos)
// Facultad: Psicología Clínica y Salud Mental | Color: #be185d
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ PSICOLOGÍA CLÍNICA Y SALUD MENTAL — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "psy-001",
    "cursoId": "PSY-001",
    "titulo": "Introducción a la Psicología Clínica",
    "descripcion": "Fundamentos de la psicología clínica: historia, escuelas, evaluación, diagnóstico, intervención y ética profesional.",
    "facultad": "PSY",
    "nivel": "L0-L1",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Fundamentos de la Psicología Clínica", "lecciones": [
        { "titulo": "¿Qué es la psicología clínica?", "archivo": "L001.html" },
        { "titulo": "Historia y evolución de la psicología clínica", "archivo": "L002.html" },
        { "titulo": "Escuelas y corrientes principales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Evaluación Psicológica", "lecciones": [
        { "titulo": "Entrevista clínica y anamnesis", "archivo": "L005.html" },
        { "titulo": "Pruebas y cuestionarios psicológicos", "archivo": "L006.html" },
        { "titulo": "Observación y registro de conducta", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Diagnóstico Clínico", "lecciones": [
        { "titulo": "Clasificación de trastornos (DSM, CIE)", "archivo": "L009.html" },
        { "titulo": "Formulación de diagnóstico", "archivo": "L010.html" },
        { "titulo": "Diagnóstico diferencial", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ética y Deontología", "lecciones": [
        { "titulo": "Código de ética del psicólogo", "archivo": "L013.html" },
        { "titulo": "Confidencialidad y límites profesionales", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "psy-002",
    "cursoId": "PSY-002",
    "titulo": "Trastornos de Ansiedad y Depresión",
    "descripcion": "Estudio de los trastornos de ansiedad y del estado de ánimo: características, evaluación, intervenciones basadas en evidencia y prevención.",
    "facultad": "PSY",
    "nivel": "L1",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Trastornos de Ansiedad", "lecciones": [
        { "titulo": "Trastorno de ansiedad generalizada", "archivo": "L001.html" },
        { "titulo": "Trastorno de pánico y agorafobia", "archivo": "L002.html" },
        { "titulo": "Fobias específicas y sociales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Trastornos del Estado de Ánimo", "lecciones": [
        { "titulo": "Trastorno depresivo mayor", "archivo": "L005.html" },
        { "titulo": "Trastorno distímico", "archivo": "L006.html" },
        { "titulo": "Trastorno bipolar", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Intervención Basada en Evidencia", "lecciones": [
        { "titulo": "Terapia cognitivo-conductual", "archivo": "L009.html" },
        { "titulo": "Activación conductual y exposición", "archivo": "L010.html" },
        { "titulo": "Técnicas de relajación y afrontamiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Prevención y Autocuidado", "lecciones": [
        { "titulo": "Prevención de recaídas", "archivo": "L013.html" },
        { "titulo": "Autocuidado del terapeuta", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-003",
    "cursoId": "PSY-003",
    "titulo": "Psicología del Desarrollo",
    "descripcion": "Desarrollo humano a lo largo del ciclo vital: infancia, niñez, adolescencia, adultez y vejez, y sus hitos evolutivos.",
    "facultad": "PSY",
    "nivel": "L1-L2",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Desarrollo en la Infancia", "lecciones": [
        { "titulo": "Desarrollo prenatal y neonatal", "archivo": "L001.html" },
        { "titulo": "Desarrollo cognitivo en la infancia", "archivo": "L002.html" },
        { "titulo": "Desarrollo socioemocional temprano", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Adolescencia y Juventud", "lecciones": [
        { "titulo": "Cambios físicos y cognitivos en la adolescencia", "archivo": "L005.html" },
        { "titulo": "Identidad y relaciones de pares", "archivo": "L006.html" },
        { "titulo": "Desafíos de la juventud", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Adultez y Vejez", "lecciones": [
        { "titulo": "Desarrollo en la adultez temprana y media", "archivo": "L009.html" },
        { "titulo": "Envejecimiento saludable", "archivo": "L010.html" },
        { "titulo": "Salud mental en la vejez", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Factores del Desarrollo", "lecciones": [
        { "titulo": "Factores biológicos y ambientales", "archivo": "L013.html" },
        { "titulo": "Contexto familiar y cultural", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-004",
    "cursoId": "PSY-004",
    "titulo": "Terapia Cognitivo-Conductual",
    "descripcion": "Modelo cognitivo-conductual: técnicas, estrategias, aplicaciones en trastornos comunes y estructura de la intervención.",
    "facultad": "PSY",
    "nivel": "L2",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Modelo Cognitivo-Conductual", "lecciones": [
        { "titulo": "Fundamentos teóricos de la TCC", "archivo": "L001.html" },
        { "titulo": "Modelo cognitivo de Beck", "archivo": "L002.html" },
        { "titulo": "Condicionamiento clásico y operante", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Técnicas Cognitivas", "lecciones": [
        { "titulo": "Identificación de pensamientos automáticos", "archivo": "L005.html" },
        { "titulo": "Reestructuración cognitiva", "archivo": "L006.html" },
        { "titulo": "Esquemas y creencias centrales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Técnicas Conductuales", "lecciones": [
        { "titulo": "Activación conductual", "archivo": "L009.html" },
        { "titulo": "Exposición sistemática", "archivo": "L010.html" },
        { "titulo": "Entrenamiento en habilidades sociales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Clínicas", "lecciones": [
        { "titulo": "TCC en ansiedad y depresión", "archivo": "L013.html" },
        { "titulo": "TCC en otros trastornos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-005",
    "cursoId": "PSY-005",
    "titulo": "Psicología de la Salud",
    "descripcion": "Relación entre factores psicológicos y salud física: estrés, adherencia al tratamiento, promoción de hábitos saludables y enfermedad crónica.",
    "facultad": "PSY",
    "nivel": "L2-L3",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Fundamentos de la Psicología de la Salud", "lecciones": [
        { "titulo": "¿Qué es la psicología de la salud?", "archivo": "L001.html" },
        { "titulo": "Modelo biopsicosocial de la salud", "archivo": "L002.html" },
        { "titulo": "Relación mente-cuerpo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estrés y Salud", "lecciones": [
        { "titulo": "Estrés agudo y crónico", "archivo": "L005.html" },
        { "titulo": "Efectos del estrés en la salud", "archivo": "L006.html" },
        { "titulo": "Estrategias de afrontamiento del estrés", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Hábitos y Enfermedad", "lecciones": [
        { "titulo": "Adherencia al tratamiento médico", "archivo": "L009.html" },
        { "titulo": "Promoción de hábitos saludables", "archivo": "L010.html" },
        { "titulo": "Prevención de enfermedades crónicas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Paciente y Sistema de Salud", "lecciones": [
        { "titulo": "Comunicación médico-paciente", "archivo": "L013.html" },
        { "titulo": "Psicología en entornos hospitalarios", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-006",
    "cursoId": "PSY-006",
    "titulo": "Psicoterapia de Pareja y Familia",
    "descripcion": "Intervención terapéutica en sistemas de pareja y familia: evaluación, comunicación, conflictos y técnicas sistémicas.",
    "facultad": "PSY",
    "nivel": "L3",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Sistemas de Pareja y Familia", "lecciones": [
        { "titulo": "Teoría de sistemas familiares", "archivo": "L001.html" },
        { "titulo": "Ciclo vital familiar", "archivo": "L002.html" },
        { "titulo": "Funciones y roles familiares", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Evaluación Sistémica", "lecciones": [
        { "titulo": "Genograma y ecomapa", "archivo": "L005.html" },
        { "titulo": "Entrevista familiar", "archivo": "L006.html" },
        { "titulo": "Diagnóstico sistémico", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Intervención de Pareja", "lecciones": [
        { "titulo": "Comunicación de pareja", "archivo": "L009.html" },
        { "titulo": "Resolución de conflictos de pareja", "archivo": "L010.html" },
        { "titulo": "Intimidad y sexualidad de pareja", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Terapia Familiar", "lecciones": [
        { "titulo": "Técnicas de terapia familiar", "archivo": "L013.html" },
        { "titulo": "Terapia de pareja en la práctica", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-007",
    "cursoId": "PSY-007",
    "titulo": "Psicología del Trauma y Estrés Postraumático",
    "descripcion": "Trastorno de estrés postraumático, trauma complejo, intervenciones basadas en evidencia y abordaje terapéutico del trauma.",
    "facultad": "PSY",
    "nivel": "L3",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Fundamentos del Trauma", "lecciones": [
        { "titulo": "¿Qué es el trauma psicológico?", "archivo": "L001.html" },
        { "titulo": "Tipos de trauma (agudo, crónico, complejo)", "archivo": "L002.html" },
        { "titulo": "Respuesta al estrés traumático", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "TEPT y Trastornos Relacionados", "lecciones": [
        { "titulo": "Trastorno de estrés postraumático", "archivo": "L005.html" },
        { "titulo": "Trastorno de estrés agudo", "archivo": "L006.html" },
        { "titulo": "Trastorno de adaptación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Intervención en Trauma", "lecciones": [
        { "titulo": "Desensibilización y reprocesamiento (EMDR)", "archivo": "L009.html" },
        { "titulo": "Terapia de exposición prolongada", "archivo": "L010.html" },
        { "titulo": "Estabilización y regulación emocional", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Prevención y Resiliencia", "lecciones": [
        { "titulo": "Prevención del trauma secundario", "archivo": "L013.html" },
        { "titulo": "Resiliencia y crecimiento postraumático", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-008",
    "cursoId": "PSY-008",
    "titulo": "Neuropsicología Clínica",
    "descripcion": "Relación entre cerebro y conducta: funciones neuropsicológicas, evaluación, rehabilitación y trastornos neurológicos.",
    "facultad": "PSY",
    "nivel": "L3-L4",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Fundamentos de Neuropsicología", "lecciones": [
        { "titulo": "¿Qué es la neuropsicología clínica?", "archivo": "L001.html" },
        { "titulo": "Anatomía y funciones cerebrales", "archivo": "L002.html" },
        { "titulo": "Plasticidad neuronal", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Funciones Neuropsicológicas", "lecciones": [
        { "titulo": "Memoria y aprendizaje", "archivo": "L005.html" },
        { "titulo": "Atención y funciones ejecutivas", "archivo": "L006.html" },
        { "titulo": "Lenguaje y praxias", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Evaluación y Rehabilitación", "lecciones": [
        { "titulo": "Pruebas neuropsicológicas", "archivo": "L009.html" },
        { "titulo": "Rehabilitación cognitiva", "archivo": "L010.html" },
        { "titulo": "Trastornos neurológicos comunes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Clínicas", "lecciones": [
        { "titulo": "Daño cerebral adquirido", "archivo": "L013.html" },
        { "titulo": "Enfermedades neurodegenerativas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "psy-009",
    "cursoId": "PSY-009",
    "titulo": "Proyecto Clínico de Psicología",
    "descripcion": "Desarrollo de un caso clínico psicológico integral: evaluación, formulación, intervención, seguimiento y cierre terapéutico.",
    "facultad": "PSY",
    "nivel": "L3-L4",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Evaluación del Caso", "lecciones": [
        { "titulo": "Selección y presentación del caso", "archivo": "L001.html" },
        { "titulo": "Recopilación de información clínica", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Formulación e Intervención", "lecciones": [
        { "titulo": "Formulación de caso", "archivo": "L004.html" },
        { "titulo": "Plan de intervención", "archivo": "L005.html" },
        { "titulo": "Técnicas terapéuticas aplicadas", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Seguimiento y Cierre", "lecciones": [
        { "titulo": "Monitoreo del progreso", "archivo": "L008.html" },
        { "titulo": "Ajustes del plan terapéutico", "archivo": "L009.html" },
        { "titulo": "Cierre y seguimiento", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Informe Clínico Final", "lecciones": [
        { "titulo": "Informe de intervención psicológica", "archivo": "L012.html" },
        { "titulo": "Presentación del caso clínico", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "psy-010",
    "cursoId": "PSY-010",
    "titulo": "Tesis de Psicología Clínica",
    "descripcion": "Trabajo de investigación de nivel superior en psicología clínica: diseño, recolección de datos, análisis y defensa ante jurado.",
    "facultad": "PSY",
    "nivel": "L4",
    "color": "#be185d",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema de investigación psicológica", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica psicológica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación clínica", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de datos psicológicos", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de psicología clínica", "archivo": "L013.html" }
      ]}
    ]
  }
];