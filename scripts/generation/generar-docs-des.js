// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para DES
// Lee definicion-cursos-des.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-des.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "des-004": {
    prerrequisitos: ["DES-002 (obligatorio)", "DES-003 (obligatorio)"],
    objetivos: ["Diseñar piezas gráficas", "Crear logos básicos", "Aplicar composición", "Usar herramientas de diseño gráfico"],
    competencias: ["Crear piezas gráficas efectivas", "Desarrollar identidades visuales simples", "Usar software de diseño"],
    duracion: "4-6 semanas",
    proyecto: "Identidad visual para un emprendimiento — logo, tarjeta de presentación y piezas gráficas básicas.",
    bibliografia: ["Samara (2015) Design Elements", "Lupton (2010) Graphic Design: The New Basics"],
    departamento: "DES-GRA",
    descripcionDept: "Diseño Gráfico",
  },
  "des-005": {
    prerrequisitos: ["DES-004 (obligatorio)"],
    objetivos: ["Diseñar publicaciones", "Usar cuadrículas", "Aplicar tipografía editorial", "Gestionar flujo editorial", "Preparar archivos para impresión"],
    competencias: ["Diseñar libros y revistas", "Crear sistemas de página", "Preparar archivos para imprenta"],
    duracion: "4-6 semanas",
    proyecto: "Diseño de una revista — maquetación completa de una publicación periódica con múltiples secciones.",
    bibliografia: ["Samara (2016) Typography Workbook", "McCrae (2011) Book Design"],
    departamento: "DES-EDI",
    descripcionDept: "Diseño Editorial",
  },
  "des-006": {
    prerrequisitos: ["DES-004 (obligatorio)"],
    objetivos: ["Desarrollar identidades de marca", "Crear manuales de marca", "Diseñar sistemas visuales", "Gestionar aplicaciones de marca"],
    competencias: ["Crear marcas completas", "Desarrollar sistemas visuales coherentes", "Documentar uso de marca"],
    duracion: "4-6 semanas",
    proyecto: "Manual de marca completo — identidad visual con manual de uso y aplicaciones.",
    bibliografia: ["Wheeler (2017) Designing Brand Identity", "Airey (2015) Logo Design Love"],
    departamento: "DES-IDV",
    descripcionDept: "Identidad Visual",
  },
  "des-007": {
    prerrequisitos: ["SWE-FRO-002 (obligatorio)"],
    objetivos: ["Diseñar interfaces web", "Crear wireframes y mockups", "Aplicar usabilidad web", "Diseñar responsivamente", "Usar herramientas de diseño web"],
    competencias: ["Diseñar sitios web funcionales y estéticos", "Crear prototipos de interfaz", "Asegurar usabilidad web"],
    duracion: "4-6 semanas",
    proyecto: "Diseño de un sitio web completo — wireframes, mockups y prototipo navegable de un sitio web.",
    bibliografia: ["Krug (2014) Don't Make Me Think", "Nielsen (2000) Designing Web Usability"],
    departamento: "DES-WEB",
    descripcionDept: "Diseño Web",
  },
  "des-008": {
    prerrequisitos: ["DES-007 (obligatorio)", "LRN-STU-001 (recomendado)"],
    objetivos: ["Entender UX y UI", "Investigar usuarios", "Crear personas y journey maps", "Hacer pruebas de usabilidad", "Diseñar interacciones", "Estructurar información"],
    competencias: ["Diseñar experiencias de usuario", "Investigar necesidades de usuarios", "Crear prototipos centrados en el usuario"],
    duracion: "6-8 semanas",
    proyecto: "Proyecto UX completo — investigación, diseño y pruebas de usabilidad de una aplicación o sitio web.",
    bibliografia: ["Norman (2013) The Design of Everyday Things", "Garrett (2011) The Elements of User Experience"],
    departamento: "DES-UX",
    descripcionDept: "UX/UI",
  },
  "des-009": {
    prerrequisitos: ["DES-008 (obligatorio)"],
    objetivos: ["Diseñar sistemas de interfaz", "Crear bibliotecas de componentes", "Desarrollar guías de estilo", "Aplicar patrones de interacción", "Diseñar microinteracciones"],
    competencias: ["Crear sistemas de diseño", "Desarrollar componentes reutilizables", "Documentar guías de estilo"],
    duracion: "4-6 semanas",
    proyecto: "Sistema de diseño para una aplicación — biblioteca de componentes y guía de estilo completa.",
    bibliografia: ["Alla (2019) Atomic Design", "Kaindl (2020) Design Systems"],
    departamento: "DES-UI",
    descripcionDept: "Diseño de Interfaces",
  },
  "des-010": {
    prerrequisitos: ["DES-008 (obligatorio)"],
    objetivos: ["Usar Figma para diseñar interfaces", "Crear componentes y variantes", "Aplicar auto-layout", "Prototipar", "Hacer handoff a desarrollo"],
    competencias: ["Diseñar interfaces en Figma", "Crear sistemas de componentes", "Colaborar en tiempo real", "Entregar diseños a desarrolladores"],
    duracion: "2-3 semanas",
    proyecto: "Prototipo de aplicación en Figma — diseño completo con prototipo navegable y handoff.",
    bibliografia: ["McGaw (2020) Figma for UI Designers", "Figma (2023) Figma Help Center"],
    departamento: "DES-FIG",
    descripcionDept: "Figma",
  },
  "des-011": {
    prerrequisitos: ["DES-008 (obligatorio)"],
    objetivos: ["Conducir investigación de usuarios", "Hacer entrevistas y encuestas", "Hacer pruebas de usabilidad", "Analizar datos cualitativos", "Reportar hallazgos"],
    competencias: ["Investigar necesidades de usuarios", "Recolectar insights cualitativos", "Comunicar resultados de investigación"],
    duracion: "4-6 semanas",
    proyecto: "Informe de investigación de usuarios — estudio completo con método, hallazgos y recomendaciones de diseño.",
    bibliografia: ["Goodman (2012) Observing the User Experience", "Kuniavsky (2003) Observing the User Experience"],
    departamento: "DES-INV",
    descripcionDept: "Investigación de Usuarios",
  },
  "des-012": {
    prerrequisitos: ["DES-011 (obligatorio)"],
    objetivos: ["Diseñar productos digitales", "Aplicar diseño centrado en el usuario", "Validar conceptos", "Crear prototipos", "Planificar lanzamiento"],
    competencias: ["Diseñar productos digitales completos", "Validar ideas con usuarios", "Crear prototipos de diferentes fidelidades"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un producto digital — desde investigación hasta prototipo de alta fidelidad y plan de lanzamiento.",
    bibliografia: ["Cagan (2018) Inspired", "Olson (2015) The Lean Product Playbook"],
    departamento: "DES-PRO",
    descripcionDept: "Diseño de Productos",
  },
  "des-013": {
    prerrequisitos: ["DES-009 (obligatorio)", "DES-012 (obligatorio)"],
    objetivos: ["Crear sistemas de diseño", "Gobernar sistemas de diseño", "Documentar sistemas", "Adoptar sistemas en organizaciones", "Diseñar a escala"],
    competencias: ["Construir sistemas de diseño organizacionales", "Documentar y mantener sistemas de diseño", "Escalar diseño en equipos grandes"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de diseño organizacional — documento completo con componentes, patrones y gobernanza.",
    bibliografia: ["Alla (2019) Atomic Design", "Kaindl (2020) Design Systems"],
    departamento: "DES-SIS",
    descripcionDept: "Sistemas de Diseño",
  },
  "des-014": {
    prerrequisitos: ["DES-008 (obligatorio)"],
    objetivos: ["Aplicar WCAG", "Diseñar de forma inclusiva", "Asegurar navegación por teclado", "Usar contraste adecuado", "Crear formularios accesibles"],
    competencias: ["Diseñar productos accesibles", "Evaluar accesibilidad de diseños", "Cumplir estándares de accesibilidad"],
    duracion: "3-4 semanas",
    proyecto: "Auditoría de accesibilidad de un sitio web — evaluación completa con recomendaciones de mejora.",
    bibliografia: ["Horton (2018) Web Accessibility", "Lawson (2017) Designing for Accessibility"],
    departamento: "DES-ACC",
    descripcionDept: "Diseño Accesible",
  },
  "des-016": {
    prerrequisitos: ["DES-001 (recomendado)"],
    objetivos: ["Dibujar a mano y digitalmente", "Desarrollar estilo personal", "Aplicar composición ilustrativa", "Usar herramientas digitales"],
    competencias: ["Crear ilustraciones originales", "Desarrollar estilo propio", "Usar herramientas de ilustración digital"],
    duracion: "4-6 semanas",
    proyecto: "Serie de ilustraciones para un cuento — conjunto de ilustraciones con estilo coherente para una narrativa.",
    bibliografia: ["Loomis (2011) Figure Drawing for All It's Worth", "Loish (2018) The Art of Loish"],
    departamento: "DES-ILU",
    descripcionDept: "Ilustración",
  },
  "des-017": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Editar videos", "Aplicar cortes y transiciones", "Usar efectos básicos", "Corregir color", "Mezclar audio", "Exportar para plataformas"],
    competencias: ["Producir videos editados", "Crear narrativas visuales con video", "Optimizar videos para distribución"],
    duracion: "3-4 semanas",
    proyecto: "Video promocional corto — video editado de 1-2 minutos con efectos y audio.",
    bibliografia: ["Murch (2001) In the Blink of an Eye", "Dancyger (2018) The Technique of Film and Video Editing"],
    departamento: "DES-VID",
    descripcionDept: "Edición de Video",
  },
  "des-018": {
    prerrequisitos: ["DES-017 (obligatorio)"],
    objetivos: ["Aplicar principios de animación", "Crear animación 2D", "Hacer motion graphics", "Animar personajes simples"],
    competencias: ["Producir animaciones simples", "Crear motion graphics", "Animar personajes básicos"],
    duracion: "4-6 semanas",
    proyecto: "Animación corta de 30 segundos — pieza animada con personajes y motion graphics.",
    bibliografia: ["Williams (2012) The Animator's Survival Kit", "Lasseter (1987) Principles of Traditional Animation Applied to 3D Computer Animation"],
    departamento: "DES-ANI",
    descripcionDept: "Animación",
  },
  "des-019": {
    prerrequisitos: ["DES-001 (obligatorio)"],
    objetivos: ["Modelar objetos 3D", "Aplicar texturas", "Iluminar escenas", "Renderizar", "Preparar modelos para impresión 3D", "Usar herramientas de modelado 3D"],
    competencias: ["Crear modelos 3D", "Texturizar e iluminar escenas", "Renderizar imágenes", "Preparar para impresión 3D"],
    duracion: "6-8 semanas",
    proyecto: "Modelo 3D de un objeto del mundo real — modelo completo con texturas, iluminación y renderizado.",
    bibliografia: ["Blender Foundation (2023) Blender Manual", "Hoschek (1993) Curves and Surfaces for CAGD"],
    departamento: "DES-3D",
    descripcionDept: "Modelado 3D"
  }
};

