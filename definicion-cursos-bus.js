// ============================================================================
// Open Knowledge - Definición de cursos BUS faltantes (27 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ ADMINISTRACIÓN — 1 curso ============

  {
    "id": "bus-adm-001",
    "cursoId": "BUS-ADM-001",
    "titulo": "Administración de empresas",
    "descripcion": "Funciones de la administración (planear, organizar, dirigir, controlar), estructuras organizacionales, liderazgo, toma de decisiones, gestión de recursos, cultura organizacional.",
    "facultad": "BUS",
    "nivel": "L1",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Funciones de la administración", "lecciones": [
        { "titulo": "Planear: definición y tipos de planes", "archivo": "L001.html" },
        { "titulo": "Organizar: estructura y departamento", "archivo": "L002.html" },
        { "titulo": "Dirigir: liderazgo y motivación", "archivo": "L003.html" },
        { "titulo": "Controlar: seguimiento y corrección", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Estructuras organizacionales", "lecciones": [
        { "titulo": "Tipos de estructuras organizacionales", "archivo": "L006.html" },
        { "titulo": "Centralización y descentralización", "archivo": "L007.html" },
        { "titulo": "Departamentalización", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Liderazgo", "lecciones": [
        { "titulo": "Estilos de liderazgo", "archivo": "L010.html" },
        { "titulo": "Liderazgo situacional", "archivo": "L011.html" },
        { "titulo": "Liderazgo transformacional", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Toma de decisiones", "lecciones": [
        { "titulo": "Proceso de toma de decisiones", "archivo": "L014.html" },
        { "titulo": "Técnicas de decisión", "archivo": "L015.html" },
        { "titulo": "Decisiones bajo incertidumbre", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Gestión de recursos", "lecciones": [
        { "titulo": "Gestión de recursos humanos", "archivo": "L018.html" },
        { "titulo": "Gestión de recursos financieros", "archivo": "L019.html" },
        { "titulo": "Gestión de recursos materiales", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Cultura organizacional", "lecciones": [
        { "titulo": "Qué es la cultura organizacional", "archivo": "L022.html" },
        { "titulo": "Elementos de la cultura", "archivo": "L023.html" },
        { "titulo": "Cambio cultural", "archivo": "L024.html" },
        { "titulo": "Proyecto: Plan administrativo para una pequeña empresa", "archivo": "L025.html" }
      ]}
    ]
  },

  // ============ ECONOMÍA — 3 cursos ============

  {
    "id": "bus-eco-002",
    "cursoId": "BUS-ECO-002",
    "titulo": "Microeconomía",
    "descripcion": "Teoría del consumidor, teoría de la empresa, estructuras de mercado (perfecta competencia, monopolio, competencia monopolística, oligopolio), bienestar económico, fallas de mercado.",
    "facultad": "BUS",
    "nivel": "L1-L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Teoría del consumidor", "lecciones": [
        { "titulo": "Utilidad y preferencias", "archivo": "L001.html" },
        { "titulo": "Restricción presupuestaria", "archivo": "L002.html" },
        { "titulo": "Demanda individual", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Teoría de la empresa", "lecciones": [
        { "titulo": "Función de producción", "archivo": "L005.html" },
        { "titulo": "Costos de producción", "archivo": "L006.html" },
        { "titulo": "Maximización de utilidad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estructuras de mercado", "lecciones": [
        { "titulo": "Competencia perfecta", "archivo": "L009.html" },
        { "titulo": "Monopolio", "archivo": "L010.html" },
        { "titulo": "Competencia monopolística y oligopolio", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Bienestar económico", "lecciones": [
        { "titulo": "Superávit del consumidor y del productor", "archivo": "L013.html" },
        { "titulo": "Eficiencia de Pareto", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Fallas de mercado", "lecciones": [
        { "titulo": "Externalidades", "archivo": "L016.html" },
        { "titulo": "Bienes públicos", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Políticas microeconómicas", "lecciones": [
        { "titulo": "Intervención estatal", "archivo": "L019.html" },
        { "titulo": "Proyecto: Análisis de estructura de mercado de una industria", "archivo": "L020.html" }
      ]}
    ]
  },

  {
    "id": "bus-eco-003",
    "cursoId": "BUS-ECO-003",
    "titulo": "Macroeconomía",
    "descripcion": "PIB, inflación, desempleo, política fiscal, política monetaria, modelo IS-LM, crecimiento económico, ciclos económicos, comercio internacional.",
    "facultad": "BUS",
    "nivel": "L1-L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "PIB e inflación", "lecciones": [
        { "titulo": "Producto Interno Bruto", "archivo": "L001.html" },
        { "titulo": "Inflación y tipos de inflación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Desempleo", "lecciones": [
        { "titulo": "Tipos de desempleo", "archivo": "L004.html" },
        { "titulo": "Tasa natural de desempleo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Política fiscal", "lecciones": [
        { "titulo": "Gasto público e impuestos", "archivo": "L007.html" },
        { "titulo": "Multiplicador keynesiano", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Política monetaria", "lecciones": [
        { "titulo": "Banco central y política monetaria", "archivo": "L010.html" },
        { "titulo": "Instrumentos de política monetaria", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Modelo IS-LM", "lecciones": [
        { "titulo": "Curva IS", "archivo": "L013.html" },
        { "titulo": "Curva LM", "archivo": "L014.html" },
        { "titulo": "Equilibrio IS-LM", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Crecimiento económico y ciclos", "lecciones": [
        { "titulo": "Crecimiento económico", "archivo": "L017.html" },
        { "titulo": "Ciclos económicos", "archivo": "L018.html" },
        { "titulo": "Comercio internacional", "archivo": "L019.html" },
        { "titulo": "Proyecto: Análisis macroeconómico de un país", "archivo": "L020.html" }
      ]}
    ]
  },

  // ============ CONTABILIDAD — 2 cursos ============

  {
    "id": "bus-acc-002",
    "cursoId": "BUS-ACC-002",
    "titulo": "Contabilidad financiera",
    "descripcion": "Estados financieros completos, análisis de estados financieros, cuentas por cobrar y pagar, inventarios, activos fijos, depreciación.",
    "facultad": "BUS",
    "nivel": "L1-L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Estados financieros", "lecciones": [
        { "titulo": "Balance general", "archivo": "L001.html" },
        { "titulo": "Estado de resultados", "archivo": "L002.html" },
        { "titulo": "Estado de cambios en el capital", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Análisis de estados financieros", "lecciones": [
        { "titulo": "Análisis horizontal y vertical", "archivo": "L005.html" },
        { "titulo": "Ratios financieros", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Cuentas por cobrar y pagar", "lecciones": [
        { "titulo": "Cuentas por cobrar", "archivo": "L008.html" },
        { "titulo": "Cuentas por pagar", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Inventarios y activos fijos", "lecciones": [
        { "titulo": "Valoración de inventarios", "archivo": "L011.html" },
        { "titulo": "Activos fijos y depreciación", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Razonamientos contables", "lecciones": [
        { "titulo": "Principios de razonamiento contable", "archivo": "L014.html" },
        { "titulo": "Proyecto: Estado financiero de una empresa mediana", "archivo": "L015.html" }
      ]}
    ]
  },

  {
    "id": "bus-acc-003",
    "cursoId": "BUS-ACC-003",
    "titulo": "Contabilidad de costos",
    "descripcion": "Sistemas de costos, costeo por órdenes de trabajo, costeo por procesos, costeo basado en actividades (ABC), análisis costo-volumen-utilidad, presupuestos de costos.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Sistemas de costos", "lecciones": [
        { "titulo": "Tipos de sistemas de costos", "archivo": "L001.html" },
        { "titulo": "Elementos del costo", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Costeo por órdenes de trabajo", "lecciones": [
        { "titulo": "Concepto y aplicación", "archivo": "L004.html" },
        { "titulo": "Hoja de costo de orden de trabajo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Costeo por procesos", "lecciones": [
        { "titulo": "Concepto y aplicación", "archivo": "L007.html" },
        { "titulo": "Costo promedio ponderado", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Costeo basado en actividades (ABC)", "lecciones": [
        { "titulo": "Concepto de ABC", "archivo": "L010.html" },
        { "titulo": "Implementación de ABC", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Análisis CVP y presupuestos", "lecciones": [
        { "titulo": "Análisis costo-volumen-utilidad", "archivo": "L013.html" },
        { "titulo": "Presupuestos de costos", "archivo": "L014.html" },
        { "titulo": "Proyecto: Sistema de costos para una empresa manufacturera", "archivo": "L015.html" }
      ]}
    ]
  },

  // ============ FINANZAS — 4 cursos ============

  {
    "id": "bus-fin-002",
    "cursoId": "BUS-FIN-002",
    "titulo": "Finanzas empresariales",
    "descripcion": "Finanzas de la empresa, valor del dinero en el tiempo, análisis de inversiones, costo de capital, estructura de capital, decisiones de financiación, dividendos.",
    "facultad": "BUS",
    "nivel": "L1-L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Finanzas de la empresa", "lecciones": [
        { "titulo": "Objetivo financiero de la empresa", "archivo": "L001.html" },
        { "titulo": "Estado de flujos de efectivo", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Valor del dinero en el tiempo", "lecciones": [
        { "titulo": "Valor presente y futuro", "archivo": "L004.html" },
        { "titulo": "Anualidades y perpetuidades", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Análisis de inversiones", "lecciones": [
        { "titulo": "VAN y TIR", "archivo": "L007.html" },
        { "titulo": "Período de recuperación", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Costo de capital y estructura", "lecciones": [
        { "titulo": "Costo de capital ponderado (WACC)", "archivo": "L010.html" },
        { "titulo": "Estructura de capital", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Decisiones de financiación y dividendos", "lecciones": [
        { "titulo": "Decisiones de financiación", "archivo": "L013.html" },
        { "titulo": "Política de dividendos", "archivo": "L014.html" },
        { "titulo": "Proyecto: Evaluación de un proyecto de inversión", "archivo": "L015.html" }
      ]}
    ]
  },

  {
    "id": "bus-fin-003",
    "cursoId": "BUS-FIN-003",
    "titulo": "Finanzas corporativas",
    "descripcion": "Fusiones y adquisiciones, valoración de empresas, gestión de riesgo financiero, derivados, finanzas internacionales, gobierno corporativo.",
    "facultad": "BUS",
    "nivel": "L2-L3",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Fusiones y adquisiciones", "lecciones": [
        { "titulo": "Tipos de M&A", "archivo": "L001.html" },
        { "titulo": "Proceso de M&A", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Valoración de empresas", "lecciones": [
        { "titulo": "Múltiplos de mercado", "archivo": "L004.html" },
        { "titulo": "Flujo de caja descontado", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Gestión de riesgo financiero", "lecciones": [
        { "titulo": "Tipos de riesgo financiero", "archivo": "L007.html" },
        { "titulo": "Cobertura de riesgos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Derivados y finanzas internacionales", "lecciones": [
        { "titulo": "Futuros y opciones", "archivo": "L010.html" },
        { "titulo": "Finanzas internacionales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Gobierno corporativo", "lecciones": [
        { "titulo": "Principios de gobierno corporativo", "archivo": "L013.html" },
        { "titulo": "Proyecto: Valoración de una empresa para adquisición", "archivo": "L014.html" }
      ]}
    ]
  },

  {
    "id": "bus-fin-004",
    "cursoId": "BUS-FIN-004",
    "titulo": "Análisis de inversiones",
    "descripcion": "Análisis de acciones, bonos, fondos mutuos, ETFs, cartera de inversión, diversificación, modelo CAPM, análisis técnico y fundamental, gestión de portafolios.",
    "facultad": "BUS",
    "nivel": "L3",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Análisis de acciones y bonos", "lecciones": [
        { "titulo": "Análisis de acciones", "archivo": "L001.html" },
        { "titulo": "Análisis de bonos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Fondos mutuos y ETFs", "lecciones": [
        { "titulo": "Fondos mutuos", "archivo": "L004.html" },
        { "titulo": "ETFs", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Carteras y diversificación", "lecciones": [
        { "titulo": "Construcción de carteras", "archivo": "L007.html" },
        { "titulo": "Diversificación", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Modelo CAPM y análisis", "lecciones": [
        { "titulo": "Modelo CAPM", "archivo": "L010.html" },
        { "titulo": "Análisis técnico y fundamental", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Gestión de portafolios", "lecciones": [
        { "titulo": "Gestión activa vs pasiva", "archivo": "L013.html" },
        { "titulo": "Proyecto: Construcción de una cartera de inversión", "archivo": "L014.html" }
      ]}
    ]
  },

  // ============ MARKETING — 2 cursos ============

  {
    "id": "bus-mkt-001",
    "cursoId": "BUS-MKT-001",
    "titulo": "Marketing",
    "descripcion": "Conceptos de marketing, mezcla de marketing (4Ps), comportamiento del consumidor, investigación de mercado básica, segmentación, posicionamiento, marca.",
    "facultad": "BUS",
    "nivel": "L1",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Conceptos de marketing", "lecciones": [
        { "titulo": "¿Qué es el marketing?", "archivo": "L001.html" },
        { "titulo": "Orientaciones de marketing", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Mezcla de marketing (4Ps)", "lecciones": [
        { "titulo": "Producto", "archivo": "L004.html" },
        { "titulo": "Precio", "archivo": "L005.html" },
        { "titulo": "Plaza y promoción", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Comportamiento del consumidor", "lecciones": [
        { "titulo": "Proceso de decisión de compra", "archivo": "L008.html" },
        { "titulo": "Factores que influyen", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Investigación, segmentación y posicionamiento", "lecciones": [
        { "titulo": "Investigación de mercado básica", "archivo": "L011.html" },
        { "titulo": "Segmentación de mercados", "archivo": "L012.html" },
        { "titulo": "Posicionamiento de marca", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Marca y proyecto final", "lecciones": [
        { "titulo": "Gestión de marca", "archivo": "L015.html" },
        { "titulo": "Proyecto: Plan de marketing para un producto", "archivo": "L016.html" }
      ]}
    ]
  },

  {
    "id": "bus-mkt-002",
    "cursoId": "BUS-MKT-002",
    "titulo": "Marketing digital",
    "descripcion": "Marketing en redes sociales, SEO, SEM, email marketing, marketing de contenidos, analítica web, publicidad digital, embudo de conversión.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Marketing en redes sociales", "lecciones": [
        { "titulo": "Redes sociales para empresas", "archivo": "L001.html" },
        { "titulo": "Estrategia de contenido social", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "SEO y SEM", "lecciones": [
        { "titulo": "SEO on-page y off-page", "archivo": "L004.html" },
        { "titulo": "SEM y publicidad pagada", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Email y contenidos", "lecciones": [
        { "titulo": "Email marketing", "archivo": "L007.html" },
        { "titulo": "Marketing de contenidos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Analítica y publicidad digital", "lecciones": [
        { "titulo": "Analítica web", "archivo": "L010.html" },
        { "titulo": "Publicidad digital", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Embudo y proyecto", "lecciones": [
        { "titulo": "Embudo de conversión", "archivo": "L013.html" },
        { "titulo": "Proyecto: Campaña de marketing digital", "archivo": "L014.html" }
      ]}
    ]
  },

  // ============ VENTAS — 4 cursos ============

  {
    "id": "bus-sal-001",
    "cursoId": "BUS-SAL-001",
    "titulo": "Ventas profesionales",
    "descripcion": "Proceso de venta, prospección, acercamiento, presentación, manejo de objeciones, cierre, postventa, ética en ventas.",
    "facultad": "BUS",
    "nivel": "L1",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Proceso de venta", "lecciones": [
        { "titulo": "Etapas del proceso de venta", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Prospección y acercamiento", "lecciones": [
        { "titulo": "Prospección de clientes", "archivo": "L003.html" },
        { "titulo": "Acercamiento y presentación", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Objeciones y cierre", "lecciones": [
        { "titulo": "Manejo de objeciones", "archivo": "L006.html" },
        { "titulo": "Técnicas de cierre", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Postventa y ética", "lecciones": [
        { "titulo": "Postventa y fidelización", "archivo": "L009.html" },
        { "titulo": "Ética en ventas", "archivo": "L010.html" },
        { "titulo": "Proyecto: Simulación de ventas", "archivo": "L011.html" }
      ]}
    ]
  },

  {
    "id": "bus-sal-002",
    "cursoId": "BUS-SAL-002",
    "titulo": "Negociación",
    "descripcion": "Proceso de negociación, preparación, estrategias de negociación, tácticas, manejo de conflictos, acuerdos ganar-ganar, ética en negociación.",
    "facultad": "BUS",
    "nivel": "L1",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Proceso de negociación", "lecciones": [
        { "titulo": "Etapas de la negociación", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Preparación y estrategias", "lecciones": [
        { "titulo": "Preparación de la negociación", "archivo": "L003.html" },
        { "titulo": "Estrategias de negociación", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Tácticas y conflictos", "lecciones": [
        { "titulo": "Tácticas de negociación", "archivo": "L006.html" },
        { "titulo": "Manejo de conflictos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Acuerdos y ética", "lecciones": [
        { "titulo": "Acuerdos ganar-ganar", "archivo": "L009.html" },
        { "titulo": "Ética en negociación", "archivo": "L010.html" },
        { "titulo": "Proyecto: Simulación de negociación comercial", "archivo": "L011.html" }
      ]}
    ]
  },

  {
    "id": "bus-sal-003",
    "cursoId": "BUS-SAL-003",
    "titulo": "Copywriting",
    "descripcion": "Escritura persuasiva, copy para publicidad, copy para web, copy para email, storytelling en copy, edición y revisión de copy, medición de efectividad.",
    "facultad": "BUS",
    "nivel": "L1",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Escritura persuasiva", "lecciones": [
        { "titulo": "Principios de copywriting", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Copy para diferentes canales", "lecciones": [
        { "titulo": "Copy para publicidad", "archivo": "L003.html" },
        { "titulo": "Copy para web", "archivo": "L004.html" },
        { "titulo": "Copy para email", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Storytelling y edición", "lecciones": [
        { "titulo": "Storytelling en copy", "archivo": "L007.html" },
        { "titulo": "Edición y revisión", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Medición y proyecto", "lecciones": [
        { "titulo": "Medición de efectividad", "archivo": "L010.html" },
        { "titulo": "Proyecto: Campaña de copywriting", "archivo": "L011.html" }
      ]}
    ]
  },

  {
    "id": "bus-sal-004",
    "cursoId": "BUS-SAL-004",
    "titulo": "Investigación de mercado",
    "descripcion": "Proceso de investigación de mercado, diseño de encuestas, grupos focales, análisis de datos de mercado, segmentación basada en investigación, reporte de hallazgos.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Proceso de investigación", "lecciones": [
        { "titulo": "Pasos de la investigación de mercado", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Diseño de encuestas y grupos focales", "lecciones": [
        { "titulo": "Diseño de encuestas", "archivo": "L003.html" },
        { "titulo": "Grupos focales", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Análisis y segmentación", "lecciones": [
        { "titulo": "Análisis de datos de mercado", "archivo": "L006.html" },
        { "titulo": "Segmentación basada en investigación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Reporte y proyecto", "lecciones": [
        { "titulo": "Reporte de hallazgos", "archivo": "L009.html" },
        { "titulo": "Proyecto: Estudio de mercado para un nuevo producto", "archivo": "L010.html" }
      ]}
    ]
  },

  // ============ EMPRENDIMIENTO — 7 cursos ============

  {
    "id": "bus-pro-001",
    "cursoId": "BUS-PRO-001",
    "titulo": "Emprendimiento",
    "descripcion": "Proceso emprendedor, generación de ideas, validación de oportunidades, modelo de negocio, plan de negocio, financiación emprendedora, lanzamiento de startups.",
    "facultad": "BUS",
    "nivel": "L1-L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Proceso emprendedor", "lecciones": [
        { "titulo": "Mentalidad emprendedora", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Generación de ideas", "lecciones": [
        { "titulo": "Técnicas de generación de ideas", "archivo": "L003.html" },
        { "titulo": "Evaluación de ideas", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Validación y modelo de negocio", "lecciones": [
        { "titulo": "Validación de oportunidades", "archivo": "L006.html" },
        { "titulo": "Modelo de negocio", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Plan de negocio y financiación", "lecciones": [
        { "titulo": "Plan de negocio", "archivo": "L009.html" },
        { "titulo": "Financiación emprendedora", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L011.html" }
      ]},
      { "titulo": "Lanzamiento de startups", "lecciones": [
        { "titulo": "Lanzamiento de una startup", "archivo": "L012.html" },
        { "titulo": "Proyecto: Plan de negocio para una startup", "archivo": "L013.html" }
      ]}
    ]
  },

  {
    "id": "bus-pro-002",
    "cursoId": "BUS-PRO-002",
    "titulo": "Modelos de negocio",
    "descripcion": "Canvas de modelo de negocio, propuestas de valor, segmentos de clientes, canales, flujos de ingresos, estructura de costos, recursos clave, actividades clave, socios clave.",
    "facultad": "BUS",
    "nivel": "L1",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Canvas de modelo de negocio", "lecciones": [
        { "titulo": "Introducción al Canvas", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Propuesta de valor y segmentos", "lecciones": [
        { "titulo": "Propuesta de valor", "archivo": "L003.html" },
        { "titulo": "Segmentos de clientes", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Canales, ingresos y costos", "lecciones": [
        { "titulo": "Canales y flujos de ingresos", "archivo": "L006.html" },
        { "titulo": "Estructura de costos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Recursos, actividades y socios", "lecciones": [
        { "titulo": "Recursos, actividades y socios clave", "archivo": "L009.html" },
        { "titulo": "Proyecto: Canvas de modelo de negocio para una idea propia", "archivo": "L010.html" }
      ]}
    ]
  },

  {
    "id": "bus-pro-003",
    "cursoId": "BUS-PRO-003",
    "titulo": "Lean Startup",
    "descripcion": "Metodología Lean Startup, MVP (Producto Mínimo Viable), ciclo construir-medir-aprender, pivote, métricas de innovación, validación de problemas y soluciones.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Lean Startup fundamentales", "lecciones": [
        { "titulo": "Principios de Lean Startup", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "MVP y ciclo construir-medir-aprender", "lecciones": [
        { "titulo": "Producto Mínimo Viable", "archivo": "L003.html" },
        { "titulo": "Ciclo construir-medir-aprender", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Pivote y métricas", "lecciones": [
        { "titulo": "Pivote o perseverar", "archivo": "L006.html" },
        { "titulo": "Métricas de innovación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Validación y proyecto", "lecciones": [
        { "titulo": "Validación de problemas y soluciones", "archivo": "L009.html" },
        { "titulo": "Proyecto: MVP de una startup", "archivo": "L010.html" }
      ]}
    ]
  },

  {
    "id": "bus-pro-004",
    "cursoId": "BUS-PRO-004",
    "titulo": "Gestión de productos",
    "descripcion": "Gestión de productos, ciclo de vida del producto, roadmap, requisitos de producto, priorización, métricas de producto, trabajo con equipos de desarrollo y diseño.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Gestión de productos", "lecciones": [
        { "titulo": "Rol del product manager", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Ciclo de vida y roadmap", "lecciones": [
        { "titulo": "Ciclo de vida del producto", "archivo": "L003.html" },
        { "titulo": "Roadmap de producto", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Requisitos y priorización", "lecciones": [
        { "titulo": "Requisitos de producto", "archivo": "L006.html" },
        { "titulo": "Priorización de funcionalidades", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Métricas y equipos", "lecciones": [
        { "titulo": "Métricas de producto", "archivo": "L009.html" },
        { "titulo": "Trabajo con equipos técnicos y de diseño", "archivo": "L010.html" },
        { "titulo": "Proyecto: Roadmap de producto para una startup", "archivo": "L011.html" }
      ]}
    ]
  },

  {
    "id": "bus-pro-005",
    "cursoId": "BUS-PRO-005",
    "titulo": "Product Management",
    "descripcion": "Product Management estratégico, descubrimiento de producto, entrega de producto, estrategia de producto, crecimiento de producto, métricas de crecimiento, product-led growth.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Product Management estratégico", "lecciones": [
        { "titulo": "Estrategia de producto", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Descubrimiento y entrega", "lecciones": [
        { "titulo": "Descubrimiento de producto", "archivo": "L003.html" },
        { "titulo": "Entrega de producto", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Crecimiento y PLG", "lecciones": [
        { "titulo": "Crecimiento de producto", "archivo": "L006.html" },
        { "titulo": "Métricas de crecimiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Product-led growth y proyecto", "lecciones": [
        { "titulo": "Product-led growth", "archivo": "L009.html" },
        { "titulo": "Proyecto: Estrategia de producto y crecimiento", "archivo": "L010.html" }
      ]}
    ]
  },

  {
    "id": "bus-pro-006",
    "cursoId": "BUS-PRO-006",
    "titulo": "SaaS y negocios digitales",
    "descripcion": "Modelo de negocio SaaS, métricas SaaS (CAC, LTV, churn, MRR), adquisición de clientes, retención, precios de suscripción, escalabilidad de negocios digitales.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Modelo SaaS y métricas", "lecciones": [
        { "titulo": "Modelo de negocio SaaS", "archivo": "L001.html" },
        { "titulo": "Métricas SaaS (CAC, LTV, churn, MRR)", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Adquisición y retención", "lecciones": [
        { "titulo": "Adquisición de clientes", "archivo": "L004.html" },
        { "titulo": "Retención de clientes", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Precios y escalabilidad", "lecciones": [
        { "titulo": "Precios de suscripción", "archivo": "L007.html" },
        { "titulo": "Escalabilidad de negocios digitales", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Proyecto", "lecciones": [
        { "titulo": "Proyecto: Plan de negocio SaaS", "archivo": "L010.html" }
      ]}
    ]
  },

  {
    "id": "bus-pro-007",
    "cursoId": "BUS-PRO-007",
    "titulo": "Estrategia empresarial",
    "descripcion": "Estrategia competitiva, análisis FODA, cinco fuerzas de Porter, ventajas competitivas, estrategias de crecimiento, estrategia corporativa, ejecución de estrategia.",
    "facultad": "BUS",
    "nivel": "L3",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Estrategia competitiva", "lecciones": [
        { "titulo": "Conceptos de estrategia competitiva", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Análisis FODA y Porter", "lecciones": [
        { "titulo": "Análisis FODA", "archivo": "L003.html" },
        { "titulo": "Cinco fuerzas de Porter", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Ventajas competitivas y crecimiento", "lecciones": [
        { "titulo": "Ventajas competitivas", "archivo": "L006.html" },
        { "titulo": "Estrategias de crecimiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Estrategia corporativa y ejecución", "lecciones": [
        { "titulo": "Estrategia corporativa", "archivo": "L009.html" },
        { "titulo": "Ejecución de estrategia", "archivo": "L010.html" },
        { "titulo": "Proyecto: Plan estratégico empresarial", "archivo": "L011.html" }
      ]}
    ]
  },

  // ============ OPERACIONES — 4 cursos ============

  {
    "id": "bus-ops-001",
    "cursoId": "BUS-OPS-001",
    "titulo": "Gestión de operaciones",
    "descripcion": "Gestión de operaciones, diseño de procesos, capacidad de producción, gestión de inventarios, control de calidad, cadena de suministro, logística.",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Gestión de operaciones", "lecciones": [
        { "titulo": "Introducción a la gestión de operaciones", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Diseño de procesos y capacidad", "lecciones": [
        { "titulo": "Diseño de procesos", "archivo": "L003.html" },
        { "titulo": "Capacidad de producción", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Inventarios y calidad", "lecciones": [
        { "titulo": "Gestión de inventarios", "archivo": "L006.html" },
        { "titulo": "Control de calidad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Cadena de suministro y logística", "lecciones": [
        { "titulo": "Cadena de suministro", "archivo": "L009.html" },
        { "titulo": "Logística", "archivo": "L010.html" },
        { "titulo": "Proyecto: Diseño de procesos operativos para una empresa", "archivo": "L011.html" }
      ]}
    ]
  },

  {
    "id": "bus-ops-002",
    "cursoId": "BUS-OPS-002",
    "titulo": "Recursos humanos",
    "descripcion": "Gestión de recursos humanos, reclutamiento y selección, capacitación y desarrollo, evaluación de desempeño, compensación y beneficios, relaciones laborales, cultura organizacional.",
    "facultad": "BUS",
    "nivel": "L1-L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Gestión de RRHH", "lecciones": [
        { "titulo": "Introducción a RRHH", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Reclutamiento y selección", "lecciones": [
        { "titulo": "Reclutamiento y selección", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L004.html" }
      ]},
      { "titulo": "Capacitación y desarrollo", "lecciones": [
        { "titulo": "Capacitación y desarrollo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L006.html" }
      ]},
      { "titulo": "Desempeño, compensación y relaciones", "lecciones": [
        { "titulo": "Evaluación de desempeño", "archivo": "L007.html" },
        { "titulo": "Compensación y beneficios", "archivo": "L008.html" },
        { "titulo": "Relaciones laborales", "archivo": "L009.html" },
        { "titulo": "Cultura organizacional", "archivo": "L010.html" },
        { "titulo": "Proyecto: Plan de recursos humanos para una empresa", "archivo": "L011.html" }
      ]}
    ]
  },

  {
    "id": "bus-ops-003",
    "cursoId": "BUS-OPS-003",
    "titulo": "Gestión de proyectos",
    "descripcion": "Gestión de proyectos, ciclo de vida del proyecto, alcance, tiempo, costo, calidad, recursos, riesgos, comunicaciones, partes interesadas, metodologías (PMBOK, ágil).",
    "facultad": "BUS",
    "nivel": "L2",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Gestión de proyectos y ciclo de vida", "lecciones": [
        { "titulo": "Introducción a la gestión de proyectos", "archivo": "L001.html" },
        { "titulo": "Ciclo de vida del proyecto", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Alcance, tiempo y costo", "lecciones": [
        { "titulo": "Gestión del alcance", "archivo": "L004.html" },
        { "titulo": "Gestión del tiempo", "archivo": "L005.html" },
        { "titulo": "Gestión del costo", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Calidad, recursos y riesgos", "lecciones": [
        { "titulo": "Gestión de la calidad", "archivo": "L008.html" },
        { "titulo": "Gestión de recursos y riesgos", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Comunicaciones y metodologías", "lecciones": [
        { "titulo": "Comunicaciones y partes interesadas", "archivo": "L011.html" },
        { "titulo": "Metodologías (PMBOK, ágil)", "archivo": "L012.html" },
        { "titulo": "Proyecto: Plan de gestión de proyectos", "archivo": "L013.html" }
      ]}
    ]
  },

  {
    "id": "bus-ops-004",
    "cursoId": "BUS-OPS-004",
    "titulo": "Business Analytics",
    "descripcion": "Análisis de negocios con datos, minería de datos para negocios, modelado predictivo, optimización de decisiones, tableros ejecutivos, storytelling de datos para negocios.",
    "facultad": "BUS",
    "nivel": "L3",
    "color": "#eab308",
    "modulos": [
      { "titulo": "Análisis de negocios con datos", "lecciones": [
        { "titulo": "Introducción al business analytics", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Minería y modelado predictivo", "lecciones": [
        { "titulo": "Minería de datos para negocios", "archivo": "L003.html" },
        { "titulo": "Modelado predictivo", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Optimización y tableros", "lecciones": [
        { "titulo": "Optimización de decisiones", "archivo": "L006.html" },
        { "titulo": "Tableros ejecutivos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Storytelling y proyecto", "lecciones": [
        { "titulo": "Storytelling de datos para negocios", "archivo": "L009.html" },
        { "titulo": "Proyecto: Proyecto de business analytics", "archivo": "L010.html" }
      ]}
    ]
  }
];