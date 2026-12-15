// ============================================================================
// Open Knowledge - Definición de cursos L0 con módulos y lecciones
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ MATEMÁTICAS ============
  {
    "id": "mat-alg-001",
    "cursoId": "MAT-ALG-001",
    "titulo": "Álgebra elemental",
    "descripcion": "Números enteros, operaciones con enteros, valor absoluto, orden de operaciones, expresiones algebraicas básicas, ecuaciones lineales de una variable.",
    "facultad": "MAT",
    "nivel": "L0-L1",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Lenguaje algebraico", "lecciones": [
        { "titulo": "Variables, constantes y coeficientes", "archivo": "L001.html" },
        { "titulo": "Expresiones algebraicas y términos semejantes", "archivo": "L002.html" },
        { "titulo": "Evaluación de expresiones algebraicas", "archivo": "L003.html" },
        { "titulo": "Lenguaje algebraico en problemas", "archivo": "L004.html" }
      ]},
      { "titulo": "Monomios", "lecciones": [
        { "titulo": "Qué es un monomio", "archivo": "L005.html" },
        { "titulo": "Suma y resta de monomios semejantes", "archivo": "L006.html" },
        { "titulo": "Multiplicación de monomios", "archivo": "L007.html" },
        { "titulo": "División de monomios", "archivo": "L008.html" }
      ]},
      { "titulo": "Polinomios", "lecciones": [
        { "titulo": "Qué es un polinomio", "archivo": "L009.html" },
        { "titulo": "Suma y resta de polinomios", "archivo": "L010.html" },
        { "titulo": "Multiplicación de polinomios", "archivo": "L011.html" },
        { "titulo": "División simple de polinomios", "archivo": "L012.html" }
      ]},
      { "titulo": "Ecuaciones de primer grado", "lecciones": [
        { "titulo": "Planteo de ecuaciones lineales", "archivo": "L013.html" },
        { "titulo": "Resolución por despeje", "archivo": "L014.html" },
        { "titulo": "Ecuaciones con fracciones", "archivo": "L015.html" },
        { "titulo": "Ecuaciones con paréntesis", "archivo": "L016.html" },
        { "titulo": "Problemas con ecuaciones de primer grado", "archivo": "L017.html" }
      ]},
      { "titulo": "Sistemas de ecuaciones", "lecciones": [
        { "titulo": "Sistemas de dos ecuaciones lineales", "archivo": "L018.html" },
        { "titulo": "Método de sustitución", "archivo": "L019.html" },
        { "titulo": "Método de igualación", "archivo": "L020.html" },
        { "titulo": "Método de reducción", "archivo": "L021.html" },
        { "titulo": "Problemas con sistemas de ecuaciones", "archivo": "L022.html" }
      ]},
      { "titulo": "Desigualdades", "lecciones": [
        { "titulo": "Desigualdades de primer grado", "archivo": "L023.html" },
        { "titulo": "Resolución y representación en recta numérica", "archivo": "L024.html" },
        { "titulo": "Problemas con desigualdades", "archivo": "L025.html" }
      ]},
      { "titulo": "Funciones lineales", "lecciones": [
        { "titulo": "Plano cartesiano y pares ordenados", "archivo": "L026.html" },
        { "titulo": "Graficar funciones lineales", "archivo": "L027.html" },
        { "titulo": "Pendiente e intersecciones", "archivo": "L028.html" },
        { "titulo": "Interpretación de gráficas lineales", "archivo": "L029.html" }
      ]},
      { "titulo": "Potencias", "lecciones": [
        { "titulo": "Potencias con exponentes enteros positivos", "archivo": "L030.html" },
        { "titulo": "Propiedades de las potencias", "archivo": "L031.html" },
        { "titulo": "Potencias de productos y cocientes", "archivo": "L032.html" },
        { "titulo": "Aplicaciones de potencias", "archivo": "L033.html" }
      ]},
      { "titulo": "Modelado de problemas", "lecciones": [
        { "titulo": "De palabras a expresiones algebraicas", "archivo": "L034.html" },
        { "titulo": "Planteo de ecuaciones a partir de problemas", "archivo": "L035.html" },
        { "titulo": "Resolución de problemas verbales", "archivo": "L036.html" },
        { "titulo": "Verificación de soluciones", "archivo": "L037.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Plan de ahorro y gastos con álgebra", "archivo": "L038.html" }
      ]}
    ]
  },
  {
    "id": "mat-dis-002",
    "cursoId": "MAT-DIS-002",
    "titulo": "Lógica matemática",
    "descripcion": "Lógica proposicional, conectivos lógicos, tablas de verdad, equivalencias lógicas, cuantificadores, lógica de predicados, demostraciones formales.",
    "facultad": "MAT",
    "nivel": "L0-L1",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Lógica proposicional", "lecciones": [
        { "titulo": "Proposiciones y valores de verdad", "archivo": "L001.html" },
        { "titulo": "Conectivos lógicos: negación, conjunción, disyunción", "archivo": "L002.html" },
        { "titulo": "Implicación y bicondicional", "archivo": "L003.html" },
        { "titulo": "Tablas de verdad", "archivo": "L004.html" },
        { "titulo": "Equivalencias lógicas", "archivo": "L005.html" },
        { "titulo": "Leyes de De Morgan", "archivo": "L006.html" }
      ]},
      { "titulo": "Lógica de predicados", "lecciones": [
        { "titulo": "Cuantificadores universales y existenciales", "archivo": "L007.html" },
        { "titulo": "Proposiciones con cuantificadores", "archivo": "L008.html" },
        { "titulo": "Negación de cuantificadores", "archivo": "L009.html" },
        { "titulo": "Relación entre cuantificadores", "archivo": "L010.html" }
      ]},
      { "titulo": "Demostraciones formales", "lecciones": [
        { "titulo": "Reglas de inferencia", "archivo": "L011.html" },
        { "titulo": "Demostración directa", "archivo": "L012.html" },
        { "titulo": "Demostración por contrapositiva", "archivo": "L013.html" },
        { "titulo": "Demostración por contradicción", "archivo": "L014.html" },
        { "titulo": "Falacias lógicas comunes", "archivo": "L015.html" },
        { "titulo": "Proyecto: demostración formal completa", "archivo": "L016.html" },
        { "titulo": "Repaso y evaluación final", "archivo": "L017.html" }
      ]}
    ]
  },
  {
    "id": "mat-geo-001",
    "cursoId": "MAT-GEO-001",
    "titulo": "Geometría plana y espacial",
    "descripcion": "Puntos, rectas, ángulos, triángulos, cuadriláteros, círculos, perímetro, área, volumen de sólidos simples.",
    "facultad": "MAT",
    "nivel": "L0-L1",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Elementos básicos de la geometría", "lecciones": [
        { "titulo": "Puntos, rectas y planos", "archivo": "L001.html" },
        { "titulo": "Ángulos y sus tipos", "archivo": "L002.html" },
        { "titulo": "Operaciones con ángulos", "archivo": "L003.html" },
        { "titulo": "Paralelismo y perpendicularidad", "archivo": "L004.html" }
      ]},
      { "titulo": "Triángulos", "lecciones": [
        { "titulo": "Tipos de triángulos", "archivo": "L005.html" },
        { "titulo": "Propiedades de los triángulos", "archivo": "L006.html" },
        { "titulo": "Suma de ángulos internos", "archivo": "L007.html" },
        { "titulo": "Triángulos congruentes y semejantes", "archivo": "L008.html" }
      ]},
      { "titulo": "Cuadriláteros y polígonos", "lecciones": [
        { "titulo": "Tipos de cuadriláteros", "archivo": "L009.html" },
        { "titulo": "Propiedades de paralelogramos", "archivo": "L010.html" },
        { "titulo": "Polígonos regulares", "archivo": "L011.html" },
        { "titulo": "Ángulos de un polígono", "archivo": "L012.html" }
      ]},
      { "titulo": "Círculos", "lecciones": [
        { "titulo": "Elementos de la circunferencia", "archivo": "L013.html" },
        { "titulo": "Ángulos en la circunferencia", "archivo": "L014.html" },
        { "titulo": "Longitud de arco y área de sector", "archivo": "L015.html" },
        { "titulo": "Problemas con círculos", "archivo": "L016.html" }
      ]},
      { "titulo": "Áreas y volúmenes", "lecciones": [
        { "titulo": "Perímetro y área de figuras planas", "archivo": "L017.html" },
        { "titulo": "Volumen de sólidos simples", "archivo": "L018.html" },
        { "titulo": "Teorema de Pitágoras", "archivo": "L019.html" },
        { "titulo": "Aplicaciones del teorema de Pitágoras", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "mat-geo-002",
    "cursoId": "MAT-GEO-002",
    "titulo": "Trigonometría",
    "descripcion": "Razones trigonométricas en triángulos rectángulos, círculo unitario, identidades básicas, resolución de triángulos.",
    "facultad": "MAT",
    "nivel": "L0-L1",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Razones trigonométricas", "lecciones": [
        { "titulo": "Senado, coseno y tangente", "archivo": "L001.html" },
        { "titulo": "Razones en triángulos rectángulos", "archivo": "L002.html" },
        { "titulo": "Calculo de razones trigonométricas", "archivo": "L003.html" },
        { "titulo": "Aplicaciones básicas", "archivo": "L004.html" }
      ]},
      { "titulo": "Círculo unitario", "lecciones": [
        { "titulo": "Definición del círculo unitario", "archivo": "L005.html" },
        { "titulo": "Coordenadas en el círculo unitario", "archivo": "L006.html" },
        { "titulo": "Valores especiales", "archivo": "L007.html" },
        { "titulo": "Relación con razonies trigonométricas", "archivo": "L008.html" }
      ]},
      { "titulo": "Identidades trigonométricas", "lecciones": [
        { "titulo": "Identidad pitagórica", "archivo": "L009.html" },
        { "titulo": "Identidades recíprocas y cociente", "archivo": "L010.html" },
        { "titulo": "Simplificación de expresiones", "archivo": "L011.html" },
        { "titulo": "Verificación de identidades", "archivo": "L012.html" }
      ]},
      { "titulo": "Resolución de triángulos", "lecciones": [
        { "titulo": "Resolver triángulos rectángulos", "archivo": "L013.html" },
        { "titulo": "Problemas de altura y distancia", "archivo": "L014.html" },
        { "titulo": "Proyectos de aplicación", "archivo": "L015.html" }
      ]}
    ]
  },
  // ============ COMPUTACIÓN ============
  {
    "id": "csc-fou-001",
    "cursoId": "CSC-FOU-001",
    "titulo": "Introducción a la computación",
    "descripcion": "Historia de la computación, hardware, software, sistemas operativos, redes, algoritmos y fundamentos de programación.",
    "facultad": "CSC",
    "nivel": "L0-L1",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Qué es una computadora", "lecciones": [
        { "titulo": "Historia de la computación", "archivo": "L001.html" },
        { "titulo": "Componentes de hardware", "archivo": "L002.html" },
        { "titulo": "Entrada y salida de datos", "archivo": "L003.html" },
        { "titulo": "Almacenamiento y memoria", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistemas operativos", "lecciones": [
        { "titulo": "Qué es un sistema operativo", "archivo": "L005.html" },
        { "titulo": "Windows, macOS y Linux", "archivo": "L006.html" },
        { "titulo": "Archivos y carpetas", "archivo": "L007.html" },
        { "titulo": "Configuración básica del sistema", "archivo": "L008.html" }
      ]},
      { "titulo": "Navegación web", "lecciones": [
        { "titulo": "Navegadores web", "archivo": "L009.html" },
        { "titulo": "Buscadores y URLs", "archivo": "L010.html" },
        { "titulo": "Hipervínculos y navegación", "archivo": "L011.html" },
        { "titulo": "Pestañas y favoritos", "archivo": "L012.html" }
      ]},
      { "titulo": "Internet y redes", "lecciones": [
        { "titulo": "Cómo funciona Internet", "archivo": "L013.html" },
        { "titulo": "Direcciones IP", "archivo": "L014.html" },
        { "titulo": "Wi-Fi y redes inalámbricas", "archivo": "L015.html" },
        { "titulo": "DNS y nombres de dominio", "archivo": "L016.html" }
      ]},
      { "titulo": "Seguridad digital", "lecciones": [
        { "titulo": "Contraseñas seguras", "archivo": "L017.html" },
        { "titulo": "Phishing y malware", "archivo": "L018.html" },
        { "titulo": "Protección de dispositivos", "archivo": "L019.html" },
        { "titulo": "Actualizaciones de seguridad", "archivo": "L020.html" }
      ]},
      { "titulo": "Correo electrónico", "lecciones": [
        { "titulo": "Cuentas de correo electrónico", "archivo": "L021.html" },
        { "titulo": "Envío y recepción de correos", "archivo": "L022.html" },
        { "titulo": "Adjuntos y firmas", "archivo": "L023.html" },
        { "titulo": "Organización con etiquetas y carpetas", "archivo": "L024.html" }
      ]},
      { "titulo": "Oficina básica", "lecciones": [
        { "titulo": "Procesador de texto", "archivo": "L025.html" },
        { "titulo": "Hoja de cálculo", "archivo": "L026.html" },
        { "titulo": "Presentaciones", "archivo": "L027.html" },
        { "titulo": "Integración de herramientas de oficina", "archivo": "L028.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Mi primera computadora: configuración y uso seguro", "archivo": "L029.html" }
      ]}
    ]
  },
  {
    "id": "csc-fou-002",
    "cursoId": "CSC-FOU-002",
    "titulo": "Pensamiento computacional",
    "descripcion": "Descomposición, reconocimiento de patrones, abstracción, diseño de algoritmos, pseudocódigo y diagramas de flujo.",
    "facultad": "CSC",
    "nivel": "L0-L1",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Descomposición de problemas", "lecciones": [
        { "titulo": "Qué es la descomposición", "archivo": "L001.html" },
        { "titulo": "Descomponer un problema en partes", "archivo": "L002.html" },
        { "titulo": "Ejercicios de descomposición", "archivo": "L003.html" },
        { "titulo": "Aplicación en la vida cotidiana", "archivo": "L004.html" }
      ]},
      { "titulo": "Reconocimiento de patrones", "lecciones": [
        { "titulo": "Qué es el reconocimiento de patrones", "archivo": "L005.html" },
        { "titulo": "Identificar patrones en datos", "archivo": "L006.html" },
        { "titulo": "Patrones en secuencias numéricas", "archivo": "L007.html" },
        { "titulo": "Patrones en problemas reales", "archivo": "L008.html" }
      ]},
      { "titulo": "Abstracción", "lecciones": [
        { "titulo": "Qué es la abstracción", "archivo": "L009.html" },
        { "titulo": "Abstraer detalles irrelevantes", "archivo": "L010.html" },
        { "titulo": "Modelos simplificados", "archivo": "L011.html" },
        { "titulo": "Ejercicios de abstracción", "archivo": "L012.html" }
      ]},
      { "titulo": "Diseño de algoritmos", "lecciones": [
        { "titulo": "Qué es un algoritmo", "archivo": "L013.html" },
        { "titulo": "Pasos para diseñar un algoritmo", "archivo": "L014.html" },
        { "titulo": "Algoritmos simples", "archivo": "L015.html" },
        { "titulo": "Optimización de algoritmos", "archivo": "L016.html" }
      ]}
    ]
  },
  // ============ INTELIGENCIA ARTIFICIAL ============
  {
    "id": "iai-fou-001",
    "cursoId": "IAI-FOU-001",
    "titulo": "Introducción a la inteligencia artificial",
    "descripcion": "Historia de la IA, tipos de IA, aprendizaje automático, redes neuronales, ética de la IA y aplicaciones prácticas.",
    "facultad": "IAI",
    "nivel": "L0-L1",
    "color": "#a855f7",
    "modulos": [
      { "titulo": "Historia de la IA", "lecciones": [
        { "titulo": "Orígenes de la inteligencia artificial", "archivo": "L001.html" },
        { "titulo": "Hitos históricos de la IA", "archivo": "L002.html" },
        { "titulo": "Pioneros de la IA", "archivo": "L003.html" },
        { "titulo": "El test de Turing", "archivo": "L004.html" }
      ]},
      { "titulo": "Tipos de IA", "lecciones": [
        { "titulo": "IA débil vs IA fuerte", "archivo": "L005.html" },
        { "titulo": "IA reactiva y con memoria limitada", "archivo": "L006.html" },
        { "titulo": "IA con teoría de la mente y autoconciencia", "archivo": "L007.html" },
        { "titulo": "Clasificación de sistemas de IA", "archivo": "L008.html" }
      ]},
      { "titulo": "Aprendizaje automático", "lecciones": [
        { "titulo": "Qué es el aprendizaje automático", "archivo": "L009.html" },
        { "titulo": "Aprendizaje supervisado", "archivo": "L010.html" },
        { "titulo": "Aprendizaje no supervisado", "archivo": "L011.html" },
        { "titulo": "Aprendizaje por refuerzo", "archivo": "L012.html" },
        { "titulo": "Aplicaciones del machine learning", "archivo": "L013.html" }
      ]},
      { "titulo": "Redes neuronales", "lecciones": [
        { "titulo": "Neuronas artificiales", "archivo": "L014.html" },
        { "titulo": "Arquitectura de redes neuronales", "archivo": "L015.html" },
        { "titulo": "Entrenamiento de redes neuronales", "archivo": "L016.html" },
        { "titulo": "Deep learning", "archivo": "L017.html" }
      ]},
      { "titulo": "Ética y aplicaciones", "lecciones": [
        { "titulo": "Ética de la IA", "archivo": "L018.html" },
        { "titulo": "Sesgos en algoritmos", "archivo": "L019.html" },
        { "titulo": "Aplicaciones prácticas de la IA", "archivo": "L020.html" },
        { "titulo": "Futuro de la inteligencia artificial", "archivo": "L021.html" },
        { "titulo": "Proyecto integrador", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "iai-fou-002",
    "cursoId": "IAI-FOU-002",
    "titulo": "Historia y evolución de la IA",
    "descripcion": "Orígenes de la IA, hitos históricos, invierno de la IA, aprendizaje profundo, IA generativa y futuro de la inteligencia artificial.",
    "facultad": "IAI",
    "nivel": "L0-L1",
    "color": "#a855f7",
    "modulos": [
      { "titulo": "Orígenes de la IA", "lecciones": [
        { "titulo": "Autómatas y pensamiento mecánico", "archivo": "L001.html" },
        { "titulo": "El nacimiento de la IA (1956)", "archivo": "L002.html" },
        { "titulo": "Programas tempranos de IA", "archivo": "L003.html" },
        { "titulo": "Pioneros y sus contribuciones", "archivo": "L004.html" }
      ]},
      { "titulo": "Hitos históricos", "lecciones": [
        { "titulo": "El programa Logic Theorist", "archivo": "L005.html" },
        { "titulo": "El programa General Problem Solver", "archivo": "L006.html" },
        { "titulo": "Sistemas expertos", "archivo": "L007.html" },
        { "titulo": "Deep Blue y el ajedrez", "archivo": "L008.html" },
        { "titulo": "Watson y Jeopardy", "archivo": "L009.html" },
        { "titulo": "AlphaGo y Go", "archivo": "L010.html" },
        { "titulo": "Otros hitos importantes", "archivo": "L011.html" },
        { "titulo": "Resumen de hitos", "archivo": "L012.html" }
      ]},
      { "titulo": "Invierno de la IA", "lecciones": [
        { "titulo": "Qué fue el invierno de la IA", "archivo": "L013.html" },
        { "titulo": "Causas del estancamiento", "archivo": "L014.html" },
        { "titulo": "Lecciones aprendidas", "archivo": "L015.html" }
      ]},
      { "titulo": "Aprendizaje profundo y IA generativa", "lecciones": [
        { "titulo": "El regreso de las redes neuronales", "archivo": "L016.html" },
        { "titulo": "Aprendizaje profundo", "archivo": "L017.html" },
        { "titulo": "IA generativa", "archivo": "L018.html" },
        { "titulo": "Modelos de lenguaje grandes", "archivo": "L019.html" }
      ]},
      { "titulo": "Futuro de la IA", "lecciones": [
        { "titulo": "Tendencias actuales", "archivo": "L020.html" },
        { "titulo": "Desafíos éticos y sociales", "archivo": "L021.html" },
        { "titulo": "IA y el futuro del trabajo", "archivo": "L022.html" },
        { "titulo": "Conclusiones", "archivo": "L023.html" }
      ]}
    ]
  },
  // ============ IDIOMAS ============
  {
    "id": "lng-eng-001",
    "cursoId": "LNG-ENG-001",
    "titulo": "Inglés inicial A1-A2",
    "descripcion": "Gramática básica, vocabulario esencial, pronunciación, comprensión auditiva y expresión oral en nivel A1-A2 del Marco Común Europeo.",
    "facultad": "LNG",
    "nivel": "L0-L1",
    "color": "#3b82f6",
    "modulos": [
      { "titulo": "Gramática básica A1", "lecciones": [
        { "titulo": "El verbo to be", "archivo": "L001.html" },
        { "titulo": "Pronombres personales y posesivos", "archivo": "L002.html" },
        { "titulo": "Artículos y sustantivos", "archivo": "L003.html" },
        { "titulo": "Adjetivos básicos", "archivo": "L004.html" },
        { "titulo": "Presente simple", "archivo": "L005.html" },
        { "titulo": "Preguntas y respuestas cortas", "archivo": "L006.html" },
        { "titulo": "Repaso gramática A1", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo A1", "archivo": "L008.html" }
      ]},
      { "titulo": "Vocabulario esencial A1", "lecciones": [
        { "titulo": "Saludos y presentaciones", "archivo": "L009.html" },
        { "titulo": "Números y colores", "archivo": "L010.html" },
        { "titulo": "Familia y relaciones", "archivo": "L011.html" },
        { "titulo": "Casa y muebles", "archivo": "L012.html" },
        { "titulo": "Comidas y bebidas", "archivo": "L013.html" },
        { "titulo": "Días, meses y estaciones", "archivo": "L014.html" },
        { "titulo": "Repaso vocabulario A1", "archivo": "L015.html" },
        { "titulo": "Evaluación vocabulario A1", "archivo": "L016.html" }
      ]},
      { "titulo": "Pronunciación y comprensión auditiva", "lecciones": [
        { "titulo": "Sonidos del inglés", "archivo": "L017.html" },
        { "titulo": "Acento y entonación", "archivo": "L018.html" },
        { "titulo": "Escucha de frases simples", "archivo": "L019.html" },
        { "titulo": "Comprensión de diálogos cortos", "archivo": "L020.html" },
        { "titulo": "Repaso pronunciación", "archivo": "L021.html" },
        { "titulo": "Evaluación auditiva", "archivo": "L022.html" }
      ]},
      { "titulo": "Expresión oral A1", "lecciones": [
        { "titulo": "Hablar de ti mismo", "archivo": "L023.html" },
        { "titulo": "Describir personas y objetos", "archivo": "L024.html" },
        { "titulo": "Expresar gustos y preferencias", "archivo": "L025.html" },
        { "titulo": "Conversaciones básicas", "archivo": "L026.html" },
        { "titulo": "Repaso expresión oral", "archivo": "L027.html" },
        { "titulo": "Evaluación oral A1", "archivo": "L028.html" }
      ]}
    ]
  },
  {
    "id": "lng-eng-002",
    "cursoId": "LNG-ENG-002",
    "titulo": "Inglés A2",
    "descripcion": "Continuación del nivel A1. Vocabulario ampliado, gramática elemental, conversación básica y comprensión de textos simples.",
    "facultad": "LNG",
    "nivel": "L0-L1",
    "color": "#3b82f6",
    "modulos": [
      { "titulo": "Gramática elemental A2", "lecciones": [
        { "titulo": "Pasado simple", "archivo": "L001.html" },
        { "titulo": "Presente continuo", "archivo": "L002.html" },
        { "titulo": "Future with going to", "archivo": "L003.html" },
        { "titulo": "Comparativos y superlativos", "archivo": "L004.html" },
        { "titulo": "Adverbios de frecuencia", "archivo": "L005.html" },
        { "titulo": "Preposiciones de lugar y tiempo", "archivo": "L006.html" },
        { "titulo": "Modal verbos básicos", "archivo": "L007.html" },
        { "titulo": "Repaso gramática A2", "archivo": "L008.html" },
        { "titulo": "Evaluación gramática A2", "archivo": "L009.html" },
        { "titulo": "Repaso integrado", "archivo": "L010.html" },
        { "titulo": "Evaluación integrada", "archivo": "L011.html" },
        { "titulo": "Proyecto: Mi rutina semanal", "archivo": "L012.html" },
        { "titulo": "Presentación del proyecto", "archivo": "L013.html" }
      ]},
      { "titulo": "Vocabulario ampliado A2", "lecciones": [
        { "titulo": "Trabajo y profesiones", "archivo": "L014.html" },
        { "titulo": "Viajes y transporte", "archivo": "L015.html" },
        { "titulo": "Salud y cuerpo humano", "archivo": "L016.html" },
        { "titulo": "Compras y dinero", "archivo": "L017.html" },
        { "titulo": "Tecnología y comunicación", "archivo": "L018.html" },
        { "titulo": "Repaso vocabulario A2", "archivo": "L019.html" },
        { "titulo": "Evaluación vocabulario A2", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "lng-esp-001",
    "cursoId": "LNG-ESP-001",
    "titulo": "Español: escritura y gramática",
    "descripcion": "Reglas de ortografía, acentuación, puntuación, estructura de la oración, partes del discurso y redacción de textos académicos.",
    "facultad": "LNG",
    "nivel": "L0-L1",
    "color": "#3b82f6",
    "modulos": [
      { "titulo": "Ortografía y acentuación", "lecciones": [
        { "titulo": "Reglas de acentuación", "archivo": "L001.html" },
        { "titulo": "Tilde diacrítica", "archivo": "L002.html" },
        { "titulo": "Uso de b/v, g/j, c/z", "archivo": "L003.html" },
        { "titulo": "Uso de ll/y", "archivo": "L004.html" },
        { "titulo": "Uso de r/rr", "archivo": "L005.html" },
        { "titulo": "Repaso ortografía", "archivo": "L006.html" },
        { "titulo": "Evaluación ortografía", "archivo": "L007.html" }
      ]},
      { "titulo": "Puntuación", "lecciones": [
        { "titulo": "Punto y coma", "archivo": "L008.html" },
        { "titulo": "Comas y puntos suspensivos", "archivo": "L009.html" },
        { "titulo": "Signos de interrogación y exclamación", "archivo": "L010.html" },
        { "titulo": "Dos puntos y punto y coma", "archivo": "L011.html" },
        { "titulo": "Comillas y paréntesis", "archivo": "L012.html" },
        { "titulo": "Repaso puntuación", "archivo": "L013.html" },
        { "titulo": "Evaluación puntuación", "archivo": "L014.html" }
      ]},
      { "titulo": "Partes del discurso", "lecciones": [
        { "titulo": "Sustantivos y artículos", "archivo": "L015.html" },
        { "titulo": "Adjetivos y determinantes", "archivo": "L016.html" },
        { "titulo": "Pronombres", "archivo": "L017.html" },
        { "titulo": "Verbos: conjugación y modos", "archivo": "L018.html" },
        { "titulo": "Adverbios y preposiciones", "archivo": "L019.html" },
        { "titulo": "Conjunciones", "archivo": "L020.html" },
        { "titulo": "Repaso partes del discurso", "archivo": "L021.html" },
        { "titulo": "Evaluación gramática", "archivo": "L022.html" }
      ]},
      { "titulo": "Redacción académica", "lecciones": [
        { "titulo": "Estructura de la oración", "archivo": "L023.html" },
        { "titulo": "Párrafos coherentes", "archivo": "L024.html" },
        { "titulo": "Redacción de ensayos cortos", "archivo": "L025.html" },
        { "titulo": "Resúmenes y síntesis", "archivo": "L026.html" },
        { "titulo": "Repaso redacción", "archivo": "L027.html" },
        { "titulo": "Evaluación redacción", "archivo": "L028.html" },
        { "titulo": "Proyecto: texto académico completo", "archivo": "L029.html" },
        { "titulo": "Presentación del proyecto", "archivo": "L030.html" }
      ]}
    ]
  },
  {
    "id": "lng-com-001",
    "cursoId": "LNG-COM-001",
    "titulo": "Comunicación oral",
    "descripcion": "Técnicas de comunicación verbal y no verbal, organización de discursos, manejo del escenario, persuasión y presentación de ideas.",
    "facultad": "LNG",
    "nivel": "L0-L1",
    "color": "#3b82f6",
    "modulos": [
      { "titulo": "Fundamentos de la comunicación", "lecciones": [
        { "titulo": "Comunicación verbal y no verbal", "archivo": "L001.html" },
        { "titulo": "Elementos de la comunicación", "archivo": "L002.html" },
        { "titulo": "Barreras de la comunicación", "archivo": "L003.html" },
        { "titulo": "Escucha activa", "archivo": "L004.html" },
        { "titulo": "Repaso fundamentos", "archivo": "L005.html" },
        { "titulo": "Evaluación fundamentos", "archivo": "L006.html" }
      ]},
      { "titulo": "Organización de discursos", "lecciones": [
        { "titulo": "Estructura de un discurso", "archivo": "L007.html" },
        { "titulo": "Introducción, desarrollo y conclusión", "archivo": "L008.html" },
        { "titulo": "Transiciones y conectores", "archivo": "L009.html" },
        { "titulo": "Tesis y argumentos", "archivo": "L010.html" },
        { "titulo": "Repaso organización", "archivo": "L011.html" },
        { "titulo": "Evaluación organización", "archivo": "L012.html" }
      ]},
      { "titulo": "Manejo del escenario", "lecciones": [
        { "titulo": "Lenguaje corporal", "archivo": "L013.html" },
        { "titulo": "Contacto visual y gestos", "archivo": "L014.html" },
        { "titulo": "Voz: tono, volumen y ritmo", "archivo": "L015.html" },
        { "titulo": "Manejo del nerviosismo", "archivo": "L016.html" },
        { "titulo": "Uso del espacio escénico", "archivo": "L017.html" },
        { "titulo": "Repaso escenario", "archivo": "L018.html" },
        { "titulo": "Evaluación escenario", "archivo": "L019.html" }
      ]},
      { "titulo": "Persuasión y presentación", "lecciones": [
        { "titulo": "Técnicas de persuasión", "archivo": "L020.html" },
        { "titulo": "Presentación de ideas", "archivo": "L021.html" },
        { "titulo": "Responder preguntas del público", "archivo": "L022.html" },
        { "titulo": "Uso de apoyos visuales", "archivo": "L023.html" },
        { "titulo": "Repaso persuasión", "archivo": "L024.html" },
        { "titulo": "Evaluación persuasión", "archivo": "L025.html" },
        { "titulo": "Proyecto: discurso completo", "archivo": "L026.html" },
        { "titulo": "Presentación del discurso", "archivo": "L027.html" }
      ]}
    ]
  }
];