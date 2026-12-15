// ============================================================================
// Open Knowledge - Definición de cursos LING (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ LINGÜÍSTICA Y LITERATURA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "ling-001",
    "cursoId": "LING-001",
    "titulo": "Introducción a la Lingüística",
    "descripcion": "Conceptos fundamentales de la lingüística: fonética, fonología, morfología, sintaxis, semántica, pragmática, adquisición del lenguaje, escritura y variación lingüística.",
    "facultad": "LING",
    "nivel": "L0-L1",
    "color": "#d97706",
    "modulos": [
      { "titulo": "¿Qué es la Lingüística?", "lecciones": [
        { "titulo": "Definición y alcance de la lingüística", "archivo": "L001.html" },
        { "titulo": "Lingüística vs gramática tradicional", "archivo": "L002.html" },
        { "titulo": "El lingüista y su campo de estudio", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Niveles de Análisis Lingüístico", "lecciones": [
        { "titulo": "Fonética y fonología", "archivo": "L005.html" },
        { "titulo": "Morfología y formación de palabras", "archivo": "L006.html" },
        { "titulo": "Sintaxis y estructura de la oración", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Significado y Uso del Lenguaje", "lecciones": [
        { "titulo": "Semántica y pragmática", "archivo": "L009.html" },
        { "titulo": "Análisis del discurso", "archivo": "L010.html" },
        { "titulo": "variación lingüística", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Lenguaje y Sociedad", "lecciones": [
        { "titulo": "Adquisición del lenguaje", "archivo": "L013.html" },
        { "titulo": "Lenguaje, cultura y sociedad", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "ling-002",
    "cursoId": "LING-002",
    "titulo": "Fonética y Fonología",
    "descripcion": "Estudio de los sonidos del lenguaje: articulación, acústica, percepción, fonemas, alófonos, procesos fonológicos y transcripción fonética.",
    "facultad": "LING",
    "nivel": "L1",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Fonética Articulatoria", "lecciones": [
        { "titulo": "El aparato fonador", "archivo": "L001.html" },
        { "titulo": "Clasificación de consonantes", "archivo": "L002.html" },
        { "titulo": "Clasificación de vocales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Fonética Acústica y Auditiva", "lecciones": [
        { "titulo": "Ondas sonoras y espectros", "archivo": "L005.html" },
        { "titulo": "Percepción del habla", "archivo": "L006.html" },
        { "titulo": "Transcripción fonética IPA", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Fonología", "lecciones": [
        { "titulo": "Fonemas y alófonos", "archivo": "L009.html" },
        { "titulo": "Procesos fonológicos", "archivo": "L010.html" },
        { "titulo": "Sílabas y acento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Fonología del Español", "lecciones": [
        { "titulo": "Sistema fonológico del español", "archivo": "L013.html" },
        { "titulo": "Comparación con otros idiomas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ling-003",
    "cursoId": "LING-003",
    "titulo": "Sintaxis y Gramática",
    "descripcion": "Estudio de la estructura de la oración: categorías gramaticales, constituyentes, relaciones sintácticas, transformaciones, diagrama de oración y análisis sintáctico.",
    "facultad": "LING",
    "nivel": "L1-L2",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Categorías Gramaticales", "lecciones": [
        { "titulo": "Sustantivos, verbos y adjetivos", "archivo": "L001.html" },
        { "titulo": "Pronombres, determinantes y preposiciones", "archivo": "L002.html" },
        { "titulo": "Adverbios y conjunciones", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Constituyentes y Árboles", "lecciones": [
        { "titulo": "Grupos sintácticos", "archivo": "L005.html" },
        { "titulo": "Árboles de derivación", "archivo": "L006.html" },
        { "titulo": "Relaciones de dependencia", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis Sintáctico", "lecciones": [
        { "titulo": "Oraciones simples y compuestas", "archivo": "L009.html" },
        { "titulo": "Subordinación y coordinación", "archivo": "L010.html" },
        { "titulo": "Diagrama de oración", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sintaxis del Español", "lecciones": [
        { "titulo": "Particularidades del español", "archivo": "L013.html" },
        { "titulo": "Análisis de textos literarios", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ling-004",
    "cursoId": "LING-004",
    "titulo": "Semántica y Pragmática",
    "descripcion": "Estudio del significado en el lenguaje: significado léxico, composiciónalidad, actos de habla, implicaturas, referencia, contexto y teoría del discurso.",
    "facultad": "LING",
    "nivel": "L2",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Semántica Léxica", "lecciones": [
        { "titulo": "Significado y referencia", "archivo": "L001.html" },
        { "titulo": "Relaciones semánticas", "archivo": "L002.html" },
        { "titulo": "Campos semánticos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Semántica Composicional", "lecciones": [
        { "titulo": "Composición del significado", "archivo": "L005.html" },
        { "titulo": "Verdad y condiciones de verdad", "archivo": "L006.html" },
        { "titulo": "Lógica y lenguaje", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Pragmática", "lecciones": [
        { "titulo": "Actos de habla", "archivo": "L009.html" },
        { "titulo": "Implicaturas conversacionales", "archivo": "L010.html" },
        { "titulo": "Contexto y deixis", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Análisis Semántico-Pragmático", "lecciones": [
        { "titulo": "Análisis de textos", "archivo": "L013.html" },
        { "titulo": "Proyecto: Análisis semántico-pragmático", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ling-005",
    "cursoId": "LING-005",
    "titulo": "Morfología",
    "descripcion": "Estudio de la estructura interna de las palabras: morfemas, procesos de formación de palabras, derivación, composición, flexión y análisis morfológico.",
    "facultad": "LING",
    "nivel": "L2",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Morfemas y Palabras", "lecciones": [
        { "titulo": "Morfemas libres y ligados", "archivo": "L001.html" },
        { "titulo": "Raíces y afijos", "archivo": "L002.html" },
        { "titulo": "Análisis morfológico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Procesos de Formación de Palabras", "lecciones": [
        { "titulo": "Derivación y prefijación", "archivo": "L005.html" },
        { "titulo": "Composición y sustantivación", "archivo": "L006.html" },
        { "titulo": "Conversión y abreviación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Flexión y Categoría Gramatical", "lecciones": [
        { "titulo": "Género, número y persona", "archivo": "L009.html" },
        { "titulo": "Tiempo, modo y aspecto verbal", "archivo": "L010.html" },
        { "titulo": "Paradigmas flexivos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Morfología del Español", "lecciones": [
        { "titulo": "Sistema morfológico del español", "archivo": "L013.html" },
        { "titulo": "Análisis de palabras complejas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ling-006",
    "cursoId": "LING-006",
    "titulo": "Lingüística Aplicada",
    "descripcion": "Aplicación de la lingüística a problemas del mundo real: enseñanza de lenguas, traducción, patología del habla, planificación lingüística y política del lenguaje.",
    "facultad": "LING",
    "nivel": "L2-L3",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Enseñanza de Lenguas", "lecciones": [
        { "titulo": "Métodos de enseñanza de lenguas", "archivo": "L001.html" },
        { "titulo": "Adquisición de segundas lenguas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Traducción e Interpretación", "lecciones": [
        { "titulo": "Procesos de traducción", "archivo": "L004.html" },
        { "titulo": "Traducción asistida por computadora", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Patología y Planificación", "lecciones": [
        { "titulo": "Trastornos del lenguaje y el habla", "archivo": "L007.html" },
        { "titulo": "Planificación lingüística", "archivo": "L008.html" },
        { "titulo": "Política del lenguaje", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Proyecto Aplicado", "lecciones": [
        { "titulo": "Diseño de material didáctico", "archivo": "L011.html" },
        { "titulo": "Proyecto: Aplicación lingüística", "archivo": "L012.html" }
      ]}
    ]
  },
  {
    "id": "ling-007",
    "cursoId": "LING-007",
    "titulo": "Análisis del Discurso",
    "descripcion": "Análisis de textos y conversaciones: estructura del discurso, cohesión, coherencia, géneros discursivos, análisis crítico del discurso y estudio de interacción.",
    "facultad": "LING",
    "nivel": "L3",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Estructura del Discurso", "lecciones": [
        { "titulo": "Cohesión y coherencia", "archivo": "L001.html" },
        { "titulo": "Marcadores discursivos", "archivo": "L002.html" },
        { "titulo": "Estructura narrativa", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Géneros Discursivos", "lecciones": [
        { "titulo": "Discurso académico", "archivo": "L005.html" },
        { "titulo": "Discurso periodístico y publicitario", "archivo": "L006.html" },
        { "titulo": "Discurso literario", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis Crítico", "lecciones": [
        { "titulo": "Análisis crítico del discurso", "archivo": "L009.html" },
        { "titulo": "Ideología y poder en el lenguaje", "archivo": "L010.html" },
        { "titulo": "Análisis de interacción", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Análisis", "lecciones": [
        { "titulo": "Análisis de un corpus de textos", "archivo": "L013.html" },
        { "titulo": "Proyecto: Análisis del discurso", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ling-008",
    "cursoId": "LING-008",
    "titulo": "Sociolingüística",
    "descripcion": "Relación entre lenguaje y sociedad: variación social, dialectos, registros, bilinguismo, cambio lingüístico, actitudes lingüísticas y política lingüística.",
    "facultad": "LING",
    "nivel": "L3",
    "color": "#d97706",
    "modulos": [
      { "titulo": "variación Lingüística", "lecciones": [
        { "titulo": "variación social y regional", "archivo": "L001.html" },
        { "titulo": "Dialectos y acentos", "archivo": "L002.html" },
        { "titulo": "Registros y estilos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Bilinguismo y Contacto", "lecciones": [
        { "titulo": "Bilinguismo y diglosia", "archivo": "L005.html" },
        { "titulo": "Contacto lingüístico", "archivo": "L006.html" },
        { "titulo": "Códigos y cambio de código", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Cambio y Actitudes", "lecciones": [
        { "titulo": "Cambio lingüístico", "archivo": "L009.html" },
        { "titulo": "Actitudes lingüísticas", "archivo": "L010.html" },
        { "titulo": "Estereotipos lingüísticos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Sociolingüístico", "lecciones": [
        { "titulo": "Estudio de variación en una comunidad", "archivo": "L013.html" },
        { "titulo": "Proyecto: Informe sociolingüístico", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ling-009",
    "cursoId": "LING-009",
    "titulo": "Lingüística Computacional",
    "descripcion": "Aplicación de técnicas computacionales al lenguaje natural: procesamiento de lenguaje natural, análisis morfológico automático, etiquetado, parsing y herramientas de corpus.",
    "facultad": "LING",
    "nivel": "L3-L4",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Procesamiento de Lenguaje Natural", "lecciones": [
        { "titulo": "Introducción al PLN", "archivo": "L001.html" },
        { "titulo": "Tokenización y normalización", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Análisis Morfológico y Sintáctico", "lecciones": [
        { "titulo": "Etiquetado de categorías gramaticales", "archivo": "L004.html" },
        { "titulo": "Análisis sintáctico automático", "archivo": "L005.html" },
        { "titulo": "Lematización y stemming", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Corpus y Herramientas", "lecciones": [
        { "titulo": "Construcción de corpus", "archivo": "L008.html" },
        { "titulo": "Búsqueda y concordancias", "archivo": "L009.html" },
        { "titulo": "Herramientas de análisis de corpus", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Computacional", "lecciones": [
        { "titulo": "Análisis de un corpus con herramientas", "archivo": "L012.html" },
        { "titulo": "Proyecto: Lingüística computacional", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "ling-010",
    "cursoId": "LING-010",
    "titulo": "Tesis de Lingüística",
    "descripcion": "Trabajo de investigación de nivel superior en lingüística: problema de investigación, marco teórico, metodología, recopilación de datos, análisis, memoria escrita y defensa ante jurado.",
    "facultad": "LING",
    "nivel": "L4",
    "color": "#d97706",
    "modulos": [
      { "titulo": "Planteamiento del Problema", "lecciones": [
        { "titulo": "Problema de investigación lingüística", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación lingüística", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Análisis y Documentación", "lecciones": [
        { "titulo": "Análisis de datos lingüísticos", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa y Evaluación", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de tesis de lingüística", "archivo": "L013.html" }
      ]}
    ]
  }
];
