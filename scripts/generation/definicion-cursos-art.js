// ============================================================================
// Open Knowledge - Definición de cursos ART (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ ARTES Y CREATIVIDAD — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "art-001",
    "cursoId": "ART-001",
    "titulo": "Fundamentos del Arte y el Diseño",
    "descripcion": "Conceptos básicos de arte, diseño, color, composición, forma, línea, textura, espacio y principios del diseño visual aplicados a disciplinas artísticas.",
    "facultad": "ART",
    "nivel": "L0-L1",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Elementos del Arte", "lecciones": [
        { "titulo": "Línea, forma y figura", "archivo": "L001.html" },
        { "titulo": "Color y teoría del color", "archivo": "L002.html" },
        { "titulo": "Textura y valor", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Principios del Diseño", "lecciones": [
        { "titulo": "Equilibrio y proporción", "archivo": "L005.html" },
        { "titulo": "Ritmo, movimiento y énfasis", "archivo": "L006.html" },
        { "titulo": "Unidad y variedad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Composición Visual", "lecciones": [
        { "titulo": "Regla de tercios y puntos focales", "archivo": "L009.html" },
        { "titulo": "Espacio positivo y negativo", "archivo": "L010.html" },
        { "titulo": "Jerarquía visual", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Medios y Técnicas Básicas", "lecciones": [
        { "titulo": "Lápiz, carbón y tinta", "archivo": "L013.html" },
        { "titulo": "Acuarela y témpera", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "art-002",
    "cursoId": "ART-002",
    "titulo": "Historia del Arte",
    "descripcion": "Recorrido por la historia del arte desde la prehistoria hasta el arte contemporáneo, movimientos principales, artistas clave y análisis de obras emblemáticas.",
    "facultad": "ART",
    "nivel": "L1",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Arte Prehistórico y Antiguo", "lecciones": [
        { "titulo": "Arte rupestre y megalítico", "archivo": "L001.html" },
        { "titulo": "Arte egipcio y mesopotámico", "archivo": "L002.html" },
        { "titulo": "Arte griego y romano", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Arte Medieval y Renacimiento", "lecciones": [
        { "titulo": "Arte bizantino y románico", "archivo": "L005.html" },
        { "titulo": "Gótico y Renacimiento italiano", "archivo": "L006.html" },
        { "titulo": "Renacimiento del Norte", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Arte Moderno", "lecciones": [
        { "titulo": "Barroco y Rococó", "archivo": "L009.html" },
        { "titulo": "Neoclasicismo y Romanticismo", "archivo": "L010.html" },
        { "titulo": "Impresionismo y Postimpresionismo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Arte del Siglo XX", "lecciones": [
        { "titulo": "Expresionismo y Cubismo", "archivo": "L013.html" },
        { "titulo": "Surrealismo y Arte Abstracto", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "art-003",
    "cursoId": "ART-003",
    "titulo": "Dibujo y Pintura",
    "descripcion": "Técnicas de dibujo y pintura: anatomía, perspectiva, luz y sombra, retrato, paisaje, naturaleza viva, uso de diferentes medios y materiales.",
    "facultad": "ART",
    "nivel": "L1-L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Fundamentos del Dibujo", "lecciones": [
        { "titulo": "Trazos y líneas de construcción", "archivo": "L001.html" },
        { "titulo": "Perspectiva de un punto", "archivo": "L002.html" },
        { "titulo": "Perspectiva de dos puntos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Luz, Sombra y Volumen", "lecciones": [
        { "titulo": "Chiaroscuro y modelado", "archivo": "L005.html" },
        { "titulo": "Sombra proyectada y reflejos", "archivo": "L006.html" },
        { "titulo": "Volumen en objetos geométricos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Técnicas de Pintura", "lecciones": [
        { "titulo": "Óleo: materiales y procesos", "archivo": "L009.html" },
        { "titulo": "Acrílico: técnicas y aplicaciones", "archivo": "L010.html" },
        { "titulo": "Mixed media y collage", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Retrato y Figura", "lecciones": [
        { "titulo": "Proporciones del rostro", "archivo": "L013.html" },
        { "titulo": "Estudio de la figura humana", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "art-004",
    "cursoId": "ART-004",
    "titulo": "Escultura y Volumen",
    "descripcion": "Técnicas de escultura en diferentes materiales: arcilla, yeso, madera, metal, modelado, tallado, ensamblaje y arte tridimensional contemporáneo.",
    "facultad": "ART",
    "nivel": "L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Introducción a la Escultura", "lecciones": [
        { "titulo": "Historia de la escultura", "archivo": "L001.html" },
        { "titulo": "Materiales y herramientas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Modelado en Arcilla y Yeso", "lecciones": [
        { "titulo": "Técnicas de modelado", "archivo": "L004.html" },
        { "titulo": "Relieve y escultura en redondo", "archivo": "L005.html" },
        { "titulo": "Moldeo y vaciado", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Tallado y Ensamblaje", "lecciones": [
        { "titulo": "Tallado en madera y piedra", "archivo": "L008.html" },
        { "titulo": "Escultura ensamblada y found object", "archivo": "L009.html" },
        { "titulo": "Soldadura y metales", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Proyecto Escultórico", "lecciones": [
        { "titulo": "Proyecto: Escultura de pequeño formato", "archivo": "L012.html" },
        { "titulo": "Proyecto: Instalación escultórica", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "art-005",
    "cursoId": "ART-005",
    "titulo": "Fotografía Artística",
    "descripcion": "Fotografía como expresión artística: composición, iluminación, exposición, retrato, paisaje, fotografía conceptual, edición digital y portafolio.",
    "facultad": "ART",
    "nivel": "L2",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Fundamentos Fotográficos", "lecciones": [
        { "titulo": "Cámara, lente y exposición", "archivo": "L001.html" },
        { "titulo": "Apertura, velocidad e ISO", "archivo": "L002.html" },
        { "titulo": "Composición fotográfica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Iluminación", "lecciones": [
        { "titulo": "Luz natural y artificial", "archivo": "L005.html" },
        { "titulo": "Iluminación de estudio", "archivo": "L006.html" },
        { "titulo": "Sombras y reflejos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Géneros Fotográficos", "lecciones": [
        { "titulo": "Retrato fotográfico", "archivo": "L009.html" },
        { "titulo": "Paisaje y arquitectura", "archivo": "L010.html" },
        { "titulo": "Fotografía conceptual", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Edición y Portafolio", "lecciones": [
        { "titulo": "Edición digital básica", "archivo": "L013.html" },
        { "titulo": "Creación de portafolio fotográfico", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "art-006",
    "cursoId": "ART-006",
    "titulo": "Ilustración y Cómics",
    "descripcion": "Técnicas de ilustración editorial, infantil y de cómics: guion gráfico, diseño de personajes, entornos, narración secuencial, tinta, digital y publicación.",
    "facultad": "ART",
    "nivel": "L2-L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Fundamentos de Ilustración", "lecciones": [
        { "titulo": "Dibujo de personajes", "archivo": "L001.html" },
        { "titulo": "Expresión y lenguaje corporal", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Narración Visual", "lecciones": [
        { "titulo": "Guion gráfico y storyboard", "archivo": "L004.html" },
        { "titulo": "Viñetas y secuencias", "archivo": "L005.html" },
        { "titulo": "Tiempo y ritmo en la viñeta", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Técnicas de Ilustración", "lecciones": [
        { "titulo": "Ilustración con tinta y plumilla", "archivo": "L008.html" },
        { "titulo": "Ilustración digital", "archivo": "L009.html" },
        { "titulo": "Color aplicado a la ilustración", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Cómics y Publicación", "lecciones": [
        { "titulo": "Creación de una historieta corta", "archivo": "L012.html" },
        { "titulo": "Autoedición y portafolio", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "art-007",
    "cursoId": "ART-007",
    "titulo": "Arte Contemporáneo",
    "descripcion": "Movimientos del arte contemporáneo desde los años 60 hasta hoy: pop arte, minimalismo, arte conceptual, performance, instalación, new media y prácticas actuales.",
    "facultad": "ART",
    "nivel": "L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "De los 60 a los 80", "lecciones": [
        { "titulo": "Pop Arte y Minimalismo", "archivo": "L001.html" },
        { "titulo": "Arte Conceptual y Arte Povera", "archivo": "L002.html" },
        { "titulo": "Arte de la Tierra y Site-specific", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Performance y Cuerpo", "lecciones": [
        { "titulo": "Arte de acción y performance", "archivo": "L005.html" },
        { "titulo": "Arte corporal y endurance", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Instalación y New Media", "lecciones": [
        { "titulo": "Instalación artística", "archivo": "L008.html" },
        { "titulo": "Arte digital y new media", "archivo": "L009.html" },
        { "titulo": "Videoarte", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Arte del Siglo XXI", "lecciones": [
        { "titulo": "Relational aesthetics y arte social", "archivo": "L012.html" },
        { "titulo": "Arte contemporáneo latinoamericano", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "art-008",
    "cursoId": "ART-008",
    "titulo": "Curaduría y Gestión Cultural",
    "descripcion": "Curaduría de exposiciones, gestión de espacios culturales, montaje, iluminación de salas, redacción de textos curatoriales, presupuesto y producción de proyectos artísticos.",
    "facultad": "ART",
    "nivel": "L3",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Introducción a la Curaduría", "lecciones": [
        { "titulo": "Historia de la curaduría", "archivo": "L001.html" },
        { "titulo": "Tipos de exposiciones", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Proceso Curatorial", "lecciones": [
        { "titulo": "Investigación y concepto curatorial", "archivo": "L004.html" },
        { "titulo": "Selección de obras y artistas", "archivo": "L005.html" },
        { "titulo": "Textos curatoriales y fichas técnicas", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Montaje y Producción", "lecciones": [
        { "titulo": "Espacio expositivo y circulación", "archivo": "L008.html" },
        { "titulo": "Iluminación y montaje de obras", "archivo": "L009.html" },
        { "titulo": "Presupuesto y financiamiento", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Gestión Cultural", "lecciones": [
        { "titulo": "Gestión de espacios culturales", "archivo": "L012.html" },
        { "titulo": "Proyecto: Exposición grupal", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "art-009",
    "cursoId": "ART-009",
    "titulo": "Proyecto de Artes Visuales",
    "descripcion": "Desarrollo de un proyecto artístico integral desde la concepción hasta la exposición: investigación, producción, documentación, comunicación y presentación pública.",
    "facultad": "ART",
    "nivel": "L3-L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Concepción del Proyecto", "lecciones": [
        { "titulo": "Investigación artística", "archivo": "L001.html" },
        { "titulo": "Definición de concepto y medio", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Producción Artística", "lecciones": [
        { "titulo": "Producción de obra principal", "archivo": "L004.html" },
        { "titulo": "Serie de obras relacionadas", "archivo": "L005.html" },
        { "titulo": "Documentación del proceso", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Documentación y Comunicación", "lecciones": [
        { "titulo": "Memoria artística y dossier", "archivo": "L008.html" },
        { "titulo": "Comunicación y difusión", "archivo": "L009.html" },
        { "titulo": "Red de contactos y galerías", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Exposición Pública", "lecciones": [
        { "titulo": "Montaje de exposición individual", "archivo": "L012.html" },
        { "titulo": "Proyecto: Inauguración y presentación", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "art-010",
    "cursoId": "ART-010",
    "titulo": "Tesis de Artes",
    "descripcion": "Trabajo de investigación y creación artística de nivel superior: marco teórico, metodología, producción de obra, memoria escrita, defensa y evaluación final.",
    "facultad": "ART",
    "nivel": "L4",
    "color": "#7c3aed",
    "modulos": [
      { "titulo": "Marco Teórico e Investigación", "lecciones": [
        { "titulo": "Pregunta de investigación artística", "archivo": "L001.html" },
        { "titulo": "Revisión de literatura y referentes", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Metodología y Producción", "lecciones": [
        { "titulo": "Metodología de creación artística", "archivo": "L004.html" },
        { "titulo": "Producción de obra de tesis", "archivo": "L005.html" },
        { "titulo": "Registro y documentación", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Memoria Escrita", "lecciones": [
        { "titulo": "Redacción de la memoria de tesis", "archivo": "L008.html" },
        { "titulo": "Análisis crítico de la obra", "archivo": "L009.html" },
        { "titulo": "Conclusiones y aportes", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa y Evaluación", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de tesis de artes", "archivo": "L013.html" }
      ]}
    ]
  }
];
