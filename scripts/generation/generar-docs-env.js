// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para ENV
// Lee definicion-cursos-env.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-env.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md / propuestas nuevas
const infoExtra = {
  "env-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los conceptos fundamentales de ecología y medio ambiente", "Identificar los componentes del medio ambiente y sus interacciones", "Conocer los recursos naturales y su gestión", "Entender los fundamentos del desarrollo sostenible"],
    competencias: ["Analizar problemas ambientales básicos", "Diferenciar recursos renovables y no renovables", "Aplicar conceptos de sostenibilidad en el día a día"],
    duracion: "4-6 semanas",
    proyecto: "Memoria ambiental introductoria — diagnóstico ambiental de la comunidad con identificación de problemas y oportunidades.",
    bibliografia: ["Cunningham (2020) Ciencias Ambientales", "Miller (2018) Ciencia Ambiental", "Odum (2007) Ecología"],
    departamento: "ENV-GEN",
    descripcionDept: "Ciencias Ambientales",
  },
  "env-002": {
    prerrequisitos: ["ENV-001 (recomendado)"],
    objetivos: ["Entender los principios de la ecología", "Conocer los ciclos biogeoquímicos", "Identificar interacciones ecológicas", "Comprender biodiversidad y conservación"],
    competencias: ["Analizar ecosistemas", "Identificar interacciones entre especies", "Proponer medidas de conservación de hábitats"],
    duracion: "6-8 semanas",
    proyecto: "Plan de conservación de un ecosistema local — inventario de biodiversidad y propuestas de protección.",
    bibliografia: ["Primack (2014) Biología de la Conservación", "Begon (2006) Ecología", "Wilson (1992) La Diversidad de la Vida"],
    departamento: "ENV-ECO",
    descripcionDept: "Ecología y Ecosistemas",
  },
  "env-003": {
    prerrequisitos: ["ENV-001 (obligatorio)", "ENV-002 (recomendado)"],
    objetivos: ["Entender las causas del cambio climático", "Conocer los impactos en ecosistemas y sociedad", "Entender estrategias de mitigación y adaptación", "Conocer políticas climáticas internacionales"],
    competencias: ["Calcular huella de carbono", "Analizar escenarios climáticos", "Proponer medidas de mitigación y adaptación"],
    duracion: "6-8 semanas",
    proyecto: "Plan de acción climática local — diagnóstico de emisiones y estrategia de reducción para una comunidad.",
    bibliografia: ["IPCC (2021) Sexto Informe de Evaluación", "Flannery (2005) The Weather Makers", "Hansen (2009) Tormentas de Mis Nietos"],
    departamento: "ENV-CLIMA",
    descripcionDept: "Cambio Climático",
  },
  "env-004": {
    prerrequisitos: ["ENV-001 (obligatorio)"],
    objetivos: ["Conocer los tipos de energías renovables", "Entender tecnologías solares, eólicas e hidroeléctricas", "Entender almacenamiento e integración de energía", "Conocer la economía de la energía limpia"],
    competencias: ["Diseñar sistemas de energía renovable", "Realizar auditorías energéticas", "Comparar tecnologías renovables"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de energía renovable para una comunidad — diseño y dimensionamiento de una instalación solar o eólica.",
    bibliografia: ["Twidell (2006) Renewable Energy Resources", "Davis (2012) Solar Energy Engineering", "Guezou (2019) Energías Renovables"],
    departamento: "ENV-ENERGIA",
    descripcionDept: "Energías Renovables",
  },
  "env-005": {
    prerrequisitos: ["ENV-001 (obligatorio)"],
    objetivos: ["Clasificar los tipos de residuos", "Entender la jerarquía de los 3R", "Conocer procesos de reciclaje y compostaje", "Entender los principios de economía circular"],
    competencias: ["Gestionar residuos sólidos", "Diseñar planes de reciclaje", "Proponer estrategias de economía circular"],
    duracion: "6-8 semanas",
    proyecto: "Estrategia de economía circular local — plan de gestión integral de residuos para una comunidad o institución.",
    bibliografia: ["Geissdoerfer (2017) Economía Circular", "Murray (2017) The Circular Economy", "Kirchherr (2017) Conceptualizing the Circular Economy"],
    departamento: "ENV-RESIDUOS",
    descripcionDept: "Gestión de Residuos",
  },
  "env-006": {
    prerrequisitos: ["ENV-001 (recomendado)"],
    objetivos: ["Entender el ciclo hidrológico", "Conocer el tratamiento de agua potable", "Entender el tratamiento de aguas residuales", "Comprender el saneamiento básico"],
    competencias: ["Evaluar la calidad del agua", "Diseñar sistemas de saneamiento básico", "Proponer planes de conservación hídrica"],
    duracion: "6-8 semanas",
    proyecto: "Plan de conservación hídrica — diagnóstico de consumo y estrategias de ahorro y reutilización del agua.",
    bibliografia: ["Tchobanoglous (2014) Tratamiento de Aguas Residuales", "Crites (2000) Small and Decentralized Wastewater Systems", "WHO (2017) Guidelines for Drinking-water Quality"],
    departamento: "ENV-AGUA",
    descripcionDept: "Agua y Saneamiento",
  },
  "env-007": {
    prerrequisitos: ["ENV-002 (obligatorio)", "ENV-001 (obligatorio)"],
    objetivos: ["Entender los conceptos de biodiversidad", "Conocer amenazas a la biodiversidad", "Entender especies en peligro y listas rojas", "Conocer áreas protegidas y restauración ecológica"],
    competencias: ["Evaluar el estado de la biodiversidad", "Identificar especies amenazadas", "Diseñar planes de conservación de especies"],
    duracion: "6-8 semanas",
    proyecto: "Plan de conservación de una especie — análisis de amenazas y estrategias de protección y recuperación.",
    bibliografia: ["Primack (2014) Biología de la Conservación", "Soulé (1986) Conservation Biology", "IUCN (2020) Red List Categories"],
    departamento: "ENV-BIODIV",
    descripcionDept: "Biodiversidad y Conservación",
  },
  "env-008": {
    prerrequisitos: ["ENV-001 (obligatorio)", "ENV-005 (recomendado)"],
    objetivos: ["Entender los principios de agricultura sostenible", "Conocer la agroecología y cultivos orgánicos", "Entender el manejo integrado de plagas", "Conocer la conservación de suelos y sistemas alimentarios"],
    competencias: ["Diseñar sistemas agroecológicos", "Manejar plagas de forma sostenible", "Conservar y mejorar suelos agrícolas"],
    duracion: "6-8 semanas",
    proyecto: "Sistema agroecológico familiar — diseño de un huerto sostenible con cultivos orgánicos y manejo integrado de plagas.",
    bibliografia: ["Altieri (2018) Agroecología", "Gliessman (2015) Agroecología", "FAO (2019) Agricultura Sostenible"],
    departamento: "ENV-AGRO",
    descripcionDept: "Agricultura Sostenible",
  },
  "env-009": {
    prerrequisitos: ["ENV-001 (obligatorio)", "ENV-003 (recomendado)", "ENV-006 (recomendado)"],
    objetivos: ["Dominar la metodología de Evaluación de Impacto Ambiental", "Identificar y evaluar impactos ambientales", "Entender medidas preventivas y correctivas", "Conocer participación ciudadana y licencias ambientales"],
    competencias: ["Realizar una Evaluación de Impacto Ambiental", "Elaborar planes de manejo ambiental", "Redactar informes de impacto ambiental"],
    duracion: "8-10 semanas",
    proyecto: "Informe de impacto ambiental simplificado — estudio de caso con identificación de impactos y plan de manejo.",
    bibliografía: ["Canter (2018) Environmental Impact Assessment", "Glasson (2019) Introduction to Environmental Impact Assessment", "World Bank (2017) Environmental Assessment Sourcebook"],
    departamento: "ENV-EIA",
    descripcionDept: "Evaluación de Impacto Ambiental",
  },
  "env-010": {
    prerrequisitos: ["ENV-001 (obligatorio)", "ENV-003 (recomendado)", "ENV-004 (recomendado)"],
    objetivos: ["Conocer los Objetivos de Desarrollo Sostenible", "Entender huella ecológica y de carbono", "Conocer ciudades sostenibles y consumo responsable", "Entender reporte de sostenibilidad y gobernanza"],
    competencias: ["Calcular huella ecológica y de carbono", "Elaborar reportes de sostenibilidad", "Diseñar estrategias de sostenibilidad institucional"],
    duracion: "6-8 semanas",
    proyecto: "Estrategia de sostenibilidad institucional — plan de acción alineado con los ODS para una organización.",
    bibliografia: ["UN (2015) Transforming Our World: The 2030 Agenda", "GRI (2021) Sustainability Reporting Standards", "WCED (1987) Our Common Future"],
    departamento: "ENV-SOST",
    descripcionDept: "Sostenibilidad y ODS"
  }
};

const DEST_DIR = path.join(__dirname, "docs");
ensureDir(DEST_DIR);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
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

  const md = `# COURSE_ENV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "ENV-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/ciencias-ambientales-y-sostenibilidad/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_ENV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de ciencias ambientales, ecología y sostenibilidad\n` +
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

  const fileName = `COURSE_ENV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas ENV generadas`);



