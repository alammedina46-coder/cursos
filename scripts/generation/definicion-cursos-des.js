// ============================================================================
// Open Knowledge - Definición de cursos DES faltantes (15 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ DISEÑO — 15 cursos ============

  {
    "id": "des-004",
    "cursoId": "DES-004",
    "titulo": "Diseño gráfico",
    "descripcion": "Diseño de piezas gráficas, carteles, flyers, logos, identidad visual básica, composición, uso de imágenes, herramientas de diseño gráfico.",
    "facultad": "DES",
    "nivel": "L1-L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Piezas gráficas", "lecciones": [
        { "titulo": "Carteles y flyers", "archivo": "L001.html" },
        { "titulo": "Logos básicos", "archivo": "L002.html" },
        { "titulo": "Identidad visual básica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Composición", "lecciones": [
        { "titulo": "Regla de tercios", "archivo": "L005.html" },
        { "titulo": "Equilibrio y simetría", "archivo": "L006.html" },
        { "titulo": "Jerarquía visual", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Uso de imágenes", "lecciones": [
        { "titulo": "Selección de imágenes", "archivo": "L009.html" },
        { "titulo": "Edición básica de imágenes", "archivo": "L010.html" },
        { "titulo": "Composición con imágenes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Herramientas de diseño gráfico", "lecciones": [
        { "titulo": "Introducción a herramientas de diseño", "archivo": "L013.html" },
        { "titulo": "Trabajo con capas", "archivo": "L014.html" },
        { "titulo": "Exportación de archivos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Preparación para impresión y digital", "lecciones": [
        { "titulo": "Preparación para impresión", "archivo": "L017.html" },
        { "titulo": "Preparación para digital", "archivo": "L018.html" },
        { "titulo": "Formatos de archivo", "archivo": "L019.html" },
        { "titulo": "Proyecto: Identidad visual para un emprendimiento", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "des-005",
    "cursoId": "DES-005",
    "titulo": "Diseño editorial",
    "descripcion": "Diseño de publicaciones, libros, revistas, periódicos, diseño de página, cuadrículas, tipografía editorial, flujo de trabajo editorial, preparación para impresión.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Diseño de publicaciones", "lecciones": [
        { "titulo": "Libros y revistas", "archivo": "L001.html" },
        { "titulo": "Periódicos y boletines", "archivo": "L002.html" },
        { "titulo": "Estructura de publicaciones", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cuadrículas", "lecciones": [
        { "titulo": "Sistemas de cuadrícula", "archivo": "L005.html" },
        { "titulo": "Columnas y márgenes", "archivo": "L006.html" },
        { "titulo": "Aplicación de cuadrículas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Tipografía editorial", "lecciones": [
        { "titulo": "Tipografía para publicaciones", "archivo": "L009.html" },
        { "titulo": "Jerarquía tipográfica editorial", "archivo": "L010.html" },
        { "titulo": "Combinación de fuentes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Flujo de trabajo editorial", "lecciones": [
        { "titulo": "Proceso editorial", "archivo": "L013.html" },
        { "titulo": "Colaboración en diseño editorial", "archivo": "L014.html" },
        { "titulo": "Control de versiones", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Preparación para impresión", "lecciones": [
        { "titulo": "Archivos para imprenta", "archivo": "L017.html" },
        { "titulo": "Color de impresión", "archivo": "L018.html" },
        { "titulo": "Acabados y encuadernación", "archivo": "L019.html" },
        { "titulo": "Proyecto: Diseño de una revista", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "des-006",
    "cursoId": "DES-006",
    "titulo": "Diseño de identidad visual",
    "descripcion": "Identidad de marca, manual de marca, logo, sistemas visuales, aplicaciones de marca, desarrollo de marca, gestión de activos visuales.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Identidad de marca", "lecciones": [
        { "titulo": "Concepto de marca", "archivo": "L001.html" },
        { "titulo": "Valores y personalidad de marca", "archivo": "L002.html" },
        { "titulo": "Posicionamiento de marca", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Manual de marca", "lecciones": [
        { "titulo": "Contenido del manual", "archivo": "L005.html" },
        { "titulo": "Uso del logo", "archivo": "L006.html" },
        { "titulo": "Paleta y tipografía", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Logo", "lecciones": [
        { "titulo": "Diseño de logos", "archivo": "L009.html" },
        { "titulo": "Tipos de logos", "archivo": "L010.html" },
        { "titulo": "Versiones del logo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistemas visuales", "lecciones": [
        { "titulo": "Sistemas visuales coherentes", "archivo": "L013.html" },
        { "titulo": "Aplicación en diferentes medios", "archivo": "L014.html" },
        { "titulo": "Coherencia visual", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Aplicaciones de marca", "lecciones": [
        { "titulo": "Papelería corporativa", "archivo": "L017.html" },
        { "titulo": "Señalización y aplicaciones", "archivo": "L018.html" },
        { "titulo": "Merchandising", "archivo": "L019.html" },
        { "titulo": "Proyecto: Manual de marca completo", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "des-007",
    "cursoId": "DES-007",
    "titulo": "Diseño web",
    "descripcion": "Diseño de interfaces web, usabilidad web, navegación, wireframes, mockups, diseño responsivo, herramientas de diseño web.",
    "facultad": "DES",
    "nivel": "L1-L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Interfaces web", "lecciones": [
        { "titulo": "Diseño de interfaces web", "archivo": "L001.html" },
        { "titulo": "Elementos de interfaz web", "archivo": "L002.html" },
        { "titulo": "Patrones de interfaz web", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Usabilidad web", "lecciones": [
        { "titulo": "Principios de usabilidad", "archivo": "L005.html" },
        { "titulo": "Accesibilidad básica", "archivo": "L006.html" },
        { "titulo": "Pruebas de usabilidad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Navegación", "lecciones": [
        { "titulo": "Sistemas de navegación", "archivo": "L009.html" },
        { "titulo": "Menús y navegación", "archivo": "L010.html" },
        { "titulo": "Breadcrumbs y búsqueda", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Wireframes y mockups", "lecciones": [
        { "titulo": "Wireframes de baja fidelidad", "archivo": "L013.html" },
        { "titulo": "Mockups de alta fidelidad", "archivo": "L014.html" },
        { "titulo": "Herramientas de wireframing", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Diseño responsivo", "lecciones": [
        { "titulo": "Diseño responsivo", "archivo": "L017.html" },
        { "titulo": "Breakpoints", "archivo": "L018.html" },
        { "titulo": "Adaptación de contenido", "archivo": "L019.html" },
        { "titulo": "Proyecto: Diseño de un sitio web completo", "archivo": "L020.html" }
      ]},
      { "titulo": "Herramientas de diseño web", "lecciones": [
        { "titulo": "Figma para web", "archivo": "L021.html" },
        { "titulo": "Adobe XD y alternativas", "archivo": "L022.html" },
        { "titulo": "Prototipado interactivo", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-008",
    "cursoId": "DES-008",
    "titulo": "UI/UX",
    "descripcion": "Experiencia de usuario, interfaz de usuario, investigación de usuarios, personas, journey maps, pruebas de usabilidad, diseño de interacción, arquitectura de información.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "UX y UI", "lecciones": [
        { "titulo": "Diferencia entre UX y UI", "archivo": "L001.html" },
        { "titulo": "Principios de UX", "archivo": "L002.html" },
        { "titulo": "Principios de UI", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Investigación de usuarios", "lecciones": [
        { "titulo": "Métodos de investigación", "archivo": "L005.html" },
        { "titulo": "Entrevistas de usuarios", "archivo": "L006.html" },
        { "titulo": "Encuestas de usuarios", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Personas y journey maps", "lecciones": [
        { "titulo": "Creación de personas", "archivo": "L009.html" },
        { "titulo": "Journey maps", "archivo": "L010.html" },
        { "titulo": "Empathy maps", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Pruebas de usabilidad", "lecciones": [
        { "titulo": "Planificación de pruebas", "archivo": "L013.html" },
        { "titulo": "Ejecución de pruebas", "archivo": "L014.html" },
        { "titulo": "Análisis de resultados", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Diseño de interacción", "lecciones": [
        { "titulo": "Principios de interacción", "archivo": "L017.html" },
        { "titulo": "Microinteracciones", "archivo": "L018.html" },
        { "titulo": "Feedback al usuario", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Arquitectura de información", "lecciones": [
        { "titulo": "Organización de información", "archivo": "L021.html" },
        { "titulo": "Etiquetado y navegación", "archivo": "L022.html" },
        { "titulo": "Búsqueda y filtrado", "archivo": "L023.html" },
        { "titulo": "Proyecto: Proyecto UX completo", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-009",
    "cursoId": "DES-009",
    "titulo": "Diseño de interfaces",
    "descripcion": "Diseño de sistemas de interfaz, componentes de UI, bibliotecas de componentes, guías de estilo, diseño de sistemas, patrones de interacción, microinteracciones.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Sistemas de interfaz", "lecciones": [
        { "titulo": "Sistemas de interfaz de usuario", "archivo": "L001.html" },
        { "titulo": "Diseño de pantallas", "archivo": "L002.html" },
        { "titulo": "Flujo de interfaces", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Componentes de UI", "lecciones": [
        { "titulo": "Botones y controles", "archivo": "L005.html" },
        { "titulo": "Formularios", "archivo": "L006.html" },
        { "titulo": "Tarjetas y listas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Bibliotecas de componentes", "lecciones": [
        { "titulo": "Creación de bibliotecas", "archivo": "L009.html" },
        { "titulo": "Componentes reutilizables", "archivo": "L010.html" },
        { "titulo": "Versionado de componentes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Guías de estilo", "lecciones": [
        { "titulo": "Creación de guías de estilo", "archivo": "L013.html" },
        { "titulo": "Documentación de UI", "archivo": "L014.html" },
        { "titulo": "Mantenimiento de guías", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Diseño de sistemas", "lecciones": [
        { "titulo": "Diseño de sistemas de diseño", "archivo": "L017.html" },
        { "titulo": "Escalabilidad de sistemas", "archivo": "L018.html" },
        { "titulo": "Integración con desarrollo", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Patrones de interacción", "lecciones": [
        { "titulo": "Patrones comunes de interacción", "archivo": "L021.html" },
        { "titulo": "Anti-patrones", "archivo": "L022.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L023.html" }
      ]},
      { "titulo": "Microinteracciones", "lecciones": [
        { "titulo": "Diseño de microinteracciones", "archivo": "L024.html" },
        { "titulo": "Feedback visual", "archivo": "L025.html" },
        { "titulo": "Animaciones sutiles", "archivo": "L026.html" },
        { "titulo": "Proyecto: Sistema de diseño para una aplicación", "archivo": "L027.html" }
      ]}
    ]
  },
  {
    "id": "des-010",
    "cursoId": "DES-010",
    "titulo": "Figma",
    "descripcion": "Figma como herramienta de diseño, frames, componentes, variantes, auto-layout, prototipado, colaboración en tiempo real, entrega a desarrollo (handoff).",
    "facultad": "DES",
    "nivel": "L1",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Figma básico", "lecciones": [
        { "titulo": "Introducción a Figma", "archivo": "L001.html" },
        { "titulo": "Interfaz de Figma", "archivo": "L002.html" },
        { "titulo": "Navegación en Figma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Frames y componentes", "lecciones": [
        { "titulo": "Frames y artboards", "archivo": "L005.html" },
        { "titulo": "Componentes básicos", "archivo": "L006.html" },
        { "titulo": "Instancias de componentes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Variantes", "lecciones": [
        { "titulo": "Creación de variantes", "archivo": "L009.html" },
        { "titulo": "Gestión de variantes", "archivo": "L010.html" },
        { "titulo": "Propiedades de variantes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Auto-layout", "lecciones": [
        { "titulo": "Auto-layout básico", "archivo": "L013.html" },
        { "titulo": "Anidamiento de auto-layout", "archivo": "L014.html" },
        { "titulo": "Responsive design con auto-layout", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Prototipado", "lecciones": [
        { "titulo": "Prototipos en Figma", "archivo": "L017.html" },
        { "titulo": "Interacciones de prototipo", "archivo": "L018.html" },
        { "titulo": "Compartir prototipos", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Colaboración y handoff", "lecciones": [
        { "titulo": "Colaboración en tiempo real", "archivo": "L021.html" },
        { "titulo": "Comentarios y revisión", "archivo": "L022.html" },
        { "titulo": "Handoff a desarrollo", "archivo": "L023.html" },
        { "titulo": "Proyecto: Prototipo de aplicación en Figma", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-011",
    "cursoId": "DES-011",
    "titulo": "Investigación de usuarios",
    "descripcion": "Métodos de investigación de usuarios, entrevistas, encuestas, pruebas de usabilidad, contextual inquiry, análisis de datos cualitativos, reporte de hallazgos de investigación.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Métodos de investigación", "lecciones": [
        { "titulo": "Métodos cualitativos y cuantitativos", "archivo": "L001.html" },
        { "titulo": "Selección de métodos", "archivo": "L002.html" },
        { "titulo": "Planificación de investigación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Entrevistas y encuestas", "lecciones": [
        { "titulo": "Entrevistas de usuarios", "archivo": "L005.html" },
        { "titulo": "Guías de entrevista", "archivo": "L006.html" },
        { "titulo": "Encuestas de usuarios", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Pruebas de usabilidad", "lecciones": [
        { "titulo": "Tipos de pruebas de usabilidad", "archivo": "L009.html" },
        { "titulo": "Ejecución de pruebas", "archivo": "L010.html" },
        { "titulo": "Análisis de pruebas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Contextual inquiry", "lecciones": [
        { "titulo": "Contextual inquiry", "archivo": "L013.html" },
        { "titulo": "Observación de usuarios", "archivo": "L014.html" },
        { "titulo": "Diarios de usuario", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Análisis de datos cualitativos", "lecciones": [
        { "titulo": "Análisis temático", "archivo": "L017.html" },
        { "titulo": "Codificación de datos", "archivo": "L018.html" },
        { "titulo": "Síntesis de hallazgos", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Reporte de hallazgos", "lecciones": [
        { "titulo": "Informes de investigación", "archivo": "L021.html" },
        { "titulo": "Presentación de hallazgos", "archivo": "L022.html" },
        { "titulo": "Recomendaciones de diseño", "archivo": "L023.html" },
        { "titulo": "Proyecto: Informe de investigación de usuarios", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-012",
    "cursoId": "DES-012",
    "titulo": "Diseño de productos",
    "descripcion": "Diseño de productos digitales, ciclo de vida del producto, diseño centrado en el usuario, validación de conceptos, prototipado de bajo y alta fidelidad, lanzamiento de producto.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Diseño de productos digitales", "lecciones": [
        { "titulo": "Productos digitales", "archivo": "L001.html" },
        { "titulo": "Ciclo de vida del producto", "archivo": "L002.html" },
        { "titulo": "Equipos de producto", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño centrado en el usuario", "lecciones": [
        { "titulo": "Diseño centrado en el usuario", "archivo": "L005.html" },
        { "titulo": "Necesidades de usuarios", "archivo": "L006.html" },
        { "titulo": "Validación con usuarios", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Validación de conceptos", "lecciones": [
        { "titulo": "Validación de conceptos", "archivo": "L009.html" },
        { "titulo": "Pruebas de concepto", "archivo": "L010.html" },
        { "titulo": "Iteración basada en feedback", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Prototipado de baja y alta fidelidad", "lecciones": [
        { "titulo": "Prototipos de baja fidelidad", "archivo": "L013.html" },
        { "titulo": "Prototipos de alta fidelidad", "archivo": "L014.html" },
        { "titulo": "Herramientas de prototipado", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Lanzamiento de producto", "lecciones": [
        { "titulo": "Planificación de lanzamiento", "archivo": "L017.html" },
        { "titulo": "Lanzamiento soft y hard", "archivo": "L018.html" },
        { "titulo": "Post-lanzamiento", "archivo": "L019.html" },
        { "titulo": "Proyecto: Diseño de un producto digital", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "des-013",
    "cursoId": "DES-013",
    "titulo": "Diseño de sistemas",
    "descripcion": "Sistemas de diseño, gobernanza de diseño, documentación de sistemas de diseño, adopción en organizaciones, evolución de sistemas de diseño, diseño a escala.",
    "facultad": "DES",
    "nivel": "L3",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Sistemas de diseño", "lecciones": [
        { "titulo": "Sistemas de diseño", "archivo": "L001.html" },
        { "titulo": "Componentes de sistemas", "archivo": "L002.html" },
        { "titulo": "Tokens de diseño", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Gobernanza de diseño", "lecciones": [
        { "titulo": "Gobernanza de diseño", "archivo": "L005.html" },
        { "titulo": "Roles y responsabilidades", "archivo": "L006.html" },
        { "titulo": "Procesos de aprobación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Documentación de sistemas de diseño", "lecciones": [
        { "titulo": "Documentación de componentes", "archivo": "L009.html" },
        { "titulo": "Guías de uso", "archivo": "L010.html" },
        { "titulo": "Mantenimiento de documentación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Adopción en organizaciones", "lecciones": [
        { "titulo": "Adopción de sistemas de diseño", "archivo": "L013.html" },
        { "titulo": "Capacitación de equipos", "archivo": "L014.html" },
        { "titulo": "Métricas de adopción", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Evolución de sistemas de diseño", "lecciones": [
        { "titulo": "Evolución de sistemas", "archivo": "L017.html" },
        { "titulo": "Versionado de sistemas", "archivo": "L018.html" },
        { "titulo": "Deprecación de componentes", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Diseño a escala", "lecciones": [
        { "titulo": "Diseño a escala", "archivo": "L021.html" },
        { "titulo": "Equipos grandes", "archivo": "L022.html" },
        { "titulo": "Múltiples productos", "archivo": "L023.html" },
        { "titulo": "Proyecto: Sistema de diseño organizacional", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-014",
    "cursoId": "DES-014",
    "titulo": "Diseño accesible",
    "descripcion": "Accesibilidad web, WCAG, diseño inclusivo, lectores de pantalla, navegación por teclado, contraste de color, texto alternativo, formularios accesibles.",
    "facultad": "DES",
    "nivel": "L1-L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Accesibilidad web y WCAG", "lecciones": [
        { "titulo": "Introducción a WCAG", "archivo": "L001.html" },
        { "titulo": "Principios POUR", "archivo": "L002.html" },
        { "titulo": "Niveles de conformidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño inclusivo", "lecciones": [
        { "titulo": "Diseño inclusivo", "archivo": "L005.html" },
        { "titulo": "Diversidad de usuarios", "archivo": "L006.html" },
        { "titulo": "Diseño para todos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Lectores de pantalla", "lecciones": [
        { "titulo": "Lectores de pantalla", "archivo": "L009.html" },
        { "titulo": "Navegación con lectores", "archivo": "L010.html" },
        { "titulo": "Compatibilidad con lectores", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Navegación por teclado", "lecciones": [
        { "titulo": "Navegación por teclado", "archivo": "L013.html" },
        { "titulo": "Orden de foco", "archivo": "L014.html" },
        { "titulo": "Indicadores de foco", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Contraste de color", "lecciones": [
        { "titulo": "Contraste de color", "archivo": "L017.html" },
        { "titulo": "Relaciones de contraste", "archivo": "L018.html" },
        { "titulo": "Herramientas de contraste", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Texto alternativo y formularios accesibles", "lecciones": [
        { "titulo": "Texto alternativo", "archivo": "L021.html" },
        { "titulo": "Formularios accesibles", "archivo": "L022.html" },
        { "titulo": "Errores y validación", "archivo": "L023.html" },
        { "titulo": "Proyecto: Auditoría de accesibilidad de un sitio web", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-016",
    "cursoId": "DES-016",
    "titulo": "Ilustración",
    "descripcion": "Dibujo a mano, ilustración digital, estilo personal, composición ilustrativa, uso de color en ilustración, herramientas de ilustración digital.",
    "facultad": "DES",
    "nivel": "L1",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Dibujo a mano", "lecciones": [
        { "titulo": "Dibujo a mano alzada", "archivo": "L001.html" },
        { "titulo": "Trazos y líneas", "archivo": "L002.html" },
        { "titulo": "Sombreado y texturas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Ilustración digital", "lecciones": [
        { "titulo": "Introducción a ilustración digital", "archivo": "L005.html" },
        { "titulo": "Tabletas y lápices digitales", "archivo": "L006.html" },
        { "titulo": "Software de ilustración", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estilo personal", "lecciones": [
        { "titulo": "Desarrollo de estilo", "archivo": "L009.html" },
        { "titulo": "Referencias e inspiración", "archivo": "L010.html" },
        { "titulo": "Coherencia de estilo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Composición ilustrativa", "lecciones": [
        { "titulo": "Composición en ilustración", "archivo": "L013.html" },
        { "titulo": "Encuadre y perspectiva", "archivo": "L014.html" },
        { "titulo": "Equilibrio ilustrativo", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Color en ilustración", "lecciones": [
        { "titulo": "Uso del color", "archivo": "L017.html" },
        { "titulo": "Paletas de color", "archivo": "L018.html" },
        { "titulo": "Iluminación y sombra", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Herramientas digitales", "lecciones": [
        { "titulo": "Herramientas de ilustración digital", "archivo": "L021.html" },
        { "titulo": "Pinceles y texturas", "archivo": "L022.html" },
        { "titulo": "Capas y máscaras", "archivo": "L023.html" },
        { "titulo": "Proyecto: Serie de ilustraciones para un cuento", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-017",
    "cursoId": "DES-017",
    "titulo": "Edición de video",
    "descripcion": "Edición de video, corte y ensamble, transición, efectos básicos, corrección de color, mezcla de audio, exportación para diferentes plataformas.",
    "facultad": "DES",
    "nivel": "L1",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Edición de video", "lecciones": [
        { "titulo": "Introducción a edición de video", "archivo": "L001.html" },
        { "titulo": "Software de edición", "archivo": "L002.html" },
        { "titulo": "Flujo de trabajo de edición", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Corte y ensamble", "lecciones": [
        { "titulo": "Corte básico", "archivo": "L005.html" },
        { "titulo": "Ensamble de escenas", "archivo": "L006.html" },
        { "titulo": "Ritmo y pacing", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Transiciones y efectos básicos", "lecciones": [
        { "titulo": "Transiciones", "archivo": "L009.html" },
        { "titulo": "Efectos básicos", "archivo": "L010.html" },
        { "titulo": "Títulos y texto", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Corrección de color", "lecciones": [
        { "titulo": "Corrección de color", "archivo": "L013.html" },
        { "titulo": "Balance de blancos", "archivo": "L014.html" },
        { "titulo": "Grados de color", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Mezcla de audio", "lecciones": [
        { "titulo": "Edición de audio", "archivo": "L017.html" },
        { "titulo": "Mezcla de audio", "archivo": "L018.html" },
        { "titulo": "Música y efectos de sonido", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Exportación para plataformas", "lecciones": [
        { "titulo": "Formatos de exportación", "archivo": "L021.html" },
        { "titulo": "Exportación para redes sociales", "archivo": "L022.html" },
        { "titulo": "Optimización para web", "archivo": "L023.html" },
        { "titulo": "Proyecto: Video promocional corto", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-018",
    "cursoId": "DES-018",
    "titulo": "Animación",
    "descripcion": "Principios de animación, animación 2D, animación frame-by-frame, animación por computadora, personajes simples, motion graphics.",
    "facultad": "DES",
    "nivel": "L1-L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Principios de animación", "lecciones": [
        { "titulo": "12 principios de animación", "archivo": "L001.html" },
        { "titulo": "Squash and stretch", "archivo": "L002.html" },
        { "titulo": "Timing y spacing", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Animación 2D", "lecciones": [
        { "titulo": "Introducción a animación 2D", "archivo": "L005.html" },
        { "titulo": "Técnicas de animación 2D", "archivo": "L006.html" },
        { "titulo": "Software de animación 2D", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Frame-by-frame", "lecciones": [
        { "titulo": "Animación frame-by-frame", "archivo": "L009.html" },
        { "titulo": "Dibujo de fotogramas", "archivo": "L010.html" },
        { "titulo": "Línea de tiempo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Animación por computadora", "lecciones": [
        { "titulo": "Animación por computadora", "archivo": "L013.html" },
        { "titulo": "After Effects y similares", "archivo": "L014.html" },
        { "titulo": "Keyframes y curvas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Personajes simples", "lecciones": [
        { "titulo": "Diseño de personajes", "archivo": "L017.html" },
        { "titulo": "Rigging básico", "archivo": "L018.html" },
        { "titulo": "Animación de personajes", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Motion graphics", "lecciones": [
        { "titulo": "Motion graphics", "archivo": "L021.html" },
        { "titulo": "Gráficos animados", "archivo": "L022.html" },
        { "titulo": "Tipografía en movimiento", "archivo": "L023.html" },
        { "titulo": "Proyecto: Animación corta de 30 segundos", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "des-019",
    "cursoId": "DES-019",
    "titulo": "Modelado 3D",
    "descripcion": "Modelado 3D, polígonos, NURBS, texturizado, iluminación 3D, renderizado, modelado para impresión 3D, herramientas de modelado 3D.",
    "facultad": "DES",
    "nivel": "L2",
    "color": "#ec4899",
    "modulos": [
      { "titulo": "Modelado 3D", "lecciones": [
        { "titulo": "Introducción a modelado 3D", "archivo": "L001.html" },
        { "titulo": "Espacio 3D", "archivo": "L002.html" },
        { "titulo": "Objetos 3D básicos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Polígonos y NURBS", "lecciones": [
        { "titulo": "Modelado poligonal", "archivo": "L005.html" },
        { "titulo": "NURBS y superficies", "archivo": "L006.html" },
        { "titulo": "Topología de modelos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Texturizado", "lecciones": [
        { "titulo": "Texturas y materiales", "archivo": "L009.html" },
        { "titulo": "Mapeo UV", "archivo": "L010.html" },
        { "titulo": "Pintura de texturas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Iluminación 3D", "lecciones": [
        { "titulo": "Iluminación 3D", "archivo": "L013.html" },
        { "titulo": "Tipos de luces", "archivo": "L014.html" },
        { "titulo": "Sombras y reflejos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Renderizado", "lecciones": [
        { "titulo": "Renderizado", "archivo": "L017.html" },
        { "titulo": "Motores de render", "archivo": "L018.html" },
        { "titulo": "Configuración de render", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Modelado para impresión 3D", "lecciones": [
        { "titulo": "Modelado para impresión 3D", "archivo": "L021.html" },
        { "titulo": "Preparación de modelos", "archivo": "L022.html" },
        { "titulo": "Exportación STL", "archivo": "L023.html" },
        { "titulo": "Proyecto: Modelo 3D de un objeto del mundo real", "archivo": "L024.html" }
      ]},
      { "titulo": "Herramientas de modelado 3D", "lecciones": [
        { "titulo": "Blender y herramientas 3D", "archivo": "L025.html" },
        { "titulo": "Flujos de trabajo 3D", "archivo": "L026.html" },
        { "titulo": "Plugins y extensiones", "archivo": "L027.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L028.html" }
      ]}
    ]
  }
];