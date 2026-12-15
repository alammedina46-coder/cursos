// ============================================================================
// Open Knowledge - Definición de cursos JOY (Joyería y Orfebrería)
// Facultad: JOY - Color: #ffeaa7
// 10 cursos: joy-001 (L0-L1 → cursos-l0), joy-002 a joy-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "joy-001",
    cursoId: "JOY-001",
    titulo: "Fundamentos de Joyería y Orfebrería",
    descripcion: "Introducción a la joyería: metales preciosos, piedras gemas, herramientas básicas, técnicas de soldadura, montaje sencillo y fundamentos de creación de piezas de joyería. Curso de nivel L0 para personas sin experiencia en joyería.",
    facultad: "JOY",
    nivel: "L0-L1",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Introducción a la joyería", lecciones: [
        { titulo: "Historia de la joyería y la orfebrería", archivo: "L001.html" },
        { titulo: "Metales preciosos (oro, plata, platino)", archivo: "L002.html" },
        { titulo: "Piedras gemas y materiales", archivo: "L003.html" },
        { titulo: "Herramientas y equipamiento básico", archivo: "L004.html" },
        { titulo: "Seguridad en el taller de joyería", archivo: "L005.html" }
      ]},
      { titulo: "Técnicas básicas", lecciones: [
        { titulo: "Lima, limado y pulido", archivo: "L006.html" },
        { titulo: "Soldadura básica (solda blanda y fuerte)", archivo: "L007.html" },
        { titulo: "Montaje de piezas simples", archivo: "L008.html" },
        { titulo: "Acabados y terminados", archivo: "L009.html" },
        { titulo: "Proyecto final: pieza de joyería básica", archivo: "L010.html" }
      ]},
      { titulo: "Cuidado y mantenimiento", lecciones: [
        { titulo: "Limpieza y cuidado de joyas", archivo: "L011.html" },
        { titulo: "Reparación básica de joyas", archivo: "L012.html" },
        { titulo: "Identificación de metales y piedras", archivo: "L013.html" },
        { titulo: "Hábitos de trabajo en el taller", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-002",
    cursoId: "JOY-002",
    titulo: "Técnicas de Montaje y Engaste",
    descripcion: "Técnicas de engaste de piedras: engaste de garras, canal, pavé, tensión, montaje de anillos, aretes y colgantes, y acabados profesionales. Nivel L1.",
    facultad: "JOY",
    nivel: "L1",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Engaste de piedras", lecciones: [
        { titulo: "Engaste de garras (prong setting)", archivo: "L001.html" },
        { titulo: "Engaste de canal (channel setting)", archivo: "L002.html" },
        { titulo: "Engaste pavé", archivo: "L003.html" },
        { titulo: "Engaste de tensión", archivo: "L004.html" },
        { titulo: "Engaste de borde (bezel setting)", archivo: "L005.html" }
      ]},
      { titulo: "Montaje de piezas", lecciones: [
        { titulo: "Montaje de anillos", archivo: "L006.html" },
        { titulo: "Montaje de aretes y pendientes", archivo: "L007.html" },
        { titulo: "Montaje de colgantes y dijes", archivo: "L008.html" },
        { titulo: "Montaje de pulseras y brazaletes", archivo: "L009.html" },
        { titulo: "Montaje de broches y pasadores", archivo: "L010.html" }
      ]},
      { titulo: "Acabados profesionales", lecciones: [
        { titulo: "Pulido y acabado espejo", archivo: "L011.html" },
        { titulo: "Texturizado y martillado", archivo: "L012.html" },
        { titulo: "Rodiado y baños metálicos", archivo: "L013.html" },
        { titulo: "Proyecto final: pieza con engaste completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-003",
    cursoId: "JOY-003",
    titulo: "Diseño de Joyería",
    descripcion: "Diseño de piezas de joyería: dibujo de joyas, representación en 2D y 3D, creación de colecciones, diseño personalizado y fundamentos de estética joyera. Nivel L1-L2.",
    facultad: "JOY",
    nivel: "L1-L2",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Dibujo y representación", lecciones: [
        { titulo: "Dibujo de joyas a mano alzada", archivo: "L001.html" },
        { titulo: "Representación de metales y piedras en dibujo", archivo: "L002.html" },
        { titulo: "Vistas ortogonales y perspectiva", archivo: "L003.html" },
        { titulo: "Dibujo técnico de joyería", archivo: "L004.html" },
        { titulo: "Moodboard y concepto de colección", archivo: "L005.html" }
      ]},
      { titulo: "Diseño digital", lecciones: [
        { titulo: "Software de diseño de joyería (Rhino, Matrix, etc.)", archivo: "L006.html" },
        { titulo: "Modelado 3D de joyas", archivo: "L007.html" },
        { titulo: "Renderizado de piezas de joyería", archivo: "L008.html" },
        { titulo: "Impresión 3D para joyería", archivo: "L009.html" },
        { titulo: "Diseño personalizado para clientes", archivo: "L010.html" }
      ]},
      { titulo: "Colecciones y estilo", lecciones: [
        { titulo: "Desarrollo de colección de joyería", archivo: "L011.html" },
        { titulo: "Estilos de joyería (clásico, moderno, vanguardista)", archivo: "L012.html" },
        { titulo: "Joyería de autor y firma personal", archivo: "L013.html" },
        { titulo: "Proyecto final: colección de joyería diseñada", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-004",
    cursoId: "JOY-004",
    titulo: "Gemas y Piedras Preciosas",
    descripcion: "Conocimiento de gemas: diamantes, zafiros, rubíes, esmeraldas, perlas, evaluación de calidad (4C), identificación de piedras, tratamientos y selección de gemas para joyería. Nivel L2.",
    facultad: "JOY",
    nivel: "L2",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Gemas preciosas", lecciones: [
        { titulo: "Diamantes: los 4C (corte, color, claridad, quilate)", archivo: "L001.html" },
        { titulo: "Zafiros, rubíes y esmeraldas", archivo: "L002.html" },
        { titulo: "Piedras semipreciosas", archivo: "L003.html" },
        { titulo: "Perlas y materiales orgánicos", archivo: "L004.html" },
        { titulo: "Piedras sintéticas y tratadas", archivo: "L005.html" }
      ]},
      { titulo: "Evaluación e identificación", lecciones: [
        { titulo: "Identificación visual de gemas", archivo: "L006.html" },
        { titulo: "Uso de lupa y herramientas gemológicas", archivo: "L007.html" },
        { titulo: "Certificados de gemología", archivo: "L008.html" },
        { titulo: "Tratamientos y mejoras de gemas", archivo: "L009.html" },
        { titulo: "Ética y comercio de gemas (conflicto, sostenible)", archivo: "L010.html" }
      ]},
      { titulo: "Selección y montaje", lecciones: [
        { titulo: "Selección de gemas para joyería", archivo: "L011.html" },
        { titulo: "Corte de gemas y brillantes", archivo: "L012.html" },
        { titulo: "Combinación de piedras en piezas", archivo: "L013.html" },
        { titulo: "Proyecto final: pieza con gema seleccionada", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-005",
    cursoId: "JOY-005",
    titulo: "Fundición y Modelado en Cera",
    descripcion: "Técnicas de fundición: modelado en cera, fundición a la cera perdida, moldeado, vaciado de metales, desbaste y acabado de piezas fundidas. Nivel L2-L3.",
    facultad: "JOY",
    nivel: "L2-L3",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Modelado en cera", lecciones: [
        { titulo: "Tipos de cera para joyería", archivo: "L001.html" },
        { titulo: "Tallado y modelado en cera", archivo: "L002.html" },
        { titulo: "Creación de modelos de joyería en cera", archivo: "L003.html" },
        { titulo: "Texturas y detalles en cera", archivo: "L004.html" },
        { titulo: "Replicado de modelos en cera", archivo: "L005.html" }
      ]},
      { titulo: "Fundición a la cera perdida", lecciones: [
        { titulo: "Sistema de fundición a la cera perdida", archivo: "L006.html" },
        { titulo: "Inversión y moldeado", archivo: "L007.html" },
        { titulo: "Vaciado de metales fundidos", archivo: "L008.html" },
        { titulo: "Desmoldeo y desbaste", archivo: "L009.html" },
        { titulo: "Acabado de piezas fundidas", archivo: "L010.html" }
      ]},
      { titulo: "Avanzado en fundición", lecciones: [
        { titulo: "Múltiples vaciados y árboles de cera", archivo: "L011.html" },
        { titulo: "Fundición de diferentes metales", archivo: "L012.html" },
        { titulo: "Control de calidad en fundición", archivo: "L013.html" },
        { titulo: "Proyecto final: pieza fundida y terminada", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-006",
    cursoId: "JOY-006",
    titulo: "Grabado y Decoración de Metales",
    descripcion: "Técnicas de decoración de metales: grabado a mano y mecánico, repujado, cincelado, patinado, oxidación, texturizado y técnicas de decoración superficial. Nivel L3.",
    facultad: "JOY",
    nivel: "L3",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Grabado y cincelado", lecciones: [
        { titulo: "Grabado a mano con buril", archivo: "L001.html" },
        { titulo: "Grabado mecánico y pantógrafo", archivo: "L002.html" },
        { titulo: "Repujado y cincelado en relieve", archivo: "L003.html" },
        { titulo: "Grabado químico y ácidos", archivo: "L004.html" },
        { titulo: "Técnicas de grabado fino y detallado", archivo: "L005.html" }
      ]},
      { titulo: "Decoración superficial", lecciones: [
        { titulo: "Patinado y oxidación de metales", archivo: "L006.html" },
        { titulo: "Texturizado (martillado, granado, arena)", archivo: "L007.html" },
        { titulo: "Acabados mate, cepillado y espejo", archivo: "L008.html" },
        { titulo: "Combinación de acabados en una pieza", archivo: "L009.html" },
        { titulo: "Decoración con inlays y otros metales", archivo: "L010.html" }
      ]},
      { titulo: "Proyectos decorativos", lecciones: [
        { titulo: "Pieza con grabado personalizado", archivo: "L011.html" },
        { titulo: "Pieza con repujado y textura", archivo: "L012.html" },
        { titulo: "Pieza con patinado y acabado especial", archivo: "L013.html" },
        { titulo: "Proyecto final: pieza decorativa completa", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-007",
    cursoId: "JOY-007",
    titulo: "Reparación y Restauración de Joyas",
    descripcion: "Reparación de joyas: cambio de cierres, reparación de cadenas, cambio de piedras, resizado de anillos, limpieza profesional, restauración de piezas antiguas y conservación. Nivel L3-L4.",
    facultad: "JOY",
    nivel: "L3-L4",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Reparaciones comunes", lecciones: [
        { titulo: "Cambio de cierres y broches", archivo: "L001.html" },
        { titulo: "Reparación de cadenas y eslabones", archivo: "L002.html" },
        { titulo: "Cambio y sustitución de piedras", archivo: "L003.html" },
        { titulo: "Resizado de anillos", archivo: "L004.html" },
        { titulo: "Reparación de enganches y piezas rotas", archivo: "L005.html" }
      ]},
      { titulo: "Limpieza y restauración", lecciones: [
        { titulo: "Limpieza profesional de joyas", archivo: "L006.html" },
        { titulo: "Restauración de piezas antiguas", archivo: "L007.html" },
        { titulo: "Conservación de joyas históricas", archivo: "L008.html" },
        { titulo: "Reciclaje de metales y piedras", archivo: "L009.html" },
        { titulo: "Evaluación de daños y presupuesto de reparación", archivo: "L010.html" }
      ]},
      { titulo: "Servicio al cliente en reparación", lecciones: [
        { titulo: "Atención al cliente para reparaciones", archivo: "L011.html" },
        { titulo: "Garantías y seguros de joyería", archivo: "L012.html" },
        { titulo: "Gestión de talleres de reparación", archivo: "L013.html" },
        { titulo: "Proyecto final: restauración completa de joya", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-008",
    cursoId: "JOY-008",
    titulo: "Perlas y Materiales Orgánicos",
    descripcion: "Trabajo con perlas, corales, ámbar, marfil vegetal, hueso, cuerno y otros materiales orgánicos: técnicas de perforación, ensartado, montaje y cuidado de materiales orgánicos en joyería. Nivel L3-L4.",
    facultad: "JOY",
    nivel: "L3-L4",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Perlas y su trabajo", lecciones: [
        { titulo: "Tipos de perlas (cultivadas, naturales, sintéticas)", archivo: "L001.html" },
        { titulo: "Evaluación de calidad de perlas", archivo: "L002.html" },
        { titulo: "Perforación y ensartado de perlas", archivo: "L003.html" },
        { titulo: "Montaje de perlas en joyería", archivo: "L004.html" },
        { titulo: "Cuidado y conservación de perlas", archivo: "L005.html" }
      ]},
      { titulo: "Materiales orgánicos", lecciones: [
        { titulo: "Coral, ámbar y marfil vegetal", archivo: "L006.html" },
        { titulo: "Hueso, cuerno y concha", archivo: "L007.html" },
        { titulo: "Madera y materiales vegetales", archivo: "L008.html" },
        { titulo: "Técnicas de trabajo con materiales orgánicos", archivo: "L009.html" },
        { titulo: "Sostenibilidad y comercio de materiales orgánicos", archivo: "L010.html" }
      ]},
      { titulo: "Piezas con materiales orgánicos", lecciones: [
        { titulo: "Collares y pulseras de perlas", archivo: "L011.html" },
        { titulo: "Aretes y colgantes orgánicos", archivo: "L012.html" },
        { titulo: "Combinación de orgánicos con metales preciosos", archivo: "L013.html" },
        { titulo: "Proyecto final: pieza con materiales orgánicos", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-009",
    cursoId: "JOY-009",
    titulo: "Gestión de Taller y Negocio de Joyería",
    descripcion: "Administración de taller de joyería: operaciones, gestión de inventarios de metales y piedras, ventas, atención al cliente, marketing para joyerías y experiencia de compra. Nivel L4.",
    facultad: "JOY",
    nivel: "L4",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Operaciones de taller", lecciones: [
        { titulo: "Organización del taller de joyería", archivo: "L001.html" },
        { titulo: "Gestión de inventarios de metales y piedras", archivo: "L002.html" },
        { titulo: "Control de calidad en producción", archivo: "L003.html" },
        { titulo: "Seguridad y almacenamiento de materiales valiosos", archivo: "L004.html" },
        { titulo: "Operaciones diarias del taller", archivo: "L005.html" }
      ]},
      { titulo: "Ventas y atención al cliente", lecciones: [
        { titulo: "Venta de joyas y atención al cliente", archivo: "L006.html" },
        { titulo: "Diseño personalizado para clientes", archivo: "L007.html" },
        { titulo: "Marketing para joyerías", archivo: "L008.html" },
        { titulo: "Redes sociales y e-commerce de joyería", archivo: "L009.html" },
        { titulo: "Experiencia de compra en joyería", archivo: "L010.html" }
      ]},
      { titulo: "Finanzas y estrategia", lecciones: [
        { titulo: "Estado de resultados de un taller de joyería", archivo: "L011.html" },
        { titulo: "Precios y márgenes en joyería", archivo: "L012.html" },
        { titulo: "Gestión de personal y aprendices", archivo: "L013.html" },
        { titulo: "Proyecto final: plan de negocio de joyería", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "joy-010",
    cursoId: "JOY-010",
    titulo: "Joyería de Alta Gama y Alta Joyería",
    descripcion: "Joyería de alta gama: piezas de alta joyería, técnicas de alta complejidad, joyería con diamantes de gran tamaño, diseño exclusivo y creación de piezas de colección. Nivel L4.",
    facultad: "JOY",
    nivel: "L4",
    color: "#ffeaa7",
    modulos: [
      { titulo: "Alta joyería", lecciones: [
        { titulo: "Qué es la alta joyería", archivo: "L001.html" },
        { titulo: "Piezas de alta complejidad", archivo: "L002.html" },
        { titulo: "Trabajo con diamantes de gran quilataje", archivo: "L003.html" },
        { titulo: "Técnicas de alta precisión", archivo: "L004.html" },
        { titulo: "Estándares de calidad en alta joyería", archivo: "L005.html" }
      ]},
      { titulo: "Diseño exclusivo y piezas de colección", lecciones: [
        { titulo: "Diseño de piezas exclusivas", archivo: "L006.html" },
        { titulo: "Joyería de autor y firma", archivo: "L007.html" },
        { titulo: "Piezas de colección y limitadas", archivo: "L008.html" },
        { titulo: "Joyería para eventos de alto nivel", archivo: "L009.html" },
        { titulo: "Presentación y empaque de alta gama", archivo: "L010.html" }
      ]},
      { titulo: "Negocio de alta joyería", lecciones: [
        { titulo: "Venta de alta joyería", archivo: "L011.html" },
        { titulo: "Clientes VIP y servicio personalizado", archivo: "L012.html" },
        { titulo: "Subastas y galerías de joyería", archivo: "L013.html" },
        { titulo: "Proyecto final: pieza de alta joyería completa", archivo: "L014.html" }
      ]}
    ]
  }
];