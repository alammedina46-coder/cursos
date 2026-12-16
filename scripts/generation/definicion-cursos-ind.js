// ============================================================================
// Open Knowledge - Definición de cursos IND (Ingeniería Industrial)
// Facultad: IND - Color: #a16207
// 10 cursos: ind-001 (L0-L1 → cursos-l0), ind-002 a ind-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // IND-001: Introducción a la Ingeniería Industrial (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "ind-001",
    cursoId: "IND-001",
    titulo: "Introducción a la Ingeniería Industrial",
    descripcion: "Fundamentos de ingeniería industrial: optimización de procesos, calidad, productividad, ergonomía, seguridad industrial y gestión de operaciones. Curso de nivel L0 para personas sin conocimientos previos de ingeniería industrial.",
    facultad: "IND",
    nivel: "L0-L1",
    color: "#a16207",
    modulos: [
      { titulo: "Fundamentos de ingeniería industrial", lecciones: [
        { titulo: "¿Qué es la ingeniería industrial?", archivo: "L001.html" },
        { titulo: "Historia de la ingeniería industrial", archivo: "L002.html" },
        { titulo: "Áreas de la ingeniería industrial", archivo: "L003.html" },
        { titulo: "Productividad y eficiencia", archivo: "L004.html" },
        { titulo: "Impacto de la ingeniería industrial", archivo: "L005.html" }
      ]},
      { titulo: "Optimización de procesos", lecciones: [
        { titulo: "Análisis de procesos", archivo: "L006.html" },
        { titulo: "Diagramas de flujo", archivo: "L007.html" },
        { titulo: "Estudio de tiempos y movimientos", archivo: "L008.html" },
        { titulo: "Métodos de trabajo", archivo: "L009.html" },
        { titulo: "Estandarización de procesos", archivo: "L010.html" }
      ]},
      { titulo: "Calidad y seguridad", lecciones: [
        { titulo: "Gestión de la calidad", archivo: "L011.html" },
        { titulo: "Seguridad industrial", archivo: "L012.html" },
        { titulo: "Ergonomía", archivo: "L013.html" },
        { titulo: "Gestión de operaciones", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-002: Gestión de la Calidad (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ind-002",
    cursoId: "IND-002",
    titulo: "Gestión de la Calidad",
    descripcion: "Sistemas de gestión de calidad, ISO 9001, control estadístico de procesos, seis sigma, herramientas de calidad, auditorías y mejora continua. Nivel L1-L2.",
    facultad: "IND",
    nivel: "L1-L2",
    color: "#a16207",
    modulos: [
      { titulo: "Sistemas de gestión de calidad", lecciones: [
        { titulo: "Historia de la gestión de calidad", archivo: "L001.html" },
        { titulo: "ISO 9001", archivo: "L002.html" },
        { titulo: "Ciclo PDCA", archivo: "L003.html" },
        { titulo: "Documentación del SGI", archivo: "L004.html" },
        { titulo: "Certificación de calidad", archivo: "L005.html" }
      ]},
      { titulo: "Control estadístico de procesos", lecciones: [
        { titulo: "Gráficos de control", archivo: "L006.html" },
        { titulo: "Capacidad de proceso (Cp, Cpk)", archivo: "L007.html" },
        { titulo: "Muestreo de aceptación", archivo: "L008.html" },
        { titulo: "Análisis de variabilidad", archivo: "L009.html" },
        { titulo: "Control de calidad en servicios", archivo: "L010.html" }
      ]},
      { titulo: "Seis sigma y herramientas", lecciones: [
        { titulo: "Metodología DMAIC", archivo: "L011.html" },
        { titulo: "Herramientas de la calidad (7 herramientas)", archivo: "L012.html" },
        { titulo: "Auditorías de calidad", archivo: "L013.html" },
        { titulo: "Mejora continua", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-003: Investigación de Operaciones (L2)
  // ------------------------------------------------------------
  {
    id: "ind-003",
    cursoId: "IND-003",
    titulo: "Investigación de Operaciones",
    descripcion: "Modelado matemático, programación lineal, optimización, redes, simulacion, teoría de colas y toma de decisiones bajo incertidumbre. Nivel L2.",
    facultad: "IND",
    nivel: "L2",
    color: "#a16207",
    modulos: [
      { titulo: "Modelado matemático", lecciones: [
        { titulo: "Formulación de modelos", archivo: "L001.html" },
        { titulo: "Variables de decisión y restricciones", archivo: "L002.html" },
        { titulo: "Función objetivo", archivo: "L003.html" },
        { titulo: "Programación lineal", archivo: "L004.html" },
        { titulo: "Método simplex", archivo: "L005.html" }
      ]},
      { titulo: "Optimización y redes", lecciones: [
        { titulo: "Problema de transporte", archivo: "L006.html" },
        { titulo: "Problema de asignación", archivo: "L007.html" },
        { titulo: "Ruta más corta", archivo: "L008.html" },
        { titulo: "Árbol de expansión mínima", archivo: "L009.html" },
        { titulo: "Flujo máximo", archivo: "L010.html" }
      ]},
      { titulo: "Simulación y colas", lecciones: [
        { titulo: "Teoría de colas", archivo: "L011.html" },
        { titulo: "Simulación de sistemas", archivo: "L012.html" },
        { titulo: "Toma de decisiones bajo incertidumbre", archivo: "L013.html" },
        { titulo: "Aplicaciones industriales", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-004: Ergonomía y Seguridad Industrial (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ind-004",
    cursoId: "IND-004",
    titulo: "Ergonomía y Seguridad Industrial",
    descripcion: "Ergonomía física y cognitiva, diseño de puestos de trabajo, prevención de riesgos, equipos de protección, normativa de seguridad y gestión de emergencias. Nivel L1-L2.",
    facultad: "IND",
    nivel: "L1-L2",
    color: "#a16207",
    modulos: [
      { titulo: "Ergonomía", lecciones: [
        { titulo: "Ergonomía física", archivo: "L001.html" },
        { titulo: "Ergonomía cognitiva", archivo: "L002.html" },
        { titulo: "Diseño de puestos de trabajo", archivo: "L003.html" },
        { titulo: "Antropometría", archivo: "L004.html" },
        { titulo: "Riesgos ergonómicos", archivo: "L005.html" }
      ]},
      { titulo: "Seguridad industrial", lecciones: [
        { titulo: "Prevención de riesgos laborales", archivo: "L006.html" },
        { titulo: "Equipos de protección personal (EPP)", archivo: "L007.html" },
        { titulo: "Identificación de peligros", archivo: "L008.html" },
        { titulo: "Evaluación de riesgos", archivo: "L009.html" },
        { titulo: "Medidas de control", archivo: "L010.html" }
      ]},
      { titulo: "Normativa y emergencias", lecciones: [
        { titulo: "Normativa de seguridad industrial", archivo: "L011.html" },
        { titulo: "Planes de emergencia", archivo: "L012.html" },
        { titulo: "Investigación de accidentes", archivo: "L013.html" },
        { titulo: "Cultura de seguridad", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-005: Planeamiento y Control de la Producción (L2)
  // ------------------------------------------------------------
  {
    id: "ind-005",
    cursoId: "IND-005",
    titulo: "Planeamiento y Control de la Producción",
    descripcion: "Planificación de la producción, programación, control de inventarios en producción, MRP, Lean manufacturing, teoría de restricciones y gestión de operaciones. Nivel L2.",
    facultad: "IND",
    nivel: "L2",
    color: "#a16207",
    modulos: [
      { titulo: "Planificación de producción", lecciones: [
        { titulo: "Planificación agregada", archivo: "L001.html" },
        { titulo: "Planificación maestra de producción (MPS)", archivo: "L002.html" },
        { titulo: "Programación de producción", archivo: "L003.html" },
        { titulo: "Secuenciación de trabajos", archivo: "L004.html" },
        { titulo: "Control de la producción", archivo: "L005.html" }
      ]},
      { titulo: "MRP y Lean", lecciones: [
        { titulo: "Planeación de requerimientos de materiales (MRP)", archivo: "L006.html" },
        { titulo: "MRP II y ERP", archivo: "L007.html" },
        { titulo: "Lean manufacturing", archivo: "L008.html" },
        { titulo: "Sistema Toyota de producción", archivo: "L009.html" },
        { titulo: "Desperdicios (Muda)", archivo: "L010.html" }
      ]},
      { titulo: "Teoría de restricciones", lecciones: [
        { titulo: "Teoría de restricciones (TOC)", archivo: "L011.html" },
        { titulo: "Identificación del cuello de botella", archivo: "L012.html" },
        { titulo: "Drum-Buffer-Rope", archivo: "L013.html" },
        { titulo: "Gestión de operaciones", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-006: Mantenimiento Industrial (L1-L2)
  // ------------------------------------------------------------
  {
    id: "ind-006",
    cursoId: "IND-006",
    titulo: "Mantenimiento Industrial",
    descripcion: "Tipos de mantenimiento, mantenimiento preventivo, predictivo, correctivo, gestión de activos, confiabilidad, mantenibilidad y planificación de paradas. Nivel L1-L2.",
    facultad: "IND",
    nivel: "L1-L2",
    color: "#a16207",
    modulos: [
      { titulo: "Tipos de mantenimiento", lecciones: [
        { titulo: "Mantenimiento correctivo", archivo: "L001.html" },
        { titulo: "Mantenimiento preventivo", archivo: "L002.html" },
        { titulo: "Mantenimiento predictivo", archivo: "L003.html" },
        { titulo: "Mantenimiento centrado en la confiabilidad (RCM)", archivo: "L004.html" },
        { titulo: "Mantenimiento total productivo (TPM)", archivo: "L005.html" }
      ]},
      { titulo: "Gestión de activos", lecciones: [
        { titulo: "Gestión de activos físicos", archivo: "L006.html" },
        { titulo: "Confiabilidad y mantenibilidad", archivo: "L007.html" },
        { titulo: "MTBF y MTTR", archivo: "L008.html" },
        { titulo: "Vida útil de activos", archivo: "L009.html" },
        { titulo: "Reemplazo de activos", archivo: "L010.html" }
      ]},
      { titulo: "Planificación de paradas", lecciones: [
        { titulo: "Planificación de paradas de planta", archivo: "L011.html" },
        { titulo: "Gestión de repuestos", archivo: "L012.html" },
        { titulo: "Presupuesto de mantenimiento", archivo: "L013.html" },
        { titulo: "Indicadores de mantenimiento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-007: Logística de Producción y Supply Chain (L2-L3)
  // ------------------------------------------------------------
  {
    id: "ind-007",
    cursoId: "IND-007",
    titulo: "Logística de Producción y Supply Chain",
    descripcion: "Logística interna de planta, manejo de materiales, almacenes de producción, kanban, logística de abastecimiento, integración con supply chain y distribución. Nivel L2-L3.",
    facultad: "IND",
    nivel: "L2-L3",
    color: "#a16207",
    modulos: [
      { titulo: "Logística interna", lecciones: [
        { titulo: "Manejo de materiales", archivo: "L001.html" },
        { titulo: "Almacenes de producción", archivo: "L002.html" },
        { titulo: "Logística de línea de ensamblaje", archivo: "L003.html" },
        { titulo: "Suministro en línea (line feeding)", archivo: "L004.html" },
        { titulo: "Kanban en producción", archivo: "L005.html" }
      ]},
      { titulo: "Abastecimiento y distribución", lecciones: [
        { titulo: "Logística de abastecimiento", archivo: "L006.html" },
        { titulo: "Gestión de proveedores", archivo: "L007.html" },
        { titulo: "Logística de distribución", archivo: "L008.html" },
        { titulo: "Transporte interno y externo", archivo: "L009.html" },
        { titulo: "Integración con supply chain", archivo: "L010.html" }
      ]},
      { titulo: "Optimización logística", lecciones: [
        { titulo: "Ubicación de instalaciones", archivo: "L011.html" },
        { titulo: "Diseño de redes logísticas", archivo: "L012.html" },
        { titulo: "Indicadores logísticos de producción", archivo: "L013.html" },
        { titulo: "Mejora continua logística", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-008: Gestión de Proyectos Industriales (L3)
  // ------------------------------------------------------------
  {
    id: "ind-008",
    cursoId: "IND-008",
    titulo: "Gestión de Proyectos Industriales",
    descripcion: "Metodologías de gestión de proyectos, PMI/PMBOK, alcance, tiempos, costos, calidad, riesgos, adquisiciones y cierre de proyectos industriales. Nivel L3.",
    facultad: "IND",
    nivel: "L3",
    color: "#a16207",
    modulos: [
      { titulo: "Fundamentos de gestión de proyectos", lecciones: [
        { titulo: "Ciclo de vida del proyecto", archivo: "L001.html" },
        { titulo: "Áreas de conocimiento del PMBOK", archivo: "L002.html" },
        { titulo: "Definición de alcance", archivo: "L003.html" },
        { titulo: "Estructura de desglose del trabajo (WBS)", archivo: "L004.html" },
        { titulo: "Partes interesadas", archivo: "L005.html" }
      ]},
      { titulo: "Tiempos, costos y calidad", lecciones: [
        { titulo: "Planeación de tiempos (CPM, PERT)", archivo: "L006.html" },
        { titulo: "Presupuesto y control de costos", archivo: "L007.html" },
        { titulo: "Gestión de la calidad en proyectos", archivo: "L008.html" },
        { titulo: "Gestión de riesgos", archivo: "L009.html" },
        { titulo: "Adquisiciones y contrataciones", archivo: "L010.html" }
      ]},
      { titulo: "Ejecución y cierre", lecciones: [
        { titulo: "Ejecución y monitoreo del proyecto", archivo: "L011.html" },
        { titulo: "Control de cambios", archivo: "L012.html" },
        { titulo: "Cierre del proyecto", archivo: "L013.html" },
        { titulo: "Lecciones aprendidas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-009: Ingeniería de Sistemas y Simulación (L3)
  // ------------------------------------------------------------
  {
    id: "ind-009",
    cursoId: "IND-009",
    titulo: "Ingeniería de Sistemas y Simulación",
    descripcion: "Pensamiento sistémico, modelado de sistemas, simulación de eventos discretos, software de simulación, validación de modelos y aplicación en manufactura y servicios. Nivel L3.",
    facultad: "IND",
    nivel: "L3",
    color: "#a16207",
    modulos: [
      { titulo: "Pensamiento sistémico", lecciones: [
        { titulo: "Introducción al pensamiento sistémico", archivo: "L001.html" },
        { titulo: "Componentes de un sistema", archivo: "L002.html" },
        { titulo: "Bucles de retroalimentación", archivo: "L003.html" },
        { titulo: "Arquetipos sistémicos", archivo: "L004.html" },
        { titulo: "Dinámica de sistemas", archivo: "L005.html" }
      ]},
      { titulo: "Simulación de eventos discretos", lecciones: [
        { titulo: "Modelado de sistemas discreto", archivo: "L006.html" },
        { titulo: "Generación de números aleatorios", archivo: "L007.html" },
        { titulo: "Distribuciones de probabilidad", archivo: "L008.html" },
        { titulo: "Software de simulación", archivo: "L009.html" },
        { titulo: "Ejecución de simulaciones", archivo: "L010.html" }
      ]},
      { titulo: "Validación y aplicación", lecciones: [
        { titulo: "Validación y verificación de modelos", archivo: "L011.html" },
        { titulo: "Análisis de resultados de simulación", archivo: "L012.html" },
        { titulo: "Aplicación en manufactura", archivo: "L013.html" },
        { titulo: "Aplicación en servicios", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // IND-010: Mejora Continua y Excelencia Operacional (L3-L4)
  // ------------------------------------------------------------
  {
    id: "ind-010",
    cursoId: "IND-010",
    titulo: "Mejora Continua y Excelencia Operacional",
    descripcion: "Lean Six Sigma, kaizen, 5S, valor añadido, mapeo de flujo de valor, excelencia operacional, liderazgo de mejora y transformación organizacional. Nivel L3-L4.",
    facultad: "IND",
    nivel: "L3-L4",
    color: "#a16207",
    modulos: [
      { titulo: "Lean y Six Sigma", lecciones: [
        { titulo: "Filosofía Lean", archivo: "L001.html" },
        { titulo: "Seis Sigma y DMAIC", archivo: "L002.html" },
        { titulo: "Desperdicios en procesos", archivo: "L003.html" },
        { titulo: "Valor añadido vs no valor añadido", archivo: "L004.html" },
        { titulo: "Flujo continuo", archivo: "L005.html" }
      ]},
      { titulo: "Herramientas de mejora", lecciones: [
        { titulo: "5S y organización del lugar de trabajo", archivo: "L006.html" },
        { titulo: "Mapeo de flujo de valor (VSM)", archivo: "L007.html" },
        { titulo: "Kaizen y eventos de mejora", archivo: "L008.html" },
        { titulo: "Poka-yoke (prevención de errores)", archivo: "L009.html" },
        { titulo: "SMED (cambio rápido de herramienta)", archivo: "L010.html" }
      ]},
      { titulo: "Excelencia operacional", lecciones: [
        { titulo: "Liderazgo de la mejora continua", archivo: "L011.html" },
        { titulo: "Cultura de excelencia operacional", archivo: "L012.html" },
        { título: "Transformación organizacional", archivo: "L013.html" },
        { titulo: "Futuro de la excelencia operacional", archivo: "L014.html" }
      ]}
    ]
  }
];