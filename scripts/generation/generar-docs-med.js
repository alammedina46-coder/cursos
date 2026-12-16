// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para MED
// Lee definicion-cursos-med.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-med.js");

const infoExtra = {
  "med-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender estructura y función del cuerpo humano", "Identificar sistemas orgánicos principales", "Conocer procesos fisiológicos y homeostasia", "Relacionar anatomía con práctica clínica"],
    competencias: ["Describir sistemas del cuerpo humano", "Identificar órganos y sus funciones", "Explicar procesos fisiológicos básicos"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de anatomía y fisiología con descripción de un sistema orgánico y su relación con la salud.",
    bibliografia: ["Tortora (2017) Principios de Anatomía y Fisiología", "Guyton (2016) Fisiología Médica", "Netter (2018) Atlas de Anatomía Humana"],
    departamento: "MED-ANATO",
    descripcionDept: "Anatomía y Fisiología Humana",
  },
  "med-002": {
    prerrequisitos: ["MED-001 (recomendado)"],
    objetivos: ["Dominar principios de farmacología", "Conocer farmacocinética y farmacodinamia", "Identificar clases terapéuticas", "Aplicar uso racional de fármacos"],
    competencias: ["Aplicar principios farmacológicos", "Identificar interacciones medicamentosas", "Reconocer reacciones adversas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis farmacológico de un medicamento con mecanismo, indicaciones y consideraciones de uso racional.",
    bibliografia: ["Katzung (2019) Farmacología Básica y Clínica", "Goodman & Gilman (2018) Bases Farmacológicas de la Terapéutica", "Rang (2016) Farmacología"],
    departamento: "MED-FARMA",
    descripcionDept: "Farmacología Básica",
  },
  "med-003": {
    prerrequisitos: ["MED-001 (obligatorio)"],
    objetivos: ["Entender causas y mecanismos de enfermedad", "Identificar alteraciones morfológicas", "Correlacionar patología con manifestaciones clínicas", "Clasificar neoplasias y trastornos"],
    competencias: ["Describir procesos patológicos", "Identificar alteraciones tisulares", "Diferenciar neoplasias benignas y malignas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis patológico de un caso clínico con descripción de alteraciones morfológicas y correlación clínica.",
    bibliografia: ["Robbins (2020) Patología Estructural y Funcional", "Cotran (2015) Patología Estructural y Funcional", "Kumar (2019) Robbins Basic Pathology"],
    departamento: "MED-PATOL",
    descripcionDept: "Patología General",
  },
  "med-004": {
    prerrequisitos: ["MED-001 (obligatorio)", "MED-003 (recomendado)"],
    objetivos: ["Identificar microorganismos patógenos", "Conocer el sistema inmunitario", "Describir infecciones y respuesta inmune", "Aplicar diagnóstico microbiológico"],
    competencias: ["Identificar bacterias, virus, hongos y parásitos", "Describir respuesta inmunitaria", "Aplicar técnicas de diagnóstico microbiológico"],
    duracion: "6-8 semanas",
    proyecto: "Estudio microbiológico de un patógeno con descripción de transmisión, diagnóstico y prevención.",
    bibliografia: ["Murray (2020) Microbiología Médica", "Jawetz (2019) Microbiología Médica", "Abbas (2019) Inmunología Celular y Molecular"],
    departamento: "MED-MICRO",
    descripcionDept: "Microbiología e Inmunología",
  },
  "med-005": {
    prerrequisitos: ["MED-001 (obligatorio)", "MED-004 (recomendado)"],
    objetivos: ["Realizar entrevista clínica", "Ejecutar exploración física", "Identificar signos y síntomas", "Elaborar historia clínica"],
    competencias: ["Realizar anamnesis clínica", "Ejecutar técnicas de exploración física", "Registrar hallazgos en historia clínica"],
    duracion: "6-8 semanas",
    proyecto: "Historia clínica completa con entrevista, exploración física y registro de signos y síntomas de un paciente simulado.",
    bibliografia: ["Bates (2017) Examen Físico e Historia Clínica", "Seidel (2018) Guía Clínica de Examen Físico", "Hutchison (2017) Métodos Clínicos"],
    departamento: "MED-SEMI",
    descripcionDept: "Semiología Clínica",
  },
  "med-006": {
    prerrequisitos: ["MED-001 (obligatorio)", "MED-003 (obligatorio)", "MED-005 (recomendado)"],
    objetivos: ["Entender mecanismos fisiopatológicos", "Describir alteraciones de sistemas vitales", "Correlacionar fisiopatología con manifestaciones clínicas", "Aplicar razonamiento clínico"],
    competencias: ["Describir alteraciones fisiopatológicas", "Relacionar mecanismos con síntomas", "Aplicar razonamiento clínico básico"],
    duracion: "6-8 semanas",
    proyecto: "Análisis fisiopatológico de una enfermedad con descripción de mecanismos, compensación y descompensación.",
    bibliografia: ["Hall (2020) Guyton y Hall Fisiología Médica", "McPhee (2019) Fisiopatología de Enfermedades", "Hammer (2018) Fisiopatología"],
    departamento: "MED-FISIOP",
    descripcionDept: "Fisiopatología",
  },
  "med-007": {
    prerrequisitos: ["MED-001 (obligatorio)", "MED-006 (recomendado)"],
    objetivos: ["Entender principios de salud pública", "Aplicar estrategias de prevención", "Conocer epidemiología básica", "Diseñar políticas de salud poblacional"],
    competencias: ["Describir determinantes de la salud", "Aplicar niveles de prevención", "Diseñar intervenciones de promoción de la salud"],
    duracion: "6-8 semanas",
    proyecto: "Plan de intervención en salud pública para una comunidad con estrategias de prevención y promoción.",
    bibliografia: ["Detels (2017) Oxford Textbook of Public Health", "Last (2018) Diccionario de Epidemiología", "OMS (2020) Determinantes sociales de la salud"],
    departamento: "MED-SALPUB",
    descripcionDept: "Medicina Preventiva y Salud Pública",
  },
  "med-008": {
    prerrequisitos: ["MED-001 (obligatorio)", "MED-003 (recomendado)", "MED-006 (recomendado)"],
    objetivos: ["Entender bases genéticas de enfermedades", "Identificar patrones de herencia", "Aplicar diagnóstico genético", "Realizar asesoramiento genético"],
    competencias: ["Describir herencia mendeliana y no mendeliana", "Identificar mutaciones y variación genética", "Aplicar técnicas de diagnóstico genético"],
    duracion: "6-8 semanas",
    proyecto: "Análisis genético de una enfermedad hereditaria con árbol genealógico y recomendaciones de asesoramiento.",
    bibliografia: ["Strachan (2018) Genética Humana Molecular", "Nussbaum (2016) Genética en Medicina", "Thompson (2016) Genética en Medicina"],
    departamento: "MED-GENET",
    descripcionDept: "Genética Médica",
  },
  "med-009": {
    prerrequisitos: ["MED-002 (obligatorio)", "MED-005 (obligatorio)", "MED-006 (recomendado)"],
    objetivos: ["Desarrollar caso clínico completo", "Integrar anamnesis, exploración y diagnóstico", "Elaborar plan de manejo", "Presentar caso clínico públicamente"],
    competencias: ["Integrar información clínica", "Formular diagnóstico diferencial", "Elaborar plan de tratamiento y seguimiento"],
    duracion: "8-10 semanas",
    proyecto: "Caso clínico integrador con anamnesis, exploración, diagnóstico, plan de manejo y presentación pública.",
    bibliografia: ["Tierney (2019) Guía de CURRENT de Diagnóstico y Tratamiento", "Papadakis (2020) CURRENT Medical Diagnosis", "Hutchison (2017) Métodos Clínicos"],
    departamento: "MED-PROY",
    descripcionDept: "Proyecto Clínico Integrador",
  },
  "med-010": {
    prerrequisitos: ["MED-009 (obligatorio)"],
    objetivos: ["Realizar investigación médica de nivel superior", "Producir tesis de ciencias médicas", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación médica", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de ciencias médicas con investigación, análisis, memoria y defensa pública.",
    bibliografia: ["Creswell (2014) Research Design", "Yin (2018) Case Study Research", "Porta (2014) Diccionario de Epidemiología"],
    departamento: "MED-TESIS",
    descripcionDept: "Tesis de Ciencias Médicas"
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

  const md = `# COURSE_MED-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "MED-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_MED-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de medicina, ciencias de la salud y biomedicina\n` +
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

  const fileName = `COURSE_MED-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas MED generadas`);



