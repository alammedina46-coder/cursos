// ============================================================================
// Open Knowledge - Definición de cursos DIG (10 cursos)
// Facultad: Arte Digital y Multimedia | Color: #a21caf
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ ARTE DIGITAL Y MULTIMEDIA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "dig-001",
    "cursoId": "DIG-001",
    "titulo": "Introducción al Arte Digital",
    "descripcion": "Fundamentos del arte digital: herramientas, técnicas, composición, color, iluminación y creación de contenido visual digital.",
    "facultad": "DIG",
    "nivel": "L0-L1",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos del Arte Digital", "lecciones": [
        { "titulo": "¿Qué es el arte digital?", "archivo": "L001.html" },
        { "titulo": "Herramientas y software de creación digital", "archivo": "L002.html" },
        { "titulo": "Composición visual y diseño", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Dibujo y Ilustración Digital", "lecciones": [
        { "titulo": "Técnicas de dibujo digital", "archivo": "L005.html" },
        { "titulo": "Capas, pinceles y herramientas", "archivo": "L006.html" },
        { "titulo": "Ilustración de personajes y escenas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Color y Textura Digital", "lecciones": [
        { "titulo": "Teoría del color en medios digitales", "archivo": "L009.html" },
        { "titulo": "Creación y aplicación de texturas", "archivo": "L010.html" },
        { "titulo": "Iluminación y sombreado digital", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Final Digital", "lecciones": [
        { "titulo": "Planificación de proyecto artístico", "archivo": "L013.html" },
        { "titulo": "Creación y presentación de obra digital", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "dig-002",
    "cursoId": "DIG-002",
    "titulo": "Edición de Video",
    "descripcion": "Técnicas de edición de video: corte, montaje, efectos, corrección de color, sonido y exportación para diferentes plataformas.",
    "facultad": "DIG",
    "nivel": "L1",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos de Edición de Video", "lecciones": [
        { "titulo": "Introducción a la edición de video", "archivo": "L001.html" },
        { "titulo": "Formatos de video y codecs", "archivo": "L002.html" },
        { "titulo": "Flujo de trabajo de postproducción", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Corte y Montaje", "lecciones": [
        { "titulo": "Técnicas de corte y ensamble", "archivo": "L005.html" },
        { "titulo": "Narrativa visual y ritmo", "archivo": "L006.html" },
        { "titulo": "Transiciones y efectos de corte", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Corrección de Color y Sonido", "lecciones": [
        { "titulo": "Corrección y grading de color", "archivo": "L009.html" },
        { "titulo": "Edición y mezcla de audio", "archivo": "L010.html" },
        { "titulo": "Efectos de sonido y música", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Exportación y Distribución", "lecciones": [
        { "titulo": "Exportación para diferentes plataformas", "archivo": "L013.html" },
        { "titulo": "Proyecto: Video editado completo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-003",
    "cursoId": "DIG-003",
    "titulo": "Animación 2D y 3D",
    "descripcion": "Principios de animación, técnicas 2D y 3D, modelado, rigging, animación de personajes y renderizado.",
    "facultad": "DIG",
    "nivel": "L1-L2",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Principios de Animación", "lecciones": [
        { "titulo": "Los 12 principios de la animación", "archivo": "L001.html" },
        { "titulo": "Timing y espaciamiento", "archivo": "L002.html" },
        { "titulo": "Poses clave y entrecados", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Animación 2D", "lecciones": [
        { "titulo": "Técnicas de animación tradicional digital", "archivo": "L005.html" },
        { "titulo": "Rigging 2D y animación por marioneta", "archivo": "L006.html" },
        { "titulo": "Animación de personajes 2D", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Animación 3D", "lecciones": [
        { "titulo": "Modelado básico 3D", "archivo": "L009.html" },
        { "titulo": "Rigging y skinning 3D", "archivo": "L010.html" },
        { "titulo": "Animación de personajes 3D", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Renderizado y Proyecto", "lecciones": [
        { "titulo": "Renderizado y postproducción", "archivo": "L013.html" },
        { "titulo": "Proyecto: Animación corta", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-004",
    "cursoId": "DIG-004",
    "titulo": "Diseño de Sonido",
    "descripcion": "Creación y manipulación de audio para medios digitales: grabación, edición, efectos, mezcla y diseño sonoro para video y juegos.",
    "facultad": "DIG",
    "nivel": "L2",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos del Sonido", "lecciones": [
        { "titulo": "Física del sonido y acústica básica", "archivo": "L001.html" },
        { "titulo": "Micrófonos y técnicas de grabación", "archivo": "L002.html" },
        { "titulo": "Estudio de grabación y DAW", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Edición y Efectos de Sonido", "lecciones": [
        { "titulo": "Edición de audio y limpieza", "archivo": "L005.html" },
        { "titulo": "Creación de efectos de sonido (Foley)", "archivo": "L006.html" },
        { "titulo": "Bibliotecas de sonido y síntesis", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Diseño Sonoro para Medios", "lecciones": [
        { "titulo": "Sonido para video y cine", "archivo": "L009.html" },
        { "titulo": "Sonido para videojuegos", "archivo": "L010.html" },
        { "titulo": "Mezcla y masterización", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Sonido", "lecciones": [
        { "titulo": "Diseño sonoro completo de una escena", "archivo": "L013.html" },
        { "titulo": "Proyecto: Bandeja de sonido original", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-005",
    "cursoId": "DIG-005",
    "titulo": "Gráficos en Movimiento (Motion Graphics)",
    "descripcion": "Creación de gráficos animados, tipografía cinética, efectos visuales y contenido animado para medios digitales.",
    "facultad": "DIG",
    "nivel": "L2-L3",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos de Motion Graphics", "lecciones": [
        { "titulo": "¿Qué son los gráficos en movimiento?", "archivo": "L001.html" },
        { "titulo": "Principios de animación aplicados", "archivo": "L002.html" },
        { "titulo": "Flujo de trabajo en motion graphics", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Tipografía Cinética", "lecciones": [
        { "titulo": "Animación de texto y tipografía", "archivo": "L005.html" },
        { "titulo": "Jerarquía visual en movimiento", "archivo": "L006.html" },
        { "titulo": "Sincronización con audio", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Efectos Visuales y Composición", "lecciones": [
        { "titulo": "Efectos visuales básicos (VFX)", "archivo": "L009.html" },
        { "titulo": "Composición y capas", "archivo": "L010.html" },
        { "titulo": "Máscaras y tracking", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Motion Graphics", "lecciones": [
        { "titulo": "Planificación de proyecto animado", "archivo": "L013.html" },
        { "titulo": "Pieza de motion graphics final", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-006",
    "cursoId": "DIG-006",
    "titulo": "Arte para Videojuegos",
    "descripcion": "Creación de activos visuales para videojuegos: personajes, entornos, UI, sprites, modelado bajo polígonos y texturizado.",
    "facultad": "DIG",
    "nivel": "L3",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Arte Conceptual para Juegos", "lecciones": [
        { "titulo": "Diseño de conceptos artísticos", "archivo": "L001.html" },
        { "titulo": "Referencias y moodboards", "archivo": "L002.html" },
        { "titulo": "Bocetos y arte preliminar", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Modelado y Texturizado", "lecciones": [
        { "titulo": "Modelado de bajo polígono", "archivo": "L005.html" },
        { "titulo": "Desplegado UV y texturizado", "archivo": "L006.html" },
        { "titulo": "Pintura de texturas y materiales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Entornos y Activos", "lecciones": [
        { "titulo": "Creación de entornos y escenarios", "archivo": "L009.html" },
        { "titulo": "Diseño de personajes y criaturas", "archivo": "L010.html" },
        { "titulo": "Interfaz de usuario (UI) para juegos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Integración en Motor", "lecciones": [
        { "titulo": "Exportación e importación a motores", "archivo": "L013.html" },
        { "titulo": "Proyecto: Activo para videojuego", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-007",
    "cursoId": "DIG-007",
    "titulo": "Fotografía Digital y Edición",
    "descripcion": "Fotografía con cámara digital, composición, iluminación, edición digital, retoque y flujo de trabajo fotográfico.",
    "facultad": "DIG",
    "nivel": "L3",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fotografía Digital", "lecciones": [
        { "titulo": "Cámara digital y exposición", "archivo": "L001.html" },
        { "titulo": "Composición fotográfica", "archivo": "L002.html" },
        { "titulo": "Iluminación natural y artificial", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Edición y Retoque Digital", "lecciones": [
        { "titulo": "Flujo de trabajo de edición", "archivo": "L005.html" },
        { "titulo": "Corrección de color y exposición", "archivo": "L006.html" },
        { "titulo": "Retoque de piel y objetos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Fotografía Creativa", "lecciones": [
        { "titulo": "Fotografía de retrato y paisaje", "archivo": "L009.html" },
        { "titulo": "Fotografía de producto y estudio", "archivo": "L010.html" },
        { "titulo": "Fotografía callejera y documental", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Portafolio Fotográfico", "lecciones": [
        { "titulo": "Selección y curaduría de imágenes", "archivo": "L013.html" },
        { "titulo": "Proyecto: Portafolio fotográfico digital", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-008",
    "cursoId": "DIG-008",
    "titulo": "Realidad Virtual y Aumentada",
    "descripcion": "Creación de experiencias inmersivas: realidad virtual, realidad aumentada, modelado 3D para RV/RA y diseño de interacción.",
    "facultad": "DIG",
    "nivel": "L3-L4",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos de RV y RA", "lecciones": [
        { "titulo": "Introducción a la realidad virtual y aumentada", "archivo": "L001.html" },
        { "titulo": "Hardware y dispositivos inmersivos", "archivo": "L002.html" },
        { "titulo": "Diferencias entre RV, RA y RM", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño de Experiencias Inmersivas", "lecciones": [
        { "titulo": "Diseño de interacción en RV/RA", "archivo": "L005.html" },
        { "titulo": "Navegación y movimiento inmersivo", "archivo": "L006.html" },
        { "titulo": "Interfaz de usuario inmersiva", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Creación de Contenido 3D para Inmersión", "lecciones": [
        { "titulo": "Modelado 3D optimizado para RV/RA", "archivo": "L009.html" },
        { "titulo": "Texturas y materiales para inmersión", "archivo": "L010.html" },
        { "titulo": "Iluminación en entornos inmersivos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Inmersivo", "lecciones": [
        { "titulo": "Desarrollo de experiencia RV/RA", "archivo": "L013.html" },
        { "titulo": "Proyecto: Experiencia inmersiva final", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "dig-009",
    "cursoId": "DIG-009",
    "titulo": "Proyecto Multimedia Integrador",
    "descripcion": "Desarrollo de un proyecto multimedia completo: video, audio, animación, gráficos y distribución en plataformas digitales.",
    "facultad": "DIG",
    "nivel": "L3-L4",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Planificación Multimedia", "lecciones": [
        { "titulo": "Concepto y guion multimedia", "archivo": "L001.html" },
        { "titulo": "Storyboard y preproducción", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Producción de Contenido", "lecciones": [
        { "titulo": "Grabación de video y audio", "archivo": "L004.html" },
        { "titulo": "Creación de gráficos y animaciones", "archivo": "L005.html" },
        { "titulo": "Diseño sonoro y música", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Postproducción y Distribución", "lecciones": [
        { "titulo": "Edición y ensamblaje final", "archivo": "L008.html" },
        { "titulo": "Exportación para plataformas digitales", "archivo": "L009.html" },
        { "titulo": "Distribución y promoción", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación del Proyecto", "lecciones": [
        { "titulo": "Pieza multimedia final", "archivo": "L012.html" },
        { "titulo": "Proyecto: Presentación multimedia", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "dig-010",
    "cursoId": "DIG-010",
    "titulo": "Tesis de Arte Digital",
    "descripcion": "Trabajo de investigación de nivel superior en arte digital: creación artística, marco teórico, metodología y defensa ante jurado.",
    "facultad": "DIG",
    "nivel": "L4",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Propuesta Artística", "lecciones": [
        { "titulo": "Problema artístico y de investigación", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica en arte digital", "archivo": "L004.html" },
        { "titulo": "Metodología de creación artística", "archivo": "L005.html" },
        { "titulo": "Desarrollo de la obra artística", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Documentación y Exposición", "lecciones": [
        { "titulo": "Documentación del proceso creativo", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones artísticas", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis de arte digital", "archivo": "L013.html" }
      ]}
    ]
  }
];