// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para ELD
// Lee definicion-cursos-eld.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-eld.js");

const infoExtra = {
  "eld-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos del derecho ambiental", "Identificar principios y fuentes del derecho ambiental", "Conocer instituciones ambientales", "Entender protección jurídica del medio ambiente"],
    competencias: ["Describir marco legal ambiental", "Identificar principios del derecho ambiental", "Reconocer instituciones reguladoras ambientales"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de derecho ambiental con análisis de un caso de protección jurídica del medio ambiente.",
    bibliografia: ["Prieto (2019) Derecho Ambiental", "Orellana (2017) Derecho Internacional del Medio Ambiente", "Sands (2018) Principles of International Environmental Law"],
    departamento: "ELD-GEN",
    descripcionDept: "Fundamentos de Derecho Ambiental",
  },
  "eld-002": {
    prerrequisitos: ["ELD-001 (recomendado)"],
    objetivos: ["Dominar marco legal del cambio climático", "Conocer acuerdos internacionales sobre clima", "Aplicar políticas de mitigación y adaptación", "Entender gobernanza climática"],
    competencias: ["Describir acuerdos internacionales climáticos", "Aplicar políticas de mitigación", "Diseñar planes de adaptación"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de políticas públicas de cambio climático con propuesta de medidas de mitigación o adaptación.",
    bibliografia: ["UNFCCC (2015) Acuerdo de París", "IPCC (2021) Sexto Informe de Evaluación", "Nordhaus (2013) The Climate Casino"],
    departamento: "ELD-CLIMA",
    descripcionDept: "Cambio Climático y Políticas Públicas",
  },
  "eld-003": {
    prerrequisitos: ["ELD-001 (obligatorio)"],
    objetivos: ["Regular el uso de recursos naturales", "Proteger agua, suelos y bosques", "Conservar la biodiversidad", "Gestionar recursos de forma sostenible"],
    competencias: ["Regular uso del agua y suelos", "Proteger bosques y biodiversidad", "Gestionar recursos naturales renovables"],
    duracion: "6-8 semanas",
    proyecto: "Marco regulatorio para la gestión de un recurso natural con análisis de uso sostenible y conservación.",
    bibliografia: ["Salazar (2018) Derecho de los Recursos Naturales", "FAO (2019) Marco Legal para el Agua", "Bosso (2015) Derecho Ambiental y Recursos Naturales"],
    departamento: "ELD-RECNA",
    descripcionDept: "Derecho de los Recursos Naturales",
  },
  "eld-004": {
    prerrequisitos: ["ELD-001 (obligatorio)", "ELD-003 (recomendado)"],
    objetivos: ["Regular la gestión de residuos sólidos", "Aplicar principios de economía circular", "Entender responsabilidad extendida del productor", "Analizar ciclo de vida de productos"],
    competencias: ["Regular gestión de residuos", "Aplicar economía circular", "Diseñar responsabilidades del productor"],
    duracion: "6-8 semanas",
    proyecto: "Plan de gestión de residuos con principios de economía circular y responsabilidad extendida del productor.",
    bibliografia: ["Ellen MacArthur Foundation (2019) Economía Circular", "Directive 2008/98/CE (2008) Residuos", "Geissdoerfer (2017) Circular Economy"],
    departamento: "ELD-RESID",
    descripcionDept: "Regulación de Residuos y Economía Circular",
  },
  "eld-005": {
    prerrequisitos: ["ELD-001 (obligatorio)", "ELD-003 (recomendado)"],
    objetivos: ["Aplicar procedimientos de evaluación de impacto ambiental", "Elaborar estudios ambientales", "Gestionar participación ciudadana", "Obtener autorizaciones ambientales"],
    competencias: ["Aplicar procedimientos de EIA", "Elaborar estudios ambientales", "Gestionar autorizaciones ambientales"],
    duracion: "6-8 semanas",
    proyecto: "Estudio de impacto ambiental de un proyecto con línea base, identificación de impactos y medidas de mitigación.",
    bibliografía: ["Canter (2018) Environmental Impact Assessment", "Wood (2015) Environmental Impact Assessment", "Glasson (2019) Introducción a la Evaluación de Impacto Ambiental"],
    departamento: "ELD-EIA",
    descripcionDept: "Evaluación de Impacto Ambiental",
  },
  "eld-006": {
    prerrequisitos: ["ELD-001 (obligatorio)", "ELD-004 (recomendado)"],
    objetivos: ["Regular energías renovables", "Aplicar eficiencia energética", "Entender transición energética", "Garantizar acceso a la energía"],
    competencias: ["Regular energías renovables", "Aplicar eficiencia energética", "Diseñar políticas de transición energética"],
    duracion: "6-8 semanas",
    proyecto: "Marco regulatorio para energías renovables con incentivos, subsidios y plan de transición energética.",
    bibliografia: ["International Energy Agency (2020) World Energy Outlook", "REN21 (2021) Renewables Global Status Report", "Sovacool (2014) Energy and Society"],
    departamento: "ELD-ENERG",
    descripcionDept: "Derecho de la Energía Sostenible",
  },
  "eld-007": {
    prerrequisitos: ["ELD-001 (obligatorio)", "ELD-003 (obligatorio)"],
    objetivos: ["Proteger la biodiversidad jurídicamente", "Gestionar áreas protegidas", "Regular acceso a recursos genéticos", "Aplicar reparto de beneficios"],
    competencias: ["Proteger especies amenazadas", "Gestionar áreas protegidas", "Regular acceso a recursos genéticos"],
    duracion: "6-8 semanas",
    proyecto: "Plan de protección de biodiversidad con áreas protegidas, especies amenazadas y acceso a recursos genéticos.",
    bibliografía: ["Schei (2018) Biodiversity and International Law", "CBD (1992) Convenio sobre la Diversidad Biológica", "Twarog (2015) Acceso a Recursos Genéticos"],
    departamento: "ELD-BIOD",
    descripcionDept: "Derecho de la Biodiversidad",
  },
  "eld-008": {
    prerrequisitos: ["ELD-001 (obligatorio)", "ELD-005 (recomendado)"],
    objetivos: ["Aplicar responsabilidad civil ambiental", "Entender responsabilidad penal y administrativa", "Aplicar justicia ambiental", "Diseñar planes de reparación y remediación"],
    competencias: ["Aplicar responsabilidad civil ambiental", "Entender delitos ambientales", "Aplicar justicia ambiental"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de responsabilidad ambiental con delitos, sanciones y plan de remediación de daño ambiental.",
    bibliografía: ["Lavelle (2018) Environmental Law and Policy", "Baker (2012) Environmental Law and Policy", "De Mendonça (2019) Responsabilidad Ambiental"],
    departamento: "ELD-RESP",
    descripcionDept: "Responsabilidad Ambiental y Sanciones",
  },
  "eld-009": {
    prerrequisitos: ["ELD-002 (obligatorio)", "ELD-004 (recomendado)", "ELD-007 (recomendado)"],
    objetivos: ["Desarrollar proyecto de derecho ambiental", "Integrar análisis de caso y propuesta normativa", "Elaborar documentación jurídica", "Presentar proyecto públicamente"],
    competencias: ["Desarrollar proyectos de derecho ambiental", "Elaborar propuestas normativas", "Presentar y defender proyectos jurídicos"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto de derecho ambiental integrador con análisis de caso, propuesta normativa y defensa pública.",
    bibliografía: ["Sands (2018) Principles of International Environmental Law", "Prieto (2019) Derecho Ambiental", "Dörnyei (2007) Research Methods"],
    departamento: "ELD-PROY",
    descripcionDept: "Proyecto de Derecho Ambiental Integrador",
  },
  "eld-010": {
    prerrequisitos: ["ELD-009 (obligatorio)"],
    objetivos: ["Realizar investigación jurídica de nivel superior", "Producir tesis de derecho ambiental", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación jurídica", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de derecho ambiental con investigación, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014) Research Design", "Yin (2018) Case Study Research", "Prieto (2019) Derecho Ambiental"],
    departamento: "ELD-TESIS",
    descripcionDept: "Tesis de Derecho Ambiental"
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

  const md = `# COURSE_ELD-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "ELD-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/derecho-ambiental-y-sostenibilidad/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_ELD-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de derecho, ciencias ambientales y políticas públicas\n` +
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

  const fileName = `COURSE_ELD-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas ELD generadas`);



