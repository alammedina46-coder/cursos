// ============================================================================
// Open Knowledge - Definición de cursos MOD (Moda y Diseño de Moda)
// Facultad: MOD - Color: #6c5ce7
// 10 cursos: mod-001 (L0-L1 → cursos-l0), mod-002 a mod-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "mod-001",
    cursoId: "MOD-001",
    titulo: "Fundamentos de Diseño de Moda",
    descripcion: "Introducción al diseño de moda: historia de la moda, dibujo de figuras de moda, selección de telas, confección básica, patronaje y fundamentos de creación de colecciones. Curso de nivel L0 para personas sin experiencia en moda.",
    facultad: "MOD",
    nivel: "L0-L1",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Introducción a la moda", lecciones: [
        { titulo: "Historia de la moda y el vestido", archivo: "L001.html" },
        { titulo: "Ciclos y tendencias de moda", archivo: "L002.html" },
        { titulo: "Figuras de moda y croquis", archivo: "L003.html" },
        { titulo: "Tipos de telas y materiales", archivo: "L004.html" },
        { titulo: "Herramientas de diseño y confección", archivo: "L005.html" }
      ]},
      { titulo: "Dibujo y representación de moda", lecciones: [
        { titulo: "Dibujo de figuras de moda", archivo: "L006.html" },
        { titulo: "Técnicas de ilustración de moda", archivo: "L007.html" },
        { titulo: "Representación de telas y texturas", archivo: "L008.html" },
        { titulo: "Planos técnicos y fichas de producto", archivo: "L009.html" },
        { titulo: "Colección cápsula y moodboard", archivo: "L010.html" }
      ]},
      { titulo: "Confección básica", lecciones: [
        { titulo: "Máquina de coser y puntadas básicas", archivo: "L011.html" },
        { titulo: "Confección de prendas simples", archivo: "L012.html" },
        { titulo: "Acabados y dobladillos", archivo: "L013.html" },
        { titulo: "Proyecto final: prenda básica", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-002",
    cursoId: "MOD-002",
    titulo: "Patronaje y Confección",
    descripcion: "Técnicas de patronaje: tracé de patrones básicos, modificaciones, corte de telas, ensamblaje de prendas, ajustes y terminaciones profesionales. Nivel L1.",
    facultad: "MOD",
    nivel: "L1",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Patronaje básico", lecciones: [
        { titulo: "Trazado de patrones base (básico, falda, pantalón)", archivo: "L001.html" },
        { titulo: "Modificaciones de patrones", archivo: "L002.html" },
        { titulo: "Ajustes y correcciones de patrón", archivo: "L003.html" },
        { titulo: "Ampliación y reducción de tallas", archivo: "L004.html" },
        { titulo: "Patrones para diferentes tipos de cuerpo", archivo: "L005.html" }
      ]},
      { titulo: "Corte y ensamblaje", lecciones: [
        { titulo: "Corte de telas y optimización de material", archivo: "L006.html" },
        { titulo: "Ensamblaje de piezas", archivo: "L007.html" },
        { titulo: "Costuras y uniones", archivo: "L008.html" },
        { titulo: "Pruebas de ajuste (toile y muselina)", archivo: "L009.html" },
        { titulo: "Terminaciones profesionales", archivo: "L010.html" }
      ]},
      { titulo: "Confección de prendas", lecciones: [
        { titulo: "Confección de camisas y blusas", archivo: "L011.html" },
        { titulo: "Confección de pantalones y faldas", archivo: "L012.html" },
        { titulo: "Confección de vestidos", archivo: "L013.html" },
        { titulo: "Proyecto final: prenda completa", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-003",
    cursoId: "MOD-003",
    titulo: "Historia de la Moda y Tendencias",
    descripcion: "Evolución de la moda a través de los siglos, diseñadores icónicos, movimientos de moda, análisis de tendencias actuales y predicción de tendencias futuras. Nivel L1-L2.",
    facultad: "MOD",
    nivel: "L1-L2",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Historia de la moda", lecciones: [
        { titulo: "Moda antigua y clásica", archivo: "L001.html" },
        { titulo: "Moda del Renacimiento al siglo XIX", archivo: "L002.html" },
        { titulo: "Moda del siglo XX: décadas icónicas", archivo: "L003.html" },
        { titulo: "Diseñadores de moda famosos", archivo: "L004.html" },
        { titulo: "Casas de moda y haute couture", archivo: "L005.html" }
      ]},
      { titulo: "Tendencias y análisis", lecciones: [
        { titulo: "Ciclo de tendencias de moda", archivo: "L006.html" },
        { titulo: "Análisis de tendencias actuales", archivo: "L007.html" },
        { titulo: "Street style y moda urbana", archivo: "L008.html" },
        { titulo: "Moda sostenible y slow fashion", archivo: "L009.html" },
        { titulo: "Predicción de tendencias futuras", archivo: "L010.html" }
      ]},
      { titulo: "Contexto cultural y social", lecciones: [
        { titulo: "Moda y cultura popular", archivo: "L011.html" },
        { titulo: "Moda y género", archivo: "L012.html" },
        { titulo: "Moda y sociedad", archivo: "L013.html" },
        { titulo: "El futuro de la moda", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-004",
    cursoId: "MOD-004",
    titulo: "Textiles y Materiales",
    descripcion: "Conocimiento de fibras naturales y sintéticas, tejidos, estampados, tinturería, sostenibilidad de materiales, selección de telas para diferentes prendas y cuidado de tejidos. Nivel L2.",
    facultad: "MOD",
    nivel: "L2",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Fibras y materiales", lecciones: [
        { titulo: "Fibras naturales (algodón, lana, seda, lino)", archivo: "L001.html" },
        { titulo: "Fibras sintéticas (poliéster, nailon, acrílico)", archivo: "L002.html" },
        { titulo: "Fibras artificiales (rayón, viscosa, lyocell)", archivo: "L003.html" },
        { titulo: "Tejidos de punto y de urdimbre", archivo: "L004.html" },
        { titulo: "No tejidos y materiales técnicos", archivo: "L005.html" }
      ]},
      { titulo: "Estampados y tinturería", lecciones: [
        { titulo: "Técnicas de estampado", archivo: "L006.html" },
        { titulo: "Tintorería y teñido de telas", archivo: "L007.html" },
        { titulo: "Dibujo de estampados y repetidos", archivo: "L008.html" },
        { titulo: "Digital print y estampado textil", archivo: "L009.html" },
        { titulo: "Cuidado y mantenimiento de telas", archivo: "L010.html" }
      ]},
      { titulo: "Selección y sostenibilidad", lecciones: [
        { titulo: "Selección de telas por tipo de prenda", archivo: "L011.html" },
        { titulo: "Materiales sostenibles y ecológicos", archivo: "L012.html" },
        { titulo: "Certificaciones textiles", archivo: "L013.html" },
        { titulo: "Economía circular en textiles", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-005",
    cursoId: "MOD-005",
    titulo: "Estilismo y Asesoría de Imagen",
    descripcion: "Asesoría de imagen personal y profesional: análisis de color, morfología corporal, estilo personal, armario cápsula, compras inteligentes y estilismo para eventos y medios. Nivel L2-L3.",
    facultad: "MOD",
    nivel: "L2-L3",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Análisis de imagen", lecciones: [
        { titulo: "Análisis de colorimetría personal", archivo: "L001.html" },
        { titulo: "Análisis de morfología corporal", archivo: "L002.html" },
        { titulo: "Estilos de vestir y personalidad", archivo: "L003.html" },
        { titulo: "Visagismo y corte de cabello", archivo: "L004.html" },
        { titulo: "Maquillaje y cuidado de la piel", archivo: "L005.html" }
      ]},
      { titulo: "Armario y compras", lecciones: [
        { titulo: "Construcción de armario cápsula", archivo: "L006.html" },
        { titulo: "Compras inteligentes y presupuesto", archivo: "L007.html" },
        { titulo: "Organización del armario", archivo: "L008.html" },
        { titulo: "Accesorios y complementos", archivo: "L009.html" },
        { titulo: "Vestir para diferentes ocasiones", archivo: "L010.html" }
      ]},
      { titulo: "Estilismo profesional", lecciones: [
        { titulo: "Estilismo para sesiones de fotos", archivo: "L011.html" },
        { titulo: "Estilismo para eventos y alfombra roja", archivo: "L012.html" },
        { titulo: "Asesoría de imagen corporativa", archivo: "L013.html" },
        { titulo: "Proyecto final: asesoría de imagen completa", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-006",
    cursoId: "MOD-006",
    titulo: "Marketing y Branding de Moda",
    descripcion: "Marketing para marcas de moda: posicionamiento, identidad de marca, comunicación de moda, redes sociales, marketing de influencers, lanzamiento de colecciones y estrategia de marca. Nivel L3.",
    facultad: "MOD",
    nivel: "L3",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Identidad y posicionamiento de marca", lecciones: [
        { titulo: "Creación de marca de moda", archivo: "L001.html" },
        { titulo: "Posicionamiento y propuesta de valor", archivo: "L002.html" },
        { titulo: "Identidad visual de marca", archivo: "L003.html" },
        { titulo: "Storytelling de moda", archivo: "L004.html" },
        { titulo: "Estrategia de marca a largo plazo", archivo: "L005.html" }
      ]},
      { titulo: "Comunicación y redes sociales", lecciones: [
        { titulo: "Marketing de moda en redes sociales", archivo: "L006.html" },
        { titulo: "Influencers y embajadores de marca", archivo: "L007.html" },
        { titulo: "Campañas de publicidad de moda", archivo: "L008.html" },
        { titulo: "Relaciones públicas y prensa de moda", archivo: "L009.html" },
        { titulo: "Eventos de moda y desfiles", archivo: "L010.html" }
      ]},
      { titulo: "Lanzamiento y estrategia", lecciones: [
        { titulo: "Lanzamiento de colecciones", archivo: "L011.html" },
        { titulo: "E-commerce de moda", archivo: "L012.html" },
        { titulo: "Análisis de mercado de moda", archivo: "L013.html" },
        { titulo: "Proyecto final: plan de marketing de moda", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-007",
    cursoId: "MOD-007",
    titulo: "Moda Sostenible y Ética",
    descripcion: "Moda sostenible: materiales ecológicos, producción ética, comercio justo, economía circular en moda, reciclaje de textiles y diseño para la sostenibilidad. Nivel L3-L4.",
    facultad: "MOD",
    nivel: "L3-L4",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Sostenibilidad en moda", lecciones: [
        { titulo: "Impacto ambiental de la moda", archivo: "L001.html" },
        { titulo: "Materiales sostenibles y ecológicos", archivo: "L002.html" },
        { titulo: "Producción ética y comercio justo", archivo: "L003.html" },
        { titulo: "Cadena de suministro transparente", archivo: "L004.html" },
        { titulo: "Certificaciones de sostenibilidad", archivo: "L005.html" }
      ]},
      { titulo: "Economía circular en moda", lecciones: [
        { titulo: "Reciclaje y upcycling de textiles", archivo: "L006.html" },
        { titulo: "Diseño para la durabilidad", archivo: "L007.html" },
        { titulo: "Moda de segunda mano y alquiler", archivo: "L008.html" },
        { titulo: "Cero residuos en la confección", archivo: "L009.html" },
        { titulo: "Modelos de negocio circulares", archivo: "L010.html" }
      ]},
      { titulo: "Diseño sostenible", lecciones: [
        { titulo: "Diseño ecológico de prendas", archivo: "L011.html" },
        { titulo: "Tintes naturales y procesos limpios", archivo: "L012.html" },
        { titulo: "Moda lenta (slow fashion)", archivo: "L013.html" },
        { titulo: "Proyecto final: colección sostenible", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-008",
    cursoId: "MOD-008",
    titulo: "Accesorios y Complementos de Moda",
    descripcion: "Diseño y confección de accesorios: bolsos, zapatos, sombreros, joyería de moda, fulares, correos y otros complementos. Técnicas específicas y materiales para accesorios. Nivel L3-L4.",
    facultad: "MOD",
    nivel: "L3-L4",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Diseño de bolsos y carteras", lecciones: [
        { titulo: "Tipos de bolsos y estructuras", archivo: "L001.html" },
        { titulo: "Materiales para marroquinería", archivo: "L002.html" },
        { titulo: "Confección de bolsos básicos", archivo: "L003.html" },
        { titulo: "Diseño de carteras y billeteras", archivo: "L004.html" },
        { titulo: "Proyecto: bolso completo", archivo: "L005.html" }
      ]},
      { titulo: "Zapatos y calzado", lecciones: [
        { titulo: "Anatomía del zapato", archivo: "L006.html" },
        { titulo: "Materiales para calzado", archivo: "L007.html" },
        { titulo: "Diseño de zapatos y sandalias", archivo: "L008.html" },
        { titulo: "Confección básica de calzado", archivo: "L009.html" },
        { titulo: "Proyecto: par de zapatos", archivo: "L010.html" }
      ]},
      { titulo: "Otros accesorios", lecciones: [
        { titulo: "Sombreros y gorras", archivo: "L011.html" },
        { titulo: "Joyería de moda y bisutería", archivo: "L012.html" },
        { titulo: "Fulares, correos y cinturones", archivo: "L013.html" },
        { titulo: "Colección de accesorios coordinada", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-009",
    cursoId: "MOD-009",
    titulo: "Producción y Gestión de Colecciones",
    descripcion: "Gestión de producción de moda: planificación de colecciones, gestión de proveedores, control de calidad, costeo de producción, logística y lanzamiento comercial de colecciones. Nivel L4.",
    facultad: "MOD",
    nivel: "L4",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Planificación de colecciones", lecciones: [
        { titulo: "Calendario de colecciones (temporadas)", archivo: "L001.html" },
        { titulo: "Desarrollo de colección desde el concepto", archivo: "L002.html" },
        { titulo: "Muestra y prototipado", archivo: "L003.html" },
        { titulo: "Aprobación de muestras y pre-colección", archivo: "L004.html" },
        { titulo: "Plan de producción y tiempos", archivo: "L005.html" }
      ]},
      { titulo: "Gestión de proveedores y calidad", lecciones: [
        { titulo: "Selección y gestión de proveedores", archivo: "L006.html" },
        { titulo: "Control de calidad en producción", archivo: "L007.html" },
        { titulo: "Costo de producción y márgenes", archivo: "L008.html" },
        { titulo: "Logística y cadena de suministro", archivo: "L009.html" },
        { titulo: "Inventario y gestión de stock", archivo: "L010.html" }
      ]},
      { titulo: "Lanzamiento comercial", lecciones: [
        { titulo: "Estrategia de lanzamiento de colección", archivo: "L011.html" },
        { titulo: "Venta al por mayor (B2B) y al por menor (B2C)", archivo: "L012.html" },
        { titulo: "Showrooms y ferias de moda", archivo: "L013.html" },
        { titulo: "Proyecto final: colección completa con plan de negocio", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mod-010",
    cursoId: "MOD-010",
    titulo: "Moda Digital y Tecnología",
    descripcion: "Tecnología en moda: diseño digital (CLO 3D, Illustrator), impresión 3D en moda, realidad aumentada para prueba virtual, e-commerce de moda y transformación digital de la industria. Nivel L4.",
    facultad: "MOD",
    nivel: "L4",
    color: "#6c5ce7",
    modulos: [
      { titulo: "Diseño digital de moda", lecciones: [
        { titulo: "Software de diseño de moda (Illustrator, CLO 3D)", archivo: "L001.html" },
        { titulo: "Patronaje digital", archivo: "L002.html" },
        { titulo: "Simulación de prendas en 3D", archivo: "L003.html" },
        { titulo: "Pruebas virtuales y ajuste digital", archivo: "L004.html" },
        { titulo: "Presentación de colecciones digitales", archivo: "L005.html" }
      ]},
      { titulo: "Tecnologías emergentes", lecciones: [
        { titulo: "Impresión 3D en moda y accesorios", archivo: "L006.html" },
        { titulo: "Realidad aumentada y prueba virtual", archivo: "L007.html" },
        { titulo: "Telas inteligentes y wearables", archivo: "L008.html" },
        { titulo: "Blockchain y trazabilidad en moda", archivo: "L009.html" },
        { titulo: "Inteligencia artificial en diseño de moda", archivo: "L010.html" }
      ]},
      { titulo: "E-commerce y transformación digital", lecciones: [
        { titulo: "E-commerce de moda", archivo: "L011.html" },
        { titulo: "Marketing digital para marcas de moda", archivo: "L012.html" },
        { titulo: "Experiencia de compra online", archivo: "L013.html" },
        { titulo: "Futuro de la moda digital", archivo: "L014.html" }
      ]}
    ]
  }
];