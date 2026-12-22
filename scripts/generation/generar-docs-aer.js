// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para AER
// Lee definicion-cursos-aer.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-aer.js");

const infoExtra = {
  "aer-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de la ingeniería aeroespacial", "Identificar componentes de aeronaves y naves espaciales", "Aplicar principios básicos de aerodinámica", "Conocer sistemas de propulsión"],
    competencias: ["Describir la historia de la aviación y el espacio", "Identificar partes de una aeronave", "Explicar principios de vuelo básicos"],
    duracion: "6-8 semanas",
    proyecto: "Informe introductorio sobre un sistema aeroespacial con descripción de sus componentes principales.",
    bibliografia: ["Anderson (2010) Introduction to Flight", "Brandt (2004) Introduction to Aeronautics", "Geddes (2008) Introduction to Aerospace Engineering"],
    departamento: "AER-FUND",
    descripcionDept: "Fundamentos de Ingeniería Aeroespacial",
  },
  "aer-002": {
    prerrequisitos: ["AER-001 (recomendado)"],
    objetivos: ["Dominar ecuaciones de gobernanza del flujo", "Analizar capa límite y arrastre", "Calcular sustentación en perfiles alares", "Aplicar aerodinámica en diseño de alas"],
    competencias: ["Resolver ecuaciones de continuidad y momento", "Aplicar teoría de capa límite", "Calcular coeficientes de sustentación y arrastre"],
    duracion: "6-8 semanas",
    proyecto: "Análisis aerodinámico de un perfil alar NACA con cálculo de sustentación y arrastre.",
    bibliografia: ["Anderson (2011) Fundamentals of Aerodynamics", "Katz (2001) Low-Speed Aerodynamics", "Bertin (2008) Aerodynamics for Engineers"],
    departamento: "AER-AERO",
    descripcionDept: "Aerodinámica I",
  },
  "aer-003": {
    prerrequisitos: ["AER-001 (obligatorio)", "AER-002 (recomendado)"],
    objetivos: ["Resolver ecuaciones de movimiento de aeronaves", "Analizar estabilidad estática y dinámica", "Evaluar modos dinámicos de vuelo", "Diseñar superficies de control"],
    competencias: ["Calcular estabilidad longitudinal y lateral", "Identificar modos dinámicos de vuelo", "Diseñar sistemas de control de vuelo"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de estabilidad y control de una aeronave de ala fija con cálculo de derivados de estabilidad.",
    bibliografia: ["Nelson (1998) Flight Stability and Automatic Control", "Stevens (2015) Aircraft Control and Simulation", "Etkin (2005) Dynamics of Flight"],
    departamento: "AER-VUELO",
    descripcionDept: "Mecánica del Vuelo y Dinámica de Aeronaves",
  },
  "aer-004": {
    prerrequisitos: ["AER-001 (obligatorio)", "AER-002 (recomendado)"],
    objetivos: ["Comprender termodinámica de propulsión", "Analizar motores de reacción", "Calcular eficiencia propulsiva", "Entender propulsión de cohetes"],
    competencias: ["Aplicar ciclos termodinámicos de propulsión", "Comparar tipos de motores aeroespaciales", "Calcular empuje e impulso específico"],
    duracion: "6-8 semanas",
    proyecto: "Diseño preliminar de un sistema de propulsión para una aeronave con cálculo de empuje y consumo específico.",
    bibliografia: ["Hill (1992) Mechanics and Thermodynamics of Propulsion", "Mattingly (2006) Elements of Propulsion", "Sutton (2010) Rocket Propulsion Elements"],
    departamento: "AER-PROP",
    descripcionDept: "Propulsión Aeroespacial",
  },
  "aer-005": {
    prerrequisitos: ["AER-001 (obligatorio)", "AER-003 (recomendado)"],
    objetivos: ["Analizar esfuerzos y deformaciones", "Identificar materiales aeroespaciales", "Evaluar fatiga y fractura estructural", "Diseñar estructuras de aeronaves"],
    competencias: ["Calcular esfuerzos en estructuras de ala", "Seleccionar materiales aeroespaciales", "Realizar análisis de fatiga estructural"],
    duracion: "6-8 semanas",
    proyecto: "Análisis estructural de una ala de aeronave con cálculo de esfuerzos y verificación de seguridad estructural.",
    bibliografia: ["Megson (2016) Aircraft Structures for Engineering Students", "Bruhn (1973) Analysis and Design of Flight Vehicle Structures", "Niu (2005) Airframe Stress Analysis"],
    departamento: "AER-ESTR",
    descripcionDept: "Estructuras Aeroespaciales",
  },
  "aer-006": {
    prerrequisitos: ["AER-001 (obligatorio)", "AER-004 (recomendado)"],
    objetivos: ["Diseñar sistemas de potencia espacial", "Implementar control térmico", "Configurar comunicaciones satelitales", "Controlar actitud de naves espaciales"],
    competencias: ["Dimensionar sistemas de potencia espacial", "Diseñar control térmico pasivo y activo", "Configurar sistemas de comunicación y navegación"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de subsistemas de una nave espacial con potencia, térmico, comunicaciones y control de actitud.",
    bibliografia: ["Wertz (2011) Space Mission Analysis and Design", "Larson (2005) Space Vehicle Design", "Fortescue (2003) Spacecraft Systems Engineering"],
    departamento: "AER-ESP",
    descripcionDept: "Sistemas de Naves Espaciales",
  },
  "aer-007": {
    prerrequisitos: ["AER-001 (obligatorio)", "AER-003 (obligatorio)"],
    objetivos: ["Aplicar leyes de Kepler", "Calcular transferencias orbitales", "Planificar maniobras de encuentro", "Analizar lanzamiento y reentrada"],
    competencias: ["Calcular elementos orbitales", "Diseñar transferencias de Hohmann", "Analizar trayectorias de lanzamiento y reentrada"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de una misión orbital con transferencias, maniobras de encuentro y análisis de reentrada atmosférica.",
    bibliografia: ["Vallado (2007) Fundamentals of Astrodynamics and Applications", "Curtis (2014) Orbital Mechanics for Engineering Students", "Bate (1971) Fundamentals of Astrodynamics"],
    departamento: "AER-ORB",
    descripcionDept: "Mecánica Orbital y Astrodinámica",
  },
  "aer-008": {
    prerrequisitos: ["AER-003 (obligatorio)", "AER-005 (recomendado)"],
    objetivos: ["Identificar actuadores y sensores de vuelo", "Diseñar leyes de control", "Implementar sistemas fly-by-wire", "Integrar sistemas aviónicos"],
    competencias: ["Seleccionar actuadores y sensores de vuelo", "Diseñar leyes de control PID", "Implementar redundancia en sistemas de vuelo"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un sistema de control de vuelo fly-by-wire con leyes de control y redundancia.",
    bibliografia: ["Cook (2007) Flight Dynamics Principles", "Stevens (2015) Aircraft Control and Simulation", "Gravdahl (2003) Aircraft Control Systems"],
    departamento: "AER-CONTROL",
    descripcionDept: "Sistemas de Control de Vuelo",
  },
  "aer-009": {
    prerrequisitos: ["AER-002 (obligatorio)", "AER-005 (obligatorio)", "AER-008 (recomendado)"],
    objetivos: ["Definir requisitos de diseño de aeronaves", "Realizar diseño aerodinámico de alas", "Seleccionar estructuras y sistemas", "Desarrollar proyecto de diseño completo"],
    competencias: ["Realizar diseño conceptual de aeronaves", "Calcular peso y balance", "Integrar aerodinámica, estructuras y sistemas"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto de diseño de aeronave con configuración, aerodinámica, estructuras, sistemas y análisis de desempeño.",
    bibliografia: ["Raymer (2018) Aircraft Design: A Conceptual Approach", "Roskam (2003) Airplane Design", "Nicolai (2010) Fundamentals of Aircraft and Airship Design"],
    departamento: "AER-DIS",
    descripcionDept: "Diseño de Aeronaves",
  },
  "aer-010": {
    prerrequisitos: ["AER-002 (obligatorio)", "AER-004 (obligatorio)", "AER-005 (obligatorio)", "AER-009 (recomendado)"],
    objetivos: ["Definir misión aeroespacial compleja", "Diseñar sistema aeroespacial completo", "Realizar análisis de desempeño", "Construir y probar prototipo"],
    competencias: ["Gestionar proyecto de ingeniería aeroespacial", "Integrar múltiples disciplinas aeroespaciales", "Elaborar informe técnico y presentación final"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integral de ingeniería aeroespacial con diseño, análisis, prototipado y validación de un sistema aeroespacial.",
    bibliografia: ["Wertz (2011) Space Mission Analysis and Design", "Raymer (2018) Aircraft Design", "Anderson (2010) Introduction to Flight"],
    departamento: "AER-PROY",
    descripcionDept: "Proyecto de Ingeniería Aeroespacial"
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
  `**URL:** content/facultades/ingenieria-aeroespacial/cursos/${curso.cursoId}/index.html\n` +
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




