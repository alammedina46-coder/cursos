// ============================================================================
// Open Knowledge - Definición de cursos FNE (Finanzas para Emprendedores)
// Facultad: FNE - Color: #0369a1
// 10 cursos: fne-001 (L0-L1 → cursos-l0), fne-002 a fne-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // FNE-001: Finanzas Personales para Emprendedores (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "fne-001",
    cursoId: "FNE-001",
    titulo: "Finanzas Personales para Emprendedores",
    descripcion: "Fundamentos de finanzas personales aplicadas al emprendimiento: presupuesto, ahorro, manejo de deudas, separación de finanzas personales y del negocio, y salud financiera del emprendedor. Curso de nivel L0 para personas sin experiencia financiera.",
    facultad: "FNE",
    nivel: "L0-L1",
    color: "#0369a1",
    modulos: [
      { titulo: "Fundamentos financieros personales", lecciones: [
        { titulo: "Qué son las finanzas personales", archivo: "L001.html" },
        { titulo: "Ingresos, gastos y ahorro", archivo: "L002.html" },
        { titulo: "Presupuesto personal básico", archivo: "L003.html" },
        { titulo: "Fondo de emergencia", archivo: "L004.html" },
        { titulo: "Salud financiera del emprendedor", archivo: "L005.html" }
      ]},
      { titulo: "Manejo de deudas y crédito", lecciones: [
        { titulo: "Tipos de deuda (buena vs mala)", archivo: "L006.html" },
        { titulo: "Manejar tarjetas de crédito", archivo: "L007.html" },
        { titulo: "Pagar deudas estratégicamente", archivo: "L008.html" },
        { titulo: "Historial crediticio y score", archivo: "L009.html" },
        { titulo: "Evitar el sobreendeudamiento", archivo: "L010.html" }
      ]},
      { titulo: "Separar finanzas personales y del negocio", lecciones: [
        { titulo: "Por qué separar las finanzas", archivo: "L011.html" },
        { titulo: "Cuenta bancaria para el negocio", archivo: "L012.html" },
        { titulo: "Pagarte un salario como emprendedor", archivo: "L013.html" },
        { titulo: "Registrar gastos del negocio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-002: Presupuestos y Flujo de Caja (L1)
  // ------------------------------------------------------------
  {
    id: "fne-002",
    cursoId: "FNE-002",
    titulo: "Presupuestos y Flujo de Caja",
    descripcion: "Cómo crear y gestionar presupuestos, proyectar flujos de caja, controlar gastos y mantener la liquidez de tu emprendimiento. Nivel L1.",
    facultad: "FNE",
    nivel: "L1",
    color: "#0369a1",
    modulos: [
      { titulo: "Presupuestos", lecciones: [
        { titulo: "Qué es un presupuesto empresarial", archivo: "L001.html" },
        { titulo: "Crear tu primer presupuesto", archivo: "L002.html" },
        { titulo: "Gastos fijos vs variables", archivo: "L003.html" },
        { titulo: "Presupuesto de ventas e ingresos", archivo: "L004.html" },
        { titulo: "Revisar y ajustar el presupuesto", archivo: "L005.html" }
      ]},
      { titulo: "Flujo de caja", lecciones: [
        { titulo: "Qué es el flujo de caja", archivo: "L006.html" },
        { titulo: "Proyectar entradas y salidas de dinero", archivo: "L007.html" },
        { titulo: "Mantener liquidez en el negocio", archivo: "L008.html" },
        { titulo: "Ciclo de conversión de efectivo", archivo: "L009.html" },
        { titulo: "Evitar problemas de caja", archivo: "L010.html" }
      ]},
      { titulo: "Control financiero", lecciones: [
        { titulo: "Control de gastos operativos", archivo: "L011.html" },
        { titulo: "Ahorrar en el negocio", archivo: "L012.html" },
        { titulo: "Invertir excedentes de caja", archivo: "L013.html" },
        { titulo: "Reportes financieros simples", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-003: Precios y Rentabilidad (L1-L2)
  // ------------------------------------------------------------
  {
    id: "fne-003",
    cursoId: "FNE-003",
    titulo: "Precios y Rentabilidad",
    descripcion: "Cómo fijar precios de productos o servicios, calcular costos, medir la rentabilidad y asegurar que tu negocio sea financieramente viable. Nivel L1-L2.",
    facultad: "FNE",
    nivel: "L1-L2",
    color: "#0369a1",
    modulos: [
      { titulo: "Fijación de precios", lecciones: [
        { titulo: "Estrategias de precios", archivo: "L001.html" },
        { titulo: "Precio basado en costos", archivo: "L002.html" },
        { titulo: "Precio basado en valor percibido", archivo: "L003.html" },
        { titulo: "Precio competitivo", archivo: "L004.html" },
        { titulo: "Ajustar precios con el tiempo", archivo: "L005.html" }
      ]},
      { titulo: "Cálculo de costos", lecciones: [
        { titulo: "Costos directos e indirectos", archivo: "L006.html" },
        { titulo: "Costos fijos y variables", archivo: "L007.html" },
        { titulo: "Costo unitario de producto/servicio", archivo: "L008.html" },
        { titulo: "Punto de equilibrio", archivo: "L009.html" },
        { titulo: "Margen de contribución", archivo: "L010.html" }
      ]},
      { titulo: "Rentabilidad", lecciones: [
        { titulo: "Margen de utilidad bruta", archivo: "L011.html" },
        { titulo: "Margen de utilidad neta", archivo: "L012.html" },
        { titulo: "Rentabilidad sobre inversión (ROI)", archivo: "L013.html" },
        { titulo: "Mejorar la rentabilidad del negocio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-004: Impuestos para Emprendedores (L2)
  // ------------------------------------------------------------
  {
    id: "fne-004",
    cursoId: "FNE-004",
    titulo: "Impuestos para Emprendedores",
    descripcion: "Obligaciones fiscales básicas para emprendedores: impuestos sobre ingresos, IVA, retenciones, declaración de impuestos y cumplimiento tributario. Nivel L2.",
    facultad: "FNE",
    nivel: "L2",
    color: "#0369a1",
    modulos: [
      { titulo: "Obligaciones fiscales", lecciones: [
        { titulo: "Qué impuestos paga un emprendedor", archivo: "L001.html" },
        { titulo: "Impuesto sobre la renta (ISR)", archivo: "L002.html" },
        { titulo: "Impuesto al valor agregado (IVA)", archivo: "L003.html" },
        { titulo: "Retenciones y percepciones", archivo: "L004.html" },
        { titulo: "Registro ante la autoridad fiscal", archivo: "L005.html" }
      ]},
      { titulo: "Declaración de impuestos", lecciones: [
        { titulo: "Cómo declarar impuestos", archivo: "L006.html" },
        { titulo: "Plazos y fechas importantes", archivo: "L007.html" },
        { titulo: "Documentos para declarar", archivo: "L008.html" },
        { titulo: "Declaraciones mensuales y anuales", archivo: "L009.html" },
        { titulo: "Pagos provisionales", archivo: "L010.html" }
      ]},
      { titulo: "Cumplimiento tributario", lecciones: [
        { titulo: "Llevar contabilidad básica", archivo: "L011.html" },
        { titulo: "Facturación y comprobantes", archivo: "L012.html" },
        { titulo: "Auditorías y revisiones fiscales", archivo: "L013.html" },
        { titulo: "Trabajar con un contador", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-005: Financiamiento y Crédito (L2)
  // ------------------------------------------------------------
  {
    id: "fne-005",
    cursoId: "FNE-005",
    titulo: "Financiamiento y Crédito",
    descripcion: "Fuentes de financiamiento para emprendimientos: créditos bancarios, microcréditos, fondos de garantía, inversionistas y cómo solicitar financiamiento con éxito. Nivel L2.",
    facultad: "FNE",
    nivel: "L2",
    color: "#0369a1",
    modulos: [
      { titulo: "Fuentes de financiamiento", lecciones: [
        { titulo: "Tipos de financiamiento para emprendedores", archivo: "L001.html" },
        { titulo: "Créditos bancarios para pymes", archivo: "L002.html" },
        { titulo: "Microcréditos y fondos de garantía", archivo: "L003.html" },
        { titulo: "Financiamiento gubernamental", archivo: "L004.html" },
        { titulo: "Inversionistas ángeles y capital de riesgo", archivo: "L005.html" }
      ]},
      { titulo: "Solicitar crédito", lecciones: [
        { titulo: "Preparar tu solicitud de crédito", archivo: "L006.html" },
        { titulo: "Documentación requerida", archivo: "L007.html" },
        { titulo: "Proyecciones financieras para el banco", archivo: "L008.html" },
        { titulo: "Garantías y avales", archivo: "L009.html" },
        { titulo: "Negociar tasas y condiciones", archivo: "L010.html" }
      ]},
      { titulo: "Gestionar la deuda", lecciones: [
        { titulo: "Uso responsable del crédito", archivo: "L011.html" },
        { titulo: "Pagar a tiempo y mantener historial", archivo: "L012.html" },
        { titulo: "Refinanciar deudas", archivo: "L013.html" },
        { titulo: "Evitar el sobreendeudamiento del negocio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-006: Inversiones para Emprendedores (L2-L3)
  // ------------------------------------------------------------
  {
    id: "fne-006",
    cursoId: "FNE-006",
    titulo: "Inversiones para Emprendedores",
    descripcion: "Cómo invertir las ganancias de tu negocio, tipos de inversiones, diversificación, riesgo vs retorno y hacer crecer tu patrimonio como emprendedor. Nivel L2-L3.",
    facultad: "FNE",
    nivel: "L2-L3",
    color: "#0369a1",
    modulos: [
      { titulo: "Fundamentos de inversión", lecciones: [
        { titulo: "Por qué invertir como emprendedor", archivo: "L001.html" },
        { titulo: "Riesgo vs retorno de inversión", archivo: "L002.html" },
        { titulo: "Diversificación de inversiones", archivo: "L003.html" },
        { titulo: "Horizonte de inversión", archivo: "L004.html" },
        { titulo: "Interés compuesto", archivo: "L005.html" }
      ]},
      { titulo: "Tipos de inversiones", lecciones: [
        { titulo: "Invertir en el propio negocio", archivo: "L006.html" },
        { titulo: "Acciones y bonos", archivo: "L007.html" },
        { titulo: "Fondos de inversión", archivo: "L008.html" },
        { titulo: "Bienes raíces", archivo: "L009.html" },
        { titulo: "Criptomonedas y activos digitales", archivo: "L010.html" }
      ]},
      { titulo: "Gestionar inversiones", lecciones: [
        { titulo: "Crear un plan de inversión", archivo: "L011.html" },
        { titulo: "Monitorear tus inversiones", archivo: "L012.html" },
        { titulo: "Rebalanceo de portafolio", archivo: "L013.html" },
        { titulo: "Proteger tu patrimonio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-007: Gestión de Riesgos Financieros (L3)
  // ------------------------------------------------------------
  {
    id: "fne-007",
    cursoId: "FNE-007",
    titulo: "Gestión de Riesgos Financieros",
    descripcion: "Cómo identificar, evaluar y mitigar riesgos financieros de tu negocio: riesgo de mercado, crédito, operacional y seguros para emprendedores. Nivel L3.",
    facultad: "FNE",
    nivel: "L3",
    color: "#0369a1",
    modulos: [
      { titulo: "Identificar riesgos", lecciones: [
        { titulo: "Qué es el riesgo financiero", archivo: "L001.html" },
        { titulo: "Tipos de riesgo en el negocio", archivo: "L002.html" },
        { titulo: "Riesgo de mercado y precios", archivo: "L003.html" },
        { titulo: "Riesgo de crédito y cobro", archivo: "L004.html" },
        { titulo: "Riesgo operacional", archivo: "L005.html" }
      ]},
      { titulo: "Mitigar riesgos", lecciones: [
        { titulo: "Evaluar la probabilidad e impacto", archivo: "L006.html" },
        { titulo: "Estrategias de mitigación", archivo: "L007.html" },
        { titulo: "Fondo de contingencia", archivo: "L008.html" },
        { titulo: "Seguros para el negocio", archivo: "L009.html" },
        { titulo: "Planes de continuidad", archivo: "L010.html" }
      ]},
      { titulo: "Monitorear riesgos", lecciones: [
        { titulo: "Indicadores de riesgo financiero", archivo: "L011.html" },
        { titulo: "Revisar riesgos periódicamente", archivo: "L012.html" },
        { titulo: "Ajustar estrategias de mitigación", archivo: "L013.html" },
        { titulo: "Cultura de gestión de riesgos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-008: Valuación de Empresas (L3)
  // ------------------------------------------------------------
  {
    id: "fne-008",
    cursoId: "FNE-008",
    titulo: "Valuación de Empresas",
    descripcion: "Cómo valorar tu empresa para venderla, buscar inversionistas o conocer su valor actual: métodos de valuación, multiples de ingresos y factores que afectan el valor. Nivel L3.",
    facultad: "FNE",
    nivel: "L3",
    color: "#0369a1",
    modulos: [
      { titulo: "Fundamentos de valuación", lecciones: [
        { titulo: "Qué es la valuación de empresas", archivo: "L001.html" },
        { titulo: "Por qué valuar tu empresa", archivo: "L002.html" },
        { titulo: "Métodos de valuación", archivo: "L003.html" },
        { titulo: "Valor en libros vs valor de mercado", archivo: "L004.html" },
        { titulo: "Factores que afectan el valor", archivo: "L005.html" }
      ]},
      { titulo: "Métodos de valuación", lecciones: [
        { titulo: "Múltiplos de ingresos (P/E, EV/EBITDA)", archivo: "L006.html" },
        { titulo: "Flujo de caja descontado (DCF)", archivo: "L007.html" },
        { titulo: "Valuación por activos", archivo: "L008.html" },
        { titulo: "Método de capitalización de utilidades", archivo: "L009.html" },
        { titulo: "Comparables de mercado", archivo: "L010.html" }
      ]},
      { titulo: "Aplicar la valuación", lecciones: [
        { titulo: "Preparar tu empresa para valuación", archivo: "L011.html" },
        { titulo: "Negociar el valor de venta", archivo: "L012.html" },
        { titulo: "Valuación para buscar inversionistas", archivo: "L013.html" },
        { titulo: "Incrementar el valor de tu empresa", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-009: Planificación Financiera Estratégica (L3-L4)
  // ------------------------------------------------------------
  {
    id: "fne-009",
    cursoId: "FNE-009",
    titulo: "Planificación Financiera Estratégica",
    descripcion: "Cómo crear un plan financiero a largo plazo para tu negocio, metas financieras, inversión de capital y asegurar la sostenibilidad financiera. Nivel L3-L4.",
    facultad: "FNE",
    nivel: "L3-L4",
    color: "#0369a1",
    modulos: [
      { titulo: "Plan financiero a largo plazo", lecciones: [
        { titulo: "Qué es la planificación financiera estratégica", archivo: "L001.html" },
        { titulo: "Metas financieras del negocio", archivo: "L002.html" },
        { titulo: "Proyecciones financieras a 3-5 años", archivo: "L003.html" },
        { titulo: "Plan de capital e inversión", archivo: "L004.html" },
        { titulo: "Estrategia de crecimiento financiero", archivo: "L005.html" }
      ]},
      { titulo: "Inversión de capital", lecciones: [
        { titulo: "Decidir dónde invertir capital", archivo: "L006.html" },
        { titulo: "Evaluar proyectos de inversión (VAN, TIR)", archivo: "L007.html" },
        { titulo: "Análisis de sensibilidad", archivo: "L008.html" },
        { titulo: "Priorizar inversiones", archivo: "L009.html" },
        { titulo: "Monitorear el retorno de inversiones", archivo: "L010.html" }
      ]},
      { titulo: "Sostenibilidad financiera", lecciones: [
        { titulo: "Garantizar la viabilidad financiera", archivo: "L011.html" },
        { titulo: "Gestionar el capital de trabajo", archivo: "L012.html" },
        { titulo: "Estrategia de dividendos y utilidades", archivo: "L013.html" },
        { titulo: "Tu plan financiero como hoja de ruta", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FNE-010: Salida Financiera y M&A (L4)
  // ------------------------------------------------------------
  {
    id: "fne-010",
    cursoId: "FNE-010",
    titulo: "Salida Financiera y M&A",
    descripcion: "Opciones de salida financiera para emprendedores: venta de la empresa, fusiones y adquisiciones, IPO y cómo maximizar el valor de salida. Nivel L4.",
    facultad: "FNE",
    nivel: "L4",
    color: "#0369a1",
    modulos: [
      { titulo: "Opciones de salida", lecciones: [
        { titulo: "Qué es una salida financiera (exit)", archivo: "L001.html" },
        { titulo: "Venta de la empresa", archivo: "L002.html" },
        { titulo: "Fusiones y adquisiciones (M&A)", archivo: "L003.html" },
        { titulo: "Oferta pública inicial (IPO)", archivo: "L004.html" },
        { titulo: "Compra de participación por socios", archivo: "L005.html" }
      ]},
      { titulo: "Preparar la salida", lecciones: [
        { titulo: "Valuación para venta de empresa", archivo: "L006.html" },
        { titulo: "Documentación y due diligence", archivo: "L007.html" },
        { titulo: "Negociar términos de salida", archivo: "L008.html" },
        { titulo: "Aspectos fiscales de la salida", archivo: "L009.html" },
        { titulo: "Transición ordenada al comprador", archivo: "L010.html" }
      ]},
      { titulo: "Después de la salida", lecciones: [
        { titulo: "Gestionar las ganancias de la salida", archivo: "L011.html" },
        { titulo: "Invertir el capital de salida", archivo: "L012.html" },
        { titulo: "Emprender de nuevo (serial founder)", archivo: "L013.html" },
        { titulo: "Mentorizar a nuevos emprendedores", archivo: "L014.html" }
      ]}
    ]
  }
];