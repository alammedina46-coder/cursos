// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para IAI
// Lee definicion-cursos-iai.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-iai.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md (líneas 548-837)
const infoExtra = {
  "iai-ml-001": {
    prerrequisitos: ["DAT-DS-001 (obligatorio)", "MAT-LIN-003 (obligatorio)", "MAT-CAL-001 (obligatorio)", "MAT-PRO-001 (obligatorio)"],
    objetivos: ["Implementar algoritmos de ML", "Evaluar modelos", "Hacer validación cruzada", "Seleccionar características", "Interpretar resultados"],
    competencias: ["Desarrollar modelos de ML", "Evaluar desempeño", "Prevenir sobreajuste", "Comunicar resultados"],
    duracion: "8-10 semanas",
    proyecto: "Predicción de precios de viviendas — pipeline completo de ML con dataset real",
    bibliografia: ["Murphy (2012) Machine Learning: A Probabilistic Perspective", "Géron (2019) Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow"],
    departamento: "IAI-ML",
    descripcionDept: "Machine Learning",
  },
  "iai-ml-002": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)"],
    objetivos: ["Implementar SVM con kernels", "Usar boosting", "Construir redes neuronales simples", "Calibrar modelos", "Analizar errores"],
    competencias: ["Optimizar modelos supervisados", "Diagnosticar problemas de sesgo-varianza", "Mejorar desempeño predictivo"],
    duracion: "6-8 semanas",
    proyecto: "Clasificación de crédito — modelo de scoring crediticio con validación rigurosa",
    bibliografia: ["Hastie (2009) The Elements of Statistical Learning", "James (2013) An Introduction to Statistical Learning"],
    departamento: "IAI-ML",
    descripcionDept: "Aprendizaje supervisado",
  },
  "iai-ml-003": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)"],
    objetivos: ["Aplicar algoritmos de clustering", "Reducir dimensionalidad", "Detectar anomalías", "Extraer reglas de asociación"],
    competencias: ["Descubrir patrones en datos no etiquetados", "Visualizar datos de alta dimensión", "Identificar outliers"],
    duracion: "6-8 semanas",
    proyecto: "Segmentación de clientes — clustering de datos de compras con interpretación de segmentos",
    bibliografia: ["Hastie (2009) The Elements of Statistical Learning Cap. 14", "Tan (2005) Introduction to Data Mining"],
    departamento: "IAI-ML",
    descripcionDept: "Aprendizaje no supervisado",
  },
  "iai-ml-004": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)", "MAT-OPT-001 (obligatorio)"],
    objetivos: ["Implementar Q-learning y SARSA", "Usar gradientes de política", "Entender DQN", "Equilibrar exploración y explotación"],
    competencias: ["Entrenar agentes de RL", "Aplicar RL a problemas de control", "Evaluar políticas de agentes"],
    duracion: "6-8 semanas",
    proyecto: "Agente que juega al juego de la serpiente — entrenamiento con Q-learning o DQN",
    bibliografia: ["Sutton (2018) Reinforcement Learning: An Introduction", "Szepesvári (2010) Algorithms for Reinforcement Learning"],
    departamento: "IAI-ML",
    descripcionDept: "Aprendizaje por refuerzo",
  },
  "iai-dl-001": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)", "MAT-LIN-003 (obligatorio)"],
    objetivos: ["Construir redes neuronales", "Aplicar retropropagación", "Usar optimizadores", "Implementar CNN y RNN", "Prevenir sobreajuste"],
    competencias: ["Desarrollar modelos de deep learning", "Entrenar redes neuronales", "Ajustar hiperparámetros"],
    duracion: "8-10 semanas",
    proyecto: "Clasificador de imágenes con CNN — entrenamiento de una red convolucional en dataset de imágenes",
    bibliografia: ["Goodfellow (2016) Deep Learning", "Nielsen (2015) Neural Networks and Deep Learning"],
    departamento: "IAI-DL",
    descripcionDept: "Deep Learning",
  },
  "iai-dl-002": {
    prerrequisitos: ["MAT-LIN-003 (obligatorio)", "CSC-PRO-003 (obligatorio)"],
    objetivos: ["Implementar forward y backward pass", "Calcular gradientes manualmente", "Optimizar pesos", "Entender el funcionamiento interno de las redes"],
    competencias: ["Programar redes neuronales desde cero", "Depurar problemas de entrenamiento", "Entender la matemática detrás del deep learning"],
    duracion: "6-8 semanas",
    proyecto: "Red neuronal desde cero para clasificación de dígitos — implementación completa en NumPy sin frameworks",
    bibliografia: ["Nielsen (2015) Neural Networks and Deep Learning", "Raschka (2015) Python Machine Learning"],
    departamento: "IAI-DL",
    descripcionDept: "Redes neuronales desde cero",
  },
  "iai-nlp-001": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)"],
    objetivos: ["Preprocesar texto", "Crear representaciones vectoriales de palabras", "Aplicar análisis de sentimientos", "Reconocer entidades"],
    competencias: ["Construir pipelines de NLP", "Usar embeddings", "Analizar sentimientos de texto", "Extraer información de documentos"],
    duracion: "6-8 semanas",
    proyecto: "Analizador de sentimientos de reseñas — sistema de clasificación de opiniones de productos",
    bibliografia: ["Jurafsky (2009) Speech and Language Processing", "Bird (2009) Natural Language Processing with Python"],
    departamento: "IAI-NLP",
    descripcionDept: "Procesamiento del lenguaje natural",
  },
  "iai-nlp-002": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)", "IAI-NLP-001 (obligatorio)"],
    objetivos: ["Entender arquitectura Transformer", "Usar BERT y GPT", "Hacer fine-tuning", "Trabajar con tokenización moderna"],
    competencias: ["Implementar modelos Transformer", "Adaptar modelos preentrenados", "Construir aplicaciones de NLP avanzadas"],
    duracion: "6-8 semanas",
    proyecto: "Chatbot con Transformer fine-tuneado — adaptación de un modelo preentrenado a un dominio específico",
    bibliografia: ["Vaswani (2017) Attention Is All You Need", "Devlin (2018) BERT: Pre-training of Deep Bidirectional Transformers"],
    departamento: "IAI-NLP",
    descripcionDept: "Transformers y modelos de lenguaje",
  },
  "iai-cv-001": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)"],
    objetivos: ["Procesar imágenes", "Detectar objetos", "Segmentar imágenes", "Reconocer rostros", "Aumentar datos de entrenamiento"],
    competencias: ["Construir sistemas de visión por computadora", "Detectar y clasificar objetos en imágenes", "Segmentar regiones de interés"],
    duracion: "6-8 semanas",
    proyecto: "Detector de objetos en tiempo real — sistema con YOLO o similar para detección de objetos",
    bibliografia: ["Szeliski (2010) Computer Vision: Algorithms and Applications", "Goodfellow (2016) Deep Learning Cap. 9"],
    departamento: "IAI-CV",
    descripcionDept: "Computer Vision",
  },
  "iai-gen-001": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)", "IAI-NLP-001 (obligatorio)"],
    objetivos: ["Entender modelos fundacionales", "Trabajar con LLMs", "Entender entrenamiento a gran escala", "Identificar limitaciones"],
    competencias: ["Usar LLMs en aplicaciones", "Entender costos de entrenamiento", "Evaluar capacidades de modelos grandes"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación con LLM — integración de un modelo de lenguaje en una aplicación práctica",
    bibliografia: ["Brown (2020) Language Models are Few-Shot Learners", "Bommasani (2021) On the Opportunities and Risks of Foundation Models"],
    departamento: "IAI-GEN",
    descripcionDept: "Modelos fundacionales y LLM",
  },
  "iai-gen-002": {
    prerrequisitos: ["IAI-GEN-001 (obligatorio)"],
    objetivos: ["Entender GANs, VAEs y modelos de difusión", "Generar contenido (imagen, texto, audio)", "Entender ética de IA generativa"],
    competencias: ["Implementar modelos generativos simples", "Generar contenido sintético", "Evaluar calidad de generación"],
    duracion: "6-8 semanas",
    proyecto: "Generador de imágenes con modelos de difusión — generación de imágenes a partir de texto",
    bibliografia: ["Goodfellow (2014) Generative Adversarial Networks", "Ho (2020) Denoising Diffusion Probabilistic Models"],
    departamento: "IAI-GEN",
    descripcionDept: "IA generativa",
  },
  "iai-gen-003": {
    prerrequisitos: ["IAI-FOU-001 (obligatorio)"],
    objetivos: ["Diseñar prompts efectivos", "Usar few-shot y chain-of-thought", "Estructurar prompts", "Optimizar respuestas de LLMs"],
    competencias: ["Obtener mejores resultados de LLMs", "Diseñar interacciones con modelos de lenguaje", "Evaluar calidad de respuestas"],
    duracion: "2-3 semanas",
    proyecto: "Biblioteca de prompts para un caso de uso — colección de prompts optimizados para un dominio específico",
    bibliografia: ["White (2023) Prompt Engineering for LLMs", "Schulman (2022) Prompt Engineering Guide"],
    departamento: "IAI-GEN",
    descripcionDept: "Ingeniería de prompts",
  },
  "iai-gen-004": {
    prerrequisitos: ["IAI-GEN-001 (obligatorio)", "CSC-DBS-001 (obligatorio)"],
    objetivos: ["Implementar pipelines RAG", "Usar bases de datos vectoriales", "Generar embeddings", "Evaluar sistemas RAG"],
    competencias: ["Construir sistemas de preguntas y respuestas sobre documentos propios", "Integrar recuperación con generación"],
    duracion: "6-8 semanas",
    proyecto: "Asistente de documentos empresariales — sistema RAG para responder preguntas sobre documentos internos",
    bibliografia: ["Lewis (2020) Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", "Karpukhin (2020) Dense Passage Retrieval"],
    departamento: "IAI-GEN",
    descripcionDept: "RAG y recuperación de información",
  },
  "iai-agt-001": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)", "IAI-GEN-001 (obligatorio)"],
    objetivos: ["Diseñar arquitecturas de agentes", "Implementar razonamiento y planificación", "Usar herramientas", "Gestionar memoria de agentes"],
    competencias: ["Construir agentes autónomos", "Integrar LLMs con herramientas", "Diseñar flujos de trabajo de agentes"],
    duracion: "6-8 semanas",
    proyecto: "Agente de investigación autónomo — agente que busca información, sintetiza y genera informes",
    bibliografia: ["Wooldridge (2009) An Introduction to MultiAgent Systems", "Shoham (2014) Multiagent Systems: Algorithmic, Game-Theoretic, and Logical Foundations"],
    departamento: "IAI-AGT",
    descripcionDept: "Agentes inteligentes",
  },
  "iai-agt-002": {
    prerrequisitos: ["IAI-AGT-001 (obligatorio)"],
    objetivos: ["Diseñar agentes autónomos", "Implementar aprendizaje en línea", "Asegurar operaciones autónomas", "Monitorear comportamiento"],
    competencias: ["Crear sistemas autónomos seguros", "Implementar bucles de retroalimentación", "Gestionar riesgos de autonomía"],
    duracion: "6-8 semanas",
    proyecto: "Robot autónomo de navegación — agente que navega y toma decisiones en un entorno simulado",
    bibliografia: ["Russell (2020) Artificial Intelligence: A Modern Approach Cap. 2", "Wooldridge (2009) An Introduction to MultiAgent Systems Cap. 6-8"],
    departamento: "IAI-AGT",
    descripcionDept: "Agentes autónomos",
  },
  "iai-agt-003": {
    prerrequisitos: ["IAI-AGT-002 (obligatorio)"],
    objetivos: ["Diseñar sistemas multiagente", "Implementar comunicación entre agentes", "Coordinar acciones", "Aplicar mecanismos de consenso"],
    competencias: ["Construir sistemas de agentes que colaboren", "Simular entornos multiagente", "Resolver problemas de coordinación"],
    duracion: "6-8 semanas",
    proyecto: "Simulación de tráfico con agentes autónomos — sistema multiagente para gestión de tráfico urbano",
    bibliografia: ["Shoham (2014) Multiagent Systems", "Wooldridge (2009) An Introduction to MultiAgent Systems"],
    departamento: "IAI-AGT",
    descripcionDept: "Sistemas multiagente",
  },
  "iai-res-001": {
    prerrequisitos: ["IAI-GEN-001 (obligatorio)"],
    objetivos: ["Hacer fine-tuning de modelos", "Usar LoRA/QLoRA", "Preparar datos de entrenamiento", "Evaluar modelos ajustados"],
    competencias: ["Adaptar modelos preentrenados a dominios específicos", "Optimizar recursos de fine-tuning", "Evaluar desempeño post-ajuste"],
    duracion: "4-6 semanas",
    proyecto: "Modelo de lenguaje para dominio médico — fine-tuning de un modelo base a texto médico",
    bibliografia: ["Hu (2021) LoRA: Low-Rank Adaptation of Large Language Models", "Dettmers (2023) QLoRA: Efficient Finetuning of Quantized LLMs"],
    departamento: "IAI-RES",
    descripcionDept: "Fine-tuning de modelos",
  },
  "iai-res-002": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)", "MAT-STA-002 (obligatorio)"],
    objetivos: ["Calcular métricas de evaluación", "Usar benchmarks", "Realizar pruebas A/B", "Evaluar equidad", "Detectar sesgo"],
    competencias: ["Evaluar rigurosamente modelos de IA", "Comparar modelos", "Garantizar evaluación ética"],
    duracion: "4-6 semanas",
    proyecto: "Comparativa de modelos de clasificación — evaluación exhaustiva de múltiples modelos con métricas éticas",
    bibliografia: ["Provost (2013) Data Science for Business", "Barocas (2019) Fairness and Machine Learning"],
    departamento: "IAI-RES",
    descripcionDept: "Evaluación de modelos de IA",
  },
  "iai-res-003": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)", "SWE-DEV-001 (obligatorio)"],
    objetivos: ["Implementar pipelines de ML en producción", "Monitorear modelos", "Gestionar versiones", "Desplegar modelos", "Detectar drift"],
    competencias: ["Operar sistemas de ML en producción", "Automatizar entrenamiento y despliegue", "Monitorear desempeño de modelos"],
    duracion: "6-8 semanas",
    proyecto: "Pipeline de MLOps completo — entrenamiento automático, despliegue y monitoreo de un modelo",
    bibliografia: ["Mark (2020) Machine Learning Engineering", "Burkov (2020) Machine Learning Engineering"],
    departamento: "IAI-RES",
    descripcionDept: "MLOps",
  },
  "iai-res-004": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)", "IAI-NLP-001 (obligatorio)", "IAI-CV-001 (obligatorio)"],
    objetivos: ["Entender modelos multimodales", "Usar CLIP y modelos visión-lenguaje", "Generar contenido multimodal", "Alinear modalidades"],
    competencias: ["Construir aplicaciones que integren texto, imagen y audio", "Usar modelos preentrenados multimodales"],
    duracion: "6-8 semanas",
    proyecto: "Asistente multimodal — sistema que procesa texto e imágenes para responder preguntas",
    bibliografia: ["Radford (2021) Learning Transferable Visual Models From Natural Language Supervision", "Alayrac (2022) Flamingo: a Visual Language Model for Few-Shot Learning"],
    departamento: "IAI-RES",
    descripcionDept: "IA multimodal",
  },
  "iai-res-005": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)", "ENG-ROB-001 (obligatorio)"],
    objetivos: ["Entender cinemática robótica", "Usar sensores y actuadores", "Planificar movimiento", "Implementar SLAM", "Usar ROS"],
    competencias: ["Programar robots", "Implementar navegación autónoma", "Integrar sensores en sistemas robóticos"],
    duracion: "8-10 semanas",
    proyecto: "Robot navegador autónomo — implementación de navegación y evitación de obstáculos en un robot simulado o real",
    bibliografia: ["Siciliano (2009) Robotics: Modelling, Planning and Control", "Corke (2011) Robotics, Vision and Control"],
    departamento: "IAI-RES",
    descripcionDept: "Robótica inteligente",
  },
  "iai-res-006": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)"],
    objetivos: ["Aplicar métodos de explicabilidad", "Interpretar modelos de caja negra", "Usar LIME y SHAP", "Comunicar decisiones de modelos"],
    competencias: ["Explicar predicciones de modelos de IA", "Auditar modelos para sesgo", "Comunicar resultados a stakeholders no técnicos"],
    duracion: "4-6 semanas",
    proyecto: "Informe de explicabilidad para un modelo de crédito — explicación de decisiones de un modelo de scoring",
    bibliografia: ["Molnar (2022) Interpretable Machine Learning", "Rudin (2019) Stop Explaining Black Box Machine Learning Models"],
    departamento: "IAI-RES",
    descripcionDept: "IA explicable",
  },
  "iai-res-007": {
    prerrequisitos: ["IAI-FOU-001 (obligatorio)", "SEC-GEN-001 (obligatorio)"],
    objetivos: ["Entender ataques adversariales", "Defender modelos", "Aplicar principios de alineación", "Entender gobernanza de IA"],
    competencias: ["Proteger modelos de IA contra ataques", "Evaluar riesgos de seguridad", "Aplicar principios éticos en desarrollo de IA"],
    duracion: "4-6 semanas",
    proyecto: "Auditoría de seguridad de un modelo de IA — evaluación de vulnerabilidades y propuestas de mitigación",
    bibliografia: ["Goodfellow (2014) Explaining and Harnessing Adversarial Examples", "Russell (2019) Human Compatible"],
    departamento: "IAI-RES",
    descripcionDept: "Seguridad y alineamiento de IA",
  },
  "iai-res-008": {
    prerrequisitos: ["IAI-RES-002 (obligatorio)", "IAI-RES-003 (obligatorio)"],
    objetivos: ["Leer y entender papers de IA", "Reproducir experimentos", "Formular hipótesis de investigación", "Diseñar experimentos", "Escribir papers académicos"],
    competencias: ["Conducir investigación original en IA", "Reproducir resultados publicados", "Comunicar hallazgos científicos"],
    duracion: "8-10 semanas",
    proyecto: "Paper de investigación en IA — trabajo de investigación original con experimentos y análisis",
    bibliografia: ["Craswell (2009) Experimental Design for Information Retrieval Machines", "Wohlin (2012) Experimentation in Software Engineering"],
    departamento: "IAI-RES",
    descripcionDept: "Investigación en IA"
  }
};

