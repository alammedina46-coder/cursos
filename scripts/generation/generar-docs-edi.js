// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para EDI
// Lee definicion-cursos-edi.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-edi.js");

const infoExtra = {
  "edi-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender desarrollo infantil 0-6 años", "Identificar hitos evolutivos", "Conocer áreas de desarrollo", "Aplicar conocimientos del desarrollo infantil"],
    competencias: ["Describir etapas del desarrollo infantil", "Identificar hitos del desarrollo motor y cognitivo", "Aplicar principios del desarrollo en la primera infancia"],
    duracion: "6-8 semanas",
    proyecto: "Análisis del desarrollo de un niño de 0-6 años con descripción de hitos en todas las áreas de desarrollo.",
    bibliografía: ["Santrock (2019) Psicología del Desarrollo", "Berk (2017) Desarrollo del Niño", "Papalia (2018) Experiencia Humana"],
    departamento: "EDI-DESAR",
    descripcionDept: "Desarrollo Infantil 0-6 Años",
  },
  "edi-002": {
    prerrequisitos: ["EDI-001 (recomendado)"],
    objetivos: ["Dominar métodos de enseñanza inicial", "Aplicar estrategias basadas en el juego", "Planificar actividades para niños pequeños", "Crear recursos didácticos"],
    competencias: ["Aplicar métodos de enseñanza inicial", "Diseñar actividades basadas en el juego", "Planificar actividades educativas para primera infancia"],
    duracion: "6-8 semanas",
    proyecto: "Planificación de actividades educativas para niños pequeños con métodos de enseñanza inicial y recursos didácticos.",
    bibliografía: ["Bredekamp (2017] Developmentally Appropriate Practice", "Kostelnik (2018) Guiding Children's Learning", "NAEYC (2020] Developmentally Appropriate Practice"],
    departamento: "EDI-METOD",
    descripcionDept: "Métodos de Enseñanza Inicial",
  },
  "edi-003": {
    prerrequisitos: ["EDI-001 (obligatorio)"],
    objetivos: ["Entender fundamentos de psicopedagogía", "Detectar necesidades educativas", "Aplicar intervención psicopedagógica", "Trabajar con familias"],
    competencias: ["Describir fundamentos de psicopedagogía", "Detectar necesidades educativas tempranas", "Aplicar intervención psicopedagógica en el aula"],
    duracion: "6-8 semanas",
    proyecto: "Intervención psicopedagógica para un niño con necesidades educativas con detección, plan de apoyo y seguimiento.",
    bibliografía: ["Cohen (2018] Psicopedagogía", "García (2017] Psicopedagogía en la Educación Infantil", "Luria (2015] Fundamentos de Neuropsicología"],
    departamento: "EDI-PSI",
    descripcionDept: "Psicopedagogía de la Primera Infancia",
  },
  "edi-004": {
    prerrequisitos: ["EDI-001 (obligatorio)", "EDI-002 (recomendado)"],
    objetivos: ["Aplicar educación artística y expresiva", "Desarrollar actividades de arte visual, música y movimiento", "Implementar teatro y narración", "Producir proyecto expresivo"],
    competencias: ["Desarrollar actividades artísticas para niños pequeños", "Aplicar música y movimiento en la primera infancia", "Implementar teatro y narración oral"],
    duracion: "6-8 semanas",
    proyecto: "Muestra artística infantil con actividades de arte visual, música, movimiento y narración.",
    bibliografía: ["Lowenfeld (2017] Creative and Mental Growth", "Gardner (2011] Frames of Mind", "Eisner (2012] The Arts and the Creation of Mind"],
    departamento: "EDI-ARTE",
    descripcionDept: "Educación Artística y Expresiva",
  },
  "edi-005": {
    prerrequisitos: ["EDI-001 (obligatorio)", "EDI-002 (obligatorio)", "EDI-003 (recomendado)"],
    objetivos: ["Entender fundamentos de lectoescritura temprana", "Aplicar estrategias de enseñanza", "Crear ambiente letrado", "Evaluar y apoyar el proceso lector"],
    competencias: ["Describir etapas del desarrollo lector y escritor", "Aplicar estrategias de conciencia fonológica", "Crear ambiente letrado en el aula"],
    duracion: "6-8 semanas",
    proyecto: "Programa de iniciación a la lectura y escritura para niños pequeños con actividades, ambiente letrado y evaluación.",
    bibliografía: ["Clay (2016] Literacy Lessons", "Snow (2018] Language and Literacy Development", "Neuman (2016] Handbook of Early Literacy Research"],
    departamento: "EDI-LECT",
    descripcionDept: "Lectoescritura Temprana",
  },
  "edi-006": {
    prerrequisitos: ["EDI-001 (obligatorio)", "EDI-002 (obligatorio)", "EDI-003 (recomendado)"],
    objetivos: ["Entender fundamentos de educación inclusiva", "Aplicar diseño universal de aprendizaje", "Atender a la diversidad", "Producir proyecto inclusivo"],
    competencias: ["Describir fundamentos de educación inclusiva", "Aplicar principios del DUA", "Diseñar actividades inclusivas para primera infancia"],
    duracion: "6-8 semanas",
    proyecto: "Actividad educativa inclusiva para niños pequeños con diseño universal de aprendizaje y atención a la diversidad.",
    bibliografía: ["Rose (2016] Universal Design for Learning", "Tomlinson (2017] How to Differentiate Instruction", "UNESCO (2017] Guía para la Garantía de la Equidad y la Inclusión en la Educación"],
    departamento: "EDI-INCL",
    descripcionDept: "Educación Inclusiva en la Primera Infancia",
  },
  "edi-007": {
    prerrequisitos: ["EDI-001 (obligatorio)", "EDI-003 (recomendado)", "EDI-006 (recomendado)"],
    objetivos: ["Entender fundamentos de educación emocional", "Reconocer emociones en niños", "Aplicar autorregulación y habilidades sociales", "Producir proyecto emocional"],
    competencias: ["Describir fundamentos de educación emocional", "Enseñar reconocimiento y expresión de emociones", "Aplicar estrategias de autorregulación infantil"],
    duracion: "6-8 semanas",
    proyecto: "Rincón de las emociones con actividades de reconocimiento, expresión y autorregulación emocional para niños pequeños.",
    bibliografía: ["Goleman (2011] Inteligencia Emocional", "Denham (2017] Social and Emotional Development", "Elias (2018] Promoting Social and Emotional Learning"],
    departamento: "EDI-EMO",
    descripcionDept: "Educación Emocional en la Primera Infancia",
  },
  "edi-008": {
    prerrequisitos: ["EDI-001 (obligatorio)", "EDI-002 (obligatorio)", "EDI-004 (recomendado)"],
    objetivos: ["Entender pedagogía del juego", "Aplicar aprendizaje activo", "Intervenir como docente en el juego", "Producir proyecto lúdico"],
    competencias: ["Describir teorías del juego en la educación", "Diseñar experiencias de aprendizaje activo basado en el juego", "Acompañar el juego del niño como educador"],
    duracion: "6-8 semanas",
    proyecto: "Jornada lúdica educativa con actividades de juego libre y dirigido para la primera infancia.",
    bibliografía: ["Pellegrini (2016] Play and Development", "Vygotsky (1978] Mind in Society", "Russ (2014] Play in Clinical Practice"],
    departamento: "EDI-JUEGO",
    descripcionDept: "Pedagogía del Juego y el Aprendizaje Activo",
  },
  "edi-009": {
    prerrequisitos: ["EDI-002 (obligatorio)", "EDI-004 (recomendado)", "EDI-006 (recomendado)"],
    objetivos: ["Desarrollar proyecto educativo inicial", "Integrar planificación y materiales", "Implementar y evaluar en el aula", "Presentar proyecto educativo"],
    competencias: ["Desarrollar proyectos educativos para primera infancia", "Crear materiales didácticos", "Presentar proyectos ante la comunidad educativa"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto educativo inicial integrador con planificación, materiales, implementación, evaluación y presentación.",
    bibliografía: ["Bredekamp (2017] Developmentally Appropriate Practice", "Dodge (2016] The Creative Curriculum", "Kostelnik (2018] Guiding Children's Learning"],
    departamento: "EDI-PROY",
    descripcionDept: "Proyecto Educativo Inicial Integrador",
  },
  "edi-010": {
    prerrequisitos: ["EDI-009 (obligatorio)"],
    objetivos: ["Realizar investigación en educación inicial de nivel superior", "Producir tesis de educación inicial", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación en educación inicial", "Producir obra de nivel tesis", "Defender trabajo de investigación"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de educación inicial con investigación, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014] Research Design", "Yin (2018] Case Study Research", "Bredekamp (2017] Developmentally Appropriate Practice"],
    departamento: "EDI-TESIS",
    descripcionDept: "Tesis de Educación Inicial"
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

  const md = `# COURSE_EDI-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "EDI-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_EDI-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de educación inicial, pedagogía y desarrollo infantil\n` +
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

  const fileName = `COURSE_EDI-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas EDI generadas`);



