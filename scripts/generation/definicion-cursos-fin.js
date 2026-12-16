// ============================================================================
// Open Knowledge - Definición de cursos FIN (Finanzas y FinTech)
// Facultad: FIN - Color: #0284c7
// 10 cursos: fin-001 (L0-L1 → cursos-l0), fin-002 a fin-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // FIN-001: Introducción a las Finanzas (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "fin-001",
    cursoId: "FIN-001",
    titulo: "Introducción a las Finanzas",
    descripcion: "Fundamentos de finanzas personales y corporativas: valor del tiempo del dinero, estados financieros, presupuestos, ahorro, inversión básica y planificación financiera. Curso de nivel L0 para personas sin conocimientos previos de finanzas.",
    facultad: "FIN",
    nivel: "L0-L1",
    color: "#0284c7",
    modulos: [
      { titulo: "Fundamentos financieros", lecciones: [
        { titulo: "¿Qué son las finanzas?", archivo: "L001.html" },
        { titulo: "Valor del tiempo del dinero", archivo: "L002.html" },
        { titulo: "Interés simple y compuesto", archivo: "L003.html" },
        { titulo: "Valor presente y futuro", archivo: "L004.html" },
        { titulo: "Tasas de descuento", archivo: "L005.html" }
      ]},
      { titulo: "Estado de resultados y balance", lecciones: [
        { titulo: "Estado de resultados", archivo: "L006.html" },
        { titulo: "Balance general", archivo: "L007.html" },
        { titulo: "Flujo de efectivo", archivo: "L008.html" },
        { titulo: "Análisis de estados financieros", archivo: "L009.html" },
        { titulo: "Ratios financieros básicos", archivo: "L010.html" }
      ]},
      { titulo: "Presupuestos y ahorro", lecciones: [
        { titulo: "Presupuesto personal", archivo: "L011.html" },
        { titulo: "Presupuesto familiar", archivo: "L012.html" },
        { titulo: "Ahorro y fondos de emergencia", archivo: "L013.html" },
        { titulo: "Planificación financiera", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-002: Finanzas Corporativas (L1-L2)
  // ------------------------------------------------------------
  {
    id: "fin-002",
    cursoId: "FIN-002",
    titulo: "Finanzas Corporativas",
    descripcion: "Gestión financiera empresarial, presupuesto de capital, estructura de capital, costo del capital, dividendos y valoración de empresas. Nivel L1-L2.",
    facultad: "FIN",
    nivel: "L1-L2",
    color: "#0284c7",
    modulos: [
      { titulo: "Gestión financiera empresarial", lecciones: [
        { titulo: "Objetivos financieros corporativos", archivo: "L001.html" },
        { titulo: "Gestión de capital de trabajo", archivo: "L002.html" },
        { titulo: "Tesorería corporativa", archivo: "L003.html" },
        { titulo: "Relaciones con inversionistas", archivo: "L004.html" },
        { titulo: "Gobierno corporativo financiero", archivo: "L005.html" }
      ]},
      { titulo: "Presupuesto de capital", lecciones: [
        { titulo: "VAN y TIR", archivo: "L006.html" },
        { titulo: "Payback y método de contabilidad", archivo: "L007.html" },
        { titulo: "Análisis de proyectos de inversión", archivo: "L008.html" },
        { titulo: "Riesgo en proyectos de capital", archivo: "L009.html" },
        { titulo: "Decisiones de inversión", archivo: "L010.html" }
      ]},
      { titulo: "Estructura de capital", lecciones: [
        { titulo: "Costo del capital", archivo: "L011.html" },
        { titulo: "Endeudamiento y apalancamiento", archivo: "L012.html" },
        { titulo: "Política de dividendos", archivo: "L013.html" },
        { titulo: "Valoración de empresas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-003: Mercados Financieros (L1-L2)
  // ------------------------------------------------------------
  {
    id: "fin-003",
    cursoId: "FIN-003",
    titulo: "Mercados Financieros",
    descripcion: "Bolsas de valores, bonos, derivados, mercados de divisas, materias primas, intermediarios financieros y regulación de mercados. Nivel L1-L2.",
    facultad: "FIN",
    nivel: "L1-L2",
    color: "#0284c7",
    modulos: [
      { titulo: "Bolsas y mercados de valores", lecciones: [
        { titulo: "Mercado de acciones", archivo: "L001.html" },
        { titulo: "Índices bursátiles", archivo: "L002.html" },
        { titulo: "Operación en bolsa", archivo: "L003.html" },
        { titulo: "Brokers y plataformas", archivo: "L004.html" },
        { titulo: "Regulación de mercados", archivo: "L005.html" }
      ]},
      { titulo: "Renta fija y derivados", lecciones: [
        { titulo: "Bonos y deuda", archivo: "L006.html" },
        { titulo: "Opciones y futuros", archivo: "L007.html" },
        { titulo: "Swaps y productos estructurados", archivo: "L008.html" },
        { titulo: "Mercado de divisas (Forex)", archivo: "L009.html" },
        { titulo: "Materias primas", archivo: "L010.html" }
      ]},
      { titulo: "Intermediarios y regulación", lecciones: [
        { titulo: "Bancos de inversión", archivo: "L011.html" },
        { titulo: "Casas de bolsa", archivo: "L012.html" },
        { titulo: "Bancos centrales", archivo: "L013.html" },
        { titulo: "Supervisión financiera", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-004: Análisis de Inversiones (L2)
  // ------------------------------------------------------------
  {
    id: "fin-004",
    cursoId: "FIN-004",
    titulo: "Análisis de Inversiones",
    descripcion: "Análisis fundamental y técnico, valoración de activos, carteras de inversión, gestión de portafolios, rendimiento y riesgo. Nivel L2.",
    facultad: "FIN",
    nivel: "L2",
    color: "#0284c7",
    modulos: [
      { titulo: "Análisis fundamental", lecciones: [
        { titulo: "Análisis de empresas", archivo: "L001.html" },
        { titulo: "Valoración por flujos de caja", archivo: "L002.html" },
        { titulo: "Múltiplos de valoración", archivo: "L003.html" },
        { titulo: "Análisis de sectores", archivo: "L004.html" },
        { titulo: "Análisis macroeconómico", archivo: "L005.html" }
      ]},
      { titulo: "Análisis técnico", lecciones: [
        { titulo: "Gráficos y patrones", archivo: "L006.html" },
        { titulo: "Indicadores técnicos", archivo: "L007.html" },
        { titulo: "Análisis de tendencias", archivo: "L008.html" },
        { titulo: "Volumen y liquidez", archivo: "L009.html" },
        { titulo: "Señales de compra y venta", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de portafolios", lecciones: [
        { titulo: "Diversificación", archivo: "L011.html" },
        { titulo: "Asignación de activos", archivo: "L012.html" },
        { titulo: "Riesgo y rendimiento", archivo: "L013.html" },
        { titulo: "Rebalanceo de cartera", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-005: Finanzas Personales (L1)
  // ------------------------------------------------------------
  {
    id: "fin-005",
    cursoId: "FIN-005",
    titulo: "Finanzas Personales",
    descripcion: "Presupuestos personales, manejo de deudas, tarjetas de crédito, hipotecas, seguros, jubilación y bienestar financiero individual. Nivel L1.",
    facultad: "FIN",
    nivel: "L1",
    color: "#0284c7",
    modulos: [
      { titulo: "Presupuesto personal", lecciones: [
        { titulo: "Ingresos y egresos", archivo: "L001.html" },
        { titulo: "Presupuesto mensual", archivo: "L002.html" },
        { titulo: "Regla del 50/30/20", archivo: "L003.html" },
        { titulo: "Control de gastos", archivo: "L004.html" },
        { titulo: "Aplicaciones de presupuesto", archivo: "L005.html" }
      ]},
      { titulo: "Deudas y crédito", lecciones: [
        { titulo: "Tarjetas de crédito", archivo: "L006.html" },
        { titulo: "Préstamos personales", archivo: "L007.html" },
        { titulo: "Hipotecas", archivo: "L008.html" },
        { titulo: "Historial crediticio", archivo: "L009.html" },
        { titulo: "Salida de deudas", archivo: "L010.html" }
      ]},
      { titulo: "Seguros y jubilación", lecciones: [
        { titulo: "Tipos de seguros", archivo: "L011.html" },
        { titulo: "Plan de jubilación", archivo: "L012.html" },
        { titulo: "Bienestar financiero", archivo: "L013.html" },
        { titulo: "Planificación a largo plazo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-006: FinTech y Tecnología Financiera (L2-L3)
  // ------------------------------------------------------------
  {
    id: "fin-006",
    cursoId: "FIN-006",
    titulo: "FinTech y Tecnología Financiera",
    descripcion: "Banca digital, pagos móviles, blockchain en finanzas, robo-advisors, crowdfunding, neobancos y regulación de FinTech. Nivel L2-L3.",
    facultad: "FIN",
    nivel: "L2-L3",
    color: "#0284c7",
    modulos: [
      { titulo: "Banca digital y pagos", lecciones: [
        { titulo: "Neobancos y banca digital", archivo: "L001.html" },
        { titulo: "Pagos móviles y wallets", archivo: "L002.html" },
        { titulo: "Transferencias instantáneas", archivo: "L003.html" },
        { titulo: "Códigos QR y pagos sin contacto", archivo: "L004.html" },
        { titulo: "Open banking", archivo: "L005.html" }
      ]},
      { titulo: "Blockchain y cripto en finanzas", lecciones: [
        { titulo: "Blockchain aplicado a finanzas", archivo: "L006.html" },
        { titulo: "Criptomonedas y tokens", archivo: "L007.html" },
        { titulo: "Finanzas descentralizadas (DeFi)", archivo: "L008.html" },
        { titulo: "Contratos inteligentes financieros", archivo: "L009.html" },
        { titulo: "Regulación de criptoactivos", archivo: "L010.html" }
      ]},
      { titulo: "Inversión automatizada", lecciones: [
        { titulo: "Robo-advisors", archivo: "L011.html" },
        { titulo: "Crowdfunding y crowdlending", archivo: "L012.html" },
        { titulo: "Trading algorítmico", archivo: "L013.html" },
        { titulo: "Futuro del FinTech", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-007: Gestión de Riesgos Financieros (L2-L3)
  // ------------------------------------------------------------
  {
    id: "fin-007",
    cursoId: "FIN-007",
    titulo: "Gestión de Riesgos Financieros",
    descripcion: "Identificación, medición y mitigación de riesgos de mercado, crédito, operacional y liquidez. Cobertura, derivados y Basel. Nivel L2-L3.",
    facultad: "FIN",
    nivel: "L2-L3",
    color: "#0284c7",
    modulos: [
      { titulo: "Tipos de riesgo financiero", lecciones: [
        { titulo: "Riesgo de mercado", archivo: "L001.html" },
        { titulo: "Riesgo de crédito", archivo: "L002.html" },
        { titulo: "Riesgo operacional", archivo: "L003.html" },
        { titulo: "Riesgo de liquidez", archivo: "L004.html" },
        { titulo: "Riesgo sistémico", archivo: "L005.html" }
      ]},
      { titulo: "Medición de riesgos", lecciones: [
        { titulo: "Valor en riesgo (VaR)", archivo: "L006.html" },
        { "titulo": "Pruebas de estrés", archivo: "L007.html" },
        { titulo: "Scoring crediticio", archivo: "L008.html" },
        { titulo: "Modelos de riesgo", archivo: "L009.html" },
        { titulo: "Reportes de riesgo", archivo: "L010.html" }
      ]},
      { titulo: "Mitigación y cobertura", lecciones: [
        { titulo: "Estrategias de cobertura", archivo: "L011.html" },
        { titulo: "Derivados para gestión de riesgo", archivo: "L012.html" },
        { titulo: "Normativa Basel", archivo: "L013.html" },
        { titulo: "Cultura de riesgo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-008: Banca y Seguros (L1-L2)
  // ------------------------------------------------------------
  {
    id: "fin-008",
    cursoId: "FIN-008",
    titulo: "Banca y Seguros",
    descripcion: "Sistema bancario, tipos de cuentas, productos bancarios, seguros de vida y no vida, actuarial, reclamaciones y regulación del sector. Nivel L1-L2.",
    facultad: "FIN",
    nivel: "L1-L2",
    color: "#0284c7",
    modulos: [
      { titulo: "Sistema bancario", lecciones: [
        { titulo: "Tipos de bancos", archivo: "L001.html" },
        { titulo: "Cuentas de ahorro y corriente", archivo: "L002.html" },
        { titulo: "Depósitos a plazo", archivo: "L003.html" },
        { titulo: "Tarjetas de débito y crédito", archivo: "L004.html" },
        { titulo: "Banca en línea", archivo: "L005.html" }
      ]},
      { titulo: "Productos bancarios", lecciones: [
        { titulo: "Préstamos hipotecarios", archivo: "L006.html" },
        { titulo: "Préstamos automotrices", archivo: "L007.html" },
        { titulo: "Líneas de crédito", archivo: "L008.html" },
        { titulo: "Factoraje y descuento", archivo: "L009.html" },
        { titulo: "Leasing", archivo: "L010.html" }
      ]},
      { titulo: "Seguros", lecciones: [
        { titulo: "Seguros de vida", archivo: "L011.html" },
        { titulo: "Seguros de automóviles", archivo: "L012.html" },
        { titulo: "Seguros de hogar", archivo: "L013.html" },
        { titulo: "Regulación de seguros", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-009: Finanzas Públicas (L2-L3)
  // ------------------------------------------------------------
  {
    id: "fin-009",
    cursoId: "FIN-009",
    titulo: "Finanzas Públicas",
    descripcion: "Presupuesto público, recaudación tributaria, gasto público, deuda pública, política fiscal y finanzas de gobiernos. Nivel L2-L3.",
    facultad: "FIN",
    nivel: "L2-L3",
    color: "#0284c7",
    modulos: [
      { titulo: "Presupuesto y gasto público", lecciones: [
        { titulo: "Ciclo presupuestario", archivo: "L001.html" },
        { titulo: "Gasto público por función", archivo: "L002.html" },
        { titulo: "Inversión pública", archivo: "L003.html" },
        { titulo: "Transferencias y subsidios", archivo: "L004.html" },
        { titulo: "Control del gasto", archivo: "L005.html" }
      ]},
      { titulo: "Tributación y deuda", lecciones: [
        { titulo: "Sistema tributario", archivo: "L006.html" },
        { titulo: "Tipos de impuestos", archivo: "L007.html" },
        { titulo: "Deuda pública", archivo: "L008.html" },
        { titulo: "Bonos soberanos", archivo: "L009.html" },
        { titulo: "Sostenibilidad fiscal", archivo: "L010.html" }
      ]},
      { titulo: "Política fiscal", lecciones: [
        { titulo: "Política fiscal expansiva y contractiva", archivo: "L011.html" },
        { titulo: "Déficit y superávit fiscal", archivo: "L012.html" },
        { titulo: "Finanzas intergubernamentales", archivo: "L013.html" },
        { titulo: "Transparencia presupuestaria", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FIN-010: Valoración y Fusiones (L3-L4)
  // ------------------------------------------------------------
  {
    id: "fin-010",
    cursoId: "FIN-010",
    titulo: "Valoración y Fusiones y Adquisiciones",
    descripcion: "Métodos de valoración de empresas, fusiones y adquisiciones, due diligence, sinergias, financiación de operaciones y reestructuración corporativa. Nivel L3-L4.",
    facultad: "FIN",
    nivel: "L3-L4",
    color: "#0284c7",
    modulos: [
      { titulo: "Métodos de valoración", lecciones: [
        { titulo: "Flujo de caja descontado (DCF)", archivo: "L001.html" },
        { titulo: "Múltiplos de mercado", archivo: "L002.html" },
        { titulo: "Transacciones comparables", archivo: "L003.html" },
        { titulo: "Valoración de startups", archivo: "L004.html" },
        { titulo: "Valoración de intangibles", archivo: "L005.html" }
      ]},
      { titulo: "Fusiones y adquisiciones", lecciones: [
        { titulo: "Estrategia de M&A", archivo: "L006.html" },
        { titulo: "Due diligence", archivo: "L007.html" },
        { titulo: "Sinergias y valoración del comprador", archivo: "L008.html" },
        { titulo: "Estructuración de la operación", archivo: "L009.html" },
        { titulo: "Financiación de adquisiciones", archivo: "L010.html" }
      ]},
      { titulo: "Reestructuración y cierre", lecciones: [
        { titulo: "Reestructuración corporativa", archivo: "L011.html" },
        { titulo: "Integración post-fusión", archivo: "L012.html" },
        { titulo: "Desinversiones y scindes", archivo: "L013.html" },
        { titulo: "Casos de éxito y fracaso", archivo: "L014.html" }
      ]}
    ]
  }
];