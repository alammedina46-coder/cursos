// ============================================================================
// Open Knowledge - Definición de cursos GAST (Gastronomía y Cocina)
// Facultad: GAST - Color: #fd79a8
// 10 cursos: gast-001 (L0-L1 → cursos-l0), gast-002 a gast-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "gast-001",
    cursoId: "GAST-001",
    titulo: "Fundamentos de Gastronomía",
    descripcion: "Introducción a la cocina y gastronomía: técnicas básicas de corte, cocción, higiene en la cocina, manejo de ingredientes, platos fundamentales y fundamentos de servicio de mesa. Curso de nivel L0 para personas sin experiencia en cocina.",
    facultad: "GAST",
    nivel: "L0-L1",
    color: "#fd79a8",
    modulos: [
      { titulo: "Introducción a la cocina", lecciones: [
        { titulo: "Historia de la gastronomía", archivo: "L001.html" },
        { titulo: "Tipos de cocina y cocinas del mundo", archivo: "L002.html" },
        { titulo: "Equipamiento de cocina profesional", archivo: "L003.html" },
        { titulo: "Higiene y seguridad en la cocina", archivo: "L004.html" },
        { titulo: "Mise en place y organización", archivo: "L005.html" }
      ]},
      { titulo: "Técnicas básicas de corte y cocción", lecciones: [
        { titulo: "Técnicas de corte (cortes clásicos)", archivo: "L006.html" },
        { titulo: "Cocción por calor seco (asar, gratinar)", archivo: "L007.html" },
        { titulo: "Cocción por calor húmedo (hervir, cocer al vapor)", archivo: "L008.html" },
        { titulo: "Cocción mixta (estofar, brasear)", archivo: "L009.html" },
        { titulo: "Temperaturas y tiempos de cocción", archivo: "L010.html" }
      ]},
      { titulo: "Ingredientes y platos básicos", lecciones: [
        { titulo: "Categorías de alimentos", archivo: "L011.html" },
        { titulo: "Sopas y cremas", archivo: "L012.html" },
        { titulo: "Salsas básicas", archivo: "L013.html" },
        { titulo: "Platos principales fundamentales", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-002",
    cursoId: "GAST-002",
    titulo: "Cocina Internacional",
    descripcion: "Cocinas del mundo: italiana, francesa, japonesa, mexicana, mediterránea y otras. Ingredientes característicos, técnicas específicas y platos emblemáticos de cada tradición culinaria. Nivel L1.",
    facultad: "GAST",
    nivel: "L1",
    color: "#fd79a8",
    modulos: [
      { titulo: "Cocina europea", lecciones: [
        { titulo: "Cocina italiana: pastas y risottos", archivo: "L001.html" },
        { titulo: "Cocina francesa: salsas y técnicas", archivo: "L002.html" },
        { titulo: "Cocina española: tapas y paellas", archivo: "L003.html" },
        { titulo: "Cocina mediterránea", archivo: "L004.html" },
        { titulo: "Cocina nórdica y escandinava", archivo: "L005.html" }
      ]},
      { titulo: "Cocina asiática", lecciones: [
        { titulo: "Cocina japonesa: sushi y técnicas", archivo: "L006.html" },
        { titulo: "Cocina china: wok y dim sum", archivo: "L007.html" },
        { titulo: "Cocina tailandesa y vietnamita", archivo: "L008.html" },
        { titulo: "Cocina india: especias y currys", archivo: "L009.html" },
        { titulo: "Cocina coreana y otras 아시아", archivo: "L010.html" }
      ]},
      { titulo: "Cocina americana", lecciones: [
        { titulo: "Cocina mexicana: tacos y salsas", archivo: "L011.html" },
        { titulo: "Cocina peruana: ceviche y lomo saltado", archivo: "L012.html" },
        { titulo: "Cocina argentina: asados y empanadas", archivo: "L013.html" },
        { titulo: "Cocina brasileña y otras latinoamericanas", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-003",
    cursoId: "GAST-003",
    titulo: "Repostería y Pastelería",
    descripcion: "Técnicas de repostería: masas, cremas, decoración de pasteles, panadería básica, chocolatería y postres clásicos. Manejo de temperaturas, tiempos y presentación de dulces. Nivel L1-L2.",
    facultad: "GAST",
    nivel: "L1-L2",
    color: "#fd79a8",
    modulos: [
      { titulo: "Masas y panadería básica", lecciones: [
        { titulo: "Tipos de masas y fermentación", archivo: "L001.html" },
        { titulo: "Pan artesanal básico", archivo: "L002.html" },
        { titulo: "Masas hojaldradas y quebradas", archivo: "L003.html" },
        { titulo: "Galletas y bizcochos", archivo: "L004.html" },
        { titulo: "Pan dulce y bollería", archivo: "L005.html" }
      ]},
      { titulo: "Cremas, rellenos y decoración", lecciones: [
        { titulo: "Cremas pasteleras y buttercream", archivo: "L006.html" },
        { titulo: "Ganaches y glaseados", archivo: "L007.html" },
        { titulo: "Decoración de pasteles y tortas", archivo: "L008.html" },
        { titulo: "Técnicas de manga pastelera", archivo: "L009.html" },
        { titulo: "Fondant y modelado", archivo: "L010.html" }
      ]},
      { titulo: "Postres y chocolatería", lecciones: [
        { titulo: "Postres clásicos (flan, mousse, tiramisú)", archivo: "L011.html" },
        { titulo: "Helados y sorbetes", archivo: "L012.html" },
        { titulo: "Chocolatería básica: temperado y bombones", archivo: "L013.html" },
        { titulo: "Presentación y emplatado de postres", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-004",
    cursoId: "GAST-004",
    titulo: "Gestión de Restaurante y Servicio",
    descripcion: "Operaciones de restaurante: atención en sala, servicio de mesa, manejo de comandas, relación cocina-sala, gestión de reservas, control de inventarios y atención al comensal. Nivel L2.",
    facultad: "GAST",
    nivel: "L2",
    color: "#fd79a8",
    modulos: [
      { titulo: "Servicio en sala", lecciones: [
        { titulo: "Tipos de servicio (americano, francés, ruso)", archivo: "L001.html" },
        { titulo: "Atención al comensal y protocolo", archivo: "L002.html" },
        { titulo: "Manejo de comandas y pedidos", archivo: "L003.html" },
        { titulo: "Vino y servicio de bebidas", archivo: "L004.html" },
        { titulo: "Montaje de mesa y etiqueta", archivo: "L005.html" }
      ]},
      { titulo: "Relación cocina-sala y operaciones", lecciones: [
        { titulo: "Comunicación cocina-sala", archivo: "L006.html" },
        { titulo: "Gestión de tiempos y platos", archivo: "L007.html" },
        { titulo: "Reservas y gestión de mesas", archivo: "L008.html" },
        { titulo: "Turnos y personal de sala", archivo: "L009.html" },
        { titulo: "Cierre de caja y conciliación", archivo: "L010.html" }
      ]},
      { titulo: "Calidad y atención al cliente", lecciones: [
        { titulo: "Quejas y reclamaciones en restaurante", archivo: "L011.html" },
        { titulo: "Fidelización de comensales", archivo: "L012.html" },
        { titulo: "Estándares de calidad en servicio", archivo: "L013.html" },
        { titulo: "Experiencia del comensal", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-005",
    cursoId: "GAST-005",
    titulo: "Costos y Control de Inventarios",
    descripcion: "Costo de alimentos y bebidas, margen de ganancia, control de inventarios, desperdicios, proveedores, costeo de recetas y rentabilidad en operaciones de alimentos y bebidas. Nivel L2-L3.",
    facultad: "GAST",
    nivel: "L2-L3",
    color: "#fd79a8",
    modulos: [
      { titulo: "Costeo de recetas", lecciones: [
        { titulo: "Costo de ingredientes y porciones", archivo: "L001.html" },
        { titulo: "Costeo de platos del menú", archivo: "L002.html" },
        { titulo: "Precio de venta y margen de ganancia", archivo: "L003.html" },
        { titulo: "Food cost y beverage cost", archivo: "L004.html" },
        { titulo: "Análisis de rentabilidad por plato", archivo: "L005.html" }
      ]},
      { titulo: "Control de inventarios y desperdicios", lecciones: [
        { titulo: "Sistema de inventarios FIFO", archivo: "L006.html" },
        { titulo: "Conteos físicos y book inventory", archivo: "L007.html" },
        { titulo: "Control de desperdicios y mermas", archivo: "L008.html" },
        { titulo: "Gestión de proveedores y compras", archivo: "L009.html" },
        { titulo: "Recepción y almacenamiento de insumos", archivo: "L010.html" }
      ]},
      { titulo: "Rentabilidad y análisis financiero", lecciones: [
        { titulo: "Estado de resultados de F&B", archivo: "L011.html" },
        { titulo: "Análisis de punto de equilibrio", archivo: "L012.html" },
        { titulo: "Ingeniería de menú (menu engineering)", archivo: "L013.html" },
        { titulo: "Estrategias de reducción de costos", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-006",
    cursoId: "GAST-006",
    titulo: "Menú y Diseño de Carta",
    descripcion: "Diseño de menús: estructura, precios, psicología del menú, redacción de descripciones, alérgenos, nutrición básica, menús estacionales y adaptación a diferentes tipos de restaurante. Nivel L3.",
    facultad: "GAST",
    nivel: "L3",
    color: "#fd79a8",
    modulos: [
      { titulo: "Diseño y estructura del menú", lecciones: [
        { titulo: "Tipos de menús (a la carta, degustación, ejecutivo)", archivo: "L001.html" },
        { titulo: "Estructura y orden del menú", archivo: "L002.html" },
        { titulo: "Psicología del menú y disposición de platos", archivo: "L003.html" },
        { titulo: "Redacción de descripciones de platos", archivo: "L004.html" },
        { titulo: "Diseño visual y maquetación del menú", archivo: "L005.html" }
      ]},
      { titulo: "Precios y alérgenos", lecciones: [
        { titulo: "Estrategia de precios en el menú", archivo: "L006.html" },
        { titulo: "Identificación de alérgenos", archivo: "L007.html" },
        { titulo: "Información nutricional básica", archivo: "L008.html" },
        { titulo: "Menús especiales (vegetariano, vegano, sin gluten)", archivo: "L009.html" },
        { titulo: "Cumplimiento normativo de etiquetado", archivo: "L010.html" }
      ]},
      { titulo: "Menús estacionales y adaptación", lecciones: [
        { titulo: "Menús por temporada", archivo: "L011.html" },
        { titulo: "Adaptación a diferentes conceptos de restaurante", archivo: "L012.html" },
        { titulo: "Menús para eventos y banquetes", archivo: "L013.html" },
        { titulo: "Evaluación y actualización del menú", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-007",
    cursoId: "GAST-007",
    titulo: "Cocina Saludable y Nutrición",
    descripcion: "Cocina orientada a la salud: nutrición básica, dietas especiales, alimentos funcionales, cocción saludable, control de porciones y menús equilibrados para diferentes necesidades dietéticas. Nivel L3-L4.",
    facultad: "GAST",
    nivel: "L3-L4",
    color: "#fd79a8",
    modulos: [
      { titulo: "Nutrición básica para cocineros", lecciones: [
        { titulo: "Macronutrientes y micronutrientes", archivo: "L001.html" },
        { titulo: "Pirámide alimentaria y platos saludables", archivo: "L002.html" },
        { titulo: "Control de porciones y calorías", archivo: "L003.html" },
        { titulo: "Etiquetado nutricional", archivo: "L004.html" },
        { titulo: "Dietas especiales y restricciones", archivo: "L005.html" }
      ]},
      { titulo: "Cocción saludable", lecciones: [
        { titulo: "Técnicas de cocción baja en grasa", archivo: "L006.html" },
        { titulo: "Cocción al vapor, papillote y horno", archivo: "L007.html" },
        { titulo: "Sustitución de ingredientes poco saludables", archivo: "L008.html" },
        { titulo: "Endulzantes naturales y reducción de azúcar", archivo: "L009.html" },
        { titulo: "Sodio y reducción de sal en la cocina", archivo: "L010.html" }
      ]},
      { titulo: "Alimentos funcionales y menús terapéuticos", lecciones: [
        { titulo: "Alimentos funcionales y superfoods", archivo: "L011.html" },
        { titulo: "Menús para deportistas", archivo: "L012.html" },
        { titulo: "Cocina para personas mayores", archivo: "L013.html" },
        { titulo: "Menús terapéuticos y hospitalarios", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-008",
    cursoId: "GAST-008",
    titulo: "Barra y Coctelería",
    descripcion: "Operaciones de bar: coctelería clásica y contemporánea, manejo de licores, técnicas de mezclado, decoración de cócteles, servicio de bar y gestión de inventarios de bebidas alcohólicas. Nivel L3-L4.",
    facultad: "GAST",
    nivel: "L3-L4",
    color: "#fd79a8",
    modulos: [
      { titulo: "Fundamentos de coctelería", lecciones: [
        { titulo: "Historia de la coctelería", archivo: "L001.html" },
        { titulo: "Tipos de licores y destilados", archivo: "L002.html" },
        { titulo: "Herramientas y equipamiento de bar", archivo: "L003.html" },
        { titulo: "Técnicas de mezclado (shaker, mezclado directo)", archivo: "L004.html" },
        { titulo: "Copa y cristalería para cócteles", archivo: "L005.html" }
      ]},
      { titulo: "Cócteles clásicos y contemporáneos", lecciones: [
        { titulo: "Cócteles clásicos (martini, mojito, daiquiri)", archivo: "L006.html" },
        { titulo: "Cócteles contemporáneos y de autor", archivo: "L007.html" },
        { titulo: "Cócteles sin alcohol (mocktails)", archivo: "L008.html" },
        { titulo: "Decorado y presentación de cócteles", archivo: "L009.html" },
        { titulo: "Maridaje de cócteles con alimentos", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de bar", lecciones: [
        { titulo: "Inventarios y control de bebidas", archivo: "L011.html" },
        { titulo: "Servicio en barra y atención al cliente", archivo: "L012.html" },
        { titulo: "Responsabilidad en servicio de alcohol", archivo: "L013.html" },
        { titulo: "Rentabilidad del bar y costos de bebidas", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-009",
    cursoId: "GAST-009",
    titulo: "Catering y Eventos Gastronómicos",
    descripcion: "Servicio de catering: planificación de eventos, menús para ocasiones especiales, logística de transporte de alimentos, servicio en sitio, montaje y desmontaje, y coordinación con clientes y proveedores. Nivel L4.",
    facultad: "GAST",
    nivel: "L4",
    color: "#fd79a8",
    modulos: [
      { titulo: "Planificación de catering", lecciones: [
        { titulo: "Tipos de servicio de catering", archivo: "L001.html" },
        { titulo: "Brief del cliente y requisitos del evento", archivo: "L002.html" },
        { titulo: "Diseño de menú para eventos", archivo: "L003.html" },
        { titulo: "Cálculo de porciones y cantidades", archivo: "L004.html" },
        { titulo: "Presupuesto y cotización de catering", archivo: "L005.html" }
      ]},
      { titulo: "Logística y ejecución", lecciones: [
        { titulo: "Transporte y conservación de alimentos", archivo: "L006.html" },
        { titulo: "Montaje y desmontaje de servicio", archivo: "L007.html" },
        { titulo: "Personal para eventos y uniformes", archivo: "L008.html" },
        { titulo: "Equipamiento portátil y cocina móvil", archivo: "L009.html" },
        { titulo: "Gestión de imprevistos en eventos", archivo: "L010.html" }
      ]},
      { titulo: "Cierre y evaluación", lecciones: [
        { titulo: "Servicio durante el evento", archivo: "L011.html" },
        { titulo: "Desmontaje y limpieza post-evento", archivo: "L012.html" },
        { titulo: "Facturación y cobro", archivo: "L013.html" },
        { titulo: "Evaluación de satisfacción del cliente", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "gast-010",
    cursoId: "GAST-010",
    titulo: "Gestión Avanzada de Operaciones Gastronómicas",
    descripcion: "Gestión corporativa de restaurantes y cadenas de alimentos: expansión, franquicias, control de calidad en múltiples ubicaciones, estrategia de marca gastronómica y liderazgo de equipos de cocina y sala. Nivel L4.",
    facultad: "GAST",
    nivel: "L4",
    color: "#fd79a8",
    modulos: [
      { titulo: "Gestión de operaciones gastronómicas", lecciones: [
        { titulo: "Operaciones de restaurantes y cadenas", archivo: "L001.html" },
        { titulo: "Control de calidad en múltiples sedes", archivo: "L002.html" },
        { titulo: "Estándares operativos (SOP) en gastronomía", archivo: "L003.html" },
        { titulo: "Auditorías de operación", archivo: "L004.html" },
        { titulo: "Mejora continua en operaciones", archivo: "L005.html" }
      ]},
      { titulo: "Expansión y franquicias", lecciones: [
        { titulo: "Modelo de franquicia gastronómica", archivo: "L006.html" },
        { titulo: "Expansión de marcas de restaurantes", archivo: "L007.html" },
        { titulo: "Selección de ubicaciones y locales", archivo: "L008.html" },
        { titulo: "Contratos y acuerdos de franquicia", archivo: "L009.html" },
        { "titulo": "Gestión de redes de restaurantes", archivo: "L010.html" }
      ]},
      { titulo: "Estrategia y liderazgo gastronómico", lecciones: [
        { titulo: "Marca y posicionamiento gastronómico", archivo: "L011.html" },
        { "titulo": "Innovación en concepto de restaurante", archivo: "L012.html" },
        { titulo: "Liderazgo de equipos de cocina y sala", archivo: "L013.html" },
        { "titulo": "Estrategia corporativa gastronómica", archivo: "L014.html" }
      ]}
    ]
  }
];