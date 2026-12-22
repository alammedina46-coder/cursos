// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para ANT
// Lee definicion-cursos-ant.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-ant.js");

const infoExtra = {
  "ant-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de la antropología", "Identificar las cuatro ramas de la antropología", "Aplicar el concepto de cultura", "Realizar observación participante básica"],
    competencias: ["Describir el concepto de cultura", "Identificar diversidad cultural", "Aplicar métodos etnográficos introductorios"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de antropología con descripción de una práctica cultural local.",
    bibliografia: ["Kottak (2019) Antropología: Apreciando la Diversidad Humana", "Monaghan (2000) Social and Cultural Anthropology", "Eriksen (2010) Small Places, Large Issues"],
    departamento: "ANT-FUND",
    descripcionDept: "Fundamentos de Antropología",
  },
  "ant-002": {
    prerrequisitos: ["ANT-001 (recomendado)"],
    objetivos: ["Analizar sistemas de parentesco", "Comprender organización social", "Estudiar religión y simbolismo", "Expresiones artísticas culturales"],
    competencias: ["Aplicar análisis de parentesco", "Identificar estructuras sociales", "Interpretar rituales y ceremonias"],
    duracion: "6-8 semanas",
    proyecto: "Etnografía corta de una comunidad local con énfasis en parentesco y organización social.",
    bibliografia: ["Fortes (1969) Kinship and the Social Order", "Levi-Strauss (1969) The Elementary Structures of Kinship", "Geertz (1973) The Interpretation of Cultures"],
    departamento: "ANT-CULT",
    descripcionDept: "Antropología Cultural",
  },
  "ant-003": {
    prerrequisitos: ["ANT-001 (obligatorio)"],
    objetivos: ["Estudiar evolución humana", "Analizar genética de poblaciones", "Aplicar osteología forense", "Conocer primatología"],
    competencias: ["Identificar restos óseos humanos", "Analizar variabilidad genética", "Estudiar primates no humanos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis osteológico de una colección comparativa con informe de identificación.",
    bibliografia: ["Larsen (2015) Essentials of Physical Anthropology", "Jurmain (2018) Introduction to Physical Anthropology", "White (2012) Human Osteology"],
    departamento: "ANT-FIS",
    descripcionDept: "Antropología Física y Evolución Humana",
  },
  "ant-004": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-003 (recomendado)"],
    objetivos: ["Ejecutar métodos arqueológicos", "Aplicar técnicas de datación", "Gestionar patrimonio cultural", "Conservar sitios arqueológicos"],
    competencias: ["Realizar prospección y excavación", "Aplicar métodos de datación", "Gestionar patrimonio cultural"],
    duracion: "6-8 semanas",
    proyecto: "Informe arqueológico de un sitio local con análisis de materiales y plan de conservación.",
    bibliografia: ["Renfrew (2018) Archaeology: Theories, Methods, and Practice", "Fagan (2016) Archaeology: A Brief Introduction", "Hodder (2012) Archaeological Theory Today"],
    departamento: "ANT-ARQ",
    descripcionDept: "Arqueología y Patrimonio Cultural",
  },
  "ant-005": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-002 (recomendado)"],
    objetivos: ["Aplicar antropología en desarrollo", "Analizar salud y medicina", "Estudiar migración y conflicto", "Diseñar políticas públicas culturales"],
    competencias: ["Diseñar proyectos de desarrollo", "Analizar sistemas de salud", "Diseñar políticas culturales"],
    duracion: "6-8 semanas",
    proyecto: "Propuesta de intervención antropológica para un problema de desarrollo en una comunidad.",
    bibliografia: ["Cowen (2010) Development Anthropology", "Wiley (2016) Anthropology of Development", "Gibson (2014) Anthropology and Development"],
    departamento: "ANT-APL",
    descripcionDept: "Antropología Aplicada y Desarrollo",
  },
  "ant-006": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-002 (recomendado)"],
    objetivos: ["Estudiar lenguaje y pensamiento", "Analizar diversidad lingüística", "Estudiar lenguaje y poder", "Revitalizar lenguas en peligro"],
    competencias: ["Aplicar antropología lingüística", "Analizar políticas lingüísticas", "Diseñar programas de revitalización"],
    duracion: "6-8 semanas",
    proyecto: "Estudio sociolingüístico de una comunidad con análisis de prácticas del habla.",
    bibliografia: ["Duranti (1997) Linguistic Anthropology", "Agha (2007) Language and Social Relations", "Gumperz (1982) Discourse Strategies"],
    departamento: "ANT-LING",
    descripcionDept: "Lenguaje y Cultura",
  },
  "ant-007": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-002 (obligatorio)", "ANT-005 (recomendado)"],
    objetivos: ["Analizar ciudad como espacio cultural", "Estudiar informalidad urbana", "Analizar gentrificación", "Identificar subculturas urbanas"],
    competencias: ["Realizar etnografía urbana", "Analizar procesos de gentrificación", "Estudiar culturas urbanas"],
    duracion: "6-8 semanas",
    proyecto: "Etnografía urbana de un barrio con análisis de informalidad y dinámicas de desplazamiento.",
    bibliografía: ["Low (2000) On the Plaza", "Stack (1974) All Our Kin", "Hannerz (1980) Exploring the City"],
    departamento: "ANT-URB",
    descripcionDept: "Antropología Urbana",
  },
  "ant-008": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-002 (obligatorio)"],
    objetivos: ["Estudiar cultura alimentaria", "Analizar producción y consumo", "Examinar comida e identidad", "Analizar sistemas alimentarios"],
    competencias: ["Aplicar antropología de la alimentación", "Analizar sistemas alimentarios", "Estudiar identidad a través de la comida"],
    duracion: "6-8 semanas",
    proyecto: "Estudio etnográfico de prácticas alimentarias en una comunidad con análisis de identidad.",
    bibliografía: ["Mintz (1996) Sweetness and Power", "Counihan (1999) The Anthropology of Food and Body", "Watson (2006) The Anthropology of Food"],
    departamento: "ANT-ALIM",
    descripcionDept: "Antropología del Alimento",
  },
  "ant-009": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-002 (obligatorio)", "ANT-005 (recomendado)"],
    objetivos: ["Estudiar medios y cultura", "Analizar cultura digital", "Examinar tecnología y sociedad", "Proyectar sociedades digitales futuras"],
    competencias: ["Aplicar antropología de los medios", "Analizar comunidades en línea", "Estudiar tecnologías emergentes"],
    duracion: "6-8 semanas",
    proyecto: "Etnografía digital de una comunidad en línea con análisis de prácticas comunicativas.",
    bibliografía: ["Miller (2011) The Internet: An Ethnographic Approach", "boyd (2014) It's Complicated", "Ginsburg (2002) Media Worlds"],
    departamento: "ANT-MED",
    descripcionDept: "Antropología de los Medios y Tecnología",
  },
  "ant-010": {
    prerrequisitos: ["ANT-001 (obligatorio)", "ANT-002 (obligatorio)", "ANT-003 (obligatorio)", "ANT-005 (obligatorio)", "ANT-009 (recomendado)"],
    objetivos: ["Definir problema de investigación antropológica", "Realizar trabajo de campo etnográfico", "Analizar datos etnográficos", "Presentar informe etnográfico"],
    competencias: ["Diseñar investigación antropológica", "Conducir trabajo de campo", "Elaborar informe etnográfico"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto de investigación antropológica completo con trabajo de campo, análisis y presentación de resultados.",
    bibliografía: ["Hammersley (2007) Ethnography: Principles in Practice", "Spradley (1980) Participant Observation", "Agar (1980) The Professional Stranger"],
    departamento: "ANT-PROY",
    descripcionDept: "Proyecto de Investigación Antropológica"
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
  `**URL:** content/facultades/antropologia-y-ciencias-sociales-aplicadas/cursos/${curso.cursoId}/index.html\n` +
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



