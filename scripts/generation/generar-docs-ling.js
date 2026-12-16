// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para LING
// Lee definicion-cursos-ling.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-ling.js");

const infoExtra = {
  "ling-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los conceptos fundamentales de la lingüística", "Identificar los niveles de análisis lingüístico", "Conocer la relación entre lenguaje y sociedad", "Entender la adquisición del lenguaje"],
    competencias: ["Analizar niveles del lenguaje", "Identificar fenómenos lingüísticos", "Describir variación lingüística"],
    duracion: "4-6 semanas",
    proyecto: "Memoria introductoria de lingüística con análisis de fenómenos lingüísticos en una muestra de textos.",
    bibliografia: ["Fromkin (2018) An Introduction to Language", "Yule (2016) The Study of Language", "Trask (2007) Key Concepts in Language and Linguistics"],
    departamento: "LING-GEN",
    descripcionDept: "Lingüística y Literatura",
  },
  "ling-002": {
    prerrequisitos: ["LING-001 (recomendado)"],
    objetivos: ["Dominar fonética articulatoria, acústica y auditiva", "Transcribir sonidos con el IPA", "Entender fonemas, alófonos y procesos fonológicos", "Analizar el sistema fonológico del español"],
    competencias: ["Transcribir sonidos del habla", "Identificar fonemas y alófonos", "Analizar procesos fonológicos"],
    duracion: "6-8 semanas",
    proyecto: "Transcripción fonética y análisis fonológico de una muestra de habla en español.",
    bibliografia: ["Ladefoged (2006) A Course in Phonetics", "Catford (2001) A Practical Introduction to Phonetics", "Hualde (2004) Los sonidos del español"],
    departamento: "LING-FON",
    descripcionDept: "Fonética y Fonología",
  },
  "ling-003": {
    prerrequisitos: ["LING-001 (obligatorio)"],
    objetivos: ["Identificar categorías gramaticales", "Construir árboles sintácticos", "Analizar oraciones simples y compuestas", "Aplicar análisis sintáctico al español"],
    competencias: ["Clasificar categorías gramaticales", "Dibujar árboles sintácticos", "Analizar estructura de oraciones"],
    duracion: "6-8 semanas",
    proyecto: "Análisis sintáctico de un texto con árboles de derivación y diagramas de oración.",
    bibliografia: ["Carnie (2012) Syntax: A Generative Introduction", "Tallerman (2011) Understanding Syntax", "Bosque (1999) Sintaxis del español"],
    departamento: "LING-SIN",
    descripcionDept: "Sintaxis y Gramática",
  },
  "ling-004": {
    prerrequisitos: ["LING-001 (obligatorio)", "LING-003 (recomendado)"],
    objetivos: ["Entender significado léxico y composicional", "Aplicar teoría de actos de habla", "Identificar implicaturas conversacionales", "Analizar contexto y deixis"],
    competencias: ["Analizar significado de palabras y oraciones", "Identificar actos de habla", "Aplicar conceptos pragmáticos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis semántico-pragmático de un texto con identificación de actos de habla e implicaturas.",
    bibliografia: ["Saeed (2015) Semantics", "Yule (1996) Pragmatics", "Levinson (1983) Pragmatics"],
    departamento: "LING-SEM",
    descripcionDept: "Semántica y Pragmática",
  },
  "ling-005": {
    prerrequisitos: ["LING-001 (obligatorio)"],
    objetivos: ["Identificar morfemas libres y ligados", "Aplicar procesos de formación de palabras", "Analizar flexión gramatical", "Describir el sistema morfológico del español"],
    competencias: ["Realizar análisis morfológico de palabras", "Identificar procesos de formación de palabras", "Analizar paradigmas flexivos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis morfológico de una lista de palabras complejas del español con identificación de morfemas y procesos.",
    bibliografia: ["Bauer (2003) Introducing Linguistic Morphology", "Spencer (2004) Morphology", "Bosque & Demonte (1999) Gramática descriptiva de la lengua española"],
    departamento: "LING-MOR",
    descripcionDept: "Morfología",
  },
  "ling-006": {
    prerrequisitos: ["LING-001 (obligatorio)", "LING-003 (recomendado)"],
    objetivos: ["Aplicar lingüística a la enseñanza de lenguas", "Entender procesos de traducción", "Conocer trastornos del lenguaje", "Aplicar planificación lingüística"],
    competencias: ["Diseñar material didáctico de lenguas", "Aplicar técnicas de traducción", "Identificar trastornos del lenguaje"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de material didáctico para la enseñanza de una lengua con fundamentos lingüísticos aplicados.",
    bibliografia: ["Ellis (2008) The Study of Second Language Acquisition", "Munday (2016) Introducing Translation Studies", "Crystal (2003) A Dictionary of Linguistics and Phonetics"],
    departamento: "LING-APL",
    descripcionDept: "Lingüística Aplicada",
  },
  "ling-007": {
    prerrequisitos: ["LING-003 (obligatorio)", "LING-004 (recomendado)"],
    objetivos: ["Identificar cohesión y coherencia del discurso", "Analizar géneros discursivos", "Aplicar análisis crítico del discurso", "Estudiar interacción lingüística"],
    competencias: ["Analizar estructura del discurso", "Identificar géneros discursivos", "Realizar análisis crítico del discurso"],
    duracion: "6-8 semanas",
    proyecto: "Análisis del discurso de un corpus de textos con identificación de géneros y análisis crítico.",
    bibliografia: ["Fairclough (2010) Critical Discourse Analysis", "Gee (2014) An Introduction to Discourse Analysis", "Van Dijk (2009) Discourse and Knowledge"],
    departamento: "LING-DISC",
    descripcionDept: "Análisis del Discurso",
  },
  "ling-008": {
    prerrequisitos: ["LING-001 (obligatorio)", "LING-003 (recomendado)"],
    objetivos: ["Entender variación social y regional del lenguaje", "Identificar dialectos y registros", "Conocer bilinguismo y contacto lingüístico", "Analizar actitudes lingüísticas"],
    competencias: ["Analizar variación lingüística", "Identificar dialectos y registros", "Estudiar bilinguismo y contacto de lenguas"],
    duracion: "6-8 semanas",
    proyecto: "Estudio de variación lingüística en una comunidad con informe sociolingüístico y análisis de datos.",
    bibliografia: ["Wardhaugh (2015) An Introduction to Sociolinguistics", "Holmes (2013) An Introduction to Sociolinguistics", "Trudgill (2000) Sociolinguistics: An Introduction"],
    departamento: "LING-SOC",
    descripcionDept: "Sociolingüística",
  },
  "ling-009": {
    prerrequisitos: ["LING-003 (obligatorio)", "LING-005 (recomendado)"],
    objetivos: ["Entender fundamentos del procesamiento de lenguaje natural", "Aplicar etiquetado y análisis sintáctico automático", "Construir y analizar corpus lingüísticos", "Usar herramientas de corpus"],
    competencias: ["Aplicar técnicas de PLN a textos", "Construir corpus lingüísticos", "Usar herramientas de análisis de corpus"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de un corpus lingüístico con herramientas computacionales y presentación de resultados.",
    bibliografia: ["Jurafsky (2022) Speech and Language Processing", "Manning (1999) Foundations of Statistical Natural Language Processing", "McEnery (2006) Corpus Linguistics"],
    departamento: "LING-COMP",
    descripcionDept: "Lingüística Computacional",
  },
  "ling-010": {
    prerrequisitos: ["LING-009 (obligatorio)"],
    objetivos: ["Realizar investigación lingüística de nivel superior", "Producir tesis de lingüística", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación lingüística", "Producir obra de nivel tesis", "Defender trabajo de investigación lingüística"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de lingüística con investigación, análisis de datos, memoria escrita y defensa pública.",
    bibliografia: ["Spector (2006) Architectural Research Methods", "Dörnyei (2007) Research Methods in Applied Linguistics", "Larsen-Freeman (2014) Research Methods in Applied Linguistics"],
    departamento: "LING-TESIS",
    descripcionDept: "Tesis de Lingüística"
  }
};

const DEST_DIR = path.join(__dirname, "docs");
ensureDir(DEST_DIR);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function totalLecciones(modulos) {
  return modulos.reduce((acc, m) => acc + m.lecciones.length, 0);
}

const fecha = new Date().toISOString().split("T")[0];

cursos.forEach(curso => {
  const extra = infoExtra[curso.id] || {};
  const modulosTexto = curso.modulos.map(m => `- ${m.titulo} (${m.lecciones.length} lecciones)`).join("\n");
  const leccionesTexto = curso.modulos.flatMap((m, mi) =>
    m.lecciones.map((l, li) => `  - Módulo ${mi + 1}, Lección ${li + 1}: ${l.titulo} (${l.archivo})`)
  ).join("\n");
  const prerreqTexto = extra.prerrequisitos ? extra.prerrequisitos.map(p => `- ${p}`).join("\n") : "- Ninguno";
  const objetivosTexto = extra.objetivos ? extra.objetivos.map(o => `- ${o}`).join("\n") : "- Sin objetivos definidos";
  const competenciasTexto = extra.competencias ? extra.competencias.map(c => `- ${c}`).join("\n") : "- Sin competencias definidas";
  const bibliografiaTexto = extra.bibliografia ? extra.bibliografia.map(b => `- ${b}`).join("\n") : "- Sin bibliografía definida";

  const md = `# COURSE_LING-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "LING-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_LING-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de lingüística, letras, idiomas y comunicación\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**Módulos y lecciones:**\n${modulosTexto}\n${leccionesTexto}\n` +
    `**Proyecto final:** ${extra.proyecto || "Proyecto integrador del curso"}\n` +
    `**Bibliografía:**\n${bibliografiaTexto}\n` +
    `**Checklist de publicación (13 ítems):**\n` +
    `- [ ] 1. ID único y formato correcto\n` +
    `- [ ] 2. Facultad y departamento definidos\n` +
    `- [ ] 3. Nivel académico especificado\n` +
    `- [ ] 4. Descripción completa del curso\n` +
    `- [ ] 5. Prerrequisitos documentados\n` +
    `- [ ] 6. Objetivos de aprendizaje claros\n` +
    `- [ ] 7. Competencias definidas\n` +
    `- [ ] 8. Audiencia objetivo identificada\n` +
    `- [ ] 9. Duración estimada\n` +
    `- [ ] 10. Módulos y lecciones con IDs\n` +
    `- [ ] 11. Proyecto final definido\n` +
    `- [ ] 12. Bibliografía incluida\n` +
    `- [ ] 13. Lecciones con 13 bloques (pendiente de desarrollo completo)\n` +
    `**5 tipos de evaluación:** Diagnóstica, formativa, sumativa, auténtica, de desempeño\n` +
    `**Control de versiones:** v1.0.0 - ${fecha} - Versión inicial\n`;

  const fileName = `COURSE_LING-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas LING generadas`);




