// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para PSY
// Lee definicion-cursos-psy.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-psy.js");

const infoExtra = {
  "psy-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de la psicología clínica", "Identificar escuelas y corrientes principales", "Realizar evaluación psicológica básica", "Aplicar ética y deontología profesional"],
    competencias: ["Describir fundamentos de psicología clínica", "Realizar entrevista clínica básica", "Aplicar principios éticos de la práctica"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de psicología clínica con análisis de una escuela psicológica y su aplicación clínica.",
    bibliografía: ["Hergenhahn (2016) Introducción a la Historia de la Psicología", "Gelso (2014) Psicoterapia de la Gestalt", "Corey (2017) Teoría y Práctica de la Psicoterapia"],
    departamento: "PSY-CLIN",
    descripcionDept: "Introducción a la Psicología Clínica",
  },
  "psy-002": {
    prerrequisitos: ["PSY-001 (recomendado)"],
    objetivos: ["Identificar trastornos de ansiedad", "Reconocer trastornos del estado de ánimo", "Aplicar intervenciones basadas en evidencia", "Prevenir recaídas"],
    competencias: ["Identificar trastornos de ansiedad y depresión", "Aplicar terapia cognitivo-conductual básica", "Diseñar planes de prevención de recaídas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de un caso de ansiedad o depresión con formulación, intervención y plan de prevención.",
    bibliografía: ["Barlow (2018) Trastornos Emocionales", "Beck (2011) Terapia Cognitiva de la Depresión", "Clark (2018) Trastornos de Ansiedad"],
    departamento: "PSY-ANSDEP",
    descripcionDept: "Trastornos de Ansiedad y Depresión",
  },
  "psy-003": {
    prerrequisitos: ["PSY-001 (obligatorio)"],
    objetivos: ["Entender desarrollo humano a lo largo del ciclo vital", "Identificar hitos evolutivos", "Conocer etapas del desarrollo", "Aplicar conocimientos del desarrollo en práctica"],
    competencias: ["Describir etapas del desarrollo humano", "Identificar hitos evolutivos", "Aplicar psicología del desarrollo en contextos educativos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis del desarrollo de una persona en una etapa específica del ciclo vital con hitos y factores influyentes.",
    bibliografía: ["Santrock (2019) Psicología del Desarrollo", "Berk (2017) Desarrollo del Niño", "Papalia (2018) Experiencia Humana"],
    departamento: "PSY-DESAR",
    descripcionDept: "Psicología del Desarrollo",
  },
  "psy-004": {
    prerrequisitos: ["PSY-001 (obligatorio)", "PSY-002 (recomendado)"],
    objetivos: ["Dominar modelo cognitivo-conductual", "Aplicar técnicas cognitivas", "Aplicar técnicas conductuales", "Estructurar intervenciones TCC"],
    competencias: ["Aplicar reestructuración cognitiva", "Ejecutar técnicas de activación conductual", "Estructurar sesiones de TCC"],
    duracion: "6-8 semanas",
    proyecto: "Intervención TCC para un trastorno de ansiedad o depresión con plan de sesiones y técnicas aplicadas.",
    bibliografía: ["Beck (2011) Terapia Cognitiva de la Depresión", "Hofmann (2012) Terapia Cognitivo-Conductual", "Westra (2016) Terapia Cognitivo-Conductual"],
    departamento: "PSY-TCC",
    descripcionDept: "Terapia Cognitivo-Conductual",
  },
  "psy-005": {
    prerrequisitos: ["PSY-001 (obligatorio)", "PSY-002 (recomendado)"],
    objetivos: ["Entender relación mente-cuerpo en salud", "Gestionar estrés y salud", "Promover hábitos saludables", "Aplicar psicología en entornos médicos"],
    competencias: ["Describir modelo biopsicosocial de la salud", "Aplicar estrategias de afrontamiento del estrés", "Promover adherencia al tratamiento médico"],
    duracion: "6-8 semanas",
    proyecto: "Programa de intervención en psicología de la salud para una condición médica con estrategias de afrontamiento y adherencia.",
    bibliografía: ["Taylor (2018) Psicología de la Salud", "Sarafino (2015) Health Psychology", "Marks (2014) Salud y Bienestar Psicológico"],
    departamento: "PSY-SALUD",
    descripcionDept: "Psicología de la Salud",
  },
  "psy-006": {
    prerrequisitos: ["PSY-001 (obligatorio)", "PSY-003 (recomendado)"],
    objetivos: ["Entender sistemas de pareja y familia", "Realizar evaluación sistémica", "Aplicar intervención de pareja", "Ejecutar terapia familiar"],
    competencias: ["Describir teoría de sistemas familiares", "Realizar genograma y evaluación familiar", "Aplicar técnicas de terapia de pareja y familiar"],
    duracion: "6-8 semanas",
    proyecto: "Intervención sistémica para una pareja o familia con evaluación, plan de intervención y seguimiento.",
    bibliografía: ["Nichols (2018) Teoría y Práctica de la Terapia Familiar", "Gurman (2015) Clinical Handbook of Couple Therapy", "Minuchin (2015) Familias y Terapia Familiar"],
    departamento: "PSY-FAM",
    descripcionDept: "Psicoterapia de Pareja y Familia",
  },
  "psy-007": {
    prerrequisitos: ["PSY-001 (obligatorio)", "PSY-002 (recomendado)", "PSY-005 (recomendado)"],
    objetivos: ["Entender fundamentos del trauma", "Identificar TEPT y trastornos relacionados", "Aplicar intervención en trauma", "Prevenir trauma secundario"],
    competencias: ["Describir respuesta al estrés traumático", "Identificar trastornos relacionados con trauma", "Aplicar técnicas de estabilización y regulación"],
    duracion: "6-8 semanas",
    proyecto: "Intervención en trauma con evaluación, plan de tratamiento y técnicas de procesamiento del trauma.",
    bibliografía: ["van der Kolk (2014) El Cuerpo Guarda la Punta", "Shapiro (2017) EMDR", "Foa (2007) Trastorno de Estrés Postraumático"],
    departamento: "PSY-TRAUMA",
    descripcionDept: "Psicología del Trauma y Estrés Postraumático",
  },
  "psy-008": {
    prerrequisitos: ["PSY-001 (obligatorio)", "PSY-003 (obligatorio)", "PSY-006 (recomendado)"],
    objetivos: ["Entender fundamentos de neuropsicología", "Identificar funciones neuropsicológicas", "Aplicar evaluación neuropsicológica", "Ejecutar rehabilitación cognitiva"],
    competencias: ["Describir anatomía y funciones cerebrales", "Aplicar pruebas neuropsicológicas", "Diseñar planes de rehabilitación cognitiva"],
    duracion: "6-8 semanas",
    proyecto: "Evaluación neuropsicológica de un caso con interpretación de pruebas y plan de rehabilitación cognitiva.",
    bibliografía: ["Lezak (2012) Neuropsicología Clínica", "Spreen (2003) Compendium of Neuropsychological Tests", "Ardila (2014) Neuropsicología"],
    departamento: "PSY-NEURO",
    descripcionDept: "Neuropsicología Clínica",
  },
  "psy-009": {
    prerrequisitos: ["PSY-002 (obligatorio)", "PSY-004 (obligatorio)", "PSY-005 (recomendado)"],
    objetivos: ["Desarrollar caso clínico psicológico", "Integrar evaluación, formulación e intervención", "Ejecutar seguimiento y cierre terapéutico", "Elaborar informe clínico final"],
    competencias: ["Integrar información clínica psicológica", "Formular caso y plan de intervención", "Elaborar informe clínico de intervención psicológica"],
    duracion: "8-10 semanas",
    proyecto: "Caso clínico psicológico integrador con evaluación, formulación, intervención, seguimiento y cierre terapéutico.",
    bibliografía: ["Gelso (2014) Psicoterapia de la Gestalt", "Corey (2017) Teoría y Práctica de la Psicoterapia", "Norcross (2011) Relaciones Terapéuticas"],
    departamento: "PSY-PROY",
    descripcionDept: "Proyecto Clínico de Psicología",
  },
  "psy-010": {
    prerrequisitos: ["PSY-009 (obligatorio)"],
    objetivos: ["Realizar investigación psicológica de nivel superior", "Producir tesis de psicología clínica", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación psicológica", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de psicología clínica con investigación, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014) Research Design", "Yin (2018) Case Study Research", "Kazdin (2017) Métodos de Investigación en Psicología Clínica"],
    departamento: "PSY-TESIS",
    descripcionDept: "Tesis de Psicología Clínica"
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

  const md = `# COURSE_PSY-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "PSY-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/psicologia-clinica-y-salud-mental/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_PSY-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de psicología, salud mental y ciencias del comportamiento\n` +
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

  const fileName = `COURSE_PSY-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas PSY generadas`);