const DEST_DOCS = path.join(__dirname, "docs");
const DATE = new Date().toISOString().split("T")[0];

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function generarDoc(curso) {
  const extra = infoExtra[curso.id] || {};
  const modulosTexto = curso.modulos.map(function (m, mi) {
    var leccionesTexto = m.lecciones.map(function (l, li) {
      var num = ((mi + 1) * 10 + (li + 1)).toString();
      return "- [" + l.titulo + "] (lección " + num + ")";
    }).join("\n");
    return "### Módulo " + (mi + 1) + ": " + m.titulo + "\n" + leccionesTexto;
  }).join("\n\n");

  const prerrequisitosTexto = Array.isArray(extra.prerrequisitos) && extra.prerrequisitos.length > 0
    ? extra.prerrequisitos.join(", ")
    : "Ninguno";

  const objetivosTexto = Array.isArray(extra.objetivos) && extra.objetivos.length > 0
    ? extra.objetivos.map(function (o) { return "- " + o; }).join("\n")
    : "- (sin objetivos definidos)";

  const competenciasTexto = Array.isArray(extra.competencias) && extra.competencias.length > 0
    ? extra.competencias.map(function (c) { return "- " + c; }).join("\n")
    : "- (sin competencias definidas)";

  const bibliografiaTexto = Array.isArray(extra.bibliografia) && extra.bibliografia.length > 0
    ? extra.bibliografia.map(function (b) { return "- " + b; }).join("\n")
    : "- (sin bibliografía definida)";

  const totalLecciones = curso.modulos.reduce(function (s, m) { return s + m.lecciones.length; }, 0);

  var doc = `# COURSE_${curso.cursoId.replace(/-/g, "_")}.md\n\n`;
  doc += `---\n`;
  doc += `**id:** ${curso.cursoId}\n`;
  doc += `**facultad:** DES — Diseño y Creatividad\n`;
  doc += `**departamento:** ${extra.departamento || "DES-GEN"}\n`;
  doc += `**descripcionDept:** ${extra.descripcionDept || "Diseño"}\n`;
  doc += `**nivel:** ${curso.nivel}\n`;
  doc += `**version:** 1.0.0\n`;
  doc += `**estado:** draft\n`;
  doc += `**duracion:** ${extra.duracion || "4-6 semanas"}\n`;
  doc += `**url:** content/facultades/diseno-y-creatividad/cursos/${curso.cursoId}/\n`;
  doc += `**fichaAcademica:** docs/COURSE_${curso.cursoId.replace(/-/g, "_")}.md\n`;
  doc += `**fechaCreacion:** ${DATE}\n`;
  doc += `---\n\n`;
  doc += `## Descripción\n${curso.descripcion}\n\n`;
  doc += `## Prerrequisitos\n${prerrequisitosTexto}\n\n`;
  doc += `## Objetivos\n${objetivosTexto}\n\n`;
  doc += `## Competencias\n${competenciasTexto}\n\n`;
  doc += `## Audiencia\nEstudiantes de diseño y creatividad interesados en ${curso.titulo.toLowerCase()}.\n\n`;
  doc += `## Duración\n${extra.duracion || "4-6 semanas"}\n\n`;
  doc += `## Módulos y Lecciones (${totalLecciones} lecciones totales)\n\n${modulosTexto}\n\n`;
  doc += `## Proyecto Final\n${extra.proyecto || "Proyecto final del curso."}\n\n`;
  doc += `## Bibliografía\n${bibliografiaTexto}\n\n`;
  doc += `## Checklist de Publicación (13 ítems)\n`;
  doc += `- [ ] Ítem 1: Ficha académica completa\n`;
  doc += `- [ ] Ítem 2: Prerrequisitos definidos\n`;
  doc += `- [ ] Ítem 3: Objetivos de aprendizaje\n`;
  doc += `- [ ] Ítem 4: Competencias desarrolladas\n`;
  doc += `- [ ] Ítem 5: Módulos y lecciones estructurados\n`;
  doc += `- [ ] Ítem 6: Lecciones con 13 bloques (COURSE_STANDARD §5)\n`;
  doc += `- [ ] Ítem 7: Tipos de evaluación definidos (5 tipos)\n`;
  doc += `- [ ] Ítem 8: Proyecto final especificado\n`;
  doc += `- [ ] Ítem 9: Bibliografía incluida\n`;
  doc += `- [ ] Ítem 10: Audiencia identificada\n`;
  doc += `- [ ] Ítem 11: Duración estimada\n`;
  doc += `- [ ] Ítem 12: Control de versiones\n`;
  doc += `- [ ] Ítem 13: ⏳ Pendiente de desarrollo completo de lecciones HTML\n\n`;
  doc += `## Tipos de Evaluación\n`;
  doc += `- Evaluación diagnóstica\n`;
  doc += `- Evaluación formativa\n`;
  doc += `- Evaluación sumativa\n`;
  doc += `- Evaluación autoevaluación\n`;
  doc += `- Evaluación por pares\n\n`;
  doc += `## Control de Versiones\n`;
  doc += `**Versión:** 1.0.0\n`;
  doc += `**Fecha:** ${DATE}\n`;
  doc += `**Cambios:** Versión inicial generada automáticamente.\n`;

  return doc;
}

function main() {
  if (!fs.existsSync(DEST_DOCS)) {
    fs.mkdirSync(DEST_DOCS, { recursive: true });
  }

  var total = 0;
  cursos.forEach(function (curso) {
    var nombreArchivo = "COURSE_" + curso.cursoId.replace(/-/g, "_") + ".md";
    var rutaArchivo = path.join(DEST_DOCS, nombreArchivo);
    var contenido = generarDoc(curso);
    fs.writeFileSync(rutaArchivo, contenido, "utf8");
    total++;
    console.log("Generado: " + nombreArchivo);
  });

  console.log("\nTotal: " + total + " fichas académicas generadas en docs/");
}

main();



