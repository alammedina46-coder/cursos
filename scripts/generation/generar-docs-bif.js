// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para BIF
// Lee definicion-cursos-bif.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-bif.js");

const infoExtra = {
  "bif-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de bioinformática", "Identificar bases de datos biológicas", "Utilizar formatos de archivos biológicos", "Realizar alineamiento básico de secuencias"],
    competencias: ["Describir moléculas biológicas (ADN, ARN, proteínas)", "Consultar bases de datos GenBank, UniProt, PDB", "Manejar archivos FASTA, FASTQ, GenBank, PDB"],
    duracion: "6-8 semanas",
    proyecto: "Análisis introductorio de una secuencia de proteína con consulta a bases de datos biológicas y alineamiento básico.",
    bibliografia: ["Mount (2004) Bioinformatics: Sequence and Genome Analysis", "Pevsner (2015) Bioinformatics and Functional Genomics", "Lesk (2019) Introduction to Bioinformatics"],
    departamento: "BIF-FUND",
    descripcionDept: "Fundamentos de Bioinformática",
  },
  "bif-002": {
    prerrequisitos: ["BIF-001 (recomendado)"],
    objetivos: ["Comprender tecnologías de secuenciación de ADN", "Aplicar control de calidad a lecturas NGS", "Realizar ensamblado de genomas", "Anotar genes y detectar variantes"],
    competencias: ["Diferenciar tecnologías Sanger, NGS y tercera generación", "Ejecutar FastQC y trimming de lecturas", "Realizar ensamblado de novo y por referencia"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de lecturas NGS de un genoma bacteriano con control de calidad, ensamblado y anotación.",
    bibliografia: ["Schatz (2013) Genomic Assembly and Algorithms", "Li (2018) Sequence Alignment and Map Format", "Flicek (2018) Ensembl"],
    departamento: "BIF-ADN",
    descripcionDept: "Secuenciación y Análisis de ADN",
  },
  "bif-003": {
    prerrequisitos: ["BIF-001 (obligatorio)"],
    objetivos: ["Comprender niveles de estructura proteica", "Utilizar herramientas de visualización molecular", "Predecir estructura de proteínas", "Analizar interacciones proteína-ligando"],
    competencias: ["Visualizar estructuras con PyMOL y Chimera", "Predecir estructura con AlphaFold", "Realizar docking molecular"],
    duracion: "6-8 semanas",
    proyecto: "Análisis estructural de una proteína diana con predicción de estructura y docking de un ligando candidato.",
    bibliografia: ["Branden (1999) Introduction to Protein Structure", "Berman (2000) The Protein Data Bank", "Jumper (2021) Highly accurate protein structure prediction with AlphaFold"],
    departamento: "BIF-ESTR",
    descripcionDept: "Bioinformática Estructural",
  },
  "bif-004": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-002 (recomendado)"],
    objetivos: ["Comparar genomas entre especies", "Identificar ortólogos y parálogos", "Construir árboles filogenéticos", "Analizar genómica funcional"],
    competencias: ["Realizar alineamiento de genomas completos", "Construir árboles filogenéticos", "Identificar genes conservados y únicos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis comparativo de genomas de tres especies relacionadas con árbol filogenético y análisis de genes únicos.",
    bibliografia: ["Claverie (2002) Comparative Genomics", "Pelegri (2019) Comparative Genomics", "Koonin (2011) The Logic of Chance"],
    departamento: "BIF-GENCOMP",
    descripcionDept: "Genómica Comparativa",
  },
  "bif-005": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-002 (recomendado)"],
    objetivos: ["Diseñar experimentos RNA-seq", "Alinear lecturas al genoma", "Cuantificar expresión génica", "Realizar análisis de expresión diferencial"],
    competencias: ["Ejecutar pipeline de RNA-seq", "Utilizar DESeq2 y edgeR", "Realizar análisis de enriquecimiento funcional"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de expresión diferencial de RNA-seq entre dos condiciones biológicas con enriquecimiento GO y KEGG.",
    bibliografia: ["Love (2014) Moderated estimation of fold change and dispersion for RNA-seq data", "Trapnell (2012) Differential gene and transcript expression analysis", "Conesa (2016) A survey of best practices for RNA-seq data analysis"],
    departamento: "BIF-TRANSC",
    descripcionDept: "Transcriptómica y RNA-seq",
  },
  "bif-006": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-003 (recomendado)"],
    objetivos: ["Comprender fundamentos de proteómica", "Analizar espectros de masas", "Identificar proteínas y péptidos", "Realizar cuantificación proteómica"],
    competencias: ["Ejecutar búsqueda de péptidos contra bases de datos", "Validar identificaciones proteicas", "Realizar cuantificación con y sin etiquetado"],
    duracion: "6-8 semanas",
    proyecto: "Análisis proteómico de una muestra biológica con identificación de proteínas y cuantificación diferencial.",
    bibliografia: ["Aebersold (2016) Proteomics", "Nesvizhskii (2007) Computational and informatics tools for proteomics", "Peng (2003) Evaluation of proteomic data"],
    departamento: "BIF-PROT",
    descripcionDept: "Proteómica y Espectrometría de Masas",
  },
  "bif-007": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-004 (obligatorio)", "BIF-005 (recomendado)"],
    objetivos: ["Modelar sistemas biológicos", "Simular redes de regulación génica", "Analizar vías metabólicas", "Diseñar circuitos génicos sintéticos"],
    competencias: ["Construir modelos con ecuaciones diferenciales ordinarias", "Simular redes biológicas", "Analizar estabilidad y bifurcaciones"],
    duracion: "8-10 semanas",
    proyecto: "Modelo matemático de una vía metabólica con simulación de comportamiento dinámico y análisis de estabilidad.",
    bibliografia: ["Alon (2006) An Introduction to Systems Biology", "Palsson (2015) Systems Biology", "Kitano (2002) Systems Biology"],
    departamento: "BIF-SIST",
    descripcionDept: "Biología de Sistemas y Modelado",
  },
  "bif-008": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-002 (obligatorio)"],
    objetivos: ["Implementar algoritmos de alineamiento", "Utilizar modelos de Markov ocultos", "Construir árboles filogenéticos computacionales", "Aplicar algoritmos de ensamblado"],
    competencias: ["Implementar Needleman-Wunsch y Smith-Waterman", "Utilizar BLAST para búsqueda de homólogos", "Implementar modelos HMM para familias de proteínas"],
    duracion: "6-8 semanas",
    proyecto: "Implementación de un pipeline de alineamiento de múltiples secuencias con BLAST y construcción de árbol filogenético.",
    bibliografia: ["Gusfield (1997) Algorithms on Strings, Trees, and Sequences", "Durbin (1998) Biological Sequence Analysis", "Setubal (2010) Computational Molecular Biology"],
    departamento: "BIF-ALG",
    descripcionDept: "Algoritmos Bioinformáticos",
  },
  "bif-009": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-002 (obligatorio)", "BIF-003 (obligatorio)", "BIF-005 (obligatorio)", "BIF-008 (recomendado)"],
    objetivos: ["Definir problema bioinformático complejo", "Recolectar y preparar datos biológicos", "Realizar análisis computacional integral", "Presentar resultados científicos"],
    competencias: ["Gestionar un proyecto de bioinformática de principio a fin", "Integrar múltiples técnicas de análisis bioinformático", "Elaborar informe científico y presentación final"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integral de bioinformática con definición de problema, recolección de datos, análisis, interpretación y presentación científica.",
    bibliografia: ["Pevsner (2015) Bioinformatics and Functional Genomics", "Mount (2004) Bioinformatics: Sequence and Genome Analysis", "Lesk (2019) Introduction to Bioinformatics"],
    departamento: "BIF-PROY",
    descripcionDept: "Proyecto Integrador de Bioinformática",
  },
  "bif-010": {
    prerrequisitos: ["BIF-001 (obligatorio)", "BIF-002 (recomendado)"],
    objetivos: ["Comprender privacidad de datos genómicos", "Aplicar marcos regulatorios (GDPR, HIPAA)", "Gestionar consentimiento informado", "Analizar casos éticos en bioinformática"],
    competencias: ["Identificar riesgos de privacidad en datos genómicos", "Aplicar acuerdos de intercambio de datos", "Analizar propiedad intelectual en bioinformática"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de caso ético en bioinformática con propuesta de marco regulatorio y plan de gestión de datos genómicos.",
    bibliografia: ["Vayena (2018) Big data and global health", "Malone (2014) Genomic medicine", "Green (2011) Genomic medicine"],
    departamento: "BIF-ETICA",
    descripcionDept: "Ética y Regulación en Bioinformática"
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
  `**URL:** content/facultades/bioinformatica/cursos/${curso.cursoId}/index.html\n` +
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



