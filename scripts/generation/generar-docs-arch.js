// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para ARCH
// Lee definicion-cursos-arch.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-arch.js");

const infoExtra = {
  "arch-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los conceptos fundamentales de arquitectura y urbanismo", "Identificar elementos del espacio arquitectónico", "Conocer la historia de la arquitectura", "Entender los fundamentos del urbanismo"],
    competencias: ["Analizar espacios arquitectónicos", "Representar ideas de diseño", "Identificar estilos arquitectónicos"],
    duracion: "4-6 semanas",
    proyecto: "Memoria introductoria de arquitectura con análisis de un edificio emblemático y croquis de espacio arquitectónico.",
    bibliografia: ["Ching (2012) Arquitectura: Forma, Espacio y Orden", "Vitruvio (siglo I a.C.) Los Diez Libros de Arquitectura", "Le Corbusier (1923) Hacia una Arquitectura"],
    departamento: "ARCH-GEN",
    descripcionDept: "Arquitectura y Urbanismo",
  },
  "arch-002": {
    prerrequisitos: ["ARCH-001 (recomendado)"],
    objetivos: ["Conocer la historia de la arquitectura desde la antigüedad", "Identificar estilos y movimientos arquitectónicos", "Analizar obras emblemáticas", "Desarrollar criterio estético arquitectónico"],
    competencias: ["Situar obras en su contexto histórico", "Identificar estilos arquitectónicos", "Realizar análisis de obra arquitectónica"],
    duracion: "6-8 semanas",
    proyecto: "Ensayo ilustrado sobre un estilo arquitectónico con análisis de 3 obras representativas.",
    bibliografia: ["Fletcher (1996) Historia de la Arquitectura", "Kostof (1995) A History of Architecture", "Frampton (1992) Historia Crítica de la Arquitectura Moderna"],
    departamento: "ARCH-HIST",
    descripcionDept: "Historia de la Arquitectura",
  },
  "arch-003": {
    prerrequisitos: ["ARCH-001 (obligatorio)"],
    objetivos: ["Dominar técnicas de dibujo arquitectónico", "Aplicar proyecciones ortográficas", "Desarrollar habilidades de representación espacial", "Crear planos y perspectivas arquitectónicas"],
    competencias: ["Dibujar a mano alzada con precisión", "Elaborar plantas, cortes y alzados", "Crear perspectivas arquitectónicas"],
    duracion: "6-8 semanas",
    proyecto: "Cuaderno de dibujo arquitectónico con croquis, proyecciones y perspectivas de un edificio.",
    bibliografia: ["Ching (2010) Arquitectura: Dibujo y Diseño", "Bertoline (2012) Fundamentos de Comunicación Gráfica", "Laseau (2000) Graphic Thinking for Architects"],
    departamento: "ARCH-DIB",
    descripcionDept: "Dibujo Arquitectónico y Representación",
  },
  "arch-004": {
    prerrequisitos: ["ARCH-001 (obligatorio)", "ARCH-003 (recomendado)"],
    objetivos: ["Conocer materiales de construcción", "Entender sistemas estructurales y constructivos", "Aplicar acabados y cerramientos", "Elaborar detalles constructivos"],
    competencias: ["Seleccionar materiales de construcción", "Diseñar sistemas estructurales básicos", "Elaborar detalles constructivos"],
    duracion: "6-8 semanas",
    proyecto: "Memoria constructiva de una vivienda con detalles constructivos de cimentación, muros y cubiertas.",
    bibliografia: ["Ching (2014) Construcción de Edificios", "Allen (2013) Fundamentos de la Construcción de Edificios", "Robarts (2015) Construcción Arquitectónica"],
    departamento: "ARCH-CONS",
    descripcionDept: "Construcción y Materiales",
  },
  "arch-005": {
    prerrequisitos: ["ARCH-003 (obligatorio)", "ARCH-004 (recomendado)"],
    objetivos: ["Desarrollar proceso de diseño arquitectónico", "Analizar sitio y programa", "Diseñar vivienda unifamiliar", "Integrar circulación e iluminación"],
    competencias: ["Desarrollar concepto arquitectónico", "Diseñar proyectos de vivienda", "Presentar proyectos arquitectónicos"],
    duracion: "6-8 semanas",
    proyecto: "Proyecto de vivienda unifamiliar completo con análisis de sitio, planos, renders y memoria.",
    bibliografía: ["Chiara (2011) Datos de Diseño Arquitectónico", "Unwin (2009) Análisis de Arquitectura", "Perez-Gomez (1983) Arquitectura y Crisis de la Ciencia"],
    departamento: "ARCH-DISENIO",
    descripcionDept: "Diseño Arquitectónico I",
  },
  "arch-006": {
    prerrequisitos: ["ARCH-001 (obligatorio)", "ARCH-005 (recomendado)"],
    objetivos: ["Conocer fundamentos del urbanismo", "Entender planes reguladores y zonificación", "Diseñar espacios públicos y movilidad", "Desarrollar proyectos urbanos"],
    competencias: ["Analizar sectores urbanos", "Diseñar planes de desarrollo local", "Proponer soluciones de movilidad urbana"],
    duracion: "6-8 semanas",
    proyecto: "Plan de desarrollo local para un sector urbano con análisis de movilidad y espacios públicos.",
    bibliografia: ["Jacobs (1961) La Muerte y Vida de las Grandes Ciudades", "Calthorpe (1993) The Next American Metropolis", "UN-Habitat (2019) Planificación Urbana"],
    departamento: "ARCH-URB",
    descripcionDept: "Urbanismo y Ordenamiento Territorial",
  },
  "arch-007": {
    prerrequisitos: ["ARCH-005 (obligatorio)", "ARCH-004 (recomendado)"],
    objetivos: ["Diseñar proyectos de mediana complejidad", "Integrar sistemas constructivos y de instalaciones", "Aplicar principios de sustentabilidad", "Presentar proyectos de equipamiento"],
    competencias: ["Diseñar edificios públicos y equipamiento", "Integrar sistemas eléctricos y sanitarios", "Aplicar criterios de sustentabilidad"],
    duracion: "6-8 semanas",
    proyecto: "Proyecto de edificio público o equipamiento comunitario con documentación técnica completa.",
    bibliografia: ["Chiara (2011) Datos de Diseño Arquitectónico", "Time-Saver Standards (2003) Building Types", "Neufert (2012) Neufert Architects' Data"],
    departamento: "ARCH-DISENIO2",
    descripcionDept: "Diseño Arquitectónico II",
  },
  "arch-008": {
    prerrequisitos: ["ARCH-004 (obligatorio)", "ARCH-005 (recomendado)"],
    objetivos: ["Entender principios de arquitectura bioclimática", "Aplicar diseño pasivo y eficiencia energética", "Seleccionar materiales sostenibles", "Diseñar edificios sostenibles certificados"],
    competencias: ["Diseñar vivienda bioclimática", "Aplicar estrategias de eficiencia energética", "Seleccionar materiales de bajo impacto ambiental"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de vivienda bioclimática con estrategias de sustentabilidad y certificación ambiental.",
    bibliografia: ["Olgyay (1963) Design with Climate", "Brown (2001) Sun, Wind, and Light", "Kibert (2016) Sustainable Construction"],
    departamento: "ARCH-SOST",
    descripcionDept: "Arquitectura Sostenible y Bioclimática",
  },
  "arch-009": {
    prerrequisitos: ["ARCH-005 (obligatorio)", "ARCH-007 (recomendado)", "ARCH-006 (recomendado)"],
    objetivos: ["Desarrollar proyecto arquitectónico integral", "Integrar investigación, diseño y documentación", "Elaborar memoria técnica y constructiva", "Presentar proyecto públicamente"],
    competencias: ["Desarrollar proyectos de alta complejidad", "Elaborar documentación técnica completa", "Presentar y defender proyectos arquitectónicos"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto arquitectónico integrador con memoria, planos, renders y defensa pública.",
    bibliografia: ["Schön (1983) The Reflective Practitioner", "Peter (2004) Thinking Architecture", "Pallasmaa (1996) The Eyes of the Skin"],
    departamento: "ARCH-PROY",
    descripcionDept: "Proyecto Arquitectónico Integrador",
  },
  "arch-010": {
    prerrequisitos: ["ARCH-009 (obligatorio)"],
    objetivos: ["Realizar investigación arquitectónica de nivel superior", "Producir tesis de arquitectura", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación arquitectónica", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de arquitectura con diseño, documentación técnica, memoria escrita y defensa pública.",
    bibliografia: ["Spector (2006) Architectural Research Methods", "Groat (2013) Architectural Research Methods", "Krippendorf (2005) The Semantic Turn"],
    departamento: "ARCH-TESIS",
    descripcionDept: "Tesis de Arquitectura"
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

  const md = `# COURSE_ARCH-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "ARCH-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_ARCH-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de arquitectura, urbanismo y diseño espacial\n` +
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

  const fileName = `COURSE_ARCH-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas ARCH generadas`);




