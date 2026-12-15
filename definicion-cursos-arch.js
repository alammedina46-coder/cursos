// ============================================================================
// Open Knowledge - Definición de cursos ARCH (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ ARQUITECTURA Y URBANISMO — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "arch-001",
    "cursoId": "ARCH-001",
    "titulo": "Introducción a la Arquitectura y Urbanismo",
    "descripcion": "Conceptos fundamentales de arquitectura, urbanismo, diseño espacial, historia de la arquitectura, elementos constructivos, representación gráfica y procesos de proyecto arquitectónico.",
    "facultad": "ARCH",
    "nivel": "L0-L1",
    "color": "#b45309",
    "modulos": [
      { "titulo": "¿Qué es la Arquitectura?", "lecciones": [
        { "titulo": "Definición y alcance de la arquitectura", "archivo": "L001.html" },
        { "titulo": "Arquitectura vs ingeniería civil", "archivo": "L002.html" },
        { "titulo": "El arquitecto y su rol social", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Elementos del Espacio Arquitectónico", "lecciones": [
        { "titulo": "Punto, línea, plano y volumen", "archivo": "L005.html" },
        { "titulo": "Espacio y lugar", "archivo": "L006.html" },
        { "titulo": "Escala y proporción humana", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Historia Breve de la Arquitectura", "lecciones": [
        { "titulo": "Arquitectura antigua y clásica", "archivo": "L009.html" },
        { "titulo": "Arquitectura medieval y renacentista", "archivo": "L010.html" },
        { "titulo": "Arquitectura moderna y contemporánea", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Introducción al Urbanismo", "lecciones": [
        { "titulo": "¿Qué es el urbanismo?", "archivo": "L013.html" },
        { "titulo": "La ciudad y sus componentes", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "arch-002",
    "cursoId": "ARCH-002",
    "titulo": "Historia de la Arquitectura",
    "descripcion": "Recorrido por la historia de la arquitectura desde la antigüedad hasta la arquitectura contemporánea, estilos principales, obras emblemáticas y arquitectos clave.",
    "facultad": "ARCH",
    "nivel": "L1",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Arquitectura Antigua", "lecciones": [
        { "titulo": "Arquitectura egipcia y mesopotámica", "archivo": "L001.html" },
        { "titulo": "Arquitectura griega", "archivo": "L002.html" },
        { "titulo": "Arquitectura romana", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Arquitectura Medieval y Renacimiento", "lecciones": [
        { "titulo": "Arquitectura románica y gótica", "archivo": "L005.html" },
        { "titulo": "Renacimiento italiano", "archivo": "L006.html" },
        { "titulo": "Barroco y Rococó", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Arquitectura Moderna", "lecciones": [
        { "titulo": "Neoclasicismo y historicismo", "archivo": "L009.html" },
        { "titulo": "Arquitectura del hierro y el vidrio", "archivo": "L010.html" },
        { "titulo": "Movimiento Moderno", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Arquitectura Contemporánea", "lecciones": [
        { "titulo": "Posmodernismo y desconstructivismo", "archivo": "L013.html" },
        { "titulo": "Arquitectura contemporánea latinoamericana", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "arch-003",
    "cursoId": "ARCH-003",
    "titulo": "Dibujo Arquitectónico y Representación",
    "descripcion": "Técnicas de dibujo arquitectónico: dibujo a mano alzada, proyecciones ortográficas, perspectivas, sombras, sombreado, croquis, planos y representación digital básica.",
    "facultad": "ARCH",
    "nivel": "L1-L2",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Dibujo a Mano Alzada", "lecciones": [
        { "titulo": "Trazos y líneas de construcción", "archivo": "L001.html" },
        { "titulo": "Croquis y esquemas", "archivo": "L002.html" },
        { "titulo": "Sombreado y texturas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Proyecciones Ortográficas", "lecciones": [
        { "titulo": "Plantas, cortes y alzados", "archivo": "L005.html" },
        { "titulo": "Vistas y secciones", "archivo": "L006.html" },
        { "titulo": "Detalles constructivos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Perspectiva y Representación Espacial", "lecciones": [
        { "titulo": "Perspectiva de un punto", "archivo": "L009.html" },
        { "titulo": "Perspectiva de dos puntos", "archivo": "L010.html" },
        { "titulo": "Perspectiva axonómica", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Representación Digital", "lecciones": [
        { "titulo": "Introducción al dibujo digital", "archivo": "L013.html" },
        { "titulo": "Planos digitales básicos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "arch-004",
    "cursoId": "ARCH-004",
    "titulo": "Construcción y Materiales",
    "descripcion": "Materiales de construcción: concreto, acero, madera, ladrillo, vidrio, sistemas constructivos, cimentaciones, muros, losas, cubiertas y acabados.",
    "facultad": "ARCH",
    "nivel": "L2",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Materiales de Construcción", "lecciones": [
        { "titulo": "Concreto y hormigón", "archivo": "L001.html" },
        { "titulo": "Acero y metales", "archivo": "L002.html" },
        { "titulo": "Madera y bambú", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistemas Estructurales", "lecciones": [
        { "titulo": "Cimentaciones", "archivo": "L005.html" },
        { "titulo": "Muros y pilares", "archivo": "L006.html" },
        { "titulo": "Losas y cubiertas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Acabados y Cerramientos", "lecciones": [
        { "titulo": "Revestimientos y acabados", "archivo": "L009.html" },
        { "titulo": "Carpintería y vidrios", "archivo": "L010.html" },
        { "titulo": "Aislamiento y impermeabilización", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Constructivo", "lecciones": [
        { "titulo": "Detalle constructivo de una vivienda", "archivo": "L013.html" },
        { "titulo": "Proyecto: Memoria constructiva", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "arch-005",
    "cursoId": "ARCH-005",
    "titulo": "Diseño Arquitectónico I",
    "descripcion": "Proceso de diseño arquitectónico: análisis de sitio, programa arquitectónico, conceptos de diseño, volumetría, circulación, iluminación natural y desarrollo de un proyecto de vivienda unifamiliar.",
    "facultad": "ARCH",
    "nivel": "L2",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Análisis de Sitio y Programa", "lecciones": [
        { "titulo": "Análisis de sitio y contexto", "archivo": "L001.html" },
        { "titulo": "Programa arquitectónico", "archivo": "L002.html" },
        { "titulo": "Normativas y zonificación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Concepto y Volumetría", "lecciones": [
        { "titulo": "Concepto arquitectónico", "archivo": "L005.html" },
        { "titulo": "Volumetría y masa", "archivo": "L006.html" },
        { "titulo": "Organización espacial", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Circulación e Iluminación", "lecciones": [
        { "titulo": "Circulación vertical y horizontal", "archivo": "L009.html" },
        { "titulo": "Iluminación natural y ventilación", "archivo": "L010.html" },
        { "titulo": "Acústica y confort", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Vivienda", "lecciones": [
        { "titulo": "Desarrollo de proyecto de vivienda", "archivo": "L013.html" },
        { "titulo": "Proyecto: Presentación de vivienda unifamiliar", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "arch-006",
    "cursoId": "ARCH-006",
    "titulo": "Urbanismo y Ordenamiento Territorial",
    "descripcion": "Teoría y práctica del urbanismo: planes reguladores, ordenamiento territorial, movilidad urbana, espacios públicos, vivienda social, densidad y desarrollo sostenible de ciudades.",
    "facultad": "ARCH",
    "nivel": "L2-L3",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Fundamentos del Urbanismo", "lecciones": [
        { "titulo": "Historia del urbanismo", "archivo": "L001.html" },
        { "titulo": "Teorías urbanas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Planes y Ordenamiento", "lecciones": [
        { "titulo": "Planes reguladores comunales", "archivo": "L004.html" },
        { "titulo": "Ordenamiento territorial", "archivo": "L005.html" },
        { "titulo": "Zonificación y usos de suelo", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Movilidad y Espacio Público", "lecciones": [
        { "titulo": "Movilidad urbana y transporte", "archivo": "L008.html" },
        { "titulo": "Espacios públicos y plazas", "archivo": "L009.html" },
        { "titulo": "Vivienda social y barrios", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Urbano", "lecciones": [
        { "titulo": "Análisis de sector urbano", "archivo": "L012.html" },
        { "titulo": "Proyecto: Plan de desarrollo local", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "arch-007",
    "cursoId": "ARCH-007",
    "titulo": "Diseño Arquitectónico II",
    "descripcion": "Desarrollo de proyectos de mediana complejidad: equipamiento público, edificios de oficinas, centros culturales, integración de sistemas, sustentabilidad y presentación de proyectos.",
    "facultad": "ARCH",
    "nivel": "L3",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Proyectos de Equipamiento", "lecciones": [
        { "titulo": "Centros culturales y comunitarios", "archivo": "L001.html" },
        { "titulo": "Edificios de oficinas y públicos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Integración de Sistemas", "lecciones": [
        { "titulo": "Sistemas sanitarios y eléctricos", "archivo": "L004.html" },
        { "titulo": "Climatización y ventilación", "archivo": "L005.html" },
        { "titulo": "Seguridad y evacuación", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Sustentabilidad y Certificación", "lecciones": [
        { "titulo": "Arquitectura sustentable", "archivo": "L008.html" },
        { "titulo": "Certificación LEED y EDGE", "archivo": "L009.html" },
        { "titulo": "Energía pasiva y activa", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto de Equipamiento", "lecciones": [
        { "titulo": "Desarrollo de proyecto de equipamiento", "archivo": "L012.html" },
        { "titulo": "Proyecto: Presentación de edificio público", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "arch-008",
    "cursoId": "ARCH-008",
    "titulo": "Arquitectura Sostenible y Bioclimática",
    "descripcion": "Arquitectura bioclimática, diseño pasivo, eficiencia energética, materiales sostenibles, energía renovable en edificios, huella de carbono y certificación ambiental.",
    "facultad": "ARCH",
    "nivel": "L3",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Arquitectura Bioclimática", "lecciones": [
        { "titulo": "Principios bioclimáticos", "archivo": "L001.html" },
        { "titulo": "Orientación y forma del edificio", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Diseño Pasivo", "lecciones": [
        { "titulo": "Calefacción y refrigeración pasiva", "archivo": "L004.html" },
        { "titulo": "Iluminación natural", "archivo": "L005.html" },
        { "titulo": "Ventilación natural", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Materiales Sostenibles", "lecciones": [
        { "titulo": "Materiales de bajo impacto", "archivo": "L008.html" },
        { "titulo": "Ciclo de vida de materiales", "archivo": "L009.html" },
        { "titulo": "Construcción en seco y modular", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Sostenible", "lecciones": [
        { "titulo": "Diseño de vivienda bioclimática", "archivo": "L012.html" },
        { "titulo": "Proyecto: Edificio sostenible certificado", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "arch-009",
    "cursoId": "ARCH-009",
    "titulo": "Proyecto Arquitectónico Integrador",
    "descripcion": "Desarrollo de un proyecto arquitectónico integral de alta complejidad: investigación, análisis de sitio, concepto, diseño, documentación técnica, memoria y presentación pública.",
    "facultad": "ARCH",
    "nivel": "L3-L4",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Investigación y Análisis", "lecciones": [
        { "titulo": "Investigación previa al proyecto", "archivo": "L001.html" },
        { "titulo": "Análisis de sitio y contexto urbano", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Concepto y Diseño", "lecciones": [
        { "titulo": "Concepto arquitectónico integrador", "archivo": "L004.html" },
        { "titulo": "Desarrollo volumétrico y espacial", "archivo": "L005.html" },
        { "titulo": "Documentación arquitectónica", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Documentación Técnica", "lecciones": [
        { "titulo": "Planos de presentación", "archivo": "L008.html" },
        { "titulo": "Memoria descriptiva y constructiva", "archivo": "L009.html" },
        { "titulo": "Presupuesto y cronograma", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación Pública", "lecciones": [
        { "titulo": "Maqueta y renderizados", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de proyecto integrador", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "arch-010",
    "cursoId": "ARCH-010",
    "titulo": "Tesis de Arquitectura",
    "descripcion": "Trabajo de investigación y creación arquitectónica de nivel superior: problema arquitectónico, marco teórico, metodología, diseño, documentación técnica, memoria escrita y defensa ante jurado.",
    "facultad": "ARCH",
    "nivel": "L4",
    "color": "#b45309",
    "modulos": [
      { "titulo": "Planteamiento del Problema", "lecciones": [
        { "titulo": "Problema de investigación arquitectónica", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica y referentes", "archivo": "L004.html" },
        { "titulo": "Metodología de proyecto arquitectónico", "archivo": "L005.html" },
        { "titulo": "Recopilación de datos y análisis", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Diseño y Documentación", "lecciones": [
        { "titulo": "Diseño arquitectónico de tesis", "archivo": "L008.html" },
        { "titulo": "Planos y renders finales", "archivo": "L009.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa y Evaluación", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de tesis de arquitectura", "archivo": "L013.html" }
      ]}
    ]
  }
];
