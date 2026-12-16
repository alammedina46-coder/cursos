// ============================================================================
// Open Knowledge - Definición de cursos HOT (Hotelería y Hospitalidad)
// Facultad: HOT - Color: #e17055
// 10 cursos: hot-001 (L0-L1 → cursos-l0), hot-002 a hot-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // HOT-001: Fundamentos de Hotelería (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "hot-001",
    cursoId: "HOT-001",
    titulo: "Fundamentos de Hotelería",
    descripcion: "Introducción a la industria hotelera: tipos de alojamiento, operaciones básicas, atención al huésped, gestión de recepción y fundamentos de servicio al cliente. Curso de nivel L0 para personas sin experiencia en hotelería.",
    facultad: "HOT",
    nivel: "L0-L1",
    color: "#e17055",
    modulos: [
      { titulo: "Introducción a la hotelería", lecciones: [
        { titulo: "Historia y evolución de la hotelería", archivo: "L001.html" },
        { titulo: "Tipos de alojamiento hotelero", archivo: "L002.html" },
        { titulo: "Clasificación de hoteles", archivo: "L003.html" },
        { titulo: "Estructura organizativa hotelera", archivo: "L004.html" },
        { titulo: "Departamentos del hotel", archivo: "L005.html" }
      ]},
      { titulo: "Operaciones de recepción", lecciones: [
        { titulo: "Check-in y check-out", archivo: "L006.html" },
        { titulo: "Reservas y gestión de habitaciones", archivo: "L007.html" },
        { titulo: "Check-in anticipado y salida tardía", archivo: "L008.html" },
        { titulo: "Overbooking y gestión de ocupación", archivo: "L009.html" },
        { titulo: "Manejo de quejas en recepción", archivo: "L010.html" }
      ]},
      { titulo: "Atención al huésped", lecciones: [
        { titulo: "Servicio al cliente en hotelería", archivo: "L011.html" },
        { titulo: "Comunicación con huéspedes", archivo: "L012.html" },
        { titulo: "Personalización del servicio", archivo: "L013.html" },
        { titulo: "Fidelización de huéspedes", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-002: Gestión de Alimentos y Bebidas (L1)
  // ------------------------------------------------------------
  {
    id: "hot-002",
    cursoId: "HOT-002",
    titulo: "Gestión de Alimentos y Bebidas",
    descripcion: "Operaciones de restaurantes hoteleros, bares, room service, banquetes, control de inventarios, costos de alimentos y bebidas, y normas de higiene y seguridad alimentaria. Nivel L1.",
    facultad: "HOT",
    nivel: "L1",
    color: "#e17055",
    modulos: [
      { titulo: "Operaciones de F&B", lecciones: [
        { titulo: "Tipos de restaurantes hoteleros", archivo: "L001.html" },
        { titulo: "Room service y servicio en cámara", archivo: "L002.html" },
        { titulo: "Bar y coctelería hotelera", archivo: "L003.html" },
        { titulo: "Banquetes y eventos", archivo: "L004.html" },
        { titulo: "Menú y carta de vinos", archivo: "L005.html" }
      ]},
      { titulo: "Control de costos e inventarios", lecciones: [
        { titulo: "Costo de alimentos y bebidas", archivo: "L006.html" },
        { titulo: "Control de inventarios F&B", archivo: "L007.html" },
        { titulo: "Gestión de proveedores", archivo: "L008.html" },
        { titulo: "Margen de ganancia en F&B", archivo: "L009.html" },
        { titulo: "Reducción de desperdicios", archivo: "L010.html" }
      ]},
      { titulo: "Higiene y seguridad alimentaria", lecciones: [
        { titulo: "Normas de manipulación de alimentos", archivo: "L011.html" },
        { titulo: "HACCP en hotelería", archivo: "L012.html" },
        { titulo: "Limpieza y desinfección de cocina", archivo: "L013.html" },
        { titulo: "Seguridad en el servicio de alimentos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-003: Limpieza y Mantenimiento de Habitaciones (L1-L2)
  // ------------------------------------------------------------
  {
    id: "hot-003",
    cursoId: "HOT-003",
    titulo: "Limpieza y Mantenimiento de Habitaciones",
    descripcion: "Operaciones de limpieza de habitaciones, pisos públicos, lavandería, control de inventarios de amenities, manejo de equipos de limpieza y estándares de calidad en limpieza hotelera. Nivel L1-L2.",
    facultad: "HOT",
    nivel: "L1-L2",
    color: "#e17055",
    modulos: [
      { titulo: "Limpieza de habitaciones", lecciones: [
        { titulo: "Estándares de limpieza hotelera", archivo: "L001.html" },
        { titulo: "Procedimiento de limpieza de habitación", archivo: "L002.html" },
        { titulo: "Cambio de ropa de cama y toallas", archivo: "L003.html" },
        { titulo: "Limpieza de baños", archivo: "L004.html" },
        { titulo: "Amenities y abastecimiento", archivo: "L005.html" }
      ]},
      { titulo: "Áreas públicas y lavandería", lecciones: [
        { titulo: "Limpieza de pisos públicos", archivo: "L006.html" },
        { titulo: "Operaciones de lavandería", archivo: "L007.html" },
        { titulo: "Gestión de uniformes y lencería", archivo: "L008.html" },
        { titulo: "Control de inventarios de limpieza", archivo: "L009.html" },
        { titulo: "Mantenimiento de equipos de limpieza", archivo: "L010.html" }
      ]},
      { titulo: "Calidad y seguridad en limpieza", lecciones: [
        { titulo: "Inspección de calidad de limpieza", archivo: "L011.html" },
        { titulo: "Seguridad del personal de limpieza", archivo: "L012.html" },
        { titulo: "Productos y químicos de limpieza", archivo: "L013.html" },
        { titulo: "Sostenibilidad en limpieza hotelera", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-004: Revenue Management Hotelero (L2)
  // ------------------------------------------------------------
  {
    id: "hot-004",
    cursoId: "HOT-004",
    titulo: "Revenue Management Hotelero",
    descripcion: "Estrategias de fijación de precios, gestión de ocupación, overbooking controlado, segmentación de mercado, canales de distribución y optimización de ingresos por habitación disponible. Nivel L2.",
    facultad: "HOT",
    nivel: "L2",
    color: "#e17055",
    modulos: [
      { titulo: "Fundamentos de revenue management", lecciones: [
        { titulo: "Qué es el revenue management", archivo: "L001.html" },
        { titulo: "RevPAR, ADR y ocupación", archivo: "L002.html" },
        { titulo: "Segmentación de mercado hotelero", archivo: "L003.html" },
        { titulo: "Estrategias de precios dinámicos", archivo: "L004.html" },
        { titulo: "Gestión de inventario de habitaciones", archivo: "L005.html" }
      ]},
      { titulo: "Canales de distribución", lecciones: [
        { titulo: "OTA y canales online", archivo: "L006.html" },
        { titulo: "Reservas directas vs. terceros", archivo: "L007.html" },
        { titulo: "Gestión de comisiones", archivo: "L008.html" },
        { titulo: "Metabuscadores y publicidad", archivo: "L009.html" },
        { titulo: "Distribución global (GDS)", archivo: "L010.html" }
      ]},
      { titulo: "Optimización de ingresos", lecciones: [
        { titulo: "Overbooking estratégico", archivo: "L011.html" },
        { titulo: "Up-selling y cross-selling", archivo: "L012.html" },
        { titulo: "Paquetes y promociones", archivo: "L013.html" },
        { titulo: "Análisis de desempeño de ingresos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-005: Eventos y Banquetes (L2-L3)
  // ------------------------------------------------------------
  {
    id: "hot-005",
    cursoId: "HOT-005",
    titulo: "Eventos y Banquetes",
    descripcion: "Planificación y ejecución de eventos sociales y corporativos en hoteles: bodas, conferencias, reuniones, banquetes, logística de eventos, personal especializado y coordinación con proveedores. Nivel L2-L3.",
    facultad: "HOT",
    nivel: "L2-L3",
    color: "#e17055",
    modulos: [
      { titulo: "Tipos de eventos hoteleros", lecciones: [
        { titulo: "Eventos sociales (bodas, cumpleaños)", archivo: "L001.html" },
        { titulo: "Eventos corporativos (conferencias, reuniones)", archivo: "L002.html" },
        { titulo: "Banquetes y cenas de gala", archivo: "L003.html" },
        { titulo: "Coffee breaks y recepciones", archivo: "L004.html" },
        { titulo: "Eventos híbridos y virtuales", archivo: "L005.html" }
      ]},
      { titulo: "Planificación y logística", lecciones: [
        { titulo: "Brief del cliente y requisitos", archivo: "L006.html" },
        { titulo: "Espacios y configuración de salones", archivo: "L007.html" },
        { titulo: "Audiovisuales y tecnología", archivo: "L008.html" },
        { titulo: "Menú y servicio de banquetes", archivo: "L009.html" },
        { titulo: "Personal y staff para eventos", archivo: "L010.html" }
      ]},
      { titulo: "Ejecución y cierre de eventos", lecciones: [
        { titulo: "Día del evento: operaciones", archivo: "L011.html" },
        { titulo: "Gestión de imprevistos", archivo: "L012.html" },
        { titulo: "Cierre y facturación", archivo: "L013.html" },
        { titulo: "Evaluación y retroalimentación del cliente", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-006: Gestión de Calidad y Servicio al Cliente (L3)
  // ------------------------------------------------------------
  {
    id: "hot-006",
    cursoId: "HOT-006",
    titulo: "Gestión de Calidad y Servicio al Cliente",
    descripcion: "Estándares de calidad hotelera, medición de satisfacción del huésped, quejas y reclamaciones, programas de fidelidad, servicio de lujo y excelencia en la atención al cliente. Nivel L3.",
    facultad: "HOT",
    nivel: "L3",
    color: "#e17055",
    modulos: [
      { titulo: "Estándares de calidad hotelera", lecciones: [
        { titulo: "Certificaciones de calidad (ISO, AAA, etc.)", archivo: "L001.html" },
        { titulo: "Estándares de servicio de lujo", archivo: "L002.html" },
        { titulo: "Auditorías de calidad interna", archivo: "L003.html" },
        { titulo: "Mistery shopper y evaluación externa", archivo: "L004.html" },
        { titulo: "Indicadores de calidad (KPIs)", archivo: "L005.html" }
      ]},
      { titulo: "Satisfacción del huésped", lecciones: [
        { titulo: "Medición de satisfacción (encuestas, NPS)", archivo: "L006.html" },
        { titulo: "Reseñas online y reputación", archivo: "L007.html" },
        { titulo: "Respuesta a quejas y reclamaciones", archivo: "L008.html" },
        { titulo: "Recuperación del servicio", archivo: "L009.html" },
        { titulo: "Análisis de feedback del huésped", archivo: "L010.html" }
      ]},
      { titulo: "Programas de fidelidad y servicio premium", lecciones: [
        { titulo: "Programas de lealtad hotelera", archivo: "L011.html" },
        { titulo: "Servicio de conserjería", archivo: "L012.html" },
        { titulo: "Atención a VIP y huéspedes especiales", archivo: "L013.html" },
        { titulo: "Experiencia del huésped omnicanal", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-007: Tecnología Hotelera y PMS (L3-L4)
  // ------------------------------------------------------------
  {
    id: "hot-007",
    cursoId: "HOT-007",
    titulo: "Tecnología Hotelera y PMS",
    descripcion: "Sistemas de gestión hotelera (PMS), check-in online, llaves digitales, automatización de operaciones, integración con canales de distribución y transformación digital en hotelería. Nivel L3-L4.",
    facultad: "HOT",
    nivel: "L3-L4",
    color: "#e17055",
    modulos: [
      { titulo: "Sistemas PMS y operaciones", lecciones: [
        { titulo: "Qué es un PMS hotelero", archivo: "L001.html" },
        { titulo: "Módulos de un PMS (reservas, recepción, F&B)", archivo: "L002.html" },
        { titulo: "Check-in online y móvil", archivo: "L003.html" },
        { titulo: "Llaves digitales y acceso sin contacto", archivo: "L004.html" },
        { titulo: "Gestión de inventario y housekeeping digital", archivo: "L005.html" }
      ]},
      { titulo: "Automatización y transformación digital", lecciones: [
        { titulo: "Chatbots y asistentes virtuales", archivo: "L006.html" },
        { titulo: "Internet de las cosas (IoT) en hoteles", archivo: "L007.html" },
        { titulo: "Habitaciones inteligentes", archivo: "L008.html" },
        { titulo: "Automatización de marketing hotelero", archivo: "L009.html" },
        { titulo: "Data analytics para hoteles", archivo: "L010.html" }
      ]},
      { titulo: "Integración y ecosistema digital", lecciones: [
        { titulo: "Channel manager y conectividad", archivo: "L011.html" },
        { titulo: "Integración con OTAs y metabuscadores", archivo: "L012.html" },
        { titulo: "Seguridad de datos y privacidad", archivo: "L013.html" },
        { titulo: "Futuro de la tecnología hotelera", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-008: Sostenibilidad Hotelera (L3-L4)
  // ------------------------------------------------------------
  {
    id: "hot-008",
    cursoId: "HOT-008",
    titulo: "Sostenibilidad Hotelera",
    descripcion: "Prácticas sostenibles en hotelería: eficiencia energética, gestión del agua, reducción de residuos, abastecimiento local, certificaciones verdes y responsabilidad social corporativa en la industria hotelera. Nivel L3-L4.",
    facultad: "HOT",
    nivel: "L3-L4",
    color: "#e17055",
    modulos: [
      { titulo: "Eficiencia energética y agua", lecciones: [
        { titulo: "Gestión de energía en hoteles", archivo: "L001.html" },
        { titulo: "Consumo y ahorro de agua", archivo: "L002.html" },
        { titulo: "Energías renovables en hotelería", archivo: "L003.html" },
        { titulo: "Iluminación y climatización eficiente", archivo: "L004.html" },
        { titulo: "Monitoreo y reporte de consumo", archivo: "L005.html" }
      ]},
      { titulo: "Gestión de residuos y abastecimiento", lecciones: [
        { titulo: "Reducción y gestión de residuos", archivo: "L006.html" },
        { titulo: "Plástico cero y economía circular", archivo: "L007.html" },
        { titulo: "Abastecimiento local y sostenible", archivo: "L008.html" },
        { titulo: "Menús sostenibles y KM 0", archivo: "L009.html" },
        { titulo: "Gestión de alimentos sobrantes", archivo: "L010.html" }
      ]},
      { titulo: "Certificaciones y RSC hotelera", lecciones: [
        { titulo: "Certificaciones verdes (LEED, Green Key)", archivo: "L011.html" },
        { titulo: "Responsabilidad social corporativa", archivo: "L012.html" },
        { titulo: "Impacto comunitario y local", archivo: "L013.html" },
        { titulo: "Reporte de sostenibilidad hotelera", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-009: Liderazgo y Gestión de Equipos Hoteleros (L4)
  // ------------------------------------------------------------
  {
    id: "hot-009",
    cursoId: "HOT-009",
    titulo: "Liderazgo y Gestión de Equipos Hoteleros",
    descripcion: "Liderazgo en la industria hotelera, gestión de equipos multidisciplinarios, capacitación continua, desarrollo de habilidades blandas, resolución de conflictos y cultura organizacional hotelera. Nivel L4.",
    facultad: "HOT",
    nivel: "L4",
    color: "#e17055",
    modulos: [
      { titulo: "Liderazgo en hotelería", lecciones: [
        { titulo: "Estilos de liderazgo hotelero", archivo: "L001.html" },
        { titulo: "Liderazgo por el ejemplo", archivo: "L002.html" },
        { titulo: "Toma de decisiones en operaciones", archivo: "L003.html" },
        { "titulo": "Comunicación de visión y valores", archivo: "L004.html" },
        { titulo: "Desarrollo de líderes emergentes", archivo: "L005.html" }
      ]},
      { titulo: "Gestión de equipos y capital humano", lecciones: [
        { titulo: "Reclutamiento y selección hotelera", archivo: "L006.html" },
        { titulo: "Capacitación y desarrollo del personal", archivo: "L007.html" },
        { titulo: "Evaluación de desempeño", archivo: "L008.html" },
        { titulo: "Motivación y reconocimiento", archivo: "L009.html" },
        { "titulo": "Retención de talento hotelero", archivo: "L010.html" }
      ]},
      { titulo: "Cultura organizacional y conflictos", lecciones: [
        { titulo: "Cultura de servicio hotelero", archivo: "L011.html" },
        { titulo: "Resolución de conflictos internos", archivo: "L012.html" },
        { "titulo": "Gestión de crisis de personal", archivo: "L013.html" },
        { titulo: "Legado y sucesión en liderazgo hotelero", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // HOT-010: Consultoría y Gestión Hotelera Avanzada (L4)
  // ------------------------------------------------------------
  {
    id: "hot-010",
    cursoId: "HOT-010",
    titulo: "Consultoría y Gestión Hotelera Avanzada",
    descripcion: "Consultoría hotelera, auditorías operativas, reestructuración de negocios hoteleros, expansión y franquicias, gestión de cadenas hoteleras y estrategia de negocio a nivel corporativo. Nivel L4.",
    facultad: "HOT",
    nivel: "L4",
    color: "#e17055",
    modulos: [
      { titulo: "Consultoría hotelera", lecciones: [
        { titulo: "Qué hace un consultor hotelero", archivo: "L001.html" },
        { titulo: "Auditorías operativas y diagnósticos", archivo: "L002.html" },
        { "titulo": "Planes de mejoramiento operativo", archivo: "L003.html" },
        { titulo: "Implementación de cambios organizacionales", archivo: "L004.html" },
        { titulo: "Medición de impacto de consultoría", archivo: "L005.html" }
      ]},
      { titulo: "Expansión y cadenas hoteleras", lecciones: [
        { titulo: "Franquicias y marcas hoteleras", archivo: "L006.html" },
        { titulo: "Gestión de cadenas hoteleras", archivo: "L007.html" },
        { "titulo": "Expansión internacional de hoteles", archivo: "L008.html" },
        { titulo: "Alianzas estratégicas en hotelería", archivo: "L009.html" },
        { "titulo": "Due diligence en adquisiciones hoteleras", archivo: "L010.html" }
      ]},
      { titulo: "Estrategia corporativa hotelera", lecciones: [
        { titulo: "Planificación estratégica hotelera", archivo: "L011.html" },
        { "titulo": "Análisis competitivo del sector", archivo: "L012.html" },
        { titulo: "Innovación y nuevos modelos de negocio", archivo: "L013.html" },
        { "titulo": "Liderazgo corporativo en hospitalidad", archivo: "L014.html" }
      ]}
    ]
  }
];