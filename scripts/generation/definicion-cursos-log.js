// ============================================================================
// Open Knowledge - Definición de cursos LOG (Logística y Supply Chain)
// Facultad: LOG - Color: #7c2d12
// 10 cursos: log-001 (L0-L1 → cursos-l0), log-002 a log-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // LOG-001: Introducción a la Logística (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "log-001",
    cursoId: "LOG-001",
    titulo: "Introducción a la Logística",
    descripcion: "Fundamentos de logística, cadena de suministro, almacenamiento, transporte, inventarios, distribución y gestión de la cadena de valor. Curso de nivel L0 para personas sin conocimientos previos de logística.",
    facultad: "LOG",
    nivel: "L0-L1",
    color: "#7c2d12",
    modulos: [
      { titulo: "Fundamentos de logística", lecciones: [
        { titulo: "¿Qué es la logística?", archivo: "L001.html" },
        { titulo: "Cadena de suministro (supply chain)", archivo: "L002.html" },
        { titulo: "Logística vs supply chain", archivo: "L003.html" },
        { titulo: "Objetivos de la logística", archivo: "L004.html" },
        { titulo: "Impacto de la logística en el negocio", archivo: "L005.html" }
      ]},
      { titulo: "Almacenamiento", lecciones: [
        { titulo: "Tipos de almacenes", archivo: "L006.html" },
        { titulo: "Diseño y distribución del almacén", archivo: "L007.html" },
        { titulo: "Equipos de manejo de materiales", archivo: "L008.html" },
        { titulo: "Recepción y almacenaje", archivo: "L009.html" },
        { titulo: "Preparación de pedidos (picking)", archivo: "L010.html" }
      ]},
      { titulo: "Transporte y distribución", lecciones: [
        { titulo: "Modos de transporte", archivo: "L011.html" },
        { titulo: "Transporte por carretera", archivo: "L012.html" },
        { titulo: "Distribución urbana (última milla)", archivo: "L013.html" },
        { titulo: "Gestión de flotas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-002: Gestión de Inventarios (L1-L2)
  // ------------------------------------------------------------
  {
    id: "log-002",
    cursoId: "LOG-002",
    titulo: "Gestión de Inventarios",
    descripcion: "Modelos de inventario, lote económico, punto de reorden, inventario justo a tiempo (JIT), ABC analysis, control de existencias y optimización de stock. Nivel L1-L2.",
    facultad: "LOG",
    nivel: "L1-L2",
    color: "#7c2d12",
    modulos: [
      { titulo: "Modelos de inventario", lecciones: [
        { titulo: "Tipos de inventario", archivo: "L001.html" },
        { titulo: "Costo de mantener inventario", archivo: "L002.html" },
        { titulo: "Costo de falta de existencias", archivo: "L003.html" },
        { titulo: "Nivel de servicio", archivo: "L004.html" },
        { titulo: "Demanda y pronóstico", archivo: "L005.html" }
      ]},
      { titulo: "Modelos de control", lecciones: [
        { titulo: "Lote económico de pedido (EOQ)", archivo: "L006.html" },
        { titulo: "Punto de reorden", archivo: "L007.html" },
        { titulo: "Sistema de revisión periódica", archivo: "L008.html" },
        { titulo: "Inventario justo a tiempo (JIT)", archivo: "L009.html" },
        { titulo: "Kanban y pull system", archivo: "L010.html" }
      ]},
      { titulo: "Clasificación y optimización", lecciones: [
        { titulo: "Análisis ABC", archivo: "L011.html" },
        { titulo: "Análisis XYZ", archivo: "L012.html" },
        { titulo: "Optimización de stock de seguridad", archivo: "L013.html" },
        { titulo: "Indicadores de desempeño de inventario", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-003: Transporte y Distribución (L1-L2)
  // ------------------------------------------------------------
  {
    id: "log-003",
    cursoId: "LOG-003",
    titulo: "Transporte y Distribución",
    descripcion: "Modos de transporte, planificación de rutas, gestión de flotas, carga y descarga, normativa de transporte, documentación y logística de distribución. Nivel L1-L2.",
    facultad: "LOG",
    nivel: "L1-L2",
    color: "#7c2d12",
    modulos: [
      { titulo: "Modos de transporte", lecciones: [
        { titulo: "Transporte por carretera", archivo: "L001.html" },
        { titulo: "Transporte ferroviario", archivo: "L002.html" },
        { titulo: "Transporte marítimo", archivo: "L003.html" },
        { titulo: "Transporte aéreo", archivo: "L004.html" },
        { titulo: "Transporte intermodal", archivo: "L005.html" }
      ]},
      { titulo: "Planificación y rutas", lecciones: [
        { titulo: "Planificación de rutas", archivo: "L006.html" },
        { titulo: "Optimización de rutas (VRP)", archivo: "L007.html" },
        { titulo: "Carga y consolidación", archivo: "L008.html" },
        { titulo: "Rutas de distribución urbana", archivo: "L009.html" },
        { titulo: "Logística reversa", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de flotas y normativa", lecciones: [
        { titulo: "Gestión de flotas", archivo: "L011.html" },
        { titulo: "Mantenimiento de vehículos", archivo: "L012.html" },
        { titulo: "Normativa de transporte", archivo: "L013.html" },
        { titulo: "Documentación de transporte", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-004: Almacenamiento y Centros de Distribución (L2)
  // ------------------------------------------------------------
  {
    id: "log-004",
    cursoId: "LOG-004",
    titulo: "Almacenamiento y Centros de Distribución",
    descripcion: "Diseño de almacenes, sistemas de almacenamiento, automatización de almacenes, WMS, picking, packing, expedición y centros de distribución. Nivel L2.",
    facultad: "LOG",
    nivel: "L2",
    color: "#7c2d12",
    modulos: [
      { titulo: "Diseño de almacenes", lecciones: [
        { titulo: "Layout y distribución", archivo: "L001.html" },
        { titulo: "Zonificación del almacén", archivo: "L002.html" },
        { titulo: "Sistemas de estantería", archivo: "L003.html" },
        { titulo: "Flujos de materiales", archivo: "L004.html" },
        { titulo: "Seguridad en el almacén", archivo: "L005.html" }
      ]},
      { titulo: "Automatización y WMS", lecciones: [
        { titulo: "Sistemas de gestión de almacenes (WMS)", archivo: "L006.html" },
        { titulo: "Almacenamiento automatizado (AS/RS)", archivo: "L007.html" },
        { titulo: "Transporte interno automatizado", archivo: "L008.html" },
        { "titulo": "Picking y packing automatizados", archivo: "L009.html" },
        { titulo: "Expedición y carga", archivo: "L010.html" }
      ]},
      { titulo: "Centros de distribución", lecciones: [
        { titulo: "Tipos de centros de distribución", archivo: "L011.html" },
        { titulo: "Cross-docking", archivo: "L012.html" },
        { titulo: "Logística urbana y micro-fulfillment", archivo: "L013.html" },
        { titulo: "Indicadores de desempeño de almacén", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-005: Logística Internacional (L2-L3)
  // ------------------------------------------------------------
  {
    id: "log-005",
    cursoId: "LOG-005",
    titulo: "Logística Internacional",
    descripcion: "Transporte internacional, incoterms, aduanas, documentación de exportación/importación, fletes, seguros de carga y logística global. Nivel L2-L3.",
    facultad: "LOG",
    nivel: "L2-L3",
    color: "#7c2d12",
    modulos: [
      { titulo: "Transporte internacional", lecciones: [
        { titulo: "Transporte marítimo internacional", archivo: "L001.html" },
        { titulo: "Transporte aéreo internacional", archivo: "L002.html" },
        { titulo: "Contenedores y unidad de carga", archivo: "L003.html" },
        { titulo: "Multimodalismo internacional", archivo: "L004.html" },
        { titulo: "Puertos y terminales", archivo: "L005.html" }
      ]},
      { titulo: "Incoterms y aduanas", lecciones: [
        { titulo: "Incoterms 2020", archivo: "L006.html" },
        { titulo: "Clasificación arancelaria", archivo: "L007.html" },
        { titulo: "Procedimientos aduaneros", archivo: "L008.html" },
        { titulo: "Documentación de exportación", archivo: "L009.html" },
        { titulo: "Documentación de importación", archivo: "L010.html" }
      ]},
      { titulo: "Fletes y seguros", lecciones: [
        { titulo: "Agentes de carga y transitarios", archivo: "L011.html" },
        { titulo: "Contratos de flete", archivo: "L012.html" },
        { titulo: "Seguros de carga internacional", archivo: "L013.html" },
        { titulo: "Logística global y supply chain internacional", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-006: Logística Inversa y Sostenibilidad (L2)
  // ------------------------------------------------------------
  {
    id: "log-006",
    cursoId: "LOG-006",
    titulo: "Logística Inversa y Sostenibilidad",
    descripcion: "Retornos de productos, reciclaje, economía circular, embalajes sostenibles, logística verde, gestión de residuos y sostenibilidad en la cadena de suministro. Nivel L2.",
    facultad: "LOG",
    nivel: "L2",
    color: "#7c2d12",
    modulos: [
      { titulo: "Logística inversa", lecciones: [
        { titulo: "¿Qué es la logística inversa?", archivo: "L001.html" },
        { titulo: "Gestión de retornos", archivo: "L002.html" },
        { titulo: "Reacondicionamiento y remanufactura", archivo: "L003.html" },
        { titulo: "Reciclaje de productos", archivo: "L004.html" },
        { titulo: "Gestión de residuos", archivo: "L005.html" }
      ]},
      { titulo: "Economía circular y embalajes", lecciones: [
        { titulo: "Economía circular en logística", archivo: "L006.html" },
        { titulo: "Embalajes sostenibles", archivo: "L007.html" },
        { titulo: "Reducción de residuos de embalaje", archivo: "L008.html" },
        { titulo: "Logística verde", archivo: "L009.html" },
        { titulo: "Huella de carbono en logística", archivo: "L010.html" }
      ]},
      { titulo: "Sostenibilidad en supply chain", lecciones: [
        { titulo: "Cadena de suministro sostenible", archivo: "L011.html" },
        { titulo: "Compras sostenibles", archivo: "L012.html" },
        { titulo: "Certificaciones ambientales", archivo: "L013.html" },
        { titulo: "Reportes de sostenibilidad", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-007: Tecnología y Automatización en Logística (L2-L3)
  // ------------------------------------------------------------
  {
    id: "log-007",
    cursoId: "LOG-007",
    titulo: "Tecnología y Automatización en Logística",
    descripcion: "TMS, WMS, RFID, códigos de barras, robots de almacén, vehículos autónomos, IoT en logística, blockchain y transformación digital. Nivel L2-L3.",
    facultad: "LOG",
    nivel: "L2-L3",
    color: "#7c2d12",
    modulos: [
      { titulo: "Sistemas de gestión", lecciones: [
        { titulo: "Sistemas de gestión de transporte (TMS)", archivo: "L001.html" },
        { titulo: "Sistemas de gestión de almacenes (WMS)", archivo: "L002.html" },
        { titulo: "ERP y logística", archivo: "L003.html" },
        { titulo: "Integración de sistemas", archivo: "L004.html" },
        { titulo: "Análisis de datos logísticos", archivo: "L005.html" }
      ]},
      { titulo: "Automatización y robótica", lecciones: [
        { titulo: "RFID y códigos de barras", archivo: "L006.html" },
        { titulo: "Robots en almacenes", archivo: "L007.html" },
        { titulo: "Vehículos autónomos guiados (AGV)", archivo: "L008.html" },
        { titulo: "Drones en logística", archivo: "L009.html" },
        { titulo: "IoT en la cadena de suministro", archivo: "L010.html" }
      ]},
      { titulo: "Blockchain y transformación digital", lecciones: [
        { titulo: "Blockchain en logística", archivo: "L011.html" },
        { titulo: "Contratos inteligentes en supply chain", archivo: "L012.html" },
        { titulo: "Traceabilidad y rastreabilidad", archivo: "L013.html" },
        { titulo: "Transformación digital logística", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-008: Logística de Proyectos y Eventos (L3)
  // ------------------------------------------------------------
  {
    id: "log-008",
    cursoId: "LOG-008",
    titulo: "Logística de Proyectos y Eventos",
    descripcion: "Logística para proyectos grandes, eventos, montajes, equipos pesados, logística humanitaria, planificación de recursos y gestión de crisis. Nivel L3.",
    facultad: "LOG",
    nivel: "L3",
    color: "#7c2d12",
    modulos: [
      { titulo: "Logística de proyectos", lecciones: [
        { titulo: "Planificación logística de proyectos", archivo: "L001.html" },
        { titulo: "Logística de montajes y eventos", archivo: "L002.html" },
        { titulo: "Transporte de equipos pesados", archivo: "L003.html" },
        { titulo: "Logística de carga sobredimensionada", archivo: "L004.html" },
        { titulo: "Almacenamiento temporal de proyectos", archivo: "L005.html" }
      ]},
      { titulo: "Logística humanitaria y crisis", lecciones: [
        { titulo: "Logística humanitaria", archivo: "L006.html" },
        { titulo: "Logística de desastres y emergencias", archivo: "L007.html" },
        { titulo: "Cadena de frío humanitaria", archivo: "L008.html" },
        { titulo: "Coordinación con ONG y gobiernos", archivo: "L009.html" },
        { titulo: "Logística en zonas de conflicto", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de recursos y crisis", lecciones: [
        { titulo: "Planificación de recursos logísticos", archivo: "L011.html" },
        { titulo: "Gestión de crisis logísticas", archivo: "L012.html" },
        { titulo: "Continuidad del suministro", archivo: "L013.html" },
        { titulo: "Casos de éxito en logística de proyectos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-009: Logística de Alimentos y Farmacia (L3)
  // ------------------------------------------------------------
  {
    id: "log-009",
    cursoId: "LOG-009",
    titulo: "Logística de Alimentos y Farmacia",
    descripcion: "Cadena de frío, logística alimentaria, logística farmacéutica, normativa sanitaria, trazabilidad, almacenamiento controlado y distribución sensible. Nivel L3.",
    facultad: "LOG",
    nivel: "L3",
    color: "#7c2d12",
    modulos: [
      { titulo: "Cadena de frío", lecciones: [
        { titulo: "Fundamentos de cadena de frío", archivo: "L001.html" },
        { titulo: "Almacenamiento refrigerado y congelado", archivo: "L002.html" },
        { titulo: "Transporte refrigerado", archivo: "L003.html" },
        { titulo: "Monitoreo de temperatura", archivo: "L004.html" },
        { titulo: "Pérdidas en cadena de frío", archivo: "L005.html" }
      ]},
      { titulo: "Logística alimentaria", lecciones: [
        { titulo: "Logística de productos frescos", archivo: "L006.html" },
        { titulo: "Logística de productos congelados", archivo: "L007.html" },
        { titulo: "Seguridad alimentaria en logística", archivo: "L008.html" },
        { titulo: "Trazabilidad de alimentos", archivo: "L009.html" },
        { titulo: "Normativa sanitaria alimentaria", archivo: "L010.html" }
      ]},
      { titulo: "Logística farmacéutica", lecciones: [
        { titulo: "Logística de medicamentos", archivo: "L011.html" },
        { titulo: "Cadena de frío farmacéutica", archivo: "L012.html" },
        { titulo: "Normativa de buenas prácticas de distribución", archivo: "L013.html" },
        { titulo: "Logística clínica y de ensayos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // LOG-010: Optimización y Análisis de Supply Chain (L3-L4)
  // ------------------------------------------------------------
  {
    id: "log-010",
    cursoId: "LOG-010",
    titulo: "Optimización y Análisis de Supply Chain",
    descripcion: "Modelado de cadenas de suministro, simulación, optimización de redes, planificación de la demanda, S&OP, análisis de escenarios y mejora continua. Nivel L3-L4.",
    facultad: "LOG",
    nivel: "L3-L4",
    color: "#7c2d12",
    modulos: [
      { titulo: "Modelado y simulación", lecciones: [
        { titulo: "Modelado de cadenas de suministro", archivo: "L001.html" },
        { titulo: "Simulación de redes logísticas", archivo: "L002.html" },
        { titulo: "Análisis de cuellos de botella", archivo: "L003.html" },
        { titulo: "Optimización de ubicación de instalaciones", archivo: "L004.html" },
        { titulo: "Diseño de redes de distribución", archivo: "L005.html" }
      ]},
      { titulo: "Planificación y S&OP", lecciones: [
        { titulo: "Planificación de la demanda", archivo: "L006.html" },
        { titulo: "Planificación de ventas y operaciones (S&OP)", archivo: "L007.html" },
        { titulo: "Planificación integrada de negocio", archivo: "L008.html" },
        { titulo: "Planificación de la producción", archivo: "L009.html" },
        { titulo: "Planificación de abastecimiento", archivo: "L010.html" }
      ]},
      { titulo: "Análisis y mejora continua", lecciones: [
        { titulo: "Análisis de escenarios", archivo: "L011.html" },
        { titulo: "Indicadores clave de desempeño (KPI)", archivo: "L012.html" },
        { titulo: "Mejora continua (Lean, Six Sigma)", archivo: "L013.html" },
        { titulo: "Futuro de la optimización de supply chain", archivo: "L014.html" }
      ]}
    ]
  }
];