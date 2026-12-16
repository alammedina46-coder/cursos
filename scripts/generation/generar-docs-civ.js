// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para CIV
// Lee definicion-cursos-civ.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-civ.js");

const infoExtra = {
  "civ-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de la ingeniería civil", "Identificar materiales de construcción", "Conocer topografía y dibujo técnico", "Gestionar proyectos civiles básicos"],
    competencias: ["Describir áreas de la ingeniería civil", "Identificar materiales de construcción", "Realizar dibujo técnico y planos básicos"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de ingeniería civil con análisis de materiales y diseño básico de un elemento constructivo.",
    bibliografía: ["Ching (2014) Building Construction Illustrated", "MacDonald (2014) Civil Engineering Materials", "Hibbeler (2016) Estática y Resistencia de Materiales"],
    departamento: "CIV-GEN",
    descripcionDept: "Introducción a la Ingeniería Civil",
  },
  "civ-002": {
    prerrequisitos: ["CIV-001 (recomendado)"],
    objetivos: ["Dominar esfuerzos y deformaciones", "Analizar estructuras simples", "Aplicar torsión y flexión", "Combinar cargas estructurales"],
    competencias: ["Calcular esfuerzos y deformaciones", "Analizar vigas y columnas", "Diseñar elementos estructurales simples"],
    duracion: "6-8 semanas",
    proyecto: "Análisis estructural de una viga o columna con cálculos de esfuerzos, deformaciones y diagramas.",
    bibliografía: ["Hibbeler (2016) Mechanics of Materials", "Beer (2017) Mechanics of Materials", "Gere (2017) Mechanics of Materials"],
    departamento: "CIV-MECMAT",
    descripcionDept: "Mecánica de Materiales",
  },
  "civ-003": {
    prerrequisitos: ["CIV-001 (obligatorio)", "CIV-002 (recomendado)"],
    objetivos: ["Diseñar estructuras de hormigón armado", "Diseñar vigas, losas y columnas", "Diseñar cimentaciones", "Aplicar código de diseño estructural"],
    competencias: ["Diseñar vigas y losas de hormigón", "Diseñar columnas y cimentaciones", "Aplicar normas de diseño estructural"],
    duracion: "6-8 semanas",
    proyecto: "Diseño estructural completo de una edificación de hormigón armado con memoria y planos.",
    bibliografía: ["Nilson (2018) Design of Concrete Structures", "Wight (2016) Reinforced Concrete", "ACI 318 (2019) Building Code Requirements"],
    departamento: "CIV-HORM",
    descripcionDept: "Estructuras de Hormigón",
  },
  "civ-004": {
    prerrequisitos: ["CIV-001 (obligatorio)", "CIV-002 (obligatorio)", "CIV-003 (recomendado)"],
    objetivos: ["Diseñar estructuras de acero", "Diseñar vigas y columnas metálicas", "Diseñar cerchas y conexiones", "Aplicar códigos de diseño de acero"],
    competencias: ["Diseñar estructuras de acero", "Diseñar conexiones soldadas y atornilladas", "Aplicar normas de diseño de acero"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de estructura metálica completa con vigas, columnas, cerchas y conexiones.",
    bibliografía: ["Segui (2017) Steel Design", "AISC (2016) Specification for Structural Steel Buildings", "McCormac (2016) Structural Steel Design"],
    departamento: "CIV-ACERO",
    descripcionDept: "Estructuras de Acero",
  },
  "civ-005": {
    prerrequisitos: ["CIV-001 (obligatorio)", "CIV-002 (obligatorio)", "CIV-003 (recomendado)"],
    objetivos: ["Entender propiedades de suelos", "Calcular capacidad portante y asentamientos", "Realizar investigación de suelos", "Diseñar cimentaciones geotécnicas"],
    competencias: ["Clasificar suelos y determinar propiedades", "Calcular capacidad portante del suelo", "Elaborar informes geotécnicos"],
    duracion: "6-8 semanas",
    proyecto: "Estudio geotécnico de un sitio con ensayos, análisis de capacidad portante y diseño de cimentación.",
    bibliografía: ["Das (2018) Principles of Geotechnical Engineering", "Coduto (2015) Foundation Design", "Craig (2012) Soil Mechanics"],
    departamento: "CIV-GEOT",
    descripcionDept: "Geotecnia y Mecánica de Suelos",
  },
  "civ-006": {
    prerrequisitos: ["CIV-001 (obligatorio)", "CIV-005 (recomendado)"],
    objetivos: ["Aplicar hidráulica de tuberías", "Entender hidrología de cuencas", "Diseñar obras hidráulicas", "Gestionar sistemas de agua"],
    competencias: ["Analizar flujo en tuberías y canales", "Diseñar sistemas de drenaje pluvial", "Diseñar obras hidráulicas básicas"],
    duracion: "6-8 semanas",
    proyecto: "Sistema hidráulico básico con tuberías, drenaje y obras de control de agua.",
    bibliografía: ["Mays (2019) Water Resources Engineering", "Chaudhry (2018) Open-Channel Flow", "Chanson (2017) Hydraulics of Open Channel Flow"],
    departamento: "CIV-HIDR",
    descripcionDept: "Hidráulica e Hidrología",
  },
  "civ-007": {
    prerrequisitos: ["CIV-001 (obligatorio)", "CIV-006 (recomendado)"],
    objetivos: ["Trazar carreteras y vías", "Diseñar pavimentos", "Diseñar drenaje y señalización vial", "Gestionar mantenimiento vial"],
    competencias: ["Diseñar trazado de carreteras", "Diseñar capas de pavimento", "Diseñar drenaje y señalización vial"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de tramo carretero con trazado, pavimentación, drenaje y señalización.",
    bibliografía: ["AASHTO (2018) Guide for Design of Pavement Structures", "Wright (2017) Highway Engineering", "Khanna (2016) Highway Engineering"],
    departamento: "CIV-CAMIN",
    descripcionDept: "Ingeniería de Caminos",
  },
  "civ-008": {
    prerrequisitos: ["CIV-001 (obligatorio)", "CIV-003 (recomendado)", "CIV-007 (recomendado)"],
    objetivos: ["Planear proyectos de construcción", "Programar y controlar costos", "Gestionar compras y contratación", "Garantizar seguridad y calidad en obra"],
    competencias: ["Planear proyectos de construcción", "Programar con diagramas de Gantt y CPM", "Gestionar contratos y proveedores de construcción"],
    duracion: "6-8 semanas",
    proyecto: "Plan de gestión de proyecto de construcción con programación, presupuesto y cronograma.",
    bibliografía: ["PMI (2017) PMBOK Guide", "Harris (2015) Construction Management", "Kerzner (2017) Project Management"],
    departamento: "CIV-GEST",
    descripcionDept: "Gestión de Proyectos de Construcción",
  },
  "civ-009": {
    prerrequisitos: ["CIV-003 (obligatorio)", "CIV-004 (recomendado)", "CIV-005 (recomendado)"],
    objetivos: ["Desarrollar proyecto estructural completo", "Integrar cimentación, estructura y losas", "Elaborar memoria y planos de ejecución", "Presentar proyecto estructural"],
    competencias: ["Desarrollar proyectos estructurales completos", "Elaborar memorias de cálculo estructural", "Producir planos de ejecución estructural"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto estructural integrador de una edificación con cimentación, estructura, losas y planos de ejecución.",
    bibliografía: ["Nilson (2018) Design of Concrete Structures", "Segui (2017) Steel Design", "Ching (2014) Building Construction Illustrated"],
    departamento: "CIV-PROY",
    descripcionDept: "Proyecto Estructural Integrador",
  },
  "civ-010": {
    prerrequisitos: ["CIV-009 (obligatorio)"],
    objetivos: ["Realizar investigación en ingeniería civil de nivel superior", "Producir tesis de ingeniería civil", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación en ingeniería civil", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de ingeniería civil con investigación, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014) Research Design", "Yin (2018) Case Study Research", "Harris (2015) Construction Management"],
    departamento: "CIV-TESIS",
    descripcionDept: "Tesis de Ingeniería Civil"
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

  const md = `# COURSE_CIV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "CIV-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_CIV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de ingeniería civil, construcción e infraestructura\n` +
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

  const fileName = `COURSE_CIV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas CIV generadas`);



