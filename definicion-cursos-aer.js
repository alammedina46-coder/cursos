// ============================================================================
// Open Knowledge - Definición de cursos AER (10 cursos)
// Facultad: Ingeniería Aeroespacial | Color: #1e40af
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ INGENIERÍA AEROESPACIAL — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "aer-001",
    "cursoId": "AER-001",
    "titulo": "Introducción a la Ingeniería Aeroespacial",
    "descripcion": "Fundamentos de la ingeniería aeroespacial: historia del vuelo, atmósfera, principios de aerodinámica, propulsión básica y sistemas de aeronaves y naves espaciales. Curso de nivel L0 para personas sin conocimientos previos.",
    "facultad": "AER",
    "nivel": "L0-L1",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Historia y Fundamentos del Vuelo", "lecciones": [
        { "titulo": "Historia de la aviación y el espacio", "archivo": "L001.html" },
        { "titulo": "La atmósfera terrestre", "archivo": "L002.html" },
        { "titulo": "Principios básicos de aerodinámica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Propulsión y Sistemas", "lecciones": [
        { "titulo": "Tipos de motores aeroespaciales", "archivo": "L005.html" },
        { "titulo": "Sistemas de una aeronave", "archivo": "L006.html" },
        { "titulo": "Introducción a naves espaciales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estructuras y Materiales", "lecciones": [
        { "titulo": "Materiales aeroespaciales", "archivo": "L009.html" },
        { "titulo": "Estructuras de aeronaves", "archivo": "L010.html" },
        { "titulo": "Fatiga y falla estructural", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Operaciones y Seguridad", "lecciones": [
        { "titulo": "Operaciones de vuelo básicas", "archivo": "L013.html" },
        { "titulo": "Seguridad en la aviación", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "aer-002",
    "cursoId": "AER-002",
    "titulo": "Aerodinámica I",
    "descripcion": "Estudio del flujo de aire sobre cuerpos: ecuaciones de Euler y Navier-Stokes, capa límite, sustentación y arrastre, perfiles alares y alas.",
    "facultad": "AER",
    "nivel": "L1",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Flujo Ideal y Ecuaciones de Governing", "lecciones": [
        { "titulo": "Ecuaciones de continuidad y momento", "archivo": "L001.html" },
        { "titulo": "Ecuación de Euler", "archivo": "L002.html" },
        { "titulo": "Flujo potencial", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Capa Límite y Arrastre", "lecciones": [
        { "titulo": "Capa límite laminar y turbulenta", "archivo": "L005.html" },
        { "titulo": "Arrastrado de fricción y forma", "archivo": "L006.html" },
        { "titulo": "Separación de la capa límite", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sustentación y Perfiles Alares", "lecciones": [
        { "titulo": "Generación de sustentación", "archivo": "L009.html" },
        { "titulo": "Perfiles alares NACA", "archivo": "L010.html" },
        { "titulo": "Alas de alta relación de elongación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Aerodinámicas", "lecciones": [
        { "titulo": "Aerodinámica de aviones", "archivo": "L013.html" },
        { "titulo": "Túnel de viento y pruebas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-003",
    "cursoId": "AER-003",
    "titulo": "Mecánica del Vuelo y Dinámica de Aeronaves",
    "descripcion": "Estabilidad y control de aeronaves, ecuaciones de movimiento, manejo de vuelo, características de estabilidad estática y dinámica.",
    "facultad": "AER",
    "nivel": "L1-L2",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Ecuaciones de Movimiento", "lecciones": [
        { "titulo": "Ecuaciones de movimiento de una aeronave", "archivo": "L001.html" },
        { "titulo": "Sistemas de coordenadas", "archivo": "L002.html" },
        { "titulo": "Fuerzas y momentos aerodinámicos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estabilidad Estática", "lecciones": [
        { "titulo": "Estabilidad longitudinal", "archivo": "L005.html" },
        { "titulo": "Estabilidad direccional y lateral", "archivo": "L006.html" },
        { "titulo": "Derivados de estabilidad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estabilidad Dinámica", "lecciones": [
        { "titulo": "Modos dinámicos de vuelo", "archivo": "L009.html" },
        { "titulo": "Phugoid y modo corto periodo", "archivo": "L010.html" },
        { "titulo": "Espiral y Dutch roll", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Control de Vuelo", "lecciones": [
        { "titulo": "Superficies de control", "archivo": "L013.html" },
        { "titulo": "Manejo y cualidades de vuelo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-004",
    "cursoId": "AER-004",
    "titulo": "Propulsión Aeroespacial",
    "descripcion": "Motores de reacción, turborreactores, turborreactores de bajo índice de deriva, cohetes y sistemas de propulsión avanzada.",
    "facultad": "AER",
    "nivel": "L2",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Fundamentos de Propulsión", "lecciones": [
        { "titulo": "Principios de propulsión", "archivo": "L001.html" },
        { "titulo": "Termodinámica de la propulsión", "archivo": "L002.html" },
        { "titulo": "Eficiencia propulsiva", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Motores de Reacción", "lecciones": [
        { "titulo": "Turborreactores", "archivo": "L005.html" },
        { "titulo": "Turborreactores de bajo índice de deriva", "archivo": "L006.html" },
        { "titulo": "Turbohélices", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Propulsión Cohete", "lecciones": [
        { "titulo": "Cohetes químicos", "archivo": "L009.html" },
        { "titulo": "Ecuación del cohete", "archivo": "L010.html" },
        { "titulo": "Propulsión eléctrica", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistemas de Combustible", "lecciones": [
        { "titulo": "Sistemas de suministro de combustible", "archivo": "L013.html" },
        { "titulo": "Pruebas de motores", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-005",
    "cursoId": "AER-005",
    "titulo": "Estructuras Aeroespaciales",
    "descripcion": "Análisis estructural de aeronaves y naves espaciales: esfuerzos, deformaciones, materiales compuestos, fatiga y diseño estructural.",
    "facultad": "AER",
    "nivel": "L2-L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Análisis de Esfuerzos", "lecciones": [
        { "titulo": "Esfuerzos y deformaciones", "archivo": "L001.html" },
        { "titulo": "Vigas y estructuras de ala", "archivo": "L002.html" },
        { "titulo": "Teoría de la elasticidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Materiales Aeroespaciales", "lecciones": [
        { "titulo": "Aleaciones de aluminio y titanio", "archivo": "L005.html" },
        { "titulo": "Materiales compuestos", "archivo": "L006.html" },
        { "titulo": "Cerámicas y materiales avanzados", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Fatiga y Fractura", "lecciones": [
        { "titulo": "Fatiga estructural", "archivo": "L009.html" },
        { "titulo": "Mecánica de fractura", "archivo": "L010.html" },
        { "titulo": "Inspección y mantenimiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Diseño Estructural", "lecciones": [
        { "titulo": "Diseño de estructuras de aeronaves", "archivo": "L013.html" },
        { "titulo": "Certificación estructural", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-006",
    "cursoId": "AER-006",
    "titulo": "Sistemas de Naves Espaciales",
    "descripcion": "Diseño de naves espaciales: sistemas de potencia, control térmico, comunicaciones, navegación y control de actitud.",
    "facultad": "AER",
    "nivel": "L2-L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Sistemas de Potencia Espacial", "lecciones": [
        { "titulo": "Paneles solares y baterías", "archivo": "L001.html" },
        { "titulo": "Generadores de radioisótopos", "archivo": "L002.html" },
        { "titulo": "Distribución de potencia", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Control Térmico", "lecciones": [
        { "titulo": "Transferencia de calor en el espacio", "archivo": "L005.html" },
        { "titulo": "Sistemas de control térmico pasivo", "archivo": "L006.html" },
        { "titulo": "Sistemas de control térmico activo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Comunicaciones y Navegación", "lecciones": [
        { "titulo": "Sistemas de comunicación satelital", "archivo": "L009.html" },
        { "titulo": "Navegación por satélite", "archivo": "L010.html" },
        { "titulo": "Control de actitud", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Diseño de Naves Espaciales", "lecciones": [
        { "titulo": "Arquitectura de naves espaciales", "archivo": "L013.html" },
        { "titulo": "Misiones espaciales", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-007",
    "cursoId": "AER-007",
    "titulo": "Mecánica Orbital y Astrodinámica",
    "descripcion": "Mecánica orbital: leyes de Kepler, transferencias orbitales, maniobras de encuentro, lanzamiento y reentrada atmosférica.",
    "facultad": "AER",
    "nivel": "L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Leyes de Kepler", "lecciones": [
        { "titulo": "Leyes de Kepler del movimiento planetario", "archivo": "L001.html" },
        { "titulo": "Elementos orbitales", "archivo": "L002.html" },
        { "titulo": "Ecuación de la órbita", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Maniobras Orbitales", "lecciones": [
        { "titulo": "Transferencias de Hohmann", "archivo": "L005.html" },
        { "titulo": "Maniobras de encuentro y acoplamiento", "archivo": "L006.html" },
        { "titulo": "Assistencias gravitacionales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Lanzamiento y Reentrada", "lecciones": [
        { "titulo": "Lanzamiento de satélites", "archivo": "L009.html" },
        { "titulo": "Reentrada atmosférica", "archivo": "L010.html" },
        { "titulo": "Trayectorias de escape", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Astrodinámica Aplicada", "lecciones": [
        { "titulo": "Diseño de misiones interplanetarias", "archivo": "L013.html" },
        { "titulo": "Software de astrodinámica", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-008",
    "cursoId": "AER-008",
    "titulo": "Sistemas de Control de Vuelo",
    "descripcion": "Sistemas de control de vuelo: actuadores, sensores, leyes de control, sistemas fly-by-wire y estabilidad de vuelo asistida.",
    "facultad": "AER",
    "nivel": "L3",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Actuadores y Sensores", "lecciones": [
        { "titulo": "Actuadores hidráulicos y eléctricos", "archivo": "L001.html" },
        { "titulo": "Sensores de vuelo", "archivo": "L002.html" },
        { "titulo": "Sistemas de medida", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Leyes de Control", "lecciones": [
        { "titulo": "Control proporcional, integral y derivativo", "archivo": "L005.html" },
        { "titulo": "Control de estabilidad", "archivo": "L006.html" },
        { "titulo": "Control adaptativo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Fly-by-Wire", "lecciones": [
        { "titulo": "Sistemas fly-by-wire", "archivo": "L009.html" },
        { "titulo": "Protección del envelope de vuelo", "archivo": "L010.html" },
        { "titulo": "Redundancia y tolerancia a fallos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistemas Aviónicos", "lecciones": [
        { "titulo": "Cockpit moderno y avionica", "archivo": "L013.html" },
        { "titulo": "Integración de sistemas de vuelo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-009",
    "cursoId": "AER-009",
    "titulo": "Diseño de Aeronaves",
    "descripcion": "Diseño conceptual y preliminar de aeronaves: requisitos, configuración, aerodinámica, estructuras, sistemas y análisis de desempeño.",
    "facultad": "AER",
    "nivel": "L3-L4",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Diseño Conceptual", "lecciones": [
        { "titulo": "Requisitos de diseño de aeronaves", "archivo": "L001.html" },
        { "titulo": "Configuraciones de aeronaves", "archivo": "L002.html" },
        { "titulo": "Preliminar sizing", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Aerodinámica de Diseño", "lecciones": [
        { "titulo": "Diseño aerodinámico de alas", "archivo": "L005.html" },
        { "titulo": "Diseño de estabilizadores", "archivo": "L006.html" },
        { "titulo": "Reducción de arrastre", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estructuras y Sistemas", "lecciones": [
        { "titulo": "Diseño estructural preliminar", "archivo": "L009.html" },
        { "titulo": "Selección de sistemas", "archivo": "L010.html" },
        { "titulo": "Análisis de peso y balance", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Diseño", "lecciones": [
        { "titulo": "Desarrollo de proyecto de aeronave", "archivo": "L013.html" },
        { "titulo": "Presentación del diseño final", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "aer-010",
    "cursoId": "AER-010",
    "titulo": "Proyecto de Ingeniería Aeroespacial",
    "descripcion": "Desarrollo de un proyecto integral de ingeniería aeroespacial: definición de misión, diseño de sistema, análisis, prototipado y presentación de resultados.",
    "facultad": "AER",
    "nivel": "L4",
    "color": "#1e40af",
    "modulos": [
      { "titulo": "Definición del Proyecto", "lecciones": [
        { "titulo": "Planteamiento del problema aeroespacial", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances del proyecto", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo y cronograma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño y Análisis", "lecciones": [
        { "titulo": "Diseño del sistema aeroespacial", "archivo": "L005.html" },
        { "titulo": "Análisis de desempeño", "archivo": "L006.html" },
        { "titulo": "Simulación y modelado", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Prototipado y Pruebas", "lecciones": [
        { "titulo": "Construcción de prototipos", "archivo": "L009.html" },
        { "titulo": "Pruebas de vuelo y validación", "archivo": "L010.html" },
        { "titulo": "Análisis de resultados", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación Final", "lecciones": [
        { "titulo": "Informe técnico del proyecto", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto aeroespacial", "archivo": "L014.html" }
      ]}
    ]
  }
];
