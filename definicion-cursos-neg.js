// ============================================================================
// Open Knowledge - Definición de cursos NEG (Negocios y Gestión Emprendedora)
// Facultad: NEG - Color: #1d4ed8
// 10 cursos: neg-001 (L0-L1 → cursos-l0), neg-002 a neg-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // NEG-001: Fundamentos de Negocios (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "neg-001",
    cursoId: "NEG-001",
    titulo: "Fundamentos de Negocios",
    descripcion: "Introducción al mundo de los negocios: tipos de empresas, funciones empresariales, cómo crear un negocio desde cero y conceptos básicos de gestión emprendedora. Curso de nivel L0 para personas sin experiencia en negocios.",
    facultad: "NEG",
    nivel: "L0-L1",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Introducción a los negocios", lecciones: [
        { titulo: "Qué es un negocio y para qué sirve", archivo: "L001.html" },
        { titulo: "Tipos de empresas y formas jurídicas", archivo: "L002.html" },
        { titulo: "Funciones clave de un negocio", archivo: "L003.html" },
        { titulo: "Emprender vs trabajar por cuenta ajena", archivo: "L004.html" },
        { titulo: "El ecosistema empresarial", archivo: "L005.html" }
      ]},
      { titulo: "Crear tu negocio", lecciones: [
        { titulo: "Validar tu idea de negocio", archivo: "L006.html" },
        { titulo: "Estudiar tu mercado objetivo", archivo: "L007.html" },
        { titulo: "Definir tu producto o servicio", archivo: "L008.html" },
        { titulo: "Registrar tu empresa", archivo: "L009.html" },
        { titulo: "Lanzar tu primer negocio", archivo: "L010.html" }
      ]},
      { titulo: "Gestión básica", lecciones: [
        { titulo: "Planificación empresarial", archivo: "L011.html" },
        { titulo: "Administrar recursos básicos", archivo: "L012.html" },
        { titulo: "Atender a tus primeros clientes", archivo: "L013.html" },
        { titulo: "Mantener tu negocio operativo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-002: Planeación Estratégica (L1)
  // ------------------------------------------------------------
  {
    id: "neg-002",
    cursoId: "NEG-002",
    titulo: "Planeación Estratégica",
    descripcion: "Cómo definir la visión, misión y objetivos de tu negocio, hacer análisis FODA, establecer metas a mediano y largo plazo y crear un plan estratégico. Nivel L1.",
    facultad: "NEG",
    nivel: "L1",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Visión y misión", lecciones: [
        { titulo: "Definir la visión de tu negocio", archivo: "L001.html" },
        { titulo: "Escribir la misión de tu empresa", archivo: "L002.html" },
        { titulo: "Valores corporativos", archivo: "L003.html" },
        { titulo: "Alinear visión con operaciones", archivo: "L004.html" },
        { titulo: "Comunicar tu visión al equipo", archivo: "L005.html" }
      ]},
      { titulo: "Análisis estratégico", lecciones: [
        { titulo: "Análisis FODA (DAFO)", archivo: "L006.html" },
        { titulo: "Análisis del entorno (PESTEL)", archivo: "L007.html" },
        { titulo: "Análisis de la competencia", archivo: "L008.html" },
        { titulo: "Identificar oportunidades y amenazas", archivo: "L009.html" },
        { titulo: "Fortalezas y debilidades internas", archivo: "L010.html" }
      ]},
      { titulo: "Plan estratégico", lecciones: [
        { titulo: "Establecer objetivos SMART", archivo: "L011.html" },
        { titulo: "Metas a corto, mediano y largo plazo", archivo: "L012.html" },
        { titulo: "Estrategias para alcanzar metas", archivo: "L013.html" },
        { titulo: "Revisar y ajustar tu plan estratégico", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-003: Gestión de Operaciones (L1-L2)
  // ------------------------------------------------------------
  {
    id: "neg-003",
    cursoId: "NEG-003",
    titulo: "Gestión de Operaciones",
    descripcion: "Cómo gestionar las operaciones diarias de tu negocio: procesos, proveedores, inventario, calidad y eficiencia operativa para emprendedores. Nivel L1-L2.",
    facultad: "NEG",
    nivel: "L1-L2",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Procesos operativos", lecciones: [
        { titulo: "Qué son las operaciones de un negocio", archivo: "L001.html" },
        { titulo: "Mapear tus procesos clave", archivo: "L002.html" },
        { titulo: "Estandarizar procedimientos", archivo: "L003.html" },
        { titulo: "Eliminar cuellos de botella", archivo: "L004.html" },
        { titulo: "Mejorar la eficiencia operativa", archivo: "L005.html" }
      ]},
      { titulo: "Proveedores e inventario", lecciones: [
        { titulo: "Seleccionar proveedores confiables", archivo: "L006.html" },
        { titulo: "Negociar con proveedores", archivo: "L007.html" },
        { titulo: "Gestión de inventario básico", archivo: "L008.html" },
        { titulo: "Control de stock y almacén", archivo: "L009.html" },
        { titulo: "Logística y entrega", archivo: "L010.html" }
      ]},
      { titulo: "Calidad y eficiencia", lecciones: [
        { titulo: "Estándares de calidad en tu negocio", archivo: "L011.html" },
        { titulo: "Control de calidad de productos/servicios", archivo: "L012.html" },
        { titulo: "Reducir desperdicios y costos", archivo: "L013.html" },
        { titulo: "Operaciones sostenibles", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-004: Recursos Humanos para Pymes (L2)
  // ------------------------------------------------------------
  {
    id: "neg-004",
    cursoId: "NEG-004",
    titulo: "Recursos Humanos para Pymes",
    descripcion: "Cómo contratar, capacitar y retener empleados en una pequeña o mediana empresa, contratos laborales, nómina básica y cultura organizacional. Nivel L2.",
    facultad: "NEG",
    nivel: "L2",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Contratar tu equipo", lecciones: [
        { titulo: "Cuándo contratar tu primer empleado", archivo: "L001.html" },
        { titulo: "Definir perfiles y puestos de trabajo", archivo: "L002.html" },
        { titulo: "Proceso de selección y entrevistas", archivo: "L003.html" },
        { titulo: "Contratos laborales básicos", archivo: "L004.html" },
        { titulo: "Onboarding de nuevos empleados", archivo: "L005.html" }
      ]},
      { titulo: "Capacitar y retener", lecciones: [
        { titulo: "Capacitar a tu equipo", archivo: "L006.html" },
        { titulo: "Evaluar desempeño de empleados", archivo: "L007.html" },
        { titulo: "Motivar y reconocer el buen trabajo", archivo: "L008.html" },
        { titulo: "Retener talento en tu empresa", archivo: "L009.html" },
        { titulo: "Gestionar renuncias y despidos", archivo: "L010.html" }
      ]},
      { titulo: "Nómina y cultura", lecciones: [
        { titulo: "Nómina básica para pymes", archivo: "L011.html" },
        { titulo: "Prestaciones y beneficios", archivo: "L012.html" },
        { titulo: "Construir cultura organizacional", archivo: "L013.html" },
        { titulo: "Cumplir con la normativa laboral", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-005: Gestión Financiera Empresarial (L2)
  // ------------------------------------------------------------
  {
    id: "neg-005",
    cursoId: "NEG-005",
    titulo: "Gestión Financiera Empresarial",
    descripcion: "Cómo manejar las finanzas de tu negocio: flujo de caja, estados financieros, presupuesto, control de gastos y rentabilidad para emprendedores. Nivel L2.",
    facultad: "NEG",
    nivel: "L2",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Flujo de caja", lecciones: [
        { titulo: "Qué es el flujo de caja", archivo: "L001.html" },
        { titulo: "Ingresos y egresos del negocio", archivo: "L002.html" },
        { titulo: "Proyectar el flujo de caja", archivo: "L003.html" },
        { titulo: "Mantener liquidez en tu empresa", archivo: "L004.html" },
        { titulo: "Evitar problemas de caja", archivo: "L005.html" }
      ]},
      { titulo: "Estados financieros", lecciones: [
        { titulo: "Estado de resultados (P&L)", archivo: "L006.html" },
        { titulo: "Balance general", archivo: "L007.html" },
        { titulo: "Estado de flujos de efectivo", archivo: "L008.html" },
        { titulo: "Leer e interpretar estados financieros", archivo: "L009.html" },
        { titulo: "Tomar decisiones financieras", archivo: "L010.html" }
      ]},
      { titulo: "Presupuesto y rentabilidad", lecciones: [
        { titulo: "Presupuesto anual del negocio", archivo: "L011.html" },
        { titulo: "Control de gastos operativos", archivo: "L012.html" },
        { titulo: "Calcular la rentabilidad", archivo: "L013.html" },
        { titulo: "Punto de equilibrio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-006: Cadena de Suministro (L2-L3)
  // ------------------------------------------------------------
  {
    id: "neg-006",
    cursoId: "NEG-006",
    titulo: "Cadena de Suministro",
    descripcion: "Cómo gestionar la cadena de suministro de tu negocio: proveedores, logística, distribución, inventario y optimización para reducir costos y tiempos. Nivel L2-L3.",
    facultad: "NEG",
    nivel: "L2-L3",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Proveedores y compras", lecciones: [
        { titulo: "Qué es la cadena de suministro", archivo: "L001.html" },
        { titulo: "Seleccionar y evaluar proveedores", archivo: "L002.html" },
        { titulo: "Negociar contratos de suministro", archivo: "L003.html" },
        { titulo: "Gestionar relaciones con proveedores", archivo: "L004.html" },
        { titulo: "Diversificar proveedores", archivo: "L005.html" }
      ]},
      { titulo: "Logística y distribución", lecciones: [
        { titulo: "Almacenamiento y bodegaje", archivo: "L006.html" },
        { titulo: "Transporte y entrega de productos", archivo: "L007.html" },
        { titulo: "Gestión de inventarios", archivo: "L008.html" },
        { titulo: "Optimizar rutas y tiempos de entrega", archivo: "L009.html" },
        { titulo: "Logística inversa y devoluciones", archivo: "L010.html" }
      ]},
      { titulo: "Optimizar la cadena", lecciones: [
        { titulo: "Reducir costos de la cadena de suministro", archivo: "L011.html" },
        { titulo: "Tecnología para la gestión de supply chain", archivo: "L012.html" },
        { titulo: "Sostenibilidad en la cadena de suministro", archivo: "L013.html" },
        { titulo: "Resiliencia ante interrupciones", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-007: Negocios Internacionales (L3)
  // ------------------------------------------------------------
  {
    id: "neg-007",
    cursoId: "NEG-007",
    titulo: "Negocios Internacionales",
    descripcion: "Cómo expandir tu negocio a otros mercados: exportación, importación, regulaciones internacionales, pagos transfronterizos y estrategias de entrada a nuevos países. Nivel L3.",
    facultad: "NEG",
    nivel: "L3",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Fundamentos de negocios internacionales", lecciones: [
        { titulo: "Qué son los negocios internacionales", archivo: "L001.html" },
        { titulo: "Ventajas de expandir internacionalmente", archivo: "L002.html" },
        { titulo: "Modos de entrada a nuevos mercados", archivo: "L003.html" },
        { titulo: "Barreras comerciales y aranceles", archivo: "L004.html" },
        { titulo: "Acuerdos comerciales internacionales", archivo: "L005.html" }
      ]},
      { titulo: "Exportación e importación", lecciones: [
        { titulo: "Proceso de exportación", archivo: "L006.html" },
        { titulo: "Documentación de exportación", archivo: "L007.html" },
        { titulo: "Proceso de importación", archivo: "L008.html" },
        { titulo: "Aduanas y regulaciones", archivo: "L009.html" },
        { titulo: "Seguro de mercancías internacionales", archivo: "L010.html" }
      ]},
      { titulo: "Pagos y estrategia global", lecciones: [
        { titulo: "Métodos de pago internacionales", archivo: "L011.html" },
        { titulo: "Gestión de divisas y tipos de cambio", archivo: "L012.html" },
        { titulo: "Estrategia de precios internacionales", archivo: "L013.html" },
        { titulo: "Adaptar tu producto a otros mercados", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-008: Innovación en Modelos de Negocio (L3)
  // ------------------------------------------------------------
  {
    id: "neg-008",
    cursoId: "NEG-008",
    titulo: "Innovación en Modelos de Negocio",
    descripcion: "Cómo innovar en tu modelo de negocio, adaptarte a cambios del mercado, crear nuevas fuentes de ingresos y mantener tu empresa competitiva. Nivel L3.",
    facultad: "NEG",
    nivel: "L3",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Innovar el modelo de negocio", lecciones: [
        { titulo: "Qué es la innovación de modelos de negocio", archivo: "L001.html" },
        { titulo: "Cuándo innovar tu modelo de negocio", archivo: "L002.html" },
        { titulo: "Patrones de innovación de modelos", archivo: "L003.html" },
        { titulo: "Canvas de innovación de modelos", archivo: "L004.html" },
        { titulo: "Casos de innovación exitosa", archivo: "L005.html" }
      ]},
      { titulo: "Nuevas fuentes de ingresos", lecciones: [
        { titulo: "Diversificar ingresos del negocio", archivo: "L006.html" },
        { titulo: "Modelos de suscripción", archivo: "L007.html" },
        { titulo: "Modelos de plataforma y marketplace", archivo: "L008.html" },
        { titulo: "Modelos freemium y de bajo costo", archivo: "L009.html" },
        { titulo: "Crear paquetes y bundles", archivo: "L010.html" }
      ]},
      { titulo: "Adaptarse al mercado", lecciones: [
        { titulo: "Detectar cambios en el mercado", archivo: "L011.html" },
        { titulo: "Pivotar tu negocio cuando sea necesario", archivo: "L012.html" },
        { titulo: "Innovación continua", archivo: "L013.html" },
        { titulo: "Mantener la ventaja competitiva", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-009: Sostenibilidad Empresarial (L3-L4)
  // ------------------------------------------------------------
  {
    id: "neg-009",
    cursoId: "NEG-009",
    titulo: "Sostenibilidad Empresarial",
    descripcion: "Cómo hacer tu negocio sostenible ambiental, social y económicamente, prácticas ESG, responsabilidad social y crear valor a largo plazo. Nivel L3-L4.",
    facultad: "NEG",
    nivel: "L3-L4",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Sostenibilidad en el negocio", lecciones: [
        { titulo: "Qué es la sostenibilidad empresarial", archivo: "L001.html" },
        { titulo: "Principios ESG (ambiental, social, gobernanza)", archivo: "L002.html" },
        { titulo: "Negocio sostenible vs negocio tradicional", archivo: "L003.html" },
        { titulo: "Beneficios de ser una empresa sostenible", archivo: "L004.html" },
        { titulo: "Objetivos de Desarrollo Sostenible (ODS)", archivo: "L005.html" }
      ]},
      { titulo: "Prácticas sostenibles", lecciones: [
        { titulo: "Reducir huella de carbono", archivo: "L006.html" },
        { titulo: "Gestión de residuos y reciclaje", archivo: "L007.html" },
        { titulo: "Cadena de suministro sostenible", archivo: "L008.html" },
        { titulo: "Productos y servicios sostenibles", archivo: "L009.html" },
        { titulo: "Eficiencia energética en el negocio", archivo: "L010.html" }
      ]},
      { titulo: "Valor a largo plazo", lecciones: [
        { titulo: "Responsabilidad social corporativa", archivo: "L011.html" },
        { titulo: "Impacto social de tu negocio", archivo: "L012.html" },
        { titulo: "Reportar sostenibilidad", archivo: "L013.html" },
        { titulo: "Construir un legado empresarial sostenible", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // NEG-010: Transformación Digital de Negocios (L4)
  // ------------------------------------------------------------
  {
    id: "neg-010",
    cursoId: "NEG-010",
    titulo: "Transformación Digital de Negocios",
    descripcion: "Cómo digitalizar tu negocio: adopción de tecnología, automatización de procesos, comercio electrónico y crear una empresa preparada para el futuro digital. Nivel L4.",
    facultad: "NEG",
    nivel: "L4",
    color: "#1d4ed8",
    modulos: [
      { titulo: "Digitalizar tu negocio", lecciones: [
        { titulo: "Qué es la transformación digital", archivo: "L001.html" },
        { titulo: "Evaluar el nivel de digitalización", archivo: "L002.html" },
        { titulo: "Herramientas digitales para pymes", archivo: "L003.html" },
        { titulo: "Automatizar procesos repetitivos", archivo: "L004.html" },
        { titulo: "Cultura digital en tu empresa", archivo: "L005.html" }
      ]},
      { titulo: "Comercio electrónico", lecciones: [
        { titulo: "Crear una tienda en línea", archivo: "L006.html" },
        { titulo: "Plataformas de e-commerce", archivo: "L007.html" },
        { titulo: "Pagos en línea seguros", archivo: "L008.html" },
        { titulo: "Logística para ventas en línea", archivo: "L009.html" },
        { titulo: "Atención al cliente digital", archivo: "L010.html" }
      ]},
      { titulo: "Negocio del futuro", lecciones: [
        { titulo: "Inteligencia artificial para negocios", archivo: "L011.html" },
        { titulo: "Datos y analítica para tomar decisiones", archivo: "L012.html" },
        { titulo: "Trabajo remoto y equipos distribuidos", archivo: "L013.html" },
        { titulo: "Tu negocio preparado para el futuro", archivo: "L014.html" }
      ]}
    ]
  }
];