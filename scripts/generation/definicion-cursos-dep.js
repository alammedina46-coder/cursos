// ============================================================================
// Open Knowledge - Definición de cursos DEP (Deportes y Educación Física)
// Facultad: DEP - Color: #00b894
// 10 cursos: dep-001 (L0-L1 → cursos-l0), dep-002 a dep-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "dep-001",
    cursoId: "DEP-001",
    titulo: "Fundamentos de Actividad Física y Deportes",
    descripcion: "Introducción a la actividad física: beneficios del ejercicio, anatomía básica, calentamiento, tipos de entrenamiento, seguridad en el deporte y fundamentos de vida activa. Curso de nivel L0 para personas sin experiencia en deportes.",
    facultad: "DEP",
    nivel: "L0-L1",
    color: "#00b894",
    modulos: [
      { titulo: "Introducción a la actividad física", lecciones: [
        { titulo: "Beneficios del ejercicio para la salud", archivo: "L001.html" },
        { titulo: "Tipos de actividad física y deportes", archivo: "L002.html" },
        { titulo: "Anatomía básica del movimiento", archivo: "L003.html" },
        { titulo: "Calentamiento y enfriamiento", archivo: "L004.html" },
        { titulo: "Seguridad y prevención de lesiones", archivo: "L005.html" }
      ]},
      { titulo: "Tipos de entrenamiento", lecciones: [
        { titulo: "Entrenamiento de fuerza", archivo: "L006.html" },
        { titulo: "Entrenamiento cardiovascular", archivo: "L007.html" },
        { titulo: "Entrenamiento de flexibilidad", archivo: "L008.html" },
        { titulo: "Entrenamiento funcional", archivo: "L009.html" },
        { titulo: "Entrenamiento de alta intensidad (HIIT)", archivo: "L010.html" }
      ]},
      { titulo: "Vida activa y hábitos saludables", lecciones: [
        { titulo: "Crear hábitos de ejercicio", archivo: "L011.html" },
        { titulo: "Nutrición básica para deportistas", archivo: "L012.html" },
        { titulo: "Descanso y recuperación", archivo: "L013.html" },
        { titulo: "Motivación y constancia en el deporte", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-002",
    cursoId: "DEP-002",
    titulo: "Entrenamiento de Fuerza y Acondicionamiento",
    descripcion: "Entrenamiento con pesas, ejercicios con el peso corporal, progresión de carga, técnica de levantamiento, programación de fuerza y acondicionamiento físico general. Nivel L1.",
    facultad: "DEP",
    nivel: "L1",
    color: "#00b894",
    modulos: [
      { titulo: "Entrenamiento de fuerza", lecciones: [
        { titulo: "Principios del entrenamiento de fuerza", archivo: "L001.html" },
        { titulo: "Ejercicios compuestos vs. aislados", archivo: "L002.html" },
        { titulo: "Técnica de sentadilla, peso muerto y press", archivo: "L003.html" },
        { titulo: "Progresión de carga y series", archivo: "L004.html" },
        { titulo: "Descanso entre series y recuperación", archivo: "L005.html" }
      ]},
      { titulo: "Ejercicios con peso corporal", lecciones: [
        { titulo: "Flexiones, dominadas y fondos", archivo: "L006.html" },
        { titulo: "Sentadillas y zancadas", archivo: "L007.html" },
        { titulo: "Core y abdominales", archivo: "L008.html" },
        { titulo: "Ejercicios de equilibrio y estabilidad", archivo: "L009.html" },
        { titulo: "Calistenia básica", archivo: "L010.html" }
      ]},
      { titulo: "Programación de fuerza", lecciones: [
        { titulo: "Diseño de rutinas de fuerza", archivo: "L011.html" },
        { titulo: "Periodización básica", archivo: "L012.html" },
        { titulo: "Registro y seguimiento de progreso", archivo: "L013.html" },
        { titulo: "Acondicionamiento físico general", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-003",
    cursoId: "DEP-003",
    titulo: "Entrenamiento Cardiovascular y Resistencia",
    descripcion: "Entrenamiento aeróbico y anaeróbico, carrera, ciclismo, natación, zonas de frecuencia cardíaca, resistencia cardiovascular y entrenamiento de alta intensidad. Nivel L1-L2.",
    facultad: "DEP",
    nivel: "L1-L2",
    color: "#00b894",
    modulos: [
      { titulo: "Entrenamiento aeróbico", lecciones: [
        { titulo: "Zonas de frecuencia cardíaca", archivo: "L001.html" },
        { titulo: "Carrera y footing", archivo: "L002.html" },
        { titulo: "Ciclismo y spinning", archivo: "L003.html" },
        { titulo: "Natación y acuaciclismo", archivo: "L004.html" },
        { titulo: "Elíptica y remar", archivo: "L005.html" }
      ]},
      { titulo: "Entrenamiento de alta intensidad", lecciones: [
        { titulo: "HIIT y entrenamiento por intervalos", archivo: "L006.html" },
        { titulo: "Tabata y protocolo de alta intensidad", archivo: "L007.html" },
        { titulo: "Entrenamiento en circuito", archivo: "L008.html" },
        { titulo: "Entrenamiento funcional cardio", archivo: "L009.html" },
        { titulo: "Resistencia anaeróbica", archivo: "L010.html" }
      ]},
      { titulo: "Monitoreo y progreso cardiovascular", lecciones: [
        { titulo: "Uso de relojes y monitores de frecuencia", archivo: "L011.html" },
        { titulo: "Pruebas de resistencia (VO2 máx, Cooper)", archivo: "L012.html" },
        { titulo: "Progresión en entrenamiento cardio", archivo: "L013.html" },
        { titulo: "Prevención de sobreentrenamiento", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-004",
    cursoId: "DEP-004",
    titulo: "Entrenamiento Funcional y Movimiento",
    descripcion: "Entrenamiento basado en patrones de movimiento natural, movilidad articular, estabilidad del core, ejercicios funcionales para la vida diaria y prevención de lesiones. Nivel L2.",
    facultad: "DEP",
    nivel: "L2",
    color: "#00b894",
    modulos: [
      { titulo: "Patrones de movimiento", lecciones: [
        { titulo: "Sentadilla, flexión, tracción y empuje", archivo: "L001.html" },
        { titulo: "Rotación y movimiento en 3 planos", archivo: "L002.html" },
        { titulo: "Movilidad articular (caderas, hombros, tobillos)", archivo: "L003.html" },
        { titulo: "Estabilidad del core y zona media", archivo: "L004.html" },
        { titulo: "Equilibrio y propriocepción", archivo: "L005.html" }
      ]},
      { titulo: "Ejercicios funcionales", lecciones: [
        { titulo: "Ejercicios con kettlebell y mancuernas", archivo: "L006.html" },
        { titulo: "Ejercicios con bandas elásticas", archivo: "L007.html" },
        { titulo: "Medicine ball y ejercicios explosivos", archivo: "L008.html" },
        { titulo: "Entrenamiento en suspensión (TRX)", archivo: "L009.html" },
        { titulo: "Movimiento natural y parkour básico", archivo: "L010.html" }
      ]},
      { titulo: "Prevención de lesiones y rehabilitación", lecciones: [
        { titulo: "Lesiones comunes en el entrenamiento", archivo: "L011.html" },
        { titulo: "Ejercicios de prevención y prehabilitación", archivo: "L012.html" },
        { titulo: "Movilidad para sedentarismo", archivo: "L013.html" },
        { titulo: "Retorno al entrenamiento post-lesión", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-005",
    cursoId: "DEP-005",
    titulo: "Deportes Colectivos y Técnicas",
    descripcion: "Fútbol, baloncesto, voleibol, balonmano y otros deportes de equipo: reglas, tácticas individuales y colectivas, posiciones, jugadas y entrenamiento específico por deporte. Nivel L2-L3.",
    facultad: "DEP",
    nivel: "L2-L3",
    color: "#00b894",
    modulos: [
      { titulo: "Fútbol y baloncesto", lecciones: [
        { titulo: "Reglas y fundamentos del fútbol", archivo: "L001.html" },
        { titulo: "Tácticas individuales y colectivas en fútbol", archivo: "L002.html" },
        { titulo: "Reglas y fundamentos del baloncesto", archivo: "L003.html" },
        { titulo: "Tácticas ofensivas y defensivas en baloncesto", archivo: "L004.html" },
        { titulo: "Entrenamiento específico para deportes con balón", archivo: "L005.html" }
      ]},
      { titulo: "Voleibol y balonmano", lecciones: [
        { titulo: "Reglas y fundamentos del voleibol", archivo: "L006.html" },
        { titulo: "Sistemas de juego en voleibol", archivo: "L007.html" },
        { titulo: "Reglas y fundamentos del balonmano", archivo: "L008.html" },
        { titulo: "Tácticas de ataque y defensa en balonmano", archivo: "L009.html" },
        { titulo: "Entrenamiento específico para deportes de red y contacto", archivo: "L010.html" }
      ]},
      { titulo: "Arbitraje y organización de torneos", lecciones: [
        { titulo: "Arbitraje básico en deportes colectivos", archivo: "L011.html" },
        { titulo: "Organización de torneos y ligas", archivo: "L012.html" },
        { titulo: "Gestión de equipos y capitaneos", archivo: "L013.html" },
        { titulo: "Psicología del deporte colectivo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-006",
    cursoId: "DEP-006",
    titulo: "Entrenamiento Personal y Coaching Deportivo",
    descripcion: "Entrenamiento personal individualizado: evaluación de condición física, diseño de programas personalizados, coaching motivacional, seguimiento de progreso y atención al cliente en entrenamiento personal. Nivel L3.",
    facultad: "DEP",
    nivel: "L3",
    color: "#00b894",
    modulos: [
      { titulo: "Evaluación y diagnóstico", lecciones: [
        { titulo: "Evaluación de condición física inicial", archivo: "L001.html" },
        { titulo: "Pruebas de fuerza, resistencia y flexibilidad", archivo: "L002.html" },
        { titulo: "Análisis de composición corporal", archivo: "L003.html" },
        { titulo: "Entrevista y establecimiento de metas", archivo: "L004.html" },
        { titulo: "Diseño de programas personalizados", archivo: "L005.html" }
      ]},
      { titulo: "Coaching y motivación", lecciones: [
        { titulo: "Coaching deportivo y motivación", archivo: "L006.html" },
        { titulo: "Comunicación efectiva con clientes", archivo: "L007.html" },
        { titulo: "Superación de barreras y excusas", archivo: "L008.html" },
        { titulo: "Seguimiento y ajuste de programas", archivo: "L009.html" },
        { titulo: "Retención de clientes en entrenamiento personal", archivo: "L010.html" }
      ]},
      { titulo: "Negocio de entrenamiento personal", lecciones: [
        { titulo: "Modelo de negocio de entrenador personal", archivo: "L011.html" },
        { titulo: "Precios y paquetes de servicios", archivo: "L012.html" },
        { titulo: "Marketing para entrenadores personales", archivo: "L013.html" },
        { titulo: "Gestión de agenda y clientes", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-007",
    cursoId: "DEP-007",
    titulo: "Entrenamiento de Alto Rendimiento",
    descripcion: "Entrenamiento para atletas y deportistas competitivos: periodización avanzada, entrenamiento específico por deporte, preparación para competición, recuperación de élite y optimización del rendimiento. Nivel L3-L4.",
    facultad: "DEP",
    nivel: "L3-L4",
    color: "#00b894",
    modulos: [
      { titulo: "Periodización avanzada", lecciones: [
        { titulo: "Macrociclos, mesociclos y microciclos", archivo: "L001.html" },
        { titulo: "Periodización lineal y ondulante", archivo: "L002.html" },
        { titulo: "Tapering y pico de rendimiento", archivo: "L003.html" },
        { titulo: "Entrenamiento en temporada alta y baja", archivo: "L004.html" },
        { titulo: "Periodización por deporte específico", archivo: "L005.html" }
      ]},
      { titulo: "Rendimiento y recuperación de élite", lecciones: [
        { titulo: "Nutrición para alto rendimiento", archivo: "L006.html" },
        { titulo: "Suplementación deportiva", archivo: "L007.html" },
        { titulo: "Recuperación activa y pasiva", archivo: "L008.html" },
        { titulo: "Sueño y rendimiento deportivo", archivo: "L009.html" },
        { titulo: "Prevención de lesiones en atletas de élite", archivo: "L010.html" }
      ]},
      { titulo: "Preparación para competición", lecciones: [
        { titulo: "Psicología del alto rendimiento", archivo: "L011.html" },
        { titulo: "Estrategia de competencia", archivo: "L012.html" },
        { titulo: "Análisis de desempeño y video", archivo: "L013.html" },
        { titulo: "Entrenamiento en altura y ambientes extremos", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-008",
    cursoId: "DEP-008",
    titulo: "Deportes de Aventura y Aire Libre",
    descripcion: "Senderismo, escalada, ciclismo de montaña, kayak, surf, orientación y otros deportes de aventura: técnicas básicas, equipo necesario, seguridad en la naturaleza y planificación de excursiones. Nivel L3-L4.",
    facultad: "DEP",
    nivel: "L3-L4",
    color: "#00b894",
    modulos: [
      { titulo: "Deportes de montaña y senderismo", lecciones: [
        { titulo: "Senderismo y trekking básico", archivo: "L001.html" },
        { titulo: "Escalada en roca y boulder", archivo: "L002.html" },
        { titulo: "Ciclismo de montaña (MTB)", archivo: "L003.html" },
        { titulo: "Equipo y material para deportes de montaña", archivo: "L004.html" },
        { titulo: "Orientación y navegación en la naturaleza", archivo: "L005.html" }
      ]},
      { titulo: "Deportes acuáticos de aventura", lecciones: [
        { titulo: "Kayak y canotaje", archivo: "L006.html" },
        { titulo: "Surf y bodyboard", archivo: "L007.html" },
        { titulo: "Buceo y snorkel básico", archivo: "L008.html" },
        { titulo: "Seguridad en deportes acuáticos", archivo: "L009.html" },
        { titulo: "Equipo para deportes acuáticos", archivo: "L010.html" }
      ]},
      { titulo: "Seguridad y supervivencia al aire libre", lecciones: [
        { titulo: "Primeros auxilios en la naturaleza", archivo: "L011.html" },
        { titulo: "Planificación de excursiones y expediciones", archivo: "L012.html" },
        { titulo: "Supervivencia básica al aire libre", archivo: "L013.html" },
        { titulo: "Liderazgo en grupos de aventura", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-009",
    cursoId: "DEP-009",
    titulo: "Gestión de Gimnasios y Centros Deportivos",
    descripcion: "Administración de gimnasios y centros deportivos: operaciones diarias, gestión de personal, membresías, marketing deportivo, mantenimiento de equipos y experiencia del socio. Nivel L4.",
    facultad: "DEP",
    nivel: "L4",
    color: "#00b894",
    modulos: [
      { titulo: "Operaciones de gimnasio", lecciones: [
        { titulo: "Operaciones diarias de un gimnasio", archivo: "L001.html" },
        { titulo: "Gestión de membresías y ventas", archivo: "L002.html" },
        { titulo: "Atención al socio y experiencia del cliente", archivo: "L003.html" },
        { titulo: "Mantenimiento de equipos y maquinaria", archivo: "L004.html" },
        { titulo: "Limpieza e higiene en centros deportivos", archivo: "L005.html" }
      ]},
      { titulo: "Gestión de personal y marketing", lecciones: [
        { titulo: "Contratación y capacitación de instructores", archivo: "L006.html" },
        { titulo: "Marketing y captación de socios", archivo: "L007.html" },
        { titulo: "Redes sociales y presencia digital", archivo: "L008.html" },
        { titulo: "Eventos y promociones en gimnasios", archivo: "L009.html" },
        { titulo: "Retención y fidelización de socios", archivo: "L010.html" }
      ]},
      { titulo: "Finanzas y estrategia de centros deportivos", lecciones: [
        { titulo: "Estado de resultados de un gimnasio", archivo: "L011.html" },
        { titulo: "Análisis de rentabilidad por servicio", archivo: "L012.html" },
        { titulo: "Estrategia de expansión y nuevas ubicaciones", archivo: "L013.html" },
        { titulo: "Liderazgo en gestión deportiva", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "dep-010",
    cursoId: "DEP-010",
    titulo: "Fisiología del Ejercicio y Rendimiento",
    descripcion: "Fisiología aplicada al ejercicio: sistemas energéticos, adaptación al entrenamiento, respuesta cardiovascular y respiratoria, fatiga y recuperación, y optimización del rendimiento deportivo. Nivel L4.",
    facultad: "DEP",
    nivel: "L4",
    color: "#00b894",
    modulos: [
      { titulo: "Sistemas energéticos y fisiología", lecciones: [
        { titulo: "Sistemas energéticos (fosfágeno, glucolítico, oxidativo)", archivo: "L001.html" },
        { titulo: "Respuesta cardiovascular al ejercicio", archivo: "L002.html" },
        { titulo: "Respuesta respiratoria al ejercicio", archivo: "L003.html" },
        { titulo: "Adaptaciones al entrenamiento de fuerza", archivo: "L004.html" },
        { titulo: "Adaptaciones al entrenamiento aeróbico", archivo: "L005.html" }
      ]},
      { titulo: "Fatiga y recuperación", lecciones: [
        { titulo: "Fisiología de la fatiga muscular", archivo: "L006.html" },
        { titulo: "Procesos de recuperación post-ejercicio", archivo: "L007.html" },
        { titulo: "Sobreentrenamiento y síndrome de fatiga", archivo: "L008.html" },
        { titulo: "Estrategias de recuperación acelerada", archivo: "L009.html" },
        { titulo: "Monitoreo de carga y fatiga", archivo: "L010.html" }
      ]},
      { titulo: "Optimización del rendimiento", lecciones: [
        { titulo: "Pruebas de campo y laboratorio", archivo: "L011.html" },
        { titulo: "Análisis de movimiento y biomecánica", archivo: "L012.html" },
        { "titulo": "Suplementación basada en evidencia", archivo: "L013.html" },
        { titulo: "Tendencias y futuro de la fisiología del ejercicio", archivo: "L014.html" }
      ]}
    ]
  }
];