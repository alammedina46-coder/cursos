// ============================================================================
// Open Knowledge - Definición de cursos VEN (Ventas y Negociación)
// Facultad: VEN - Color: #db2777
// 10 cursos: ven-001 (L0-L1 → cursos-l0), ven-002 a ven-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // VEN-001: Fundamentos de Ventas (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "ven-001",
    cursoId: "VEN-001",
    titulo: "Fundamentos de Ventas",
    descripcion: "Introducción al mundo de las ventas: ciclo de venta, tipos de clientes, técnicas básicas de persuasión, ética en ventas y cómo cerrar tu primera venta. Curso de nivel L0 para personas sin experiencia en ventas.",
    facultad: "VEN",
    nivel: "L0-L1",
    color: "#db2777",
    modulos: [
      { titulo: "Introducción a las ventas", lecciones: [
        { titulo: "Qué es vender y para qué sirve", archivo: "L001.html" },
        { titulo: "Mitos y realidades del vendedor", archivo: "L002.html" },
        { titulo: "El ciclo de ventas paso a paso", archivo: "L003.html" },
        { titulo: "Tipos de ventas (directa, indirecta, B2B, B2C)", archivo: "L004.html" },
        { titulo: "Ética y valores en la venta", archivo: "L005.html" }
      ]},
      { titulo: "Conocer al cliente", lecciones: [
        { titulo: "Tipos de clientes y personalidades", archivo: "L006.html" },
        { titulo: "Escucha activa en ventas", archivo: "L007.html" },
        { titulo: "Hacer las preguntas correctas", archivo: "L008.html" },
        { titulo: "Identificar necesidades y problemas", archivo: "L009.html" },
        { titulo: "Crear empatía con el cliente", archivo: "L010.html" }
      ]},
      { titulo: "Técnicas básicas de persuasión", lecciones: [
        { titulo: "Beneficios vs características", archivo: "L011.html" },
        { titulo: "Presentar tu producto o servicio", archivo: "L012.html" },
        { titulo: "Manejo básico de objeciones", archivo: "L013.html" },
        { titulo: "Técnicas de cierre simples", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-002: Prospección y Búsqueda de Clientes (L1)
  // ------------------------------------------------------------
  {
    id: "ven-002",
    cursoId: "VEN-002",
    titulo: "Prospección y Búsqueda de Clientes",
    descripcion: "Cómo encontrar clientes potenciales, generar leads, calificar prospectos y construir una base de datos de clientes para ventas constantes. Nivel L1.",
    facultad: "VEN",
    nivel: "L1",
    color: "#db2777",
    modulos: [
      { titulo: "Generación de leads", lecciones: [
        { titulo: "Qué es un lead y un prospecto", archivo: "L001.html" },
        { titulo: "Fuentes de prospectos (frío, tibio, caliente)", archivo: "L002.html" },
        { titulo: "Prospección en frío (cold calling)", archivo: "L003.html" },
        { titulo: "Prospección en redes sociales", archivo: "L004.html" },
        { titulo: "Eventos y networking para ventas", archivo: "L005.html" }
      ]},
      { titulo: "Calificación de prospectos", lecciones: [
        { titulo: "Métodos de calificación (BANT, CHAMP)", archivo: "L006.html" },
        { titulo: "Presupuesto del prospecto", archivo: "L007.html" },
        { titulo: "Autoridad para tomar decisiones", archivo: "L008.html" },
        { titulo: "Necesidad y urgencia", archivo: "L009.html" },
        { titulo: "Priorizar prospectos calificados", archivo: "L010.html" }
      ]},
      { titulo: "Base de datos de clientes", lecciones: [
        { titulo: "CRM para gestionar prospectos", archivo: "L011.html" },
        { titulo: "Organizar tu embudo de ventas", archivo: "L012.html" },
        { titulo: "Seguimiento de leads", archivo: "L013.html" },
        { titulo: "Mantener la base de datos limpia", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-003: Técnicas de Negociación (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ven-003",
    cursoId: "VEN-003",
    titulo: "Técnicas de Negociación",
    descripcion: "Estrategias de negociación, crear acuerdos win-win, manejar concesiones, técnicas de influencia y cerrar acuerdos beneficiosos para ambas partes. Nivel L1-L2.",
    facultad: "VEN",
    nivel: "L1-L2",
    color: "#db2777",
    modulos: [
      { titulo: "Fundamentos de negociación", lecciones: [
        { titulo: "Qué es negociar y cuándo negociar", archivo: "L001.html" },
        { titulo: "Tipos de negociación (distributiva, integrativa)", archivo: "L002.html" },
        { titulo: "Preparación antes de negociar", archivo: "L003.html" },
        { titulo: "BATNA: tu mejor alternativa", archivo: "L004.html" },
        { titulo: "Zona de posible acuerdo (ZOPA)", archivo: "L005.html" }
      ]},
      { titulo: "Estrategias de negociación", lecciones: [
        { titulo: "Negociación win-win", archivo: "L006.html" },
        { titulo: "Crear valor en la negociación", archivo: "L007.html" },
        { titulo: "Técnicas de influencia y persuasión", archivo: "L008.html" },
        { titulo: "Manejo de emociones en la negociación", archivo: "L009.html" },
        { titulo: "Lenguaje corporal en negociación", archivo: "L010.html" }
      ]},
      { titulo: "Cerrar acuerdos", lecciones: [
        { titulo: "Hacer concesiones estratégicas", archivo: "L011.html" },
        { titulo: "Manejar el precio en la negociación", archivo: "L012.html" },
        { titulo: "Cerrar el acuerdo por escrito", archivo: "L013.html" },
        { titulo: "Seguimiento post-negociación", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-004: Cierre de Ventas (L2)
  // ------------------------------------------------------------
  {
    id: "ven-004",
    cursoId: "VEN-004",
    titulo: "Cierre de Ventas",
    descripcion: "Técnicas avanzadas para cerrar ventas, reconocer señales de compra, superar la resistencia del cliente y convertir oportunidades en clientes pagos. Nivel L2.",
    facultad: "VEN",
    nivel: "L2",
    color: "#db2777",
    modulos: [
      { titulo: "Señales de compra", lecciones: [
        { titulo: "Identificar cuándo el cliente está listo", archivo: "L001.html" },
        { titulo: "Señales verbales y no verbales", archivo: "L002.html" },
        { titulo: "No cerrar demasiado pronto ni demasiado tarde", archivo: "L003.html" },
        { titulo: "Leer el lenguaje del cliente", archivo: "L004.html" },
        { titulo: "Practicar la detección de señales", archivo: "L005.html" }
      ]},
      { titulo: "Técnicas de cierre", lecciones: [
        { titulo: "Cierre directo o assertivo", archivo: "L006.html" },
        { titulo: "Cierre por alternativa", archivo: "L007.html" },
        { titulo: "Cierre por escasez y urgencia", archivo: "L008.html" },
        { titulo: "Cierre resumitivo", archivo: "L009.html" },
        { titulo: "Cierre por prueba (puppy dog)", archivo: "L010.html" }
      ]},
      { titulo: "Superar resistencia final", lecciones: [
        { titulo: "Últimas objeciones antes del cierre", archivo: "L011.html" },
        { titulo: "Miedo a tomar una decisión", archivo: "L012.html" },
        { titulo: "Ofrecer garantías para cerrar", archivo: "L013.html" },
        { titulo: "Seguir después de un no", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-005: Gestión de Objeciones (L2)
  // ------------------------------------------------------------
  {
    id: "ven-005",
    cursoId: "VEN-005",
    titulo: "Gestión de Objeciones",
    descripcion: "Cómo anticipar, prevenir y manejar objeciones de precio, producto, competencia y momento, convirtiendo los 'no' en oportunidades de venta. Nivel L2.",
    facultad: "VEN",
    nivel: "L2",
    color: "#db2777",
    modulos: [
      { titulo: "Tipos de objeciones", lecciones: [
        { titulo: "Objeciones de precio", archivo: "L001.html" },
        { titulo: "Objeciones del producto o servicio", archivo: "L002.html" },
        { titulo: "Objeciones de la competencia", archivo: "L003.html" },
        { titulo: "Objeciones de momento o prioridad", archivo: "L004.html" },
        { titulo: "Objeciones ocultas vs reales", archivo: "L005.html" }
      ]},
      { titulo: "Métodos de manejo", lecciones: [
        { titulo: "Escuchar sin interrumpir", archivo: "L006.html" },
        { titulo: "Validar la preocupación del cliente", archivo: "L007.html" },
        { titulo: "Hacer preguntas aclaratorias", archivo: "L008.html" },
        { titulo: "Responder con beneficios concretos", archivo: "L009.html" },
        { titulo: "Confirmar que la objeción quedó resuelta", archivo: "L010.html" }
      ]},
      { titulo: "Prevención de objeciones", lecciones: [
        { titulo: "Anticipar objeciones comunes", archivo: "L011.html" },
        { titulo: "Abordar objeciones antes de que surjan", archivo: "L012.html" },
        { titulo: "Usar pruebas sociales para prevenir objeciones", archivo: "L013.html" },
        { titulo: "Convertir objeciones en cierres", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-006: Ventas Consultivas (L2-L3)
  // ------------------------------------------------------------
  {
    id: "ven-006",
    cursoId: "VEN-006",
    titulo: "Ventas Consultivas",
    descripcion: "Enfoque de ventas basado en consultoría: diagnosticar problemas del cliente, proponer soluciones personalizadas y construir relaciones de asesor de confianza. Nivel L2-L3.",
    facultad: "VEN",
    nivel: "L2-L3",
    color: "#db2777",
    modulos: [
      { titulo: "Enfoque consultivo", lecciones: [
        { titulo: "Diferencia entre venta tradicional y consultiva", archivo: "L001.html" },
        { titulo: "El vendedor como consultor de confianza", archivo: "L002.html" },
        { titulo: "Diagnosticar problemas del cliente", archivo: "L003.html" },
        { titulo: "Hacer preguntas poderosas", archivo: "L004.html" },
        { titulo: "Escuchar antes de proponer", archivo: "L005.html" }
      ]},
      { titulo: "Soluciones personalizadas", lecciones: [
        { titulo: "Proponer soluciones a medida", archivo: "L006.html" },
        { titulo: "Presentar opciones, no solo una", archivo: "L007.html" },
        { titulo: "Calcular el ROI para el cliente", archivo: "L008.html" },
        { titulo: "Presentar la inversión, no el gasto", archivo: "L009.html" },
        { titulo: "Ajustar la solución al presupuesto", archivo: "L010.html" }
      ]},
      { titulo: "Relación a largo plazo", lecciones: [
        { titulo: "Ser un asesor, no solo un vendedor", archivo: "L011.html" },
        { titulo: "Seguimiento post-venta", archivo: "L012.html" },
        { titulo: "Identificar oportunidades de expansión", archivo: "L013.html" },
        { titulo: "Convertir clientes en socios estratégicos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-007: Ventas B2B (L3)
  // ------------------------------------------------------------
  {
    id: "ven-007",
    cursoId: "VEN-007",
    titulo: "Ventas B2B",
    descripcion: "Ventas entre empresas: ciclos de venta más largos, múltiples decisores, licitaciones, contratos corporativos y estrategias para ventas a organizaciones. Nivel L3.",
    facultad: "VEN",
    nivel: "L3",
    color: "#db2777",
    modulos: [
      { titulo: "Ventas B2B vs B2C", lecciones: [
        { titulo: "Diferencias clave entre B2B y B2C", archivo: "L001.html" },
        { titulo: "Ciclos de venta más largos en B2B", archivo: "L002.html" },
        { titulo: "Múltiples decisores y stakeholders", archivo: "L003.html" },
        { titulo: "Valor empresarial vs valor personal", archivo: "L004.html" },
        { titulo: "Relaciones a largo plazo en B2B", archivo: "L005.html" }
      ]},
      { titulo: "Proceso de venta corporativa", lecciones: [
        { titulo: "Identificar el comprador organizacional", archivo: "L006.html" },
        { titulo: "Navegar la estructura de la empresa", archivo: "L007.html" },
        { titulo: "Licitaciones y procesos de compra", archivo: "L008.html" },
        { titulo: "Propuestas corporativas", archivo: "L009.html" },
        { titulo: "Negociación con comités de compra", archivo: "L010.html" }
      ]},
      { titulo: "Cuentas estratégicas", lecciones: [
        { titulo: "Account-based marketing (ABM)", archivo: "L011.html" },
        { titulo: "Gestionar cuentas clave (key accounts)", archivo: "L012.html" },
        { titulo: "Expandir dentro de la organización", archivo: "L013.html" },
        { titulo: "Retener clientes corporativos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-008: Negociación Avanzada (L3)
  // ------------------------------------------------------------
  {
    id: "ven-008",
    cursoId: "VEN-008",
    titulo: "Negociación Avanzada",
    descripcion: "Estrategias sofisticadas de negociación, tácticas de influencia, manejo de situaciones complejas y negociación de alto nivel para acuerdos empresariales. Nivel L3.",
    facultad: "VEN",
    nivel: "L3",
    color: "#db2777",
    modulos: [
      { titulo: "Tácticas avanzadas", lecciones: [
        { titulo: "Anclaje y framing en negociación", archivo: "L001.html" },
        { titulo: "Tácticas de presión y contrapoder", archivo: "L002.html" },
        { titulo: "Negociación multipartes", archivo: "L003.html" },
        { titulo: "Negociación intercultural", archivo: "L004.html" },
        { titulo: "Manipulación ética vs manipulación dañina", archivo: "L005.html" }
      ]},
      { titulo: "Situaciones complejas", lecciones: [
        { titulo: "Negociar en situaciones de crisis", archivo: "L006.html" },
        { titulo: "Conflictos de intereses", archivo: "L007.html" },
        { titulo: "Negociar con partes poderosas", archivo: "L008.html" },
        { título: "Salir de una negociación cuando es necesario", archivo: "L009.html" },
        { título: "Reabrir negociaciones estancadas", archivo: "L010.html" }
      ]},
      { titulo: "Maestría en negociación", lecciones: [
        { titulo: "Preparación avanzada (matriz de negociación)", archivo: "L011.html" },
        { titulo: "Simulaciones y juegos de rol", archivo: "L012.html" },
        { titulo: "Analizar negociaciones pasadas", archivo: "L013.html" },
        { titulo: "Convertirte en negociador experto", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-009: Estrategia Comercial (L3-L4)
  // ------------------------------------------------------------
  {
    id: "ven-009",
    cursoId: "VEN-009",
    titulo: "Estrategia Comercial",
    descripcion: "Diseñar y ejecutar estrategias comerciales, definir mercados objetivos, precios estratégicos, canales de distribución y medir el desempeño del equipo de ventas. Nivel L3-L4.",
    facultad: "VEN",
    nivel: "L3-L4",
    color: "#db2777",
    modulos: [
      { titulo: "Estrategia de mercado", lecciones: [
        { titulo: "Definir tu mercado objetivo", archivo: "L001.html" },
        { titulo: "Segmentación de clientes", archivo: "L002.html" },
        { titulo: "Análisis de la competencia", archivo: "L003.html" },
        { titulo: "Posicionamiento comercial", archivo: "L004.html" },
        { titulo: "Propuesta de valor comercial", archivo: "L005.html" }
      ]},
      { titulo: "Precios y canales", lecciones: [
        { titulo: "Estrategias de precios", archivo: "L006.html" },
        { titulo: "Canales de distribución y venta", archivo: "L007.html" },
        { titulo: "Alianzas estratégicas", archivo: "L008.html" },
        { titulo: "Venta directa vs indirecta", archivo: "L009.html" },
        { titulo: "Optimización del canal de ventas", archivo: "L010.html" }
      ]},
      { titulo: "Métricas comerciales", lecciones: [
        { titulo: "KPIs de ventas fundamentales", archivo: "L011.html" },
        { titulo: "Embudo de ventas y tasas de conversión", archivo: "L012.html" },
        { titulo: "Valor de vida del cliente (LTV)", archivo: "L013.html" },
        { titulo: "Costo de adquisición de cliente (CAC)", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // VEN-010: Liderazgo de Equipos de Ventas (L4)
  // ------------------------------------------------------------
  {
    id: "ven-010",
    cursoId: "VEN-010",
    titulo: "Liderazgo de Equipos de Ventas",
    descripcion: "Cómo liderar, motivar y gestionar equipos de ventas, establecer metas, entrenar vendedores y construir una cultura de alto rendimiento comercial. Nivel L4.",
    facultad: "VEN",
    nivel: "L4",
    color: "#db2777",
    modulos: [
      { titulo: "Liderar equipos de ventas", lecciones: [
        { titulo: "Perfil del líder de ventas", archivo: "L001.html" },
        { titulo: "Motivar a tu equipo comercial", archivo: "L002.html" },
        { titulo: "Establecer metas y cuotas de ventas", archivo: "L003.html" },
        { titulo: "Compensación e incentivos", archivo: "L004.html" },
        { titulo: "Construir cultura de ventas", archivo: "L005.html" }
      ]},
      { titulo: "Entrenamiento y desarrollo", lecciones: [
        { titulo: "Capacitar a vendedores nuevos", archivo: "L006.html" },
        { titulo: "Coaching individual de ventas", archivo: "L007.html" },
        { titulo: "Reuniones de equipo efectivas", archivo: "L008.html" },
        { titulo: "Retroalimentación constructiva", archivo: "L009.html" },
        { titulo: "Desarrollar futuros líderes de ventas", archivo: "L010.html" }
      ]},
      { titulo: "Alto rendimiento", lecciones: [
        { titulo: "Gestionar el desempeño del equipo", archivo: "L011.html" },
        { titulo: "Manejar vendedores de bajo desempeño", archivo: "L012.html" },
        { titulo: "Celebrar éxitos y aprender de fracasos", archivo: "L013.html" },
        { titulo: "Escalar tu equipo de ventas", archivo: "L014.html" }
      ]}
    ]
  }
];