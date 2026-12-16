// ============================================================================
// Open Knowledge - Definición de cursos GIS (10 cursos)
// Facultad: Ciencia de Datos Geoespacial | Color: #14b8a6
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIENCIA DE DATOS GEOESPACIAL — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "gis-001",
    "cursoId": "GIS-001",
    "titulo": "Introducción a los Sistemas de Información Geográfica",
    "descripcion": "Fundamentos de SIG: datos espaciales, proyecciones, capas, simbología, análisis básico y creación de mapas digitales. Curso de nivel L0 para personas sin conocimientos previos de geoprocesamiento.",
    "facultad": "GIS",
    "nivel": "L0-L1",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Fundamentos de SIG", "lecciones": [
        { "titulo": "¿Qué es un Sistema de Información Geográfica?", "archivo": "L001.html" },
        { "titulo": "Componentes de un SIG", "archivo": "L002.html" },
        { "titulo": "Datos espaciales: vectores y rásteres", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Proyecciones y Coordenadas", "lecciones": [
        { "titulo": "Sistemas de referencia de coordenadas", "archivo": "L005.html" },
        { "titulo": "Proyecciones cartográficas", "archivo": "L006.html" },
        { "titulo": "Datum y elipsoides", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Capas y Simbología", "lecciones": [
        { "titulo": "Organización de capas", "archivo": "L009.html" },
        { "titulo": "Simbología y etiquetado", "archivo": "L010.html" },
        { "titulo": "Clasificación de datos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Mapas Digitales", "lecciones": [
        { "titulo": "Diseño de mapas efectivos", "archivo": "L013.html" },
        { "titulo": "Elementos del mapa", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "gis-002",
    "cursoId": "GIS-002",
    "titulo": "Cartografía y Mapas Digitales",
    "descripcion": "Diseño cartográfico, tipografía, símbolos, colores, escalas y producción de mapas impresos y digitales con énfasis en comunicación visual de datos espaciales.",
    "facultad": "GIS",
    "nivel": "L1",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Principios Cartográficos", "lecciones": [
        { "titulo": "Historia y fundamentos de la cartografía", "archivo": "L001.html" },
        { "titulo": "Elementos del mapa", "archivo": "L002.html" },
        { "titulo": "Tipografía y símbolos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diseño de Mapas", "lecciones": [
        { "titulo": "Teoría del color en mapas", "archivo": "L005.html" },
        { "titulo": "Escalas y generalización", "archivo": "L006.html" },
        { "titulo": "Composición cartográfica", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Mapas Temáticos", "lecciones": [
        { "titulo": "Mapas coropléticos y proporcionales", "archivo": "L009.html" },
        { "titulo": "Mapas de flujo y conexión", "archivo": "L010.html" },
        { "titulo": "Mapas isométricos y de isolíneas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Producción Digital", "lecciones": [
        { "titulo": "Exportación e impresión", "archivo": "L013.html" },
        { "titulo": "Mapas web y portafolio", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-003",
    "cursoId": "GIS-003",
    "titulo": "Análisis Espacial y Geoprocesamiento",
    "descripcion": "Operaciones de análisis espacial: buffer, superposición, red, proximidad, análisis de costes, modelado espacial y geoprocesamiento con herramientas SIG.",
    "facultad": "GIS",
    "nivel": "L1-L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Análisis de Proximidad", "lecciones": [
        { "titulo": "Buffer y zonas de influencia", "archivo": "L001.html" },
        { "titulo": "Análisis de proximidad", "archivo": "L002.html" },
        { "titulo": "Zonas de servicio", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Superposición y Reclasificación", "lecciones": [
        { "titulo": "Unión, intersección y diferencia", "archivo": "L005.html" },
        { "titulo": "Reclasificación de rásteres", "archivo": "L006.html" },
        { "titulo": "Álgebra de mapas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis de Red", "lecciones": [
        { "titulo": "Redes de transporte", "archivo": "L009.html" },
        { "titulo": "Rutas óptimas y accesibilidad", "archivo": "L010.html" },
        { "titulo": "Análisis de localización", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Modelado Espacial", "lecciones": [
        { "titulo": "Modelos de aptitud", "archivo": "L013.html" },
        { "titulo": "Análisis de escenarios", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-004",
    "cursoId": "GIS-004",
    "titulo": "Teledetección y Procesamiento de Imágenes Satelitales",
    "descripcion": "Adquisición, procesamiento y análisis de imágenes de satélite y aérea: bandas espectrales, índices de vegetación, clasificación supervisada y no supervisada, detección de cambios.",
    "facultad": "GIS",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Fundamentos de Teledetección", "lecciones": [
        { "titulo": "Sensores remotos y plataformas", "archivo": "L001.html" },
        { "titulo": "Espectro electromagnético", "archivo": "L002.html" },
        { "tipo": "bandas y resolución", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Preprocesamiento de Imágenes", "lecciones": [
        { "titulo": "Corrección radiométrica y atmosférica", "archivo": "L005.html" },
        { "titulo": "Georreferenciación y ortorectificación", "archivo": "L006.html" },
        { "titulo": "Mejoras de imagen", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Índices Espectrales", "lecciones": [
        { "titulo": "NDVI e índices de vegetación", "archivo": "L009.html" },
        { "titulo": "Índices de agua y suelo", "archivo": "L010.html" },
        { "titulo": "Aplicaciones de índices", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Clasificación y Cambio", "lecciones": [
        { "titulo": "Clasificación supervisada y no supervisada", "archivo": "L013.html" },
        { "titulo": "Detección de cambios multitemporal", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-005",
    "cursoId": "GIS-005",
    "titulo": "Bases de Datos Espaciales",
    "descripcion": "Diseño y gestión de bases de datos espaciales: PostGIS, spatial SQL, tipos de datos geométricos, consultas espaciales, índices y optimización de consultas geoespaciales.",
    "facultad": "GIS",
    "nivel": "L2-L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Fundamentos de Bases de Datos Espaciales", "lecciones": [
        { "titulo": "¿Qué es una base de datos espacial?", "archivo": "L001.html" },
        { "titulo": "PostGIS y extensiones espaciales", "archivo": "L002.html" },
        { "titulo": "Tipos de datos geométricos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Consultas Espaciales", "lecciones": [
        { "titulo": "Funciones espaciales en SQL", "archivo": "L005.html" },
        { "titulo": "JOINs espaciales", "archivo": "L006.html" },
        { "titulo": "Índices espaciales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Administración y Optimización", "lecciones": [
        { "titulo": "Diseño de esquemas espaciales", "archivo": "L009.html" },
        { "titulo": "Importación y exportación de datos", "archivo": "L010.html" },
        { "titulo": "Optimización de consultas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Prácticas", "lecciones": [
        { "titulo": "Base de datos de bienes raíces", "archivo": "L013.html" },
        { "titulo": "Integración con SIG de escritorio", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-006",
    "cursoId": "GIS-006",
    "titulo": "Modelado del Terreno y Análisis de Elevación",
    "descripcion": "Modelos digitales de elevación (DEM, DSM, DTM), análisis de pendiente, exposición, curvatura, líneas de nivel, cuencas hidrográficas y modelado hidrológico.",
    "facultad": "GIS",
    "nivel": "L2",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Modelos de Elevación", "lecciones": [
        { "titulo": "DEM, DSM y DTM", "archivo": "L001.html" },
        { "titulo": "Fuentes de datos de elevación", "archivo": "L002.html" },
        { "titulo": "Interpolación de superficies", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Análisis de Superficie", "lecciones": [
        { "titulo": "Pendiente y exposición", "archivo": "L005.html" },
        { "titulo": "Curvatura y forma del terreno", "archivo": "L006.html" },
        { "titulo": "Líneas de nivel y sombreado", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Modelado Hidrológico", "lecciones": [
        { "titulo": "Cuencas y redes de drenaje", "archivo": "L009.html" },
        { "titulo": "Acumulación de flujo", "archivo": "L010.html" },
        { "titulo": "Modelado de inundaciones", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones de Terreno", "lecciones": [
        { "titulo": "Visibilidad y líneas de vista", "archivo": "L013.html" },
        { "titulo": "Análisis de aptitud de terreno", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-007",
    "cursoId": "GIS-007",
    "titulo": "GIS para Planificación Urbana",
    "descripcion": "Aplicación de SIG en planificación urbana y regional: uso del suelo, zonificación, análisis de accesibilidad, modelos de crecimiento urbano y planificación de infraestructura.",
    "facultad": "GIS",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Planificación Urbana con SIG", "lecciones": [
        { "titulo": "Uso del suelo y zonificación", "archivo": "L001.html" },
        { "titulo": "Análisis de accesibilidad urbana", "archivo": "L002.html" },
        { "titulo": "Modelos de crecimiento urbano", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Infraestructura y Servicios", "lecciones": [
        { "titulo": "Localización de servicios públicos", "archivo": "L005.html" },
        { "titulo": "Redes de transporte urbano", "archivo": "L006.html" },
        { "titulo": "Análisis de cobertura", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Desarrollo Sostenible", "lecciones": [
        { "titulo": "Espacios verdes y calidad ambiental", "archivo": "L009.html" },
        { "titulo": "Movilidad sostenible", "archivo": "L010.html" },
        { "titulo": "Planificación de viviendas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Planificación", "lecciones": [
        { "titulo": "Análisis de sitio urbano", "archivo": "L013.html" },
        { "titulo": "Propuesta de desarrollo urbano", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-008",
    "cursoId": "GIS-008",
    "titulo": "GIS Ambiental y Gestión de Recursos Naturales",
    "descripcion": "Aplicación de SIG en gestión ambiental: inventario de recursos naturales, áreas protegidas, análisis de impacto ambiental, conservación de biodiversidad y gestión forestal.",
    "facultad": "GIS",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Gestión Ambiental con SIG", "lecciones": [
        { "titulo": "Inventario de recursos naturales", "archivo": "L001.html" },
        { "titulo": "Áreas protegidas y conservación", "archivo": "L002.html" },
        { "titulo": "Análisis de hábitat", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Impacto Ambiental", "lecciones": [
        { "titulo": "Estudios de impacto ambiental", "archivo": "L005.html" },
        { "titulo": "Análisis de vulnerabilidad", "archivo": "L006.html" },
        { "titulo": "Mitigación y restauración", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Recursos Hídricos y Forestales", "lecciones": [
        { "titulo": "Cuencas y gestión del agua", "archivo": "L009.html" },
        { "titulo": "Inventario forestal", "archivo": "L010.html" },
        { "titulo": "Cambio de uso de suelo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Planificación Ambiental", "lecciones": [
        { "titulo": "Ordenamiento ambiental del territorio", "archivo": "L013.html" },
        { "titulo": "Indicadores de sostenibilidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-009",
    "cursoId": "GIS-009",
    "titulo": "Web Mapping y Cartografía en la Nube",
    "descripcion": "Publicación de mapas en la web: servicios OGC, WMS/WMTS, WFS, tiles vectoriales, Mapbox, Leaflet, aplicaciones web SIG y cartografía en la nube.",
    "facultad": "GIS",
    "nivel": "L3-L4",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Servicios Web GIS", "lecciones": [
        { "titulo": "Estándares OGC: WMS, WMTS, WFS", "archivo": "L001.html" },
        { "titulo": "Servicios de mapas en la nube", "archivo": "L002.html" },
        { "titulo": "Tiles vectoriales y ráster", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Desarrollo de Aplicaciones Web", "lecciones": [
        { "titulo": "Leaflet y OpenLayers", "archivo": "L005.html" },
        { "titulo": "Mapbox GL JS", "archivo": "L006.html" },
        { "titulo": "Interactividad y popups", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Cartografía en la Nube", "lecciones": [
        { "titulo": "Plataformas de mapeo en la nube", "archivo": "L009.html" },
        { "titulo": "Publicación y alojamiento", "archivo": "L010.html" },
        { "titulo": "APIs de mapas web", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Web Mapping", "lecciones": [
        { "titulo": "Desarrollo de aplicación web SIG", "archivo": "L013.html" },
        { "titulo": "Despliegue y documentación", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "gis-010",
    "cursoId": "GIS-010",
    "titulo": "Proyecto de SIG Aplicado",
    "descripcion": "Desarrollo de un proyecto integral de SIG: definición del problema, recolección de datos, análisis espacial, producción de cartografía y presentación de resultados.",
    "facultad": "GIS",
    "nivel": "L4",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Definición del Proyecto", "lecciones": [
        { "titulo": "Planteamiento del problema geoespacial", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances del proyecto", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo y cronograma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Recolección y Preparación de Datos", "lecciones": [
        { "titulo": "Fuentes de datos geoespaciales", "archivo": "L005.html" },
        { "titulo": "Creación y edición de capas", "archivo": "L006.html" },
        { "titulo": "Limpieza y normalización", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis y Cartografía", "lecciones": [
        { "titulo": "Análisis espacial del proyecto", "archivo": "L009.html" },
        { "titulo": "Producción de mapas temáticos", "archivo": "L010.html" },
        { "titulo": "Resultados y hallazgos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación Final", "lecciones": [
        { "titulo": "Informe técnico del proyecto", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto SIG", "archivo": "L014.html" }
      ]}
    ]
  }
];