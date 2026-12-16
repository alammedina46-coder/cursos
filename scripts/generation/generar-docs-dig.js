// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para DIG
// Lee definicion-cursos-dig.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-dig.js");

const infoExtra = {
  "dig-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos del arte digital", "Identificar herramientas de creación digital", "Aplicar composición y diseño visual", "Crear contenido visual digital"],
    competencias: ["Crear ilustraciones digitales", "Aplicar teoría del color en medios digitales", "Producir arte digital con texturas e iluminación"],
    duracion: "6-8 semanas",
    proyecto: "Obra de arte digital completa con ilustración, color, textura y presentación pública.",
    bibliografía: ["Rummel (2018) Digital Art", "Lusted (2015) Digital Art", "Peppler (2014) New Media Art"],
    departamento: "DIG-ARTE",
    descripcionDept: "Introducción al Arte Digital",
  },
  "dig-002": {
    prerrequisitos: ["DIG-001 (recomendado)"],
    objetivos: ["Dominar edición de video", "Aplicar técnicas de corte y montaje", "Realizar corrección de color y sonido", "Exportar para diferentes plataformas"],
    competencias: ["Editar video con corte y montaje", "Realizar corrección de color", "Mezclar y editar audio para video"],
    duracion: "6-8 semanas",
    proyecto: "Video editado completo con corte, montaje, corrección de color, sonido y exportación.",
    bibliografía: ["Kindem (2017) Understanding Video", "Viera (2016) Edición de Video", "Sandler (2018) Video Editing"],
    departamento: "DIG-VIDEO",
    descripcionDept: "Edición de Video",
  },
  "dig-003": {
    prerrequisitos: ["DIG-001 (obligatorio)"],
    objetivos: ["Dominar principios de animación", "Aplicar técnicas de animación 2D y 3D", "Realizar modelado y rigging", "Renderizar animación completa"],
    competencias: ["Aplicar principios de animación", "Animar personajes 2D y 3D", "Renderizar escenas animadas"],
    duracion: "6-8 semanas",
    proyecto: "Animación corta 2D o 3D con modelado, rigging, animación y renderizado completo.",
    bibliografía: ["Williams (2012) The Animator's Survival Kit", "Lasseter (1987) Principles of Traditional Animation", "Osipa (2013) Stop Staring"],
    departamento: "DIG-ANIM",
    descripcionDept: "Animación 2D y 3D",
  },
  "dig-004": {
    prerrequisitos: ["DIG-001 (obligatorio)", "DIG-002 (recomendado)"],
    objetivos: ["Entender física del sonido", "Grabar y editar audio", "Crear efectos de sonido (Foley)", "Mezclar y masterizar audio"],
    competencias: ["Grabar audio con micrófonos adecuados", "Editar y limpiar audio", "Crear efectos de sonido para medios"],
    duracion: "6-8 semanas",
    proyecto: "Diseño sonoro completo de una escena con grabación, edición, efectos y mezcla.",
    bibliografía: ["Viers (2008) The Sound Effects Bible", "Kenny (2016) Designing Sound", "Bezier (2019) Audio Production"],
    departamento: "DIG-SONIDO",
    descripcionDept: "Diseño de Sonido",
  },
  "dig-005": {
    prerrequisitos: ["DIG-001 (obligatorio)", "DIG-002 (obligatorio)"],
    objetivos: ["Dominar fundamentos de motion graphics", "Aplicar tipografía cinética", "Crear efectos visuales básicos", "Producir pieza de motion graphics"],
    competencias: ["Crear gráficos en movimiento", "Animar tipografía y texto", "Aplicar efectos visuales y composición"],
    duracion: "6-8 semanas",
    proyecto: "Pieza de motion graphics con tipografía cinética, efectos visuales y composición.",
    bibliografía: ["Ang (2015) Motion Graphic Design", "Austin (2010) Motion Graphics", "Copeland (2014) The Motion Graphics Handbook"],
    departamento: "DIG-MOTION",
    descripcionDept: "Gráficos en Movimiento (Motion Graphics)",
  },
  "dig-006": {
    prerrequisitos: ["DIG-003 (obligatorio)", "DIG-005 (recomendado)"],
    objetivos: ["Crear arte conceptual para videojuegos", "Modelar y texturizar activos 3D de bajo polígono", "Diseñar entornos y personajes para juegos", "Integrar activos en motores de juego"],
    competencias: ["Crear arte conceptual para juegos", "Modelar activos 3D para videojuegos", "Diseñar entornos y personajes de juego"],
    duracion: "6-8 semanas",
    proyecto: "Activo completo para videojuego con modelo 3D, texturas y preparación para motor de juego.",
    bibliografía: ["Kennedy (2019) Game Art", "Shamos (2018) Game Art", "Van Slyke (2017) Game Art"],
    departamento: "DIG-GAMES",
    descripcionDept: "Arte para Videojuegos",
  },
  "dig-007": {
    prerrequisitos: ["DIG-001 (obligatorio)", "DIG-002 (recomendado)"],
    objetivos: ["Dominar fotografía digital", "Aplicar composición e iluminación", "Editar y retocar imágenes digitales", "Crear portafolio fotográfico"],
    competencias: ["Tomar fotografías con cámara digital", "Editar y retocar imágenes digitales", "Curaduría y portafolio fotográfico"],
    duracion: "6-8 semanas",
    proyecto: "Portafolio fotográfico digital con imágenes editadas, retocadas y curadas.",
    bibliografía: ["London (2019) Photography", "Langford (2015) Basic Photography", "Freeman (2018) The Photographer's Eye"],
    departamento: "DIG-FOTO",
    descripcionDept: "Fotografía Digital y Edición",
  },
  "dig-008": {
    prerrequisitos: ["DIG-003 (obligatorio)", "DIG-005 (obligatorio)"],
    objetivos: ["Entender fundamentos de RV y RA", "Diseñar experiencias inmersivas", "Crear contenido 3D optimizado para inmersión", "Desarrollar proyecto inmersivo"],
    competencias: ["Diseñar interacción en RV/RA", "Crear contenido 3D para inmersión", "Desarrollar experiencias de realidad virtual/aumentada"],
    duracion: "6-8 semanas",
    proyecto: "Experiencia inmersiva de realidad virtual o aumentada con interacción y contenido 3D.",
    bibliografía: ["LaValle (2019) Virtual Reality", "Craig (2013) Understanding Augmented Reality", "Roth (2020) Extended Reality"],
    departamento: "DIG-RVRA",
    descripcionDept: "Realidad Virtual y Aumentada",
  },
  "dig-009": {
    prerrequisitos: ["DIG-002 (obligatorio)", "DIG-004 (recomendado)", "DIG-006 (recomendado)"],
    objetivos: ["Desarrollar proyecto multimedia completo", "Integrar video, audio, animación y gráficos", "Distribuir en plataformas digitales", "Presentar proyecto multimedia"],
    competencias: ["Desarrollar proyectos multimedia integrados", "Integrar múltiples formatos de contenido", "Distribuir contenido en plataformas digitales"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto multimedia integrador con video, audio, animación, gráficos y distribución digital.",
    bibliografía: ["Manovich (2013) Software Takes Command", "Paul (2015) Digital Art", "Lister (2018) New Media"],
    departamento: "DIG-PROY",
    descripcionDept: "Proyecto Multimedia Integrador",
  },
  "dig-010": {
    prerrequisitos: ["DIG-009 (obligatorio)"],
    objetivos: ["Realizar investigación artística de nivel superior", "Producir tesis de arte digital", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular problema de investigación artística", "Producir obra de nivel tesis", "Defender trabajo de investigación artística"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de arte digital con creación artística, análisis, memoria y defensa pública.",
    bibliografía: ["Creswell (2014) Research Design", "Sullivan (2010) Art Practice as Research", "Barrett (2012] Criticizing Art"],
    departamento: "DIG-TESIS",
    descripcionDept: "Tesis de Arte Digital"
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

  const md = `# COURSE_DIG-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "DIG-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_DIG-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de arte digital, multimedia y diseño\n` +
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

  const fileName = `COURSE_DIG-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas DIG generadas`);



