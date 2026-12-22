// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para GIS
// Lee definicion-cursos-gis.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-gis.js");

const infoExtra = {
  "gis-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de SIG", "Identificar datos espaciales vectores y rásteres", "Crear mapas digitales básicos", "Aplicar proyecciones cartográficas"],
    competencias: ["Describir componentes de un SIG", "Identificar tipos de datos espaciales", "Crear mapas con simbología adecuada"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de SIG con creación de un mapa digital básico de una zona local.",
    bibliografia: ["Longley (2015) Sistemas de Información Geográfica y Ciencia", "DeMers (2018) Fundamentos de Sistemas de Información Geográfica", "Bolstad (2019) GIS Fundamentals"],
    departamento: "GIS-FUND",
    descripcionDept: "Fundamentos de SIG",
  },
  "gis-002": {
    prerrequisitos: ["GIS-001 (recomendado)"],
    objetivos: ["Dominar principios cartográficos", "Diseñar mapas efectivos", "Aplicar teoría del color en mapas", "Producir mapas temáticos"],
    competencias: ["Diseñar mapas impresos y digitales", "Aplicar simbología y etiquetado", "Crear mapas temáticos variados"],
    duracion: "6-8 semanas",
    proyecto: "Serie de 5 mapas temáticos de una misma zona con diferentes enfoques cartográficos.",
    bibliografia: ["Slocum (2008) Thematic Cartography and Geovisualization", "Muehrcke (1996) Map Use", "Kraak (2020) Web Cartography"],
    departamento: "GIS-CARTO",
    descripcionDept: "Cartografía y Mapas Digitales",
  },
  "gis-003": {
    prerrequisitos: ["GIS-001 (obligatorio)"],
    objetivos: ["Ejecutar análisis de proximidad", "Realizar superposición de capas", "Analizar redes de transporte", "Modelar aptitud espacial"],
    competencias: ["Aplicar buffer y zonas de influencia", "Realizar uniones e intersecciones espaciales", "Calcular rutas óptimas en redes"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de aptitud para localización de un servicio público usando múltiples capas espaciales.",
    bibliografia: ["Mitchell (2005) The ESRI Guide to GIS Analysis", "Longley (2015) GIS and Science", "O'Sullivan (2010) Geographic Information Analysis"],
    departamento: "GIS-ANAL",
    descripcionDept: "Análisis Espacial y Geoprocesamiento",
  },
  "gis-004": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-003 (recomendado)"],
    objetivos: ["Procesar imágenes satelitales", "Calcular índices espectrales", "Clasificar cobertura terrestre", "Detectar cambios multitemporal"],
    competencias: ["Preprocesar imágenes de satélite", "Aplicar índices de vegetación y agua", "Realizar clasificación supervisada y no supervisada"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de cambio de cobertura terrestre en un área de estudio usando imágenes multitemporales.",
    bibliografia: ["Jensen (2015) Introductory Digital Image Processing", "Campbell (2011) Introduction to Remote Sensing", "Lillesand (2015) Remote Sensing and Image Interpretation"],
    departamento: "GIS-TELED",
    descripcionDept: "Teledetección y Procesamiento de Imágenes",
  },
  "gis-005": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-003 (recomendado)"],
    objetivos: ["Diseñar bases de datos espaciales", "Ejecutar consultas espaciales en SQL", "Optimizar consultas geoespaciales", "Administrar datos geométricos"],
    competencias: ["Crear esquemas de bases de datos espaciales", "Ejecutar consultas con funciones espaciales PostGIS", "Optimizar índices espaciales"],
    duracion: "6-8 semanas",
    proyecto: "Base de datos espacial de una ciudad con consultas de análisis de localización y proximidad.",
    bibliografia: ["Obe (2015) PostGIS in Action", "Sutton (2009) PostGIS Cookbook", "Ramsey (2018) PostGIS: Spatial Database"],
    departamento: "GIS-BDES",
    descripcionDept: "Bases de Datos Espaciales",
  },
  "gis-006": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-003 (recomendado)"],
    objetivos: ["Crear modelos digitales de elevación", "Analizar pendiente y exposición", "Modelar cuencas hidrográficas", "Realizar análisis de visibilidad"],
    competencias: ["Generar DEM y DSM a partir de datos", "Calcular pendiente, exposición y curvatura", "Delinear cuencas y redes de drenaje"],
    duracion: "6-8 semanas",
    proyecto: "Modelado hidrológico de una cuenca con análisis de inundabilidad y líneas de nivel.",
    bibliografia: ["Mitchell (2005) The ESRI Guide to GIS Analysis", "DeMers (2018) Fundamentals of Geographic Information Systems", "Burrough (2015) Principles of Geographical Information Systems"],
    departamento: "GIS-TERRENO",
    descripcionDept: "Modelado del Terreno y Análisis de Elevación",
  },
  "gis-007": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-003 (obligatorio)", "GIS-005 (recomendado)"],
    objetivos: ["Analizar uso del suelo urbano", "Modelar crecimiento urbano", "Planificar infraestructura", "Diseñar desarrollo sostenible"],
    competencias: ["Realizar análisis de accesibilidad urbana", "Proponer zonas y uso del suelo", "Modelar escenarios de desarrollo urbano"],
    duracion: "6-8 semanas",
    proyecto: "Propuesta de planificación urbana para un sector de la ciudad con análisis de uso del suelo e infraestructura.",
    bibliografia: ["Batty (2013) The New Science of Cities", "Calthorpe (2010) Urbanism in the Age of Climate Change", "Talen (2012) Design for Diversity"],
    departamento: "GIS-URB",
    descripcionDept: "GIS para Planificación Urbana",
  },
  "gis-008": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-003 (obligatorio)", "GIS-006 (recomendado)"],
    objetivos: ["Inventariar recursos naturales", "Gestionar áreas protegidas", "Analizar impacto ambiental", "Planificar ordenamiento ambiental"],
    competencias: ["Realizar inventarios de recursos naturales", "Analizar hábitat y biodiversidad", "Evaluar impacto ambiental con SIG"],
    duracion: "6-8 semanas",
    proyecto: "Estudio de impacto ambiental de un proyecto de infraestructura con análisis de áreas sensibles y mitigación.",
    bibliografia: ["Cantor (2005) GIS for Environmental Management", "Jensen (2013) Remote Sensing of the Environment", "Eastman (2012) IDRISI Selva"],
    departamento: "GIS-AMB",
    descripcionDept: "GIS Ambiental y Gestión de Recursos Naturales",
  },
  "gis-009": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-005 (obligatorio)"],
    objetivos: ["Publicar servicios web GIS", "Desarrollar aplicaciones web con Leaflet/Mapbox", "Usar estándares OGC", "Desplegar mapas en la nube"],
    competencias: ["Publicar servicios WMS/WMTS/WFS", "Desarrollar aplicaciones web interactivas con mapas", "Desplegar cartografía en plataformas cloud"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación web SIG completa con mapa interactivo, capas de datos espaciales y herramientas de consulta.",
    bibliografia: ["Griffin (2017) Web Mapping Illustrated", "Mather (2016) Web Mapping and Geospatial Services", "Kraak (2020) Web Cartography"],
    departamento: "GIS-WEB",
    descripcionDept: "Web Mapping y Cartografía en la Nube",
  },
  "gis-010": {
    prerrequisitos: ["GIS-001 (obligatorio)", "GIS-003 (obligatorio)", "GIS-005 (obligatorio)", "GIS-009 (recomendado)"],
    objetivos: ["Definir problema geoespacial complejo", "Recolectar y preparar datos espaciales", "Realizar análisis espacial integral", "Presentar resultados cartográficos"],
    competencias: ["Gestionar un proyecto SIG de principio a fin", "Integrar múltiples técnicas de análisis geoespacial", "Elaborar informe técnico y cartografía final"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integral de SIG con definición de problema, recolección de datos, análisis, cartografía y presentación de resultados.",
    bibliografia: ["Mitchell (2005) The ESRI Guide to GIS Analysis", "Longley (2015) GIS and Science", "DeMers (2018) Fundamentals of Geographic Information Systems"],
    departamento: "GIS-PROY",
    descripcionDept: "Proyecto de SIG Aplicado"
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
  `**URL:** content/facultades/ciencia-de-datos-geoespacial/cursos/${curso.cursoId}/index.html\n` +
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



