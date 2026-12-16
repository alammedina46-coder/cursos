// ============================================================================
// Open Knowledge - Definición de cursos MSC (10 cursos)
// Facultad: Ciencia de Materiales y Nanotecnología | Color: #7c3aed
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIENCIA DE MATERIALES Y NANOTECNOLOGÍA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "msc-001",
    "cursoId": "MSC-001",
    "titulo": "Introducción a la Ciencia de Materiales",
    "descripcion": "Fundamentos de la ciencia de materiales: estructura, propiedades, clasificación, procesamiento y relación estructura-propiedad-procesamiento-performance.",
    "facultad": "MSC",
    "nivel": "L0-L1",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Fundamentos de la Ciencia de Materiales", "lecciones": [
        { "titulo": "¿Qué es la ciencia de materiales?", "archivo": "L001.html" },
        { "titulo": "Clasificación de materiales", "archivo": "L002.html" },
        { "titulo": "Tetraedro estructura-propiedad-procesamiento-performance", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estructura Atómica y Cristalina", "lecciones": [
        { "titulo": "Estructura atómica y enlaces químicos", "archivo": "L005.html" },
        { "titulo": "Estructuras cristalinas y sistemas de redes", "archivo": "L006.html" },
        { "titulo": "Defectos cristalográficos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Propiedades de los Materiales", "lecciones": [
        { "titulo": "Propiedades mecánicas", "archivo": "L009.html" },
        { "titulo": "Propiedades térmicas y eléctricas", "archivo": "L010.html" },
        { "titulo": "Propiedades magnéticas y ópticas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Procesamiento y Aplicaciones", "lecciones": [
        { "titulo": "Métodos de procesamiento de materiales", "archivo": "L013.html" },
        { "titulo": "Selección de materiales para aplicaciones", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "msc-002",
    "cursoId": "MSC-002",
    "titulo": "Metales y Aleaciones",
    "descripcion": "Estudio de metales y aleaciones: estructura, tratamientos térmicos, diagramas de fase, corrosión y aplicaciones industriales.",
    "facultad": "MSC",
    "nivel": "L1",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Estructura de Metales", "lecciones": [
        { "titulo": "Estructura cristalina de metales", "archivo": "L001.html" },
        { "titulo": "Sistemas de deslizamiento y deformación", "archivo": "L002.html" },
        { "titulo": "Endurecimiento por deformación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diagramas de Fase y Tratamientos Térmicos", "lecciones": [
        { "titulo": "Diagramas de equilibrio binarios", "archivo": "L005.html" },
        { "titulo": "Diagrama hierro-carbono", "archivo": "L006.html" },
        { "titulo": "Tratamientos térmicos (recocido, temple, revenido)", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Aleaciones y Corrosión", "lecciones": [
        { "titulo": "Acero, aluminio, cobre y titanio", "archivo": "L009.html" },
        { "titulo": "Tipos de corrosión y protección", "archivo": "L010.html" },
        { "titulo": "Aplicaciones industriales de metales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto con Metales", "lecciones": [
        { "titulo": "Selección de aleación para aplicación", "archivo": "L013.html" },
        { "titulo": "Proyecto: Componente metálico diseñado", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-003",
    "cursoId": "MSC-003",
    "titulo": "Cerámicas y Vidrios",
    "descripcion": "Propiedades, procesamiento y aplicaciones de cerámicas y vidrios: estructura, sinterización, refractarios y materiales avanzados.",
    "facultad": "MSC",
    "nivel": "L1-L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Estructura de Cerámicas", "lecciones": [
        { "titulo": "Estructura cristalina de cerámicas", "archivo": "L001.html" },
        { "titulo": "Enlaces iónicos y covalentes en cerámicas", "archivo": "L002.html" },
        { "titulo": "Defectos y difusión en cerámicas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Procesamiento de Cerámicas", "lecciones": [
        { "titulo": "Polvos cerámicos y compactación", "archivo": "L005.html" },
        { "titulo": "Sinterización y cocción", "archivo": "L006.html" },
        { "titulo": "Vidrios y vidroceraámicas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Propiedades y Aplicaciones", "lecciones": [
        { "titulo": "Propiedades mecánicas y térmicas", "archivo": "L009.html" },
        { "titulo": "Cerámicas refractarias y abrasivas", "archivo": "L010.html" },
        { "titulo": "Cerámicas biomédicas y electrónicas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Cerámico", "lecciones": [
        { "titulo": "Diseño de pieza cerámica", "archivo": "L013.html" },
        { "titulo": "Proyecto: Objeto cerámico funcional", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-004",
    "cursoId": "MSC-004",
    "titulo": "Polímeros y Compuestos",
    "descripcion": "Estructura, propiedades, procesamiento y aplicaciones de polímeros, plásticos, elastomeros y materiales compuestos.",
    "facultad": "MSC",
    "nivel": "L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Estructura de Polímeros", "lecciones": [
        { "titulo": "Macromoléculas y polimerización", "archivo": "L001.html" },
        { "titulo": "Estructura de cadena y ramificación", "archivo": "L002.html" },
        { "titulo": "Cristalinidad y transición de vidrio", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Tipos de Polímeros", "lecciones": [
        { "titulo": "Termoplásticos y termoestables", "archivo": "L005.html" },
        { "titulo": "Elastomeros y fibras", "archivo": "L006.html" },
        { "titulo": "Polímeros de ingeniería", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Materiales Compuestos", "lecciones": [
        { "titulo": "Matriz y refuerzo en compuestos", "archivo": "L009.html" },
        { "titulo": "Compuestos de fibra de vidrio y carbono", "archivo": "L010.html" },
        { "titulo": "Aplicaciones aeroespaciales y automotrices", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Polimérico", "lecciones": [
        { "titulo": "Selección de polímero para aplicación", "archivo": "L013.html" },
        { "titulo": "Proyecto: Pieza de polímero o compuesto", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-005",
    "cursoId": "MSC-005",
    "titulo": "Introducción a la Nanotecnología",
    "descripcion": "Fundamentos de la nanotecnología: escala nanométrica, propiedades emergentes, herramientas de caracterización y aplicaciones en materiales.",
    "facultad": "MSC",
    "nivel": "L2-L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Fundamentos de la Nanotecnología", "lecciones": [
        { "titulo": "¿Qué es la nanotecnología?", "archivo": "L001.html" },
        { "titulo": "La escala nanométrica", "archivo": "L002.html" },
        { "titulo": "Propiedades emergentes a escala nano", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Nanomateriales", "lecciones": [
        { "titulo": "Nanopartículas y nanocristales", "archivo": "L005.html" },
        { "titulo": "Nanotubos y nanofibras de carbono", "archivo": "L006.html" },
        { "titulo": "Grafeno y materiales 2D", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Caracterización Nano", "lecciones": [
        { "titulo": "Microscopía de efecto túnel y atómica (STM, AFM)", "archivo": "L009.html" },
        { "titulo": "Microscopía electrónica (SEM, TEM)", "archivo": "L010.html" },
        { "titulo": "Espectroscopía y difracción de rayos X", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Nanotecnológicas", "lecciones": [
        { "titulo": "Nanomedicina y nanoelectrónica", "archivo": "L013.html" },
        { "titulo": "Proyecto: Aplicación de nanomateriales", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-006",
    "cursoId": "MSC-006",
    "titulo": "Materiales para Energía",
    "descripcion": "Materiales para generación, almacenamiento y conversión de energía: baterías, celdas de combustible, celdas solares y materiales termoeléctricos.",
    "facultad": "MSC",
    "nivel": "L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Materiales para Almacenamiento de Energía", "lecciones": [
        { "titulo": "Baterías de iones de litio y alternativas", "archivo": "L001.html" },
        { "titulo": "Supercondensadores", "archivo": "L002.html" },
        { "titulo": "Celdas de combustible", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Materiales para Conversión de Energía", "lecciones": [
        { "titulo": "Celdas solares fotovoltaicas", "archivo": "L005.html" },
        { "titulo": "Materiales termoeléctricos", "archivo": "L006.html" },
        { "titulo": "Catalisis para energía", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Materiales para Generación y Transporte", "lecciones": [
        { "titulo": "Materiales para turbinas y generadores", "archivo": "L009.html" },
        { "titulo": "Almacenamiento de hidrógeno", "archivo": "L010.html" },
        { "titulo": "Redes inteligentes y materiales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Energético", "lecciones": [
        { "titulo": "Selección de material para dispositivo energético", "archivo": "L013.html" },
        { "titulo": "Proyecto: Prototipo de dispositivo de almacenamiento", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-007",
    "cursoId": "MSC-007",
    "titulo": "Biomateriales",
    "descripcion": "Materiales para aplicaciones biomédicas: biocompatibilidad, implantes, tejidos, liberación de fármacos y materiales regenerativos.",
    "facultad": "MSC",
    "nivel": "L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Fundamentos de Biomateriales", "lecciones": [
        { "titulo": "¿Qué son los biomateriales?", "archivo": "L001.html" },
        { "titulo": "Biocompatibilidad y respuesta del huésped", "archivo": "L002.html" },
        { "titulo": "Clasificación de biomateriales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Implantes y Prótesis", "lecciones": [
        { "titulo": "Materiales para implantes óseos y dentales", "archivo": "L005.html" },
        { "titulo": "Prótesis articulares", "archivo": "L006.html" },
        { "titulo": "Dispositivos cardiovasculares", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ingeniería de Tejidos y Liberación de Fármacos", "lecciones": [
        { "titulo": "Andamios para ingeniería de tejidos", "archivo": "L009.html" },
        { "titulo": "Sistemas de liberación controlada de fármacos", "archivo": "L010.html" },
        { "titulo": "Materiales regenerativos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Biomédico", "lecciones": [
        { "titulo": "Diseño de dispositivo biomédico", "archivo": "L013.html" },
        { "titulo": "Proyecto: Biomaterial para aplicación médica", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-008",
    "cursoId": "MSC-008",
    "titulo": "Caracterización de Materiales",
    "descripcion": "Técnicas de caracterización estructural, morfológica, química y mecánica de materiales: microscopía, espectroscopía, difracción y ensayos mecánicos.",
    "facultad": "MSC",
    "nivel": "L3-L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Caracterización Estructural", "lecciones": [
        { "titulo": "Difracción de rayos X (XRD)", "archivo": "L001.html" },
        { "titulo": "Microscopía electrónica de barrido (SEM)", "archivo": "L002.html" },
        { "titulo": "Microscopía electrónica de transmisión (TEM)", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Caracterización Química y Morfológica", "lecciones": [
        { "titulo": "Espectroscopía (FTIR, Raman, UV-Vis)", "archivo": "L005.html" },
        { "titulo": "Espectrometría de masas y cromatografía", "archivo": "L006.html" },
        { "titulo": "Análisis de superficie (XPS, AES)", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ensayos Mecánicos y Térmicos", "lecciones": [
        { "titulo": "Ensayos de tracción, compresión y dureza", "archivo": "L009.html" },
        { "titulo": "Análisis térmico (DSC, TGA)", "archivo": "L010.html" },
        { "titulo": "Reología y flujo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Caracterización", "lecciones": [
        { "titulo": "Plan de caracterización de un material", "archivo": "L013.html" },
        { "titulo": "Proyecto: Informe de caracterización completo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "msc-009",
    "cursoId": "MSC-009",
    "titulo": "Proyecto de Materiales Integrador",
    "descripcion": "Desarrollo de un proyecto completo en ciencia de materiales: selección, procesamiento, caracterización, informe y presentación.",
    "facultad": "MSC",
    "nivel": "L3-L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Diseño del Proyecto", "lecciones": [
        { "titulo": "Selección del material y aplicación objetivo", "archivo": "L001.html" },
        { "titulo": "Objetivos y metodología", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Procesamiento y Caracterización", "lecciones": [
        { "titulo": "Procesamiento del material", "archivo": "L004.html" },
        { "titulo": "Caracterización estructural y propiedades", "archivo": "L005.html" },
        { "titulo": "Análisis de resultados", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Informe y Presentación", "lecciones": [
        { "titulo": "Redacción del informe técnico", "archivo": "L008.html" },
        { "titulo": "Visualización de datos de materiales", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa del Proyecto", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa del proyecto de materiales", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "msc-010",
    "cursoId": "MSC-010",
    "titulo": "Tesis de Ciencia de Materiales",
    "descripcion": "Trabajo de investigación de nivel superior en ciencia de materiales y nanotecnología: diseño, síntesis, caracterización, análisis y defensa ante jurado.",
    "facultad": "MSC",
    "nivel": "L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema de investigación en materiales", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica técnica", "archivo": "L004.html" },
        { "titulo": "Síntesis y procesamiento de materiales", "archivo": "L005.html" },
        { "titulo": "Caracterización y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de resultados de materiales", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de ciencia de materiales", "archivo": "L013.html" }
      ]}
    ]
  }
];