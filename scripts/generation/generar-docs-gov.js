// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para GOV
// Lee definicion-cursos-gov.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-gov.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md / propuestas nuevas
const infoExtra = {
  "gov-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los conceptos fundamentales de gobierno y política pública", "Identificar las instituciones del Estado y sus funciones", "Conocer el ciclo de la política pública", "Entender la participación ciudadana"],
    competencias: ["Analizar procesos de toma de decisiones públicas", "Identificar actores del sistema político", "Aplicar conceptos de democracia y ciudadanía"],
    duracion: "4-6 semanas",
    proyecto: "Memoria introductoria sobre gobierno y política pública con análisis de una institución pública local.",
    bibliografia: ["Dahl (1998) On Democracy", "Heywood (2013) Politics", "Easton (1965) A Systems Analysis of Political Life"],
    departamento: "GOV-GEN",
    descripcionDept: "Gobierno y Política Pública",
  },
  "gov-002": {
    prerrequisitos: ["GOV-001 (recomendado)"],
    objetivos: ["Entender la constitución como norma suprema", "Conocer los derechos humanos fundamentales", "Identificar garantías y recursos constitucionales", "Comprender el sistema de protección de derechos"],
    competencias: ["Analizar normas constitucionales", "Identificar violaciones de derechos humanos", "Proponer mecanismos de protección de derechos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de caso de derechos humanos con propuesta de medidas de protección.",
    bibliografia: ["Kelsen (1960) General Theory of Law and State", "Donnelly (2013) Universal Human Rights", "Nowak (2005) UN Covenant on Civil and Political Rights"],
    departamento: "GOV-CONST",
    descripcionDept: "Constitución y Derechos Humanos",
  },
  "gov-003": {
    prerrequisitos: ["GOV-001 (obligatorio)"],
    objetivos: ["Conocer la administración pública y sus funciones", "Entender la gestión de recursos públicos", "Conocer transparencia y rendición de cuentas", "Aplicar conceptos de reforma del Estado"],
    competencias: ["Gestionar recursos públicos", "Aplicar principios de transparencia", "Diagnosticar instituciones públicas"],
    duracion: "6-8 semanas",
    proyecto: "Diagnóstico de una institución pública con plan de mejora institucional.",
    bibliografia: ["Ostrom (1990) Governing the Commons", "Pollitt (2008) The Essential Public Manager", "Frederickson (2015) Public Administration"],
    departamento: "GOV-ADM",
    descripcionDept: "Administración Pública",
  },
  "gov-004": {
    prerrequisitos: ["GOV-001 (obligatorio)", "GOV-002 (recomendado)"],
    objetivos: ["Conocer el Derecho Administrativo y sus principios", "Entender actos administrativos y procedimiento", "Conocer recursos administrativos y responsabilidad del Estado", "Aplicar conceptos de contratos estatales"],
    competencias: ["Analizar actos administrativos", "Interponer recursos administrativos", "Evaluar responsabilidad del Estado"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de acto administrativo con elaboración de recurso administrativo.",
    bibliografia: ["Jacintá (2010) Derecho Administrativo", "Garcia de Enterría (2012) Curso de Derecho Administrativo", "Schwartz (1992) Administrative Law"],
    departamento: "GOV-DERADM",
    descripcionDept: "Derecho Administrativo",
  },
  "gov-005": {
    prerrequisitos: ["GOV-001 (obligatorio)", "GOV-003 (recomendado)"],
    objetivos: ["Dominar el ciclo de política pública", "Diseñar e implementar políticas públicas", "Evaluar políticas públicas con indicadores", "Gestionar por resultados"],
    competencias: ["Diseñar políticas públicas", "Implementar programas públicos", "Evaluar impacto de políticas públicas"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de política pública con marco lógico e indicadores de gestión.",
    bibliografia: ["Howlett (2011) Studying Public Policy", "Bardach (2012) A Practical Guide for Policy Analysis", "Heclo (1974) Modern Social Politics"],
    departamento: "GOV-POL",
    descripcionDept: "Política Pública y Gestión",
  },
  "gov-006": {
    prerrequisitos: ["GOV-001 (obligatorio)", "GOV-002 (recomendado)"],
    objetivos: ["Conocer las Relaciones Internacionales", "Entender el derecho internacional y organizaciones", "Analizar política exterior y diplomacia", "Comprender cooperación y conflictos internacionales"],
    competencias: ["Analizar relaciones entre Estados", "Identificar actores internacionales", "Proponer soluciones a conflictos internacionales"],
    duracion: "6-8 semanas",
    proyecto: "Informe de política exterior con análisis de un conflicto internacional.",
    bibliografia: ["Baylis (2017) The Globalization of World Politics", "Viotti (2010) International Relations Theory", "Keohane (1984) After Hegemony"],
    departamento: "GOV-RI",
    descripcionDept: "Relaciones Internacionales",
  },
  "gov-007": {
    prerrequisitos: ["GOV-001 (obligatorio)", "GOV-003 (recomendado)"],
    objetivos: ["Entender conceptos de gobernanza y buen gobierno", "Aplicar transparencia y participación ciudadana", "Conocer reformas institucionales", "Implementar gobierno abierto"],
    competencias: ["Evaluar gobernanza institucional", "Diseñar procesos de participación ciudadana", "Proponer reformas del sector público"],
    duracion: "6-8 semanas",
    proyecto: "Diagnóstico de gobernanza local con plan de mejora de institucionalidad.",
    bibliografia: ["Grindle (2007) Going Local", "Kaufmann (2009) Governance Matters", "UNDP (2019) Governance for Sustainable Development"],
    departamento: "GOV-GOV",
    descripcionDept: "Gobierno y Gobernanza",
  },
  "gov-008": {
    prerrequisitos: ["GOV-001 (obligatorio)", "GOV-005 (recomendado)"],
    objetivos: ["Conocer políticas sociales y desarrollo", "Diseñar políticas de salud, educación y vivienda", "Entender empleo y lucha contra la pobreza", "Implementar programas de protección social"],
    competencias: ["Diseñar políticas sociales", "Evaluar programas de desarrollo", "Gestionar programas de protección social"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de política social con programa de desarrollo local.",
    bibliografia: ["Midgley (2014) Social Development", "Titmuss (1974) Social Policy", "Esping-Andersen (1990) Three Worlds of Welfare Capitalism"],
    departamento: "GOV-SOC",
    descripcionDept: "Políticas Sociales y Desarrollo",
  },
  "gov-009": {
    prerrequisitos: ["GOV-003 (obligatorio)", "GOV-005 (recomendado)", "GOV-007 (recomendado)"],
    objetivos: ["Desarrollar un proyecto integral de gestión pública", "Diagnosticar problemas públicos", "Implementar y monitorear intervenciones", "Presentar resultados públicos"],
    competencias: ["Desarrollar proyectos de gestión pública", "Monitorear y evaluar intervenciones", "Comunicar resultados públicos"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto de gestión pública completo con diagnóstico, implementación y evaluación.",
    bibliografia: ["Hatry (1999) Performance Measurement", "Moore (1995) Creating Public Value", "Kaplan (2010) Strategic Performance Management"],
    departamento: "GOV-PROY",
    descripcionDept: "Proyecto de Gestión Pública",
  },
  "gov-010": {
    prerrequisitos: ["GOV-009 (obligatorio)"],
    objetivos: ["Realizar investigación de nivel superior sobre gobierno", "Producir tesis sobre políticas públicas", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular pregunta de investigación", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de gobierno y políticas públicas con memoria escrita y defensa pública.",
    bibliografia: ["Yin (2018) Case Study Research", "Creswell (2014) Research Design", "Bryman (2016) Social Research Methods"],
    departamento: "GOV-TESIS",
    descripcionDept: "Tesis de Gobierno y Políticas Públicas"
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

  const md = `# COURSE_GOV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "GOV-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_GOV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de gobierno, administración pública y políticas públicas\n` +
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

  const fileName = `COURSE_GOV-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas GOV generadas`);




