// ============================================================================
// Open Knowledge - Definición de cursos CIV (10 cursos)
// Facultad: Ingeniería Civil y Estructuras | Color: #b45309
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ INGENIERÍA CIVIL Y ESTRUCTURAS — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "civ-001",
    "cursoId": "CIV-001",
    "titulo": "Introducción a la Ingeniería Civil",
    "descripcion": "Fundamentos de la ingeniería civil: historia, áreas de especialización, materiales de construcción, topografía básica y gestión de proyectos.",
    "facultad": "CIV",
    "nivel": "L0-L1",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Fundamentos de la Ingeniería Civil", "lecciones": [
        { "titulo": "¿Qué es la ingeniería civil?", "archivo": "L001.html" },
        { "titulo": "Historia de la ingeniería civil", "archivo": "L002.html" },
        { "titulo": "Áreas de especialización civil", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Materiales de Construcción", "lecciones": [
        { "titulo": "Concreto, acero y madera", "archivo": "L005.html" },
        { "titulo": "Ladrillos, bloques y morteros", "archivo": "L006.html" },
        { "titulo": "Propiedades y ensayos de materiales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Topografía y Dibujo Técnico", "lecciones": [
        { "titulo": "Conceptos básicos de topografía", "archivo": "L009.html" },
        { "titulo": "Dibujo técnico y planos de construcción", "archivo": "L010.html" },
        { "titulo": "Sistemas de coordenadas y nivelación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Gestión de Proyectos Civiles", "lecciones": [
        { "titulo": "Ciclo de vida de un proyecto civil", "archivo": "L013.html" },
        { "titulo": "Presupuestos y cronogramas básicos", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "civ-002",
    "cursoId": "CIV-002",
    "titulo": "Mecánica de Materiales",
    "descripcion": "Estudio del comportamiento de los materiales bajo cargas: esfuerzos, deformaciones, resistencia y análisis de elementos estructurales.",
    "facultad": "CIV",
    "nivel": "L1",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Esfuerzos y Deformaciones", "lecciones": [
        { "titulo": "Esfuerzo normal y cortante", "archivo": "L001.html" },
        { "titulo": "Deformación y elongación", "archivo": "L002.html" },
        { "titulo": "Ley de Hooke y módulo de elasticidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Análisis de Estructuras Simples", "lecciones": [
        { "titulo": "Vigas y columnas bajo carga", "archivo": "L005.html" },
        { "titulo": "Diagramas de esfuerzos cortantes y momentos", "archivo": "L006.html" },
        { "titulo": "Pérdidas y flechas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Torsión y Flexión", "lecciones": [
        { "titulo": "Torsión de ejes circulares", "archivo": "L009.html" },
        { "titulo": "Flexión de vigas simétricas", "archivo": "L010.html" },
        { "titulo": "Ejes neutros y módulo de sección", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Combinación de Cargas", "lecciones": [
        { "titulo": "Esfuerzos combinados", "archivo": "L013.html" },
        { "titulo": "Teorías de falla de materiales", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-003",
    "cursoId": "CIV-003",
    "titulo": "Estructuras de Hormigón",
    "descripcion": "Diseño y análisis de estructuras de hormigón armado: losas, vigas, columnas, cimentaciones y código de diseño.",
    "facultad": "CIV",
    "nivel": "L1-L2",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Hormigón Armado", "lecciones": [
        { "titulo": "Propiedades del hormigón y el acero", "archivo": "L001.html" },
        { "titulo": "Comportamiento del hormigón armado", "archivo": "L002.html" },
        { "titulo": "Refuerzo y protección al acero", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño de Elementos", "lecciones": [
        { "titulo": "Diseño de vigas de hormigón", "archivo": "L005.html" },
        { "titulo": "Diseño de losas unidireccionales", "archivo": "L006.html" },
        { "titulo": "Diseño de columnas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Cimentaciones", "lecciones": [
        { "titulo": "Cimentaciones superficiales", "archivo": "L009.html" },
        { "titulo": "Cimentaciones profundas (pilotes)", "archivo": "L010.html" },
        { "titulo": "Muros de contención", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Código de Diseño y Proyecto", "lecciones": [
        { "titulo": "Normativa de diseño estructural", "archivo": "L013.html" },
        { "titulo": "Proyecto: Estructura de hormigón completa", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-004",
    "cursoId": "CIV-004",
    "titulo": "Estructuras de Acero",
    "descripcion": "Diseño y análisis de estructuras metálicas: vigas, columnas, cerchas, conexiones y códigos de diseño de acero.",
    "facultad": "CIV",
    "nivel": "L2",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Acero Estructural", "lecciones": [
        { "titulo": "Propiedades del acero", "archivo": "L001.html" },
        { "titulo": "Perfiles y formas estructurales", "archivo": "L002.html" },
        { "titulo": "Comportamiento del acero bajo carga", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño de Miembros", "lecciones": [
        { "titulo": "Diseño de vigas de acero", "archivo": "L005.html" },
        { "titulo": "Diseño de columnas de acero", "archivo": "L006.html" },
        { "titulo": "Diseño de cerchas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Conexiones y Uniones", "lecciones": [
        { "titulo": "Soldaduras estructurales", "archivo": "L009.html" },
        { "titulo": "Bulones y pernos", "archivo": "L010.html" },
        { "titulo": "Diseño de conexiones", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Estructura Metálica", "lecciones": [
        { "titulo": "Diseño de estructura de acero", "archivo": "L013.html" },
        { "titulo": "Proyecto: Nave industrial de acero", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-005",
    "cursoId": "CIV-005",
    "titulo": "Geotecnia y Mecánica de Suelos",
    "descripcion": "Estudio de suelos y rocas: clasificación, propiedades, capacidad portante, asentamientos y diseño de cimentaciones.",
    "facultad": "CIV",
    "nivel": "L2-L3",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Propiedades de los Suelos", "lecciones": [
        { "titulo": "Formación y clasificación de suelos", "archivo": "L001.html" },
        { "titulo": "Propiedades físicas de los suelos", "archivo": "L002.html" },
        { "titulo": "Propiedades mecánicas de los suelos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Capacidad Portante y Asentamientos", "lecciones": [
        { "titulo": "Capacidad portante del suelo", "archivo": "L005.html" },
        { "titulo": "Asentamientos inmediatos y consolidación", "archivo": "L006.html" },
        { "titulo": "Estabilidad de taludes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Investigación de Suelos", "lecciones": [
        { "titulo": "Ensayos de laboratorio y campo", "archivo": "L009.html" },
        { "titulo": "Interpretación de resultados geotécnicos", "archivo": "L010.html" },
        { "titulo": "Informes geotécnicos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Diseño Geotécnico", "lecciones": [
        { "titulo": "Cimentaciones sobre suelo", "archivo": "L013.html" },
        { "titulo": "Proyecto: Estudio geotécnico de un sitio", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-006",
    "cursoId": "CIV-006",
    "titulo": "Hidráulica e Hidrología",
    "descripcion": "Estudio del agua en movimiento: flujo en tuberías y canales abiertos, cuencas hidrológicas, drenaje y obras hidráulicas.",
    "facultad": "CIV",
    "nivel": "L3",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Hidráulica de Tuberías", "lecciones": [
        { "titulo": "Propiedades de los fluidos", "archivo": "L001.html" },
        { "titulo": "Flujo en presión y pérdidas de carga", "archivo": "L002.html" },
        { "titulo": "Redes de distribución de agua", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Hidrología", "lecciones": [
        { "titulo": "Ciclo hidrológico y precipitación", "archivo": "L005.html" },
        { "titulo": "Escorrentía e infiltración", "archivo": "L006.html" },
        { "titulo": "Hidrografías y cuencas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Obras Hidráulicas", "lecciones": [
        { "titulo": "Canales abiertos y ríos", "archivo": "L009.html" },
        { "titulo": "Presas y embalses", "archivo": "L010.html" },
        { "titulo": "Sistemas de drenaje pluvial", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Gestión del Agua", "lecciones": [
        { "titulo": "Abastecimiento y saneamiento", "archivo": "L013.html" },
        { "titulo": "Proyecto: Sistema hidráulico básico", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-007",
    "cursoId": "CIV-007",
    "titulo": "Ingeniería de Caminos",
    "descripcion": "Diseño y construcción de carreteras: trazado, pavimentación, drenaje de vías, señalización y mantenimiento de infraestructura vial.",
    "facultad": "CIV",
    "nivel": "L3",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Trazado de Carreteras", "lecciones": [
        { "titulo": "Geometría de trazado vial", "archivo": "L001.html" },
        { "titulo": "Alineación horizontal y vertical", "archivo": "L002.html" },
        { "titulo": "Secciones transversales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Pavimentación", "lecciones": [
        { "titulo": "Tipos de pavimento (rígido y flexible)", "archivo": "L005.html" },
        { "titulo": "Diseño de capas de pavimento", "archivo": "L006.html" },
        { "titulo": "Materiales para pavimentación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Drenaje y Señalización Vial", "lecciones": [
        { "titulo": "Sistemas de drenaje de carreteras", "archivo": "L009.html" },
        { "titulo": "Señalización y marcaje vial", "archivo": "L010.html" },
        { "titulo": "Seguridad vial", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Mantenimiento Vial", "lecciones": [
        { "titulo": "Mantenimiento de carreteras", "archivo": "L013.html" },
        { "titulo": "Proyecto: Diseño de tramo carretero", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-008",
    "cursoId": "CIV-008",
    "titulo": "Gestión de Proyectos de Construcción",
    "descripcion": "Planeación, programación, control de costos, compras, contratación y gestión de proyectos de construcción civil.",
    "facultad": "CIV",
    "nivel": "L3-L4",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Planeación de Proyectos", "lecciones": [
        { "titulo": "Ciclo de vida del proyecto de construcción", "archivo": "L001.html" },
        { "titulo": "Alcance y especificaciones", "archivo": "L002.html" },
        { "titulo": "Estructura de desglose del trabajo (EDT)", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Programación y Control de Costos", "lecciones": [
        { "titulo": "Diagramas de Gantt y CPM", "archivo": "L005.html" },
        { "titulo": "Presupuesto y estimación de costos", "archivo": "L006.html" },
        { "titulo": "Control de costos y earned value", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Compras y Contratación", "lecciones": [
        { "titulo": "Proceso de licitación y contratación", "archivo": "L009.html" },
        { "titulo": "Tipos de contratos de construcción", "archivo": "L010.html" },
        { "titulo": "Gestión de proveedores", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Seguridad y Calidad en Obra", "lecciones": [
        { "titulo": "Seguridad industrial en construcción", "archivo": "L013.html" },
        { "titulo": "Control de calidad de obra", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "civ-009",
    "cursoId": "CIV-009",
    "titulo": "Proyecto Estructural Integrador",
    "descripcion": "Diseño estructural completo de una edificación: cimentación, estructura, losas, cálculo, memoria y planos de ejecución.",
    "facultad": "CIV",
    "nivel": "L3-L4",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Análisis del Proyecto", "lecciones": [
        { "titulo": "Selección y definición del proyecto", "archivo": "L001.html" },
        { "titulo": "Recopilación de datos y normativa", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Diseño Estructural", "lecciones": [
        { "titulo": "Diseño de cimentación", "archivo": "L004.html" },
        { "titulo": "Diseño de estructura principal", "archivo": "L005.html" },
        { "titulo": "Cálculo de cargas y combinaciones", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Memoria y Planos", "lecciones": [
        { "titulo": "Memoria de cálculo estructural", "archivo": "L008.html" },
        { "titulo": "Planos de ejecución", "archivo": "L009.html" },
        { "titulo": "Memoria descriptiva", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación del Proyecto", "lecciones": [
        { "titulo": "Defensa del proyecto estructural", "archivo": "L012.html" },
        { "titulo": "Proyecto: Edificio completo de varios niveles", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "civ-010",
    "cursoId": "CIV-010",
    "titulo": "Tesis de Ingeniería Civil",
    "descripcion": "Trabajo de investigación de nivel superior en ingeniería civil: problema, marco teórico, metodología, datos, análisis y defensa ante jurado.",
    "facultad": "CIV",
    "nivel": "L4",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema de investigación en ingeniería civil", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica técnica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación civil", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de resultados técnicos", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Conclusiones y recomendaciones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de ingeniería civil", "archivo": "L013.html" }
      ]}
    ]
  }
];