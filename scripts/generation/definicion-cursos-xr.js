// ============================================================================
// Open Knowledge - Definición de cursos XR (10 cursos)
// Facultad: Realidad Extendida e Inmersiva | Color: #a21caf
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ REALIDAD EXTENDIDA E INMERSIVA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "xr-001",
    "cursoId": "XR-001",
    "titulo": "Introducción a la Realidad Extendida",
    "descripcion": "Fundamentos de realidad virtual, aumentada y mixta: hardware, software, conceptos básicos y desarrollo de experiencias inmersivas. Curso de nivel L0 para personas sin conocimientos previos de XR.",
    "facultad": "XR",
    "nivel": "L0-L1",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos XR", "lecciones": [
        { "titulo": "¿Qué es la Realidad Extendida?", "archivo": "L001.html" },
        { "titulo": "Realidad Virtual vs Aumentada vs Mixta", "archivo": "L002.html" },
        { "titulo": "Historia y evolución de XR", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Hardware XR", "lecciones": [
        { "titulo": "Gafas y visores de realidad virtual", "archivo": "L005.html" },
        { "titulo": "Dispositivos de realidad aumentada", "archivo": "L006.html" },
        { "titulo": "Controladores y sensores", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Software y Motores", "lecciones": [
        { "titulo": "Motores de desarrollo XR", "archivo": "L009.html" },
        { "titulo": "Unity y Unreal Engine para XR", "archivo": "L010.html" },
        { "titulo": "WebXR y desarrollo web inmersivo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Experiencia Inmersiva Básica", "lecciones": [
        { "titulo": "Diseño de experiencia de usuario inmersiva", "archivo": "L013.html" },
        { "titulo": "Tu primera escena XR", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "xr-002",
    "cursoId": "XR-002",
    "titulo": "Desarrollo con Unity para XR",
    "descripcion": "Desarrollo de experiencias inmersivas con Unity: configuración de proyectos XR, interacción con controladores, UI en espacio 3D y publicación para visores VR.",
    "facultad": "XR",
    "nivel": "L1",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Configuración XR en Unity", "lecciones": [
        { "titulo": "Instalación de Unity Hub y Unity", "archivo": "L001.html" },
        { "titulo": "Configuración de proyecto XR", "archivo": "L002.html" },
        { "titulo": "XR Interaction Toolkit", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Interacción con Controladores", "lecciones": [
        { "titulo": "Grab y manipulate objetos", "archivo": "L005.html" },
        { "titulo": "Teletransporte y movimiento", "archivo": "L006.html" },
        { "titulo": "UI en espacio 3D", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Entornos y Escenas", "lecciones": [
        { "titulo": "Creación de entornos 3D", "archivo": "L009.html" },
        { "titulo": "Iluminación y materiales", "archivo": "L010.html" },
        { "titulo": "Efectos de partículas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Publicación para Visores", "lecciones": [
        { "titulo": "Build para Meta Quest", "archivo": "L013.html" },
        { "titulo": "Optimización y despliegue", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-003",
    "cursoId": "XR-003",
    "titulo": "Realidad Aumentada con AR Foundation",
    "descripcion": "Desarrollo de aplicaciones de realidad aumentada con AR Foundation de Unity: detección de planos, seguimiento de imágenes, realidad aumentada móvil y experiencias AR interactivas.",
    "facultad": "XR",
    "nivel": "L1-L2",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "AR Foundation", "lecciones": [
        { "titulo": "Configuración de AR Foundation", "archivo": "L001.html" },
        { "titulo": "Detección de planos", "archivo": "L002.html" },
        { "titulo": "Seguimiento de imágenes", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Contenido Aumentado", "lecciones": [
        { "titulo": "Colocación de objetos en el mundo real", "archivo": "L005.html" },
        { "titulo": "Anclados espaciales", "archivo": "L006.html" },
        { "titulo": "Interacción con contenido AR", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "AR Móvil", "lecciones": [
        { "titulo": "Desarrollo para iOS y Android", "archivo": "L009.html" },
        { "titulo": "ARKit y ARCore", "archivo": "L010.html" },
        { "titulo": "Pruebas en dispositivo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto AR", "lecciones": [
        { "titulo": "Aplicación AR completa", "archivo": "L013.html" },
        { "titulo": "Publicación en tiendas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-004",
    "cursoId": "XR-004",
    "titulo": "WebXR y Experiencias Inmersivas en la Web",
    "descripcion": "Desarrollo de experiencias XR directamente en el navegador con WebXR, Three.js y A-Frame: realidad virtual y aumentada web sin instalación de aplicaciones.",
    "facultad": "XR",
    "nivel": "L2",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos de WebXR", "lecciones": [
        { "titulo": "¿Qué es WebXR?", "archivo": "L001.html" },
        { "titulo": "API WebXR Device", "archivo": "L002.html" },
        { "titulo": "Sesiones XR inmersivas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Three.js para XR", "lecciones": [
        { "titulo": "Escenas 3D con Three.js", "archivo": "L005.html" },
        { "titulo": "Geometrías y materiales", "archivo": "L006.html" },
        { "titulo": "Iluminación y sombras", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "A-Frame", "lecciones": [
        { "titulo": "Desarrollo declarativo con A-Frame", "archivo": "L009.html" },
        { "titulo": "Componentes y entidades", "archivo": "L010.html" },
        { "titulo": "Interactividad web XR", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Despliegue Web XR", "lecciones": [
        { "titulo": "Alojamiento de experiencias web XR", "archivo": "L013.html" },
        { "titulo": "Optimización para navegador", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-005",
    "cursoId": "XR-005",
    "titulo": "Diseño de Experiencias Inmersivas",
    "descripcion": "Diseño UX/UI para experiencias XR: principios de diseño inmersivo, comodidad del usuario, interacción natural, sonido espacial y accesibilidad en entornos virtuales.",
    "facultad": "XR",
    "nivel": "L2-L3",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Principios de Diseño XR", "lecciones": [
        { "titulo": "Diseño inmersivo vs tradicional", "archivo": "L001.html" },
        { "titulo": "Comodidad y náuseas por movimiento", "archivo": "L002.html" },
        { "titulo": "Presencia y sensación de inmersión", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Interacción Natural", "lecciones": [
        { "titulo": "Gestos y comandos de voz", "archivo": "L005.html" },
        { "titulo": "Interacción con las manos", "archivo": "L006.html" },
        { "titulo": "Retroalimentación háptica", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sonido Espacial", "lecciones": [
        { "titulo": "Audio 3D en XR", "archivo": "L009.html" },
        { "titulo": "Localización de sonido", "archivo": "L010.html" },
        { "titulo": "Diseño sonoro inmersivo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Accesibilidad XR", "lecciones": [
        { "titulo": "XR accesible para todos", "archivo": "L013.html" },
        { "titulo": "Pruebas de usabilidad inmersiva", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-006",
    "cursoId": "XR-006",
    "titulo": "Realidad Mixta y Entornos Híbridos",
    "descripcion": "Desarrollo de experiencias de realidad mixta con Microsoft HoloLens y Magic Leap: mapeo espacial, oclusión, anclados en el mundo real y colaboración mixta.",
    "facultad": "XR",
    "nivel": "L3",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Fundamentos de Realidad Mixta", "lecciones": [
        { "titulo": "MR vs VR vs AR", "archivo": "L001.html" },
        { "titulo": "Dispositivos de realidad mixta", "archivo": "L002.html" },
        { "titulo": "Mapeo espacial", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Oclusión e Interacción", "lecciones": [
        { "titulo": "Oclusión de objetos virtuales", "archivo": "L005.html" },
        { "titulo": "Anclados espaciales persistentes", "archivo": "L006.html" },
        { "titulo": "Interacción con objetos reales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "HoloLens y Magic Leap", "lecciones": [
        { "titulo": "Desarrollo para HoloLens", "archivo": "L009.html" },
        { "titulo": "Desarrollo para Magic Leap", "archivo": "L010.html" },
        { "titulo": "Pruebas en dispositivo MR", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Colaboración Mixta", "lecciones": [
        { "titulo": "Experiencias multiusuario MR", "archivo": "L013.html" },
        { "titulo": "Proyecto de realidad mixta", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-007",
    "cursoId": "XR-007",
    "titulo": "Simulación y Entrenamiento con XR",
    "descripcion": "Aplicación de XR en simulación y entrenamiento: simuladores industriales, entrenamiento médico, seguridad laboral y experiencias educativas inmersivas.",
    "facultad": "XR",
    "nivel": "L3",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Simulación con XR", "lecciones": [
        { "titulo": "Tipos de simulación inmersiva", "archivo": "L001.html" },
        { "titulo": "Simuladores industriales", "archivo": "L002.html" },
        { "titulo": "Entrenamiento de procedimientos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Entrenamiento Médico", "lecciones": [
        { "titulo": "Simulación quirúrgica", "archivo": "L005.html" },
        { "titulo": "Anatomía en realidad virtual", "archivo": "L006.html" },
        { "titulo": "Entrenamiento de emergencias médicas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Seguridad y Riesgos", "lecciones": [
        { "titulo": "Entrenamiento en seguridad laboral", "archivo": "L009.html" },
        { "titulo": "Simulación de emergencias", "archivo": "L010.html" },
        { "titulo": "Evaluación de riesgos inmersiva", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Simulación", "lecciones": [
        { "titulo": "Simulador de entrenamiento", "archivo": "L013.html" },
        { "titulo": "Validación y métricas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-008",
    "cursoId": "XR-008",
    "titulo": "Arte y Narrativa Inmersiva",
    "descripcion": "Creación de experiencias artísticas y narrativas en realidad virtual: storytelling inmersivo, arte digital en 3D, instalaciones interactivas y exposiciones virtuales.",
    "facultad": "XR",
    "nivel": "L3-L4",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Narrativa Inmersiva", "lecciones": [
        { "titulo": "Storytelling en realidad virtual", "archivo": "L001.html" },
        { "titulo": "Estructura narrativa XR", "archivo": "L002.html" },
        { "titulo": "Personajes y entornos narrativos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Arte Digital en 3D", "lecciones": [
        { "titulo": "Escultura digital en VR", "archivo": "L005.html" },
        { "titulo": "Pintura inmersiva", "archivo": "L006.html" },
        { "titulo": "Instalaciones interactivas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Exposiciones Virtuales", "lecciones": [
        { "titulo": "Galerías de arte virtuales", "archivo": "L009.html" },
        { "titulo": "Curaduría inmersiva", "archivo": "L010.html" },
        { "titulo": "Experiencias multiusuario", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Artístico XR", "lecciones": [
        { "titulo": "Obra de arte inmersiva", "archivo": "L013.html" },
        { "titulo": "Exposición virtual final", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-009",
    "cursoId": "XR-009",
    "titulo": "Optimización y Rendimiento XR",
    "descripcion": "Optimización de experiencias XR para distintos dispositivos: reducción de latencia, tasa de frames, optimización de modelos 3D, compresión de texturas y rendimiento en visores autónomos.",
    "facultad": "XR",
    "nivel": "L3-L4",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Rendimiento en XR", "lecciones": [
        { "titulo": "Latencia y tasa de frames", "archivo": "L001.html" },
        { "titulo": "Métricas de rendimiento XR", "archivo": "L002.html" },
        { "titulo": "Optimización de CPU y GPU", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Optimización de Activos 3D", "lecciones": [
        { "titulo": "Reducción de polígonos", "archivo": "L005.html" },
        { "titulo": "Compresión de texturas", "archivo": "L006.html" },
        { "titulo": "LOD y culling", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Visores Autónomos", "lecciones": [
        { "titulo": "Optimización para Quest y Pico", "archivo": "L009.html" },
        { "titulo": "Gestión de memoria en XR", "archivo": "L010.html" },
        { "titulo": "Pruebas de rendimiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Despliegue Optimizado", "lecciones": [
        { "titulo": "Build y distribución optimizada", "archivo": "L013.html" },
        { "titulo": "Monitoreo en producción", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "xr-010",
    "cursoId": "XR-010",
    "titulo": "Proyecto de Realidad Extendida",
    "descripcion": "Desarrollo de un proyecto integral de realidad extendida: definición del concepto, diseño, desarrollo, pruebas con usuarios y lanzamiento de una experiencia inmersiva completa.",
    "facultad": "XR",
    "nivel": "L4",
    "color": "#a21caf",
    "modulos": [
      { "titulo": "Definición del Proyecto XR", "lecciones": [
        { "titulo": "Planteamiento del proyecto inmersivo", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances XR", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo y cronograma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño y Prototipado", "lecciones": [
        { "titulo": "Diseño de experiencia inmersiva", "archivo": "L005.html" },
        { "titulo": "Prototipado de interacción", "archivo": "L006.html" },
        { "titulo": "Iteración de diseño", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Desarrollo e Implementación", "lecciones": [
        { "titulo": "Desarrollo de la experiencia XR", "archivo": "L009.html" },
        { "titulo": "Integración de activos", "archivo": "L010.html" },
        { "titulo": "Pruebas con usuarios", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Lanzamiento y Documentación", "lecciones": [
        { "titulo": "Lanzamiento de la experiencia XR", "archivo": "L013.html" },
        { "titulo": "Documentación y presentación final", "archivo": "L014.html" }
      ]}
    ]
  }
];
