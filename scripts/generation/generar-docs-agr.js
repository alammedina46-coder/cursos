// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para AGR
// Lee definicion-cursos-agr.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-agr.js");

const infoExtra = {
  "agr-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender conceptos fundamentales de agricultura y ciencias alimentarias", "Identificar componentes del suelo y agua", "Conocer producción de cultivos y seguridad alimentaria", "Entender sistemas agroalimentarios sostenibles"],
    competencias: ["Analizar sistemas agrícolas", "Identificar prácticas de producción sostenible", "Describir componentes de seguridad alimentaria"],
    duracion: "4-6 semanas",
    proyecto: "Memoria introductoria de agricultura con análisis de un sistema productivo y propuesta de mejoras.",
    bibliografia: ["FAO (2021) La situación de la agricultura y la alimentación en el mundo", "Altieri (2018) Agroecología: la ciencia de la agricultura sostenible", "Gliessman (2014) Agroecología: bases ecológicas para sistemas alimentarios sostenibles"],
    departamento: "AGR-GEN",
    descripcionDept: "Agricultura y Ciencias Alimentarias",
  },
  "agr-002": {
    prerrequisitos: ["AGR-001 (recomendado)"],
    objetivos: ["Dominar técnicas de producción de cultivos", "Aplicar fertilización y riego adecuados", "Controlar plagas y enfermedades", "Realizar cosecha y postcosecha"],
    competencias: ["Establecer cultivos agrícolas", "Aplicar programas de fertilización y riego", "Manejar cosecha y postcosecha"],
    duracion: "6-8 semanas",
    proyecto: "Plan de producción de un cultivo agrícola con calendario, fertilización, riego y cosecha.",
    bibliografia: ["FAO (2020) Producción de cultivos", "López (2015) Producción de cultivos agrícolas", "Huxley (2016) Crop Production"],
    departamento: "AGR-CULT",
    descripcionDept: "Producción de Cultivos",
  },
  "agr-003": {
    prerrequisitos: ["AGR-001 (obligatorio)"],
    objetivos: ["Entender formación y propiedades del suelo", "Clasificar suelos agrícolas", "Evaluar fertilidad del suelo", "Aplicar conservación del suelo"],
    competencias: ["Analizar propiedades del suelo", "Clasificar suelos", "Diseñar planes de conservación del suelo"],
    duracion: "6-8 semanas",
    proyecto: "Estudio de suelos de un área agrícola con análisis de laboratorio y plan de conservación.",
    bibliografia: ["Brady (2017) The Nature and Properties of Soils", "Díaz (2014) Ciencia del Suelo", "FAO (2015) Estado de los recursos del suelo en el mundo"],
    departamento: "AGR-SUELO",
    descripcionDept: "Ciencia del Suelo",
  },
  "agr-004": {
    prerrequisitos: ["AGR-001 (obligatorio)", "AGR-003 (recomendado)"],
    objetivos: ["Entender nutrición y reproducción animal", "Manejar producción pecuaria", "Aplicar sanidad y bienestar animal", "Producir carne, leche y huevos"],
    competencias: ["Formular raciones alimenticias", "Manejar reproducción animal", "Aplicar medidas sanitarias"],
    duracion: "6-8 semanas",
    proyecto: "Plan de producción pecuaria para una especie con nutrición, reproducción y sanidad.",
    bibliografia: ["NRC (2007) Nutrient Requirements of Animals", "FAO (2018) Producción animal sostenible", "Church (2001) Livestock Feeds and Feeding"],
    departamento: "AGR-PEC",
    descripcionDept: "Producción Animal",
  },
  "agr-005": {
    prerrequisitos: ["AGR-001 (obligatorio)", "AGR-003 (recomendado)"],
    objetivos: ["Identificar enfermedades de plantas", "Diagnosticar patógenos", "Aplicar control integrado de plagas", "Manejar sanidad vegetal"],
    competencias: ["Diagnosticar enfermedades vegetales", "Identificar patógenos", "Diseñar planes de manejo integrado"],
    duracion: "6-8 semanas",
    proyecto: "Diagnóstico fitosanitario de un cultivo con plan de manejo integrado de plagas y enfermedades.",
    bibliografia: ["Agrios (2005) Plant Pathology", "FAO (2019) Manejo integrado de plagas", "Strange (2003) Plant Diseases"],
    departamento: "AGR-FITO",
    descripcionDept: "Fitopatología",
  },
  "agr-006": {
    prerrequisitos: ["AGR-001 (obligatorio)", "AGR-002 (recomendado)"],
    objetivos: ["Identificar peligros alimentarios", "Aplicar buenas prácticas de manufactura", "Implantar sistema HACCP", "Garantizar trazabilidad de alimentos"],
    competencias: ["Evaluar peligros alimentarios", "Aplicar BPM y HACCP", "Garantizar inocuidad alimentaria"],
    duracion: "6-8 semanas",
    proyecto: "Plan HACCP para un producto o proceso alimentario con análisis de peligros y puntos críticos.",
    bibliografia: ["Codex Alimentarius (2020) Principios del HACCP", "FDA (2020) Food Safety Modernization Act", "Mortimore (2013) HACCP: A Practical Approach"],
    departamento: "AGR-INNOC",
    descripcionDept: "Seguridad e Inocuidad Alimentaria",
  },
  "agr-007": {
    prerrequisitos: ["AGR-001 (obligatorio)", "AGR-002 (recomendado)", "AGR-003 (recomendado)"],
    objetivos: ["Entender principios de agroecología", "Aplicar agricultura sostenible", "Producir orgánicamente", "Diseñar sistemas resilientes"],
    competencias: ["Diseñar sistemas agroecológicos", "Aplicar producción orgánica", "Promover biodiversidad agrícola"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un sistema agroecológico o granja sostenible con componentes integrados.",
    bibliografia: ["Altieri (2018) Agroecología", "Gliessman (2014) Agroecology", "FAO (2018) Agricultura sostenible"],
    departamento: "AGR-SOST",
    descripcionDept: "Agricultura Sostenible y Agroecología",
  },
  "agr-008": {
    prerrequisitos: ["AGR-001 (obligatorio)", "AGR-006 (recomendado)"],
    objetivos: ["Entender procesamiento de alimentos", "Aplicar métodos de conservación", "Desarrollar productos alimenticios", "Controlar calidad y vida útil"],
    competencias: ["Procesar alimentos", "Controlar calidad alimentaria", "Desarrollar productos alimenticios"],
    duracion: "6-8 semanas",
    proyecto: "Desarrollo de un producto alimenticio con procesamiento, envasado y evaluación sensorial.",
    bibliografia: ["Fellows (2016) Food Processing Technology", "Potter (2012) Food Science", "IFT (2020) Food Technology"],
    departamento: "AGR-ALIM",
    descripcionDept: "Tecnología de Alimentos",
  },
  "agr-009": {
    prerrequisitos: ["AGR-002 (obligatorio)", "AGR-006 (recomendado)", "AGR-007 (recomendado)"],
    objetivos: ["Desarrollar proyecto agroalimentario integral", "Integrar investigación, diseño y documentación", "Elaborar memoria técnica y de financiamiento", "Presentar proyecto públicamente"],
    competencias: ["Desarrollar proyectos agroalimentarios", "Elaborar documentación técnica", "Presentar y defender proyectos"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto agroalimentario integrador con memoria, documentación y defensa pública.",
    bibliografia: ["FAO (2020) Desarrollo de proyectos agroalimentarios", "Spector (2006) Architectural Research Methods", "Dörnyei (2007) Research Methods"],
    departamento: "AGR-PROY",
    descripcionDept: "Proyecto Agroalimentario Integrador",
  },
  "agr-010": {
    prerrequisitos: ["AGR-009 (obligatorio)"],
    objetivos: ["Realizar investigación agrícola de nivel superior", "Producir tesis de ciencias agrícolas", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación agrícola", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de ciencias agrícolas con investigación, análisis, memoria y defensa pública.",
    bibliografia: ["Creswell (2014) Research Design", "Yin (2018) Case Study Research", "FAO (2019) Investigación agrícola"],
    departamento: "AGR-TESIS",
    descripcionDept: "Tesis de Ciencias Agrícolas"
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

  const md = `# COURSE_AGR-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "AGR-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/agricultura-y-ciencias-alimentarias/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_AGR-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de agricultura, agronomía, ciencias alimentarias y agroindustria\n` +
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

  const fileName = `COURSE_AGR-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas AGR generadas`);




