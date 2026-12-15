// ============================================================================
// Open Knowledge - Definición de cursos FRE (Freelance y Trabajo Independiente)
// Facultad: FRE - Color: #a855f7
// 10 cursos: fre-001 (L0-L1 → cursos-l0), fre-002 a fre-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // FRE-001: Introducción al Freelance (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "fre-001",
    cursoId: "FRE-001",
    titulo: "Introducción al Freelance",
    descripcion: "Fundamentos del trabajo independiente: qué es ser freelancer, ventajas y desafíos, plataformas, perfil profesional y primeros pasos para emprender como trabajador independiente. Curso de nivel L0 para personas sin experiencia previa.",
    facultad: "FRE",
    nivel: "L0-L1",
    color: "#a855f7",
    modulos: [
      { titulo: "Qué es el trabajo freelance", lecciones: [
        { titulo: "Origen y evolución del freelance", archivo: "L001.html" },
        { titulo: "Ventajas y desafíos de trabajar por cuenta propia", archivo: "L002.html" },
        { titulo: "Diferencia entre empleado y freelancer", archivo: "L003.html" },
        { titulo: "Tipos de servicios freelance más demandados", archivo: "L004.html" },
        { titulo: "El ecosistema del trabajo independiente", archivo: "L005.html" }
      ]},
      { titulo: "Tu perfil profesional freelance", lecciones: [
        { titulo: "Definir tu nicho y especialización", archivo: "L006.html" },
        { titulo: "Crear tu propuesta de valor", archivo: "L007.html" },
        { titulo: "Construir tu marca personal básica", archivo: "L008.html" },
        { titulo: "Identificar tu público objetivo", archivo: "L009.html" },
        { titulo: "Diferenciación frente a la competencia", archivo: "L010.html" }
      ]},
      { titulo: "Plataformas de trabajo independiente", lecciones: [
        { titulo: "Plataformas globales de freelance", archivo: "L011.html" },
        { titulo: "Plataformas especializadas por industria", archivo: "L012.html" },
        { titulo: "Cómo crear un perfil que atraiga clientes", archivo: "L013.html" },
        { titulo: "Gestión de reputación y reseñas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-002: Perfil y Portafolio Freelance (L1)
  // ------------------------------------------------------------
  {
    id: "fre-002",
    cursoId: "FRE-002",
    titulo: "Perfil y Portafolio Freelance",
    descripcion: "Cómo crear un perfil atractivo, construir un portafolio que venda, presentar casos de éxito y optimizar tu presencia en plataformas de trabajo independiente. Nivel L1.",
    facultad: "FRE",
    nivel: "L1",
    color: "#a855f7",
    modulos: [
      { titulo: "Perfil que convierte", lecciones: [
        { titulo: "Foto y titular de perfil efectivos", archivo: "L001.html" },
        { titulo: "Resumen profesional que vende", archivo: "L002.html" },
        { titulo: "Habilidades y certificaciones clave", archivo: "L003.html" },
        { titulo: "Palabras clave para ser encontrado", archivo: "L004.html" },
        { titulo: "Llamado a la acción en tu perfil", archivo: "L005.html" }
      ]},
      { titulo: "Construcción de portafolio", lecciones: [
        { titulo: "Qué incluir en tu portafolio", archivo: "L006.html" },
        { titulo: "Presentar proyectos sin experiencia previa", archivo: "L007.html" },
        { titulo: "Casos de éxito y testimonios", archivo: "L008.html" },
        { titulo: "Herramientas para crear portafolio", archivo: "L009.html" },
        { titulo: "Mantener tu portafolio actualizado", archivo: "L010.html" }
      ]},
      { titulo: "Optimización de presencia", lecciones: [
        { titulo: "SEO para perfiles freelance", archivo: "L011.html" },
        { titulo: "LinkedIn como canal de captación", archivo: "L012.html" },
        { titulo: "Sitio web personal vs plataformas", archivo: "L013.html" },
        { titulo: "Medir y mejorar tu visibilidad", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-003: Plataformas de Trabajo Independiente (L1-L2)
  // ------------------------------------------------------------
  {
    id: "fre-003",
    cursoId: "FRE-003",
    titulo: "Plataformas de Trabajo Independiente",
    descripcion: "Análisis de las principales plataformas de freelance, cómo funcionar sus algoritmos, estrategias para destacar en cada una y diversificar tus fuentes de ingresos. Nivel L1-L2.",
    facultad: "FRE",
    nivel: "L1-L2",
    color: "#a855f7",
    modulos: [
      { titulo: "Plataformas globales", lecciones: [
        { titulo: "Upwork, Fiverr y Freelancer.com", archivo: "L001.html" },
        { titulo: "Toptal y plataformas de elite", archivo: "L002.html" },
        { titulo: "Cómo funcionan los algoritmos de asignación", archivo: "L003.html" },
        { titulo: "Sistemas de puntuación y niveles", archivo: "L004.html" },
        { titulo: "Comisiones y modelos de pago", archivo: "L005.html" }
      ]},
      { titulo: "Estrategias por plataforma", lecciones: [
        { titulo: "Optimizar para Upwork", archivo: "L006.html" },
        { titulo: "Estrategias para Fiverr (gigs)", archivo: "L007.html" },
        { titulo: "Plataformas en español (Workana, etc.)", archivo: "L008.html" },
        { titulo: "Plataformas nicho (diseño, programación, escritura)", archivo: "L009.html" },
        { titulo: "Cuándo usar cada plataforma", archivo: "L010.html" }
      ]},
      { titulo: "Diversificación de ingresos", lecciones: [
        { titulo: "No depender de una sola plataforma", archivo: "L011.html" },
        { titulo: "Clientes directos vs plataformas", archivo: "L012.html" },
        { titulo: "Red de contactos y referidos", archivo: "L013.html" },
        { titulo: "Estrategia multi-canal de captación", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-004: Propuestas y Presupuestos (L2)
  // ------------------------------------------------------------
  {
    id: "fre-004",
    cursoId: "FRE-004",
    titulo: "Propuestas y Presupuestos",
    descripcion: "Cómo redactar propuestas que ganen proyectos, calcular precios justos, presentar presupuestos profesionales y negociar tarifas con clientes. Nivel L2.",
    facultad: "FRE",
    nivel: "L2",
    color: "#a855f7",
    modulos: [
      { titulo: "Redacción de propuestas", lecciones: [
        { titulo: "Estructura de una propuesta ganadora", archivo: "L001.html" },
        { titulo: "Personalizar cada propuesta al cliente", archivo: "L002.html" },
        { titulo: "Enfoque en beneficios, no características", archivo: "L003.html" },
        { titulo: "Testimonios y pruebas sociales en propuestas", archivo: "L004.html" },
        { titulo: "Llamado a la acción claro", archivo: "L005.html" }
      ]},
      { titulo: "Cálculo de precios", lecciones: [
        { titulo: "Precio por hora vs precio por proyecto", archivo: "L006.html" },
        { titulo: "Cómo calcular tu tarifa horaria", archivo: "L007.html" },
        { titulo: "Factores que afectan el precio", archivo: "L008.html" },
        { titulo: "Precios competitivos vs precios premium", archivo: "L009.html" },
        { titulo: "Ajustar precios según el cliente", archivo: "L010.html" }
      ]},
      { titulo: "Presupuestos profesionales", lecciones: [
        { titulo: "Elementos de un presupuesto", archivo: "L011.html" },
        { titulo: "Términos y condiciones de pago", archivo: "L012.html" },
        { titulo: "Presentar el presupuesto al cliente", archivo: "L013.html" },
        { titulo: "Seguimiento de propuestas enviadas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-005: Gestión de Clientes (L2)
  // ------------------------------------------------------------
  {
    id: "fre-005",
    cursoId: "FRE-005",
    titulo: "Gestión de Clientes",
    descripcion: "Cómo encontrar, atraer y retener clientes freelance, comunicación efectiva, gestión de expectativas y construcción de relaciones a largo plazo. Nivel L2.",
    facultad: "FRE",
    nivel: "L2",
    color: "#a855f7",
    modulos: [
      { titulo: "Atraer clientes", lecciones: [
        { titulo: "Dónde encontrar clientes potenciales", archivo: "L001.html" },
        { titulo: "Networking para freelancers", archivo: "L002.html" },
        { titulo: "Referencias y boca a boca", archivo: "L003.html" },
        { titulo: "Contenido para atraer clientes", archivo: "L004.html" },
        { titulo: "Calificar a los clientes potenciales", archivo: "L005.html" }
      ]},
      { titulo: "Comunicación con clientes", lecciones: [
        { titulo: "Reuniones efectivas con clientes", archivo: "L006.html" },
        { titulo: "Comunicación escrita profesional", archivo: "L007.html" },
        { titulo: "Gestionar expectativas desde el inicio", archivo: "L008.html" },
        { titulo: "Manejo de clientes difíciles", archivo: "L009.html" },
        { titulo: "Mantener al cliente informado", archivo: "L010.html" }
      ]},
      { titulo: "Retención y lealtad", lecciones: [
        { titulo: "Entregar trabajo de calidad consistente", archivo: "L011.html" },
        { titulo: "Sobresalir en cada proyecto", archivo: "L012.html" },
        { titulo: "Obtener trabajo recurrente", archivo: "L013.html" },
        { titulo: "Convertir clientes en embajadores", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-006: Contratos y Acuerdos (L2-L3)
  // ------------------------------------------------------------
  {
    id: "fre-006",
    cursoId: "FRE-006",
    titulo: "Contratos y Acuerdos",
    descripcion: "Contratos freelance esenciales, cláusulas importantes, propiedad intelectual, confidencialidad y cómo protegerte legalmente como trabajador independiente. Nivel L2-L3.",
    facultad: "FRE",
    nivel: "L2-L3",
    color: "#a855f7",
    modulos: [
      { titulo: "Contratos esenciales", lecciones: [
        { titulo: "Elementos de un contrato freelance", archivo: "L001.html" },
        { titulo: "Alcance del trabajo (SOW)", archivo: "L002.html" },
        { titulo: "Entregables y hitos", archivo: "L003.html" },
        { titulo: "Plazos y fechas de entrega", archivo: "L004.html" },
        { titulo: "Cambios y alcance adicional", archivo: "L005.html" }
      ]},
      { titulo: "Cláusulas clave", lecciones: [
        { titulo: "Propiedad intelectual y derechos de autor", archivo: "L006.html" },
        { titulo: "Confidencialidad y NDA", archivo: "L007.html" },
        { titulo: "Responsabilidad y limitaciones", archivo: "L008.html" },
        { titulo: "Resolución de disputas", archivo: "L009.html" },
        { titulo: "Terminación del contrato", archivo: "L010.html" }
      ]},
      { titulo: "Protección legal", lecciones: [
        { titulo: "Cuándo usar un abogado", archivo: "L011.html" },
        { titulo: "Plantillas de contrato gratuitas", archivo: "L012.html" },
        { titulo: "Firmas digitales y validez legal", archivo: "L013.html" },
        { titulo: "Documentar todo por escrito", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-007: Facturación y Cobros (L3)
  // ------------------------------------------------------------
  {
    id: "fre-007",
    cursoId: "FRE-007",
    titulo: "Facturación y Cobros",
    descripcion: "Cómo facturar profesionalmente, métodos de pago, cobrar a tiempo, manejar impagos y gestión financiera básica para freelancers. Nivel L3.",
    facultad: "FRE",
    nivel: "L3",
    color: "#a855f7",
    modulos: [
      { titulo: "Facturación profesional", lecciones: [
        { titulo: "Elementos de una factura", archivo: "L001.html" },
        { titulo: "Número de factura y serie", archivo: "L002.html" },
        { titulo: "Conceptos y descripciones", archivo: "L003.html" },
        { titulo: "Impuestos en la factura", archivo: "L004.html" },
        { titulo: "Plantillas de factura", archivo: "L005.html" }
      ]},
      { titulo: "Métodos de pago", lecciones: [
        { titulo: "Transferencias bancarias", archivo: "L006.html" },
        { titulo: "PayPal, Stripe y pasarelas de pago", archivo: "L007.html" },
        { titulo: "Plataformas de pago para freelancers", archivo: "L008.html" },
        { titulo: "Pagos internacionales", archivo: "L009.html" },
        { titulo: "Comisiones por método de pago", archivo: "L010.html" }
      ]},
      { titulo: "Cobros y morosidad", lecciones: [
        { titulo: "Términos de pago (Net 15, Net 30)", archivo: "L011.html" },
        { titulo: "Adelantos y depósitos", archivo: "L012.html" },
        { titulo: "Seguimiento de cobros pendientes", archivo: "L013.html" },
        { titulo: "Qué hacer ante un impago", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-008: Productividad Freelance (L3)
  // ------------------------------------------------------------
  {
    id: "fre-008",
    cursoId: "FRE-008",
    titulo: "Productividad Freelance",
    descripcion: "Gestión del tiempo, organización de proyectos, herramientas de productividad, evitar el aislamiento y mantener el equilibrio entre vida y trabajo como freelancer. Nivel L3.",
    facultad: "FRE",
    nivel: "L3",
    color: "#a855f7",
    modulos: [
      { titulo: "Gestión del tiempo", lecciones: [
        { titulo: "Técnicas de gestión del tiempo", archivo: "L001.html" },
        { titulo: "Bloques de trabajo profundo", archivo: "L002.html" },
        { titulo: "Evitar la procrastinación", archivo: "L003.html" },
        { titulo: "Establecer horarios de trabajo", archivo: "L004.html" },
        { titulo: "Gestionar múltiples proyectos", archivo: "L005.html" }
      ]},
      { titulo: "Herramientas de productividad", lecciones: [
        { titulo: "Gestión de proyectos (Trello, Asana)", archivo: "L006.html" },
        { titulo: "Control de tiempo (Toggl, Harvest)", archivo: "L007.html" },
        { titulo: "Comunicación y colaboración", archivo: "L008.html" },
        { titulo: "Almacenamiento en la nube", archivo: "L009.html" },
        { titulo: "Automatización de tareas repetitivas", archivo: "L010.html" }
      ]},
      { titulo: "Bienestar del freelancer", lecciones: [
        { titulo: "Evitar el agotamiento (burnout)", archivo: "L011.html" },
        { titulo: "Espacio de trabajo ergonómico", archivo: "L012.html" },
        { titulo: "Límites entre vida personal y laboral", archivo: "L013.html" },
        { titulo: "Mantener la motivación a largo plazo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-009: Escalando tu Freelance (L3-L4)
  // ------------------------------------------------------------
  {
    id: "fre-009",
    cursoId: "FRE-009",
    titulo: "Escalando tu Freelance",
    descripcion: "Cómo pasar de ser un freelancer individual a construir un negocio de servicios, subcontratar, crear agencia y diversificar ingresos. Nivel L3-L4.",
    facultad: "FRE",
    nivel: "L3-L4",
    color: "#a855f7",
    modulos: [
      { titulo: "De freelance a negocio", lecciones: [
        { titulo: "Cuándo escalar tu freelance", archivo: "L001.html" },
        { titulo: "Modelos de negocio de servicios", archivo: "L002.html" },
        { titulo: "Subcontratar trabajo", archivo: "L003.html" },
        { titulo: "Contratar tu primer asistente", archivo: "L004.html" },
        { titulo: "Estructura legal del negocio", archivo: "L005.html" }
      ]},
      { titulo: "Diversificar ingresos", lecciones: [
        { titulo: "Productos digitales para freelancers", archivo: "L006.html" },
        { titulo: "Cursos y mentorías", archivo: "L007.html" },
        { titulo: "Retenedores mensuales", archivo: "L008.html" },
        { titulo: "Ingresos pasivos como freelancer", archivo: "L009.html" },
        { titulo: "Portafolio de servicios expandido", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de agencia", lecciones: [
        { titulo: "Gestionar un equipo de freelancers", archivo: "L011.html" },
        { titulo: "Control de calidad en proyectos", archivo: "L012.html" },
        { titulo: "Procesos y sistemas de agencia", archivo: "L013.html" },
        { titulo: "Métricas de negocio y crecimiento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FRE-010: Marca Personal Freelance (L4)
  // ------------------------------------------------------------
  {
    id: "fre-010",
    cursoId: "FRE-010",
    titulo: "Marca Personal Freelance",
    descripcion: "Construir una marca personal sólida que atraiga clientes de alto valor, posicionarte como experto en tu nicho y crear autoridad en tu industria. Nivel L4.",
    facultad: "FRE",
    nivel: "L4",
    color: "#a855f7",
    modulos: [
      { titulo: "Fundamentos de marca personal", lecciones: [
        { titulo: "Qué es la marca personal", archivo: "L001.html" },
        { titulo: "Definir tu identidad profesional", archivo: "L002.html" },
        { titulo: "Tu historia y propósito", archivo: "L003.html" },
        { titulo: "Valores y principios de tu marca", archivo: "L004.html" },
        { titulo: "Coherencia en todos los canales", archivo: "L005.html" }
      ]},
      { titulo: "Posicionamiento de experto", lecciones: [
        { titulo: "Elegir tu nicho de autoridad", archivo: "L006.html" },
        { titulo: "Contenido de liderazgo de pensamiento", archivo: "L007.html" },
        { titulo: "Publicar en redes profesionales", archivo: "L008.html" },
        { titulo: "Hablar en eventos y podcasts", archivo: "L009.html" },
        { titulo: "Escribir artículos y guest posts", archivo: "L010.html" }
      ]},
      { titulo: "Autoridad y prestigio", lecciones: [
        { titulo: "Premios y reconocimientos", archivo: "L011.html" },
        { titulo: "Casos de éxito documentados", archivo: "L012.html" },
        { titulo: "Testimonios de clientes destacados", archivo: "L013.html" },
        { titulo: "Tu marca como activo a largo plazo", archivo: "L014.html" }
      ]}
    ]
  }
];