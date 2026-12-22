// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para MAR
// Lee definicion-cursos-mar.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-mar.js");

const infoExtra = {
  "mar-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de ciencias marinas", "Identificar océanos y sus propiedades", "Reconocer ecosistemas costeros", "Describir biodiversidad marina básica"],
    competencias: ["Describir componentes del océano", "Identificar tipos de ecosistemas marinos", "Explicar corrientes y mareas"],
    duracion: "6-8 semanas",
    proyecto: "Informe introductorio sobre un ecosistema marino local con observaciones de campo.",
    bibliografia: ["Garrison (2016) Essentials of Oceanography", "Talley (2011) Descriptive Physical Oceanography", "Levinton (2017) Marine Biology"],
    departamento: "MAR-FUND",
    descripcionDept: "Fundamentos de Ciencias Marinas",
  },
  "mar-002": {
    prerrequisitos: ["MAR-001 (recomendado)"],
    objetivos: ["Identificar organismos marinos principales", "Entender redes tróficas marinas", "Diferenciar ecosistemas costeros y oceánicos", "Aplicar conceptos de conservación marina"],
    competencias: ["Clasificar organismos marinos", "Analizar interacciones ecológicas marinas", "Evaluar áreas marinas protegidas"],
    duracion: "6-8 semanas",
    proyecto: "Estudio de biodiversidad de un ecosistema costero con identificación de especies clave.",
    bibliografia: ["Castro (2016) Marine Biology", "Levinton (2017) Marine Biology", "Sumich (2019) Introduction to the Biology of Marine Life"],
    departamento: "MAR-BIO",
    descripcionDept: "Biología Marina y Ecología de Ecosistemas",
  },
  "mar-003": {
    prerrequisitos: ["MAR-001 (obligatorio)"],
    objetivos: ["Entender propiedades físicas y químicas del agua de mar", "Analizar circulación oceánica", "Comprender interacción océano-clima", "Usar instrumentos oceanográficos"],
    competencias: ["Medir salinidad, temperatura y densidad", "Interpretar patrones de circulación oceánica", "Analizar relación océano-atmósfera"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de propiedades físicas y químicas del agua de mar en una zona costera seleccionada.",
    bibliografia: ["Talley (2011) Descriptive Physical Oceanography", "Pickard (2013) Descriptive Physical Oceanography", "Garrison (2016) Essentials of Oceanography"],
    departamento: "MAR-OCEAN",
    descripcionDept: "Oceanografía Física y Química",
  },
  "mar-004": {
    prerrequisitos: ["MAR-001 (obligatorio)", "MAR-003 (recomendado)"],
    objetivos: ["Entender formación del fondo marino", "Analizar placas tectónicas marinas", "Identificar tipos de sedimentos marinos", "Estudiar procesos costeros"],
    competencias: ["Describir topografía del fondo marino", "Explicar expansión del fondo marino", "Identificar procesos erosivos costeros"],
    duracion: "6-8 semanas",
    proyecto: "Análisis geológico de una zona costera con identificación de formaciones y procesos sedimentarios.",
    bibliografia: ["Thurman (2014) Essentials of Oceanography", "Garrison (2016) Essentials of Oceanography", "Pinet (2019) Invitation to Oceanography"],
    departamento: "MAR-GEO",
    descripcionDept: "Geología Marina y Costera",
  },
  "mar-005": {
    prerrequisitos: ["MAR-001 (obligatorio)", "MAR-002 (recomendado)"],
    objetivos: ["Identificar especies pesqueras comerciales", "Entender sistemas de acuicultura", "Aplicar gestión de recursos pesqueros", "Evaluar sostenibilidad pesquera"],
    competencias: ["Evaluar stocks pesqueros", "Diseñar sistemas de acuicultura básica", "Aplicar cuotas y vedas pesqueras"],
    duracion: "6-8 semanas",
    proyecto: "Plan de manejo de una pesquería local con evaluación de stock y propuestas de sostenibilidad.",
    bibliografia: ["Hilborn (2012) Overfishing", "Pauly (2010) Five Easy Pieces", "Naylor (2009) Aquaculture and the Environment"],
    departamento: "MAR-PESQ",
    descripcionDept: "Pesquerías y Acuicultura",
  },
  "mar-006": {
    prerrequisitos: ["MAR-001 (obligatorio)"],
    objetivos: ["Identificar tipos de contaminación marina", "Entender eutrofificación y zonas muertas", "Aplicar métodos de monitoreo de calidad", "Proponer estrategias de mitigación"],
    competencias: ["Identificar contaminantes marinos principales", "Realizar muestreo de calidad del agua", "Evaluar impacto de contaminación en ecosistemas"],
    duracion: "6-8 semanas",
    proyecto: "Evaluación de calidad del agua en una zona costera con propuesta de mitigación de contaminantes identificados.",
    bibliografia: ["Weis (2014) Marine Pollution", "Clark (2001) Marine Pollution", "Ebbing (2015) Marine Pollution"],
    departamento: "MAR-CONT",
    descripcionDept: "Contaminación Marina y Gestión de Residuos",
  },
  "mar-007": {
    prerrequisitos: ["MAR-001 (obligatorio)", "MAR-003 (obligatorio)"],
    objetivos: ["Entender calentamiento oceánico", "Analizar acidificación oceánica", "Evaluar aumento del nivel del mar", "Proponer estrategias de adaptación"],
    competencias: ["Explicar efectos del calentamiento en ecosistemas marinos", "Analizar acidificación en organismos calcificadores", "Evaluar vulnerabilidad costera al nivel del mar"],
    duracion: "6-8 semanas",
    proyecto: "Evaluación de vulnerabilidad de una zona costera al cambio climático con propuesta de adaptación.",
    bibliografia: ["Gattuso (2015) Ocean Acidification", "IPCC (2019) Special Report on the Ocean and Cryosphere", "Bindoff (2019) Changing Ocean, Marine Ecosystems"],
    departamento: "MAR-CLIMA",
    descripcionDept: "Cambio Climático y Océanos",
  },
  "mar-008": {
    prerrequisitos: ["MAR-001 (obligatorio)", "MAR-003 (obligatorio)", "MAR-004 (recomendado)"],
    objetivos: ["Usar vehículos submarinos para exploración", "Aplicar batimetría y sondeo", "Evaluar recursos marinos", "Entender comunicaciones submarinas"],
    competencias: ["Operar sensores marinos básicos", "Interpretar datos de cartografía del fondo marino", "Evaluar potencial de recursos marinos"],
    duracion: "6-8 semanas",
    proyecto: "Plan de exploración de una zona marina con selección de tecnologías y metodologías de muestreo.",
    bibliografia: ["Millero (2013) Chemical Oceanography", "Garrison (2016) Essentials of Oceanography", "Thurman (2014) Essentials of Oceanography"],
    departamento: "MAR-TEC",
    descripcionDept: "Tecnología Marina y Exploración",
  },
  "mar-009": {
    prerrequisitos: ["MAR-001 (obligatorio)", "MAR-002 (recomendado)", "MAR-006 (recomendado)"],
    objetivos: ["Entender gestión integrada de zonas costeras", "Aplicar planificación espacial marina", "Evaluar turismo costero sostenible", "Proponer adaptación costera al cambio climático"],
    competencias: ["Diseñar planes de gestión de zonas costeras", "Identificar conflictos de uso en la costa", "Proponer infraestructura costera resiliente"],
    duracion: "6-8 semanas",
    proyecto: "Plan de gestión integrada de una zona costera con identificación de usos, conflictos y propuestas de sostenibilidad.",
    bibliografia: ["Cicin-Sain (2010) Integrated Coastal and Ocean Management", "Ketchum (1987) Estuaries and Enclosed Seas", "Sorensen (2002) Basin and Coastal Zone Management"],
    departamento: "MAR-GEST",
    descripcionDept: "Gestión de Zonas Costeras",
  },
  "mar-010": {
    prerrequisitos: ["MAR-001 (obligatorio)", "MAR-002 (obligatorio)", "MAR-003 (obligatorio)", "MAR-009 (recomendado)"],
    objetivos: ["Definir problema marino complejo", "Recolectar y preparar datos de campo", "Realizar análisis integral de ciencias marinas", "Presentar resultados técnicos"],
    competencias: ["Gestionar un proyecto de ciencias marinas de principio a fin", "Integrar múltiples técnicas de muestreo y análisis", "Elaborar informe técnico y presentación final"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integral de ciencias marinas con definición de problema, recolección de datos, análisis y presentación de resultados.",
    bibliografia: ["Garrison (2016) Essentials of Oceanography", "Talley (2011) Descriptive Physical Oceanography", "Levinton (2017) Marine Biology"],
    departamento: "MAR-PROY",
    descripcionDept: "Proyecto de Ciencias Marinas Aplicado"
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
  `**URL:** content/facultades/ciencias-marinas-y-acuaticas/cursos/${curso.cursoId}/index.html\n` +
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




