// ============================================================================
// Open Knowledge - Definición de cursos ROB (Robótica y Automatización)
// Facultad: ROB - Color: #e11d48
// 10 cursos: rob-001 (L0-L1 → cursos-l0), rob-002 a rob-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // ROB-001: Introducción a la Robótica (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "rob-001",
    cursoId: "ROB-001",
    titulo: "Introducción a la Robótica",
    descripcion: "Fundamentos de la robótica: historia, componentes, sensores, actuadores, cinemática básica y programación de robots móviles. Curso de nivel L0 para personas sin conocimientos previos de robótica.",
    facultad: "ROB",
    nivel: "L0-L1",
    color: "#e11d48",
    modulos: [
      { titulo: "Historia y conceptos de la robótica", lecciones: [
        { titulo: "Origen y evolución de la robótica", archivo: "L001.html" },
        { titulo: "¿Qué es un robot?", archivo: "L002.html" },
        { titulo: "Clasificación de robots", archivo: "L003.html" },
        { titulo: "Aplicaciones de la robótica", archivo: "L004.html" },
        { titulo: "Impacto social y ético", archivo: "L005.html" }
      ]},
      { titulo: "Componentes de un robot", lecciones: [
        { titulo: "Sensores y percepción", archivo: "L006.html" },
        { titulo: "Actuadores y movimiento", archivo: "L007.html" },
        { titulo: "Controladores y microcontroladores", archivo: "L008.html" },
        { titulo: "Fuentes de energía", archivo: "L009.html" },
        { titulo: "Estructura y chasis", archivo: "L010.html" }
      ]},
      { titulo: "Cinemática y movimiento", lecciones: [
        { titulo: "Cinemática directa", archivo: "L011.html" },
        { titulo: "Cinemática inversa", archivo: "L012.html" },
        { titulo: "Trayectorias y caminos", archivo: "L013.html" },
        { titulo: "Control de movimiento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-002: Programación de Robots (L1)
  // ------------------------------------------------------------
  {
    id: "rob-002",
    cursoId: "ROB-002",
    titulo: "Programación de Robots",
    descripcion: "Lenguajes de programación para robótica, sistemas operativos robóticos (ROS), control de comportamientos y simulación de entornos robóticos. Nivel L1.",
    facultad: "ROB",
    nivel: "L1",
    color: "#e11d48",
    modulos: [
      { titulo: "Lenguajes de programación robótica", lecciones: [
        { titulo: "Python para robótica", archivo: "L001.html" },
        { titulo: "C++ en sistemas embebidos", archivo: "L002.html" },
        { titulo: "ROS (Robot Operating System)", archivo: "L003.html" },
        { titulo: "Nodos y tópicos en ROS", archivo: "L004.html" },
        { titulo: "Servicios y acciones en ROS", archivo: "L005.html" }
      ]},
      { titulo: "Control de comportamientos", lecciones: [
        { titulo: "Arquitecturas de control", archivo: "L006.html" },
        { titulo: "Máquinas de estado", archivo: "L007.html" },
        { titulo: "Comportamiento reactivo", archivo: "L008.html" },
        { titulo: "Planificación de tareas", archivo: "L009.html" },
        { titulo: "Ejecución y monitoreo", archivo: "L010.html" }
      ]},
      { titulo: "Simulación robótica", lecciones: [
        { titulo: "Gazebo y simuladores", archivo: "L011.html" },
        { titulo: "Modelado de entornos", archivo: "L012.html" },
        { titulo: "Robots virtuales", archivo: "L013.html" },
        { titulo: "Pruebas en simulación", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-003: Sensores y Percepción (L1-L2)
  // ------------------------------------------------------------
  {
    id: "rob-003",
    cursoId: "ROB-003",
    titulo: "Sensores y Percepción Robótica",
    descripcion: "Tipos de sensores robóticos, visión por computadora, procesamiento de señales, fusione de sensores y percepción del entorno. Nivel L1-L2.",
    facultad: "ROB",
    nivel: "L1-L2",
    color: "#e11d48",
    modulos: [
      { titulo: "Sensores de proximidad y distancia", lecciones: [
        { titulo: "Sensores ultrasónicos", archivo: "L001.html" },
        { titulo: "Sensores infrarrojos", archivo: "L002.html" },
        { titulo: "Lidar y escáneres láser", archivo: "L003.html" },
        { titulo: "Cámaras y visión", archivo: "L004.html" },
        { titulo: "Sensores de contacto", archivo: "L005.html" }
      ]},
      { titulo: "Visión por computadora", lecciones: [
        { titulo: "Procesamiento de imágenes", archivo: "L006.html" },
        { titulo: "Detección de objetos", archivo: "L007.html" },
        { titulo: "Reconocimiento de patrones", archivo: "L008.html" },
        { titulo: "Seguimiento de objetos", archivo: "L009.html" },
        { titulo: "Realidad aumentada en robótica", archivo: "L010.html" }
      ]},
      { titulo: "Fusione de sensores", lecciones: [
        { titulo: "Filtros de Kalman", archivo: "L011.html" },
        { titulo: "Integración de datos sensoriales", archivo: "L012.html" },
        { titulo: "Localización del robot", archivo: "L013.html" },
        { titulo: "Mapeo del entorno", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-004: Actuadores y Movimiento (L2)
  // ------------------------------------------------------------
  {
    id: "rob-004",
    cursoId: "ROB-004",
    titulo: "Actuadores y Movimiento Robótico",
    descripcion: "Tipos de actuadores, motores paso a paso, servos, hidráulica, neumática, control de movimiento y sistemas de transmisión. Nivel L2.",
    facultad: "ROB",
    nivel: "L2",
    color: "#e11d48",
    modulos: [
      { titulo: "Motores y actuadores eléctricos", lecciones: [
        { titulo: "Motores DC y paso a paso", archivo: "L001.html" },
        { titulo: "Servomotores", archivo: "L002.html" },
        { titulo: "Motores sin escobillas", archivo: "L003.html" },
        { titulo: "Controladores de motores", archivo: "L004.html" },
        { titulo: "Drivers y puentes H", archivo: "L005.html" }
      ]},
      { titulo: "Sistemas hidráulicos y neumáticos", lecciones: [
        { titulo: "Actuadores hidráulicos", archivo: "L006.html" },
        { titulo: "Actuadores neumáticos", archivo: "L007.html" },
        { titulo: "Válvulas y control de fluidos", archivo: "L008.html" },
        { titulo: "Comparación hidráulica vs neumática", archivo: "L009.html" },
        { titulo: "Mantenimiento de sistemas fluidos", archivo: "L010.html" }
      ]},
      { titulo: "Transmisión y movimiento", lecciones: [
        { titulo: "Engranajes y transmisiones", archivo: "L011.html" },
        { titulo: "Correas y cadenas", archivo: "L012.html" },
        { titulo: "Brazo robótico y articulaciones", archivo: "L013.html" },
        { titulo: "Pinzas y efectores finales", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-005: Control y Automatización (L2)
  // ------------------------------------------------------------
  {
    id: "rob-005",
    cursoId: "ROB-005",
    titulo: "Control y Automatización Industrial",
    descripcion: "Sistemas de control, PLC, automatización de procesos, lógica escalera, SCADA y integración de sistemas robóticos en la industria. Nivel L2.",
    facultad: "ROB",
    nivel: "L2",
    color: "#e11d48",
    modulos: [
      { titulo: "Controladores lógicos programables", lecciones: [
        { titulo: "Introducción a los PLC", archivo: "L001.html" },
        { titulo: "Lenguaje de diagrama de escalera", archivo: "L002.html" },
        { titulo: "Entradas y salidas digitales", archivo: "L003.html" },
        { titulo: "Entradas y salidas analógicas", archivo: "L004.html" },
        { titulo: "Programación de PLC", archivo: "L005.html" }
      ]},
      { titulo: "Automatización de procesos", lecciones: [
        { titulo: "Sensores industriales", archivo: "L006.html" },
        { titulo: "Actuadores industriales", archivo: "L007.html" },
        { titulo: "Circuitos de control", archivo: "L008.html" },
        { titulo: "Seguridad en automatización", archivo: "L009.html" },
        { titulo: "Mantenimiento preventivo", archivo: "L010.html" }
      ]},
      { titulo: "SCADA e integración", lecciones: [
        { titulo: "Sistemas SCADA", archivo: "L011.html" },
        { titulo: "HMI (Interfaz humano-máquina)", archivo: "L012.html" },
        { titulo: "Comunicación industrial", archivo: "L013.html" },
        { titulo: "Integración robot-PLC", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-006: Robots Móviles y Autónomos (L2-L3)
  // ------------------------------------------------------------
  {
    id: "rob-006",
    cursoId: "ROB-006",
    titulo: "Robots Móviles y Autónomos",
    descripcion: "Navegación autónoma, SLAM, evitación de obstáculos, planeamiento de rutas, robots terrestres, aéreos y submarinos. Nivel L2-L3.",
    facultad: "ROB",
    nivel: "L2-L3",
    color: "#e11d48",
    modulos: [
      { titulo: "Navegación y localización", lecciones: [
        { titulo: "Odometría y dead reckoning", archivo: "L001.html" },
        { titulo: "SLAM (Localización y Mapeo)", archivo: "L002.html" },
        { titulo: "Filtros de partículas", archivo: "L003.html" },
        { titulo: "Navegación por puntos de referencia", archivo: "L004.html" },
        { titulo: "Localización global", archivo: "L005.html" }
      ]},
      { titulo: "Planeamiento de rutas", lecciones: [
        { titulo: "Algoritmos de búsqueda", archivo: "L006.html" },
        { titulo: "A* y algoritmos heurísticos", archivo: "L007.html" },
        { titulo: "Evitación de obstáculos dinámicos", archivo: "L008.html" },
        { titulo: "Planeamiento de trayectorias", archivo: "L009.html" },
        { titulo: "Optimización de rutas", archivo: "L010.html" }
      ]},
      { titulo: "Robots autónomos especializados", lecciones: [
        { titulo: "Robots terrestres autónomos", archivo: "L011.html" },
        { titulo: "Vehículos aéreos no tripulados", archivo: "L012.html" },
        { titulo: "Robots submarinos", archivo: "L013.html" },
        { titulo: "Robots de servicio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-007: Brazo Robótico y Manipulación (L2-L3)
  // ------------------------------------------------------------
  {
    id: "rob-007",
    cursoId: "ROB-007",
    titulo: "Brazo Robótico y Manipulación",
    descripcion: "Diseño de brazos robóticos, cinemática de manipuladores, control de precisión, agarrado de objetos, ensamblaje y aplicaciones industriales. Nivel L2-L3.",
    facultad: "ROB",
    nivel: "L2-L3",
    color: "#e11d48",
    modulos: [
      { titulo: "Diseño de brazos robóticos", lecciones: [
        { titulo: "Grados de libertad", archivo: "L001.html" },
        { titulo: "Estructura de manipuladores", archivo: "L002.html" },
        { titulo: "Juntas y acoplamientos", archivo: "L003.html" },
        { titulo: "Reductores y transmisiones", archivo: "L004.html" },
        { titulo: "Efectores finales", archivo: "L005.html" }
      ]},
      { titulo: "Cinemática de manipuladores", lecciones: [
        { titulo: "Cinemática directa del brazo", archivo: "L006.html" },
        { titulo: "Cinemática inversa del brazo", archivo: "L007.html" },
        { titulo: "Jacobián y singularidades", archivo: "L008.html" },
        { titulo: "Espacio de trabajo", archivo: "L009.html" },
        { titulo: "Destreza y manipulación", archivo: "L010.html" }
      ]},
      { titulo: "Control de precisión", lecciones: [
        { titulo: "Control de posición", archivo: "L011.html" },
        { titulo: "Control de fuerza", archivo: "L012.html" },
        { titulo: "Agarrado y sujeción", archivo: "L013.html" },
        { titulo: "Tareas de ensamblaje", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-008: Robótica en Salud y Rehabilitación (L3)
  // ------------------------------------------------------------
  {
    id: "rob-008",
    cursoId: "ROB-008",
    titulo: "Robótica Médica y de Rehabilitación",
    descripcion: "Robots quirúrgicos, exoesqueletos, prótesis robóticas, terapia de rehabilitación, normativa médica y aplicaciones clínicas. Nivel L3.",
    facultad: "ROB",
    nivel: "L3",
    color: "#e11d48",
    modulos: [
      { titulo: "Robots quirúrgicos", lecciones: [
        { titulo: "Cirugía asistida por robot", archivo: "L001.html" },
        { titulo: "Sistemas da Vinci y similares", archivo: "L002.html" },
        { titulo: "Teleoperación quirúrgica", archivo: "L003.html" },
        { titulo: "Ventajas y limitaciones", archivo: "L004.html" },
        { titulo: "Entrenamiento en cirugía robótica", archivo: "L005.html" }
      ]},
      { titulo: "Prótesis y exoesqueletos", lecciones: [
        { titulo: "Prótesis robóticas", archivo: "L006.html" },
        { titulo: "Exoesqueletos de rehabilitación", archivo: "L007.html" },
        { titulo: "Interfaz cerebro-máquina", archivo: "L008.html" },
        { titulo: "Control mioeléctrico", archivo: "L009.html" },
        { titulo: "Adaptación del usuario", archivo: "L010.html" }
      ]},
      { titulo: "Terapia y normativa", lecciones: [
        { titulo: "Terapia robótica de rehabilitación", archivo: "L011.html" },
        { titulo: "Normativa médica y seguridad", archivo: "L012.html" },
        { titulo: "Certificación de dispositivos médicos", archivo: "L013.html" },
        { titulo: "Futuro de la robótica médica", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-009: Robots de Servicio y Sociales (L3)
  // ------------------------------------------------------------
  {
    id: "rob-009",
    cursoId: "ROB-009",
    titulo: "Robots de Servicio y Sociales",
    descripcion: "Robots domésticos, robots de asistencia, interacción humano-robot, reconocimiento emocional, ética en robots sociales y aplicaciones de servicio. Nivel L3.",
    facultad: "ROB",
    nivel: "L3",
    color: "#e11d48",
    modulos: [
      { titulo: "Robots domésticos y de servicio", lecciones: [
        { titulo: "Aspiradoras y robots domésticos", archivo: "L001.html" },
        { titulo: "Robots de asistencia personal", archivo: "L002.html" },
        { titulo: "Robots de limpieza y mantenimiento", archivo: "L003.html" },
        { titulo: "Robots de entrega y logística interna", archivo: "L004.html" },
        { titulo: "Integración en hogares inteligentes", archivo: "L005.html" }
      ]},
      { titulo: "Interacción humano-robot", lecciones: [
        { titulo: "Comunicación no verbal", archivo: "L006.html" },
        { titulo: "Reconocimiento facial y emocional", archivo: "L007.html" },
        { titulo: "Procesamiento del lenguaje natural", archivo: "L008.html" },
        { titulo: "Diseño de interacción", archivo: "L009.html" },
        { titulo: "Aceptación del usuario", archivo: "L010.html" }
      ]},
      { titulo: "Ética y futuro de robots sociales", lecciones: [
        { titulo: "Ética en la robótica social", archivo: "L011.html" },
        { titulo: "Privacidad y datos", archivo: "L012.html" },
        { titulo: "Impacto laboral", archivo: "L013.html" },
        { titulo: "Tendencias futuras", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // ROB-010: Robótica Avanzada y IA (L3-L4)
  // ------------------------------------------------------------
  {
    id: "rob-010",
    cursoId: "ROB-010",
    titulo: "Robótica Avanzada e Inteligencia Artificial",
    descripcion: "Aprendizaje por refuerzo en robótica, visión artificial avanzada, toma de decisiones autónoma, multi-robot, investigación de vanguardia. Nivel L3-L4.",
    facultad: "ROB",
    nivel: "L3-L4",
    color: "#e11d48",
    modulos: [
      { titulo: "Aprendizaje por refuerzo", lecciones: [
        { titulo: "Fundamentos de RL", archivo: "L001.html" },
        { titulo: "RL para control de robots", archivo: "L002.html" },
        { titulo: "Aprendizaje profundo y robótica", archivo: "L003.html" },
        { titulo: "Sim-to-real", archivo: "L004.html" },
        { titulo: "Aprendizaje por imitación", archivo: "L005.html" }
      ]},
      {titulo: "Visión artificial avanzada", lecciones: [
        { titulo: "Redes neuronales convolucionales", archivo: "L006.html" },
        { titulo: "Detección y segmentación en tiempo real", archivo: "L007.html" },
        { titulo: "Reconocimiento de gestos", archivo: "L008.html" },
        { titulo: "Percepción 3D", archivo: "L009.html" },
        { titulo: "Visión para manipulación", archivo: "L010.html" }
      ]},
      {titulo: "Sistemas multi-robot", lecciones: [
        { titulo: "Coordinación de múltiples robots", archivo: "L011.html" },
        { titulo: "Enjambres robóticas", archivo: "L012.html" },
        { titulo: "Toma de decisiones distribuida", archivo: "L013.html" },
        { titulo: "Investigación de vanguardia", archivo: "L014.html" }
      ]}
    ]
  }
];