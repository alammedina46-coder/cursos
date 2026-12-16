// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para ECO
// Lee definicion-cursos-eco.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-eco.js");

const infoExtra = {
  "eco-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de economía del comportamiento", "Identificar heurísticos y sesgos cognitivos", "Entender toma de decisiones bajo incertidumbre", "Aplicar conceptos a decisiones cotidianas"],
    competencias: ["Describir economía del comportamiento", "Identificar sesgos cognitivos comunes", "Aplicar teoría de la perspectiva a decisiones"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de sesgos en decisiones de consumo o ahorro con aplicación de conceptos de economía conductual.",
    bibliografía: ["Kahneman (2011) Thinking, Fast and Slow", "Thaler (2015) Misbehaving", "Ariely (2008) Predictably Irrational"],
    departamento: "ECO-GEN",
    descripcionDept: "Principios de Economía del Comportamiento",
  },
  "eco-002": {
    prerrequisitos: ["ECO-001 (recomendado)"],
    objetivos: ["Dominar finanzas conductuales", "Identificar burbujas y crashes", "Analizar comportamiento del inversor", "Detectar anomalías de mercado"],
    competencias: ["Describir finanzas conductuales", "Identificar sesgos de inversión", "Detectar anomalías de mercado"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de comportamiento de inversión con identificación de sesgos y propuestas de inversión racional.",
    bibliografía: ["Shiller (2015) Irrational Exuberance", "Thaler (2015) Misbehaving", "Shefrin (2014) Behavioral Corporate Finance"],
    departamento: "ECO-FIN",
    descripcionDept: "Finanzas Conductuales",
  },
  "eco-003": {
    prerrequisitos: ["ECO-001 (obligatorio)"],
    objetivos: ["Entender procesos de juicio y decisión", "Analizar preferencias y utilidad", "Evaluar contexto y elección", "Tomar decisiones complejas"],
    competencias: ["Describir modelos de toma de decisiones", "Identificar preferencias inconsistentes", "Aplicar arquitectura de elección"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de decisiones complejas con identificación de sesgos y aplicación de arquitectura de elección.",
    bibliografía: ["Kahneman (2011) Thinking, Fast and Slow", "Tversky (1974) Judgment under Uncertainty", "Sunstein (2017) Sludge"],
    departamento: "ECO-DEC",
    descripcionDept: "Psicología de las Decisiones",
  },
  "eco-004": {
    prerrequisitos: ["ECO-001 (obligatorio)", "ECO-002 (recomendado)"],
    objetivos: ["Diseñar experimentos económicos", "Ejecutar juegos de laboratorio", "Realizar experimentos de mercado", "Desarrollar proyecto experimental"],
    competencias: ["Diseñar experimentos económicos", "Ejecutar juegos de laboratorio", "Analizar datos de experimentos de mercado"],
    duracion: "6-8 semanas",
    proyecto: "Experimento económico con diseño, ejecución y análisis de resultados de un juego de laboratorio.",
    bibliografía: ["Camerer (2003) Behavioral Game Theory", "Roth (1995) Experimental Economics", "Kagel (2017] Handbook of Experimental Economics"],
    departamento: "ECO-EXP",
    descripcionDept: "Economía Experimental",
  },
  "eco-005": {
    prerrequisitos: ["ECO-001 (obligatorio)", "ECO-003 (recomendado)"],
    objetivos: ["Dominar teoría del nudge", "Identificar tipos de nudges", "Aplicar nudges en política pública", "Evaluar ética y limitaciones"],
    competencias: ["Diseñar nudges y arquitectura de elección", "Aplicar nudges en salud, ahorro y medio ambiente", "Evaluar ética de los nudges"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un nudge para un problema de política pública con justificación teórica y plan de implementación.",
    bibliografía: ["Thaler (2008) Nudge", "Sunstein (2017) Sludge", "Mullainathan (2013) Scarcity"],
    departamento: "ECO-NUDGE",
    descripcionDept: "Nudges y Arquitectura de Elección",
  },
  "eco-006": {
    prerrequisitos: ["ECO-001 (obligatorio)", "ECO-003 (recomendado)"],
    objetivos: ["Entender economía del bienestar", "Identificar determinantes del bienestar", "Aplicar políticas de bienestar", "Implementar proyectos prácticos"],
    competencias: ["Describir economía de la felicidad", "Medir bienestar subjetivo", "Diseñar políticas de bienestar"],
    duracion: "6-8 semanas",
    proyecto: "Medición de bienestar en una comunidad con indicadores, análisis y recomendaciones de política pública.",
    bibliografía: ["Layard (2011) Happiness", "Diener (2018) Well-Being", "Helliwell (2018) World Happiness Report"],
    departamento: "ECO-BIEN",
    descripcionDept: "Economía de la Felicidad y Bienestar",
  },
  "eco-007": {
    prerrequisitos: ["ECO-001 (obligatorio)", "ECO-003 (obligatorio)", "ECO-005 (recomendado)"],
    objetivos: ["Entender fundamentos de economía cognitiva", "Analizar atención y percepción", "Procesar información para decisiones", "Aplicar en mercados"],
    competencias: ["Describir economía cognitiva", "Analizar carga cognitiva en decisiones", "Diseñar productos para decisiones cognitivas"],
    duracion: "6-8 semanas",
    proyecto: "Arquitectura cognitiva de un mercado con análisis de atención, memoria y reglas de decisión.",
    bibliografía: ["Simon (1997) Models of Bounded Rationality", "Gigerenzer (2014] Risk Savvy", "Camerer (2003) Behavioral Game Theory"],
    departamento: "ECO-COG",
    descripcionDept: "Economía Cognitiva",
  },
  "eco-008": {
    prerrequisitos: ["ECO-002 (obligatorio)", "ECO-004 (recomendado)", "ECO-006 (recomendado)"],
    objetivos: ["Desarrollar proyecto de economía conductual", "Integrar hipótesis y diseño experimental", "Recolectar y analizar datos", "Presentar proyecto"],
    competencias: ["Desarrollar proyectos de economía conductual", "Diseñar experimentos conductuales", "Presentar y defender proyectos de economía"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto de economía conductual integrador con hipótesis, diseño experimental, recolección y análisis de datos.",
    bibliografía: ["Camerer (2003) Behavioral Game Theory", "Thaler (2015) Misbehaving", "Dörnyei (2007] Research Methods"],
    departamento: "ECO-PROY",
    descripcionDept: "Proyecto de Economía Conductual Integrador",
  },
  "eco-009": {
    prerrequisitos: ["ECO-002 (obligatorio)", "ECO-004 (recomendado)", "ECO-006 (recomendado)"],
    objetivos: ["Desarrollar proyecto de economía conductual", "Integrar hipótesis y diseño experimental", "Recolectar y analizar datos", "Presentar proyecto"],
    competencias: ["Desarrollar proyectos de economía conductual", "Diseñar experimentos conductuales", "Presentar y defender proyectos de economía"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto de economía conductual integrador con hipótesis, diseño experimental, recolección y análisis de datos.",
    bibliografía: ["Camerer (2003) Behavioral Game Theory", "Thaler (2015) Misbehaving", "Dörnyei (2007] Research Methods"],
    departamento: "ECO-PROY",
    descripcionDept: "Proyecto de Economía Conductual Integrador",
  },
  "eco-010": {
    prerrequisitos: ["ECO-008 (obligatorio)"],
    objetivos: ["Realizar investigación en economía del comportamiento de nivel superior", "Producir tesis de economía conductual", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación en economía conductual", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de economía del comportamiento con investigación, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014) Research Design", "Yin (2018) Case Study Research", "Kahneman (2011) Thinking, Fast and Slow"],
    departamento: "ECO-TESIS",
    descripcionDept: "Tesis de Economía del Comportamiento"
  }
};

const DEST_DIR = path.join(__dirname, "docs");
ensureDir(DEST_DIR);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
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

  const md = `# COURSE_ECO-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "ECO-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_ECO-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de economía, finanzas y ciencias del comportamiento\n` +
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

  const fileName = `COURSE_ECO-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas ECO generadas`);



