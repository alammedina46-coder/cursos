// ============================================================================
// Open Knowledge - Definición de cursos TUR (Turismo y Hospitalidad)
// Facultad: TUR - Color: #be185d
// 10 cursos: tur-001 (L0-L1 → cursos-l0), tur-002 a tur-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // TUR-001: Introducción al Turismo (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "tur-001",
    cursoId: "TUR-001",
    titulo: "Introducción al Turismo",
    descripcion: "Fundamentos del turismo, tipos de turismo, destinos, agencias de viajes, operadores turísticos, hospitalidad y fundamentos de la industria turística. Curso de nivel L0 para personas sin conocimientos previos de turismo.",
    facultad: "TUR",
    nivel: "L0-L1",
    color: "#be185d",
    modulos: [
      { titulo: "Fundamentos del turismo", lecciones: [
        { titulo: "¿Qué es el turismo?", archivo: "L001.html" },
        { titulo: "Historia del turismo", archivo: "L002.html" },
        { titulo: "Tipos de turismo", archivo: "L003.html" },
        { titulo: "Motivaciones del viajero", archivo: "L004.html" },
        { titulo: "Impacto del turismo", archivo: "L005.html" }
      ]},
      { titulo: "Destinos y productos turísticos", lecciones: [
        { titulo: "Destinos turísticos", archivo: "L006.html" },
        { titulo: "Atractivos turísticos", archivo: "L007.html" },
        { titulo: "Productos turísticos", archivo: "L008.html" },
        { titulo: "Embalaje y diseño de productos", archivo: "L009.html" },
        { titulo: "Ciclo de vida del destino", archivo: "L010.html" }
      ]},
      { titulo: "Agencias y operadores", lecciones: [
        { titulo: "Agencias de viajes", archivo: "L011.html" },
        { titulo: "Operadores turísticos", archivo: "L012.html" },
        { titulo: "Canales de distribución", archivo: "L013.html" },
        { titulo: "Venta de servicios turísticos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-002: Gestión Hotelera (L1-L2)
  // ------------------------------------------------------------
  {
    id: "tur-002",
    cursoId: "TUR-002",
    titulo: "Gestión Hotelera",
    descripcion: "Operaciones hoteleras, recepción, limpieza, alimentos y bebidas, reservaciones, revenue management, servicio al cliente y administración hotelera. Nivel L1-L2.",
    facultad: "TUR",
    nivel: "L1-L2",
    color: "#be185d",
    modulos: [
      { titulo: "Operaciones de recepción", lecciones: [
        { titulo: "Departamento de recepción", archivo: "L001.html" },
        { titulo: "Check-in y check-out", archivo: "L002.html" },
        { titulo: "Reservaciones y overbooking", archivo: "L003.html" },
        { titulo: "Check-in online y móvil", archivo: "L004.html" },
        { titulo: "Quejas y reclamaciones de huéspedes", archivo: "L005.html" }
      ]},
      { titulo: "Limpieza y mantenimiento", lecciones: [
        { titulo: "Departamento de limpieza", archivo: "L006.html" },
        { titulo: "Protocolo de limpieza de habitaciones", archivo: "L007.html" },
        { titulo: "Gestión de inventario de lencería", archivo: "L008.html" },
        { titulo: "Mantenimiento de instalaciones", archivo: "L009.html" },
        { titulo: "Control de plagas y sanidad", archivo: "L010.html" }
      ]},
      { titulo: "Alimentos y bebidas", lecciones: [
        { titulo: "Restaurantes de hotel", archivo: "L011.html" },
        { titulo: "Servicio de habitaciones", archivo: "L012.html" },
        { titulo: "Bar y coctelería", archivo: "L013.html" },
        { titulo: "Eventos y banquetes", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-003: Servicio al Cliente en Turismo (L1)
  // ------------------------------------------------------------
  {
    id: "tur-003",
    cursoId: "TUR-003",
    titulo: "Servicio al Cliente en Turismo",
    descripcion: "Atención al cliente, comunicación efectiva, manejo de quejas, experiencia del cliente, lealtad, estándares de servicio y cultura de hospitalidad. Nivel L1.",
    facultad: "TUR",
    nivel: "L1",
    color: "#be185d",
    modulos: [
      { titulo: "Atención al cliente", lecciones: [
        { titulo: "Importancia del servicio al cliente", archivo: "L001.html" },
        { titulo: "Comunicación efectiva", archivo: "L002.html" },
        { titulo: "Empatía y escucha activa", archivo: "L003.html" },
        { titulo: "Estándares de servicio", archivo: "L004.html" },
        { titulo: "Momentos de la verdad", archivo: "L005.html" }
      ]},
      { titulo: "Experiencia del cliente", lecciones: [
        { titulo: "Journey map del cliente", archivo: "L006.html" },
        { titulo: "Experiencia omnicanal", archivo: "L007.html" },
        { titulo: "Personalización del servicio", archivo: "L008.html" },
        { titulo: "Sorpresa y deleite al cliente", archivo: "L009.html" },
        { titulo: "Medición de satisfacción", archivo: "L010.html" }
      ]},
      { titulo: "Quejas y lealtad", lecciones: [
        { titulo: "Manejo de quejas y reclamos", archivo: "L011.html" },
        { titulo: "Recuperación del servicio", archivo: "L012.html" },
        { titulo: "Programas de lealtad", archivo: "L013.html" },
        { titulo: "Cultura de hospitalidad", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-004: Turismo Sostenible (L1-L2)
  // ------------------------------------------------------------
  {
    id: "tur-004",
    cursoId: "TUR-004",
    titulo: "Turismo Sostenible",
    descripcion: "Turismo responsable, ecoturismo, turismo comunitario, conservación, impacto ambiental y social, certificaciones de sostenibilidad y gestión de destinos sostenibles. Nivel L1-L2.",
    facultad: "TUR",
    nivel: "L1-L2",
    color: "#be185d",
    modulos: [
      { titulo: "Turismo responsable", lecciones: [
        { titulo: "Turismo sostenible vs convencional", archivo: "L001.html" },
        { titulo: "Principios del turismo responsable", archivo: "L002.html" },
        { titulo: "Ecoturismo", archivo: "L003.html" },
        { titulo: "Turismo comunitario", archivo: "L004.html" },
        { titulo: "Turismo de naturaleza", archivo: "L005.html" }
      ]},
      { titulo: "Impacto y conservación", lecciones: [
        { titulo: "Impacto ambiental del turismo", archivo: "L006.html" },
        { titulo: "Impacto social y cultural", archivo: "L007.html" },
        { titulo: "Conservación de áreas protegidas", archivo: "L008.html" },
        { titulo: "Gestión de visitantes en áreas naturales", archivo: "L009.html" },
        { titulo: "Carrying capacity", archivo: "L010.html" }
      ]},
      { titulo: "Certificaciones y gestión", lecciones: [
        { titulo: "Certificaciones de sostenibilidad", archivo: "L011.html" },
        { titulo: "Gestión de destinos sostenibles", archivo: "L012.html" },
        { titulo: "Involucramiento de comunidades", archivo: "L013.html" },
        { titulo: "Futuro del turismo sostenible", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-005: Organización de Eventos y Congresos (L2)
  // ------------------------------------------------------------
  {
    id: "tur-005",
    cursoId: "TUR-005",
    titulo: "Organización de Eventos y Congresos",
    descripcion: "Planificación de eventos, MICE (reuniones, incentivos, conferencias, exposiciones), logística de eventos, proveedores, presupuestos y ejecución de congresos. Nivel L2.",
    facultad: "TUR",
    nivel: "L2",
    color: "#be185d",
    modulos: [
      { titulo: "Industria MICE", lecciones: [
        { titulo: "¿Qué es MICE?", archivo: "L001.html" },
        { titulo: "Tipos de eventos corporativos", archivo: "L002.html" },
        { titulo: "Congresos y convenciones", archivo: "L003.html" },
        { titulo: "Ferias y exposiciones", archivo: "L004.html" },
        { titulo: "Incentivos y team building", archivo: "L005.html" }
      ]},
      { titulo: "Planificación de eventos", lecciones: [
        { titulo: "Ciclo de planificación de eventos", archivo: "L006.html" },
        { titulo: "Selección de sedes y venues", archivo: "L007.html" },
        { titulo: "Logística de eventos", archivo: "L008.html" },
        { titulo: "Proveedores y contratación", archivo: "L009.html" },
        { titulo: "Presupuesto de eventos", archivo: "L010.html" }
      ]},
      { titulo: "Ejecución y evaluación", lecciones: [
        { titulo: "Operativo del día del evento", archivo: "L011.html" },
        { titulo: "Registro y acreditación", archivo: "L012.html" },
        { titulo: "Evaluación post-evento", archivo: "L013.html" },
        { titulo: "Tendencias en eventos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-006: Gastronomía y Turismo Culinario (L2)
  // ------------------------------------------------------------
  {
    id: "tur-006",
    cursoId: "TUR-006",
    titulo: "Gastronomía y Turismo Culinario",
    descripcion: "Gastronomía local e internacional, rutas gastronómicas, turismo de alimentos, mercados, festivales culinarios, maridaje y experiencia gastronómica. Nivel L2.",
    facultad: "TUR",
    nivel: "L2",
    color: "#be185d",
    modulos: [
      { titulo: "Gastronomía y cultura alimentaria", lecciones: [
        { titulo: "Gastronomía como producto turístico", archivo: "L001.html" },
        { titulo: "Cocina local y regional", archivo: "L002.html" },
        { titulo: "Cocina internacional", archivo: "L003.html" },
        { titulo: "Ingredientes y productos locales", archivo: "L004.html" },
        { titulo: "Técnicas culinarias tradicionales", archivo: "L005.html" }
      ]},
      { titulo: "Turismo culinario", lecciones: [
        { titulo: "Rutas gastronómicas", archivo: "L006.html" },
        { titulo: "Mercados y puestos de comida", archivo: "L007.html" },
        { titulo: "Festivales culinarios", archivo: "L008.html" },
        { turismo: "Turismo del vino y cerveza artesanal", archivo: "L009.html" },
        { titulo: "Clases de cocina para turistas", archivo: "L010.html" }
      ]},
      { titulo: "Experiencia gastronómica", lecciones: [
        { titulo: "Maridaje y sensorialidad", archivo: "L011.html" },
        { titulo: "Restaurantes como atractivo", archivo: "L012.html" },
        { titulo: "Street food y gastronomía callejera", archivo: "L013.html" },
        { titulo: "Futuro del turismo culinario", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-007: Revenue Management Hotelero (L2-L3)
  // ------------------------------------------------------------
  {
    id: "tur-007",
    cursoId: "TUR-007",
    titulo: "Revenue Management Hotelero",
    descripcion: "Gestión de ingresos, precios dinámicos, sobreventa, segmentación de mercado, canales de distribución, optimización de ocupación y yield management. Nivel L2-L3.",
    facultad: "TUR",
    nivel: "L2-L3",
    color: "#be185d",
    modulos: [
      { titulo: "Fundamentos de revenue management", lecciones: [
        { titulo: "¿Qué es revenue management?", archivo: "L001.html" },
        { titulo: "Disponibilidad y tarificación", archivo: "L002.html" },
        { titulo: "Segmentación de mercado hotelero", archivo: "L003.html" },
        { titulo: "Canales de distribución", archivo: "L004.html" },
        { titulo: "OTA y canales directos", archivo: "L005.html" }
      ]},
      { titulo: "Precios y ocupación", lecciones: [
        { titulo: "Precios dinámicos", archivo: "L006.html" },
        { todo: "Sobreventa y gestión de inventario", archivo: "L007.html" },
        { titulo: "Ocupación y ADR", archivo: "L008.html" },
        { titulo: "RevPAR y RevPOR", archivo: "L009.html" },
        { titulo: "Yield management", archivo: "L010.html" }
      ]},
      { titulo: "Estrategias y optimización", lecciones: [
        { titulo: "Estrategias de precios por segmento", archivo: "L011.html" },
        { titulo: "Promociones y paquetes", archivo: "L012.html" },
        { titulo: "Análisis de competencia", archivo: "L013.html" },
        { titulo: "Futuro del revenue management", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-008: Destinos Turísticos y Atractivos (L2-L3)
  // ------------------------------------------------------------
  {
    id: "tur-008",
    cursoId: "TUR-008",
    titulo: "Destinos Turísticos y Atractivos",
    descripcion: "Desarrollo de destinos, planificación turística, atractivos naturales y culturales, infraestructura turística, señalización, accesibilidad y gestión de destinos. Nivel L2-L3.",
    facultad: "TUR",
    nivel: "L2-L3",
    color: "#be185d",
    modulos: [
      { titulo: "Desarrollo de destinos", lecciones: [
        { titulo: "Planificación de destinos turísticos", archivo: "L001.html" },
        { titulo: "Ciclo de vida del destino", archivo: "L002.html" },
        { titulo: "Zonificación turística", archivo: "L003.html" },
        { titulo: "Infraestructura turística", archivo: "L004.html" },
        { titulo: "Accesibilidad turística", archivo: "L005.html" }
      ]},
      { titulo: "Atractivos naturales y culturales", lecciones: [
        { titulo: "Atractivos naturales", archivo: "L006.html" },
        { titulo: "Atractivos culturales y patrimoniales", archivo: "L007.html" },
        { titulo: "Patrimonio mundial y turismo", archivo: "L008.html" },
        { titulo: "Parques naturales y áreas protegidas", archivo: "L009.html" },
        { titulo: "Turismo de aventura", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de destinos", lecciones: [
        { titulo: "Organizaciones de gestión de destinos (DMO)", archivo: "L011.html" },
        { titulo: "Señalización turística", archivo: "L012.html" },
        { titulo: "Calidad y normas de servicio", archivo: "L013.html" },
        { titulo: "Futuro de los destinos turísticos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-009: Agencias de Viajes y Operadores (L2)
  // ------------------------------------------------------------
  {
    id: "tur-009",
    cursoId: "TUR-009",
    titulo: "Agencias de Viajes y Operadores Turísticos",
    descripcion: "Operación de agencias de viajes, emisiíon de boletos, paquetes turísticos, seguros de viaje, sistemas de reservación (GDS), normativa y operación diaria. Nivel L2.",
    facultad: "TUR",
    nivel: "L2",
    color: "#be185d",
    modulos: [
      { titulo: "Operación de agencias", lecciones: [
        { titulo: "Tipos de agencias de viajes", archivo: "L001.html" },
        { titulo: "Funciones de una agencia", archivo: "L002.html" },
        { titulo: "Atención al cliente en agencia", archivo: "L003.html" },
        { titulo: "Venta de servicios turísticos", archivo: "L004.html" },
        { titulo: "Postventa y fidelización", archivo: "L005.html" }
      ]},
      { titulo: "Reservaciones y boletos", lecciones: [
        { titulo: "Sistemas GDS (Amadeus, Sabre, Travelport)", archivo: "L006.html" },
        { titulo: "Emisión de boletos de avión", archivo: "L007.html" },
        { titulo: "Reservaciones de hotel", archivo: "L008.html" },
        { titulo: "Seguros de viaje", archivo: "L009.html" },
        { titulo: "Visados y documentación", archivo: "L010.html" }
      ]},
      { titulo: "Paquetes y operadores", lecciones: [
        { titulo: "Diseño de paquetes turísticos", archivo: "L011.html" },
        { titulo: "Operadores turísticos receptivos", archivo: "L012.html" },
        { titulo: "Operadores emisivos", archivo: "L013.html" },
        { titulo: "Normativa de agencias de viajes", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // TUR-010: Marketing y Promoción Turística (L3-L4)
  // ------------------------------------------------------------
  {
    id: "tur-010",
    cursoId: "TUR-010",
    titulo: "Marketing y Promoción Turística",
    descripcion: "Marketing de destinos, branding turístico, publicidad, redes sociales, marketing de contenidos, experiencia de marca y estrategias de promoción turística. Nivel L3-L4.",
    facultad: "TUR",
    nivel: "L3-L4",
    color: "#be185d",
    modulos: [
      { titulo: "Marketing de destinos", lecciones: [
        { titulo: "Branding de destinos turísticos", archivo: "L001.html" },
        { titulo: "Posicionamiento de destinos", archivo: "L002.html" },
        { titulo: "Imagen de destino", archivo: "L003.html" },
        { titulo: "Segmentación de mercados turísticos", archivo: "L004.html" },
        { titulo: "Publicidad turística", archivo: "L005.html" }
      ]},
      { titulo: "Marketing digital turístico", lecciones: [
        { titulo: "Redes sociales para turismo", archivo: "L006.html" },
        { titulo: "Marketing de contenidos turísticos", archivo: "L007.html" },
        { titulo: "SEO y SEM turístico", archivo: "L008.html" },
        { titulo: "Influencers y viajes", archivo: "L009.html" },
        { titulo: "Contenido generado por usuarios", archivo: "L010.html" }
      ]},
      { titulo: "Estrategias y experiencia", lecciones: [
        { titulo: "Experiencia de marca turística", archivo: "L011.html" },
        { titulo: "Relaciones públicas en turismo", archivo: "L012.html" },
        { titulo: "Ferias y eventos turísticos", archivo: "L013.html" },
        { titulo: "Futuro del marketing turístico", archivo: "L014.html" }
      ]}
    ]
  }
];