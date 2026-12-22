// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para JUR
// Lee definicion-cursos-jur.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-jur.js");

const infoExtra = {
  "jur-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de jurimetría", "Identificar herramientas Legal Tech", "Gestionar despachos digitales", "Aplicar ética en tecnología legal"],
    competencias: ["Describir componentes de jurimetría", "Identificar categorías de Legal Tech", "Crear flujos de trabajo digitales"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de jurimetría con propuesta de digitalización de un despacho legal.",
    bibliografia: ["Susskind (2019) Online Courts and the Future of Justice", "Ruggeri (2020) Legal Tech y Jurimetría", "Gumpert (2021) Transformación Digital del Derecho"],
    departamento: "JUR-FUND",
    descripcionDept: "Fundamentos de Jurimetría y Legal Tech",
  },
  "jur-002": {
    prerrequisitos: ["JUR-001 (recomendado)"],
    objetivos: ["Crear plantillas de documentos legales", "Aplicar lógica condicional en cláusulas", "Generar documentos automáticamente", "Gestionar flujos de aprobación"],
    competencias: ["Diseñar plantillas inteligentes", "Configurar cláusulas parametrizables", "Implementar workflows de documentos"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de generación automática de contratos con plantillas inteligentes y flujos de aprobación.",
    bibliografia: ["D'Amato (2013) Predictive Analytics in Law", "Catanzaro (2021) Document Automation for Lawyers", "Surden (2019) Artificial Intelligence and Law"],
    departamento: "JUR-DOC",
    descripcionDept: "Automatización de Documentos Legales",
  },
  "jur-003": {
    prerrequisitos: ["JUR-001 (obligatorio)"],
    objetivos: ["Recolectar datos de sentencias", "Limpiar datos jurídicos", "Construir modelos predictivos", "Calcular scoring de casos"],
    competencias: ["Estructurar bases de datos legales", "Aplicar modelos predictivos al derecho", "Realizar scoring de probabilidad de éxito"],
    duracion: "6-8 semanas",
    proyecto: "Modelo predictivo de resultados de procesos basado en jurisprudencia histórica.",
    bibliografia: ["Katz (2016) General Predictions in Law", "Ruggeri (2020) Análisis Predictivo Jurídico", "Engstrom (2020) Algorithmic Decision-Making in Law"],
    departamento: "JUR-PRED",
    descripcionDept: "Análisis Predictivo Jurídico",
  },
  "jur-004": {
    prerrequisitos: ["JUR-001 (obligatorio)", "JUR-003 (recomendado)"],
    objetivos: ["Desarrollar contratos inteligentes", "Usar Solidity para abogados", "Implementar oracles legales", "Tokenizar activos"],
    competencias: ["Escribir contratos inteligentes básicos", "Desplegar en blockchain", "Configurar oracles de datos legales"],
    duracion: "6-8 semanas",
    proyecto: "Contrato inteligente de arrendamiento con ejecución automática de cláusulas y oracle de pagos.",
    bibliografia: ["Wright (2018) Blockchain and the Law", "Kshetri (2018) Blockchain and Smart Contracts", "Werbach (2018) Blockchain and the Law"],
    departamento: "JUR-BLOCK",
    descripcionDept: "Contratos Inteligentes y Blockchain Legal",
  },
  "jur-005": {
    prerrequisitos: ["JUR-001 (obligatorio)", "JUR-002 (recomendado)"],
    objetivos: ["Gestionar casos digitales", "Implementar facturación electrónica", "Usar portales de clientes", "Administrar despachos virtuales"],
    competencias: ["Usar software de gestión de despachos", "Configurar expedientes digitales", "Implementar facturación y pagos en línea"],
    duracion: "6-8 semanas",
    proyecto: "Implementación de sistema de gestión de despacho virtual con expedientes digitales y portal de clientes.",
    bibliografia: ["Nugent (2019) Law Firm Management", "Martin (2020) Despachos Virtuales y Trabajo Remoto Legal", "Surden (2019) Technology and Law Practice"],
    departamento: "JUR-GEST",
    descripcionDept: "Gestión de Despachos y Despachos Virtuales",
  },
  "jur-006": {
    prerrequisitos: ["JUR-001 (obligatorio)", "JUR-003 (recomendado)"],
    objetivos: ["Definir KPIs para despachos", "Crear dashboards legales", "Realizar benchmarking legal", "Tomar decisiones estratégicas"],
    competencias: ["Diseñar métricas de desempeño legal", "Visualizar datos jurídicos", "Implementar inteligencia de negocio legal"],
    duracion: "6-8 semanas",
    proyecto: "Dashboard de business intelligence para un despacho legal con métricas de productividad y rentabilidad.",
    bibliografia: ["Davenport (2014) Big Data at Work", "Katz (2020) Legal Analytics", "D'Amato (2013) Predictive Analytics in Law"],
    departamento: "JUR-ANAL",
    descripcionDept: "Legal Analytics y Business Intelligence Legal",
  },
  "jur-007": {
    prerrequisitos: ["JUR-001 (obligatorio)", "JUR-004 (recomendado)"],
    objetivos: ["Diseñar procesos de mediación virtual", "Implementar arbitraje electrónico", "Usar plataformas ODR", "Negociar disputas online"],
    competencias: ["Configurar procesos ODR", "Manejar plataformas de resolución online", "Implementar firmas de acuerdos digitales"],
    duracion: "6-8 semanas",
    proyecto: "Plataforma de resolución de disputas online con mediación virtual y acuerdos digitales firmados.",
    bibliografia: ["Katsh (2012) Online Dispute Resolution", "Susskind (2019) ODR and Online Justice", "Teubner (2020) Digital Dispute Resolution"],
    departamento: "JUR-ODR",
    descripcionDept: "Resolución de Disputas Online (ODR)",
  },
  "jur-008": {
    prerrequisitos: ["JUR-001 (obligatorio)"],
    objetivos: ["Aplicar GDPR y leyes de privacidad", "Realizar evaluaciones de impacto", "Gestionar brechas de datos", "Ejercer como DPO"],
    competencias: ["Implementar compliance de privacidad", "Gestionar registros de tratamiento", "Responder a incidentes de privacidad"],
    duracion: "6-8 semanas",
    proyecto: "Programa de cumplimiento de protección de datos para una organización con evaluación de impacto y registro de actividades.",
    bibliografia: ["Greenleaf (2021) Global Data Privacy Laws", "Schwartz (2020) Data Protection Law", "Bygrave (2017) Data Protection Law"],
    departamento: "JUR-PRIV",
    descripcionDept: "Protección de Datos y Privacidad Legal",
  },
  "jur-009": {
    prerrequisitos: ["JUR-001 (obligatorio)", "JUR-003 (obligatorio)", "JUR-004 (recomendado)"],
    objetivos: ["Usar IA para revisión de contratos", "Automatizar investigación legal", "Implementar chatbots legales", "Aplicar IA generativa ética"],
    competencias: ["Configurar revisión de contratos con IA", "Usar IA generativa para documentos", "Implementar chatbots legales"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de investigación legal automatizado con IA y revisión de contratos asistida por inteligencia artificial.",
    bibliografia: ["Surden (2019) Artificial Intelligence and Law", "Katz (2020) AI in Legal Practice", "Cascio (2021) AI for Lawyers"],
    departamento: "JUR-IA",
    descripcionDept: "Legal Tech Avanzado e IA en el Derecho",
  },
  "jur-010": {
    prerrequisitos: ["JUR-001 (obligatorio)", "JUR-003 (obligatorio)", "JUR-004 (obligatorio)", "JUR-009 (recomendado)"],
    objetivos: ["Definir problema legal complejo", "Recolectar y analizar datos legales", "Implementar solución Legal Tech", "Presentar resultados del proyecto"],
    competencias: ["Gestionar proyecto de jurimetría integral", "Integrar técnicas de análisis predictivo y tecnología legal", "Elaborar informe técnico y defensa del proyecto"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integral de jurimetría con definición de problema legal, análisis de datos, solución tecnológica y presentación de resultados.",
    bibliografia: ["Katz (2016) General Predictions in Law", "Susskind (2019) Online Courts", "Ruggeri (2020) Legal Tech y Jurimetría"],
    departamento: "JUR-PROY",
    descripcionDept: "Proyecto de Jurimetría Aplicada"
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
  `**URL:** content/facultades/jurimetria-y-legal-tech/cursos/${curso.cursoId}/index.html\n` +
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



