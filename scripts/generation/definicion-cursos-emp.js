// ============================================================================
// Open Knowledge - Definición de cursos EMP (Emprendimiento y Startups)
// Facultad: EMP - Color: #10b981
// 10 cursos: emp-001 (L0-L1 → cursos-l0), emp-002 a emp-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // EMP-001: Introducción al Emprendimiento (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "emp-001",
    cursoId: "EMP-001",
    titulo: "Introducción al Emprendimiento",
    descripcion: "Fundamentos del emprendimiento: qué es un emprendedor, tipos de negocios, validación de ideas, modelo de negocio básico y primeros pasos para lanzar tu propio proyecto. Curso de nivel L0 para personas sin experiencia emprendedora.",
    facultad: "EMP",
    nivel: "L0-L1",
    color: "#10b981",
    modulos: [
      { titulo: "Qué es emprender", lecciones: [
        { titulo: "Definición de emprendimiento", archivo: "L001.html" },
        { titulo: "Emprendedor vs dueño de negocio", archivo: "L002.html" },
        { titulo: "Tipos de emprendimiento", archivo: "L003.html" },
        { titulo: "Mitos del emprendimiento", archivo: "L004.html" },
        { titulo: "El ecosistema emprendedor", archivo: "L005.html" }
      ]},
      { titulo: "Validar tu idea", lecciones: [
        { titulo: "Generar ideas de negocio", archivo: "L006.html" },
        { titulo: "Identificar problemas que resolver", archivo: "L007.html" },
        { titulo: "Validar tu idea con clientes potenciales", archivo: "L008.html" },
        { titulo: "MVP: producto mínimo viable", archivo: "L009.html" },
        { titulo: "Iterar basado en feedback", archivo: "L010.html" }
      ]},
      { titulo: "Primeros pasos", lecciones: [
        { titulo: "Modelo de negocio simplificado", archivo: "L011.html" },
        { titulo: "Definir tu propuesta de valor", archivo: "L012.html" },
        { titulo: "Tu público objetivo inicial", archivo: "L013.html" },
        { titulo: "Lanzar tu primer proyecto", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-002: Generación de Ideas de Negocio (L1)
  // ------------------------------------------------------------
  {
    id: "emp-002",
    cursoId: "EMP-002",
    titulo: "Generación de Ideas de Negocio",
    descripcion: "Métodos para generar, evaluar y seleccionar ideas de negocio viables, identificar oportunidades de mercado y validar la demanda antes de invertir. Nivel L1.",
    facultad: "EMP",
    nivel: "L1",
    color: "#10b981",
    modulos: [
      { titulo: "Generar ideas", lecciones: [
        { titulo: "Técnicas de lluvia de ideas", archivo: "L001.html" },
        { titulo: "Identificar problemas cotidianos", archivo: "L002.html" },
        { titulo: "Combinar habilidades y mercado", archivo: "L003.html" },
        { titulo: "Tendencias y oportunidades", archivo: "L004.html" },
        { titulo: "Filtrar las mejores ideas", archivo: "L005.html" }
      ]},
      { titulo: "Evaluar ideas", lecciones: [
        { titulo: "Criterios de evaluación de ideas", archivo: "L006.html" },
        { titulo: "Tamaño del mercado potencial", archivo: "L007.html" },
        { titulo: "Viabilidad técnica y operativa", archivo: "L008.html" },
        { titulo: "Rentabilidad esperada", archivo: "L009.html" },
        { titulo: "Seleccionar la idea para desarrollar", archivo: "L010.html" }
      ]},
      { titulo: "Validar la demanda", lecciones: [
        { titulo: "Entrevistas con clientes potenciales", archivo: "L011.html" },
        { titulo: "Encuestas y sondeos", archivo: "L012.html" },
        { titulo: "Página de aterrizaje para validar", archivo: "L013.html" },
        { titulo: "Primeros clientes pagos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-003: Validación de Mercado (L1-L2)
  // ------------------------------------------------------------
  {
    id: "emp-003",
    cursoId: "EMP-003",
    titulo: "Validación de Mercado",
    descripcion: "Cómo validar que existe demanda real para tu producto o servicio, estudiar a la competencia, definir tu mercado objetivo y reducir el riesgo de fracaso. Nivel L1-L2.",
    facultad: "EMP",
    nivel: "L1-L2",
    color: "#10b981",
    modulos: [
      { titulo: "Investigación de mercado", lecciones: [
        { titulo: "Qué es validación de mercado", archivo: "L001.html" },
        { titulo: "Investigación primaria y secundaria", archivo: "L002.html" },
        { titulo: "Definir tu mercado objetivo", archivo: "L003.html" },
        { titulo: "Tamaño del mercado (TAM, SAM, SOM)", archivo: "L004.html" },
        { titulo: "Tendencias del sector", archivo: "L005.html" }
      ]},
      { titulo: "Análisis de competencia", lecciones: [
        { titulo: "Identificar a tus competidores", archivo: "L006.html" },
        { titulo: "Análisis FODA competitivo", archivo: "L007.html" },
        { titulo: "Diferenciación competitiva", archivo: "L008.html" },
        { titulo: "Aprender de los errores de otros", archivo: "L009.html" },
        { titulo: "Posicionarte frente a la competencia", archivo: "L010.html" }
      ]},
      { titulo: "Validar con clientes reales", lecciones: [
        { titulo: "Prueba de concepto (PoC)", archivo: "L011.html" },
        { titulo: "Venta anticipada o preventa", archivo: "L012.html" },
        { titulo: "Piloto con clientes beta", archivo: "L013.html" },
        { titulo: "Decidir si avanzar o pivotar", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-004: Modelo de Negocio (L2)
  // ------------------------------------------------------------
  {
    id: "emp-004",
    cursoId: "EMP-004",
    titulo: "Modelo de Negocio",
    descripcion: "Cómo diseñar un modelo de negocio sostenible usando el Business Model Canvas, definir fuentes de ingresos, estructura de costos y socios estratégicos. Nivel L2.",
    facultad: "EMP",
    nivel: "L2",
    color: "#10b981",
    modulos: [
      { titulo: "Business Model Canvas", lecciones: [
        { titulo: "Qué es el Business Model Canvas", archivo: "L001.html" },
        { titulo: "Segmentos de clientes", archivo: "L002.html" },
        { titulo: "Propuestas de valor", archivo: "L003.html" },
        { titulo: "Canales de distribución", archivo: "L004.html" },
        { titulo: "Relaciones con clientes", archivo: "L005.html" }
      ]},
      { titulo: "Ingresos y costos", lecciones: [
        { titulo: "Fuentes de ingresos", archivo: "L006.html" },
        { titulo: "Estrategias de precios", archivo: "L007.html" },
        { titulo: "Estructura de costos", archivo: "L008.html" },
        { titulo: "Recursos clave", archivo: "L009.html" },
        { titulo: "Actividades clave", archivo: "L010.html" }
      ]},
      { titulo: "Socios y validación", lecciones: [
        { titulo: "Socios clave", archivo: "L011.html" },
        { titulo: "Validar tu modelo de negocio", archivo: "L012.html" },
        { titulo: "Pivotar tu modelo cuando sea necesario", archivo: "L013.html" },
        { titulo: "Documentar tu modelo de negocio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-005: Plan de Negocio (L2)
  // ------------------------------------------------------------
  {
    id: "emp-005",
    cursoId: "EMP-005",
    titulo: "Plan de Negocio",
    descripcion: "Cómo elaborar un plan de negocio completo para presentar a inversionistas, solicitar financiamiento o guiar el crecimiento de tu empresa. Nivel L2.",
    facultad: "EMP",
    nivel: "L2",
    color: "#10b981",
    modulos: [
      { titulo: "Estructura del plan", lecciones: [
        { titulo: "Qué es un plan de negocio", archivo: "L001.html" },
        { titulo: "Resumen ejecutivo", archivo: "L002.html" },
        { titulo: "Descripción de la empresa", archivo: "L003.html" },
        { titulo: "Análisis de mercado del plan", archivo: "L004.html" },
        { titulo: "Plan de marketing y ventas", archivo: "L005.html" }
      ]},
      { titulo: "Operaciones y finanzas", lecciones: [
        { titulo: "Plan de operaciones", archivo: "L006.html" },
        { titulo: "Plan de recursos humanos", archivo: "L007.html" },
        { titulo: "Proyecciones financieras", archivo: "L008.html" },
        { titulo: "Estado de resultados proyectado", archivo: "L009.html" },
        { titulo: "Flujo de caja proyectado", archivo: "L010.html" }
      ]},
      { titulo: "Presentar tu plan", lecciones: [
        { titulo: "Cómo presentar a inversionistas", archivo: "L011.html" },
        { titulo: "Pitch deck vs plan de negocio", archivo: "L012.html" },
        { titulo: "Responder preguntas difíciles", archivo: "L013.html" },
        { titulo: "Usar tu plan como hoja de ruta", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-006: Financiamiento para Startups (L2-L3)
  // ------------------------------------------------------------
  {
    id: "emp-006",
    cursoId: "EMP-006",
    titulo: "Financiamiento para Startups",
    descripcion: "Fuentes de financiamiento para emprendimientos: bootstrap, amigos y familia, inversionistas ángeles, capital de riesgo, crowdfunding y fondos gubernamentales. Nivel L2-L3.",
    facultad: "EMP",
    nivel: "L2-L3",
    color: "#10b981",
    modulos: [
      { titulo: "Tipos de financiamiento", lecciones: [
        { titulo: "Bootstrap y autofinanciamiento", archivo: "L001.html" },
        { titulo: "Amigos, familiares y tontos (FFF)", archivo: "L002.html" },
        { titulo: "Inversionistas ángeles", archivo: "L003.html" },
        { titulo: "Capital de riesgo (VC)", archivo: "L004.html" },
        { titulo: "Crowdfunding y mecenas", archivo: "L005.html" }
      ]},
      { titulo: "Preparar la ronda", lecciones: [
        { titulo: "Cuándo buscar financiamiento externo", archivo: "L006.html" },
        { titulo: "Cuánto dinero necesitas realmente", archivo: "L007.html" },
        { titulo: "Valuación de tu startup", archivo: "L008.html" },
        { titulo: "Preparar tu material de inversión", archivo: "L009.html" },
        { titulo: "Buscar y contactar inversionistas", archivo: "L010.html" }
      ]},
      { titulo: "Términos y acuerdos", lecciones: [
        { titulo: "Term sheet y acuerdos de inversión", archivo: "L011.html" },
        { titulo: "Dilución y participación accionaria", archivo: "L012.html" },
        { titulo: "Cláusulas clave de inversión", archivo: "L013.html" },
        { titulo: "Gestionar la relación con inversionistas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-007: Lanzamiento de Producto (L3)
  // ------------------------------------------------------------
  {
    id: "emp-007",
    cursoId: "EMP-007",
    titulo: "Lanzamiento de Producto",
    descripcion: "Cómo lanzar un producto al mercado: estrategia de go-to-market, precios de lanzamiento, canales de adquisición y medir los primeros resultados. Nivel L3.",
    facultad: "EMP",
    nivel: "L3",
    color: "#10b981",
    modulos: [
      { titulo: "Estrategia de lanzamiento", lecciones: [
        { titulo: "Qué es un go-to-market strategy", archivo: "L001.html" },
        { titulo: "Definir tu segmento inicial", archivo: "L002.html" },
        { titulo: "Posicionamiento de lanzamiento", archivo: "L003.html" },
        { titulo: "Precios de lanzamiento", archivo: "L004.html" },
        { titulo: "Canales de adquisición de usuarios", archivo: "L005.html" }
      ]},
      { titulo: "Ejecutar el lanzamiento", lecciones: [
        { titulo: "Beta pública vs lanzamiento suave", archivo: "L006.html" },
        { titulo: "Lanzamiento en Product Hunt y comunidades", archivo: "L007.html" },
        { titulo: "Relaciones de prensa para startups", archivo: "L008.html" },
        { titulo: "Marketing de lanzamiento", archivo: "L009.html" },
        { titulo: "Primeros 100 clientes", archivo: "L010.html" }
      ]},
      { titulo: "Medir resultados", lecciones: [
        { titulo: "Métricas de lanzamiento (activación, retención)", archivo: "L011.html" },
        { titulo: "Iterar basado en datos reales", archivo: "L012.html" },
        { titulo: "Corregir lo que no funciona", archivo: "L013.html" },
        { titulo: "Planificar el siguiente hito", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-008: Crecimiento y Escalamiento (L3)
  // ------------------------------------------------------------
  {
    id: "emp-008",
    cursoId: "EMP-008",
    titulo: "Crecimiento y Escalamiento",
    descripcion: "Estrategias para hacer crecer tu negocio: adquisición de clientes, retención, expansión a nuevos mercados, automatización y crecimiento sostenible. Nivel L3.",
    facultad: "EMP",
    nivel: "L3",
    color: "#10b981",
    modulos: [
      { titulo: "Crecimiento orgánico", lecciones: [
        { titulo: "Qué es el crecimiento sostenible", archivo: "L001.html" },
        { titulo: "Adquisición de clientes (CAC)", archivo: "L002.html" },
        { titulo: "Retención y lealtad del cliente", archivo: "L003.html" },
        { titulo: "Referidos y boca a boca", archivo: "L004.html" },
        { titulo: "Ciclo de crecimiento (growth loop)", archivo: "L005.html" }
      ]},
      { titulo: "Escalar el negocio", lecciones: [
        { titulo: "Cuándo escalar tu empresa", archivo: "L006.html" },
        { titulo: "Automatizar procesos clave", archivo: "L007.html" },
        { titulo: "Contratar tu primer equipo", archivo: "L008.html" },
        { titulo: "Expandir a nuevos mercados", archivo: "L009.html" },
        { titulo: "Lanzar nuevos productos o servicios", archivo: "L010.html" }
      ]},
      { titulo: "Gestionar el crecimiento", lecciones: [
        { titulo: "Métricas de crecimiento (north star metric)", archivo: "L011.html" },
        { titulo: "Controlar el flujo de caja al crecer", archivo: "L012.html" },
        { titulo: "Mantener la cultura al crecer", archivo: "L013.html" },
        { titulo: "Evitar errores comunes de escalamiento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-009: Cultura Emprendedora (L3-L4)
  // ------------------------------------------------------------
  {
    id: "emp-009",
    cursoId: "EMP-009",
    titulo: "Cultura Emprendedora",
    descripcion: "Desarrollar la mentalidad emprendedora, resiliencia, manejo del fracaso, liderazgo personal y hábitos de emprendedores exitosos. Nivel L3-L4.",
    facultad: "EMP",
    nivel: "L3-L4",
    color: "#10b981",
    modulos: [
      { titulo: "Mentalidad emprendedora", lecciones: [
        { titulo: "Qué significa tener mentalidad emprendedora", archivo: "L001.html" },
        { titulo: "Tolerancia al riesgo y la incertidumbre", archivo: "L002.html" },
        { titulo: "Resiliencia ante el fracaso", archivo: "L003.html" },
        { titulo: "Aprendizaje continuo", archivo: "L004.html" },
        { titulo: "Hábitos de emprendedores exitosos", archivo: "L005.html" }
      ]},
      { titulo: "Liderazgo personal", lecciones: [
        { titulo: "Autoconocimiento del emprendedor", archivo: "L006.html" },
        { titulo: "Gestión del tiempo y energía", archivo: "L007.html" },
        { titulo: "Toma de decisiones bajo presión", archivo: "L008.html" },
        { titulo: "Comunicar tu visión", archivo: "L009.html" },
        { titulo: "Construir tu red de apoyo", archivo: "L010.html" }
      ]},
      { titulo: "Sostenibilidad emprendedora", lecciones: [
        { titulo: "Evitar el agotamiento del fundador", archivo: "L011.html" },
        { titulo: "Equilibrio vida-trabajo del emprendedor", archivo: "L012.html" },
        { titulo: "Aprender de emprendedores referentes", archivo: "L013.html" },
        { titulo: "Tu legado como emprendedor", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // EMP-010: Salida y Evolución Emprendedora (L4)
  // ------------------------------------------------------------
  {
    id: "emp-010",
    cursoId: "EMP-010",
    titulo: "Salida y Evolución Emprendedora",
    descripcion: "Opciones de salida para emprendedores: venta de la empresa, fusión, sucesión familiar, cierre ordenado y evolucionar hacia nuevos proyectos. Nivel L4.",
    facultad: "EMP",
    nivel: "L4",
    color: "#10b981",
    modulos: [
      { titulo: "Opciones de salida", lecciones: [
        { titulo: "Qué es una salida (exit) para emprendedores", archivo: "L001.html" },
        { titulo: "Venta de la empresa (M&A)", archivo: "L002.html" },
        { titulo: "Fusiones y adquisiciones", archivo: "L003.html" },
        { titulo: "Oferta pública (IPO) para startups", archivo: "L004.html" },
        { titulo: "Compra de tu participación por socios", archivo: "L005.html" }
      ]},
      { titulo: "Preparar la salida", lecciones: [
        { titulo: "Valuación para venta de empresa", archivo: "L006.html" },
        { titulo: "Documentación y auditoría previa", archivo: "L007.html" },
        { titulo: "Negociar términos de salida", archivo: "L008.html" },
        { titulo: "Transición ordenada al comprador", archivo: "L009.html" },
        { titulo: "Aspectos fiscales de la salida", archivo: "L010.html" }
      ]},
      { titulo: "Después de la salida", lecciones: [
        { titulo: "Vida después de vender tu empresa", archivo: "L011.html" },
        { titulo: "Invertir las ganancias de la salida", archivo: "L012.html" },
        { titulo: "Emprender de nuevo (serial founder)", archivo: "L013.html" },
        { titulo: "Mentorizar a nuevos emprendedores", archivo: "L014.html" }
      ]}
    ]
  }
];