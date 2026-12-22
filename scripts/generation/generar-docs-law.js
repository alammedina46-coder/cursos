// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para LAW
// Lee definicion-cursos-law.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-law.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md / propuestas nuevas
const infoExtra = {
  "law-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los conceptos fundamentales del derecho", "Identificar las ramas del derecho", "Entender las fuentes del derecho", "Aplicar reglas de interpretación jurídica"],
    competencias: ["Analizar normas jurídicas", "Diferenciar derecho público y privado", "Redactar escritos jurídicos básicos"],
    duracion: "4-6 semanas",
    proyecto: "Memoria jurídica introductoria — análisis de un caso práctico con fundamentación normativa.",
    bibliografia: ["Alexy (2003) Teoría de los derechos fundamentales", "Kelsen (1967) Teoría Pura del Derecho", "Pavía (2018) Introducción al Derecho"],
    departamento: "LAW-GEN",
    descripcionDept: "Introducción al Derecho",
  },
  "law-002": {
    prerrequisitos: ["LAW-001 (obligatorio)"],
    objetivos: ["Entender la Constitución como norma suprema", "Identificar derechos fundamentales y su tutela", "Comprender la estructura del estado y separación de poderes", "Aplicar mecanismos de control de constitucionalidad"],
    competencias: ["Analizar sentencias constitucionales", "Argumentar en torno a derechos fundamentales", "Redactar acciones constitucionales básicas"],
    duracion: "6-8 semanas",
    proyecto: "Caso de tutela o acción de cumplimiento — redacción de escrito constitucional con fundamento en la normativa aplicable.",
    bibliografia: ["Alemann (2017) Derecho Constitucional", "Barros (2006) Derecho Constitucional y Teoría de la Constitución", "Tushnet (2015) Advanced Introduction to Comparative Constitutional Law"],
    departamento: "LAW-CONST",
    descripcionDept: "Derecho Constitucional",
  },
  "law-003": {
    prerrequisitos: ["LAW-001 (obligatorio)"],
    objetivos: ["Entender persona y familia en el derecho civil", "Clasificar bienes y entender la propiedad", "Comprender obligaciones y contratos", "Redactar contratos básicos"],
    competencias: ["Analizar contratos civiles", "Identificar elementos esenciales de un contrato", "Redactar contratos de prestación de servicios"],
    duracion: "6-8 semanas",
    proyecto: "Contrato de prestación de servicios con cláusulas esenciales y responsabilidad civil.",
    bibliografia: ["Arias (2016) Derecho Civil: Obligaciones y Contratos", "Gordillo (2019) Derecho de las Obligaciones", "Zamora (2014) Derecho Civil"],
    departamento: "LAW-CIVIL",
    descripcionDept: "Derecho Civil",
  },
  "law-004": {
    prerrequisitos: ["LAW-001 (obligatorio)", "LAW-002 (recomendado)"],
    objetivos: ["Entender la teoría del delito y sus elementos", "Identificar tipos de penas y medidas de seguridad", "Conocer las etapas del proceso penal", "Entender derechos del imputado y de la víctima"],
    competencias: ["Analizar un caso penal", "Identificar elementos del delito", "Redactar acusación o defensa básica"],
    duracion: "6-8 semanas",
    proyecto: "Acusación o defensa en caso penal simulado — escrito de acusación o defensa con fundamentación jurídica.",
    bibliografia: ["Cañero (2018) Derecho Penal Parte General", "Roxin (2015) Derecho Penal: Parte General", "García Ambrosetti (2017) Derecho Penal"],
    departamento: "LAW-PENAL",
    descripcionDept: "Derecho Penal",
  },
  "law-005": {
    prerrequisitos: ["LAW-001 (obligatorio)", "LAW-003 (recomendado)"],
    objetivos: ["Entender el contrato de trabajo y sus elementos", "Conocer derechos y obligaciones de empleador y trabajador", "Entender jornada laboral, salario y prestaciones", "Comprender seguridad social y sindicatos"],
    competencias: ["Redactar contratos de trabajo", "Identificar vulneraciones laborales", "Redactar reglamento interno de trabajo"],
    duracion: "6-8 semanas",
    proyecto: "Reglamento interno de trabajo — documento con políticas, obligaciones y procedimientos internos de una empresa.",
    bibliografia: ["Castro (2019) Derecho del Trabajo", "ILO (2019) Labour Law", "Villalobos (2017) Derecho Laboral"],
    departamento: "LAW-LAB",
    descripcionDept: "Derecho Laboral",
  },
  "law-006": {
    prerrequisitos: ["LAW-001 (obligatorio)", "LAW-003 (obligatorio)"],
    objetivos: ["Entender comerciante y empresa", "Conocer tipos de sociedades mercantiles", "Entender contratos comerciales y títulos valores", "Comprender propiedad industrial y competencia"],
    competencias: ["Constitución de sociedades", "Redactar contratos comerciales", "Registrar marcas y patentes"],
    duracion: "6-8 semanas",
    proyecto: "Escritura de constitución de sociedad — documento fundacional de una empresa con estatutos y gobierno corporativo.",
    bibliografia: ["Gutiérrez (2018) Derecho Comercial", "María (2020) Derecho de Sociedades", "Wright (2017) Commercial Law"],
    departamento: "LAW-COM",
    descripcionDept: "Derecho Comercial",
  },
  "law-007": {
    prerrequisitos: ["LAW-001 (obligatorio)", "LAW-002 (recomendado)"],
    objetivos: ["Entender fuentes del derecho internacional público", "Conocer elementos del estado y reconocimiento", "Entender jurisdicción e inmunidades", "Conocer mecanismos de solución de controversias"],
    competencias: ["Analizar tratados internacionales", "Redactar memorias jurídicas internacionales", "Argumentar ante tribunales internacionales"],
    duracion: "6-8 semanas",
    proyecto: "Memoria sobre un caso de derecho internacional público — análisis de controversia estatal con citas a tratados y jurisprudencia.",
    bibliografia: ["Brownlie (2019) Principles of Public International Law", "Shaw (2017) International Law", "Malanczuk (1997) Akehurst's Modern Introduction to International Law"],
    departamento: "LAW-INT",
    descripcionDept: "Derecho Internacional Público",
  },
  "law-008": {
    prerrequisitos: ["LAW-001 (obligatorio)", "SEC-GEN-001 (recomendado)"],
    objetivos: ["Entender protección de datos personales", "Conocer privacidad digital y comunicaciones", "Entender comercio electrónico y firmas electrónicas", "Comprender ciberdelitos e IA y derecho"],
    competencias: ["Redactar avisos de privacidad", "Analizar términos de uso", "Identificar vulneraciones de protección de datos"],
    duracion: "6-8 semanas",
    proyecto: "Aviso de privacidad y términos de uso — documentos de cumplimiento para una plataforma digital.",
    bibliografia: ["Bygrave (2014) Data Protection Law", "Kuner (2007) European Data Protection Law", "Lessig (2006) Code and Other Laws of Cyberspace"],
    departamento: "LAW-TECH",
    descripcionDept: "Derecho de las Tecnologías",
  },
  "law-009": {
    prerrequisitos: ["LAW-001 (obligatorio)", "LAW-003 (recomendado)", "LAW-004 (recomendado)"],
    objetivos: ["Entender teoría de la argumentación jurídica", "Conocer teoría de la prueba", "Dominar técnicas de litigación oral", "Entender ética profesional del abogado"],
    competencias: ["Realizar interrogatorio y contrainterrogatorio", "Redactar alegatos de apertura y cierre", "Simular una audiencia judicial"],
    duracion: "6-8 semanas",
    proyecto: "Alegatos en juicio simulado — presentación oral de apertura y cierre con fundamentación probatoria.",
    bibliografia: ["Lubet (2018) Modern Trial Advocacy", "Nieto (2016) Argumentación Jurídica", "Posner (1999) The Problematics of Moral and Legal Theory"],
    departamento: "LAW-LIT",
    descripcionDept: "Litigación y Argumentación",
  },
  "law-010": {
    prerrequisitos: ["LAW-002 (obligatorio)", "LAW-003 (obligatorio)", "LAW-004 (recomendado)"],
    objetivos: ["Dominar metodología de investigación jurídica", "Recolectar y analizar fuentes jurídicas", "Redactar trabajos académicos jurídicos", "Presentar y defender un proyecto de investigación"],
    competencias: ["Diseñar una investigación jurídica", "Redactar un artículo jurídico académico", "Defender oralmente un proyecto de investigación"],
    duracion: "8-10 semanas",
    proyecto: "Artículo de investigación jurídica — trabajo académico original con presentación y defensa oral.",
    bibliografia: ["Ruiz Vieytez (2015) Metodología de la Investigación Jurídica", "Xarmiento (2019) Cómo investigar en derecho", "Cranston (2011) Legal Research"],
    departamento: "LAW-INV",
    descripcionDept: "Investigación Jurídica"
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

  const md = `# COURSE_LAW-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "LAW-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/derecho/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_LAW-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de derecho y profesionales del área jurídica\n` +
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

  const fileName = `COURSE_LAW-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas LAW generadas`);



