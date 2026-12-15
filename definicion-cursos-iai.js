module.exports = [
  // ============================================================================
  // IAI — Inteligencia Artificial (24 cursos faltantes de 29)
  // Ya hechos: IAI-FOU-001, IAI-FOU-002
  // ============================================================================

  {
    id: "iai-ml-001",
    cursoId: "IAI-ML-001",
    titulo: "Machine Learning",
    descripcion: "Aprendizaje supervisado vs no supervisado, regresión lineal, regresión logística, k-vecinos más cercanos, máquinas de soporte vectorial, árboles de decisión, bosques aleatorios, evaluación de modelos, validación cruzada.",
    facultad: "IAI",
    nivel: "L2-L4",
    color: "#a855f7",
    prerrequisitos: ["DAT-DS-001", "MAT-LIN-003", "MAT-CAL-001", "MAT-PRO-001"],
    modulos: [
      { titulo: "Introducción a ML", lecciones: [
        { titulo: "¿Qué es Machine Learning?", archivo: "L001.html" },
        { titulo: "Supervisado vs no supervisado", archivo: "L002.html" },
        { titulo: "Pipeline de ML", archivo: "L003.html" }
      ] },
      { titulo: "Regresión lineal y logística", lecciones: [
        { titulo: "Regresión lineal", archivo: "L001.html" },
        { titulo: "Regresión logística", archivo: "L002.html" },
        { titulo: "Función de coste", archivo: "L003.html" }
      ] },
      { titulo: "k-NN y SVM", lecciones: [
        { titulo: "k-vecinos más cercanos", archivo: "L001.html" },
        { titulo: "Máquinas de soporte vectorial", archivo: "L002.html" },
        { titulo: "SVM con kernels", archivo: "L003.html" }
      ] },
      { titulo: "Árboles y bosques aleatorios", lecciones: [
        { titulo: "Árboles de decisión", archivo: "L001.html" },
        { titulo: "Bosques aleatorios", archivo: "L002.html" },
        { titulo: "Importancia de características", archivo: "L003.html" }
      ] },
      { titulo: "Evaluación de modelos", lecciones: [
        { titulo: "Métricas de clasificación", archivo: "L001.html" },
        { titulo: "Métricas de regresión", archivo: "L002.html" },
        { titulo: "Curva ROC y AUC", archivo: "L003.html" }
      ] },
      { titulo: "Validación cruzada", lecciones: [
        { titulo: "Validación cruzada k-fold", archivo: "L001.html" },
        { titulo: "Validación hold-out", archivo: "L002.html" },
        { titulo: "Sobreajuste y bajoajuste", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones prácticas", lecciones: [
        { titulo: "Pipeline completo de ML", archivo: "L001.html" },
        { titulo: "Proyecto: Predicción de precios de viviendas", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-ml-002",
    cursoId: "IAI-ML-002",
    titulo: "Aprendizaje supervisado",
    descripcion: "Profundización en algoritmos supervisados, SVM con kernels, boosting (AdaBoost, XGBoost), redes neuronales simples, calibración de modelos, análisis de error.",
    facultad: "IAI",
    nivel: "L2-L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001"],
    modulos: [
      { titulo: "SVM con kernels", lecciones: [
        { titulo: "SVM lineal", archivo: "L001.html" },
        { titulo: "SVM con kernels RBF", archivo: "L002.html" },
        { titulo: "Ajuste de parámetros SVM", archivo: "L003.html" }
      ] },
      { titulo: "Boosting", lecciones: [
        { titulo: "AdaBoost", archivo: "L001.html" },
        { titulo: "XGBoost", archivo: "L002.html" },
        { titulo: "Gradient Boosting", archivo: "L003.html" }
      ] },
      { titulo: "Redes neuronales simples", lecciones: [
        { titulo: "Perceptrón multicapa", archivo: "L001.html" },
        { titulo: "Propagación hacia adelante", archivo: "L002.html" },
        { titulo: "Propagación hacia atrás", archivo: "L003.html" }
      ] },
      { titulo: "Calibración de modelos", lecciones: [
        { titulo: "Calibración de probabilidades", archivo: "L001.html" },
        { titulo: "Curva de calibración", archivo: "L002.html" },
        { titulo: "Platt scaling", archivo: "L003.html" }
      ] },
      { titulo: "Análisis de error", lecciones: [
        { titulo: "Análisis de sesgo y varianza", archivo: "L001.html" },
        { titulo: "Curvas de aprendizaje", archivo: "L002.html" },
        { titulo: "Diagnóstico de errores", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones avanzadas", lecciones: [
        { titulo: "Proyecto: Clasificación de crédito", archivo: "L001.html" },
        { titulo: "Modelo de scoring crediticio", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-ml-003",
    cursoId: "IAI-ML-003",
    titulo: "Aprendizaje no supervisado",
    descripcion: "Clustering (k-means, jerárquico, DBSCAN), reducción de dimensionalidad (PCA, t-SNE, UMAP), detección de anomalías, reglas de asociación, aprendizaje por asociación.",
    facultad: "IAI",
    nivel: "L2-L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001"],
    modulos: [
      { titulo: "Clustering", lecciones: [
        { titulo: "k-means", archivo: "L001.html" },
        { titulo: "Clustering jerárquico", archivo: "L002.html" },
        { titulo: "DBSCAN", archivo: "L003.html" }
      ] },
      { titulo: "Reducción de dimensionalidad", lecciones: [
        { titulo: "PCA", archivo: "L001.html" },
        { titulo: "t-SNE", archivo: "L002.html" },
        { titulo: "UMAP", archivo: "L003.html" }
      ] },
      { titulo: "Detección de anomalías", lecciones: [
        { titulo: "Detección de outliers", archivo: "L001.html" },
        { titulo: "Isolation Forest", archivo: "L002.html" },
        { titulo: "Local Outlier Factor", archivo: "L003.html" }
      ] },
      { titulo: "Reglas de asociación", lecciones: [
        { titulo: "Algoritmo Apriori", archivo: "L001.html" },
        { titulo: "Soporte y confianza", archivo: "L002.html" },
        { titulo: "Reglas de asociación", archivo: "L003.html" }
      ] },
      { titulo: "Aprendizaje por asociación", lecciones: [
        { titulo: "Market basket analysis", archivo: "L001.html" },
        { titulo: "Sistemas de recomendación", archivo: "L002.html" }
      ] },
      { titulo: "Aplicaciones", lecciones: [
        { titulo: "Proyecto: Segmentación de clientes", archivo: "L001.html" },
        { titulo: "Clustering de datos de compras", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-ml-004",
    cursoId: "IAI-ML-004",
    titulo: "Aprendizaje por refuerzo",
    descripcion: "Procesos de decisión de Markov, Q-learning, SARSA, gradientes de política, actor-critic, DQN, exploración vs explotación, aplicaciones en juegos y robótica.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001", "MAT-OPT-001"],
    modulos: [
      { titulo: "Procesos de decisión de Markov", lecciones: [
        { titulo: "MDP y estados", archivo: "L001.html" },
        { titulo: "Función de valor", archivo: "L002.html" },
        { titulo: "Ecuación de Bellman", archivo: "L003.html" }
      ] },
      { titulo: "Q-learning y SARSA", lecciones: [
        { titulo: "Q-learning", archivo: "L001.html" },
        { titulo: "SARSA", archivo: "L002.html" },
        { titulo: "Q-table", archivo: "L003.html" }
      ] },
      { titulo: "Gradientes de política", lecciones: [
        { titulo: "Policy Gradient", archivo: "L001.html" },
        { titulo: "REINFORCE", archivo: "L002.html" },
        { titulo: "Actor-critic", archivo: "L003.html" }
      ] },
      { titulo: "DQN", lecciones: [
        { titulo: "Deep Q-Network", archivo: "L001.html" },
        { titulo: "Experience Replay", archivo: "L002.html" },
        { titulo: "Target Network", archivo: "L003.html" }
      ] },
      { titulo: "Exploración vs explotación", lecciones: [
        { titulo: "Epsilon-greedy", archivo: "L001.html" },
        { titulo: "UCB", archivo: "L002.html" },
        { titulo: "Thompson Sampling", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones", lecciones: [
        { titulo: "Proyecto: Agente que juega a la serpiente", archivo: "L001.html" },
        { titulo: "Entrenamiento con Q-learning o DQN", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-dl-001",
    cursoId: "IAI-DL-001",
    titulo: "Deep Learning",
    descripcion: "Redes neuronales artificiales, retropropagación, funciones de activación, optimizadores (SGD, Adam), normalización por lotes, dropout, arquitecturas CNN, RNN, LSTM.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001", "MAT-LIN-003"],
    modulos: [
      { titulo: "Redes neuronales artificiales", lecciones: [
        { titulo: "Perceptrón multicapa", archivo: "L001.html" },
        { titulo: "Capas ocultas", archivo: "L002.html" },
        { titulo: "Función de activación", archivo: "L003.html" }
      ] },
      { titulo: "Retropropagación", lecciones: [
        { titulo: "Backpropagation", archivo: "L001.html" },
        { titulo: "Regla de la cadena", archivo: "L002.html" },
        { titulo: "Gradiente", archivo: "L003.html" }
      ] },
      { titulo: "Funciones de activación", lecciones: [
        { titulo: "Sigmoid y Tanh", archivo: "L001.html" },
        { titulo: "ReLU y variantes", archivo: "L002.html" },
        { titulo: "Softmax", archivo: "L003.html" }
      ] },
      { titulo: "Optimizadores", lecciones: [
        { titulo: "SGD", archivo: "L001.html" },
        { titulo: "Adam", archivo: "L002.html" },
        { titulo: "RMSprop", archivo: "L003.html" }
      ] },
      { titulo: "CNN", lecciones: [
        { titulo: "Convolución", archivo: "L001.html" },
        { titulo: "Pooling", archivo: "L002.html" },
        { titulo: "Arquitectura CNN", archivo: "L003.html" }
      ] },
      { titulo: "RNN y LSTM", lecciones: [
        { titulo: "Redes recurrentes", archivo: "L001.html" },
        { titulo: "LSTM", archivo: "L002.html" },
        { titulo: "GRU", archivo: "L003.html" }
      ] },
      { titulo: "Regularización", lecciones: [
        { titulo: "Batch Normalization", archivo: "L001.html" },
        { titulo: "Dropout", archivo: "L002.html" },
        { titulo: "Proyecto: Clasificador de imágenes con CNN", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-dl-002",
    cursoId: "IAI-DL-002",
    titulo: "Redes neuronales desde cero",
    descripcion: "Implementación de redes neuronales sin librerías de alto nivel, forward pass, backward pass, gradientes, inicialización de pesos, funciones de pérdida, optimización desde cero en Python/NumPy.",
    facultad: "IAI",
    nivel: "L2-L3",
    color: "#a855f7",
    prerrequisitos: ["MAT-LIN-003", "CSC-PRO-003"],
    modulos: [
      { titulo: "Forward pass", lecciones: [
        { titulo: "Propagación hacia adelante", archivo: "L001.html" },
        { titulo: "Cálculo de salidas", archivo: "L002.html" },
        { titulo: "Función de pérdida", archivo: "L003.html" }
      ] },
      { titulo: "Backward pass", lecciones: [
        { titulo: "Propagación hacia atrás", archivo: "L001.html" },
        { titulo: "Cálculo de gradientes", archivo: "L002.html" },
        { titulo: "Regla de la cadena", archivo: "L003.html" }
      ] },
      { titulo: "Gradientes", lecciones: [
        { titulo: "Descenso de gradiente", archivo: "L001.html" },
        { titulo: "Gradiente parcial", archivo: "L002.html" },
        { titulo: "Actualización de pesos", archivo: "L003.html" }
      ] },
      { titulo: "Inicialización de pesos", lecciones: [
        { titulo: "Inicialización aleatoria", archivo: "L001.html" },
        { titulo: "Xavier initialization", archivo: "L002.html" },
        { titulo: "He initialization", archivo: "L003.html" }
      ] },
      { titulo: "Funciones de pérdida", lecciones: [
        { titulo: "MSE", archivo: "L001.html" },
        { titulo: "Cross-entropy", archivo: "L002.html" },
        { titulo: "Pérdida para clasificación", archivo: "L003.html" }
      ] },
      { titulo: "Optimización desde cero", lecciones: [
        { titulo: "Momentum", archivo: "L001.html" },
        { titulo: "Adam desde cero", archivo: "L002.html" },
        { titulo: "Implementación en NumPy", archivo: "L003.html" }
      ] },
      { titulo: "Implementación completa en NumPy", lecciones: [
        { titulo: "Red neuronal completa", archivo: "L001.html" },
        { titulo: "Proyecto: Clasificación de dígitos", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-nlp-001",
    cursoId: "IAI-NLP-001",
    titulo: "Procesamiento del lenguaje natural",
    descripcion: "Tokenización, lematización, análisis morfológico, modelos de lenguaje n-gram, bolsas de palabras, TF-IDF, word embeddings (Word2Vec, GloVe), análisis de sentimientos, reconocimiento de entidades nombradas.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-DL-001"],
    modulos: [
      { titulo: "Preprocesamiento de texto", lecciones: [
        { titulo: "Tokenización", archivo: "L001.html" },
        { titulo: "Lematización", archivo: "L002.html" },
        { titulo: "Análisis morfológico", archivo: "L003.html" }
      ] },
      { titulo: "Modelos n-gram", lecciones: [
        { titulo: "Modelos de lenguaje n-gram", archivo: "L001.html" },
        { titulo: "Probabilidad condicional", archivo: "L002.html" },
        { titulo: "Suavizado", archivo: "L003.html" }
      ] },
      { titulo: "Bolsas de palabras y TF-IDF", lecciones: [
        { titulo: "Bag of Words", archivo: "L001.html" },
        { titulo: "TF-IDF", archivo: "L002.html" },
        { titulo: "Representación vectorial", archivo: "L003.html" }
      ] },
      { titulo: "Word embeddings", lecciones: [
        { titulo: "Word2Vec", archivo: "L001.html" },
        { titulo: "GloVe", archivo: "L002.html" },
        { titulo: "Embeddings contextuales", archivo: "L003.html" }
      ] },
      { titulo: "Análisis de sentimientos", lecciones: [
        { titulo: "Clasificación de sentimientos", archivo: "L001.html" },
        { titulo: "Análisis de opiniones", archivo: "L002.html" },
        { titulo: "Análisis deAspectos", archivo: "L003.html" }
      ] },
      { titulo: "Reconocimiento de entidades", lecciones: [
        { titulo: "NER", archivo: "L001.html" },
        { titulo: "Extracción de entidades", archivo: "L002.html" },
        { titulo: "Proyecto: Analizador de sentimientos de reseñas", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-nlp-002",
    cursoId: "IAI-NLP-002",
    titulo: "Transformers",
    descripcion: "Mecanismo de atención, autoatención, arquitectura Transformer, codificador-decodificador, BERT, GPT, fine-tuning de modelos Transformer, tokenización moderna.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-DL-001", "IAI-NLP-001"],
    modulos: [
      { titulo: "Atención y autoatención", lecciones: [
        { titulo: "Mecanismo de atención", archivo: "L001.html" },
        { titulo: "Autoatención", archivo: "L002.html" },
        { titulo: "Multi-head attention", archivo: "L003.html" }
      ] },
      { titulo: "Arquitectura Transformer", lecciones: [
        { titulo: "Encoder-decoder", archivo: "L001.html" },
        { titulo: "Attention Is All You Need", archivo: "L002.html" },
        { titulo: "Posición y máscara", archivo: "L003.html" }
      ] },
      { titulo: "BERT", lecciones: [
        { titulo: "Arquitectura BERT", archivo: "L001.html" },
        { titulo: "Masked Language Modeling", archivo: "L002.html" },
        { titulo: "Next Sentence Prediction", archivo: "L003.html" }
      ] },
      { titulo: "GPT", lecciones: [
        { titulo: "Arquitectura GPT", archivo: "L001.html" },
        { titulo: "Autoregresivo", archivo: "L002.html" },
        { titulo: "GPT-2 y GPT-3", archivo: "L003.html" }
      ] },
      { titulo: "Fine-tuning", lecciones: [
        { titulo: "Fine-tuning de BERT", archivo: "L001.html" },
        { titulo: "Fine-tuning de GPT", archivo: "L002.html" },
        { titulo: "Transfer learning", archivo: "L003.html" }
      ] },
      { titulo: "Tokenización moderna", lecciones: [
        { titulo: "Byte Pair Encoding", archivo: "L001.html" },
        { titulo: "WordPiece", archivo: "L002.html" },
        { titulo: "SentencePiece", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones", lecciones: [
        { titulo: "Proyecto: Chatbot con Transformer fine-tuneado", archivo: "L001.html" },
        { titulo: "Adaptación a dominio específico", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-cv-001",
    cursoId: "IAI-CV-001",
    titulo: "Computer Vision",
    descripcion: "Procesamiento de imágenes, detección de bordes, descriptores de características, CNN para visión, detección de objetos (YOLO, SSD), segmentación semántica, reconocimiento facial, aumento de datos.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-DL-001"],
    modulos: [
      { titulo: "Procesamiento de imágenes", lecciones: [
        { titulo: "Representación de imágenes", archivo: "L001.html" },
        { titulo: "Filtros y convoluciones", archivo: "L002.html" },
        { titulo: "Transformadas", archivo: "L003.html" }
      ] },
      { titulo: "Detección de bordes y características", lecciones: [
        { titulo: "Detección de bordes", archivo: "L001.html" },
        { titulo: "SIFT y SURF", archivo: "L002.html" },
        { titulo: "Descriptores locales", archivo: "L003.html" }
      ] },
      { titulo: "CNN para visión", lecciones: [
        { titulo: "CNN para imágenes", archivo: "L001.html" },
        { titulo: "Transfer learning en visión", archivo: "L002.html" },
        { titulo: "Afinamiento de modelos", archivo: "L003.html" }
      ] },
      { titulo: "Detección de objetos", lecciones: [
        { titulo: "YOLO", archivo: "L001.html" },
        { titulo: "SSD", archivo: "L002.html" },
        { titulo: "Bounding boxes", archivo: "L003.html" }
      ] },
      { titulo: "Segmentación semántica", lecciones: [
        { titulo: "U-Net", archivo: "L001.html" },
        { titulo: "Máscara de segmentación", archivo: "L002.html" },
        { titulo: "Pixel-wise classification", archivo: "L003.html" }
      ] },
      { titulo: "Reconocimiento facial", lecciones: [
        { titulo: "Detección de rostros", archivo: "L001.html" },
        { titulo: "Reconocimiento facial", archivo: "L002.html" },
        { titulo: "Aumento de datos", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones", lecciones: [
        { titulo: "Proyecto: Detector de objetos en tiempo real", archivo: "L001.html" },
        { titulo: "YOLO o similar para detección", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-gen-001",
    cursoId: "IAI-GEN-001",
    titulo: "Modelos fundacionales y LLM",
    descripcion: "Modelos de lenguaje a gran escala, arquitectura de GPT, entrenamiento de modelos fundacionales, escalado, capacidades emergentes, limitaciones, alineación básica.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-DL-001", "IAI-NLP-001"],
    modulos: [
      { titulo: "Modelos de lenguaje a gran escala", lecciones: [
        { titulo: "LLMs", archivo: "L001.html" },
        { titulo: "Escalado de modelos", archivo: "L002.html" },
        { titulo: "Leyes de escalado", archivo: "L003.html" }
      ] },
      { titulo: "Arquitectura GPT", lecciones: [
        { titulo: "Decoder-only", archivo: "L001.html" },
        { titulo: "Generación autorregresiva", archivo: "L002.html" },
        { titulo: "Capas de atención", archivo: "L003.html" }
      ] },
      { titulo: "Entrenamiento de modelos fundacionales", lecciones: [
        { titulo: "Pre-training", archivo: "L001.html" },
        { titulo: "Datasets de entrenamiento", archivo: "L002.html" },
        { titulo: "Compute y recursos", archivo: "L003.html" }
      ] },
      { titulo: "Escalado", lecciones: [
        { titulo: "Leyes de escala", archivo: "L001.html" },
        { titulo: "Capacidades emergentes", archivo: "L002.html" },
        { titulo: "Fenómenos emergentes", archivo: "L003.html" }
      ] },
      { titulo: "Limitaciones y alineación básica", lecciones: [
        { titulo: "Limitaciones de LLMs", archivo: "L001.html" },
        { titulo: "Alineación básica", archivo: "L002.html" },
        { titulo: "RLHF", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones", lecciones: [
        { titulo: "Proyecto: Aplicación con LLM", archivo: "L001.html" },
        { titulo: "Integración de LLM en aplicación", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-gen-002",
    cursoId: "IAI-GEN-002",
    titulo: "IA generativa",
    descripcion: "GANs, VAEs, modelos de difusión, generación de imágenes, generación de texto, generación de audio, generación de video, ética en IA generativa.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-GEN-001"],
    modulos: [
      { titulo: "GANs", lecciones: [
        { titulo: "Generative Adversarial Networks", archivo: "L001.html" },
        { titulo: "Generador y discriminador", archivo: "L002.html" },
        { titulo: "Entrenamiento de GANs", archivo: "L003.html" }
      ] },
      { titulo: "VAEs", lecciones: [
        { titulo: "Variational Autoencoders", archivo: "L001.html" },
        { titulo: "Espacio latente", archivo: "L002.html" },
        { titulo: "Reparametrización", archivo: "L003.html" }
      ] },
      { titulo: "Modelos de difusión", lecciones: [
        { titulo: "Denoising Diffusion", archivo: "L001.html" },
        { titulo: "Proceso de difusión", archivo: "L002.html" },
        { titulo: "Stable Diffusion", archivo: "L003.html" }
      ] },
      { titulo: "Generación de imágenes", lecciones: [
        { titulo: "Texto a imagen", archivo: "L001.html" },
        { titulo: "DALL-E", archivo: "L002.html" },
        { titulo: "Midjourney", archivo: "L003.html" }
      ] },
      { titulo: "Generación de texto y audio", lecciones: [
        { titulo: "Generación de texto", archivo: "L001.html" },
        { titulo: "Texto a audio", archivo: "L002.html" },
        { titulo: "Generación de video", archivo: "L003.html" }
      ] },
      { titulo: "Ética en IA generativa", lecciones: [
        { titulo: "Deepfakes", archivo: "L001.html" },
        { titulo: "Derechos de autor", archivo: "L002.html" },
        { titulo: "Proyecto: Generador de imágenes con modelos de difusión", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-gen-003",
    cursoId: "IAI-GEN-003",
    titulo: "Ingeniería de prompts",
    descripcion: "Diseño de prompts para LLMs, few-shot prompting, chain-of-thought, prompting estructurado, optimización de prompts, evaluación de respuestas, limitaciones de prompts.",
    facultad: "IAI",
    nivel: "L1-L2",
    color: "#a855f7",
    prerrequisitos: ["IAI-FOU-001"],
    modulos: [
      { titulo: "Fundamentos de prompting", lecciones: [
        { titulo: "¿Qué es un prompt?", archivo: "L001.html" },
        { titulo: "Componentes de un prompt", archivo: "L002.html" },
        { titulo: "Buenas prácticas", archivo: "L003.html" }
      ] },
      { titulo: "Few-shot prompting", lecciones: [
        { titulo: "Few-shot", archivo: "L001.html" },
        { titulo: "Ejemplos en el prompt", archivo: "L002.html" },
        { titulo: "Selección de ejemplos", archivo: "L003.html" }
      ] },
      { titulo: "Chain-of-thought", lecciones: [
        { titulo: "Razonamiento paso a paso", archivo: "L001.html" },
        { titulo: "CoT prompting", archivo: "L002.html" },
        { titulo: "Auto-CoT", archivo: "L003.html" }
      ] },
      { titulo: "Prompting estructurado", lecciones: [
        { titulo: "Prompting estructurado", archivo: "L001.html" },
        { titulo: "Formato de salida", archivo: "L002.html" },
        { titulo: "JSON en prompts", archivo: "L003.html" }
      ] },
      { titulo: "Optimización de prompts", lecciones: [
        { titulo: "Optimización automática", archivo: "L001.html" },
        { titulo: "Prompt tuning", archivo: "L002.html" },
        { titulo: "A/B testing de prompts", archivo: "L003.html" }
      ] },
      { titulo: "Evaluación de respuestas", lecciones: [
        { titulo: "Métricas de evaluación", archivo: "L001.html" },
        { titulo: "Calidad de respuestas", archivo: "L002.html" },
        { titulo: "Proyecto: Biblioteca de prompts para un caso de uso", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-gen-004",
    cursoId: "IAI-GEN-004",
    titulo: "RAG y recuperación de información",
    descripcion: "Generación aumentada por recuperación, bases de datos vectoriales, embeddings para búsqueda, indexación semántica, re-ranking, pipelines RAG, evaluación de RAG.",
    facultad: "IAI",
    nivel: "L2-L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-GEN-001", "CSC-DBS-001"],
    modulos: [
      { titulo: "Fundamentos de RAG", lecciones: [
        { titulo: "¿Qué es RAG?", archivo: "L001.html" },
        { titulo: "Arquitectura RAG", archivo: "L002.html" },
        { titulo: "Retrieval + Generation", archivo: "L003.html" }
      ] },
      { titulo: "Bases de datos vectoriales", lecciones: [
        { titulo: "Vector databases", archivo: "L001.html" },
        { titulo: "Pinecone y Milvus", archivo: "L002.html" },
        { titulo: "Chroma y Weaviate", archivo: "L003.html" }
      ] },
      { titulo: "Embeddings para búsqueda", lecciones: [
        { titulo: "Embeddings semánticos", archivo: "L001.html" },
        { titulo: "Búsqueda semántica", archivo: "L002.html" },
        { titulo: "Similitud coseno", archivo: "L003.html" }
      ] },
      { titulo: "Indexación semántica", lecciones: [
        { titulo: "Indexación de documentos", archivo: "L001.html" },
        { titulo: "Chunking", archivo: "L002.html" },
        { titulo: "Estrategias de indexación", archivo: "L003.html" }
      ] },
      { titulo: "Pipelines RAG", lecciones: [
        { titulo: "Pipeline RAG completo", archivo: "L001.html" },
        { titulo: "Retrieval optimizado", archivo: "L002.html" },
        { titulo: "Generación con contexto", archivo: "L003.html" }
      ] },
      { titulo: "Evaluación de RAG", lecciones: [
        { titulo: "Métricas RAG", archivo: "L001.html" },
        { titulo: "Faithfulness", archivo: "L002.html" },
        { titulo: "Proyecto: Asistente de documentos empresariales", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-agt-001",
    cursoId: "IAI-AGT-001",
    titulo: "Agentes inteligentes",
    descripcion: "Arquitectura de agentes, percepción, acción, razonamiento, planificación, uso de herramientas, memoria de agentes, agentes autónomos vs reactivos.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001", "IAI-GEN-001"],
    modulos: [
      { titulo: "Arquitectura de agentes", lecciones: [
        { titulo: "Arquitectura de agentes", archivo: "L001.html" },
        { titulo: "Agentes deliberativos", archivo: "L002.html" },
        { titulo: "Agentes reactivos", archivo: "L003.html" }
      ] },
      { titulo: "Percepción y acción", lecciones: [
        { titulo: "Percepción del entorno", archivo: "L001.html" },
        { titulo: "Acción del agente", archivo: "L002.html" },
        { titulo: "Bucle percepción-acción", archivo: "L003.html" }
      ] },
      { titulo: "Razonamiento y planificación", lecciones: [
        { titulo: "Razonamiento", archivo: "L001.html" },
        { titulo: "Planificación", archivo: "L002.html" },
        { titulo: "Planificación en IA", archivo: "L003.html" }
      ] },
      { titulo: "Uso de herramientas", lecciones: [
        { titulo: "Herramientas para agentes", archivo: "L001.html" },
        { titulo: "Function calling", archivo: "L002.html" },
        { titulo: "APIs y agentes", archivo: "L003.html" }
      ] },
      { titulo: "Memoria de agentes", lecciones: [
        { titulo: "Memoria a corto plazo", archivo: "L001.html" },
        { titulo: "Memoria a largo plazo", archivo: "L002.html" },
        { titulo: "Memoria episódica", archivo: "L003.html" }
      ] },
      { titulo: "Agentes autónomos vs reactivos", lecciones: [
        { titulo: "Agentes autónomos", archivo: "L001.html" },
        { titulo: "Agentes reactivos", archivo: "L002.html" },
        { titulo: "Proyecto: Agente de investigación autónomo", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-agt-002",
    cursoId: "IAI-AGT-002",
    titulo: "Agentes autónomos",
    descripcion: "Agentes con autonomía total, toma de decisiones, aprendizaje en línea, interacción con el entorno, seguridad de agentes autónomos, monitoreo y control.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-AGT-001"],
    modulos: [
      { titulo: "Autonomía en agentes", lecciones: [
        { titulo: "Autonomía", archivo: "L001.html" },
        { titulo: "Toma de decisiones", archivo: "L002.html" },
        { titulo: "Decisión autónoma", archivo: "L003.html" }
      ] },
      { titulo: "Toma de decisiones autónoma", lecciones: [
        { titulo: "Utilidad esperada", archivo: "L001.html" },
        { titulo: "Teoría de decisiones", archivo: "L002.html" },
        { titulo: "Markov decision process", archivo: "L003.html" }
      ] },
      { titulo: "Aprendizaje en línea", lecciones: [
        { titulo: "Aprendizaje continuo", archivo: "L001.html" },
        { titulo: "Online learning", archivo: "L002.html" },
        { titulo: "Adaptación", archivo: "L003.html" }
      ] },
      { titulo: "Interacción con el entorno", lecciones: [
        { titulo: "Entorno del agente", archivo: "L001.html" },
        { titulo: "Interacción", archivo: "L002.html" },
        { titulo: "Simulación", archivo: "L003.html" }
      ] },
      { titulo: "Seguridad de agentes autónomos", lecciones: [
        { titulo: "Seguridad", archivo: "L001.html" },
        { titulo: "Contención", archivo: "L002.html" },
        { titulo: "Interruptor de apagado", archivo: "L003.html" }
      ] },
      { titulo: "Monitoreo y control", lecciones: [
        { titulo: "Monitoreo", archivo: "L001.html" },
        { titulo: "Control del comportamiento", archivo: "L002.html" },
        { titulo: "Proyecto: Robot autónomo de navegación", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-agt-003",
    cursoId: "IAI-AGT-003",
    titulo: "Sistemas multiagente",
    descripcion: "Sistemas de múltiples agentes, comunicación entre agentes, coordinación, negociación, subastas, mecanismos de consenso, aplicaciones en simulación y robótica.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-AGT-002"],
    modulos: [
      { titulo: "Sistemas multiagente", lecciones: [
        { titulo: "MAS", archivo: "L001.html" },
        { titulo: "Agentes múltiples", archivo: "L002.html" },
        { titulo: "Interacción agente-agente", archivo: "L003.html" }
      ] },
      { titulo: "Comunicación entre agentes", lecciones: [
        { titulo: "Comunicación", archivo: "L001.html" },
        { titulo: "Lenguajes de agentes", archivo: "L002.html" },
        { titulo: "Protocolos", archivo: "L003.html" }
      ] },
      { titulo: "Coordinación", lecciones: [
        { titulo: "Coordinación", archivo: "L001.html" },
        { titulo: "Planificación conjunta", archivo: "L002.html" },
        { titulo: "Sincronización", archivo: "L003.html" }
      ] },
      { titulo: "Negociación y subastas", lecciones: [
        { titulo: "Negociación", archivo: "L001.html" },
        { titulo: "Subastas", archivo: "L002.html" },
        { titulo: "Mecanismos de mercado", archivo: "L003.html" }
      ] },
      { titulo: "Mecanismos de consenso", lecciones: [
        { titulo: "Consenso", archivo: "L001.html" },
        { titulo: "Acuerdo distribuido", archivo: "L002.html" },
        { titulo: "Byzantine fault tolerance", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones en simulación", lecciones: [
        { titulo: "Simulación multiagente", archivo: "L001.html" },
        { titulo: "Proyecto: Simulación de tráfico con agentes autónomos", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-res-001",
    cursoId: "IAI-RES-001",
    titulo: "Fine-tuning de modelos",
    descripcion: "Fine-tuning de modelos preentrenados, LoRA, QLoRA, ajuste de hiperparámetros, datos de entrenamiento para fine-tuning, evaluación de modelos fine-tuneados.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-GEN-001"],
    modulos: [
      { titulo: "Fine-tuning de modelos", lecciones: [
        { titulo: "Fine-tuning", archivo: "L001.html" },
        { titulo: "Modelos preentrenados", archivo: "L002.html" },
        { titulo: "Ajuste de dominio", archivo: "L003.html" }
      ] },
      { titulo: "LoRA y QLoRA", lecciones: [
        { titulo: "LoRA", archivo: "L001.html" },
        { titulo: "QLoRA", archivo: "L002.html" },
        { titulo: "Adaptación de bajo rango", archivo: "L003.html" }
      ] },
      { titulo: "Hiperparámetros", lecciones: [
        { titulo: "Learning rate", archivo: "L001.html" },
        { titulo: "Batch size", archivo: "L002.html" },
        { titulo: "Épocas", archivo: "L003.html" }
      ] },
      { titulo: "Datos de entrenamiento", lecciones: [
        { titulo: "Preparación de datos", archivo: "L001.html" },
        { titulo: "Formato de datos", archivo: "L002.html" },
        { titulo: "Limpieza de datos", archivo: "L003.html" }
      ] },
      { titulo: "Evaluación de modelos fine-tuneados", lecciones: [
        { titulo: "Métricas post-ajuste", archivo: "L001.html" },
        { titulo: "Comparación", archivo: "L002.html" },
        { titulo: "Validación", archivo: "L003.html" }
      ] },
      { titulo: "Buenas prácticas", lecciones: [
        { titulo: "Checklist de fine-tuning", archivo: "L001.html" },
        { titulo: "Proyecto: Modelo de lenguaje para dominio médico", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-res-002",
    cursoId: "IAI-RES-002",
    titulo: "Evaluación de modelos de IA",
    descripcion: "Métricas de evaluación (precisión, recuento, F1, AUC-ROC, MAE, RMSE, R²), benchmarks, validación cruzada, prueba A/B, evaluación de modelos generativos, equidad y sesgo.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001", "MAT-STA-002"],
    modulos: [
      { titulo: "Métricas de clasificación", lecciones: [
        { titulo: "Precisión y recuento", archivo: "L001.html" },
        { titulo: "F1-score", archivo: "L002.html" },
        { titulo: "Matriz de confusión", archivo: "L003.html" }
      ] },
      { titulo: "Métricas de regresión", lecciones: [
        { titulo: "MAE y RMSE", archivo: "L001.html" },
        { titulo: "R²", archivo: "L002.html" },
        { titulo: "Métricas de error", archivo: "L003.html" }
      ] },
      { titulo: "Benchmarks", lecciones: [
        { titulo: "Benchmarks de IA", archivo: "L001.html" },
        { titulo: "GLUE y SuperGLUE", archivo: "L002.html" },
        { titulo: "Comparación de modelos", archivo: "L003.html" }
      ] },
      { titulo: "Validación cruzada", lecciones: [
        { titulo: "Cross-validation", archivo: "L001.html" },
        { titulo: "Stratified k-fold", archivo: "L002.html" },
        { titulo: "Leave-one-out", archivo: "L003.html" }
      ] },
      { titulo: "Pruebas A/B", lecciones: [
        { titulo: "A/B testing", archivo: "L001.html" },
        { titulo: "Experimentos controlados", archivo: "L002.html" },
        { titulo: "Significancia estadística", archivo: "L003.html" }
      ] },
      { titulo: "Equidad y sesgo en IA", lecciones: [
        { titulo: "Fairness", archivo: "L001.html" },
        { titulo: "Detección de sesgo", archivo: "L002.html" },
        { titulo: "Proyecto: Comparativa de modelos de clasificación", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-res-003",
    cursoId: "IAI-RES-003",
    titulo: "MLOps",
    descripcion: "Operaciones de ML, CI/CD para ML, monitoreo de modelos, drift de datos y concepto, versionado de modelos, despliegue de modelos, ML en producción, pipelines de ML.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001", "SWE-DEV-001"],
    modulos: [
      { titulo: "Operaciones de ML", lecciones: [
        { titulo: "MLOps", archivo: "L001.html" },
        { titulo: "Ciclo de vida de ML", archivo: "L002.html" },
        { titulo: "ML en producción", archivo: "L003.html" }
      ] },
      { titulo: "CI/CD para ML", lecciones: [
        { titulo: "CI/CD", archivo: "L001.html" },
        { titulo: "GitHub Actions para ML", archivo: "L002.html" },
        { titulo: "Automatización", archivo: "L003.html" }
      ] },
      { titulo: "Monitoreo de modelos", lecciones: [
        { titulo: "Monitoreo", archivo: "L001.html" },
        { titulo: "Alertas", archivo: "L002.html" },
        { titulo: "Dashboards", archivo: "L003.html" }
      ] },
      { titulo: "Drift de datos y concepto", lecciones: [
        { titulo: "Data drift", archivo: "L001.html" },
        { titulo: "Concept drift", archivo: "L002.html" },
        { titulo: "Detección de drift", archivo: "L003.html" }
      ] },
      { titulo: "Versionado de modelos", lecciones: [
        { titulo: "Model versioning", archivo: "L001.html" },
        { titulo: "MLflow", archivo: "L002.html" },
        { titulo: "Model registry", archivo: "L003.html" }
      ] },
      { titulo: "Despliegue de modelos", lecciones: [
        { titulo: "Despliegue", archivo: "L001.html" },
        { titulo: "Serving de modelos", archivo: "L002.html" },
        { titulo: "Proyecto: Pipeline de MLOps completo", archivo: "L003.html" }
      ] },
      { titulo: "Pipelines de ML", lecciones: [
        { titulo: "Pipeline ML", archivo: "L001.html" },
        { titulo: "Orquestación", archivo: "L002.html" },
        { titulo: "Kubeflow", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-res-004",
    cursoId: "IAI-RES-004",
    titulo: "IA multimodal",
    descripcion: "Modelos que procesan múltiples modalidades (texto, imagen, audio, video), CLIP, DALL-E, modelos de visión-lenguaje, generación multimodal, alineación entre modalidades.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-DL-001", "IAI-NLP-001", "IAI-CV-001"],
    modulos: [
      { titulo: "Modelos multimodales", lecciones: [
        { titulo: "Multimodalidad", archivo: "L001.html" },
        { titulo: "Varios tipos de datos", archivo: "L002.html" },
        { titulo: "Fusión de modalidades", archivo: "L003.html" }
      ] },
      { titulo: "CLIP", lecciones: [
        { titulo: "CLIP", archivo: "L001.html" },
        { titulo: "Contraste imagen-texto", archivo: "L002.html" },
        { titulo: "Zero-shot classification", archivo: "L003.html" }
      ] },
      { titulo: "Visión-lenguaje", lecciones: [
        { titulo: "Modelos visión-lenguaje", archivo: "L001.html" },
        { titulo: "Visual Question Answering", archivo: "L002.html" },
        { titulo: "Image captioning", archivo: "L003.html" }
      ] },
      { titulo: "Generación multimodal", lecciones: [
        { titulo: "Generación multimodal", archivo: "L001.html" },
        { titulo: "Texto e imagen juntos", archivo: "L002.html" },
        { titulo: "Audio y video", archivo: "L003.html" }
      ] },
      { titulo: "Alineación entre modalidades", lecciones: [
        { titulo: "Alineación", archivo: "L001.html" },
        { titulo: "Espacio compartido", archivo: "L002.html" },
        { titulo: "Embeddings compartidos", archivo: "L003.html" }
      ] },
      { titulo: "Aplicaciones", lecciones: [
        { titulo: "Asistentes multimodales", archivo: "L001.html" },
        { titulo: "Proyecto: Asistente multimodal", archivo: "L002.html" }
      ] }
    ]
  },
  {
    id: "iai-res-005",
    cursoId: "IAI-RES-005",
    titulo: "Robótica inteligente",
    descripcion: "Cinemática de robots, sensores robóticos, actuadores, planificación de movimiento, SLAM, navegación autónoma, manipulación, ROS (Robot Operating System).",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-DL-001", "ENG-ROB-001"],
    modulos: [
      { titulo: "Cinemática robótica", lecciones: [
        { titulo: "Cinemática directa", archivo: "L001.html" },
        { titulo: "Cinemática inversa", archivo: "L002.html" },
        { titulo: "Jacobián", archivo: "L003.html" }
      ] },
      { titulo: "Sensores y actuadores", lecciones: [
        { titulo: "Sensores", archivo: "L001.html" },
        { titulo: "Actuadores", archivo: "L002.html" },
        { titulo: "Integración", archivo: "L003.html" }
      ] },
      { titulo: "Planificación de movimiento", lecciones: [
        { titulo: "Planificación", archivo: "L001.html" },
        { titulo: "Algoritmos de planificación", archivo: "L002.html" },
        { titulo: "Evitar obstáculos", archivo: "L003.html" }
      ] },
      { titulo: "SLAM", lecciones: [
        { titulo: "SLAM", archivo: "L001.html" },
        { titulo: "Localización y mapeo", archivo: "L002.html" },
        { titulo: "EKF y GraphSLAM", archivo: "L003.html" }
      ] },
      { titulo: "Navegación autónoma", lecciones: [
        { titulo: "Navegación", archivo: "L001.html" },
        { titulo: "Ruta óptima", archivo: "L002.html" },
        { titulo: "Control de navegación", archivo: "L003.html" }
      ] },
      { titulo: "Manipulación", lecciones: [
        { titulo: "Manipulación de objetos", archivo: "L001.html" },
        { titulo: "Agarre", archivo: "L002.html" },
        { titulo: "Maniobras", archivo: "L003.html" }
      ] },
      { titulo: "ROS", lecciones: [
        { titulo: "ROS", archivo: "L001.html" },
        { titulo: "Nodos y temas", archivo: "L002.html" },
        { titulo: "Proyecto: Robot navegador autónomo", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-res-006",
    cursoId: "IAI-RES-006",
    titulo: "IA explicable",
    descripcion: "Interpretabilidad vs explicabilidad, métodos post-hoc (LIME, SHAP), importancia de características, reglas de decisión, modelos intrínsecamente interpretable, ética de la explicabilidad.",
    facultad: "IAI",
    nivel: "L3",
    color: "#a855f7",
    prerrequisitos: ["IAI-ML-001"],
    modulos: [
      { titulo: "Interpretabilidad vs explicabilidad", lecciones: [
        { titulo: "Interpretabilidad", archivo: "L001.html" },
        { titulo: "Explicabilidad", archivo: "L002.html" },
        { titulo: "Diferencias", archivo: "L003.html" }
      ] },
      { titulo: "LIME y SHAP", lecciones: [
        { titulo: "LIME", archivo: "L001.html" },
        { titulo: "SHAP", archivo: "L002.html" },
        { titulo: "Métodos post-hoc", archivo: "L003.html" }
      ] },
      { titulo: "Importancia de características", lecciones: [
        { titulo: "Feature importance", archivo: "L001.html" },
        { titulo: "Permutation importance", archivo: "L002.html" },
        { titulo: "SHAP values", archivo: "L003.html" }
      ] },
      { titulo: "Reglas de decisión", lecciones: [
        { titulo: "Reglas de decisión", archivo: "L001.html" },
        { titulo: "Árboles de decisión", archivo: "L002.html" },
        { titulo: "Modelos basados en reglas", archivo: "L003.html" }
      ] },
      { titulo: "Modelos intrínsecamente interpretable", lecciones: [
        { titulo: "Modelos transparentes", archivo: "L001.html" },
        { titulo: "Regresión lineal", archivo: "L002.html" },
        { titulo: "Árboles poco profundos", archivo: "L003.html" }
      ] },
      { titulo: "Ética de la explicabilidad", lecciones: [
        { titulo: "Ética", archivo: "L001.html" },
        { titulo: "Transparencia", archivo: "L002.html" },
        { titulo: "Proyecto: Informe de explicabilidad para un modelo de crédito", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-res-007",
    cursoId: "IAI-RES-007",
    titulo: "Seguridad y alineamiento de IA",
    descripcion: "Seguridad de sistemas de IA, ataques adversariales, defensa contra ataques, alineamiento de valores, IA segura, gobernanza de IA, riesgos existenciales, principios éticos.",
    facultad: "IAI",
    nivel: "L3-L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-FOU-001", "SEC-GEN-001"],
    modulos: [
      { titulo: "Seguridad de sistemas de IA", lecciones: [
        { titulo: "Seguridad en IA", archivo: "L001.html" },
        { titulo: "Vulnerabilidades", archivo: "L002.html" },
        { titulo: "Protección de modelos", archivo: "L003.html" }
      ] },
      { titulo: "Ataques adversariales", lecciones: [
        { titulo: "Ataques adversariales", archivo: "L001.html" },
        { titulo: "FGSM y PGD", archivo: "L002.html" },
        { titulo: "Ejemplos adversariales", archivo: "L003.html" }
      ] },
      { titulo: "Defensa contra ataques", lecciones: [
        { titulo: "Defensa adversarial", archivo: "L001.html" },
        { titulo: "Entrenamiento adversarial", archivo: "L002.html" },
        { titulo: "Distilación defensiva", archivo: "L003.html" }
      ] },
      { titulo: "Alineamiento de valores", lecciones: [
        { titulo: "Alignement", archivo: "L001.html" },
        { titulo: "Valores humanos", archivo: "L002.html" },
        { titulo: "IA alineada", archivo: "L003.html" }
      ] },
      { titulo: "Gobernanza de IA", lecciones: [
        { titulo: "Gobernanza", archivo: "L001.html" },
        { titulo: "Regulación", archivo: "L002.html" },
        { titulo: "Políticas de IA", archivo: "L003.html" }
      ] },
      { titulo: "Riesgos y ética", lecciones: [
        { titulo: "Riesgos existenciales", archivo: "L001.html" },
        { titulo: "Principios éticos", archivo: "L002.html" },
        { titulo: "Proyecto: Auditoría de seguridad de un modelo de IA", archivo: "L003.html" }
      ] }
    ]
  },
  {
    id: "iai-res-008",
    cursoId: "IAI-RES-008",
    titulo: "Investigación en inteligencia artificial",
    descripcion: "Metodología de investigación en IA, lectura de papers, reproducción de experimentos, formulación de hipótesis, diseño de experimentos, escritura de papers, revisión por pares.",
    facultad: "IAI",
    nivel: "L4",
    color: "#a855f7",
    prerrequisitos: ["IAI-RES-002", "IAI-RES-003"],
    modulos: [
      { titulo: "Metodología de investigación en IA", lecciones: [
        { titulo: "Metodología científica", archivo: "L001.html" },
        { titulo: "Investigación en IA", archivo: "L002.html" },
        { titulo: "Hipótesis", archivo: "L003.html" }
      ] },
      { titulo: "Lectura de papers", lecciones: [
        { titulo: "Lectura crítica", archivo: "L001.html" },
        { titulo: "Análisis de papers", archivo: "L002.html" },
        { titulo: "Extracción de contribuciones", archivo: "L003.html" }
      ] },
      { titulo: "Reproducción de experimentos", lecciones: [
        { titulo: "Reproducibilidad", archivo: "L001.html" },
        { titulo: "Reproducción de resultados", archivo: "L002.html" },
        { titulo: "Código abierto", archivo: "L003.html" }
      ] },
      { titulo: "Formulación de hipótesis", lecciones: [
        { titulo: "Hipótesis de investigación", archivo: "L001.html" },
        { titulo: "Variables", archivo: "L002.html" },
        { titulo: "Diseño experimental", archivo: "L003.html" }
      ] },
      { titulo: "Diseño de experimentos", lecciones: [
        { titulo: "Experimentos controlados", archivo: "L001.html" },
        { titulo: "Grupos de control", archivo: "L002.html" },
        { titulo: "Análisis de resultados", archivo: "L003.html" }
      ] },
      { titulo: "Escritura de papers", lecciones: [
        { titulo: "Estructura de paper", archivo: "L001.html" },
        { titulo: "Resumen y abstract", archivo: "L002.html" },
        { titulo: "Conclusiones", archivo: "L003.html" }
      ] },
      { titulo: "Revisión por pares", lecciones: [
        { titulo: "Peer review", archivo: "L001.html" },
        { titulo: "Conferencias de IA", archivo: "L002.html" },
        { titulo: "Proyecto: Paper de investigación en IA", archivo: "L003.html" }
      ] }
    ]
  }
];