const CHECKLIST_ITEMS = [
  { id: "objetivos", texto: "Tiene objetivos de aprendizaje medibles."},
  { id: "prerrequisitos", texto: "Tiene prerrequisitos correctamente definidos."},
  { id: "secuencia", texto: "La secuencia pedagógica es coherente."},
  { id: "no-presupone", texto: "No presupone conocimientos no enseñados."},
  { id: "explicaciones", texto: "Las explicaciones son completas y correctas."},
  { id: "ejemplos", texto: "Los ejemplos están verificados."},
  { id: "ejercicios", texto: "Los ejercicios tienen soluciones o criterios de corrección."},
  { id: "evaluaciones", texto: "Las evaluaciones miden los objetivos del curso."},
  { id: "proyecto", texto: "Tiene un proyecto o aplicación integradora cuando corresponde."},
  { id: "bibliografia", texto: "Tiene fuentes bibliográficas verificables."},
  { id: "actualidad", texto: "Tiene revisión de actualidad cuando corresponde."},
  { id: "accesibilidad", texto: "Tiene revisión de accesibilidad y legibilidad."},
  { id: "version-revisor", texto: "Tiene versión y responsable de revisión."},
];

const EVALUATION_TYPES = [
  { id: "diagnostico", nombre: "Diagnóstico", descripcion: "Evaluación inicial para conocer el nivel del estudiante."},
  { id: "formativa", nombre: "Formativa", descripcion: "Evaluación durante el aprendizaje para retroalimentar."},
  { id: "practica", nombre: "Práctica", descripcion: "Ejercicios prácticos para consolidar conocimientos."},
  { id: "integrativa", nombre: "Integrativa", descripcion: "Evaluación que integra varios módulos del curso."},
  { id: "final", nombre: "Final", descripcion: "Evaluación final de certificación del curso."},
];

