// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para ART
// Lee definicion-cursos-art.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-art.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md / propuestas nuevas
const infoExtra = {
  "art-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los elementos básicos del arte y el diseño", "Aplicar principios de composición visual", "Utilizar medios y técnicas básicas de dibujo y pintura", "Desarrollar sensibilidad estética"],
    competencias: ["Analizar obras de arte desde sus elementos formales", "Crear composiciones visuales equilibradas", "Aplicar teoría del color en proyectos"],
    duracion: "4-6 semanas",
    proyecto: "Cuaderno de bocetos y proyecto de composición visual con aplicación de elementos y principios del diseño.",
    bibliografia: ["Itten (1970) El Arte del Color", "Arnheim (1954) Arte y Percepción Visual", "Gombrich (1950) Historia del Arte"],
    departamento: "ART-FUND",
    descripcionDept: "Fundamentos del Arte",
  },
  "art-002": {
    prerrequisitos: ["ART-001 (recomendado)"],
    objetivos: ["Conocer la historia del arte desde la prehistoria hasta hoy", "Identificar movimientos artísticos principales", "Analizar obras de diferentes épocas", "Desarrollar criterio estético histórico"],
    competencias: ["Situar obras en su contexto histórico", "Identificar estilos y movimientos", "Realizar análisis de obra de arte"],
    duracion: "6-8 semanas",
    proyecto: "Ensayo ilustrado sobre un movimiento artístico con análisis de 3 obras representativas.",
    bibliografia: ["Gombrich (1950) Historia del Arte", "Janson (2011) Historia del Arte", "Stokstad (2017) Art History"],
    departamento: "ART-HIST",
    descripcionDept: "Historia del Arte",
  },
  "art-003": {
    prerrequisitos: ["ART-001 (obligatorio)"],
    objetivos: ["Dominar técnicas de dibujo y pintura", "Aplicar perspectiva y proporción", "Trabajar con luz, sombra y volumen", "Desarrollar habilidades en retrato y figura"],
    competencias: ["Dibujar con perspectiva correcta", "Pintar con óleo y acrílico", "Realizar estudios de figura humana"],
    duracion: "6-8 semanas",
    proyecto: "Serie de 5 obras: 3 dibujos y 2 pinturas aplicando técnicas aprendidas.",
    bibliografia: ["Edwards (1999) Dibujar con el Lado Derecho del Cerebro", "Loomis (1943) Dibujo Creativo", "Pipes (2003) Drawing for Designers"],
    departamento: "ART-DIBPINT",
    descripcionDept: "Dibujo y Pintura",
  },
  "art-004": {
    prerrequisitos: ["ART-001 (obligatorio)", "ART-003 (recomendado)"],
    objetivos: ["Conocer materiales y técnicas de escultura", "Aplicar modelado, tallado y ensamblaje", "Crear obras tridimensionales", "Entender el espacio en la escultura"],
    competencias: ["Esculpir en arcilla y yeso", "Tallar en madera o piedra", "Realizar ensamblajes escultóricos"],
    duracion: "6-8 semanas",
    proyecto: "Escultura de pequeño formato en arcilla, yeso o material mixto con memoria descriptiva.",
    bibliografia: ["Rogers (2001) Cerámica y Escultura", "Haskell (1993) Historia de la Escultura", "Chilvers (2004) Diccionario de Arte"],
    departamento: "ART-ESC",
    descripcionDept: "Escultura y Volumen",
  },
  "art-005": {
    prerrequisitos: ["ART-001 (obligatorio)"],
    objetivos: ["Dominar fundamentos de exposición fotográfica", "Aplicar técnicas de iluminación", "Desarrollar ojo compositivo", "Crear portafolio fotográfico"],
    competencias: ["Operar cámara en modo manual", "Realizar retratos y paisajes", "Editar imágenes digitalmente"],
    duracion: "6-8 semanas",
    proyecto: "Portafolio de 10 fotografías artísticas con tema libre y memoria técnica.",
    bibliografia: ["Sontag (1977) Sobre la Fotografía", "Szarkowski (1978) The Photographer's Eye", "London (2018) Photography"],
    departamento: "ART-FOTO",
    descripcionDept: "Fotografía Artística",
  },
  "art-006": {
    prerrequisitos: ["ART-003 (obligatorio)"],
    objetivos: ["Dominar técnicas de ilustración", "Crear narrativas visuales secuenciales", "Diseñar personajes y entornos", "Producir cómics y publicaciones"],
    competencias: ["Ilustrar personajes y escenas", "Crear guiones gráficos", "Dibujar cómics y tiras"],
    duracion: "6-8 semanas",
    proyecto: "Cómics corto de 4-6 páginas con guion, dibujo, entintado y lettering.",
    bibliografia: ["McCloud (1993) Understanding Comics", "Eisner (1985) Comics and Sequential Art", "Lodwick (2010) Illustration"],
    departamento: "ART-ILUS",
    descripcionDept: "Ilustración y Cómics",
  },
  "art-007": {
    prerrequisitos: ["ART-002 (obligatorio)"],
    objetivos: ["Conocer movimientos del arte contemporáneo", "Analizar arte de los años 60 al presente", "Entender performance, instalación y new media", "Situar el arte contemporáneo latinoamericano"],
    competencias: ["Analizar obras contemporáneas", "Identificar corrientes del arte actual", "Realizar crítica de arte contemporáneo"],
    duracion: "6-8 semanas",
    proyecto: "Investigación sobre un artista contemporáneo con análisis de 3 obras clave.",
    bibliografia: ["Cotter (2013) Art Now", "Nicholson (2014) Contemporary Art", "Kester (2004) Conversation Pieces"],
    departamento: "ART-CONT",
    descripcionDept: "Arte Contemporáneo",
  },
  "art-008": {
    prerrequisitos: ["ART-002 (obligatorio)", "ART-007 (recomendado)"],
    objetivos: ["Entender el proceso curatorial", "Organizar exposiciones", "Escribir textos curatoriales", "Gestionar espacios culturales"],
    competencias: ["Curar una exposición grupal", "Montar e iluminar obras", "Redactar proyectos de gestión cultural"],
    duracion: "6-8 semanas",
    proyecto: "Proyecto de exposición grupal: concepto, selección de obras, montaje y textos curatoriales.",
    bibliografia: ["O'Neill (2012) The Culture of Curating", "Wilson (2009) The Curatorial Handbook", "Bal (2006) Mieke Bal on Curating"],
    departamento: "ART-CUR",
    descripcionDept: "Curaduría y Gestión Cultural",
  },
  "art-009": {
    prerrequisitos: ["ART-003 (obligatorio)", "ART-005 (recomendado)", "ART-007 (recomendado)"],
    objetivos: ["Desarrollar un proyecto artístico integral", "Investigar y producir obra de arte", "Documentar el proceso creativo", "Montar y exponer obra públicamente"],
    competencias: ["Desarrollar concepto artístico", "Producir serie de obras relacionadas", "Montar exposición individual"],
    duracion: "8-10 semanas",
    proyecto: "Exposición individual de 5-8 obras con memoria artística y dossier completo.",
    bibliografia: ["Elkins (2005) Why Art Cannot Be Taught", "Bishop (2012) Artificial Hells", "Kester (2011) The One and the Many"],
    departamento: "ART-PROY",
    descripcionDept: "Proyecto de Artes Visuales",
  },
  "art-010": {
    prerrequisitos: ["ART-009 (obligatorio)"],
    objetivos: ["Realizar investigación artística de nivel superior", "Producir obra de tesis coherente", "Redactar memoria de tesis", "Defender el trabajo ante un jurado"],
    competencias: ["Formular pregunta de investigación", "Producir obra de nivel tesis", "Defender trabajo artístico"],
    duracion: "12-16 semanas",
    proyecto: "Tesis de artes: obra de investigación y creación con memoria escrita y defensa pública.",
    bibliografia: ["Sullivan (2005) Art Practice as Research", "Barrett (2000) Criticizing Art", "Efland (2002) Art and Cognition"],
    departamento: "ART-TESIS",
    descripcionDept: "Tesis de Artes"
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

  const md = `# COURSE_ART-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}\n\n` +
    `**ID:** ${curso.cursoId}\n` +
    `**Facultad:** ${curso.facultad}\n` +
    `**Departamento:** ${extra.departamento || "ART-GEN"}\n` +
    `**Descripción del departamento:** ${extra.descripcionDept || curso.titulo}\n` +
    `**Nivel:** ${curso.nivel}\n` +
    `**Versión:** 1.0.0\n` +
    `**Estado:** draft\n` +
    `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
    `**URL:** ${curso.nivel.startsWith("L0") ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html\n` +
    `**Ficha académica:** docs/COURSE_ART-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md\n` +
    `**Fecha de creación:** ${fecha}\n` +
    `**Descripción:** ${curso.descripcion}\n` +
    `**Prerrequisitos:**\n${prerreqTexto}\n` +
    `**Objetivos:**\n${objetivosTexto}\n` +
    `**Competencias:**\n${competenciasTexto}\n` +
    `**Audiencia:** Estudiantes de artes visuales, diseño y creatividad\n` +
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

  const fileName = `COURSE_ART-${curso.id.split("-")[1].toUpperCase().padStart(3, "0")}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, md, "utf8");
  console.log(`✅ Creado: ${fileName}`);
});

console.log(`\n📊 Total: ${cursos.length} fichas ART generadas`);




