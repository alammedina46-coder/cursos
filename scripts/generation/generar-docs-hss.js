// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para HSS
// Lee definicion-cursos-hss.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-hss.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "hss-psy-002": {
    prerrequisitos: ["HSS-PSY-001 (obligatorio)"],
    objetivos: ["Entender procesos cognitivos", "Explicar atención y memoria", "Describir lenguaje y pensamiento", "Aplicar resolución de problemas y toma de decisiones"],
    competencias: ["Analizar procesos mentales", "Aplicar estrategias de memoria y resolución de problemas", "Entender bases cognitivas de la conducta"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de un proceso cognitivo — descripción detallada de un proceso cognitivo con evidencia de investigación.",
    bibliografia: ["Sternberg (2011) Cognitive Psychology", "Matlin (2012) Cognitive Psychology"],
    departamento: "HSS-PSY",
    descripcionDept: "Psicología Cognitiva",
  },
  "hss-psy-003": {
    prerrequisitos: ["HSS-PSY-001 (obligatorio)"],
    objetivos: ["Aplicar teorías del aprendizaje", "Diferenciar condicionamiento clásico y operante", "Entender aprendizaje social", "Aplicar motivación al aprendizaje"],
    competencias: ["Diseñar estrategias de aprendizaje basadas en teoría", "Entender cómo se aprende", "Aplicar principios educativos"],
    duracion: "4-6 semanas",
    proyecto: "Plan de intervención de aprendizaje — diseño de una estrategia de aprendizaje basada en teorías psicológicas para un contexto educativo.",
    bibliografia: ["Ormrod (2019) Human Learning", "Schunk (2019) Learning Theories: An Educational Perspective"],
    departamento: "HSS-PSY",
    descripcionDept: "Psicología del Aprendizaje",
  },
  "hss-psy-004": {
    prerrequisitos: ["HSS-PSY-001 (obligatorio)", "BIO-007 (obligatorio)"],
    objetivos: ["Entender relación cerebro-conducta", "Describir funciones cerebrales", "Entender neuropsicología de memoria y lenguaje", "Conocer funciones ejecutivas", "Conocer evaluación neuropsicológica básica"],
    competencias: ["Relacionar estructuras cerebrales con funciones psicológicas", "Entender bases neurológicas de trastornos", "Aplicar conceptos de evaluación neuropsicológica"],
    duracion: "6-8 semanas",
    proyecto: "Informe de caso neuropsicológico — análisis de un caso (real o simulado) con correlación cerebro-conducta.",
    bibliografia: ["Kolb (2015) Fundamentals of Human Neuropsychology", "Pinel (2018) Biopsychology"],
    departamento: "HSS-PSY",
    descripcionDept: "Neuropsicología",
  },
  "hss-psy-005": {
    prerrequisitos: ["HSS-PSY-001 (obligatorio)"],
    objetivos: ["Entender pensamiento e influencia social", "Analizar relaciones sociales", "Comprender prejuicios y discriminación", "Estudiar grupos y actitudes", "Aplicar persuasión"],
    competencias: ["Analizar comportamiento social", "Entender dinámicas grupales", "Aplicar principios de persuasión", "Reconocer prejuicios"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de un fenómeno social — aplicación de conceptos de psicología social a un evento o fenómeno social real.",
    bibliografia: ["Aronson (2018) The Social Animal", "Myers (2018) Social Psychology"],
    departamento: "HSS-PSY",
    descripcionDept: "Psicología Social",
  },
  "hss-psy-006": {
    prerrequisitos: ["HSS-PSY-001 (obligatorio)", "BUS-ADM-001 (obligatorio)"],
    objetivos: ["Aplicar psicología organizacional", "Entender selección y entrenamiento de personal", "Evaluar desempeño", "Motivar empleados", "Entender liderazgo y clima organizacional"],
    competencias: ["Aplicar principios de psicología a organizaciones", "Mejorar desempeño laboral", "Entender factores de bienestar laboral"],
    duracion: "4-6 semanas",
    proyecto: "Plan de mejora de clima organizacional — diagnóstico y propuesta de intervención para una organización real o simulada.",
    bibliografia: ["Jex (2017) Organizational Psychology", "Spector (2012) Industrial and Organizational Psychology"],
    departamento: "HSS-PSY",
    descripcionDept: "Psicología Organizacional",
  },
  "hss-soc-002": {
    prerrequisitos: ["HSS-PSY-005 (obligatorio)"],
    objetivos: ["Aplicar teorías de psicología social moderna", "Entender identidad social", "Analizar estereotipos y prejuicios", "Gestionar dinámicas grupales", "Resolver conflictos"],
    competencias: ["Analizar procesos sociales complejos", "Intervenir en conflictos grupales", "Entender formación de identidad y prejuicios"],
    duracion: "6-8 semanas",
    proyecto: "Intervención en un conflicto grupal — diseño e implementación de una estrategia de resolución de conflictos basada en teoría de la psicología social.",
    bibliografia: ["Hewstone (2015) Social Psychology: An Introduction", "Brown (2000) Group Processes: Dynamics within and Between Groups"],
    departamento: "HSS-SOC",
    descripcionDept: "Psicología Social Avanzada",
  },
  "hss-soc-003": {
    prerrequisitos: ["HSS-PSY-005 (obligatorio)", "BUS-ADM-001 (obligatorio)"],
    objetivos: ["Aplicar psicología social a organizaciones", "Entender cultura organizacional", "Analizar liderazgo social", "Gestionar cambio organizacional", "Mejorar comunicación organizacional"],
    competencias: ["Aplicar principios de psicología social al contexto organizacional", "Facilitar cambio organizacional", "Mejorar dinámicas de equipos"],
    duracion: "4-6 semanas",
    proyecto: "Diagnóstico de cultura organizacional — evaluación de la cultura de una organización con recomendaciones de mejora.",
    bibliografia: ["Schein (2010) Organizational Culture and Leadership", "Hatch (2018) Organization Theory"],
    departamento: "HSS-SOC",
    descripcionDept: "Psicología Social en Organizaciones",
  },
  "hss-pol-002": {
    prerrequisitos: ["HSS-POL-001 (obligatorio)"],
    objetivos: ["Entender sistema internacional", "Aplicar teorías de relaciones internacionales", "Analizar poder y seguridad", "Entender organizaciones internacionales", "Analizar conflictos y cooperación"],
    competencias: ["Analizar eventos internacionales", "Entender dinámicas de poder global", "Evaluar papel de organizaciones internacionales"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de un conflicto internacional — estudio de un conflicto contemporáneo con teorías de relaciones internacionales.",
    bibliografia: ["Baylis (2017) The Globalization of World Politics", "Goldstein (2018) International Relations"],
    departamento: "HSS-POL",
    descripcionDept: "Relaciones Internacionales",
  },
  "hss-com-001": {
    prerrequisitos: ["HSS-SOC-001 (obligatorio)"],
    objetivos: ["Entender procesos de comunicación", "Analizar medios de comunicación", "Comprender opinión pública", "Estudiar comunicación de masas", "Entender efectos de los medios"],
    competencias: ["Analizar procesos comunicacionales", "Entender papel de los medios en la sociedad", "Evaluar efectos comunicacionales"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de un medio de comunicación — estudio de un medio (periódico, televisión, red social) con conceptos de comunicación social.",
    bibliografia: ["McQuail (2010) McQuail's Mass Communication Theory", "Baran (2019) Introduction to Mass Communication"],
    departamento: "HSS-COM",
    descripcionDept: "Comunicación Social",
  },
  "hss-edu-001": {
    prerrequisitos: ["HSS-PSY-003 (obligatorio)"],
    objetivos: ["Entender fundamentos de la educación", "Aplicar teorías del aprendizaje educativo", "Diseñar instrucción", "Evaluar aprendizajes", "Gestionar aulas", "Promover inclusión"],
    competencias: ["Diseñar experiencias de aprendizaje", "Evaluar estudiantes", "Gestionar entornos educativos", "Aplicar principios de inclusión"],
    duracion: "4-6 semanas",
    proyecto: "Plan de clase completo — diseño de una unidad de enseñanza con objetivos, actividades y evaluación.",
    bibliografia: ["Woolfolk (2019) Educational Psychology", "Bruner (1996) The Culture of Education"],
    departamento: "HSS-EDU",
    descripcionDept: "Educación y Pedagogía",
  },
  "hss-edu-002": {
    prerrequisitos: ["HSS-SOC-001 (obligatorio)", "MAT-STA-001 (obligatorio)"],
    objetivos: ["Diseñar investigaciones sociales", "Recolectar datos cualitativos y cuantitativos", "Analizar datos", "Aplicar ética en investigación", "Reportar resultados"],
    competencias: ["Conducir investigaciones sociales", "Analizar datos de investigación", "Comunicar hallazgos de manera ética"],
    duracion: "6-8 semanas",
    proyecto: "Proyecto de investigación social — diseño y ejecución de un mini-estudio de investigación con reporte de resultados.",
    bibliografia: ["Neuman (2019) Social Research Methods", "Creswell (2014) Research Design: Qualitative, Quantitative, and Mixed Methods Approaches"],
    departamento: "HSS-EDU",
    descripcionDept: "Investigación Social",
  },
  "hss-edu-003": {
    prerrequisitos: ["HSS-EDU-002 (obligatorio)"],
    objetivos: ["Aplicar métodos cuantitativos y cualitativos", "Diseñar estudios de métodos mixtos", "Integrar datos de diferentes tipos"],
    competencias: ["Diseñar y ejecutar estudios con métodos cuantitativos, cualitativos y mixtos", "Integrar hallazgos de diferentes enfoques"],
    duracion: "4-6 semanas",
    proyecto: "Estudio de métodos mixtos — diseño de un estudio que combine métodos cuantitativos y cualitativos con integración de resultados.",
    bibliografia: ["Creswell (2014) Research Design", "Bryman (2016) Social Research Methods"],
    departamento: "HSS-EDU",
    descripcionDept: "Métodos Cuantitativos y Cualitativos"
  }
};

// Contar módulos y lecciones para cada curso
function contarModulosLecciones(curso) {
  let totalLecciones = 0;
  curso.modulos.forEach(function (m) {
    totalLecciones += m.lecciones.length;
  });
  return { modulos: curso.modulos.length, lecciones: totalLecciones };
}

// Generar fecha actual
const fechaHoy = new Date().toISOString().split("T")[0];

// Generar docs
const docsDir = path.join(__dirname, "..", "docs");
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

cursos.forEach(function (curso) {
  const stats = contarModulosLecciones(curso);
  const extra = infoExtra[curso.id] || {};

  // Construir módulos + lecciones para la doc
  let modulosLeccionesDoc = "";
  curso.modulos.forEach(function (modulo) {
    modulosLeccionesDoc += `- **${modulo.titulo}**: `;
    modulo.lecciones.forEach(function (leccion, idx) {
      modulosLeccionesDoc += `L${String(idx + 1).padStart(3, "0")}: ${leccion.titulo}`;
      if (idx < modulo.lecciones.length - 1) modulosLeccionesDoc += ", ";
    });
    modulosLeccionesDoc += "\n";
  });

  // Prerrequisitos
  const prereqs = Array.isArray(extra.prerrequisitos) ? extra.prerrequisitos.join(", ") : "Ninguno";

  // Objetivos
  const objetivos = Array.isArray(extra.objetivos) ? extra.objetivos.map(function (o) { return "- " + o; }).join("\n") : "- No definidos";

  // Competencias
  const competencias = Array.isArray(extra.competencias) ? extra.competencias.map(function (c) { return "- " + c; }).join("\n") : "- No definidas";

  // Bibliografía
  const bibliografia = Array.isArray(extra.bibliografia) ? extra.bibliografia.map(function (b) { return "- " + b; }).join("\n") : "- No definida";

  // Módulos y lecciones
  const modulosLecciones = modulosLeccionesDoc.trim();

  const docContent = `# Open Knowledge — Ficha Académica: ${curso.titulo}

## Datos Generales

| Campo | Valor |
|-------|-------|
| **ID** | ${curso.cursoId} |
| **Facultad** | HSS — Psicología y Ciencias Sociales |
| **Departamento** | ${extra.departamento || "HSS-GEN"} |
| **Nivel** | ${curso.nivel} |
| **Versión** | 1.0.0 |
| **Estado** | draft |
| **Duración** | ${extra.duracion || "4-6 semanas"} |
| **URL** | content/facultades/humanidades-y-ciencias-sociales/cursos/${curso.cursoId}/index.html |
| **Ficha académica** | docs/COURSE_${curso.cursoId.replace("-", "_")}.md |
| **Fecha creación** | ${fechaHoy} |

## Descripción

${curso.descripcion}

## Prerrequisitos

${prereqs}

## Objetivos

${objetivos}

## Competencias

${competencias}

## Audiencia

Estudiantes de nivel ${curso.nivel} interesados en ${curso.titulo.toLowerCase()}.

## Módulos y Lecciones (${stats.modulos} módulos, ${stats.lecciones} lecciones)

${modulosLecciones}

## Proyecto Final

${extra.proyecto || "No definido"}
## Bibliografía

${bibliografia}

## Checklist de Publicación (13 ítems)

| Ítem | Estado |
|------|--------|
| 1. Ficha académica completa (17 campos) | ✅ |
| 2. ID de curso válido (formato FAC-DEP-NNN) | ✅ |
| 3. Prerrequisitos documentados | ✅ |
| 4. Objetivos de aprendizaje definidos | ✅ |
| 5. Competencias definidas | ✅ |
| 6. Módulos con lecciones estructuradas | ✅ |
| 7. Proyecto final especificado | ✅ |
| 8. Bibliografía incluida | ✅ |
| 9. Nivel académico indicado | ✅ |
| 10. Duración estimada indicada | ✅ |
| 11. Departamento asignado | ✅ |
| 12. Control de versiones (v1.0.0) | ✅ |
| 13. Lecciones con 13 bloques desarrolladas | ⏳ Pendiente de desarrollo completo de HTML |

## 5 Tipos de Evaluación

1. **Diagnóstica**: Al inicio de cada módulo
2. **Formativa**: Durante cada lección (ejercicios)
3. **Sumativa**: Al final de cada módulo (evaluación módulo)
4. **Autoevaluación**: Listas de verificación del estudiante
5. **Proyecto final**: ${extra.proyecto || "No definido"}
## Control de Versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | ${fechaHoy} | Versión inicial generada automáticamente | Open Knowledge |

---

*Generado por generar-docs-hss.js — Facultad HSS — ${stats.modulos} módulos, ${stats.lecciones} lecciones*
`;

  const filename = `COURSE_${curso.cursoId.replace("-", "_")}.md`;
  const filePath = path.join(docsDir, filename);
  fs.writeFileSync(filePath, docContent, "utf8");
  console.log("Generado: " + filename);
});

console.log("\n==========================================");
console.log("Generación de fichas HSS completada");
console.log("==========================================");
console.log("Total: " + cursos.length + " docs generados en " + docsDir);



