// ============================================================================
// Open Knowledge - Definición de cursos para llenar vacíos curriculares (Fase 6)
// 9 cursos nuevos para cubrir vacíos detectados en auditoría curricular
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CSC: Estructuras de Datos ============
  {
    "id": "csc-dat-001",
    "cursoId": "CSC-DAT-001",
    "titulo": "Estructuras de Datos",
    "descripcion": "Listas, pilas, colas, árboles binarios, tablas hash, grafos, algoritmos de búsqueda y ordenamiento, análisis de complejidad.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Listas y pilas", "lecciones": [
        { "titulo": "Listas enlazadas", "archivo": "L001.html" },
        { "titulo": "Pilas (stack)", "archivo": "L002.html" },
        { "titulo": "Aplicaciones de pilas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Colas", "lecciones": [
        { "titulo": "Colas (queue)", "archivo": "L005.html" },
        { "titulo": "Colas de prioridad", "archivo": "L006.html" },
        { "titulo": "Colas circulares", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Árboles binarios", "lecciones": [
        { "titulo": "Árboles binarios de búsqueda", "archivo": "L009.html" },
        { "titulo": "Recorridos de árboles", "archivo": "L010.html" },
        { "titulo": "Árboles AVL", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Tablas hash", "lecciones": [
        { "titulo": "Funciones hash", "archivo": "L013.html" },
        { "titulo": "Resolución de colisiones", "archivo": "L014.html" },
        { "titulo": "Tablas hash en la práctica", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Grafos", "lecciones": [
        { "titulo": "Representación de grafos", "archivo": "L017.html" },
        { "titulo": "BFS y DFS", "archivo": "L018.html" },
        { "titulo": "Algoritmos de camino más corto", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Diseño de estructura de datos", "archivo": "L021.html" },
        { "titulo": "Implementación y pruebas", "archivo": "L022.html" },
        { "titulo": "Documentación y presentación", "archivo": "L023.html" }
      ]}
    ]
  },

  // ============ CSC: Algoritmos ============
  {
    "id": "csc-alg-001",
    "cursoId": "CSC-ALG-001",
    "titulo": "Algoritmos",
    "descripcion": "Análisis de complejidad (Big O), dividir y vencer, programación greedy, programación dinámica, backtracking, algoritmos de ordenamiento avanzado.",
    "facultad": "CSC",
    "nivel": "L2-L3",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Complejidad computacional", "lecciones": [
        { "titulo": "Notación Big O", "archivo": "L001.html" },
        { "titulo": "Complejidad temporal y espacial", "archivo": "L002.html" },
        { "titulo": "Análisis de algoritmos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Dividir y vencer", "lecciones": [
        { "titulo": "Estrategia divide and conquer", "archivo": "L005.html" },
        { "titulo": "Merge sort", "archivo": "L006.html" },
        { "titulo": "Quick sort", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Algoritmos greedy", "lecciones": [
        { "titulo": "Enfoque greedy", "archivo": "L009.html" },
        { "titulo": "Problema del cambio", "archivo": "L010.html" },
        { "titulo": "Árboles de expansión mínima", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Programación dinámica", "lecciones": [
        { "titulo": "Principio de optimalidad", "archivo": "L013.html" },
        { "titulo": "Fibonacci con memoización", "archivo": "L014.html" },
        { "titulo": "Problema de la mochila", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Backtracking", "lecciones": [
        { "titulo": "Backtracking", "archivo": "L017.html" },
        { "titulo": "Problema de las N reinas", "archivo": "L018.html" },
        { "titulo": "Búsqueda en profundidad con poda", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Selección de algoritmo", "archivo": "L021.html" },
        { "titulo": "Implementación y optimización", "archivo": "L022.html" },
        { "titulo": "Documentación y presentación", "archivo": "L023.html" }
      ]}
    ]
  },

  // ============ IAI: Procesamiento de Lenguaje Natural ============
  {
    "id": "iai-nlp-003",
    "cursoId": "IAI-NLP-003",
    "titulo": "Procesamiento de Lenguaje Natural Avanzado",
    "descripcion": "Transformers avanzados, BERT, GPT, fine-tuning de modelos de lenguaje, generación de texto, resumen automático, traducción automática, análisis de sentimientos avanzado.",
    "facultad": "IAI",
    "nivel": "L3",
    "color": "#a855f7",
    "modulos": [
      { "titulo": "Transformers avanzados", "lecciones": [
        { "titulo": "Arquitectura Transformer profunda", "archivo": "L001.html" },
        { "titulo": "Atención multi-cabeza avanzada", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "BERT y modelos bidireccionales", "lecciones": [
        { "titulo": "Arquitectura BERT", "archivo": "L004.html" },
        { "titulo": "Fine-tuning de BERT", "archivo": "L005.html" },
        { "titulo": "Aplicaciones de BERT", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "GPT y modelos autorregresivos", "lecciones": [
        { "titulo": "Arquitectura GPT", "archivo": "L008.html" },
        { "titulo": "Generación de texto", "archivo": "L009.html" },
        { "titulo": "Fine-tuning de GPT", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Generación de texto y resumen", "lecciones": [
        { "titulo": "Resumen automático", "archivo": "L012.html" },
        { "titulo": "Generación controlada", "archivo": "L013.html" },
        { "titulo": "Evaluación de generación", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Traducción y análisis avanzado", "lecciones": [
        { "titulo": "Traducción automática neural", "archivo": "L016.html" },
        { "titulo": "Análisis de sentimientos avanzado", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Diseño de sistema NLP", "archivo": "L019.html" },
        { "titulo": "Implementación", "archivo": "L020.html" },
        { "titulo": "Documentación y presentación", "archivo": "L021.html" }
      ]}
    ]
  },

  // ============ DAT: Machine Learning ============
  {
    "id": "dat-ml-001",
    "cursoId": "DAT-ML-001",
    "titulo": "Machine Learning",
    "descripcion": "Regresión, clasificación, clustering, árboles de decisión, bosques aleatorios, SVM, redes neuronales básicas, evaluación de modelos, validación cruzada, scikit-learn.",
    "facultad": "DAT",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Regresión y clasificación", "lecciones": [
        { "titulo": "Regresión lineal", "archivo": "L001.html" },
        { "titulo": "Regresión logística", "archivo": "L002.html" },
        { "titulo": "Clasificación binaria y multiclase", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Árboles y bosques aleatorios", "lecciones": [
        { "titulo": "Árboles de decisión", "archivo": "L005.html" },
        { "titulo": "Bosques aleatorios", "archivo": "L006.html" },
        { "titulo": "Gradient boosting", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "SVM y vecinos más cercanos", "lecciones": [
        { "titulo": "Máquinas de soporte vectorial", "archivo": "L009.html" },
        { "titulo": "k-NN", "archivo": "L010.html" },
        { "titulo": "Naive Bayes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Redes neuronales básicas", "lecciones": [
        { "titulo": "Perceptrón", "archivo": "L013.html" },
        { "titulo": "Redes neuronales feedforward", "archivo": "L014.html" },
        { "titulo": "Backpropagation", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Evaluación y validación", "lecciones": [
        { "titulo": "Métricas de evaluación", "archivo": "L017.html" },
        { "titulo": "Validación cruzada", "archivo": "L018.html" },
        { "titulo": "Sobreajuste y bajoajuste", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Pipeline de ML", "archivo": "L021.html" },
        { "titulo": "Implementación con scikit-learn", "archivo": "L022.html" },
        { "titulo": "Documentación y presentación", "archivo": "L023.html" }
      ]}
    ]
  },

  // ============ SWE: Ingeniería de Software Avanzada ============
  {
    "id": "swe-arc-001",
    "cursoId": "SWE-ARC-001",
    "titulo": "Ingeniería de Software Avanzada",
    "descripcion": "Arquitectura de software, patrones de diseño avanzados, pruebas de software, integración continua, despliegue continuo, DevOps, microservicios, calidad de software.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Arquitectura de software", "lecciones": [
        { "titulo": "Patrones de arquitectura", "archivo": "L001.html" },
        { "titulo": "Arquitectura hexagonal", "archivo": "L002.html" },
        { "titulo": "Arquitectura basada en eventos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Pruebas de software", "lecciones": [
        { "titulo": "TDD y BDD", "archivo": "L005.html" },
        { "titulo": "Pruebas de integración", "archivo": "L006.html" },
        { "titulo": "Pruebas de aceptación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "CI/CD y DevOps", "lecciones": [
        { "titulo": "Integración continua", "archivo": "L009.html" },
        { "titulo": "Despliegue continuo", "archivo": "L010.html" },
        { "titulo": "Prácticas DevOps", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Microservicios", "lecciones": [
        { "titulo": "Diseño de microservicios", "archivo": "L013.html" },
        { "titulo": "Comunicación entre servicios", "archivo": "L014.html" },
        { "titulo": "Orquestación de contenedores", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Calidad de software", "lecciones": [
        { "titulo": "Métricas de calidad", "archivo": "L017.html" },
        { "titulo": "Análisis estático de código", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Diseño de sistema", "archivo": "L020.html" },
        { "titulo": "Implementación", "archivo": "L021.html" },
        { "titulo": "Documentación y presentación", "archivo": "L022.html" }
      ]}
    ]
  },

  // ============ SWE: Patrones de Diseño Avanzados ============
  {
    "id": "swe-pat-001",
    "cursoId": "SWE-PAT-001",
    "titulo": "Patrones de Diseño Avanzados",
    "descripcion": "Patrones GoF avanzados, patrones de concurrencia, patrones empresariales, patrones de datos, patrones de presentación, anti-patrones, refactoring avanzado.",
    "facultad": "SWE",
    "nivel": "L3",
    "color": "#14b8a6",
    "modulos": [
      { "titulo": "Patrones GoF avanzados", "lecciones": [
        { "titulo": "Patrones creacionales avanzados", "archivo": "L001.html" },
        { "titulo": "Patrones estructurales avanzados", "archivo": "L002.html" },
        { "titulo": "Patrones comportamentales avanzados", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Patrones de concurrencia", "lecciones": [
        { "titulo": "Active Object", "archivo": "L005.html" },
        { "titulo": "Monitor Object", "archivo": "L006.html" },
        { "titulo": "Reactor", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Patrones empresariales", "lecciones": [
        { "titulo": "Domain Logic", "archivo": "L009.html" },
        { "titulo": "Data Source", "archivo": "L010.html" },
        { "titulo": "Object-Relational", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Patrones de presentación", "lecciones": [
        { "titulo": "MVC y variantes", "archivo": "L013.html" },
        { "titulo": "MVP y MVVM", "archivo": "L014.html" },
        { "titulo": "Front Controller", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Anti-patrones y refactoring", "lecciones": [
        { "titulo": "Anti-patrones comunes", "archivo": "L017.html" },
        { "titulo": "Refactoring avanzado", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Diseño con patrones", "archivo": "L020.html" },
        { "titulo": "Implementación y pruebas", "archivo": "L021.html" },
        { "titulo": "Documentación y presentación", "archivo": "L022.html" }
      ]}
    ]
  },

  // ============ LNG: Redacción Académica y Profesional ============
  {
    "id": "lng-red-001",
    "cursoId": "LNG-RED-001",
    "titulo": "Redacción Académica y Profesional",
    "descripcion": "Técnicas de redacción académica, estructura de ensayos y artículos, citas y referencias (APA), revisión y edición, escritura técnica, comunicación escrita profesional.",
    "facultad": "LNG",
    "nivel": "L1",
    "color": "#0f766e",
    "modulos": [
      { "titulo": "Fundamentos de redacción", "lecciones": [
        { "titulo": "Proceso de escritura", "archivo": "L001.html" },
        { "titulo": "Estructura del párrafo", "archivo": "L002.html" },
        { "titulo": "Coherencia y cohesión", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Redacción académica", "lecciones": [
        { "titulo": "Ensayo académico", "archivo": "L005.html" },
        { "titulo": "Artículo de investigación", "archivo": "L006.html" },
        { "titulo": "Tesis y monografía", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Citas y referencias", "lecciones": [
        { "titulo": "Estilo APA", "archivo": "L009.html" },
        { "titulo": "Citas textuales y parafraseadas", "archivo": "L010.html" },
        { "titulo": "Bibliografía", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Escritura técnica", "lecciones": [
        { "titulo": "Documentación técnica", "archivo": "L013.html" },
        { "titulo": "Informes técnicos", "archivo": "L014.html" },
        { "titulo": "Manuales de usuario", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Revisión y edición", "lecciones": [
        { "titulo": "Revisión de textos", "archivo": "L017.html" },
        { "titulo": "Edición de estilo", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Redacción de artículo académico", "archivo": "L020.html" },
        { "titulo": "Revisión final", "archivo": "L021.html" },
        { "titulo": "Presentación", "archivo": "L022.html" }
      ]}
    ]
  },

  // ============ LNG: Oratoria y Comunicación Pública ============
  {
    "id": "lng-ora-001",
    "cursoId": "LNG-ORA-001",
    "titulo": "Oratoria y Comunicación Pública",
    "descripcion": "Técnicas de hablar en público, estructura de presentaciones, comunicación verbal y no verbal, manejo del escenario, persuasión, debates, presentaciones profesionales.",
    "facultad": "LNG",
    "nivel": "L1",
    "color": "#0f766e",
    "modulos": [
      { "titulo": "Fundamentos de oratoria", "lecciones": [
        { "titulo": "Qué es la oratoria", "archivo": "L001.html" },
        { "titulo": "Elementos de la comunicación", "archivo": "L002.html" },
        { "titulo": "Superar el miedo escénico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Estructura de presentaciones", "lecciones": [
        { "titulo": "Introducción, desarrollo y conclusión", "archivo": "L005.html" },
        { "titulo": "Narrativa en presentaciones", "archivo": "L006.html" },
        { "titulo": "Ayudas visuales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Comunicación no verbal", "lecciones": [
        { "titulo": "Lenguaje corporal", "archivo": "L009.html" },
        { "titulo": "Contacto visual", "archivo": "L010.html" },
        { "titulo": "Gestos y movimiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Persuasión y argumentación", "lecciones": [
        { "titulo": "Técnicas de persuasión", "archivo": "L013.html" },
        { "titulo": "Estructura de argumentos", "archivo": "L014.html" },
        { "titulo": "Manejo de objeciones", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Presentaciones profesionales", "lecciones": [
        { "titulo": "Presentaciones de negocios", "archivo": "L017.html" },
        { "titulo": "Debates y paneles", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Preparación de presentación", "archivo": "L020.html" },
        { "titulo": "Entrega de presentación", "archivo": "L021.html" },
        { "titulo": "Retroalimentación y cierre", "archivo": "L022.html" }
      ]}
    ]
  },

  // ============ LRN: Productividad Personal y Gestión del Tiempo ============
  {
    "id": "lrn-pro-001",
    "cursoId": "LRN-PRO-001",
    "titulo": "Productividad Personal y Gestión del Tiempo",
    "descripcion": "Métodos de productividad, gestión del tiempo, priorización (matriz de Eisenhower), técnicas de enfoque (Pomodoro), organización personal, herramientas de productividad, hábitos efectivos.",
    "facultad": "LRN",
    "nivel": "L1",
    "color": "#059669",
    "modulos": [
      { "titulo": "Fundamentos de productividad", "lecciones": [
        { "titulo": "Qué es la productividad", "archivo": "L001.html" },
        { "titulo": "Mitos y realidades", "archivo": "L002.html" },
        { "titulo": "Ciclo de productividad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Gestión del tiempo", "lecciones": [
        { "titulo": "Matriz de Eisenhower", "archivo": "L005.html" },
        { "titulo": "Técnica Pomodoro", "archivo": "L006.html" },
        { "titulo": "Time blocking", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Enfoque y concentración", "lecciones": [
        { "titulo": "Técnicas de enfoque", "archivo": "L009.html" },
        { "titulo": "Gestión de distracciones", "archivo": "L010.html" },
        { "titulo": "Trabajo profundo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Organización personal", "lecciones": [
        { "titulo": "Sistemas de organización", "archivo": "L013.html" },
        { "titulo": "Listas de tareas", "archivo": "L014.html" },
        { "titulo": "Calendarios y planificadores", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Hábitos y rutinas", "lecciones": [
        { "titulo": "Formación de hábitos", "archivo": "L017.html" },
        { "titulo": "Rutinas matutinas y nocturnas", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Sistema personal de productividad", "archivo": "L020.html" },
        { "titulo": "Implementación y seguimiento", "archivo": "L021.html" },
        { "titulo": "Presentación y cierre", "archivo": "L022.html" }
      ]}
    ]
  }
];
