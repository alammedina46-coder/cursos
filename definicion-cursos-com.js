// ============================================================================
// Open Knowledge - Definición de cursos COM (Comunicación y Oratoria para Negocios)
// Facultad: COM - Color: #0f766e
// 10 cursos: com-001 (L0-L1 → cursos-l0), com-002 a com-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // COM-001: Comunicación Efectiva (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "com-001",
    cursoId: "COM-001",
    titulo: "Comunicación Efectiva",
    descripcion: "Fundamentos de la comunicación: cómo expresar tus ideas con claridad, escuchar activamente, dar y recibir retroalimentación y comunicarte mejor en el trabajo y los negocios. Curso de nivel L0 para personas sin experiencia en comunicación.",
    facultad: "COM",
    nivel: "L0-L1",
    color: "#0f766e",
    modulos: [
      { titulo: "Fundamentos de comunicación", lecciones: [
        { titulo: "Qué es la comunicación efectiva", archivo: "L001.html" },
        { titulo: "Elementos de la comunicación", archivo: "L002.html" },
        { titulo: "Barreras de la comunicación", archivo: "L003.html" },
        { titulo: "Comunicación verbal y no verbal", archivo: "L004.html" },
        { titulo: "El contexto en la comunicación", archivo: "L005.html" }
      ]},
      { titulo: "Expresar con claridad", lecciones: [
        { titulo: "Organizar tus ideas antes de hablar", archivo: "L006.html" },
        { titulo: "Usar un lenguaje claro y sencillo", archivo: "L007.html" },
        { titulo: "Estructurar un mensaje (inicio, nudo, desenlace)", archivo: "L008.html" },
        { titulo: "Evitar ambigüedades y malentendidos", archivo: "L009.html" },
        { titulo: "Practicar la expresión oral", archivo: "L010.html" }
      ]},
      { titulo: "Escuchar activamente", lecciones: [
        { titulo: "Qué es la escucha activa", archivo: "L011.html" },
        { titulo: "Técnicas de escucha activa", archivo: "L012.html" },
        { titulo: "Hacer preguntas para comprender", archivo: "L013.html" },
        { titulo: "Dar retroalimentación constructiva", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-002: Oratoria y Presentaciones (L1)
  // ------------------------------------------------------------
  {
    id: "com-002",
    cursoId: "COM-002",
    titulo: "Oratoria y Presentaciones",
    descripcion: "Cómo hablar en público con confianza, crear presentaciones efectivas, manejar el escenario y conectar con tu audiencia. Nivel L1.",
    facultad: "COM",
    nivel: "L1",
    color: "#0f766e",
    modulos: [
      { titulo: "Fundamentos de oratoria", lecciones: [
        { titulo: "Superar el miedo escénico", archivo: "L001.html" },
        { titulo: "Lenguaje corporal en el escenario", archivo: "L002.html" },
        { titulo: "Uso de la voz (tono, volumen, pausa)", archivo: "L003.html" },
        { titulo: "Contacto visual con la audiencia", archivo: "L004.html" },
        { titulo: "Gestos y movimiento en el escenario", archivo: "L005.html" }
      ]},
      { titulo: "Crear presentaciones", lecciones: [
        { titulo: "Estructura de una presentación", archivo: "L006.html" },
        { titulo: "Diapositivas efectivas (menos es más)", archivo: "L007.html" },
        { titulo: "Contar historias en presentaciones", archivo: "L008.html" },
        { titulo: "Usar datos y estadísticas", archivo: "L009.html" },
        { titulo: "Cierre memorable de presentación", archivo: "L010.html" }
      ]},
      { titulo: "Conectar con la audiencia", lecciones: [
        { titulo: "Conocer a tu audiencia", archivo: "L011.html" },
        { titulo: "Mantener el interés durante la presentación", archivo: "L012.html" },
        { titulo: "Manejar preguntas y respuestas", archivo: "L013.html" },
        { titulo: "Practicar y ensayar tu presentación", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-003: Comunicación Persuasiva (L1-L2)
  // ------------------------------------------------------------
  {
    id: "com-003",
    cursoId: "COM-003",
    titulo: "Comunicación Persuasiva",
    descripcion: "Cómo persuadir e influir éticamente, usar técnicas de retórica, construir argumentos convincentes y lograr que otros estén de acuerdo contigo. Nivel L1-L2.",
    facultad: "COM",
    nivel: "L1-L2",
    color: "#0f766e",
    modulos: [
      { titulo: "Fundamentos de persuasión", lecciones: [
        { titulo: "Qué es la persuasión ética", archivo: "L001.html" },
        { titulo: "Diferencia entre persuadir y manipular", archivo: "L002.html" },
        { titulo: "Los tres modos de persuasión (ético, patético, lógico)", archivo: "L003.html" },
        { titulo: "Construir credibilidad con tu audiencia", archivo: "L004.html" },
        { titulo: "Conectar emocionalmente", archivo: "L005.html" }
      ]},
      { titulo: "Argumentos convincentes", lecciones: [
        { titulo: "Estructurar un argumento sólido", archivo: "L006.html" },
        { titulo: "Usar evidencia y pruebas", archivo: "L007.html" },
        { titulo: "Anticipar contraargumentos", archivo: "L008.html" },
        { titulo: "Lenguaje persuasivo", archivo: "L009.html" },
        { titulo: "Practicar argumentos persuasivos", archivo: "L010.html" }
      ]},
      { titulo: "Influir en otros", lecciones: [
        { titulo: "Principios de influencia (Cialdini)", archivo: "L011.html" },
        { titulo: "Persuadir en conversaciones individuales", archivo: "L012.html" },
        { titulo: "Persuadir en grupos y reuniones", archivo: "L013.html" },
        { titulo: "Medir tu influencia", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-004: Negociación Comunicativa (L2)
  // ------------------------------------------------------------
  {
    id: "com-004",
    cursoId: "COM-004",
    titulo: "Negociación Comunicativa",
    descripcion: "Cómo usar la comunicación para negociar acuerdos, manejar conflictos, encontrar puntos en común y crear soluciones que beneficien a todas las partes. Nivel L2.",
    facultad: "COM",
    nivel: "L2",
    color: "#0f766e",
    modulos: [
      { titulo: "Comunicación en negociación", lecciones: [
        { titulo: "Qué es la negociación comunicativa", archivo: "L001.html" },
        { titulo: "Escuchar las necesidades de la otra parte", archivo: "L002.html" },
        { titulo: "Expresar tus intereses claramente", archivo: "L003.html" },
        { titulo: "Separar a las personas del problema", archivo: "L004.html" },
        { titulo: "Enfocarse en intereses, no posiciones", archivo: "L005.html" }
      ]},
      { titulo: "Técnicas comunicativas", lecciones: [
        { titulo: "Hacer preguntas abiertas en negociación", archivo: "L006.html" },
        { titulo: "Reformular y resumir acuerdos", archivo: "L007.html" },
        { titulo: "Manejar el silencio estratégicamente", archivo: "L008.html" },
        { titulo: "Usar el lenguaje corporal en negociación", archivo: "L009.html" },
        { titulo: "Controlar las emociones durante la negociación", archivo: "L010.html" }
      ]},
      { titulo: "Llegar a acuerdos", lecciones: [
        { titulo: "Generar opciones mutuamente beneficiosas", archivo: "L011.html" },
        { titulo: "Hacer concesiones estratégicas", archivo: "L012.html" },
        { titulo: "Cerrar el acuerdo por escrito", archivo: "L013.html" },
        { titulo: "Seguimiento después del acuerdo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-005: Storytelling para Negocios (L2)
  // ------------------------------------------------------------
  {
    id: "com-005",
    cursoId: "COM-005",
    titulo: "Storytelling para Negocios",
    descripcion: "Cómo contar historias que conecten con clientes, inversionistas y equipos, usar el storytelling para vender, presentar ideas y construir tu marca personal. Nivel L2.",
    facultad: "COM",
    nivel: "L2",
    color: "#0f766e",
    modulos: [
      { titulo: "Fundamentos de storytelling", lecciones: [
        { titulo: "Qué es el storytelling para negocios", archivo: "L001.html" },
        { titulo: "Por qué las historias venden", archivo: "L002.html" },
        { titulo: "Estructura de una historia (inicio, conflicto, resolución)", archivo: "L003.html" },
        { titulo: "Elementos de una buena historia", archivo: "L004.html" },
        { titulo: "Tipos de historias para negocios", archivo: "L005.html" }
      ]},
      { titulo: "Historias para vender", lecciones: [
        { titulo: "Tu historia de fundador", archivo: "L006.html" },
        { "titulo": "Historias de clientes (casos de éxito)", archivo: "L007.html" },
        { titulo: "Historias para presentar productos", archivo: "L008.html" },
        { titulo: "Usar historias en ventas", archivo: "L009.html" },
        { titulo: "Historias para inversionistas", archivo: "L010.html" }
      ]},
      { titulo: "Contar historias efectivamente", lecciones: [
        { titulo: "Cómo contar una historia oralmente", archivo: "L011.html" },
        { titulo: "Historias en contenido escrito", archivo: "L012.html" },
        { titulo: "Historias en videos y presentaciones", archivo: "L013.html" },
        { titulo: "Medir el impacto de tus historias", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-006: Comunicación Digital (L2-L3)
  // ------------------------------------------------------------
  {
    id: "com-006",
    cursoId: "COM-006",
    titulo: "Comunicación Digital",
    descripcion: "Cómo comunicarte efectivamente por canales digitales: email, mensajería, videollamadas, redes sociales y herramientas de colaboración remota. Nivel L2-L3.",
    facultad: "COM",
    nivel: "L2-L3",
    color: "#0f766e",
    modulos: [
      { titulo: "Comunicación por escrito digital", lecciones: [
        { titulo: "Escribir emails profesionales", archivo: "L001.html" },
        { titulo: "Mensajería instantánea en el trabajo", archivo: "L002.html" },
        { titulo: "Comunicar en redes sociales profesionales", archivo: "L003.html" },
        { titulo: "Tono y estilo en comunicación digital", archivo: "L004.html" },
        { titulo: "Evitar malentendidos por escrito", archivo: "L005.html" }
      ]},
      { titulo: "Videollamadas y reuniones virtuales", lecciones: [
        { titulo: "Conducir videollamadas efectivas", archivo: "L006.html" },
        { titulo: "Presencia en cámara", archivo: "L007.html" },
        { titulo: "Gestionar reuniones virtuales", archivo: "L008.html" },
        { titulo: "Herramientas de colaboración remota", archivo: "L009.html" },
        { titulo: "Seguimiento después de reuniones virtuales", archivo: "L010.html" }
      ]},
      { titulo: "Colaboración remota", lecciones: [
        { titulo: "Trabajar en equipos distribuidos", archivo: "L011.html" },
        { titulo: "Documentar decisiones y acuerdos", archivo: "L012.html" },
        { titulo: "Mantener la cohesión del equipo remoto", archivo: "L013.html" },
        { titulo: "Comunicación asíncrona efectiva", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-007: Relaciones Públicas (L3)
  // ------------------------------------------------------------
  {
    id: "com-007",
    cursoId: "COM-007",
    titulo: "Relaciones Públicas",
    descripcion: "Cómo gestionar la imagen pública de tu negocio o marca personal, relacionarte con medios de comunicación, emitir comunicados y construir reputación. Nivel L3.",
    facultad: "COM",
    nivel: "L3",
    color: "#0f766e",
    modulos: [
      { titulo: "Fundamentos de relaciones públicas", lecciones: [
        { titulo: "Qué son las relaciones públicas", archivo: "L001.html" },
        { titulo: "Diferencia entre RP y publicidad", archivo: "L002.html" },
        { titulo: "Crear tu estrategia de RP", archivo: "L003.html" },
        { titulo: "Identificar medios y periodistas relevantes", archivo: "L004.html" },
        { titulo: "Construir relaciones con la prensa", archivo: "L005.html" }
      ]},
      { titulo: "Comunicados y mensajes", lecciones: [
        { titulo: "Escribir un comunicado de prensa", archivo: "L006.html" },
        { titulo: "Kit de prensa para tu negocio", archivo: "L007.html" },
        { titulo: "Mensajes clave de tu marca", archivo: "L008.html" },
        { titulo: "Portavoz de tu empresa", archivo: "L009.html" },
        { titulo: "Entrevistas con medios", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de reputación", lecciones: [
        { titulo: "Monitorear la reputación de tu marca", archivo: "L011.html" },
        { titulo: "Responder a comentarios y reseñas", archivo: "L012.html" },
        { titulo: "Construir reputación a largo plazo", archivo: "L013.html" },
        { titulo: "Medir el impacto de tus RP", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-008: Comunicación de Crisis (L3)
  // ------------------------------------------------------------
  {
    id: "com-008",
    cursoId: "COM-008",
    titulo: "Comunicación de Crisis",
    descripcion: "Cómo comunicar durante una crisis empresarial, preparar un plan de comunicación de crisis, hablar con medios en momentos difíciles y proteger la reputación de tu negocio. Nivel L3.",
    facultad: "COM",
    nivel: "L3",
    color: "#0f766e",
    modulos: [
      { titulo: "Prepararse para una crisis", lecciones: [
        { titulo: "Qué es una crisis de comunicación", archivo: "L001.html" },
        { titulo: "Tipos de crisis empresarial", archivo: "L002.html" },
        { titulo: "Plan de comunicación de crisis", archivo: "L003.html" },
        { titulo: "Equipo de respuesta a crisis", archivo: "L004.html" },
        { titulo: "Simulacros de crisis", archivo: "L005.html" }
      ]},
      { titulo: "Comunicar durante la crisis", lecciones: [
        { titulo: "Primeros pasos al detectar una crisis", archivo: "L006.html" },
        { titulo: "Mensajes iniciales de crisis", archivo: "L007.html" },
        { titulo: "Hablar con medios durante una crisis", archivo: "L008.html" },
        { titulo: "Comunicar con empleados y clientes", archivo: "L009.html" },
        { titulo: "Gestionar redes sociales en crisis", archivo: "L010.html" }
      ]},
      { titulo: "Después de la crisis", lecciones: [
        { titulo: "Evaluar el impacto de la crisis", archivo: "L011.html" },
        { titulo: "Comunicar la resolución", archivo: "L012.html" },
        { titulo: "Recuperar la reputación", archivo: "L013.html" },
        { titulo: "Aprender y actualizar el plan de crisis", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-009: Liderazgo Comunicativo (L3-L4)
  // ------------------------------------------------------------
  {
    id: "com-009",
    cursoId: "COM-009",
    titulo: "Liderazgo Comunicativo",
    descripcion: "Cómo comunicarte como líder: inspirar a tu equipo, comunicar visión y valores, dar feedback efectivo y liderar conversaciones difíciles. Nivel L3-L4.",
    facultad: "COM",
    nivel: "L3-L4",
    color: "#0f766e",
    modulos: [
      { titulo: "Comunicar como líder", lecciones: [
        { titulo: "El rol del líder como comunicador", archivo: "L001.html" },
        { titulo: "Comunicar la visión y misión del equipo", archivo: "L002.html" },
        { titulo: "Comunicar valores y expectativas", archivo: "L003.html" },
        { titulo: "Inspirar y motivar con palabras", archivo: "L004.html" },
        { titulo: "Ser un ejemplo de comunicación", archivo: "L005.html" }
      ]},
      { "titulo": "Dar feedback y conversaciones difíciles", lecciones: [
        { titulo: "Dar feedback efectivo", archivo: "L006.html" },
        { titulo: "Recibir feedback como líder", archivo: "L007.html" },
        { titulo: "Liderar conversaciones difíciles", archivo: "L008.html" },
        { titulo: "Resolver conflictos en el equipo", archivo: "L009.html" },
        { titulo: "Comunicar cambios organizacionales", archivo: "L010.html" }
      ]},
      { titulo: "Liderazgo en comunicación", lecciones: [
        { titulo: "Comunicar en tiempos de incertidumbre", archivo: "L011.html" },
        { titulo: "Construir confianza a través de la comunicación", archivo: "L012.html" },
        { titulo: "Crear una cultura de comunicación abierta", archivo: "L013.html" },
        { titulo: "Tu legado como líder comunicador", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // COM-010: Diplomacia y Protocolo Empresarial (L4)
  // ------------------------------------------------------------
  {
    id: "com-010",
    cursoId: "COM-010",
    titulo: "Diplomacia y Protocolo Empresarial",
    descripcion: "Cómo manejar situaciones diplomáticas en los negocios, etiqueta profesional, protocolo en reuniones y eventos, y negociar en contextos sensibles. Nivel L4.",
    facultad: "COM",
    nivel: "L4",
    color: "#0f766e",
    modulos: [
      { titulo: "Etiqueta empresarial", lecciones: [
        { titulo: "Qué es el protocolo empresarial", archivo: "L001.html" },
        { titulo: "Etiqueta en reuniones de negocios", archivo: "L002.html" },
        { titulo: "Vestimenta y apariencia profesional", archivo: "L003.html" },
        { titulo: "Saludos y presentaciones formales", archivo: "L004.html" },
        { titulo: "Tarjetas de presentación y networking", archivo: "L005.html" }
      ]},
      { titulo: "Diplomacia en negocios", lecciones: [
        { titulo: "Qué es la diplomacia empresarial", archivo: "L006.html" },
        { titulo: "Manejar situaciones sensibles", archivo: "L007.html" },
        { titulo: "Negociar en contextos políticos o culturales", archivo: "L008.html" },
        { titulo: "Construir alianzas estratégicas", archivo: "L009.html" },
        { titulo: "Resolver disputas diplomáticamente", archivo: "L010.html" }
      ]},
      { titulo: "Eventos y ceremonias", lecciones: [
        { titulo: "Organizar eventos empresariales", archivo: "L011.html" },
        { titulo: "Protocolo en cenas y eventos formales", archivo: "L012.html" },
        { titulo: "Recibir visitas internacionales", archivo: "L013.html" },
        { titulo: "Tu imagen como diplomático empresarial", archivo: "L014.html" }
      ]}
    ]
  }
];