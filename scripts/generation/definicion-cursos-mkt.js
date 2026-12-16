// ============================================================================
// Open Knowledge - Definición de cursos MKT (Marketing Digital y Personal Branding)
// Facultad: MKT - Color: #c026d3
// 10 cursos: mkt-001 (L0-L1 → cursos-l0), mkt-002 a mkt-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // MKT-001: Fundamentos de Marketing Digital (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "mkt-001",
    cursoId: "MKT-001",
    titulo: "Fundamentos de Marketing Digital",
    descripcion: "Introducción al marketing digital: canales, embudo de conversión, métricas básicas, cómo crear presencia digital y atraer clientes por internet. Curso de nivel L0 para personas sin experiencia en marketing.",
    facultad: "MKT",
    nivel: "L0-L1",
    color: "#c026d3",
    modulos: [
      { titulo: "Introducción al marketing digital", lecciones: [
        { titulo: "Qué es el marketing digital", archivo: "L001.html" },
        { titulo: "Marketing tradicional vs digital", archivo: "L002.html" },
        { titulo: "El embudo de conversión digital", archivo: "L003.html" },
        { titulo: "Canales de marketing digital", archivo: "L004.html" },
        { titulo: "Métricas básicas de marketing", archivo: "L005.html" }
      ]},
      { titulo: "Presencia digital", lecciones: [
        { titulo: "Crear tu sitio web o página de aterrizaje", archivo: "L006.html" },
        { titulo: "Perfiles en redes sociales", archivo: "L007.html" },
        { titulo: "Google My Business y directorios", archivo: "L008.html" },
        { titulo: "Coherencia de marca en todos los canales", archivo: "L009.html" },
        { titulo: "Tu primera presencia en línea", archivo: "L010.html" }
      ]},
      { titulo: "Atraer clientes digitales", lecciones: [
        { titulo: "Tráfico orgánico vs pago", archivo: "L011.html" },
        { titulo: "Contenido para atraer visitantes", archivo: "L012.html" },
        { titulo: "Captar leads con formularios", archivo: "L013.html" },
        { titulo: "Convertir visitantes en clientes", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-002: Personal Branding (L1)
  // ------------------------------------------------------------
  {
    id: "mkt-002",
    cursoId: "MKT-002",
    titulo: "Personal Branding",
    descripcion: "Cómo construir tu marca personal, posicionarte como experto en tu industria, crear contenido de autoridad y atraer oportunidades profesionales. Nivel L1.",
    facultad: "MKT",
    nivel: "L1",
    color: "#c026d3",
    modulos: [
      { titulo: "Fundamentos de marca personal", lecciones: [
        { titulo: "Qué es el personal branding", archivo: "L001.html" },
        { titulo: "Definir tu identidad profesional", archivo: "L002.html" },
        { titulo: "Tu propuesta de valor personal", archivo: "L003.html" },
        { titulo: "Historia y propósito de tu marca", archivo: "L004.html" },
        { titulo: "Coherencia visual y verbal", archivo: "L005.html" }
      ]},
      { titulo: "Contenido de autoridad", lecciones: [
        { titulo: "Elegir tus temas de autoridad", archivo: "L006.html" },
        { titulo: "Crear contenido que enseñe y valore", archivo: "L007.html" },
        { titulo: "Publicar en LinkedIn y redes profesionales", archivo: "L008.html" },
        { titulo: "Escribir artículos y posts de opinión", archivo: "L009.html" },
        { titulo: "Hablar en eventos y podcasts", archivo: "L010.html" }
      ]},
      { titulo: "Crear autoridad", lecciones: [
        { titulo: "Testimonios y casos de éxito", archivo: "L011.html" },
        { titulo: "Certificaciones y credenciales", archivo: "L012.html" },
        { titulo: "Colaboraciones con otros expertos", archivo: "L013.html" },
        { titulo: "Mantener y hacer crecer tu marca", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-003: Redes Sociales para Negocios (L1-L2)
  // ------------------------------------------------------------
  {
    id: "mkt-003",
    cursoId: "MKT-003",
    titulo: "Redes Sociales para Negocios",
    descripcion: "Cómo usar redes sociales para promover tu negocio o servicios freelance, crear contenido que conecte y convertir seguidores en clientes. Nivel L1-L2.",
    facultad: "MKT",
    nivel: "L1-L2",
    color: "#c026d3",
    modulos: [
      { titulo: "Estrategia en redes sociales", lecciones: [
        { titulo: "Elegir las redes sociales correctas", archivo: "L001.html" },
        { titulo: "Definir tu voz y tono en redes", archivo: "L002.html" },
        { titulo: "Calendario de contenido", archivo: "L003.html" },
        { titulo: "Frecuencia y horarios de publicación", archivo: "L004.html" },
        { titulo: "Medir resultados en redes", archivo: "L005.html" }
      ]},
      { titulo: "Contenido que conecta", lecciones: [
        { titulo: "Tipos de contenido para redes", archivo: "L006.html" },
        { titulo: "Crear imágenes y videos sencillos", archivo: "L007.html" },
        { titulo: "Escribir textos que vendan", archivo: "L008.html" },
        { titulo: "Usar historias y reels efectivamente", archivo: "L009.html" },
        { titulo: "Interactuar con tu comunidad", archivo: "L010.html" }
      ]},
      { titulo: "Convertir seguidores en clientes", lecciones: [
        { titulo: "Llamados a la acción en redes", archivo: "L011.html" },
        { titulo: "Dirigir tráfico a tu sitio web", archivo: "L012.html" },
        { titulo: "Vender directamente por redes sociales", archivo: "L013.html" },
        { titulo: "Publicidad en redes sociales básica", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-004: Marketing de Contenidos (L2)
  // ------------------------------------------------------------
  {
    id: "mkt-004",
    cursoId: "MKT-004",
    titulo: "Marketing de Contenidos",
    descripcion: "Cómo crear una estrategia de contenidos, producir artículos, videos y otros formatos que atraigan clientes y posicionen tu marca. Nivel L2.",
    facultad: "MKT",
    nivel: "L2",
    color: "#c026d3",
    modulos: [
      { titulo: "Estrategia de contenidos", lecciones: [
        { titulo: "Qué es el marketing de contenidos", archivo: "L001.html" },
        { titulo: "Definir tu audiencia de contenidos", archivo: "L002.html" },
        { titulo: "Temas y pilares de contenido", archivo: "L003.html" },
        { titulo: "Formatos de contenido (texto, video, audio)", archivo: "L004.html" },
        { titulo: "Calendario editorial", archivo: "L005.html" }
      ]},
      { titulo: "Crear contenido", lecciones: [
        { titulo: "Escribir artículos de blog", archivo: "L006.html" },
        { titulo: "Crear videos para YouTube y redes", archivo: "L007.html" },
        { titulo: "Podcasts y contenido de audio", archivo: "L008.html" },
        { titulo: "Infografías y contenido visual", archivo: "L009.html" },
        { titulo: "Reutilizar contenido en múltiples formatos", archivo: "L010.html" }
      ]},
      { titulo: "Distribuir y medir", lecciones: [
        { titulo: "Distribuir contenido en canales", archivo: "L011.html" },
        { titulo: "SEO para contenidos", archivo: "L012.html" },
        { titulo: "Métricas de contenido (tráfico, engagement)", archivo: "L013.html" },
        { titulo: "Mejorar basado en datos", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-005: Publicidad Digital (L2)
  // ------------------------------------------------------------
  {
    id: "mkt-005",
    cursoId: "MKT-005",
    titulo: "Publicidad Digital",
    descripcion: "Cómo crear y gestionar campañas publicitarias en Google Ads, Meta Ads y otras plataformas, con presupuesto eficiente y medición de ROI. Nivel L2.",
    facultad: "MKT",
    nivel: "L2",
    color: "#c026d3",
    modulos: [
      { titulo: "Fundamentos de publicidad digital", lecciones: [
        { titulo: "Qué es la publicidad digital (PPC)", archivo: "L001.html" },
        { titulo: "Google Ads vs Meta Ads", archivo: "L002.html" },
        { titulo: "Definir objetivos de campaña", archivo: "L003.html" },
        { titulo: "Presupuesto y pujas", archivo: "L004.html" },
        { titulo: "Segmentación de audiencia", archivo: "L005.html" }
      ]},
      { titulo: "Crear campañas", lecciones: [
        { titulo: "Crear anuncios de búsqueda (search ads)", archivo: "L006.html" },
        { titulo: "Anuncios en redes sociales", archivo: "L007.html" },
        { titulo: "Anuncios de display y remarketing", archivo: "L008.html" },
        { titulo: "Escribir copy de anuncios efectivo", archivo: "L009.html" },
        { titulo: "Diseño creativo para anuncios", archivo: "L010.html" }
      ]},
      { titulo: "Medir y optimizar", lecciones: [
        { titulo: "Métricas de publicidad (CTR, CPC, CPA)", archivo: "L011.html" },
        { titulo: "Retorno de inversión publicitaria (ROAS)", archivo: "L012.html" },
        { titulo: "Pruebas A/B de anuncios", archivo: "L013.html" },
        { titulo: "Optimizar campañas en curso", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-006: Email Marketing (L2-L3)
  // ------------------------------------------------------------
  {
    id: "mkt-006",
    cursoId: "MKT-006",
    titulo: "Email Marketing",
    descripcion: "Cómo construir una lista de correos, crear campañas de email que vendan, automatizar secuencias y medir el desempeño del email marketing. Nivel L2-L3.",
    facultad: "MKT",
    nivel: "L2-L3",
    color: "#c026d3",
    modulos: [
      { titulo: "Construir tu lista", lecciones: [
        { titulo: "Por qué el email marketing sigue vigente", archivo: "L001.html" },
        { titulo: "Crear imanes de clientes (lead magnets)", archivo: "L002.html" },
        { titulo: "Formularios de captura de emails", archivo: "L003.html" },
        { titulo: "Cumplir con normativas de privacidad", archivo: "L004.html" },
        { titulo: "Mantener la lista limpia y activa", archivo: "L005.html" }
      ]},
      { titulo: "Crear campañas de email", lecciones: [
        { titulo: "Tipos de emails (newsletter, promocional, transaccional)", archivo: "L006.html" },
        { titulo: "Escribir asuntos que se abran", archivo: "L007.html" },
        { titulo: "Diseño de emails que conviertan", archivo: "L008.html" },
        { titulo: "Personalización y segmentación", archivo: "L009.html" },
        { titulo: "Llamados a la acción en emails", archivo: "L010.html" }
      ]},
      { titulo: "Automatización y medición", lecciones: [
        { titulo: "Secuencias de bienvenida automatizadas", archivo: "L011.html" },
        { titulo: "Email de carrito abandonado", archivo: "L012.html" },
        { titulo: "Métricas de email (abertura, clic, conversión)", archivo: "L013.html" },
        { titulo: "Mejorar tus campañas de email", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-007: SEO y SEM (L3)
  // ------------------------------------------------------------
  {
    id: "mkt-007",
    cursoId: "MKT-007",
    titulo: "SEO y SEM",
    descripcion: "Cómo posicionar tu sitio web en Google (SEO orgánico) y crear campañas de búsqueda pagada (SEM) para atraer clientes de forma constante. Nivel L3.",
    facultad: "MKT",
    nivel: "L3",
    color: "#c026d3",
    modulos: [
      { titulo: "SEO orgánico", lecciones: [
        { titulo: "Qué es el SEO y por qué importa", archivo: "L001.html" },
        { titulo: "Investigación de palabras clave", archivo: "L002.html" },
        { titulo: "SEO on-page (títulos, descripciones, contenido)", archivo: "L003.html" },
        { titulo: "SEO técnico básico", archivo: "L004.html" },
        { titulo: "SEO local para negocios físicos", archivo: "L005.html" }
      ]},
      { titulo: "SEM (búsqueda pagada)", lecciones: [
        { titulo: "Qué es el SEM", archivo: "L006.html" },
        { titulo: "Campañas de búsqueda en Google", archivo: "L007.html" },
        { titulo: "Grupos de anuncios y palabras clave", archivo: "L008.html" },
        { titulo: "Puntuación de calidad (Quality Score)", archivo: "L009.html" },
        { titulo: "Optimizar campañas de búsqueda", archivo: "L010.html" }
      ]},
      { titulo: "Integrar SEO y SEM", lecciones: [
        { titulo: "Cuándo usar SEO vs SEM", archivo: "L011.html" },
        { titulo: "Estrategia híbrida de búsqueda", archivo: "L012.html" },
        { titulo: "Medir resultados de búsqueda", archivo: "L013.html" },
        { titulo: "Roadmap de posicionamiento en buscadores", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-008: Analítica Web (L3)
  // ------------------------------------------------------------
  {
    id: "mkt-008",
    cursoId: "MKT-008",
    titulo: "Analítica Web",
    descripcion: "Cómo medir el desempeño de tu presencia digital, usar Google Analytics, interpretar datos y tomar decisiones basadas en datos para mejorar tus resultados. Nivel L3.",
    facultad: "MKT",
    nivel: "L3",
    color: "#c026d3",
    modulos: [
      { titulo: "Fundamentos de analítica", lecciones: [
        { titulo: "Qué es la analítica web", archivo: "L001.html" },
        { titulo: "Configurar Google Analytics", archivo: "L002.html" },
        { titulo: "Métricas clave (usuarios, sesiones, tasa de rebote)", archivo: "L003.html" },
        { titulo: "Definir KPIs para tu negocio", archivo: "L004.html" },
        { titulo: "Crear un dashboard de métricas", archivo: "L005.html" }
      ]},
      { titulo: "Analizar el comportamiento", lecciones: [
        { titulo: "Origen del tráfico de tu sitio", archivo: "L006.html" },
        { titulo: "Comportamiento de los usuarios en tu web", archivo: "L007.html" },
        { titulo: "Embudo de conversión en tu sitio", archivo: "L008.html" },
        { titulo: "Páginas de salida y puntos de fricción", archivo: "L009.html" },
        { titulo: "Segmentar a tu audiencia", archivo: "L010.html" }
      ]},
      { titulo: "Decisiones basadas en datos", lecciones: [
        { titulo: "Identificar oportunidades de mejora", archivo: "L011.html" },
        { titulo: "Probar cambios en tu sitio web", archivo: "L012.html" },
        { titulo: "Reportar resultados a clientes o socios", archivo: "L013.html" },
        { titulo: "Cultura de datos en tu negocio", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-009: Estrategia de Marca (L3-L4)
  // ------------------------------------------------------------
  {
    id: "mkt-009",
    cursoId: "MKT-009",
    titulo: "Estrategia de Marca",
    descripcion: "Cómo construir una marca sólida, definir su propósito, valores, personalidad y posicionamiento para destacar en un mercado competitivo. Nivel L3-L4.",
    facultad: "MKT",
    nivel: "L3-L4",
    color: "#c026d3",
    modulos: [
      { titulo: "Fundamentos de marca", lecciones: [
        { titulo: "Qué es una marca y qué no es", archivo: "L001.html" },
        { titulo: "Propósito y razón de ser de tu marca", archivo: "L002.html" },
        { titulo: "Valores de marca", archivo: "L003.html" },
        { titulo: "Personalidad y tono de voz", archivo: "L004.html" },
        { titulo: "Identidad visual (logo, colores, tipografía)", archivo: "L005.html" }
      ]},
      { titulo: "Posicionamiento de marca", lecciones: [
        { titulo: "Definir tu posición en el mercado", archivo: "L006.html" },
        { titulo: "Propuesta de valor única", archivo: "L007.html" },
        { titulo: "Diferenciación competitiva", archivo: "L008.html" },
        { titulo: "Arquitectura de marca", archivo: "L009.html" },
        { titulo: "Comunicar tu posicionamiento", archivo: "L010.html" }
      ]},
      { titulo: "Gestionar la marca", lecciones: [
        { titulo: "Guía de estilo de marca", archivo: "L011.html" },
        { titulo: "Coherencia en todos los puntos de contacto", archivo: "L012.html" },
        { titulo: "Gestionar la reputación de marca", archivo: "L013.html" },
        { titulo: "Evolucionar tu marca con el tiempo", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // MKT-010: Campañas Integradas (L4)
  // ------------------------------------------------------------
  {
    id: "mkt-010",
    cursoId: "MKT-010",
    titulo: "Campañas Integradas",
    descripcion: "Cómo planificar y ejecutar campañas de marketing que integren múltiples canales (digital, redes, email, publicidad) para lograr objetivos de negocio medibles. Nivel L4.",
    facultad: "MKT",
    nivel: "L4",
    color: "#c026d3",
    modulos: [
      { titulo: "Planificar campañas integradas", lecciones: [
        { titulo: "Qué es una campaña integrada", archivo: "L001.html" },
        { titulo: "Definir objetivos de campaña", archivo: "L002.html" },
        { titulo: "Estrategia multicanal", archivo: "L003.html" },
        { titulo: "Mensaje unificado en todos los canales", archivo: "L004.html" },
        { titulo: "Presupuesto y recursos de campaña", archivo: "L005.html" }
      ]},
      { titulo: "Ejecutar campañas", lecciones: [
        { titulo: "Calendario de campaña", archivo: "L006.html" },
        { titulo: "Contenido para cada canal", archivo: "L007.html" },
        { titulo: "Lanzamiento y activación", archivo: "L008.html" },
        { titulo: "Gestión durante la campaña", archivo: "L009.html" },
        { titulo: "Ajustes en tiempo real", archivo: "L010.html" }
      ]},
      { titulo: "Medir y optimizar", lecciones: [
        { titulo: "Métricas de campaña integrada", archivo: "L011.html" },
        { titulo: "Atribución de resultados por canal", archivo: "L012.html" },
        { titulo: "Informe final de campaña", archivo: "L013.html" },
        { titulo: "Aprender y aplicar a la siguiente campaña", archivo: "L014.html" }
      ]}
    ]
  }
];