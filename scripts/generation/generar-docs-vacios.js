// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para cursos de vacíos curriculares
// Lee definicion-cursos-vacios.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-vacios.js");

const infoExtra = {
  "csc-dat-001": {
    prerrequisitos: ["CSC-PRO-003 (recomendado)"],
    objetivos: ["Comprender estructuras de datos fundamentales", "Implementar listas, pilas, colas, árboles y grafos", "Analizar complejidad de algoritmos", "Seleccionar la estructura de datos adecuada para cada problema"],
    competencias: ["Implementar estructuras de datos en código", "Analizar eficiencia de algoritmos", "Resolver problemas usando estructuras de datos"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de gestión de datos usando múltiples estructuras de datos.",
    bibliografia: ["Cormen (2009) Introduction to Algorithms", "Sedgewick (2011) Algorithms", "Skiena (2008) The Algorithm Design Manual"],
    departamento: "CSC-DAT",
    descripcionDept: "Estructuras de Datos y Algoritmos"
  },
  "csc-alg-001": {
    prerrequisitos: ["CSC-DAT-001 (obligatorio)"],
    objetivos: ["Analizar complejidad computacional", "Implementar algoritmos de dividir y vencer", "Aplicar programación dinámica", "Diseñar algoritmos eficientes"],
    competencias: ["Analizar complejidad Big O", "Implementar algoritmos greedy y de programación dinámica", "Resolver problemas de optimización"],
    duracion: "6-8 semanas",
    proyecto: "Conjunto de algoritmos optimizados para problemas de ordenamiento y búsqueda.",
    bibliografia: ["Cormen (2009) Introduction to Algorithms", "Dasgupta (2006) Algorithms", "Kleinberg (2005) Algorithm Design"],
    departamento: "CSC-ALG",
    descripcionDept: "Análisis y Diseño de Algoritmos"
  },
  "iai-nlp-003": {
    prerrequisitos: ["IAI-DL-001 (obligatorio)", "IAI-NLP-001 (recomendado)"],
    objetivos: ["Dominar transformers avanzados", "Aplicar BERT y GPT en NLP", "Realizar fine-tuning de modelos de lenguaje", "Desarrollar sistemas de resumen y traducción"],
    competencias: ["Implementar transformers", "Hacer fine-tuning de LLMs", "Desarrollar aplicaciones NLP avanzadas"],
    duracion: "6-8 semanas",
    proyecto: "Asistente de documentos empresariales con RAG y fine-tuning.",
    bibliografia: ["Vaswani (2017) Attention Is All You Need", "Devlin (2018) BERT", "Radford (2019) GPT-2"],
    departamento: "IAI-NLP",
    descripcionDept: "Procesamiento de Lenguaje Natural Avanzado"
  },
  "dat-ml-001": {
    prerrequisitos: ["DAT-DS-001 (obligatorio)", "MAT-STA-001 (recomendado)"],
    objetivos: ["Aplicar regresión y clasificación", "Implementar árboles de decisión y bosques aleatorios", "Usar SVM y redes neuronales básicas", "Evaluar y validar modelos de ML"],
    competencias: ["Entrenar modelos de ML con scikit-learn", "Evaluar rendimiento de modelos", "Seleccionar el algoritmo adecuado"],
    duracion: "6-8 semanas",
    proyecto: "Pipeline completo de ML para predicción de un dataset real.",
    bibliografia: ["Murphy (2012) Machine Learning", "Géron (2019) Hands-On Machine Learning", "Hastie (2009) The Elements of Statistical Learning"],
    departamento: "DAT-ML",
    descripcionDept: "Machine Learning y Análisis Predictivo"
  },
  "swe-arc-001": {
    prerrequisitos: ["SWE-BAC-001 (obligatorio)", "CSC-SWE-001 (recomendado)"],
    objetivos: ["Diseñar arquitecturas de software", "Aplicar pruebas de software", "Implementar CI/CD y DevOps", "Diseñar microservicios"],
    competencias: ["Diseñar arquitectura de software", "Implementar pruebas automatizadas", "Desplegar aplicaciones con DevOps"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de software empresarial con arquitectura definida y pruebas.",
    bibliografia: ["Gamma (1994) Design Patterns", "Fowler (2002) Patterns of Enterprise Application Architecture", "Newman (2015) Building Microservices"],
    departamento: "SWE-ARC",
    descripcionDept: "Ingeniería de Software Avanzada"
  },
  "swe-pat-001": {
    prerrequisitos: ["CSC-SWE-002 (obligatorio)"],
    objetivos: ["Aplicar patrones GoF avanzados", "Usar patrones de concurrencia", "Implementar patrones empresariales", "Refactorizar código con anti-patrones"],
    competencias: ["Aplicar patrones de diseño", "Refactorizar código existente", "Diseñar sistemas con patrones"],
    duracion: "6-8 semanas",
    proyecto: "Refactoring de una aplicación usando patrones de diseño avanzados.",
    bibliografia: ["Gamma (1994) Design Patterns", "Fowler (1997) Analysis Patterns", "Martin (2000) Agile Software Development"],
    departamento: "SWE-PAT",
    descripcionDept: "Patrones de Diseño y Arquitectura de Software"
  },
  "lng-red-001": {
    prerrequisitos: ["LNG-ESP-001 (recomendado)"],
    objetivos: ["Redactar textos académicos", "Estructurar ensayos y artículos", "Aplicar normas de citas (APA)", "Escribir documentación técnica"],
    competencias: ["Escribir textos académicos", "Aplicar normas de citación", "Editar y revisar documentos"],
    duracion: "6-8 semanas",
    proyecto: "Artículo académico completo con citas y referencias APA.",
    bibliografia: ["APA (2019) Publication Manual", "Zinsser (2006) On Writing Well", "Williams (2007) Style: Lessons in Clarity and Grace"],
    departamento: "LNG-RED",
    descripcionDept: "Redacción Académica y Técnica"
  },
  "lng-ora-001": {
    prerrequisitos: ["LNG-COM-001 (recomendado)"],
    objetivos: ["Hablar en público con confianza", "Estructurar presentaciones efectivas", "Usar comunicación no verbal", "Persuadir y argumentar"],
    competencias: ["Dar presentaciones públicas", "Comunicar ideas de forma persuasiva", "Manejar el escenario y la audiencia"],
    duracion: "6-8 semanas",
    proyecto: "Presentación profesional completa con ayudas visuales.",
    bibliografia: ["Anderson (2016) TED Talks", "Carmine (2014) Talk Like TED", "Duarte (2012] Resonate"],
    departamento: "LNG-ORA",
    descripcionDept: "Oratoria y Comunicación Pública"
  },
  "lrn-pro-001": {
    prerrequisitos: ["LRN-001 (recomendado)"],
    objetivos: ["Aplicar métodos de productividad", "Gestionar el tiempo eficazmente", "Mejorar el enfoque y concentración", "Desarrollar hábitos efectivos"],
    competencias: ["Gestionar el tiempo personal", "Aplicar técnicas de enfoque", "Crear sistemas de organización"],
    duracion: "6-8 semanas",
    proyecto: "Sistema personal de productividad con herramientas y hábitos definidos.",
    bibliografia: ["Allen (2015) Getting Things Done", "Clear (2018) Atomic Habits", "Newport (2016) Deep Work"],
    departamento: "LRN-PRO",
    descripcionDept: "Productividad y Gestión Personal"
  }
};

// Mapeo código facultad → carpeta en content/facultades/
const facultadCarpeta = {
  CSC: "ciencias-de-la-computacion",
  IAI: "inteligencia-artificial",
  DAT: "ciencia-e-ingenieria-de-datos",
  SWE: "ingenieria-de-software",
  LNG: "idiomas-y-comunicacion",
  LRN: "aprendizaje-y-desarrollo-profesional"
};

// ------------------------------------------------------------
// Genera una ficha académica COURSE_*.md con 17 campos
// ------------------------------------------------------------
function generarFicha(curso) {
  const extra = infoExtra[curso.id] || {};
  const modulosLecciones = curso.modulos.map(function (m, mi) {
    var les = m.lecciones.map(function (l, li) {
      return "- " + l.titulo + " (`" + l.archivo + "`)";
    }).join("\n");
    return "### Módulo " + (mi + 1) + ": " + m.titulo + "\n" + les;
  }).join("\n\n");

  const totalLecciones = curso.modulos.reduce(function (sum, m) { return sum + m.lecciones.length; }, 0);

  return `# ${curso.titulo}\n\n` +
  `**ID:** ${curso.cursoId}\n` +
  `**Facultad:** ${curso.facultad}\n` +
  `**Departamento:** ${extra.departamento || "N/A"}\n` +
  `**Descripción del Departamento:** ${extra.descripcionDept || curso.titulo}\n` +
  `**Nivel:** ${curso.nivel}\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
  `**URL:** content/facultades/${facultadCarpeta[curso.facultad]}/cursos/${curso.cursoId}/index.html\n` +
  `**Ficha académica:** docs/COURSE_${curso.facultad}-${curso.cursoId.split("-")[1]}.md\n` +
  `**Fecha de creación:** ${new Date().toISOString().split("T")[0]}\n\n` +
  `---\n\n` +
  `## Descripción\n\n${curso.descripcion}\n\n` +
  `---\n\n` +
  `## Prerrequisitos\n\n` + (extra.prerrequisitos ? extra.prerrequisitos.map(function (p) { return "- " + p; }).join("\n") : "- Ninguno") + `\n\n` +
  `---\n\n` +
  `## Objetivos de Aprendizaje\n\n` + (extra.objetivos ? extra.objetivos.map(function (o) { return "- " + o; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Competencias\n\n` + (extra.competencias ? extra.competencias.map(function (c) { return "- " + c; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Audiencia\n\nEstudiantes de ${curso.nivel} interesados en ${curso.titulo.toLowerCase()}.\n\n` +
  `---\n\n` +
  `## Módulos y Lecciones (${totalLecciones} lecciones)\n\n${modulosLecciones}\n\n` +
  `---\n\n` +
  `## Proyecto Final\n\n${extra.proyecto || "Proyecto integrador del curso."}\n\n` +
  `---\n\n` +
  `## Bibliografía\n\n` + (extra.bibliografia ? extra.bibliografia.map(function (b) { return "- " + b; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Checklist de Publicación (13 ítems)\n\n` +
  `- [ ] Ficha académica completa (17 campos)\n` +
  `- [ ] Prerrequisitos definidos\n` +
  `- [ ] Objetivos de aprendizaje claros\n` +
  `- [ ] Competencias identificadas\n` +
  `- [ ] Módulos con lecciones estructuradas\n` +
  `- [ ] Lecciones con 13 bloques COURSE_STANDARD\n` +
  `- [ ] 5 tipos de evaluación definidos\n` +
  `- [ ] Proyecto final especificado\n` +
  `- [ ] Bibliografía incluida\n` +
  `- [ ] Estados de progreso del estudiante\n` +
  `- [ ] Control de versiones\n` +
  `- [ ] Revisor asignado\n` +
  `- [ ] Última revisión documentada\n\n` +
  `---\n\n` +
  `## 5 Tipos de Evaluación\n\n` +
  `1. **Diagnóstica:** Evaluación inicial de conocimientos previos.\n` +
  `2. **Formativa:** Evaluación continua durante cada módulo.\n` +
  `3. **Sumativa:** Evaluación final de cada módulo.\n` +
  `4. **Autoevaluación:** Reflexión del estudiante sobre su aprendizaje.\n` +
  `5. **Proyecto:** Evaluación del proyecto final integrador.\n\n` +
  `---\n\n` +
  `## Control de Versiones\n\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Revisor:** Pendiente\n` +
  `**Última revisión:** Pendiente\n`;
}

// ------------------------------------------------------------
// Genera todo
// ------------------------------------------------------------
function generarTodo() {
  var docsDir = path.join(__dirname, "..", "..", "docs");
  cursos.forEach(function (curso) {
    var nombreArchivo = "COURSE_" + curso.facultad + "-" + curso.cursoId.split("-")[1] + ".md";
    var contenido = generarFicha(curso);
    fs.writeFileSync(path.join(docsDir, nombreArchivo), contenido, "utf8");
    console.log("Generado: " + nombreArchivo);
  });
  console.log("Total: " + cursos.length + " fichas académicas generadas en docs/");
}

generarTodo();
