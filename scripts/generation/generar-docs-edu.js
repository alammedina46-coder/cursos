// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para EDU
// Lee definicion-cursos-edu.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-edu.js");

const infoExtra = {
  "edu-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender cómo aprende el ser humano", "Aplicar técnicas de estudio efectivas", "Desarrollar metacognición", "Organizar el aprendizaje autónomo"],
    competencias: ["Planificar el estudio", "Usar técnicas de memorización", "Reflexionar sobre el propio aprendizaje"],
    duracion: "3-4 semanas",
    proyecto: "Plan de estudio personal — diseño de un sistema de estudio con metas, técnicas y cronograma.",
    bibliografia: ["Oakley (2014) A Mind for Numbers", "Brown (2014) Make It Stick", "Dweck (2006) Mindset"],
    departamento: "EDU-LRN",
    descripcionDept: "Aprendizaje y Metacognición",
  },
  "edu-002": {
    prerrequisitos: ["EDU-001 (recomendado)"],
    objetivos: ["Entender los fundamentos de la pedagogía", "Conocer teorías del aprendizaje", "Aplicar principios de enseñanza", "Diseñar secuencias didácticas"],
    competencias: ["Planificar una clase", "Seleccionar métodos de enseñanza", "Evaluar el aprendizaje del estudiante"],
    duracion: "6-8 semanas",
    proyecto: "Secuencia didáctica completa — planeación de clases con objetivos, actividades y evaluación para un tema específico.",
    bibliografia: ["Shulman (2004) The Wisdom of Practice", "Hattie (2009) Visible Learning", "Wiggins (2005) Understanding by Design"],
    departamento: "EDU-PED",
    descripcionDept: "Pedagogía y Enseñanza",
  },
  "edu-003": {
    prerrequisitos: ["EDU-001 (obligatorio)"],
    objetivos: ["Entender el desarrollo cognitivo y psicosocial", "Conocer etapas del desarrollo humano", "Aplicar principios de desarrollo a la enseñanza", "Identificar necesidades educativas especiales"],
    competencias: ["Analizar etapas del desarrollo", "Adaptar la enseñanza a la edad del estudiante", "Detectar barreras de aprendizaje"],
    duracion: "6-8 semanas",
    proyecto: "Perfil de desarrollo del estudiante — análisis de necesidades educativas según etapa evolutiva.",
    bibliografia: ["Piaget (1952) The Origins of Intelligence", "Vygotsky (1978) Mind in Society", "Erikson (1968) Identity: Youth and Crisis"],
    departamento: "EDU-DES",
    descripcionDept: "Desarrollo Humano y Aprendizaje",
  },
  "edu-004": {
    prerrequisitos: ["EDU-002 (obligatorio)"],
    objetivos: ["Diseñar currículos escolares", "Planeación de clases y unidades didácticas", "Alineación de objetivos, contenidos y evaluación", "Secuenciación de contenidos"],
    competencias: ["Elaborar currículos", "Diseñar unidades didácticas", "Alinear objetivos con evaluación"],
    duracion: "6-8 semanas",
    proyecto: "Diseño curricular de una asignatura — currículo completo con objetivos, contenidos, metodología y evaluación.",
    bibliografia: ["Tyler (1949) Basic Principles of Curriculum", "Doll (1993) Curriculum", "Posner (2004) Analyzing the Curriculum"],
    departamento: "EDU-CUR",
    descripcionDept: "Diseño Curricular",
  },
  "edu-005": {
    prerrequisitos: ["EDU-002 (obligatorio)", "SWE-FRO-002 (recomendado)"],
    objetivos: ["Usar tecnología educativa en el aula", "Crear recursos digitales de aprendizaje", "Gestionar plataformas educativas", "Aplicar gamificación educativa"],
    competencias: ["Usar LMS y herramientas digitales", "Crear contenido educativo multimedia", "Integrar tecnología en la enseñanza"],
    duracion: "4-6 semanas",
    proyecto: "Aula digital — diseño de un curso en plataforma virtual con recursos multimedia y actividades interactivas.",
    bibliografia: ["Bates (2019) Teaching in a Digital Age", "Mishra (2006) Technological Pedagogical Content Knowledge", "Siemens (2005) Connectivism"],
    departamento: "EDU-TEC",
    descripcionDept: "Tecnología Educativa",
  },
  "edu-006": {
    prerrequisitos: ["EDU-002 (obligatorio)", "EDU-004 (recomendado)"],
    objetivos: ["Diseñar instrumentos de evaluación", "Aplicar evaluación formativa y sumativa", "Usar rúbricas y portafolios", "Dar retroalimentación efectiva"],
    competencias: ["Crear instrumentos de evaluación", "Calificar con rúbricas", "Dar retroalimentación formativa"],
    duracion: "4-6 semanas",
    proyecto: "Sistema de evaluación de una asignatura — instrumentos, rúbricas y plan de evaluación formativa y sumativa.",
    bibliografia: ["Stiggins (2017) Classroom Assessment", "Black (1998) Assessment and Classroom Learning", "Wiggins (1998) Educative Assessment"],
    departamento: "EDU-EVAL",
    descripcionDept: "Evaluación del Aprendizaje",
  },
  "edu-007": {
    prerrequisitos: ["EDU-003 (obligatorio)"],
    objetivos: ["Entender educación inclusiva", "Identificar necesidades educativas especiales", "Aplicar diseño universal de aprendizaje", "Adaptar currículos para la diversidad"],
    competencias: ["Diseñar adaptaciones curriculares", "Aplicar UDL en el aula", "Gestionar la diversidad en el aula"],
    duracion: "6-8 semanas",
    proyecto: "Aula inclusiva — plan de adaptaciones curriculares y estrategia de diseño universal para un grupo diverso.",
    bibliografia: ["Rose (2002) Universal Design for Learning", "Ainscow (2006) Improving Schools", "UNESCO (2009) Inclusive Education"],
    departamento: "EDU-INC",
    descripcionDept: "Educación Inclusiva",
  },
  "edu-008": {
    prerrequisitos: ["EDU-002 (obligatorio)", "EDU-004 (recomendado)"],
    objetivos: ["Gestionar el aula y el clima escolar", "Aplicar técnicas de disciplina positiva", "Resolver conflictos en el aula", "Fomentar la participación estudiantil"],
    competencias: ["Gestionar conducta en el aula", "Crear clima de aprendizaje positivo", "Resolver conflictos estudiantiles"],
    duracion: "4-6 semanas",
    proyecto: "Plan de gestión de aula — normas, rutinas, procedimientos y estrategias de convivencia escolar.",
    bibliografia: ["Jones (2007) Tools for Teaching", "Kounin (1970) Discipline and Group Management", "Marzano (2003) Classroom Management"],
    departamento: "EDU-GES",
    descripcionDept: "Gestión de Aula",
  },
  "edu-009": {
    prerrequisitos: ["EDU-004 (obligatorio)", "EDU-006 (recomendado)"],
    objetivos: ["Diseñar investigación educativa", "Recolectar y analizar datos educativos", "Redactar informe de investigación", "Presentar hallazgos educativos"],
    competencias: ["Diseñar estudio educativo", "Analizar datos de aula", "Redactar investigación educativa"],
    duracion: "8-10 semanas",
    proyecto: "Investigación educativa aplicada — estudio de campo en un contexto educativo con informe y presentación.",
    bibliografia: ["Creswell (2014) Research Design", "Mertens (2014) Research and Evaluation", "Cohen (2011) Research Methods in Education"],
    departamento: "EDU-INV",
    descripcionDept: "Investigación Educativa",
  },
  "edu-010": {
    prerrequisitos: ["EDU-004 (obligatorio)", "EDU-008 (obligatorio)", "EDU-006 (recomendado)"],
    objetivos: ["Aplicar todos los aprendizajes en contexto real", "Planificar y ejecutar clases", "Evaluar el impacto de la enseñanza", "Reflexionar sobre la práctica docente"],
    competencias: ["Enseñar en un aula real", "Gestionar una clase", "Evaluar el impacto docente"],
    duracion: "8-12 semanas",
    proyecto: "Prácticum docente — intervención en aula real con planeación, ejecución, evaluación y reflexión sobre la práctica.",
    bibliografia: ["Schön (1983) The Reflective Practitioner", "Lortie (1975) Schoolteacher", "Fullan (2007) The New Meaning of Educational Change"],
    departamento: "EDU-PRAC",
    descripcionDept: "Práctica Docente"
  }
};

const DEST_DIR = path.join(__dirname, "docs");
function ensureDir(dir) { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); }
ensureDir(DEST_DIR);

function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
function totalLecciones(modulos) { return modulos.reduce((acc, m) => acc + m.lecciones.length, 0); }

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

  const md = `# COURSE_EDU-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "EDU-LRN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** content/facultades/educacion/cursos/${curso.cursoId}/index.html\n` +
    `**Ficha académica:** docs/COURSE_EDU-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Docentes, estudiantes de educación y profesionales de la enseñanza\n` +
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

  const fileName = `COURSE_EDU-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas EDU generadas`);



