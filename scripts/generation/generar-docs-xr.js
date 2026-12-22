// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para XR
// Lee definicion-cursos-xr.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-xr.js");

const infoExtra = {
  "xr-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de XR", "Diferenciar VR, AR y MR", "Identificar hardware y software XR", "Crear una escena XR básica"],
    competencias: ["Describir conceptos de Realidad Extendida", "Identificar componentes de hardware XR", "Desarrollar una primera escena inmersiva"],
    duracion: "6-8 semanas",
    proyecto: "Primera experiencia inmersiva con un entorno 3D básico en motor XR.",
    bibliografia: ["LaValle (2019) Virtual Reality", "Craig (2013) Understanding Augmented Reality", "Parisi (2016) Learning Virtual Reality"],
    departamento: "XR-FUND",
    descripcionDept: "Fundamentos de Realidad Extendida",
  },
  "xr-002": {
    prerrequisitos: ["XR-001 (recomendado)"],
    objetivos: ["Configurar proyectos XR en Unity", "Implementar interacción con controladores", "Crear UI en espacio 3D", "Publicar para visores VR"],
    competencias: ["Configurar XR Interaction Toolkit", "Implementar grab y teletransporte", "Diseñar interfaces en 3D", "Hacer build para Meta Quest"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación VR interactiva con objetos manipulables y UI en espacio 3D.",
    bibliografia: ["Unity (2023) Unity XR Documentation", "Parmigiani (2021) Unity Virtual Reality Projects", "Linowes (2020) Unity 2020 Virtual Reality Projects"],
    departamento: "XR-UNITY",
    descripcionDept: "Desarrollo con Unity para XR",
  },
  "xr-003": {
    prerrequisitos: ["XR-001 (obligatorio)", "XR-002 (recomendado)"],
    objetivos: ["Configurar AR Foundation", "Detectar planos y seguir imágenes", "Colocar objetos en el mundo real", "Desarrollar para iOS y Android"],
    competencias: ["Configurar AR Foundation en Unity", "Implementar detección de planos", "Usar anclados espaciales", "Desplegar aplicaciones AR móviles"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación de realidad aumentada móvil con colocación de objetos y anclados espaciales.",
    bibliografía: ["Unity (2023) AR Foundation Documentation", "Pangilinan (2019) Creating Augmented and Virtual Realities", "Pimentel (2021) Augmented Reality with Unity"],
    departamento: "XR-AR",
    descripcionDept: "Realidad Aumentada con AR Foundation",
  },
  "xr-004": {
    prerrequisitos: ["XR-001 (obligatorio)"],
    objetivos: ["Usar la API WebXR", "Crear escenas 3D con Three.js", "Desarrollar con A-Frame", "Desplegar experiencias web XR"],
    competencias: ["Implementar sesiones WebXR", "Crear geometrías y materiales 3D", "Desarrollar experiencias declarativas con A-Frame", "Alojado experiencias web XR"],
    duracion: "6-8 semanas",
    proyecto: "Experiencia de realidad virtual en el navegador con WebXR y Three.js.",
    bibliografía: ["Marelli (2021) WebXR Device API", "Dirksen (2020) Learning Three.js", "Bell (2016) A-Frame Web VR"],
    departamento: "XR-WEB",
    descripcionDept: "WebXR y Experiencias Inmersivas en la Web",
  },
  "xr-005": {
    prerrequisitos: ["XR-001 (obligatorio)", "XR-002 (recomendado)"],
    objetivos: ["Aplicar principios de diseño inmersivo", "Diseñar interacción natural", "Implementar sonido espacial", "Garantizar accesibilidad en XR"],
    competencias: ["Diseñar experiencias cómodas e inmersivas", "Implementar gestos y comandos de voz", "Diseñar audio 3D en XR", "Realizar pruebas de usabilidad inmersiva"],
    duracion: "6-8 semanas",
    proyecto: "Experiencia XR con diseño UX inmersivo completo, interacción natural y sonido espacial.",
    bibliografía: ["Norman (2013) The Design of Everyday Things", "Lambert (2021) Designing Immersive Experiences", "Bailenson (2018) Experience on Demand"],
    departamento: "XR-UX",
    descripcionDept: "Diseño de Experiencias Inmersivas",
  },
  "xr-006": {
    prerrequisitos: ["XR-001 (obligatorio)", "XR-002 (obligatorio)", "XR-004 (recomendado)"],
    objetivos: ["Mapear espacios reales", "Implementar oclusión virtual-real", "Desarrollar para HoloLens y Magic Leap", "Crear experiencias multiusuario MR"],
    competencias: ["Implementar mapeo espacial", "Crear anclados espaciales persistentes", "Desarrollar para dispositivos de realidad mixta", "Construir experiencias colaborativas MR"],
    duracion: "8-10 semanas",
    proyecto: "Experiencia de realidad mixta con mapeo espacial y colaboración multiusuario.",
    bibliografía: ["Murphy (2020) Microsoft HoloLens Development", "Luckey (2021) Mixed Reality Development", "Vangelis (2019) Spatial Computing"],
    departamento: "XR-MR",
    descripcionDept: "Realidad Mixta y Entornos Híbridos",
  },
  "xr-007": {
    prerrequisitos: ["XR-001 (obligatorio)", "XR-002 (obligatorio)"],
    objetivos: ["Crear simuladores industriales", "Desarrollar entrenamiento médico", "Simular procedimientos de emergencia", "Evaluar riesgos inmersivamente"],
    competencias: ["Diseñar simulaciones de entrenamiento", "Crear simulaciones médicas inmersivas", "Desarrollar escenarios de seguridad laboral", "Medir métricas de desempeño"],
    duracion: "6-8 semanas",
    proyecto: "Simulador de entrenamiento inmersivo para un procedimiento industrial o médico.",
    bibliografía: ["Partridge (2018) Virtual Reality Training", "Graaff (2020) VR in Medical Training", "Salzman (1999) Virtual Reality for Training"],
    departamento: "XR-SIM",
    descripcionDept: "Simulación y Entrenamiento con XR",
  },
  "xr-008": {
    prerrequisitos: ["XR-001 (obligatorio)", "XR-005 (recomendado)"],
    objetivos: ["Crear narrativa inmersiva", "Desarrollar arte digital en 3D", "Curar exposiciones virtuales", "Producir experiencias artísticas XR"],
    competencias: ["Escribir narrativa para realidad virtual", "Crear esculturas y pinturas inmersivas", "Diseñar galerías de arte virtuales", "Desarrollar proyectos artísticos XR completos"],
    duracion: "8-10 semanas",
    proyecto: "Obra de arte inmersiva y exposición virtual con experiencia multiusuario.",
    bibliografía: ["Rheingold (1991) Virtual Reality", "Manuel (2018) Art and Virtual Reality", "Freda (2020) Immersive Art and Technology"],
    departamento: "XR-ART",
    descripcionDept: "Arte y Narrativa Inmersiva",
  },
  "xr-009": {
    prerrequisitos: ["XR-002 (obligatorio)", "XR-004 (recomendado)"],
    objetivos: ["Optimizar latencia y tasa de frames", "Reducir polígonos y comprimir texturas", "Optimizar para visores autónomos", "Desplegar builds optimizadas"],
    competencias: ["Medir y optimizar rendimiento XR", "Aplicar LOD y culling a modelos 3D", "Gestionar memoria en dispositivos autónomos", "Distribuir experiencias XR optimizadas"],
    duracion: "6-8 semanas",
    proyecto: "Experiencia XR optimizada para visores autónomos (Quest/Pico) con métricas de rendimiento.",
    bibliografía: ["Micheli (2021) VR Performance Optimization", "Hoffman (2020) Optimization for Standalone VR", "Nvidia (2022) VRWorks Best Practices"],
    departamento: "XR-PERF",
    descripcionDept: "Optimización y Rendimiento XR",
  },
  "xr-010": {
    prerrequisitos: ["XR-001 (obligatorio)", "XR-002 (obligatorio)", "XR-005 (obligatorio)", "XR-009 (recomendado)"],
    objetivos: ["Definir proyecto XR integral", "Diseñar y prototipar interacciones", "Desarrollar experiencia inmersiva completa", "Lanzar y documentar proyecto final"],
    competencias: ["Gestionar un proyecto XR de principio a fin", "Integrar múltiples técnicas XR", "Realizar pruebas con usuarios", "Elaborar documentación y presentación final"],
    duracion: "10-12 semanas",
    proyecto: "Proyecto integral de realidad extendida con concepto, diseño, desarrollo, pruebas y lanzamiento completo.",
    bibliografía: ["Mitchell (2015) The ESRI Guide to GIS Analysis", "Longley (2015) GIS and Science", "Parisi (2016) Learning Virtual Reality"],
    departamento: "XR-PROY",
    descripcionDept: "Proyecto de Realidad Extendida"
  }
};

// ------------------------------------------------------------
// Genera una ficha académica COURSE_*.md con 17 campos
// ------------------------------------------------------------
function generarFicha(curso) {
  const extra = infoExtra[curso.id] || {};
  const modulosLecciones = curso.modulos.map(function (m, mi) {
    var les = m.lecciones.map(function (l, li) {
      return "- " + l.titulo + " (`" + l.archivo + "`)";
    }).join("\n");
    return "### Módulo " + (mi + 1) + ": " + m.titulo + "\n" + les;
  }).join("\n\n");

  const totalLecciones = curso.modulos.reduce(function (sum, m) { return sum + m.lecciones.length; }, 0);

  return `# ${curso.titulo}\n\n` +
  `**ID:** ${curso.cursoId}\n` +
  `**Facultad:** ${curso.facultad}\n` +
  `**Departamento:** ${extra.departamento || "N/A"}\n` +
  `**Descripción del Departamento:** ${extra.descripcionDept || curso.titulo}\n` +
  `**Nivel:** ${curso.nivel}\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
  `**URL:** content/facultades/realidad-extendida-e-inmersiva/cursos/${curso.cursoId}/index.html\n` +
  `**Ficha académica:** docs/COURSE_${curso.facultad}-${curso.cursoId.split("-")[1]}.md\n` +
  `**Fecha de creación:** ${new Date().toISOString().split("T")[0]}\n\n` +
  `---\n\n` +
  `## Descripción\n\n${curso.descripcion}\n\n` +
  `---\n\n` +
  `## Prerrequisitos\n\n` + (extra.prerrequisitos ? extra.prerrequisitos.map(function (p) { return "- " + p; }).join("\n") : "- Ninguno") + `\n\n` +
  `---\n\n` +
  `## Objetivos de Aprendizaje\n\n` + (extra.objetivos ? extra.objetivos.map(function (o) { return "- " + o; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Competencias\n\n` + (extra.competencias ? extra.competencias.map(function (c) { return "- " + c; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Audiencia\n\nEstudiantes de ${curso.nivel} interesados en ${curso.titulo.toLowerCase()}.\n\n` +
  `---\n\n` +
  `## Módulos y Lecciones (${totalLecciones} lecciones)\n\n${modulosLecciones}\n\n` +
  `---\n\n` +
  `## Proyecto Final\n\n${extra.proyecto || "Proyecto integrador del curso."}\n\n` +
  `---\n\n` +
  `## Bibliografía\n\n` + (extra.bibliografia ? extra.bibliografia.map(function (b) { return "- " + b; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Checklist de Publicación (13 ítems)\n\n` +
  `- [ ] Ficha académica completa (17 campos)\n` +
  `- [ ] Prerrequisitos definidos\n` +
  `- [ ] Objetivos de aprendizaje claros\n` +
  `- [ ] Competencias identificadas\n` +
  `- [ ] Módulos con lecciones estructuradas\n` +
  `- [ ] Lecciones con 13 bloques COURSE_STANDARD\n` +
  `- [ ] 5 tipos de evaluación definidos\n` +
  `- [ ] Proyecto final especificado\n` +
  `- [ ] Bibliografía incluida\n` +
  `- [ ] Estados de progreso del estudiante\n` +
  `- [ ] Control de versiones\n` +
  `- [ ] Revisor asignado\n` +
  `- [ ] Última revisión documentada\n\n` +
  `---\n\n` +
  `## 5 Tipos de Evaluación\n\n` +
  `1. **Diagnóstica:** Evaluación inicial de conocimientos previos.\n` +
  `2. **Formativa:** Evaluación continua durante cada módulo.\n` +
  `3. **Sumativa:** Evaluación final de cada módulo.\n` +
  `4. **Autoevaluación:** Reflexión del estudiante sobre su aprendizaje.\n` +
  `5. **Proyecto:** Evaluación del proyecto final integrador.\n\n` +
  `---\n\n` +
  `## Control de Versiones\n\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Revisor:** Pendiente\n` +
  `**Última revisión:** Pendiente\n`;
}

// ------------------------------------------------------------
// Genera todo
// ------------------------------------------------------------
function generarTodo() {
  var docsDir = path.join(__dirname, "..", "docs");
  cursos.forEach(function (curso) {
    var nombreArchivo = "COURSE_" + curso.facultad + "-" + curso.cursoId.split("-")[1] + ".md";
    var contenido = generarFicha(curso);
    fs.writeFileSync(path.join(docsDir, nombreArchivo), contenido, "utf8");
    console.log("Generado: " + nombreArchivo);
  });
  console.log("Total: " + cursos.length + " fichas académicas generadas en docs/");
}

generarTodo();




