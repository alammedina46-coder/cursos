// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para MSC
// Lee definicion-cursos-msc.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-msc.js");

const infoExtra = {
  "msc-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de la ciencia de materiales", "Identificar estructura atómica y cristalina", "Conocer propiedades de los materiales", "Aplicar relación estructura-propiedad-procesamiento"],
    competencias: ["Clasificar materiales", "Describir estructura cristalina", "Identificar propiedades mecánicas, térmicas y eléctricas"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de ciencia de materiales con análisis de un material y su relación estructura-propiedad.",
    bibliografía: ["Callister (2018) Ciencia e Ingeniería de los Materiales", "Askeland (2019) Ciencia e Ingeniería de los Materiales", "Ashby (2018) Materials Selection in Mechanical Design"],
    departamento: "MSC-GEN",
    descripcionDept: "Introducción a la Ciencia de Materiales",
  },
  "msc-002": {
    prerrequisitos: ["MSC-001 (recomendado)"],
    objetivos: ["Dominar estructura de metales", "Aplicar diagramas de fase y tratamientos térmicos", "Conocer aleaciones y corrosión", "Diseñar proyectos con metales"],
    competencias: ["Analizar estructura cristalina de metales", "Aplicar tratamientos térmicos", "Seleccionar aleaciones para aplicaciones"],
    duracion: "6-8 semanas",
    proyecto: "Componente metálico diseñado con selección de aleación, tratamiento térmico y análisis de propiedades.",
    bibliografía: ["Askeland (2019) The Science and Engineering of Materials", "Askeland (2017] Materials Science and Engineering", "Porter (2017] Phase Transformations in Metals"],
    departamento: "MSC-METALES",
    descripcionDept: "Metales y Aleaciones",
  },
  "msc-003": {
    prerrequisitos: ["MSC-001 (obligatorio)", "MSC-002 (recomendado)"],
    objetivos: ["Entender estructura de cerámicas", "Aplicar procesamiento de cerámicas", "Conocer propiedades y aplicaciones", "Diseñar proyectos cerámicos"],
    competencias: ["Describir estructura de cerámicas", "Aplicar sinterización y procesamiento", "Seleccionar cerámicas para aplicaciones específicas"],
    duracion: "6-8 semanas",
    proyecto: "Pieza cerámica funcional con procesamiento, sinterización y análisis de propiedades.",
    bibliografía: ["Richerson (2017] Modern Ceramic Engineering", "Kingery (2015] Introduction to Ceramics", "Barsoum (2019] Fundamentals of Ceramics"],
    departamento: "MSC-CERAM",
    descripcionDept: "Cerámicas y Vidrios",
  },
  "msc-004": {
    prerrequisitos: ["MSC-001 (obligatorio)", "MSC-002 (recomendado)", "MSC-003 (recomendado)"],
    objetivos: ["Entender estructura de polímeros", "Identificar tipos de polímeros", "Diseñar materiales compuestos", "Producir proyectos poliméricos"],
    competencias: ["Describir estructura de polímeros", "Clasificar polímeros y compuestos", "Seleccionar materiales poliméricos para aplicaciones"],
    duracion: "6-8 semanas",
    proyecto: "Pieza de polímero o compuesto con selección de material, procesamiento y análisis de propiedades.",
    bibliografía: ["Callister (2018] Materials Science and Engineering", "Fried (2014] Polymer Science and Technology", "Strong (2015] Fundamentals of Polymer Engineering"],
    departamento: "MSC-POLI",
    descripcionDept: "Polímeros y Compuestos",
  },
  "msc-005": {
    prerrequisitos: ["MSC-001 (obligatorio)", "MSC-002 (recomendado)", "MSC-004 (recomendado)"],
    objetivos: ["Entender fundamentos de nanotecnología", "Identificar nanomateriales", "Aplicar técnicas de caracterización nano", "Diseñar aplicaciones nanotecnológicas"],
    competencias: ["Describir propiedades emergentes a escala nano", "Identificar nanopartículas y nanomateriales", "Aplicar técnicas de caracterización nano"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación de nanomateriales con diseño, síntesis y caracterización básica.",
    bibliografía: ["Ratner (2017] Nanotechnology", "Hahn (2018] Nanotechnology", "Schmid (2014] Nanotechnology"],
    departamento: "MSC-NANO",
    descripcionDept: "Introducción a la Nanotecnología",
  },
  "msc-006": {
    prerrequisitos: ["MSC-002 (obligatorio)", "MSC-004 (obligatorio)", "MSC-005 (recomendado)"],
    objetivos: ["Entender materiales para almacenamiento de energía", "Diseñar materiales para conversión de energía", "Diseñar materiales para generación y transporte", "Producir proyecto energético"],
    competencias: ["Seleccionar materiales para baterías y almacenamiento", "Diseñar materiales fotovoltaicos y termoeléctricos", "Aplicar materiales para energía renovable"],
    duracion: "6-8 semanas",
    proyecto: "Prototipo de dispositivo de almacenamiento o conversión de energía con selección y análisis de materiales.",
    bibliografía: ["Goodenough (2017] Lithium Batteries", "Narasimhan (2017] Energy Materials", "Bruce (2019] Materials for Energy"],
    departamento: "MSC-ENERG",
    descripcionDept: "Materiales para Energía",
  },
  "msc-007": {
    prerrequisitos: ["MSC-001 (obligatorio)", "MSC-004 (obligatorio)", "MSC-005 (recomendado)"],
    objetivos: ["Entender fundamentos de biomateriales", "Diseñar implantes y prótesis", "Aplicar ingeniería de tejidos y liberación de fármacos", "Producir proyecto biomédico"],
    competencias: ["Evaluar biocompatibilidad de materiales", "Diseñar implantes biomédicos", "Aplicar sistemas de liberación controlada de fármacos"],
    duracion: "6-8 semanas",
    proyecto: "Dispositivo biomédico con selección de biomaterial, análisis de biocompatibilidad y aplicación médica.",
    bibliografía: ["Buddy (2019] Biomaterials", "Ratner (2016] Biomaterials Science", "Park (2015] Biomaterials Science and Engineering"],
    departamento: "MSC-BIO",
    descripcionDept: "Biomateriales",
  },
  "msc-008": {
    prerrequisitos: ["MSC-002 (obligatorio)", "MSC-003 (obligatorio)", "MSC-005 (obligatorio)"],
    objetivos: ["Aplicar caracterización estructural", "Aplicar caracterización química y morfológica", "Ejecutar ensayos mecánicos y térmicos", "Producir proyecto de caracterización"],
    competencias: ["Aplicar técnicas de microscopía y difracción", "Ejecutar ensayos mecánicos y térmicos", "Elaborar informes de caracterización de materiales"],
    duracion: "6-8 semanas",
    proyecto: "Informe completo de caracterización de un material con técnicas estructurales, químicas y mecánicas.",
    bibliografía: ["Cullity (2018] Elements of X-ray Diffraction", "Williams (2019] Transmission Electron Microscopy", "ASM Handbook (2019] Materials Characterization"],
    departamento: "MSC-CARAC",
    descripcionDept: "Caracterización de Materiales",
  },
  "msc-009": {
    prerrequisitos: ["MSC-005 (obligatorio)", "MSC-006 (recomendado)", "MSC-008 (recomendado)"],
    objetivos: ["Desarrollar proyecto de materiales integrador", "Integrar procesamiento y caracterización", "Elaborar informe y presentación", "Defender proyecto de materiales"],
    competencias: ["Desarrollar proyectos integrales de materiales", "Integrar selección, procesamiento y caracterización", "Presentar y defender proyectos de ciencia de materiales"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integrador de ciencia de materiales con selección, procesamiento, caracterización y presentación.",
    bibliografía: ["Callister (2018] Materials Science and Engineering", "Ashby (2018] Materials Selection in Mechanical Design", "Dörnyei (2007] Research Methods"],
    departamento: "MSC-PROY",
    descripcionDept: "Proyecto de Materiales Integrador",
  },
  "msc-010": {
    prerrequisitos: ["MSC-009 (obligatorio)"],
    objetivos: ["Realizar investigación en ciencia de materiales de nivel superior", "Producir tesis de ciencia de materiales", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación en ciencia de materiales", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de ciencia de materiales y nanotecnología con investigación, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014] Research Design", "Yin (2018] Case Study Research", "Askeland (2019] The Science and Engineering of Materials"],
    departamento: "MSC-TESIS",
    descripcionDept: "Tesis de Ciencia de Materiales"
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

  const md = `# COURSE_MSC-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "MSC-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/ciencia-de-materiales-y-nanotecnologia/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_MSC-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de ciencia de materiales, ingeniería de materiales y nanotecnología\n` +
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

  const fileName = `COURSE_MSC-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas MSC generadas`);



