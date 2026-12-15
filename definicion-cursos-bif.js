// ============================================================================
// Open Knowledge - Definición de cursos BIF (10 cursos)
// Facultad: Bioinformática | Color: #059669
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ BIOINFORMÁTICA — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "bif-001",
    "cursoId": "BIF-001",
    "titulo": "Introducción a la Bioinformática",
    "descripcion": "Fundamentos de bioinformática: bases de datos biológicas, secuencias de ADN/ARN/proteínas, alineamiento de secuencias básico y herramientas computacionales para biología molecular. Curso de nivel L0 para personas sin conocimientos previos de bioinformática.",
    "facultad": "BIF",
    "nivel": "L0-L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de Bioinformática", "lecciones": [
        { "titulo": "¿Qué es la Bioinformática?", "archivo": "L001.html" },
        { "titulo": "Historia y evolución del campo", "archivo": "L002.html" },
        { "titulo": "Moléculas biológicas: ADN, ARN, proteínas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Bases de Datos Biológicas", "lecciones": [
        { "titulo": "GenBank y bases de datos de secuencias", "archivo": "L005.html" },
        { "titulo": "UniProt y bases de datos de proteínas", "archivo": "L006.html" },
        { "titulo": "PDB y estructuras tridimensionales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Formato de Archivos Biológicos", "lecciones": [
        { "titulo": "FASTA y FASTQ", "archivo": "L009.html" },
        { "titulo": "GenBank y archivos de anotación", "archivo": "L010.html" },
        { "titulo": "PDB y archivos de estructura", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Alineamiento de Secuencias Básico", "lecciones": [
        { "titulo": "Alineamiento par a par", "archivo": "L013.html" },
        { "titulo": "Puntuación y matrices de sustitución", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "bif-002",
    "cursoId": "BIF-002",
    "titulo": "Secuenciación y Análisis de ADN",
    "descripcion": "Tecnologías de secuenciación de ADN (Sanger, NGS, tercera generación), control de calidad, ensamblado de genomas, anotación genómica y variantes genéticas.",
    "facultad": "BIF",
    "nivel": "L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Tecnologías de Secuenciación", "lecciones": [
        { "titulo": "Secuenciación de Sanger", "archivo": "L001.html" },
        { "titulo": "Secuenciación de nueva generación (NGS)", "archivo": "L002.html" },
        { "titulo": "Secuenciación de tercera generación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Control de Calidad", "lecciones": [
        { "titulo": "FastQC y métricas de calidad", "archivo": "L005.html" },
        { "titulo": "Trimming y filtrado de lecturas", "archivo": "L006.html" },
        { "titulo": "Evaluación de calidad de lecturas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ensamblado de Genomas", "lecciones": [
        { "titulo": "Ensamblado de novo", "archivo": "L009.html" },
        { "titulo": "Ensamblado guiado por referencia", "archivo": "L010.html" },
        { "titulo": "Evaluación de ensamblados", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Anotación y Variantes", "lecciones": [
        { "titulo": "Anotación de genes y funciones", "archivo": "L013.html" },
        { "titulo": "Detección de variantes genéticas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-003",
    "cursoId": "BIF-003",
    "titulo": "Bioinformática Estructural",
    "descripcion": "Estructura tridimensional de proteínas y ácidos nucleicos, visualización molecular, docking molecular, predicción de estructura y análisis de interacciones proteína-ligando.",
    "facultad": "BIF",
    "nivel": "L1-L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Estructura de Proteínas", "lecciones": [
        { "titulo": "Niveles de estructura proteica", "archivo": "L001.html" },
        { "titulo": "Doblamiento de proteínas", "archivo": "L002.html" },
        { "titulo": "Dominios y motivos estructurales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Visualización Molecular", "lecciones": [
        { "titulo": "PyMOL y UCSF Chimera", "archivo": "L005.html" },
        { "titulo": "Jmol y visualización web", "archivo": "L006.html" },
        { "titulo": "Renderizado y animación molecular", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Predicción de Estructura", "lecciones": [
        { "titulo": "Predicción ab initio", "archivo": "L009.html" },
        { "titulo": "Homología y threading", "archivo": "L010.html" },
        { "titulo": "AlphaFold y deep learning", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Interacciones Moleculares", "lecciones": [
        { "titulo": "Docking molecular", "archivo": "L013.html" },
        { "titulo": "Análisis de interacciones proteína-ligando", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-004",
    "cursoId": "BIF-004",
    "titulo": "Genómica Comparativa",
    "descripcion": "Comparación de genomas entre especies, análisis de ortólogos y parálogos, árboles filogenéticos, genómica funcional y genómica evolutiva.",
    "facultad": "BIF",
    "nivel": "L2",
    "color": "#059669",
    "modulos": [
      { "titulo": "Comparación de Genomas", "lecciones": [
        { "titulo": "Alineamiento de genomas completos", "archivo": "L001.html" },
        { "titulo": "Ortólogos y parálogos", "archivo": "L002.html" },
        { "titulo": "Genes conservados y únicos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Filogenética", "lecciones": [
        { "titulo": "Árboles filogenéticos", "archivo": "L005.html" },
        { "titulo": "Métodos de distancia y parsímonia", "archivo": "L006.html" },
        { "titulo": "Probabilidad máxima y bayesiano", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Genómica Funcional", "lecciones": [
        { "titulo": "Análisis de expresión génica", "archivo": "L009.html" },
        { "titulo": "Regulación génica", "archivo": "L010.html" },
        { "titulo": "Redes génicas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Genómica Evolutiva", "lecciones": [
        { "titulo": "Evolución molecular", "archivo": "L013.html" },
        { "titulo": "Selección natural y deriva genética", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-005",
    "cursoId": "BIF-005",
    "titulo": "Transcriptómica y RNA-seq",
    "descripcion": "Análisis de transcriptomas mediante RNA-seq: diseño experimental, alineamiento de lecturas, cuantificación de expresión, análisis diferencial y enriquecimiento funcional.",
    "facultad": "BIF",
    "nivel": "L2-L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Diseño Experimental RNA-seq", "lecciones": [
        { "titulo": "Diseño de experimentos RNA-seq", "archivo": "L001.html" },
        { "titulo": "Extracción y preparación de ARN", "archivo": "L002.html" },
        { "titulo": "Bibliotecas de RNA-seq", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Alineamiento y Cuantificación", "lecciones": [
        { "titulo": "Alineamiento de lecturas al genoma", "archivo": "L005.html" },
        { "titulo": "Cuantificación de expresión génica", "archivo": "L006.html" },
        { "titulo": "Análisis de isoformas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Expresión Diferencial", "lecciones": [
        { "titulo": "Análisis de expresión diferencial", "archivo": "L009.html" },
        { "titulo": "DESeq2 y edgeR", "archivo": "L010.html" },
        { "titulo": "Visualización de resultados", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Enriquecimiento Funcional", "lecciones": [
        { "titulo": "Análisis de enriquecimiento GO y KEGG", "archivo": "L013.html" },
        { "titulo": "Análisis de rutas y vías metabólicas", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-006",
    "cursoId": "BIF-006",
    "titulo": "Proteómica y Espectrometría de Masas",
    "descripcion": "Análisis de proteínas mediante espectrometría de masas: identificación de proteínas, cuantificación proteómica, modificaciones postraduccionales y análisis de interacciones proteicas.",
    "facultad": "BIF",
    "nivel": "L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de Proteómica", "lecciones": [
        { "titulo": "¿Qué es la proteómica?", "archivo": "L001.html" },
        { "titulo": "Espectrometría de masas", "archivo": "L002.html" },
        { "titulo": "Identificación de proteínas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Análisis de Espectros", "lecciones": [
        { "titulo": "Búsqueda de péptidos", "archivo": "L005.html" },
        { "titulo": "Validación de identificaciones", "archivo": "L006.html" },
        { "titulo": "Filtro de falsos positivos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Cuantificación Proteómica", "lecciones": [
        { "titulo": "Etiquetado y cuantificación", "archivo": "L009.html" },
        { "titulo": "Proteómica sin etiquetado", "archivo": "L010.html" },
        { "titulo": "Análisis diferencial de proteínas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Modificaciones e Interacciones", "lecciones": [
        { "titulo": "Modificaciones postraduccionales", "archivo": "L013.html" },
        { "titulo": "Interacciones proteína-proteína", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-007",
    "cursoId": "BIF-007",
    "titulo": "Biología de Sistemas y Modelado",
    "descripcion": "Modelado de sistemas biológicos, redes de regulación génica, vías metabólicas, simulación de sistemas biológicos y biología sintética computacional.",
    "facultad": "BIF",
    "nivel": "L3-L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Sistemas Biológicos", "lecciones": [
        { "titulo": "Biología de sistemas: introducción", "archivo": "L001.html" },
        { "titulo": "Redes de regulación génica", "archivo": "L002.html" },
        { "titulo": "Vías metabólicas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Modelado Matemático", "lecciones": [
        { "titulo": "Ecuaciones diferenciales ordinarias", "archivo": "L005.html" },
        { "titulo": "Modelado determinista y estocástico", "archivo": "L006.html" },
        { "titulo": "Parámetros y sensibilización", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Simulación y Análisis", "lecciones": [
        { "titulo": "Simulación de redes biológicas", "archivo": "L009.html" },
        { "titulo": "Análisis de estabilidad", "archivo": "L010.html" },
        { "titulo": "Bifurcaciones y comportamiento dinámico", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Biología Sintética", "lecciones": [
        { "titulo": "Diseño de circuitos génicos", "archivo": "L013.html" },
        { "titulo": "Biología sintética computacional", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-008",
    "cursoId": "BIF-008",
    "titulo": "Algoritmos Bioinformáticos",
    "descripcion": "Algoritmos para análisis de secuencias y estructuras: alineamiento de secuencias (Needleman-Wunsch, Smith-Waterman, BLAST), árboles de sustitución, modelos de Markov ocultos y algoritmos de ensamblado.",
    "facultad": "BIF",
    "nivel": "L3",
    "color": "#059669",
    "modulos": [
      { "titulo": "Alineamiento de Secuencias", "lecciones": [
        { "titulo": "Needleman-Wunsch y Smith-Waterman", "archivo": "L001.html" },
        { "titulo": "Alineamiento de múltiples secuencias", "archivo": "L002.html" },
        { "titulo": "BLAST y búsqueda de homólogos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Modelos Probabilísticos", "lecciones": [
        { "titulo": "Modelos de Markov ocultos (HMM)", "archivo": "L005.html" },
        { "titulo": "Perfiles HMM y familias de proteínas", "archivo": "L006.html" },
        { "titulo": "Predicción de genes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Árboles y Grafos", "lecciones": [
        { "titulo": "Árboles filogenéticos computacionales", "archivo": "L009.html" },
        { "titulo": "Grafos de des Bruijn", "archivo": "L010.html" },
        { "titulo": "Algoritmos de ensamblado", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Optimización y Heurísticas", "lecciones": [
        { "titulo": "Heurísticas para búsqueda de secuencias", "archivo": "L013.html" },
        { "titulo": "Complejidad y escalabilidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-009",
    "cursoId": "BIF-009",
    "titulo": "Proyecto Integrador de Bioinformática",
    "descripcion": "Desarrollo de un proyecto integral de bioinformática: definición del problema biológico, recolección de datos, análisis computacional, interpretación de resultados y presentación científica.",
    "facultad": "BIF",
    "nivel": "L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Definición del Proyecto", "lecciones": [
        { "titulo": "Planteamiento del problema biológico", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances del proyecto", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo y cronograma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Recolección y Preparación de Datos", "lecciones": [
        { "titulo": "Fuentes de datos biológicos", "archivo": "L005.html" },
        { "titulo": "Descarga y organización de secuencias", "archivo": "L006.html" },
        { "titulo": "Control de calidad y limpieza", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis Computacional", "lecciones": [
        { "titulo": "Aplicación de herramientas bioinformáticas", "archivo": "L009.html" },
        { "titulo": "Análisis de resultados", "archivo": "L010.html" },
        { "titulo": "Validación e interpretación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación Científica", "lecciones": [
        { "titulo": "Informe científico del proyecto", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto de bioinformática", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "bif-010",
    "cursoId": "BIF-010",
    "titulo": "Ética y Regulación en Bioinformática",
    "descripcion": "Aspectos éticos, legales y regulatorios en bioinformática: privacidad de datos genómicos, consentimiento informado, compartición de datos, propiedad intelectual y marcos regulatorios internacionales.",
    "facultad": "BIF",
    "nivel": "L4",
    "color": "#059669",
    "modulos": [
      { "titulo": "Ética en Datos Genómicos", "lecciones": [
        { "titulo": "Privacidad y confidencialidad de datos genómicos", "archivo": "L001.html" },
        { "titulo": "Consentimiento informado", "archivo": "L002.html" },
        { "titulo": "Anonimización y reidentificación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Regulación y Cumplimiento", "lecciones": [
        { "titulo": "GDPR y protección de datos", "archivo": "L005.html" },
        { "titulo": "HIPAA y datos de salud", "archivo": "L006.html" },
        { "titulo": "Marcos regulatorios internacionales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Compartición de Datos", "lecciones": [
        { "titulo": "Repositorios de datos abiertos", "archivo": "L009.html" },
        { "titulo": "Acuerdos de intercambio de datos", "archivo": "L010.html" },
        { "titulo": "Propiedad intelectual en bioinformática", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Casos y Aplicaciones", "lecciones": [
        { "titulo": "Casos de estudio éticos", "archivo": "L013.html" },
        { "titulo": "Marco ético para la práctica profesional", "archivo": "L014.html" }
      ]}
    ]
  }
];