function generarDoc(curso, info) {
  const modulosHtml = curso.modulos.map((mod, mi) => {
    const leccionesHtml = mod.lecciones.map((le, li) => {
      const num = (mi + 1).toString().padStart(2, "0") + "-" + (li + 1).toString().padStart(2, "0");
      const idLeccion = `${curso.cursoId}-M${(mi + 1).toString().padStart(2, "0")}-L${(li + 1).toString().padStart(2, "0")}`;
      return `        - **Lección ${num}** [${le.titulo}] (${le.archivo}) — ID: ${idLeccion}`;
    }).join("\n");
    return `    - **Módulo ${mi + 1}: ${mod.titulo}**\n${leccionesHtml}`;
  }).join("\n");

  const prerrequisitosHtml = info.prerrequisitos.map(p => `    - ${p}`).join("\n");
  const objetivosHtml = info.objetivos.map(o => `    - ${o}`).join("\n");
  const competenciasHtml = info.competencias.map(c => `    - ${c}`).join("\n");
  const bibliografiaHtml = info.bibliografia.map(b => `    - ${b}`).join("\n");
  const checklistHtml = CHECKLIST_ITEMS.map(i => `    - [ ] ${i.texto}`).join("\n");
  const evaluacionesHtml = EVALUATION_TYPES.map(e => `    - **${e.nombre}**: ${e.descripcion}`).join("\n");

  // Determinar ruta según nivel
  const esL0 = curso.nivel.includes("L0") && !curso.nivel.includes("L1") && !curso.nivel.includes("L2") && !curso.nivel.includes("L3") && !curso.nivel.includes("L4");
  // IAI-GEN-003 es L1-L2, va en cursos-l0
  const rutaBase = (curso.id === "iai-gen-003") ? "cursos-l0" : "cursos-l1-l4";

  return `# ${curso.titulo}

**ID del curso:** ${curso.cursoId}
**Facultad:** IAI — Inteligencia Artificial
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** ${rutaBase}/${curso.id}/index.html
**Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md
**Fecha de creación:** 7 de diciembre de 2026
**Última actualización:** 7 de diciembre de 2026

---

## 1. Descripción del curso

${curso.descripcion}

---

## 2. Prerrequisitos

${prerrequisitosHtml}

---

## 3. Objetivos de aprendizaje

${objetivosHtml}

---

## 4. Competencias

${competenciasHtml}

---

## 5. Audiencia objetivo

- Estudiantes sin conocimientos previos en ${curso.titulo.toLowerCase()}
- Personas interesadas en ${curso.titulo.toLowerCase()}
- Estudiantes de nivel ${curso.nivel} de la Facultad de Inteligencia Artificial

---

## 6. Duración estimada

${info.duracion}

---

## 7. Módulos y lecciones

${modulosHtml}

---

## 8. Proyecto final

**Título:** ${info.proyecto}
**Descripción:** Proyecto integrador que aplica los conceptos aprendidos a lo largo del curso.

---

## 9. Bibliografía

${bibliografiaHtml}

---

## 10. Tipos de evaluación (5 tipos)

${evaluacionesHtml}

---

## 11. Estados de progreso del estudiante

- **not_started**: No iniciado
- **in_progress**: En progreso
- **practiced**: Practicado
- **mastered**: Dominado

---

## 12. Checklist de publicación (13 ítems)

${checklistHtml}

---

## 13. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 7 de diciembre de 2026 | Versión inicial | Open Knowledge |

---

*Generado automáticamente por Open Knowledge — Sistema de generación de cursos académicos*
`;
}

// Generar todos los docs
let generados = 0;
for (const curso of cursos) {
  const info = infoExtra[curso.id];
  if (!info) {
    console.log(`  SALTADO: ${curso.id} (sin info extra)`);
    continue;
  }
  const nombreArchivo = `COURSE_${curso.cursoId.replace("-", "_")}.md`;
  const rutaArchivo = path.join("docs", nombreArchivo);
  const contenido = generarDoc(curso, info);
  fs.writeFileSync(rutaArchivo, contenido, "utf8");
  generados++;
  console.log(`  CREADO: ${nombreArchivo}`);
}

console.log(`\nTotal: ${generados} docs generados en docs/`);



