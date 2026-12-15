// ============================================================================
// Open Knowledge - Definición de cursos ENV (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIENCIAS AMBIENTALES Y SOSTENIBILIDAD — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "env-001",
    "cursoId": "ENV-001",
    "titulo": "Introducción a las Ciencias Ambientales",
    "descripcion": "Conceptos fundamentales de ecología, medio ambiente, recursos naturales, contaminación, cambio climático, desarrollo sostenible y relaciones entre sociedad y naturaleza.",
    "facultad": "ENV",
    "nivel": "L0-L1",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "El Medio Ambiente y sus Componentes", "lecciones": [
        { "titulo": "¿Qué es el medio ambiente?", "archivo": "L001.html" },
        { "titulo": "Biosfera, atmósfera, hidrosfera y litosfera", "archivo": "L002.html" },
        { "titulo": "Interacciones entre componentes ambientales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Ecología y Ecosistemas", "lecciones": [
        { "titulo": "Conceptos básicos de ecología", "archivo": "L005.html" },
        { "titulo": "Cadenas y redes tróficas", "archivo": "L006.html" },
        { "titulo": "Biomas y ecosistemas del mundo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Recursos Naturales", "lecciones": [
        { "titulo": "Recursos renovables y no renovables", "archivo": "L009.html" },
        { "titulo": "Agua, suelo y biodiversidad", "archivo": "L010.html" },
        { "titulo": "Gestión sostenible de recursos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Contaminación Ambiental", "lecciones": [
        { "titulo": "Tipos de contaminación: aire, agua, suelo", "archivo": "L013.html" },
        { "titulo": "Impactos de la contaminación en la salud", "archivo": "L014.html" },
        { "titulo": "Medidas de prevención y control", "archivo": "L015.html" }
      ]},
      { "titulo": "Sostenibilidad y Proyecto Inicial", "lecciones": [
        { "titulo": "Desarrollo sostenible y ODS", "archivo": "L016.html" },
        { "titulo": "Proyecto: Diagnóstico ambiental de mi comunidad", "archivo": "L017.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "env-002",
    "cursoId": "ENV-002",
    "titulo": "Ecología y Ecosistemas",
    "descripcion": "Estudio de ecosistemas, biodiversidad, interacciones ecológicas, ciclos biogeoquímicos, sucesión ecológica, conservación y restauración de hábitats naturales.",
    "facultad": "ENV",
    "nivel": "L1",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Principios de Ecología", "lecciones": [
        { "titulo": "Ecología como ciencia", "archivo": "L001.html" },
        { "titulo": "Niveles de organización ecológica", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ciclos Biogeoquímicos", "lecciones": [
        { "titulo": "Ciclo del agua", "archivo": "L004.html" },
        { "titulo": "Ciclos del carbono y el nitrógeno", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Interacciones Ecológicas", "lecciones": [
        { "titulo": "Competencia, depredación y mutualismo", "archivo": "L007.html" },
        { "titulo": "Simbiosis y coacción", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Biodiversidad y Conservación", "lecciones": [
        { "titulo": "Niveles de biodiversidad", "archivo": "L010.html" },
        { "titulo": "Áreas protegidas y corredores biológicos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Ecológico", "lecciones": [
        { "titulo": "Inventario de biodiversidad local", "archivo": "L013.html" },
        { "titulo": "Proyecto: Plan de conservación de un ecosistema", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-003",
    "cursoId": "ENV-003",
    "titulo": "Cambio Climático",
    "descripcion": "Causas y efectos del cambio climático, gases de efecto invernadero, escenarios futuros, mitigación, adaptación, energía renovable, políticas climáticas internacionales.",
    "facultad": "ENV",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Fundamentos del Cambio Climático", "lecciones": [
        { "titulo": "Efecto invernadero y gases de efecto invernadero", "archivo": "L001.html" },
        { "titulo": "Evidencias del cambio climático", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Causas y Factores", "lecciones": [
        { "titulo": "Actividades humanas y emisiones", "archivo": "L004.html" },
        { "titulo": "Deforestación y uso del suelo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Impactos del Cambio Climático", "lecciones": [
        { "titulo": "Impactos en ecosistemas y biodiversidad", "archivo": "L007.html" },
        { "titulo": "Impactos en la salud humana y la agricultura", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Mitigación y Adaptación", "lecciones": [
        { "titulo": "Estrategias de mitigación", "archivo": "L010.html" },
        { "titulo": "Adaptación al cambio climático", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Climático", "lecciones": [
        { "titulo": "Huella de carbono personal", "archivo": "L013.html" },
        { "titulo": "Proyecto: Plan de acción climática local", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-004",
    "cursoId": "ENV-004",
    "titulo": "Energías Renovables",
    "descripcion": "Tipos de energías renovables (solar, eólica, hidroeléctrica, biomasa, geotérmica), tecnologías, almacenamiento, integración a redes, economía de la energía limpia.",
    "facultad": "ENV",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Introducción a la Energía Renovable", "lecciones": [
        { "titulo": "Energía renovable vs no renovable", "archivo": "L001.html" },
        { "titulo": "Panorama energético mundial", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Energía Solar", "lecciones": [
        { "titulo": "Fotovoltaica y termosolar", "archivo": "L004.html" },
        { "titulo": "Instalaciones solares", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Energía Eólica e Hidroeléctrica", "lecciones": [
        { "titulo": "Energía eólica terrestre y marina", "archivo": "L007.html" },
        { "titulo": "Energía hidroeléctrica", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Otras Renovables y Almacenamiento", "lecciones": [
        { "titulo": "Biomasa, geotérmica y mareomotriz", "archivo": "L010.html" },
        { "titulo": "Almacenamiento de energía", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Energético", "lecciones": [
        { "titulo": "Auditoría energética de un hogar", "archivo": "L013.html" },
        { "titulo": "Proyecto: Sistema de energía renovable para una comunidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-005",
    "cursoId": "ENV-005",
    "titulo": "Gestión de Residuos y Economía Circular",
    "descripcion": "Clasificación de residuos, jerarquía de los 3R, reciclaje, compostaje, rellenos sanitarios, economía circular, diseño de productos sostenibles, responsabilidad extendida del productor.",
    "facultad": "ENV",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Tipos de Residuos", "lecciones": [
        { "titulo": "Clasificación de residuos sólidos", "archivo": "L001.html" },
        { "titulo": "Residuos peligrosos y especiales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Jerarquía de los 3R", "lecciones": [
        { "titulo": "Reducir, reutilizar, reciclar", "archivo": "L004.html" },
        { "titulo": "Recuperación y valorización", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Reciclaje y Compostaje", "lecciones": [
        { "titulo": "Procesos de reciclaje", "archivo": "L007.html" },
        { "titulo": "Compostaje y manejo de orgánicos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Economía Circular", "lecciones": [
        { "titulo": "Principios de economía circular", "archivo": "L010.html" },
        { "titulo": "Diseño de productos sostenibles", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Residuos", "lecciones": [
        { "titulo": "Plan de gestión de residuos domésticos", "archivo": "L013.html" },
        { "titulo": "Proyecto: Estrategia de economía circular local", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-006",
    "cursoId": "ENV-006",
    "titulo": "Agua y Saneamiento",
    "descripcion": "Ciclo hidrológico, recursos hídricos, tratamiento de agua potable, aguas residuales, saneamiento básico, gestión integrada de cuencas, conservación del agua.",
    "facultad": "ENV",
    "nivel": "L1-L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "El Ciclo del Agua", "lecciones": [
        { "titulo": "Ciclo hidrológico", "archivo": "L001.html" },
        { "titulo": "Recursos hídricos superficiales y subterráneos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Tratamiento de Agua Potable", "lecciones": [
        { "titulo": "Procesos de potabilización", "archivo": "L004.html" },
        { "titulo": "Calidad del agua y normas", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Aguas Residuales", "lecciones": [
        { "titulo": "Tratamiento de aguas residuales", "archivo": "L007.html" },
        { "titulo": "Reuso de aguas tratadas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Saneamiento Básico", "lecciones": [
        { "titulo": "Saneamiento en zonas rurales y urbanas", "archivo": "L010.html" },
        { "titulo": "Gestión de cuencas hidrográficas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Hídrico", "lecciones": [
        { "titulo": "Auditoría de consumo de agua", "archivo": "L013.html" },
        { "titulo": "Proyecto: Plan de conservación hídrica", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-007",
    "cursoId": "ENV-007",
    "titulo": "Biodiversidad y Conservación",
    "descripcion": "Conceptos de biodiversidad, especies en peligro, pérdida de hábitats, áreas protegidas, biología de la conservación, restauración ecológica, especies invasoras.",
    "facultad": "ENV",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Conceptos de Biodiversidad", "lecciones": [
        { "titulo": "Qué es la biodiversidad", "archivo": "L001.html" },
        { "titulo": "Genética, especies y ecosistemas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Amenazas a la Biodiversidad", "lecciones": [
        { "titulo": "Pérdida de hábitats y fragmentación", "archivo": "L004.html" },
        { "titulo": "Especies invasoras y cambio climático", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Especies en Peligro", "lecciones": [
        { "titulo": "Listas rojas y categorías de amenaza", "archivo": "L007.html" },
        { "titulo": "Especies emblemáticas y paraguas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Áreas Protegidas y Restauración", "lecciones": [
        { "titulo": "Sistemas de áreas protegidas", "archivo": "L010.html" },
        { "titulo": "Restauración ecológica de ecosistemas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Conservación", "lecciones": [
        { "titulo": "Inventario de especies locales", "archivo": "L013.html" },
        { "titulo": "Proyecto: Plan de conservación de una especie", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-008",
    "cursoId": "ENV-008",
    "titulo": "Agricultura Sostenible",
    "descripcion": "Principios de agricultura sostenible, agroecología, cultivos orgánicos, manejo integrado de plagas, conservación de suelos, sistemas alimentarios locales, seguridad alimentaria.",
    "facultad": "ENV",
    "nivel": "L2",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Principios de Agricultura Sostenible", "lecciones": [
        { "titulo": "Agricultura sostenible vs convencional", "archivo": "L001.html" },
        { "titulo": "Agroecología como disciplina", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Suelos y Fertilidad", "lecciones": [
        { "titulo": "Conservación y salud del suelo", "archivo": "L004.html" },
        { "titulo": "Compost y abonos orgánicos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Manejo Integrado de Plagas", "lecciones": [
        { "titulo": "Control biológico y cultural", "archivo": "L007.html" },
        { "titulo": "Uso racional de pesticidas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Sistemas Alimentarios", "lecciones": [
        { "titulo": "Cultivos orgánicos y horticultura", "archivo": "L010.html" },
        { "titulo": "Seguridad alimentaria y soberanía", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Agrícola", "lecciones": [
        { "titulo": "Huerto sostenible en casa", "archivo": "L013.html" },
        { "titulo": "Proyecto: Sistema agroecológico familiar", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-009",
    "cursoId": "ENV-009",
    "titulo": "Evaluación de Impacto Ambiental",
    "descripcion": "Metodología de EIA, identificación de impactos, medidas preventivas y correctivas, planes de manejo ambiental, participación ciudadana, licencias ambientales, auditorías.",
    "facultad": "ENV",
    "nivel": "L3",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Marco Normativo del EIA", "lecciones": [
        { "titulo": "¿Qué es la Evaluación de Impacto Ambiental?", "archivo": "L001.html" },
        { "titulo": "Legislación y licencias ambientales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Identificación de Impactos", "lecciones": [
        { "titulo": "Métodos de identificación de impactos", "archivo": "L004.html" },
        { "titulo": "Matrices y listas de verificación", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Medidas Preventivas y Correctivas", "lecciones": [
        { "titulo": "Prevención, mitigación y compensación", "archivo": "L007.html" },
        { "titulo": "Plan de manejo ambiental", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Participación Ciudadana", "lecciones": [
        { "titulo": "Consultas públicas y participación", "archivo": "L010.html" },
        { "titulo": "Informes ambientales y comunicación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de EIA", "lecciones": [
        { "titulo": "Estudio de caso de EIA", "archivo": "L013.html" },
        { "titulo": "Proyecto: Informe de impacto ambiental simplificado", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "env-010",
    "cursoId": "ENV-010",
    "titulo": "Sostenibilidad y ODS",
    "descripcion": "Objetivos de Desarrollo Sostenible de la ONU, gobernanza sostenible, reporte de sostenibilidad, huella ecológica, ciudades sostenibles, consumo responsable, alianzas para los ODS.",
    "facultad": "ENV",
    "nivel": "L3",
    "color": "#0d9488",
    "modulos": [
      { "titulo": "Los Objetivos de Desarrollo Sostenible", "lecciones": [
        { "titulo": "Agenda 2030 y los 17 ODS", "archivo": "L001.html" },
        { "titulo": "ODS ambientales y sociales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Huella Ecológica y Carbono", "lecciones": [
        { "titulo": "Huella ecológica y hídrica", "archivo": "L004.html" },
        { "titulo": "Huella de carbono organizacional", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Ciudades y Consumo Sostenible", "lecciones": [
        { "titulo": "Ciudades sostenibles y comunidades", "archivo": "L007.html" },
        { "titulo": "Producción y consumo responsable", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Reporte y Gobernanza", "lecciones": [
        { "titulo": "Reporte de sostenibilidad (GRI)", "archivo": "L010.html" },
        { "titulo": "Gobernanza y alianzas para los ODS", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Sostenibilidad", "lecciones": [
        { "titulo": "Plan de sostenibilidad personal", "archivo": "L013.html" },
        { "titulo": "Proyecto: Estrategia de sostenibilidad institucional", "archivo": "L014.html" }
      ]}
    ]
  }
];