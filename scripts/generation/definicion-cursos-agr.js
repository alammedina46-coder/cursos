// ============================================================================
// Open Knowledge - Definición de cursos AGR (10 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ AGRICULTURA Y CIENCIAS ALIMENTARIAS — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "agr-001",
    "cursoId": "AGR-001",
    "titulo": "Introducción a la Agricultura y Ciencias Alimentarias",
    "descripcion": "Conceptos fundamentales de la agricultura, producción de cultivos, suelo, agua, nutrición vegetal, producción animal, seguridad alimentaria y sistemas agroalimentarios sostenibles.",
    "facultad": "AGR",
    "nivel": "L0-L1",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "¿Qué es la Agricultura?", "lecciones": [
        { "titulo": "Definición y alcance de la agricultura", "archivo": "L001.html" },
        { "titulo": "Agricultura vs ganadería", "archivo": "L002.html" },
        { "titulo": "El agricultor y su rol social", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Suelo y Agua", "lecciones": [
        { "titulo": "Tipos de suelo y propiedades", "archivo": "L005.html" },
        { "titulo": "Agua y riego en agricultura", "archivo": "L006.html" },
        { "titulo": "Conservación del suelo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Producción de Cultivos", "lecciones": [
        { "titulo": "Cultivos de ciclo corto", "archivo": "L009.html" },
        { "titulo": "Cultivos de ciclo largo", "archivo": "L010.html" },
        { "titulo": "Rotación de cultivos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Seguridad Alimentaria", "lecciones": [
        { "titulo": "¿Qué es la seguridad alimentaria?", "archivo": "L013.html" },
        { "titulo": "Sistemas agroalimentarios", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "agr-002",
    "cursoId": "AGR-002",
    "titulo": "Producción de Cultivos Agrícolas",
    "descripcion": "Técnicas de producción de cultivos: siembra, fertilización, riego, control de plagas, cosecha y postcosecha de cultivos agrícolas principales.",
    "facultad": "AGR",
    "nivel": "L1",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Siembra y Establecimiento", "lecciones": [
        { "titulo": "Preparación del suelo para siembra", "archivo": "L001.html" },
        { "titulo": "Época y densidad de siembra", "archivo": "L002.html" },
        { "titulo": "Calidad de semilla", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Fertilización y Nutrición", "lecciones": [
        { "titulo": "Nutrientes esenciales para plantas", "archivo": "L005.html" },
        { "titulo": "Fertilizantes orgánicos e inorgánicos", "archivo": "L006.html" },
        { "titulo": "Programas de fertilización", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Riego y Manejo del Agua", "lecciones": [
        { "titulo": "Sistemas de riego", "archivo": "L009.html" },
        { "titulo": "Programación de riegos", "archivo": "L010.html" },
        { "titulo": "Drenaje y conservación del agua", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Cosecha y Postcosecha", "lecciones": [
        { "titulo": "Técnicas de cosecha", "archivo": "L013.html" },
        { "titulo": "Manejo postcosecha", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-003",
    "cursoId": "AGR-003",
    "titulo": "Ciencia del Suelo",
    "descripcion": "Estudio del suelo como recurso natural: formación, propiedades físicas, químicas y biológicas, clasificación, fertilidad y conservación del suelo agrícola.",
    "facultad": "AGR",
    "nivel": "L1-L2",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Formación del Suelo", "lecciones": [
        { "titulo": "Procesos de formación del suelo", "archivo": "L001.html" },
        { "titulo": "Factores de formación del suelo", "archivo": "L002.html" },
        { "titulo": "Horizontes del suelo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Propiedades del Suelo", "lecciones": [
        { "titulo": "Propiedades físicas del suelo", "archivo": "L005.html" },
        { "titulo": "Propiedades químicas del suelo", "archivo": "L006.html" },
        { "titulo": "Propiedades biológicas del suelo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Clasificación y Fertilidad", "lecciones": [
        { "titulo": "Clasificación de suelos", "archivo": "L009.html" },
        { "titulo": "Fertilidad del suelo", "archivo": "L010.html" },
        { "titulo": "Análisis de suelo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Conservación del Suelo", "lecciones": [
        { "titulo": "Erosión y su control", "archivo": "L013.html" },
        { "titulo": "Manejo sostenible del suelo", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-004",
    "cursoId": "AGR-004",
    "titulo": "Producción Animal",
    "descripcion": "Fundamentos de la producción animal: nutrición, reproducción, manejo, sanidad, bienestar animal y producción de carne, leche, huevos y otros productos pecuarios.",
    "facultad": "AGR",
    "nivel": "L2",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Nutrición Animal", "lecciones": [
        { "titulo": "Nutrientes esenciales para animales", "archivo": "L001.html" },
        { "titulo": "Alimentos y raciones", "archivo": "L002.html" },
        { "titulo": "Programas de alimentación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Reproducción y Manejo", "lecciones": [
        { "titulo": "Reproducción animal", "archivo": "L005.html" },
        { "titulo": "Manejo reproductivo", "archivo": "L006.html" },
        { "titulo": "Manejo de hatos y rebaños", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sanidad y Bienestar", "lecciones": [
        { "titulo": "Enfermedades animales comunes", "archivo": "L009.html" },
        { "titulo": "Prevención y control sanitario", "archivo": "L010.html" },
        { "titulo": "Bienestar animal", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Producción Pecuaria", "lecciones": [
        { "titulo": "Producción de carne y leche", "archivo": "L013.html" },
        { "titulo": "Producción de huevos y otros productos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-005",
    "cursoId": "AGR-005",
    "titulo": "Fitopatología",
    "descripcion": "Estudio de enfermedades de las plantas: identificación de patógenos, ciclo de enfermedades, diagnóstico, control integrado y manejo de plagas y enfermedades vegetales.",
    "facultad": "AGR",
    "nivel": "L2-L3",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Introducción a la Fitosanidad", "lecciones": [
        { "titulo": "¿Qué es la fitopatología?", "archivo": "L001.html" },
        { "titulo": "Patógenos de las plantas", "archivo": "L002.html" },
        { "titulo": "Ciclo de las enfermedades", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Diagnóstico de Enfermedades", "lecciones": [
        { "titulo": "Síntomas y signos", "archivo": "L005.html" },
        { "titulo": "Técnicas de diagnóstico", "archivo": "L006.html" },
        { "titulo": "Identificación de patógenos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Control Integrado", "lecciones": [
        { "titulo": "Control cultural y biológico", "archivo": "L009.html" },
        { "titulo": "Control químico y seguro", "archivo": "L010.html" },
        { "titulo": "Manejo integrado de plagas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Fitosanitario", "lecciones": [
        { "titulo": "Diagnóstico de un cultivo", "archivo": "L013.html" },
        { "titulo": "Proyecto: Plan de manejo fitosanitario", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-006",
    "cursoId": "AGR-006",
    "titulo": "Seguridad e Inocuidad Alimentaria",
    "descripcion": "Garantía de inocuidad en alimentos: peligros biológicos, químicos y físicos, buenas prácticas de manufactura, HACCP, trazabilidad y normativa alimentaria.",
    "facultad": "AGR",
    "nivel": "L3",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Peligros Alimentarios", "lecciones": [
        { "titulo": "Peligros biológicos en alimentos", "archivo": "L001.html" },
        { "titulo": "Peligros químicos y físicos", "archivo": "L002.html" },
        { "titulo": "Enfermedades transmitidas por alimentos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Buenas Prácticas de Manufactura", "lecciones": [
        { "titulo": "BPM en producción de alimentos", "archivo": "L005.html" },
        { "titulo": "Higiene y sanitización", "archivo": "L006.html" },
        { "titulo": "Control de proveedores", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistema HACCP", "lecciones": [
        { "titulo": "Principios del HACCP", "archivo": "L009.html" },
        { "titulo": "Análisis de peligros y puntos críticos", "archivo": "L010.html" },
        { "titulo": "Implantación del HACCP", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Normativa y Trazabilidad", "lecciones": [
        { "titulo": "Normativa alimentaria vigente", "archivo": "L013.html" },
        { "titulo": "Trazabilidad de alimentos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-007",
    "cursoId": "AGR-007",
    "titulo": "Agricultura Sostenible y Agroecología",
    "descripcion": "Agricultura sostenible, agroecología, producción orgánica, biodiversidad agrícola, manejo integrado de recursos y sistemas agrícolas resilientes al cambio climático.",
    "facultad": "AGR",
    "nivel": "L3",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Fundamentos de la Agroecología", "lecciones": [
        { "titulo": "Principios de la agroecología", "archivo": "L001.html" },
        { "titulo": "Agricultura sostenible", "archivo": "L002.html" },
        { "titulo": "Biodiversidad agrícola", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Producción Orgánica", "lecciones": [
        { "titulo": "Certificación orgánica", "archivo": "L005.html" },
        { "titulo": "Manejo orgánico de cultivos", "archivo": "L006.html" },
        { "titulo": "Compostaje y abonos verdes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistemas Resilientes", "lecciones": [
        { "titulo": "Agricultura de conservación", "archivo": "L009.html" },
        { "titulo": "Adaptación al cambio climático", "archivo": "L010.html" },
        { "titulo": "Sistemas silvopastoriles", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Agroecológico", "lecciones": [
        { "titulo": "Diseño de sistema agroecológico", "archivo": "L013.html" },
        { "titulo": "Proyecto: Granja sostenible", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-008",
    "cursoId": "AGR-008",
    "titulo": "Tecnología de Alimentos",
    "descripcion": "Procesamiento de alimentos: conservación, envasado, control de calidad, desarrollo de productos, vida útil y tecnologías emergentes en la industria alimentaria.",
    "facultad": "AGR",
    "nivel": "L3-L4",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Procesamiento de Alimentos", "lecciones": [
        { "titulo": "Operaciones unitarias en alimentos", "archivo": "L001.html" },
        { "titulo": "Métodos de conservación", "archivo": "L002.html" },
        { "titulo": "Procesamiento térmico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Envasado y Calidad", "lecciones": [
        { "titulo": "Envases y embalajes", "archivo": "L005.html" },
        { "titulo": "Control de calidad de alimentos", "archivo": "L006.html" },
        { "titulo": "Vida útil de productos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Desarrollo de Productos", "lecciones": [
        { "titulo": "Desarrollo de nuevos alimentos", "archivo": "L009.html" },
        { "titulo": "Evaluación sensorial", "archivo": "L010.html" },
        { "titulo": "Tecnologías emergentes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto Tecnológico", "lecciones": [
        { "titulo": "Desarrollo de un producto alimenticio", "archivo": "L013.html" },
        { "titulo": "Proyecto: Planta procesadora", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "agr-009",
    "cursoId": "AGR-009",
    "titulo": "Proyecto Agroalimentario Integrador",
    "descripcion": "Desarrollo de un proyecto agroalimentario integral: investigación, análisis de mercado, diseño de producción, documentación técnica, memoria y presentación pública.",
    "facultad": "AGR",
    "nivel": "L3-L4",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Investigación y Análisis", "lecciones": [
        { "titulo": "Investigación previa al proyecto", "archivo": "L001.html" },
        { "titulo": "Análisis de mercado agroalimentario", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Diseño de Producción", "lecciones": [
        { "titulo": "Diseño del sistema de producción", "archivo": "L004.html" },
        { "titulo": "Planificación de recursos", "archivo": "L005.html" },
        { "titulo": "Documentación técnica", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Memoria y Financiamiento", "lecciones": [
        { "titulo": "Memoria descriptiva", "archivo": "L008.html" },
        { "titulo": "Presupuesto y cronograma", "archivo": "L009.html" },
        { "titulo": "Viabilidad económica", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación Pública", "lecciones": [
        { "titulo": "Memoria y presentación", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de proyecto agroalimentario", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "agr-010",
    "cursoId": "AGR-010",
    "titulo": "Tesis de Ciencias Agrícolas",
    "descripcion": "Trabajo de investigación de nivel superior en ciencias agrícolas: problema, marco teórico, metodología, recopilación de datos, análisis, memoria escrita y defensa ante jurado.",
    "facultad": "AGR",
    "nivel": "L4",
    "color": "#84cc16",
    "modulos": [
      { "titulo": "Planteamiento del Problema", "lecciones": [
        { "titulo": "Problema de investigación agrícola", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación agrícola", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Análisis y Documentación", "lecciones": [
        { "titulo": "Análisis de datos agrícolas", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa y Evaluación", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Proyecto: Defensa de tesis agrícola", "archivo": "L013.html" }
      ]}
    ]
  }
];
