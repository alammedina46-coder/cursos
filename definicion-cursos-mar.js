// ============================================================================
// Open Knowledge - Definición de cursos MAR (10 cursos)
// Facultad: Ciencias Marinas y Acuáticas | Color: #0d9488
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIENCIAS MARINAS Y ACUÁTICAS — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "mar-001",
    "cursoId": "MAR-001",
    "titulo": "Introducción a las Ciencias Marinas",
    "descripcion": "Fundamentos de la oceanografía y biología marina: ecosistemas oceánicos, corrientes, mareas, biodiversidad marina y conservación de los océanos. Curso de nivel L0 para personas sin conocimientos previos.",
    "facultad": "MAR",
    "nivel": "L0-L1",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Oceanografía Fundamentals", "lecciones": [
        { "titulo": "¿Qué son las Ciencias Marinas?", "archivo": "L001.html" },
        { "titulo": "Océanos del mundo y su distribución", "archivo": "L002.html" },
        { "titulo": "Propiedades físicas del agua de mar", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Corrientes y Mareas", "lecciones": [
        { "titulo": "Corrientes oceánicas superficiales", "archivo": "L005.html" },
        { "titulo": "Corrientes profundas y termohalina", "archivo": "L006.html" },
        { "titulo": "Mareas y su origen", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ecosistemas Costeros", "lecciones": [
        { "titulo": "Playas y dunas", "archivo": "L009.html" },
        { "titulo": "Manglares y estuarios", "archivo": "L010.html" },
        { "titulo": "Arrecifes de coral", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Biodiversidad Marina", "lecciones": [
        { "titulo": "Grupos principales de organismos marinos", "archivo": "L013.html" },
        { "titulo": "Adaptaciones al medio marino", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "mar-002",
    "cursoId": "MAR-002",
    "titulo": "Biología Marina y Ecología de Ecosistemas",
    "descripcion": "Estudio de los organismos marinos, sus interacciones y la ecología de ecosistemas oceánicos y costeros.",
    "facultad": "MAR",
    "nivel": "L1",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Organismos Marinos", "lecciones": [
        { "titulo": "Fitoplancton y zooplancton", "archivo": "L001.html" },
        { "titulo": "Invertebrados marinos", "archivo": "L002.html" },
        { "titulo": "Peces marinos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Ecología de Ecosistemas", "lecciones": [
        { "titulo": "Cadenas y redes tróficas marinas", "archivo": "L005.html" },
        { "titulo": "Productividad primaria marina", "archivo": "L006.html" },
        { "titulo": "Interacciones entre especies", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ecosistemas Costeros y Oceánicos", "lecciones": [
        { "titulo": "Ecosistemas de aguas someras", "archivo": "L009.html" },
        { "titulo": "Ecosistemas de aguas profundas", "archivo": "L010.html" },
        { "titulo": "Ecosistemas pelágicos y bentónicos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Conservación Marina", "lecciones": [
        { "titulo": "Amenazas a la biodiversidad marina", "archivo": "L013.html" },
        { "titulo": "Áreas marinas protegidas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-003",
    "cursoId": "MAR-003",
    "titulo": "Oceanografía Física y Química",
    "descripcion": "Propiedades físicas y químicas del agua de mar, circulación oceánica, interacción océano-atmósfera y clima.",
    "facultad": "MAR",
    "nivel": "L1-L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Propiedades del Agua de Mar", "lecciones": [
        { "titulo": "Composición química del agua de mar", "archivo": "L001.html" },
        { "titulo": "Salinidad, temperatura y densidad", "archivo": "L002.html" },
        { "titulo": "Gases disueltos y pH", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Circulación Oceánica", "lecciones": [
        { "titulo": "Circulación de superficie", "archivo": "L005.html" },
        { "titulo": "Circulación profunda", "archivo": "L006.html" },
        { "titulo": "Giros oceánicos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Océano y Clima", "lecciones": [
        { "titulo": "Interacción océano-atmósfera", "archivo": "L009.html" },
        { "titulo": "El Niño y La Niña", "archivo": "L010.html" },
        { "titulo": "Cambio climático y océanos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Métodos de Medición", "lecciones": [
        { "titulo": "Instrumentos oceanográficos", "archivo": "L013.html" },
        { "titulo": "Análisis de datos oceanográficos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-004",
    "cursoId": "MAR-004",
    "titulo": "Geología Marina y Costera",
    "descripcion": "Formación del fondo marino, placas tectónicas, sedimentación marina, costas, playas y procesos erosivos.",
    "facultad": "MAR",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Fondo Marino", "lecciones": [
        { "titulo": "Topografía del fondo marino", "archivo": "L001.html" },
        { "titulo": "Dorsales oceánicas y fosas", "archivo": "L002.html" },
        { "titulo": "Montes submarinos y mesetas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Placas Tectónicas", "lecciones": [
        { "titulo": "Expansión del fondo marino", "archivo": "L005.html" },
        { "titulo": "Subducción y márgenes activos", "archivo": "L006.html" },
        { "titulo": "Volcanismo submarino", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sedimentación Marina", "lecciones": [
        { "titulo": "Sedimentos terrígenos y biogénicos", "archivo": "L009.html" },
        { "titulo": "Procesos de sedimentación", "archivo": "L010.html" },
        { "titulo": "Cronología de sedimentos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Procesouts Costeros", "lecciones": [
        { "titulo": "Formación de playas y acantilados", "archivo": "L013.html" },
        { "titulo": "Erosión costera y gestión", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-005",
    "cursoId": "MAR-005",
    "titulo": "Pesquerías y Acuicultura",
    "descripcion": "Gestión de pesquerías, especies comerciales, acuicultura sostenible, captura, cultivo y manejo de recursos pesqueros.",
    "facultad": "MAR",
    "nivel": "L2-L3",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Pesquerías", "lecciones": [
        { "titulo": "Especies pesqueras comerciales", "archivo": "L001.html" },
        { "titulo": "Artes de pesca y métodos de captura", "archivo": "L002.html" },
        { "titulo": "Evaluación de stocks pesqueros", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Acuicultura", "lecciones": [
        { "titulo": "Sistemas de acuicultura", "archivo": "L005.html" },
        { "titulo": "Cultivo de peces y mariscos", "archivo": "L006.html" },
        { "titulo": "Alimentación y salud en acuicultura", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Gestión de Recursos Pesqueros", "lecciones": [
        { "titulo": "Cuotas y veda pesquera", "archivo": "L009.html" },
        { "titulo": "Manejo basado en ecosistemas", "archivo": "L010.html" },
        { "titulo": "Certificación de pesquerías", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sostenibilidad", "lecciones": [
        { "titulo": "Pesca ilegal y no declarada", "archivo": "L013.html" },
        { "titulo": "Acuicultura sostenible y orgánica", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-006",
    "cursoId": "MAR-006",
    "titulo": "Contaminación Marina y Gestión de Residuos",
    "descripcion": "Tipos de contaminación marina, plásticos, derrames de petróleo, aguas residuales, monitoreo y estrategias de mitigación.",
    "facultad": "MAR",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Contaminantes Marinos", "lecciones": [
        { "titulo": "Plásticos y microplásticos", "archivo": "L001.html" },
        { "titulo": "Derrames de petróleo", "archivo": "L002.html" },
        { "titulo": "Metales pesados y químicos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Aguas Residuales y Eutrofización", "lecciones": [
        { "titulo": "Descargas de aguas residuales", "archivo": "L005.html" },
        { "titulo": "Eutrofización y zonas muertas", "archivo": "L006.html" },
        { "titulo": "Bloom de algas nocivas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Monitoreo y Evaluación", "lecciones": [
        { "titulo": "Indicadores de calidad del agua", "archivo": "L009.html" },
        { "titulo": "Muestreo y análisis de contaminantes", "archivo": "L010.html" },
        { "titulo": "Bioindicadores marinos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Mitigación y Recuperación", "lecciones": [
        { "titulo": "Limpieza de playas y océanos", "archivo": "L013.html" },
        { "titulo": "Economía circular y residuos cero", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-007",
    "cursoId": "MAR-007",
    "titulo": "Cambio Climático y Océanos",
    "descripcion": "Impacto del cambio climático en los océanos: acidificación, aumento del nivel del mar, calentamiento y efectos en ecosistemas marinos.",
    "facultad": "MAR",
    "nivel": "L3",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Calentamiento Oceánico", "lecciones": [
        { "titulo": "Aumento de temperatura del océano", "archivo": "L001.html" },
        { "titulo": "Olas de calor marinas", "archivo": "L002.html" },
        { "titulo": "Efectos en la biodiversidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Acidificación Oceánica", "lecciones": [
        { "titulo": "CO2 y acidificación del agua de mar", "archivo": "L005.html" },
        { "titulo": "Impacto en organismos calcificadores", "archivo": "L006.html" },
        { "titulo": "Arrecifes de coral y acidificación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Nivel del Mar", "lecciones": [
        { "titulo": "Aumento del nivel del mar", "archivo": "L009.html" },
        { "titulo": "Inundaciones costeras", "archivo": "L010.html" },
        { "titulo": "Adaptación al nivel del mar", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Mitigación y Adaptación", "lecciones": [
        { "titulo": "Soluciones basadas en la naturaleza", "archivo": "L013.html" },
        { "titulo": "Políticas climáticas oceánicas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-008",
    "cursoId": "MAR-008",
    "titulo": "Tecnología Marina y Exploración",
    "descripcion": "Tecnologías para exploración oceánica: submarinos, ROV, AUV, sensores, sondeos, cartografía del fondo marino y bioprospección.",
    "facultad": "MAR",
    "nivel": "L3-L4",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Vehículos Submarinos", "lecciones": [
        { "titulo": "ROV y AUV", "archivo": "L001.html" },
        { "titulo": "Submarinos de investigación", "archivo": "L002.html" },
        { "titulo": "Sensores marinos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cartografía del Fondo Marino", "lecciones": [
        { "titulo": "Batimetría y sondeo", "archivo": "L005.html" },
        { "titulo": "Sonares multihaz y unihaz", "archivo": "L006.html" },
        { "titulo": "Modelos digitales del fondo marino", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Exploración de Recursos", "lecciones": [
        { "titulo": "Minerales marinos y minería profunda", "archivo": "L009.html" },
        { "titulo": "Energía marina renovable", "archivo": "L010.html" },
        { "titulo": "Bioprospección marina", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Comunicaciones Submarinas", "lecciones": [
        { "titulo": "Acústica submarina", "archivo": "L013.html" },
        { "titulo": "Redes de sensores oceánicos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-009",
    "cursoId": "MAR-009",
    "titulo": "Gestión de Zonas Costeras",
    "descripcion": "Planificación y gestión integrada de zonas costeras, conflictos de uso, turismo sostenible y adaptación al cambio climático costero.",
    "facultad": "MAR",
    "nivel": "L3",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Zonas Costeras", "lecciones": [
        { "titulo": "Características de zonas costeras", "archivo": "L001.html" },
        { "titulo": "Usos y conflictos en la costa", "archivo": "L002.html" },
        { "titulo": "Marco legal costero", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Gestión Integrada", "lecciones": [
        { "titulo": "Gestión integrada de zonas costeras (GIZC)", "archivo": "L005.html" },
        { "titulo": "Planificación espacial marina", "archivo": "L006.html" },
        { "titulo": "Participación ciudadana", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Turismo y Recreación", "lecciones": [
        { "titulo": "Turismo costero sostenible", "archivo": "L009.html" },
        { "titulo": "Actividades recreativas marinas", "archivo": "L010.html" },
        { "titulo": "Impacto del turismo en la costa", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Adaptación Costera", "lecciones": [
        { "titulo": "Adaptación al cambio climático costero", "archivo": "L013.html" },
        { "titulo": "Infraestructura costera resiliente", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "mar-010",
    "cursoId": "MAR-010",
    "titulo": "Proyecto de Ciencias Marinas Aplicado",
    "descripcion": "Desarrollo de un proyecto integral de ciencias marinas: definición del problema, recolección de datos de campo, análisis y presentación de resultados.",
    "facultad": "MAR",
    "nivel": "L4",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Definición del Proyecto", "lecciones": [
        { "titulo": "Planteamiento del problema marino", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances del proyecto", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo y cronograma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Recolección de Datos", "lecciones": [
        { "titulo": "Muestreo de campo marino", "archivo": "L005.html" },
        { "titulo": "Técnicas de muestreo biológico", "archivo": "L006.html" },
        { "titulo": "Muestreo de agua y sedimentos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis y Resultados", "lecciones": [
        { "titulo": "Análisis de datos marinos", "archivo": "L009.html" },
        { "titulo": "Interpretación de resultados", "archivo": "L010.html" },
        { "titulo": "Hallazgos y conclusiones", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación Final", "lecciones": [
        { "titulo": "Informe técnico de ciencias marinas", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto marino", "archivo": "L014.html" }
      ]}
    ]
  }
];
