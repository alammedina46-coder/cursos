// ============================================================================
// Open Knowledge - Definición de cursos MEC (Mecánica Automotriz)
// Facultad: MEC - Color: #0984e3
// 10 cursos: mec-001 (L0-L1 → cursos-l0), mec-002 a mec-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "mec-001",
    cursoId: "MEC-001",
    titulo: "Fundamentos de Mecánica Automotriz",
    descripcion: "Introducción a la mecánica automotriz: componentes del motor, sistemas básicos del vehículo, herramientas de taller, mantenimiento preventivo y fundamentos de diagnóstico. Curso de nivel L0 para personas sin experiencia en mecánica.",
    facultad: "MEC",
    nivel: "L0-L1",
    color: "#0984e3",
    modulos: [
      { titulo: "Introducción al automóvil", lecciones: [
        { titulo: "Historia y evolución del automóvil", archivo: "L001.html" },
        { titulo: "Tipos de vehículos y clasificaciones", archivo: "L002.html" },
        { titulo: "Partes y componentes del vehículo", archivo: "L003.html" },
        { titulo: "Herramientas y equipamiento de taller", archivo: "L004.html" },
        { titulo: "Seguridad en el taller automotriz", archivo: "L005.html" }
      ]},
      { titulo: "Sistemas básicos del vehículo", lecciones: [
        { titulo: "Motor de combustión interna: partes y funcionamiento", archivo: "L006.html" },
        { titulo: "Sistema de lubricación", archivo: "L007.html" },
        { titulo: "Sistema de refrigeración", archivo: "L008.html" },
        { titulo: "Sistema de admisión y escape", archivo: "L009.html" },
        { titulo: "Sistema eléctrico básico (batería, alternador)", archivo: "L010.html" }
      ]},
      { titulo: "Mantenimiento preventivo", lecciones: [
        { titulo: "Cambio de aceite y filtros", archivo: "L011.html" },
        { titulo: "Revisión de niveles de fluidos", archivo: "L012.html" },
        { titulo: "Mantenimiento de neumáticos y frenos", archivo: "L013.html" },
        { titulo: "Plan de mantenimiento preventivo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-002",
    cursoId: "MEC-002",
    titulo: "Sistemas del Motor",
    descripcion: "Sistemas del motor: encendido, alimentación, distribución, válvulas, levas, árbol de cigüeñal, pistones y funcionamiento completo del motor de combustión interna. Nivel L1.",
    facultad: "MEC",
    nivel: "L1",
    color: "#0984e3",
    modulos: [
      { titulo: "Sistema de encendido", lecciones: [
        { titulo: "Principios del encendido", archivo: "L001.html" },
        { titulo: "Bujías y cables de encendido", archivo: "L002.html" },
        { titulo: "Bobinas y módulos de encendido", archivo: "L003.html" },
        { titulo: "Sincronización de encendido", archivo: "L004.html" },
        { titulo: "Diagnóstico de fallas de encendido", archivo: "L005.html" }
      ]},
      { titulo: "Sistema de alimentación", lecciones: [
        { titulo: "Bomba de combustible y filtros", archivo: "L006.html" },
        { titulo: "Inyectores y carburadores", archivo: "L007.html" },
        { titulo: "Sistema de inyección electrónica", archivo: "L008.html" },
        { titulo: "Filtros de aire y admisión", archivo: "L009.html" },
        { titulo: "Diagnóstico de problemas de alimentación", archivo: "L010.html" }
      ]},
      { titulo: "Distribución y componentes internos", lecciones: [
        { titulo: "Sistema de distribución (correa, cadena)", archivo: "L011.html" },
        { titulo: "Válvulas, levas y árbol de cigüeñal", archivo: "L012.html" },
        { titulo: "Pistones, bielas y segments", archivo: "L013.html" },
        { titulo: "Sincronización del motor", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-003",
    cursoId: "MEC-003",
    titulo: "Sistemas de Frenos y Suspensión",
    descripcion: "Sistemas de frenado: frenos de disco y tambor, ABS, componentes de suspensión, amortiguadores, dirección y alineación. Nivel L1-L2.",
    facultad: "MEC",
    nivel: "L1-L2",
    color: "#0984e3",
    modulos: [
      { titulo: "Sistema de frenos", lecciones: [
        { titulo: "Frenos de disco y tambor", archivo: "L001.html" },
        { titulo: "Pastillas, zapatas y discos de freno", archivo: "L002.html" },
        { titulo: "Líquido de frenos y purgado", archivo: "L003.html" },
        { titulo: "Sistema ABS y control de tracción", archivo: "L004.html" },
        { titulo: "Mantenimiento y reparación de frenos", archivo: "L005.html" }
      ]},
      { titulo: "Suspensión y dirección", lecciones: [
        { titulo: "Componentes de suspensión (amortiguadores, resortes)", archivo: "L006.html" },
        { titulo: "Dirección y cremallera", archivo: "L007.html" },
        { titulo: "Alineación y balanceo de ruedas", archivo: "L008.html" },
        { titulo: "Suspensión independiente y dependiente", archivo: "L009.html" },
        { titulo: "Diagnóstico de problemas de suspensión", archivo: "L010.html" }
      ]},
      { titulo: "Ruedas y neumáticos", lecciones: [
        { titulo: "Tipos de neumáticos y especificaciones", archivo: "L011.html" },
        { titulo: "Rotación y cambio de neumáticos", archivo: "L012.html" },
        { titulo: "Presión y desgaste de neumáticos", archivo: "L013.html" },
        { titulo: "Proyecto final: servicio completo de frenos y suspensión", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-004",
    cursoId: "MEC-004",
    titulo: "Transmisión y Tren de Potencia",
    descripcion: "Sistemas de transmisión: cajas manuales y automáticas, embrague, diferencial, ejes, cardán y transferencia de potencia del motor a las ruedas. Nivel L2.",
    facultad: "MEC",
    nivel: "L2",
    color: "#0984e3",
    modulos: [
      { titulo: "Cajas de transmisión", lecciones: [
        { titulo: "Transmisión manual: funcionamiento y componentes", archivo: "L001.html" },
        { titulo: "Transmisión automática: funcionamiento y componentes", archivo: "L002.html" },
        { titulo: "Embrague: tipos y funcionamiento", archivo: "L003.html" },
        { titulo: "Convertidor de par", archivo: "L004.html" },
        { titulo: "Caja de cambios: marchas y sincronización", archivo: "L005.html" }
      ]},
      { titulo: "Tren de potencia", lecciones: [
        { titulo: "Ejes de transmisión y cardán", archivo: "L006.html" },
        { titulo: "Diferencial: tipos y funcionamiento", archivo: "L007.html" },
        { titulo: "Tracción delantera, trasera y 4x4", archivo: "L008.html" },
        { titulo: "Sistemas de tracción integral", archivo: "L009.html" },
        { titulo: "Diagnóstico de problemas de transmisión", archivo: "L010.html" }
      ]},
      { titulo: "Mantenimiento de transmisión", lecciones: [
        { titulo: "Cambio de aceite de transmisión", archivo: "L011.html" },
        { titulo: "Reemplazo de embrague", archivo: "L012.html" },
        { titulo: "Reparación de diferencial", archivo: "L013.html" },
        { titulo: "Proyecto final: servicio completo de transmisión", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-005",
    cursoId: "MEC-005",
    titulo: "Sistemas Eléctricos y Electrónicos del Vehículo",
    descripcion: "Sistemas eléctricos: batería, alternador, motor de arranque, iluminación, sensores, módulos de control, diagnóstico con escáner y electrónica automotriz. Nivel L2-L3.",
    facultad: "MEC",
    nivel: "L2-L3",
    color: "#0984e3",
    modulos: [
      { titulo: "Sistema eléctrico básico", lecciones: [
        { titulo: "Batería: tipos, carga y mantenimiento", archivo: "L001.html" },
        { titulo: "Alternador y regulador de voltaje", archivo: "L002.html" },
        { titulo: "Motor de arranque", archivo: "L003.html" },
        { titulo: "Sistema de iluminación (faros, intermitentes)", archivo: "L004.html" },
        { titulo: "Circuitos eléctricos y fusibles", archivo: "L005.html" }
      ]},
      { titulo: "Electrónica automotriz", lecciones: [
        { titulo: "Sensores y actuadores", archivo: "L006.html" },
        { titulo: "Módulos de control (ECU, BCM)", archivo: "L007.html" },
        { titulo: "Red CAN y comunicaciones del vehículo", archivo: "L008.html" },
        { titulo: "Sistemas de asistencia al conductor (ADAS)", archivo: "L009.html" },
        { titulo: "Diagnóstico con escáner OBD-II", archivo: "L010.html" }
      ]},
      { titulo: "Diagnóstico y reparación eléctrica", lecciones: [
        { titulo: "Uso de multímetro y osciloscopio", archivo: "L011.html" },
        { titulo: "Lectura de códigos de error (DTC)", archivo: "L012.html" },
        { titulo: "Reparación de cableado y conectores", archivo: "L013.html" },
        { titulo: "Proyecto final: diagnóstico eléctrico completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-006",
    cursoId: "MEC-006",
    titulo: "Diagnóstico Automotriz Avanzado",
    descripcion: "Diagnóstico avanzado: uso de escáneres profesionales, análisis de señales, pruebas de sistemas, diagnóstico de fallas intermitentes y resolución de problemas complejos. Nivel L3.",
    facultad: "MEC",
    nivel: "L3",
    color: "#0984e3",
    modulos: [
      { titulo: "Herramientas de diagnóstico", lecciones: [
        { titulo: "Escáneres profesionales y sus funciones", archivo: "L001.html" },
        { titulo: "Multímetro y osciloscopio automotriz", archivo: "L002.html" },
        { titulo: "Pruebas de presión y vacío", archivo: "L003.html" },
        { titulo: "Pruebas de compresión y vacío del motor", archivo: "L004.html" },
        { titulo: "Análisis de señales eléctricas", archivo: "L005.html" }
      ]},
      { titulo: "Diagnóstico de sistemas", lecciones: [
        { titulo: "Diagnóstico de motor y encendido", archivo: "L006.html" },
        { titulo: "Diagnóstico de combustible y emisiones", archivo: "L007.html" },
        { titulo: "Diagnóstico de transmisión", archivo: "L008.html" },
        { titulo: "Diagnóstico de frenos y ABS", archivo: "L009.html" },
        { titulo: "Diagnóstico de aire acondicionado", archivo: "L010.html" }
      ]},
      { titulo: "Fallas complejas y solución", lecciones: [
        { titulo: "Fallas intermitentes y difíciles de diagnosticar", archivo: "L011.html" },
        { titulo: "Análisis de datos en tiempo real", archivo: "L012.html" },
        { titulo: "Técnicas de solución de problemas", archivo: "L013.html" },
        { titulo: "Proyecto final: diagnóstico automotriz avanzado completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-007",
    cursoId: "MEC-007",
    titulo: "Mantenimiento de Vehículos Híbridos y Eléctricos",
    descripcion: "Vehículos híbridos y eléctricos: sistemas de alta tensión, baterías de litio, motores eléctricos, sistemas de frenado regenerativo, carga y seguridad en vehículos electrificados. Nivel L3-L4.",
    facultad: "MEC",
    nivel: "L3-L4",
    color: "#0984e3",
    modulos: [
      { titulo: "Vehículos híbridos y eléctricos", lecciones: [
        { titulo: "Tipos de vehículos electrificados (HEV, PHEV, BEV)", archivo: "L001.html" },
        { titulo: "Sistemas de alta tensión y seguridad", archivo: "L002.html" },
        { titulo: "Baterías de ion de litio y gestión", archivo: "L003.html" },
        { titulo: "Motores eléctricos y controladores", archivo: "L004.html" },
        { titulo: "Sistemas de carga y estaciones de carga", archivo: "L005.html" }
      ]},
      { titulo: "Mantenimiento y seguridad", lecciones: [
        { titulo: "Mantenimiento de vehículos híbridos", archivo: "L006.html" },
        { titulo: "Mantenimiento de vehículos eléctricos", archivo: "L007.html" },
        { titulo: "Frenado regenerativo", archivo: "L008.html" },
        { titulo: "Procedimientos de seguridad en alta tensión", archivo: "L009.html" },
        { titulo: "Diagnóstico de sistemas electrificados", archivo: "L010.html" }
      ]},
      { titulo: "Futuro de la movilidad", lecciones: [
        { titulo: "Tendencias en movilidad eléctrica", archivo: "L011.html" },
        { titulo: "Infraestructura de carga", archivo: "L012.html" },
        { titulo: "Reciclaje de baterías y sostenibilidad", archivo: "L013.html" },
        { titulo: "Proyecto final: servicio de vehículo híbrido/eléctrico", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-008",
    cursoId: "MEC-008",
    titulo: "Aire Acondicionado y Climatización",
    descripcion: "Sistemas de climatización del vehículo: aire acondicionado, calefacción, ventilación, compresores, refrigerantes, carga de gas y mantenimiento del sistema HVAC. Nivel L3-L4.",
    facultad: "MEC",
    nivel: "L3-L4",
    color: "#0984e3",
    modulos: [
      { titulo: "Sistema HVAC", lecciones: [
        { titulo: "Principios de refrigeración y climatización", archivo: "L001.html" },
        { titulo: "Componentes del sistema de aire acondicionado", archivo: "L002.html" },
        { titulo: "Compresor, condensador y evaporador", archivo: "L003.html" },
        { titulo: "Refrigerantes y carga de gas", archivo: "L004.html" },
        { titulo: "Sistema de calefacción y ventilación", archivo: "L005.html" }
      ]},
      { titulo: "Mantenimiento y reparación", lecciones: [
        { titulo: "Carga y recuperación de refrigerante", archivo: "L006.html" },
        { titulo: "Detección y reparación de fugas", archivo: "L007.html" },
        { titulo: "Reemplazo de compresor y componentes", archivo: "L008.html" },
        { titulo: "Mantenimiento de filtros de cabina", archivo: "L009.html" },
        { titulo: "Diagnóstico de problemas de climatización", archivo: "L010.html" }
      ]},
      { titulo: "Normativas y medio ambiente", lecciones: [
        { titulo: "Normativas de manejo de refrigerantes", archivo: "L011.html" },
        { titulo: "Certificación de manejo de gases", archivo: "L012.html" },
        { titulo: "Alternativas ecológicas de refrigerante", archivo: "L013.html" },
        { titulo: "Proyecto final: servicio completo de climatización", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-009",
    cursoId: "MEC-009",
    titulo: "Gestión de Taller Automotriz",
    descripcion: "Administración de taller mecánico: operaciones, gestión de citas, presupuestos, relaciones con proveedores de repuestos, atención al cliente, marketing para talleres y experiencia del cliente. Nivel L4.",
    facultad: "MEC",
    nivel: "L4",
    color: "#0984e3",
    modulos: [
      { titulo: "Operaciones de taller", lecciones: [
        { titulo: "Organización del taller mecánico", archivo: "L001.html" },
        { titulo: "Gestión de citas y agenda de servicios", archivo: "L002.html" },
        { titulo: "Presupuestos y cotizaciones de reparación", archivo: "L003.html" },
        { titulo: "Órdenes de trabajo y seguimiento", archivo: "L004.html" },
        { titulo: "Operaciones diarias del taller", archivo: "L005.html" }
      ]},
      { titulo: "Proveedores y repuestos", lecciones: [
        { titulo: "Gestión de inventarios de repuestos", archivo: "L006.html" },
        { titulo: "Relación con proveedores de autopartes", archivo: "L007.html" },
        { titulo: "Control de calidad de repuestos", archivo: "L008.html" },
        { titulo: "Logística de entrega de piezas", archivo: "L009.html" },
        { titulo: "Gestión de garantías y devoluciones", archivo: "L010.html" }
      ]},
      { titulo: "Marketing y experiencia del cliente", lecciones: [
        { titulo: "Marketing para talleres automotrices", archivo: "L011.html" },
        { titulo: "Atención al cliente y servicio post-venta", archivo: "L012.html" },
        { titulo: "Programas de fidelidad y mantenimiento", archivo: "L013.html" },
        { titulo: "Proyecto final: plan de negocio de taller automotriz", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "mec-010",
    cursoId: "MEC-010",
    titulo: "Restauración y Personalización de Vehículos",
    descripcion: "Restauración de vehículos clásicos, personalización (custom), pintura y carrocería, modificación de rendimiento y preparación de vehículos para competencia o exhibición. Nivel L4.",
    facultad: "MEC",
    nivel: "L4",
    color: "#0984e3",
    modulos: [
      { titulo: "Restauración de vehículos", lecciones: [
        { titulo: "Evaluación de vehículos para restauración", archivo: "L001.html" },
        { titulo: "Desmontaje y documentación del vehículo", archivo: "L002.html" },
        { titulo: "Restauración de chasis y carrocería", archivo: "L003.html" },
        { titulo: "Restauración de motor y transmisión", archivo: "L004.html" },
        { titulo: "Ensamblaje y pruebas finales", archivo: "L005.html" }
      ]},
      { titulo: "Personalización y customización", lecciones: [
        { titulo: "Pintura y acabados personalizados", archivo: "L006.html" },
        { titulo: "Modificación de suspensión y dirección", archivo: "L007.html" },
        { titulo: "Modificación de motor y escape", archivo: "L008.html" },
        { titulo: "Interiores y tapicería personalizada", archivo: "L009.html" },
        { titulo: "Ruedas, neumáticos y frenos de alto rendimiento", archivo: "L010.html" }
      ]},
      { titulo: "Vehículos de competición y exhibición", lecciones: [
        { titulo: "Preparación para competición", archivo: "L011.html" },
        { titulo: "Vehículos para exhibición y concursos", archivo: "L012.html" },
        { titulo: "Documentación y certificación de vehículos restaurados", archivo: "L013.html" },
        { titulo: "Proyecto final: restauración o personalización completa", archivo: "L014.html" }
      ]}
    ]
  }
];