// ============================================================================
// Open Knowledge - Definición de cursos FLO (Floristería y Jardinería)
// Facultad: FLO - Color: #00cec9
// 10 cursos: flo-001 (L0-L1 → cursos-l0), flo-002 a flo-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "flo-001",
    cursoId: "FLO-001",
    titulo: "Fundamentos de Floristería",
    descripcion: "Introducción a la floristería: tipos de flores y plantas, herramientas básicas, técnicas de arreglos florales sencillos, cuidado de flores cortadas y fundamentos de composición floral. Curso de nivel L0 para personas sin experiencia en floristería.",
    facultad: "FLO",
    nivel: "L0-L1",
    color: "#00cec9",
    modulos: [
      { titulo: "Introducción a la floristería", lecciones: [
        { titulo: "Historia de la floristería y el arte floral", archivo: "L001.html" },
        { titulo: "Tipos de flores y plantas de corte", archivo: "L002.html" },
        { titulo: "Plantas de interior y exterior", archivo: "L003.html" },
        { titulo: "Herramientas y equipamiento básico", archivo: "L004.html" },
        { titulo: "Cuidado y conservación de flores cortadas", archivo: "L005.html" }
      ]},
      { titulo: "Arreglos florales básicos", lecciones: [
        { titulo: "Ramos de flores simples", archivo: "L006.html" },
        { titulo: "Centros de mesa básicos", archivo: "L007.html" },
        { titulo: "Composición floral con espuma floral", archivo: "L008.html" },
        { titulo: "Arreglos en floreros y jarrones", archivo: "L009.html" },
        { titulo: "Proyecto final: arreglo floral básico", archivo: "L010.html" }
      ]},
      { titulo: "Colores y composición", lecciones: [
        { titulo: "Teoría del color aplicada a flores", archivo: "L011.html" },
        { titulo: "Equilibrio y proporción en arreglos", archivo: "L012.html" },
        { titulo: "Estilos de arreglos florales", archivo: "L013.html" },
        { titulo: "Hábitos de trabajo en floristería", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-002",
    cursoId: "FLO-002",
    titulo: "Arreglos Florales para Eventos",
    descripcion: "Arreglos florales para bodas, fiestas, eventos corporativos y ceremonias: centros de mesa, arcos florales, ramos de novia, decoración de espacios y floristería para eventos. Nivel L1.",
    facultad: "FLO",
    nivel: "L1",
    color: "#00cec9",
    modulos: [
      { titulo: "Arreglos para eventos", lecciones: [
        { titulo: "Centros de mesa para eventos", archivo: "L001.html" },
        { titulo: "Arcos y estructuras florales", archivo: "L002.html" },
        { titulo: "Decoración de espacios para eventos", archivo: "L003.html" },
        { titulo: "Arreglos para recepciones y banquetes", archivo: "L004.html" },
        { titulo: "Flores para photocall y fondos", archivo: "L005.html" }
      ]},
      { titulo: "Bodas y ceremonias", lecciones: [
        { titulo: "Ramos de novia y damas de honor", archivo: "L006.html" },
        { titulo: "Floristería para ceremonias nupciales", archivo: "L007.html" },
        { titulo: "Boutonnieres y corsages", archivo: "L008.html" },
        { titulo: "Decoración de altar y pasillo", archivo: "L009.html" },
        { titulo: "Coordinación con wedding planners", archivo: "L010.html" }
      ]},
      { titulo: "Logística de eventos florales", lecciones: [
        { titulo: "Transporte y montaje de arreglos", archivo: "L011.html" },
        { titulo: "Mantenimiento de flores durante el evento", archivo: "L012.html" },
        { titulo: "Desmontaje y reutilización de flores", archivo: "L013.html" },
        { titulo: "Proyecto final: decoración floral de evento completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-003",
    cursoId: "FLO-003",
    titulo: "Jardinería Básica y Plantas",
    descripcion: "Cuidado de plantas: riego, poda, abonado, sustratos, plagas y enfermedades, jardines domésticos, plantas de interior y exterior, y técnicas básicas de jardinería. Nivel L1-L2.",
    facultad: "FLO",
    nivel: "L1-L2",
    color: "#00cec9",
    modulos: [
      { titulo: "Cuidado de plantas", lecciones: [
        { titulo: "Riego y drenaje", archivo: "L001.html" },
        { titulo: "Sustrato y macetas", archivo: "L002.html" },
        { titulo: "Abonado y fertilización", archivo: "L003.html" },
        { titulo: "Poda y mantenimiento", archivo: "L004.html" },
        { titulo: "Plagas y enfermedades comunes", archivo: "L005.html" }
      ]},
      { titulo: "Plantas de interior y exterior", lecciones: [
        { titulo: "Plantas de interior: cuidados y ubicación", archivo: "L006.html" },
        { titulo: "Plantas de exterior: jardín y terraza", archivo: "L007.html" },
        { titulo: "Plantas aromáticas y medicinales", archivo: "L008.html" },
        { titulo: "Suculentas y cactus", archivo: "L009.html" },
        { titulo: "Huerto urbano y plantas comestibles", archivo: "L010.html" }
      ]},
      { titulo: "Jardinería práctica", lecciones: [
        { titulo: "Creación de jardín doméstico", archivo: "L011.html" },
        { titulo: "Jardín vertical y en macetas", archivo: "L012.html" },
        { titulo: "Decoración con plantas", archivo: "L013.html" },
        { titulo: "Proyecto final: jardín o colección de plantas", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-004",
    cursoId: "FLO-004",
    titulo: "Diseño Floral Avanzado",
    descripcion: "Técnicas avanzadas de diseño floral: estructuras florales, instalaciones grandes, arte floral contemporáneo, diseños temáticos y composiciones complejas. Nivel L2.",
    facultad: "FLO",
    nivel: "L2",
    color: "#00cec9",
    modulos: [
      { titulo: "Diseño floral avanzado", lecciones: [
        { titulo: "Estructuras florales y armaduras", archivo: "L001.html" },
        { titulo: "Instalaciones florales grandes", archivo: "L002.html" },
        { titulo: "Arte floral contemporáneo", archivo: "L003.html" },
        { titulo: "Diseños temáticos y conceptuales", archivo: "L004.html" },
        { titulo: "Composiciones florales complejas", archivo: "L005.html" }
      ]},
      { titulo: "Técnicas especiales", lecciones: [
        { titulo: "Técnica de collage floral", archivo: "L006.html" },
        { titulo: "Arreglos con materiales secos y preservados", archivo: "L007.html" },
        { titulo: "Floristería con frutas y vegetales", archivo: "L008.html" },
        { titulo: "Esculturas florales", archivo: "L009.html" },
        { titulo: "Innovación en diseño floral", archivo: "L010.html" }
      ]},
      { titulo: "Proyectos florales", lecciones: [
        { titulo: "Instalación floral para espacios públicos", archivo: "L011.html" },
        { titulo: "Decorado de escaparates con flores", archivo: "L012.html" },
        { titulo: "Arte floral para hoteles y restaurantes", archivo: "L013.html" },
        { titulo: "Proyecto final: instalación floral avanzada", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-005",
    cursoId: "FLO-005",
    titulo: "Floristería para Negocios",
    descripcion: "Gestión de floristería: operaciones de tienda, arreglos por encargo, suscripciones florales, entrega a domicilio, relaciones con proveedores y servicio al cliente en floristería. Nivel L2-L3.",
    facultad: "FLO",
    nivel: "L2-L3",
    color: "#00cec9",
    modulos: [
      { titulo: "Operaciones de floristería", lecciones: [
        { titulo: "Gestión de tienda de flores", archivo: "L001.html" },
        { titulo: "Arreglos por encargo y pedidos personalizados", archivo: "L002.html" },
        { titulo: "Suscripciones florales y entregas recurrentes", archivo: "L003.html" },
        { titulo: "Entrega a domicilio y logística", archivo: "L004.html" },
        { titulo: "Gestión de inventarios de flores y materiales", archivo: "L005.html" }
      ]},
      { titulo: "Proveedores y compras", lecciones: [
        { titulo: "Relación con proveedores de flores", archivo: "L006.html" },
        { titulo: "Compra en mercados de flores", archivo: "L007.html" },
        { titulo: "Control de calidad de flores recibidas", archivo: "L008.html" },
        { titulo: "Negociación de precios y plazos", archivo: "L009.html" },
        { titulo: "Abastecimiento sostenible y local", archivo: "L010.html" }
      ]},
      { titulo: "Servicio al cliente y ventas", lecciones: [
        { titulo: "Asesoría floral al cliente", archivo: "L011.html" },
        { titulo: "Venta de arreglos y plantas", archivo: "L012.html" },
        { titulo: "Programas de fidelidad para clientes", archivo: "L013.html" },
        { titulo: "Proyecto final: plan de negocio de floristería", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-006",
    cursoId: "FLO-006",
    titulo: "Paisajismo y Diseño de Jardines",
    descripcion: "Diseño de jardines: planificación de espacios verdes, selección de plantas por clima y suelo, diseño de paisajes, jardines sostenibles y creación de ambientes exteriores. Nivel L3.",
    facultad: "FLO",
    nivel: "L3",
    color: "#00cec9",
    modulos: [
      { titulo: "Diseño de jardines", lecciones: [
        { titulo: "Planificación de espacios verdes", archivo: "L001.html" },
        { titulo: "Selección de plantas por clima y suelo", archivo: "L002.html" },
        { titulo: "Diseño de paisajes y jardines", archivo: "L003.html" },
        { titulo: "Jardines sostenibles y ecológicos", archivo: "L004.html" },
        { titulo: "Jardines urbanos y en terrazas", archivo: "L005.html" }
      ]},
      { titulo: "Elementos de paisajismo", lecciones: [
        { titulo: "Caminos, senderos y áreas de descanso", archivo: "L006.html" },
        { titulo: "Elementos de agua en el jardín", archivo: "L007.html" },
        { titulo: "Iluminación de jardines", archivo: "L008.html" },
        { titulo: "Mobiliario y decoración exterior", archivo: "L009.html" },
        { titulo: "Sistemas de riego automatizados", archivo: "L010.html" }
      ]},
      { titulo: "Mantenimiento de jardines", lecciones: [
        { titulo: "Plan de mantenimiento de jardines", archivo: "L011.html" },
        { titulo: "Podas estacionales y cuidados", archivo: "L012.html" },
        { titulo: "Gestión de plagas en jardines", archivo: "L013.html" },
        { titulo: "Proyecto final: diseño de jardín completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-007",
    cursoId: "FLO-007",
    titulo: "Flores Secas y Preservadas",
    descripcion: "Trabajo con flores secas y preservadas: técnicas de secado, conservación, arreglos con flores secas, coronas, guirnaldas y decoración duradera con flores preservadas. Nivel L3-L4.",
    facultad: "FLO",
    nivel: "L3-L4",
    color: "#00cec9",
    modulos: [
      { titulo: "Flores secas y preservadas", lecciones: [
        { titulo: "Técnicas de secado de flores", archivo: "L001.html" },
        { titulo: "Flores preservadas y liofilizadas", archivo: "L002.html" },
        { titulo: "Cuidado y conservación de flores secas", archivo: "L003.html" },
        { titulo: "Materiales naturales secos (hojas, ramas, bayas)", archivo: "L004.html" },
        { titulo: "Arreglos con flores secas", archivo: "L005.html" }
      ]},
      { titulo: "Decoración duradera", lecciones: [
        { titulo: "Coronas y guirnaldas florales", archivo: "L006.html" },
        { titulo: "Arreglos para decoración del hogar", archivo: "L007.html" },
        { titulo: "Regalos y detalles con flores secas", archivo: "L008.html" },
        { titulo: "Decoración de bodas con flores secas", archivo: "L009.html" },
        { titulo: "Combinación de flores frescas y secas", archivo: "L010.html" }
      ]},
      { titulo: "Negocio de flores secas", lecciones: [
        { titulo: "Venta de arreglos con flores secas", archivo: "L011.html" },
        { titulo: "Talleres de flores secas", archivo: "L012.html" },
        { titulo: "Mercado de decoración duradera", archivo: "L013.html" },
        { titulo: "Proyecto final: colección de decoración con flores secas", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-008",
    cursoId: "FLO-008",
    titulo: "Arte Floral y Escultura con Plantas",
    descripcion: "Arte floral contemporáneo: esculturas con plantas, instalaciones vivas, arte con musgo, paredes verdes y composiciones florales como obra de arte. Nivel L3-L4.",
    facultad: "FLO",
    nivel: "L3-L4",
    color: "#00cec9",
    modulos: [
      { titulo: "Arte floral contemporáneo", lecciones: [
        { titulo: "Esculturas con plantas y flores", archivo: "L001.html" },
        { titulo: "Instalaciones vivas y arte efímero", archivo: "L002.html" },
        { titulo: "Arte con musgo y líquenes", archivo: "L003.html" },
        { titulo: "Paredes verdes y jardines verticales artísticos", archivo: "L004.html" },
        { titulo: "Composiciones florales como obra de arte", archivo: "L005.html" }
      ]},
      { titulo: "Técnicas artísticas", lecciones: [
        { titulo: "Técnicas de montaje y estructura", archivo: "L006.html" },
        { titulo: "Uso de materiales no florales en arte floral", archivo: "L007.html" },
        { titulo: "Iluminación en instalaciones florales", archivo: "L008.html" },
        { titulo: "Arte floral para galerías y exposiciones", archivo: "L009.html" },
        { titulo: "Documentación y fotografía de arte floral", archivo: "L010.html" }
      ]},
      { titulo: "Proyectos artísticos", lecciones: [
        { titulo: "Instalación floral para espacio público", archivo: "L011.html" },
        { titulo: "Escultura viva para jardín", archivo: "L012.html" },
        { titulo: "Proyecto de arte floral temático", archivo: "L013.html" },
        { titulo: "Proyecto final: obra de arte floral completa", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-009",
    cursoId: "FLO-009",
    titulo: "Gestión de Negocio Floral",
    descripcion: "Administración de negocio floral: planificación financiera, marketing para floristerías, ventas por temporada (Día de las Madres, San Valentín), gestión de personal y estrategia de crecimiento. Nivel L4.",
    facultad: "FLO",
    nivel: "L4",
    color: "#00cec9",
    modulos: [
      { titulo: "Finanzas y planificación", lecciones: [
        { titulo: "Estado de resultados de una floristería", archivo: "L001.html" },
        { titulo: "Costeo de arreglos y servicios", archivo: "L002.html" },
        { titulo: "Planificación financiera anual", archivo: "L003.html" },
        { titulo: "Flujos de caja y capital de trabajo", archivo: "L004.html" },
        { titulo: "Análisis de rentabilidad por producto", archivo: "L005.html" }
      ]},
      { titulo: "Marketing y ventas estacionales", lecciones: [
        { titulo: "Ventas por temporada (San Valentín, Día de las Madres)", archivo: "L006.html" },
        { titulo: "Marketing para floristerías", archivo: "L007.html" },
        { titulo: "Redes sociales y e-commerce floral", archivo: "L008.html" },
        { titulo: "Programas corporativos y contratos con empresas", archivo: "L009.html" },
        { titulo: "Servicios de suscripción floral", archivo: "L010.html" }
      ]},
      { titulo: "Crecimiento y estrategia", lecciones: [
        { titulo: "Gestión de personal y equipos", archivo: "L011.html" },
        { titulo: "Expansión y nuevas ubicaciones", archivo: "L012.html" },
        { titulo: "Franquicias y modelos de negocio floral", archivo: "L013.html" },
        { titulo: "Proyecto final: plan de negocio floral completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "flo-010",
    cursoId: "FLO-010",
    titulo: "Terapia Floral y Bienestar con Plantas",
    descripcion: "Uso terapéutico de flores y plantas: hortiterapia, aromaterapia con flores, talleres de bienestar floral, jardines terapéuticos y aplicaciones del contacto con la naturaleza para la salud mental. Nivel L4.",
    facultad: "FLO",
    nivel: "L4",
    color: "#00cec9",
    modulos: [
      { titulo: "Terapia floral y hortiterapia", lecciones: [
        { titulo: "Qué es la hortiterapia", archivo: "L001.html" },
        { titulo: "Beneficios terapéuticos de plantas y flores", archivo: "L002.html" },
        { titulo: "Talleres de bienestar floral", archivo: "L003.html" },
        { titulo: "Jardines terapéuticos y sensoriales", archivo: "L004.html" },
        { titulo: "Aplicaciones en salud mental y bienestar", archivo: "L005.html" }
      ]},
      { titulo: "Aromaterapia y flores", lecciones: [
        { titulo: "Aromaterapia con flores y esencias", archivo: "L006.html" },
        { titulo: "Aceites esenciales florales", archivo: "L007.html" },
        { titulo: "Rituales de cuidado personal con flores", archivo: "L008.html" },
        { titulo: "Spas y centros de bienestar floral", archivo: "L009.html" },
        { titulo: "Productos de bienestar con flores", archivo: "L010.html" }
      ]},
      { titulo: "Programas de bienestar", lecciones: [
        { titulo: "Diseño de programas de terapia floral", archivo: "L011.html" },
        { titulo: "Facilitación de talleres grupales", archivo: "L012.html" },
        { titulo: "Evaluación de impacto en bienestar", archivo: "L013.html" },
        { titulo: "Proyecto final: programa de bienestar floral completo", archivo: "L014.html" }
      ]}
    ]
  }
];