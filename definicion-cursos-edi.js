// ============================================================================
// Open Knowledge - Definición de cursos EDI (10 cursos)
// Facultad: Educación Inicial y Pedagogía | Color: #059669
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ EDUCACIÓN INICIAL Y PEDAGOGÍA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "edi-001",
    "cursoId": "EDI-001",
    "titulo": "Desarrollo Infantil 0-6 Años",
    "descripcion": "Etapas del desarrollo infantil temprano: físico, cognitivo, emocional y social, y cómo apoyar el crecimiento saludable en la primera infancia.",
    "facultad": "EDI",
    "nivel": "L0-L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos del Desarrollo Infantil", "lecciones": [
        { "titulo": "¿Qué es el desarrollo infantil temprano?", "archivo": "L001.html" },
        { "titulo": "Teorías del desarrollo (Piaget, Vygotsky, Erikson)", "archivo": "L002.html" },
        { "titulo": "Factores que influyen en el desarrollo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Desarrollo Físico y Motor", "lecciones": [
        { "titulo": "Crecimiento y desarrollo motriz grueso", "archivo": "L005.html" },
        { "titulo": "Desarrollo motriz fino", "archivo": "L006.html" },
        { "titulo": "Salud y nutrición infantil", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Desarrollo Cognitivo y Lenguaje", "lecciones": [
        { "titulo": "Desarrollo cognitivo en la primera infancia", "archivo": "L009.html" },
        { "titulo": "Adquisición del lenguaje", "archivo": "L010.html" },
        { "titulo": "Juego y aprendizaje", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Desarrollo Emocional y Social", "lecciones": [
        { "titulo": "Apego y relaciones emocionales", "archivo": "L013.html" },
        { "titulo": "Desarrollo de la autonomía y la identidad", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "edi-002",
    "cursoId": "EDI-002",
    "titulo": "Métodos de Enseñanza Inicial",
    "descripcion": "Estrategias pedagógicas para la educación inicial: juego, proyectos, corners, rutinas y planificación de actividades para niños pequeños.",
    "facultad": "EDI",
    "nivel": "L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Pedagogía de la Educación Inicial", "lecciones": [
        { "titulo": "¿Qué es la educación inicial?", "archivo": "L001.html" },
        { "titulo": "Principios pedagógicos para la primera infancia", "archivo": "L002.html" },
        { "titulo": "El docente como facilitador", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estrategias Basadas en el Juego", "lecciones": [
        { "titulo": "El juego como medio de aprendizaje", "archivo": "L005.html" },
        { "titulo": "Juegos simbólicos y de reglas", "archivo": "L006.html" },
        { "titulo": "Corners y espacios de aprendizaje", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Planificación de Actividades", "lecciones": [
        { "titulo": "Planificación por proyectos en educación inicial", "archivo": "L009.html" },
        { "titulo": "Rutinas y transición en el aula", "archivo": "L010.html" },
        { "titulo": "Evaluación formativa en la primera infancia", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Recursos Didácticos", "lecciones": [
        { "titulo": "Materiales y recursos para educación inicial", "archivo": "L013.html" },
        { "titulo": "Tecnología educativa en la primera infancia", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-003",
    "cursoId": "EDI-003",
    "titulo": "Psicopedagogía de la Primera Infancia",
    "descripcion": "Aplicación de la psicología a la educación temprana: detección de necesidades, intervención temprana y apoyo a la diversidad en el aula.",
    "facultad": "EDI",
    "nivel": "L1-L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de Psicopedagogía", "lecciones": [
        { "titulo": "¿Qué es la psicopedagogía?", "archivo": "L001.html" },
        { "titulo": "Relación entre psicología y educación", "archivo": "L002.html" },
        { "titulo": "Objetivos y funciones del psicopedagogo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Detección de Necesidades", "lecciones": [
        { "titulo": "Observación y detección temprana", "archivo": "L005.html" },
        { "titulo": "Señales de alerta en el desarrollo", "archivo": "L006.html" },
        { "titulo": "Derivación y trabajo en equipo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Intervención y Apoyo", "lecciones": [
        { "titulo": "Intervención psicopedagógica en el aula", "archivo": "L009.html" },
        { "titulo": "Apoyo a la diversidad y la inclusión", "archivo": "L010.html" },
        { "titulo": "Estrategias para dificultades de aprendizaje", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Familia y Escuela", "lecciones": [
        { "titulo": "Trabajo con familias en educación inicial", "archivo": "L013.html" },
        { "titulo": "Transición de la familia a la escuela", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-004",
    "cursoId": "EDI-004",
    "titulo": "Educación Artística y Expresiva",
    "descripcion": "Arte, música, movimiento y expresión corporal en la primera infancia: actividades creativas, desarrollo sensorial y expresión emocional.",
    "facultad": "EDI",
    "nivel": "L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Arte Visual en la Primera Infancia", "lecciones": [
        { "titulo": "El arte como lenguaje infantil", "archivo": "L001.html" },
        { "titulo": "Pintura, dibujo y modelado", "archivo": "L002.html" },
        { "titulo": "Exposición y apreciación artística", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Música y Movimiento", "lecciones": [
        { "titulo": "Música para la primera infancia", "archivo": "L005.html" },
        { "titulo": "Ritmo, canción y danza", "archivo": "L006.html" },
        { "titulo": "Expresión corporal y movimiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Teatro y Narración", "lecciones": [
        { "titulo": "Juegos dramáticos y de roles", "archivo": "L009.html" },
        { "titulo": "Cuentacuentos y narración oral", "archivo": "L010.html" },
        { "titulo": "Títeres y marionetas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Expresivo", "lecciones": [
        { "titulo": "Planificación de actividad artística", "archivo": "L013.html" },
        { "titulo": "Proyecto: Muestra artística infantil", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-005",
    "cursoId": "EDI-005",
    "titulo": "Lectoescritura Temprana",
    "descripcion": "Enfoques para la iniciación a la lectura y escritura: conciencia fonológica, alfabeto, cuentos, ambiente letrado y estrategias de enseñanza.",
    "facultad": "EDI",
    "nivel": "L2-L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de la Lectoescritura", "lecciones": [
        { "titulo": "¿Qué es la lectoescritura temprana?", "archivo": "L001.html" },
        { "titulo": "Conciencia fonológica y fonémica", "archivo": "L002.html" },
        { "titulo": "Etapas del desarrollo lector y escritor", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estrategias de Enseñanza", "lecciones": [
        { "titulo": "El alfabeto y los sonidos de las letras", "archivo": "L005.html" },
        { "titulo": "Palabras y frases simples", "archivo": "L006.html" },
        { "titulo": "Cuentos y lectura compartida", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ambiente Letrado", "lecciones": [
        { "titulo": "Rincón de lectura y materiales", "archivo": "L009.html" },
        { "titulo": "Escritura funcional en el aula", "archivo": "L010.html" },
        { "titulo": "Familia y lectura en el hogar", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Evaluación y Apoyo", "lecciones": [
        { "titulo": "Evaluación del proceso lector y escritor", "archivo": "L013.html" },
        { "titulo": "Apoyo a niños con dificultades", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-006",
    "cursoId": "EDI-006",
    "titulo": "Educación Inclusiva en la Primera Infancia",
    "descripcion": "Estrategias para atender la diversidad en el aula inicial: discapacidad, diversidad cultural, diseño universal de aprendizaje y equidad.",
    "facultad": "EDI",
    "nivel": "L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de la Educación Inclusiva", "lecciones": [
        { "titulo": "¿Qué es la educación inclusiva?", "archivo": "L001.html" },
        { "titulo": "Derechos del niño y equidad educativa", "archivo": "L002.html" },
        { "titulo": "Barreras para el aprendizaje y la participación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño Universal de Aprendizaje", "lecciones": [
        { "titulo": "Principios del DUA", "archivo": "L005.html" },
        { "titulo": "Representación múltiple de contenidos", "archivo": "L006.html" },
        { "titulo": "Expresión y acción múltiple", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Atención a la Diversidad", "lecciones": [
        { "titulo": "Niños con discapacidad en el aula inicial", "archivo": "L009.html" },
        { "titulo": "Diversidad cultural y lingüística", "archivo": "L010.html" },
        { "titulo": "Altas capacidades y talentos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Inclusivo", "lecciones": [
        { "titulo": "Planificación de actividad inclusiva", "archivo": "L013.html" },
        { "titulo": "Proyecto: Aula inclusiva", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-007",
    "cursoId": "EDI-007",
    "titulo": "Educación Emocional en la Primera Infancia",
    "descripcion": "Desarrollo de la inteligencia emocional en niños pequeños: reconocimiento de emociones, autorregulación, empatía y habilidades socioemocionales.",
    "facultad": "EDI",
    "nivel": "L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de la Educación Emocional", "lecciones": [
        { "titulo": "¿Qué es la educación emocional?", "archivo": "L001.html" },
        { "titulo": "Inteligencia emocional en la infancia", "archivo": "L002.html" },
        { "titulo": "Desarrollo de la conciencia emocional", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Reconocimiento de Emociones", "lecciones": [
        { "titulo": "Emociones básicas en los niños", "archivo": "L005.html" },
        { "titulo": "Expresión y nombramiento de sentimientos", "archivo": "L006.html" },
        { "titulo": "Empatía y comprensión de otros", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Autorregulación y Habilidades Sociales", "lecciones": [
        { "titulo": "Gestión de emociones intensas", "archivo": "L009.html" },
        { "titulo": "Resolución de conflictos infantiles", "archivo": "L010.html" },
        { "titulo": "Habilidades sociales y amistad", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Emocional", "lecciones": [
        { "titulo": "Planificación de actividad emocional", "archivo": "L013.html" },
        { "titulo": "Proyecto: Rincón de las emociones", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-008",
    "cursoId": "EDI-008",
    "titulo": "Pedagogía del Juego y el Aprendizaje Activo",
    "descripcion": "El juego como eje central del aprendizaje: tipos de juego, juego libre y dirigido, aprendizaje activo y construcción del conocimiento en la infancia.",
    "facultad": "EDI",
    "nivel": "L3-L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "El Juego como Aprendizaje", "lecciones": [
        { "titulo": "Teorías del juego en la educación", "archivo": "L001.html" },
        { "titulo": "Tipos de juego y sus funciones", "archivo": "L002.html" },
        { "titulo": "El juego libre y el juego dirigido", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Aprendizaje Activo", "lecciones": [
        { "titulo": "Principios del aprendizaje activo", "archivo": "L005.html" },
        { "titulo": "Aprendizaje por descubrimiento", "archivo": "L006.html" },
        { "titulo": "Aprendizaje basado en proyectos (PBL) infantil", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "El Docente en el Juego", "lecciones": [
        { "titulo": "Rol del adulto en el juego del niño", "archivo": "L009.html" },
        { "titulo": "Intervención y acompañamiento lúdico", "archivo": "L010.html" },
        { "titulo": "Evaluación del aprendizaje a través del juego", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Lúdico", "lecciones": [
        { "titulo": "Diseño de experiencia de juego educativo", "archivo": "L013.html" },
        { "titulo": "Proyecto: Jornada lúdica educativa", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "edi-009",
    "cursoId": "EDI-009",
    "titulo": "Proyecto Educativo Inicial Integrador",
    "descripcion": "Desarrollo de un proyecto educativo para la primera infancia: planificación, materiales, implementación, evaluación y presentación.",
    "facultad": "EDI",
    "nivel": "L3-L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Diseño del Proyecto", "lecciones": [
        { "titulo": "Selección del tema educativo", "archivo": "L001.html" },
        { "titulo": "Objetivos y actividades del proyecto", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Materiales y Recursos", "lecciones": [
        { "titulo": "Creación de materiales didácticos", "archivo": "L004.html" },
        { "titulo": "Organización del espacio y tiempo", "archivo": "L005.html" },
        { "titulo": "Implementación en el aula", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Evaluación y Cierre", "lecciones": [
        { "titulo": "Evaluación del proyecto educativo", "archivo": "L008.html" },
        { "titulo": "Informe y reflexión", "archivo": "L009.html" },
        { "titulo": "Presentación ante la comunidad educativa", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación Final", "lecciones": [
        { "titulo": "Defensa del proyecto educativo", "archivo": "L012.html" },
        { "titulo": "Proyecto: Unidad didáctica completa", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "edi-010",
    "cursoId": "EDI-010",
    "titulo": "Tesis de Educación Inicial",
    "descripcion": "Trabajo de investigación de nivel superior en educación inicial: problema, marco teórico, metodología, datos, análisis y defensa ante jurado.",
    "facultad": "EDI",
    "nivel": "L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema de investigación en educación inicial", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica pedagógica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación educativa", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de resultados educativos", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de educación inicial", "archivo": "L013.html" }
      ]}
    ]
  }
];