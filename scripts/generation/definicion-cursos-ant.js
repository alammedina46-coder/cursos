// ============================================================================
// Open Knowledge - Definición de cursos ANT (10 cursos)
// Facultad: Antropología y Ciencias Sociales Aplicadas | Color: #7c3aed
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ ANTROPOLOGÍA Y CIENCIAS SOCIALES APLICADAS — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "ant-001",
    "cursoId": "ANT-001",
    "titulo": "Introducción a la Antropología",
    "descripcion": "Fundamentos de la antropología: concepto de cultura, evolución humana, diversidad cultural, métodos de investigación etnográfica y antropología aplicada. Curso de nivel L0 para personas sin conocimientos previos.",
    "facultad": "ANT",
    "nivel": "L0-L1",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "¿Qué es la Antropología?", "lecciones": [
        { "titulo": "Definición y alcance de la antropología", "archivo": "L001.html" },
        { "titulo": "Las cuatro ramas de la antropología", "archivo": "L002.html" },
        { "titulo": "Historia del pensamiento antropológico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "El Concepto de Cultura", "lecciones": [
        { "titulo": "Definiciones de cultura", "archivo": "L005.html" },
        { "titulo": "Características de la cultura", "archivo": "L006.html" },
        { "titulo": "Diversidad cultural y relativismo cultural", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Evolución Humana", "lecciones": [
        { "titulo": "Orígenes del ser humano", "archivo": "L009.html" },
        { "titulo": "Hominización y desarrollo", "archivo": "L010.html" },
        { "titulo": "Dispersión humana por el planeta", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Métodos Etnográficos", "lecciones": [
        { "titulo": "Observación participante", "archivo": "L013.html" },
        { "titulo": "Entrevistas y trabajo de campo", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "ant-002",
    "cursoId": "ANT-002",
    "titulo": "Antropología Cultural",
    "descripcion": "Estudio de las culturas humanas: sistemas de parentesco, organización social, religión, rituales, arte, simbolismo y prácticas culturales en diferentes sociedades.",
    "facultad": "ANT",
    "nivel": "L1",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Parentesco y Familia", "lecciones": [
        { "titulo": "Sistemas de parentesco", "archivo": "L001.html" },
        { "titulo": "Matrimonio y alianzas", "archivo": "L002.html" },
        { "titulo": "Organización doméstica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Organización Social", "lecciones": [
        { "titulo": "Bandas, tribus y jefaturas", "archivo": "L005.html" },
        { "titulo": "Estratificación social", "archivo": "L006.html" },
        { "titulo": "Poder y autoridad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Religión y Simbolismo", "lecciones": [
        { "titulo": "Rituales y ceremonias", "archivo": "L009.html" },
        { "titulo": "Mitología y cosmovisión", "archivo": "L010.html" },
        { "titulo": "Simbolismo cultural", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Arte y Expresión", "lecciones": [
        { "titulo": "Expresiones artísticas culturales", "archivo": "L013.html" },
        { "titulo": "Música, danza y oralidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-003",
    "cursoId": "ANT-003",
    "titulo": "Antropología Física y Evolución Humana",
    "descripcion": "Estudio biológico del ser humano: evolución, genética de poblaciones, adaptación humana, osteología forense y primatología.",
    "facultad": "ANT",
    "nivel": "L1-L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Evolución Humana", "lecciones": [
        { "titulo": "Registros fósiles y homínidos", "archivo": "L001.html" },
        { "titulo": "Adaptaciones evolutivas", "archivo": "L002.html" },
        { "titulo": "Diversidad biológica humana", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Genética de Poblaciones", "lecciones": [
        { "titulo": "Variabilidad genética humana", "archivo": "L005.html" },
        { "titulo": "Adaptación al ambiente", "archivo": "L006.html" },
        { "titulo": "Poblaciones humanas históricas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Osteología y Primatología", "lecciones": [
        { "titulo": "Anatomía ósea humana", "archivo": "L009.html" },
        { "titulo": "Primates no humanos", "archivo": "L010.html" },
        { "titulo": "Osteología forense", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones", "lecciones": [
        { "titulo": "Antropología forense", "archivo": "L013.html" },
        { "titulo": "Bioarqueología", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-004",
    "cursoId": "ANT-004",
    "titulo": "Arqueología y Patrimonio Cultural",
    "descripcion": "Métodos arqueológicos: excavación, datación, análisis de materiales, gestión del patrimonio y conservación de sitios arqueológicos.",
    "facultad": "ANT",
    "nivel": "L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Métodos Arqueológicos", "lecciones": [
        { "titulo": "Prospección y excavación", "archivo": "L001.html" },
        { "titulo": "Estratigrafía arqueológica", "archivo": "L002.html" },
        { "titulo": "Registro y documentación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Datación y Análisis", "lecciones": [
        { "titulo": "Métodos de datación relativa", "archivo": "L005.html" },
        { "titulo": "Métodos de datación absoluta", "archivo": "L006.html" },
        { "titulo": "Análisis de materiales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Patrimonio Cultural", "lecciones": [
        { "titulo": "Gestión del patrimonio", "archivo": "L009.html" },
        { "titulo": "Conservación de sitios", "archivo": "L010.html" },
        { "titulo": "Legislación patrimonial", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Arqueología Pública", "lecciones": [
        { "titulo": "Divulgación arqueológica", "archivo": "L013.html" },
        { "titulo": "Arqueología y comunidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-005",
    "cursoId": "ANT-005",
    "titulo": "Antropología Aplicada y Desarrollo",
    "descripcion": "Aplicación de la antropología en problemas contemporáneos: desarrollo sostenible, salud, educación, migración, conflictos y políticas públicas.",
    "facultad": "ANT",
    "nivel": "L2-L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Antropología del Desarrollo", "lecciones": [
        { "titulo": "Desarrollo y cultura", "archivo": "L001.html" },
        { "titulo": "Proyectos de desarrollo sostenible", "archivo": "L002.html" },
        { "titulo": "Impacto cultural del desarrollo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Salud y Medicina", "lecciones": [
        { "titulo": "Antropología de la salud", "archivo": "L005.html" },
        { "titulo": "Sistemas médicos tradicionales", "archivo": "L006.html" },
        { "titulo": "Salud pública y cultura", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Migración y Conflicto", "lecciones": [
        { "titulo": "Migraciones humanas", "archivo": "L009.html" },
        { "titulo": "Conflictos sociales y culturales", "archivo": "L010.html" },
        { "titulo": "Resolución de conflictos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Políticas Públicas", "lecciones": [
        { "titulo": "Antropología y política", "archivo": "L013.html" },
        { "titulo": "Diseño de políticas culturales", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-006",
    "cursoId": "ANT-006",
    "titulo": "Lenguaje y Cultura",
    "descripcion": "Antropología lingüística: relación entre lenguaje y pensamiento, diversidad lingüística, sociolingüística, lenguaje y poder, revitalización de lenguas.",
    "facultad": "ANT",
    "nivel": "L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Antropología Lingüística", "lecciones": [
        { "titulo": "Lenguaje y pensamiento", "archivo": "L001.html" },
        { "titulo": "Diversidad lingüística mundial", "archivo": "L002.html" },
        { "titulo": "Sociolingüística básica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Lenguaje y Poder", "lecciones": [
        { "titulo": "Discurso y poder", "archivo": "L005.html" },
        { "titulo": "Lengua y desigualdad", "archivo": "L006.html" },
        { "titulo": "Políticas lingüísticas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Revitalización de Lenguas", "lecciones": [
        { "titulo": "Lenguas en peligro", "archivo": "L009.html" },
        { "titulo": "Programas de revitalización", "archivo": "L010.html" },
        { "titulo": "Educación bilingüe", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Comunicación No Verbal", "lecciones": [
        { "titulo": "Kinesia y proxémica", "archivo": "L013.html" },
        { "titulo": "Comunicación gestual", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-007",
    "cursoId": "ANT-007",
    "titulo": "Antropología Urbana",
    "descripcion": "Estudio de la vida urbana: ciudades, barrios, informalidad, movilidad, gentrificación y culturas urbanas contemporáneas.",
    "facultad": "ANT",
    "nivel": "L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "La Ciudad como Espacio Cultural", "lecciones": [
        { "titulo": "Urbanismo y cultura", "archivo": "L001.html" },
        { "titulo": "Barrios y comunidades urbanas", "archivo": "L002.html" },
        { "titulo": "Espacio público y privado", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Informalidad y Economías Urbanas", "lecciones": [
        { "titulo": "Economía informal", "archivo": "L005.html" },
        { "titulo": "Comercio callejero", "archivo": "L006.html" },
        { "titulo": "Trabajo urbano", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Gentrificación y Desplazamiento", "lecciones": [
        { "titulo": "Procesos de gentrificación", "archivo": "L009.html" },
        { "titulo": "Desplazamiento poblacional", "archivo": "L010.html" },
        { "titulo": "Resistencia urbana", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Culturas Urbanas", "lecciones": [
        { "titulo": "Subculturas urbanas", "archivo": "L013.html" },
        { "titulo": "Cultura digital urbana", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-008",
    "cursoId": "ANT-008",
    "titulo": "Antropología del Alimento",
    "descripcion": "Estudio de las prácticas alimentarias: producción, consumo, rituales alimentarios, seguridad alimentaria y sistemas de comida en diferentes culturas.",
    "facultad": "ANT",
    "nivel": "L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Cultura Alimentaria", "lecciones": [
        { "titulo": "Comida y cultura", "archivo": "L001.html" },
        { "titulo": "Sistemas alimentarios", "archivo": "L002.html" },
        { "titulo": "Rituales de comida", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Producción y Consumo", "lecciones": [
        { "titulo": "Producción de alimentos", "archivo": "L005.html" },
        { "titulo": "Consumo y mercados", "archivo": "L006.html" },
        { "titulo": "Seguridad alimentaria", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Comida e Identidad", "lecciones": [
        { "titulo": "Gastronomía e identidad", "archivo": "L009.html" },
        { "titulo": "Comida y migración", "archivo": "L010.html" },
        { "titulo": "Cocina tradicional", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistemas Alimentarios", "lecciones": [
        { "titulo": "Alternativas alimentarias", "archivo": "L013.html" },
        { "titulo": "Futuro de la alimentación", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-009",
    "cursoId": "ANT-009",
    "titulo": "Antropología de los Medios y Tecnología",
    "descripcion": "Estudio de los medios de comunicación y tecnología desde la antropología: cultura digital, redes sociales, consumo de medios y tecnologías emergentes.",
    "facultad": "ANT",
    "nivel": "L3-L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Medios y Cultura", "lecciones": [
        { "titulo": "Antropología de los medios", "archivo": "L001.html" },
        { "titulo": "Consumo de medios", "archivo": "L002.html" },
        { "titulo": "Producción cultural mediática", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cultura Digital", "lecciones": [
        { "titulo": "Redes sociales y cultura", "archivo": "L005.html" },
        { "titulo": "Comunidades en línea", "archivo": "L006.html" },
        { "titulo": "Identidad digital", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Tecnología y Sociedad", "lecciones": [
        { "titulo": "Tecnologías emergentes", "archivo": "L009.html" },
        { "titulo": "Tecnología y poder", "archivo": "L010.html" },
        { "titulo": "Innovación cultural", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Futuro Digital", "lecciones": [
        { "titulo": "Sociedades digitales", "archivo": "L013.html" },
        { "titulo": "Antropología del futuro", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "ant-010",
    "cursoId": "ANT-010",
    "titulo": "Proyecto de Investigación Antropológica",
    "descripcion": "Desarrollo de un proyecto de investigación antropológica integral: diseño, trabajo de campo, análisis etnográfico y presentación de resultados.",
    "facultad": "ANT",
    "nivel": "L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Diseño de Investigación", "lecciones": [
        { "titulo": "Planteamiento del problema", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Metodología etnográfica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Trabajo de Campo", "lecciones": [
        { "titulo": "Entrada al campo", "archivo": "L005.html" },
        { "titulo": "Recolección de datos", "archivo": "L006.html" },
        { "titulo": "Diarios de campo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis Etnográfico", "lecciones": [
        { "titulo": "Análisis de datos etnográficos", "archivo": "L009.html" },
        { "titulo": "Codificación cualitativa", "archivo": "L010.html" },
        { "titulo": "Interpretación cultural", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación de Resultados", "lecciones": [
        { "titulo": "Informe etnográfico", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto", "archivo": "L014.html" }
      ]}
    ]
  }
];