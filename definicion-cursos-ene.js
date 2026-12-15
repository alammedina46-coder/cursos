// ============================================================================
// Open Knowledge - Definición de cursos ENE (Energías Renovables)
// Facultad: ENE - Color: #15803d
// 10 cursos: ene-001 (L0-L1 → cursos-l0), ene-002 a ene-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // ENE-001: Introducción a las Energías Renovables (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "ene-001",
    cursoId: "ENE-001",
    titulo: "Introducción a las Energías Renovables",
    descripcion: "Fundamentos de energía, fuentes renovables vs no renovables, energía solar, eólica, hidroeléctrica, biomasa, geotérmica y transición energética. Curso de nivel L0 para personas sin conocimientos previos de energía.",
    facultad: "ENE",
    nivel: "L0-L1",
    color: "#15803d",
    modulos: [
      { titulo: "Fundamentos de energía", lecciones: [
        { titulo: "¿Qué es la energía?", archivo: "L001.html" },
        { titulo: "Formas y unidades de energía", archivo: "L002.html" },
        { titulo: "Leyes de la termodinámica", archivo: "L003.html" },
        { titulo: "Energías renovables vs fósiles", archivo: "L004.html" },
        { titulo: "Impacto ambiental de la energía", archivo: "L005.html" }
      ]},
      { titulo: "Energía solar", lecciones: [
        { titulo: "Radiación solar", archivo: "L006.html" },
        { titulo: "Fotovoltaica", archivo: "L007.html" },
        { titulo: "Térmica solar", archivo: "L008.html" },
        { titulo: "Instalaciones solares", archivo: "L009.html" },
        { titulo: "Autoconsumo solar", archivo: "L010.html" }
      ]},
      { titulo: "Otras fuentes renovables", lecciones: [
        { titulo: "Energía eólica", archivo: "L011.html" },
        { titulo: "Hidroeléctrica", archivo: "L012.html" },
        { titulo: "Biomasa y biogás", archivo: "L013.html" },
        { titulo: "Geotérmica", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-002: Energía Solar Fotovoltaica (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ene-002",
    cursoId: "ENE-002",
    titulo: "Energía Solar Fotovoltaica",
    descripcion: "Tecnología fotovoltaica, células solares, módulos, inversores, diseño de sistemas, instalación, mantenimiento y economía solar. Nivel L1-L2.",
    facultad: "ENE",
    nivel: "L1-L2",
    color: "#15803d",
    modulos: [
      { titulo: "Tecnología fotovoltaica", lecciones: [
        { titulo: "Células solares", archivo: "L001.html" },
        { titulo: "Tipos de módulos FV", archivo: "L002.html" },
        { titulo: "Eficiencia y degradación", archivo: "L003.html" },
        { titulo: "Inversores", archivo: "L004.html" },
        { titulo: "Sistemas conectados a red", archivo: "L005.html" }
      ]},
      { titulo: "Diseño de sistemas solares", lecciones: [
        { titulo: "Dimensionamiento de instalaciones", archivo: "L006.html" },
        { titulo: "Orientación e inclinación", archivo: "L007.html" },
        { titulo: "Sombras y pérdidas", archivo: "L008.html" },
        { titulo: "Almacenamiento en baterías", archivo: "L009.html" },
        { titulo: "Sistemas híbridos", archivo: "L010.html" }
      ]},
      { titulo: "Instalación y mantenimiento", lecciones: [
        { titulo: "Normativa y seguridad eléctrica", archivo: "L011.html" },
        { titulo: "Instalación de paneles", archivo: "L012.html" },
        { titulo: "Mantenimiento preventivo", archivo: "L013.html" },
        { titulo: "Monitoreo y diagnóstico", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-003: Energía Eólica (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ene-003",
    cursoId: "ENE-003",
    titulo: "Energía Eólica",
    descripcion: "Aerogeneradores, parques eólicos, recurso eólico, diseño de turbinas, integración a red, impacto ambiental y economía eólica. Nivel L1-L2.",
    facultad: "ENE",
    nivel: "L1-L2",
    color: "#15803d",
    modulos: [
      { titulo: "Recurso eólico", lecciones: [
        { titulo: "Viento y energía cinética", archivo: "L001.html" },
        { titulo: "Medición del recurso eólico", archivo: "L002.html" },
        { titulo: "Atlas eólico", archivo: "L003.html" },
        { titulo: "Factores de capacidad", archivo: "L004.html" },
        { titulo: "Micro ubicación", archivo: "L005.html" }
      ]},
      { titulo: "Aerogeneradores y parques eólicos", lecciones: [
        { titulo: "Tipos de turbinas eólicas", archivo: "L006.html" },
        { titulo: "Componentes del aerogenerador", archivo: "L007.html" },
        { titulo: "Parques eólicos terrestres", archivo: "L008.html" },
        { titulo: "Parques eólicos marinos", archivo: "L009.html" },
        { titulo: "Red interna del parque", archivo: "L010.html" }
      ]},
      { titulo: "Integración e impacto", lecciones: [
        { titulo: "Integración al sistema eléctrico", archivo: "L011.html" },
        { titulo: "Impacto ambiental y social", archivo: "L012.html" },
        { titulo: "Economía eólica", archivo: "L013.html" },
        { titulo: "Operación y mantenimiento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-004: Almacenamiento de Energía (L2)
  // ------------------------------------------------------------
  {
    id: "ene-004",
    cursoId: "ENE-004",
    titulo: "Almacenamiento de Energía",
    descripcion: "Baterías, almacenamiento por bombeo, aire comprimido, hidrógeno, almacenamiento térmico y gestión de la energía almacenada. Nivel L2.",
    facultad: "ENE",
    nivel: "L2",
    color: "#15803d",
    modulos: [
      { titulo: "Baterías y almacenamiento electroquímico", lecciones: [
        { titulo: "Baterías de iones de litio", archivo: "L001.html" },
        { titulo: "Otras tecnologías de baterías", archivo: "L002.html" },
        { titulo: "Sistemas de gestión de baterías (BMS)", archivo: "L003.html" },
        { titulo: "Vida útil y degradación", archivo: "L004.html" },
        { titulo: "Reciclaje de baterías", archivo: "L005.html" }
      ]},
      { titulo: "Almacenamiento mecánico y térmico", lecciones: [
        { titulo: "Almacenamiento por bombeo", archivo: "L006.html" },
        { titulo: "Aire comprimido", archivo: "L007.html" },
        { titulo: "Volante de inercia", archivo: "L008.html" },
        { titulo: "Almacenamiento térmico", archivo: "L009.html" },
        { titulo: "Hielo y frío almacenado", archivo: "L010.html" }
      ]},
      { titulo: "Hidrógeno y gestión", lecciones: [
        { titulo: "Hidrógeno como vector energético", archivo: "L011.html" },
        { titulo: "Electrolisis y pilas de combustible", archivo: "L012.html" },
        { titulo: "Gestión de sistemas de almacenamiento", archivo: "L013.html" },
        { titulo: "Economía del almacenamiento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-005: Hidrógeno y Pila de Combustible (L2-L3)
  // ------------------------------------------------------------
  {
    id: "ene-005",
    cursoId: "ENE-005",
    titulo: "Hidrógeno y Pila de Combustible",
    descripcion: "Producción de hidrógeno, almacenamiento, distribución, pilas de combustible, aplicaciones en transporte e industria, economía del hidrógeno. Nivel L2-L3.",
    facultad: "ENE",
    nivel: "L2-L3",
    color: "#15803d",
    modulos: [
      { titulo: "Producción de hidrógeno", lecciones: [
        { titulo: "Tipos de hidrógeno (gris, azul, verde)", archivo: "L001.html" },
        { titulo: "Electrolisis del agua", archivo: "L002.html" },
        { titulo: "Reformado de metano", archivo: "L003.html" },
        { titulo: "Producción renovable", archivo: "L004.html" },
        { titulo: "Escalabilidad y costos", archivo: "L005.html" }
      ]},
      { titulo: "Almacenamiento y distribución", lecciones: [
        { titulo: "Almacenamiento de hidrógeno", archivo: "L006.html" },
        { titulo: "Transporte y distribución", archivo: "L007.html" },
        { titulo: "Infraestructura de repostaje", archivo: "L008.html" },
        { titulo: "Seguridad en manejo", archivo: "L009.html" },
        { titulo: "Normativa del hidrógeno", archivo: "L010.html" }
      ]},
      { titulo: "Pilas de combustible y aplicaciones", lecciones: [
        { titulo: "Pila de combustible de membrana", archivo: "L011.html" },
        { titulo: "Vehículos de hidrógeno", archivo: "L012.html" },
        { titulo: "Aplicaciones industriales", archivo: "L013.html" },
        { titulo: "Futuro de la economía del hidrógeno", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-006: Biomasa y Biocombustibles (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ene-006",
    cursoId: "ENE-006",
    titulo: "Biomasa y Biocombustibles",
    descripcion: "Tipos de biomasa, procesos de conversión, biocombustibles sólidos, líquidos y gaseosos, digestión anaeróbica, sostenibilidad y regulación. Nivel L1-L2.",
    facultad: "ENE",
    nivel: "L1-L2",
    color: "#15803d",
    modulos: [
      { titulo: "Tipos de biomasa", lecciones: [
        { titulo: "Biomasa agrícola y forestal", archivo: "L001.html" },
        { titulo: "Residuos urbanos y orgánicos", archivo: "L002.html" },
        { titulo: "Cultivos energéticos", archivo: "L003.html" },
        { titulo: "Algas y biomasa acuática", archivo: "L004.html" },
        { titulo: "Características energéticas", archivo: "L005.html" }
      ]},
      { titulo: "Procesos de conversión", lecciones: [
        { titulo: "Combustión directa", archivo: "L006.html" },
        { titulo: "Gasificación y pirólisis", archivo: "L007.html" },
        { titulo: "Digestión anaeróbica", archivo: "L008.html" },
        { titulo: "Producción de biogás", archivo: "L009.html" },
        { titulo: "Biodiésel y bioetanol", archivo: "L010.html" }
      ]},
      { titulo: "Sostenibilidad y regulación", lecciones: [
        { titulo: "Cadena de valor sostenible", archivo: "L011.html" },
        { titulo: "Certificación de biomasa", archivo: "L012.html" },
        { titulo: "Impacto en uso de suelo", archivo: "L013.html" },
        { titulo: "Regulación de biocombustibles", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-007: Eficiencia Energética (L1)
  // ------------------------------------------------------------
  {
    id: "ene-007",
    cursoId: "ENE-007",
    titulo: "Eficiencia Energética",
    descripcion: "Auditorías energéticas, ahorro en edificios, iluminación eficiente, climatización, motores eléctricos, normativa y certificaciones. Nivel L1.",
    facultad: "ENE",
    nivel: "L1",
    color: "#15803d",
    modulos: [
      { titulo: "Auditorías energéticas", lecciones: [
        { titulo: "¿Qué es una auditoría energética?", archivo: "L001.html" },
        { titulo: "Metodología de auditoría", archivo: "L002.html" },
        { titulo: "Instrumentación y medición", archivo: "L003.html" },
        { titulo: "Análisis de consumo", archivo: "L004.html" },
        { titulo: "Informe y recomendaciones", archivo: "L005.html" }
      ]},
      { titulo: "Eficiencia en edificios", lecciones: [
        { titulo: "Aislamiento térmico", archivo: "L006.html" },
        { titulo: "Ventanas y envolvente", archivo: "L007.html" },
        { titulo: "Iluminación LED y eficiente", archivo: "L008.html" },
        { titulo: "Climatización eficiente", archivo: "L009.html" },
        { titulo: "Domotica y control", archivo: "L010.html" }
      ]},
      { titulo: "Motores y equipos", lecciones: [
        { titulo: "Motores eléctricos eficientes", archivo: "L011.html" },
        { titulo: "Variadores de frecuencia", archivo: "L012.html" },
        { titulo: "Certificaciones energéticas", archivo: "L013.html" },
        { titulo: "Normativa de eficiencia", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-008: Redes Eléctricas y Microgrids (L2-L3)
  // ------------------------------------------------------------
  {
    id: "ene-008",
    cursoId: "ENE-008",
    titulo: "Redes Eléctricas y Microgrids",
    descripcion: "Sistemas de distribución, microredes, generación distribuida, gestión de la demanda, almacenamiento en red, estabilidad y regulación. Nivel L2-L3.",
    facultad: "ENE",
    nivel: "L2-L3",
    color: "#15803d",
    modulos: [
      { titulo: "Sistemas de distribución", lecciones: [
        { titulo: "Redes de transmisión y distribución", archivo: "L001.html" },
        { titulo: "Subestaciones eléctricas", archivo: "L002.html" },
        { titulo: "Protección de redes", archivo: "L003.html" },
        { titulo: "Calidad de la energía", archivo: "L004.html" },
        { titulo: "Pérdidas en la red", archivo: "L005.html" }
      ]},
      { titulo: "Microredes y generación distribuida", lecciones: [
        { titulo: "Qué es una microred", archivo: "L006.html" },
        { titulo: "Generación distribuida", archivo: "L007.html" },
        { titulo: "Operación en isla y conectada", archivo: "L008.html" },
        { titulo: "Control de microredes", archivo: "L009.html" },
        { titulo: "Interconexión a la red principal", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de la demanda", lecciones: [
        { titulo: "Gestión de la demanda (DSM)", archivo: "L011.html" },
        { titulo: "Respuesta a la demanda", archivo: "L012.html" },
        { titulo: "Estabilidad de la red con renovables", archivo: "L013.html" },
        { titulo: "Regulación de redes inteligentes", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-009: Energía Geotérmica (L2)
  // ------------------------------------------------------------
  {
    id: "ene-009",
    cursoId: "ENE-009",
    titulo: "Energía Geotérmica",
    descripcion: "Recurso geotérmico, centrales geotérmicas, bombas de calor, calefacción urbana, perforación, impacto ambiental y economía geotérmica. Nivel L2.",
    facultad: "ENE",
    nivel: "L2",
    color: "#15803d",
    modulos: [
      { titulo: "Recurso geotérmico", lecciones: [
        { titulo: "Calor de la Tierra", archivo: "L001.html" },
        { titulo: "Tipos de yacimientos geotérmicos", archivo: "L002.html" },
        { titulo: "Exploración geotérmica", archivo: "L003.html" },
        { titulo: "Perforación de pozos", archivo: "L004.html" },
        { titulo: "Caracterización del recurso", archivo: "L005.html" }
      ]},
      { titulo: "Centrales geotérmicas", lecciones: [
        { titulo: "Centrales de vapor seco", archivo: "L006.html" },
        { titulo: "Centrales de vapor flash", archivo: "L007.html" },
        { titulo: "Centrales de ciclo binario", archivo: "L008.html" },
        { titulo: "Turbinas geotérmicas", archivo: "L009.html" },
        { titulo: "Inyección de fluidos", archivo: "L010.html" }
      ]},
      { titulo: "Bombeo de calor y aplicaciones", lecciones: [
        { titulo: "Bombas de calor geotérmicas", archivo: "L011.html" },
        { titulo: "Calefacción urbana geotérmica", archivo: "L012.html" },
        { titulo: "Impacto ambiental", archivo: "L013.html" },
        { titulo: "Economía de proyectos geotérmicos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ENE-010: Transición Energética y Política (L3-L4)
  // ------------------------------------------------------------
  {
    id: "ene-010",
    cursoId: "ENE-010",
    titulo: "Transición Energética y Política",
    descripcion: "Descarbonización, acuerdos internacionales, mercados de carbono, política energética, planificación de la transición, financiación verde y futuro energético. Nivel L3-L4.",
    facultad: "ENE",
    nivel: "L3-L4",
    color: "#15803d",
    modulos: [
      { titulo: "Descarbonización y acuerdos", lecciones: [
        { titulo: "Acuerdo de París y metas climáticas", archivo: "L001.html" },
        { titulo: "Descarbonización de la economía", archivo: "L002.html" },
        { titulo: "Neutralidad de carbono", archivo: "L003.html" },
        { titulo: "Mercados de carbono", archivo: "L004.html" },
        { titulo: "Precio del carbono", archivo: "L005.html" }
      ]},
      { titulo: "Política y planificación", lecciones: [
        { titulo: "Política energética nacional", archivo: "L006.html" },
        { titulo: "Planes nacionales de energía", archivo: "L007.html" },
        { titulo: "Incentivos y subsidios", archivo: "L008.html" },
        { titulo: "Regulación del sector eléctrico", archivo: "L009.html" },
        { titulo: "Justicia energética", archivo: "L010.html" }
      ]},
      { titulo: "Financiación y futuro", lecciones: [
        { titulo: "Financiación verde y climática", archivo: "L011.html" },
        { titulo: "Bonos verdes y sostenibles", archivo: "L012.html" },
        { titulo: "Escenarios futuros de energía", archivo: "L013.html" },
        { titulo: "Liderazgo en la transición", archivo: "L014.html" }
      ]}
    ]
  }
];