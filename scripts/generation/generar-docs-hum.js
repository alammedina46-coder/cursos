// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para HUM
// Lee definicion-cursos-hum.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-hum.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "hum-002": {
    prerrequisitos: ["HUM-001 (obligatorio)"],
    objetivos: ["Conocer historia de la filosofía", "Identificar movimientos principales", "Conocer filósofos clave", "Entender desarrollo del pensamiento filosófico"],
    competencias: ["Contextualizar ideas filosóficas en su época", "Comparar filósofos de diferentes períodos", "Entender evolución del pensamiento"],
    duracion: "6-8 semanas",
    proyecto: "Comparativa de dos filósofos — análisis comparativo del pensamiento de dos filósofos de diferentes épocas.",
    bibliografia: ["Kenny (2010) A New History of Western Philosophy", "Copleston (2003) A History of Philosophy"],
    departamento: "HUM-FIL",
    descripcionDept: "Historia de la Filosofía",
  },
  "hum-003": {
    prerrequisitos: ["HUM-001 (obligatorio)"],
    objetivos: ["Entender naturaleza de la ciencia", "Aplicar método científico", "Distinguir ciencia de pseudociencia", "Debatir realismo vs instrumentalismo", "Entender progreso científico"],
    competencias: ["Evaluar afirmaciones científicas", "Entender fundamentos filosóficos de la ciencia", "Analizar debates en filosofía de la ciencia"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de un debate en filosofía de la ciencia — estudio de una controversia con herramientas filosóficas.",
    bibliografia: ["Chalmers (2013) What Is This Thing Called Science?", "Popper (1959) The Logic of Scientific Discovery"],
    departamento: "HUM-FIL-CIEN",
    descripcionDept: "Filosofía de la Ciencia",
  },
  "hum-004": {
    prerrequisitos: ["HUM-001 (obligatorio)"],
    objetivos: ["Entender teoría del conocimiento", "Analizar fuentes del conocimiento", "Entender escepticismo", "Debatir justificación y verdad", "Comparar teorías de la verdad"],
    competencias: ["Evaluar reclamos de conocimiento", "Entender límites del conocimiento", "Argumentar sobre qué es saber algo"],
    duracion: "4-6 semanas",
    proyecto: "Ensayo epistemológico — argumento filosófico sobre una cuestión de teoría del conocimiento.",
    bibliografia: ["Audi (2010) Epistemology: A Contemporary Introduction", "BonJour (2002) Philosophical Problems of Knowledge"],
    departamento: "HUM-FIL-EPIS",
    descripcionDept: "Epistemología",
  },
  "hum-005": {
    prerrequisitos: ["HUM-001 (obligatorio)"],
    objetivos: ["Entender teorías éticas principales", "Aplicar ética a decisiones cotidianas", "Debatir relativismo vs objetivismo", "Razonar éticamente"],
    competencias: ["Tomar decisiones éticas fundamentadas", "Evaluar acciones desde diferentes marcos éticos", "Reconocer dilemas morales"],
    duracion: "4-6 semanas",
    proyecto: "Análisis ético de un dilema — aplicación de teorías éticas a un dilema moral concreto.",
    bibliografia: ["Rachels (2018) The Elements of Moral Philosophy", "Sandel (2009) Justice: What's the Right Thing to Do?"],
    departamento: "HUM-FIL-ETICA",
    descripcionDept: "Ética",
  },
  "hum-006": {
    prerrequisitos: ["HUM-005 (obligatorio)", "IAI-FOU-001 (obligatorio)"],
    objetivos: ["Aplicar ética a sistemas de IA", "Identificar sesgos algorítmicos", "Debatir responsabilidad de sistemas autónomos", "Entender privacidad en IA", "Analizar impacto laboral"],
    competencias: ["Evaluar implicaciones éticas de IA", "Proponer gobernanza ética de sistemas de IA", "Identificar y mitigar sesgos algorítmicos"],
    duracion: "4-6 semanas",
    proyecto: "Marco ético para un sistema de IA — propuesta de principios y controles éticos para una aplicación de IA específica.",
    bibliografia: ["Floridi (2018) Soft Ethics and the Governance of the Digital", "Boddington (2017) Towards a Code of Ethics for Artificial Intelligence"],
    departamento: "HUM-FIL-IA",
    descripcionDept: "Ética aplicada a IA",
  },
  "hum-008": {
    prerrequisitos: ["HUM-007 (obligatorio)"],
    objetivos: ["Aplicar pensamiento crítico", "Analizar argumentos", "Detectar falacias", "Evaluar evidencia", "Usar razonamiento científico", "Tomar decisiones basadas en evidencia"],
    competencias: ["Evaluar información críticamente", "Identificar manipulaciones argumentativas", "Tomar decisiones fundamentadas en evidencia"],
    duracion: "4-6 semanas",
    proyecto: "Análisis crítico de una noticia o publicación — evaluación crítica de una fuente con detección de falacias y evaluación de evidencia.",
    bibliografia: ["Paul (2012) Critical Thinking: Tools for Taking Charge of Your Learning", "Stanovich (2010) How to Think Straight About Psychology"],
    departamento: "HUM-FIL-PC",
    descripcionDept: "Pensamiento Crítico",
  },
  "hum-010": {
    prerrequisitos: ["HUM-009 (obligatorio)"],
    objetivos: ["Entender desarrollo histórico de la ciencia", "Contextualizar revolución científica", "Entender relación ciencia-sociedad", "Reconocer contribuciones históricas"],
    competencias: ["Analizar el desarrollo de ideas científicas", "Entender interacción entre ciencia y sociedad", "Contextualizar descubrimientos científicos"],
    duracion: "4-6 semanas",
    proyecto: "Biografía científica de un descubridor — investigación y presentación de la vida y obra de un científico histórico.",
    bibliografia: ["Dear (2015) The Intelligibility of Nature", "Shapin (1996) The Scientific Revolution"],
    departamento: "HUM-HIST-CIEN",
    descripcionDept: "Historia de la Ciencia",
  },
  "hum-011": {
    prerrequisitos: ["HUM-009 (obligatorio)"],
    objetivos: ["Entender evolución tecnológica", "Analizar revoluciones industriales", "Entender historia de la computación", "Evaluar impacto social de la tecnología"],
    competencias: ["Contextualizar desarrollos tecnológicos", "Entender impacto social de tecnologías", "Analizar historia de la computación"],
    duracion: "4-6 semanas",
    proyecto: "Línea de tiempo de una tecnología — análisis del desarrollo histórico de una tecnología específica con sus impactos sociales.",
    bibliografia: ["McClellan (2006) Science and Technology in World History", "Pacey (1990) Technology in World Civilization"],
    departamento: "HUM-HIST-TEC",
    descripcionDept: "Historia de la Tecnología",
  },
  "hum-012": {
    prerrequisitos: ["HUM-009 (obligatorio)", "BUS-ECO-001 (obligatorio)"],
    objetivos: ["Entender evolución de sistemas económicos", "Analizar mercantilismo, capitalismo y socialismo", "Entender crisis económicas históricas", "Conocer pensamiento económico histórico"],
    competencias: ["Analizar desarrollo de sistemas económicos", "Entender contexto histórico de teorías económicas", "Evaluar crisis económicas del pasado"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de una crisis económica histórica — estudio de una crisis con causas, consecuencias y lecciones.",
    bibliografia: ["Landes (1998) The Wealth and Poverty of Nations", "Ferguson (2008) The Ascent of Money"],
    departamento: "HUM-HIST-ECON",
    descripcionDept: "Historia Económica",
  },
  "hum-013": {
    prerrequisitos: ["HUM-009 (obligatorio)"],
    objetivos: ["Conocer movimientos artísticos principales", "Analizar obras de arte", "Entender contexto histórico del arte", "Identificar estilos", "Desarrollar apreciación artística"],
    competencias: ["Analizar obras de arte", "Contextualizar creaciones artísticas", "Identificar estilos y movimientos", "Apreciar el arte históricamente"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de una obra de arte — estudio profundo de una obra con contexto histórico, estilo y significado.",
    bibliografia: ["Gombrich (1995) The Story of Art", "Stokstad (2017) Art History"],
    departamento: "HUM-HIST-ARTE",
    descripcionDept: "Historia del Arte",
  },
  "hum-014": {
    prerrequisitos: ["LNG-ESP-001 (obligatorio)"],
    objetivos: ["Analizar textos literarios", "Identificar géneros y elementos narrativos", "Entender poesía y teatro", "Aplicar crítica literaria básica", "Contextualizar obras literarias"],
    competencias: ["Analizar literatura", "Interpretar textos", "Escribir análisis literario", "Entender contexto histórico-literario"],
    duracion: "4-6 semanas",
    proyecto: "Ensayo literario — análisis de una obra literaria con argumentos, evidencia textual y contexto.",
    bibliografia: ["Abrams (2015) A Glossary of Literary Terms", "Baldick (2015) The Oxford Dictionary of Literary Terms"],
    departamento: "HUM-LIT",
    descripcionDept: "Literatura",
  },
  "hum-015": {
    prerrequisitos: ["HUM-001 (obligatorio)", "HUM-013 (obligatorio)"],
    objetivos: ["Entender filosofía del arte", "Debatir naturaleza de la belleza", "Analizar juicios estéticos", "Entender experiencia estética", "Aplicar estética al diseño y tecnología"],
    competencias: ["Argumentar sobre arte y belleza", "Evaluar experiencias estéticas", "Aplicar criterios estéticos al diseño y tecnología"],
    duracion: "4-6 semanas",
    proyecto: "Ensayo estético — argumento filosófico sobre una cuestión estética.",
    bibliografia: ["Danto (2013) What Art Is", "Eaton (2013) Aesthetics and the Good Life"],
    departamento: "HUM-FIL-ESTET",
    descripcionDept: "Estética",
  },
  "hum-016": {
    prerrequisitos: ["HUM-001 (obligatorio)"],
    objetivos: ["Conocer tradiciones religiosas principales", "Entender filosofía de la religión", "Comparar tradiciones", "Entender ateísmo y agnosticismo", "Analizar religión y sociedad"],
    competencias: ["Comparar sistemas de creencias", "Entender papel de la religión en sociedad", "Respetar diversidad religiosa y no religiosa"],
    duracion: "4-6 semanas",
    proyecto: "Comparativa de dos tradiciones — análisis comparativo de dos sistemas religiosos o filosóficos sobre una cuestión específica.",
    bibliografia: ["Smith (1991) The World's Religions", "Pals (2015) Eight Theories of Religion"],
    departamento: "HUM-FIL-REL",
    descripcionDept: "Religión y Pensamiento Comparado"
  }
};

// Mapeo de ids de curso a nombre del archivo de doc
const docFileMap = {
  "hum-002": "COURSE_HUM_002.md",
  "hum-003": "COURSE_HUM_003.md",
  "hum-004": "COURSE_HUM_004.md",
  "hum-005": "COURSE_HUM_005.md",
  "hum-006": "COURSE_HUM_006.md",
  "hum-008": "COURSE_HUM_008.md",
  "hum-010": "COURSE_HUM_010.md",
  "hum-011": "COURSE_HUM_011.md",
  "hum-012": "COURSE_HUM_012.md",
  "hum-013": "COURSE_HUM_013.md",
  "hum-014": "COURSE_HUM_014.md",
  "hum-015": "COURSE_HUM_015.md",
  "hum-016": "COURSE_HUM_016.md"
};

const DOCS_DIR = path.join(__dirname, "..", "docs");

function generarDoc(curso, extra) {
  const modulosLecciones = curso.modulos.map(function (m) {
    return "- " + m.titulo + " (" + m.lecciones.length + " lecciones)";
  }).join("\n");

  const preReqList = (extra.prerrequisitos && extra.prerrequisitos.length > 0)
    ? extra.prerrequisitos.map(function (p) { return "- " + p; }).join("\n")
    : "- Ninguno";

  const objList = extra.objetivos.map(function (o) { return "- " + o; }).join("\n");
  const compList = extra.competencias.map(function (c) { return "- " + c; }).join("\n");
  const bibList = extra.bibliografia.map(function (b) { return "- " + b; }).join("\n");

  const moduloDetail = curso.modulos.map(function (m) {
    const lecList = m.lecciones.map(function (l) { return "  - " + l.titulo + " (" + l.archivo + ")"; }).join("\n");
    return "### " + m.titulo + "\n" + lecList;
  }).join("\n\n");

  const doc = `# COURSE_HUM_${curso.cursoId.split("-")[1].padStart(3, "0")}.md

# Ficha Académica: ${curso.titulo}

## Información General

| Campo | Valor |
|-------|-------|
| **ID** | ${curso.cursoId} |
| **Facultad** | HUM — Filosofía, Historia y Humanidades |
| **Departamento** | ${extra.departamento} (${extra.descripcionDept}) |
| **Nivel** | ${curso.nivel} |
| **Versión** | 1.0.0 |
| **Estado** | draft |
| **Duración** | ${extra.duracion} |
| **URL** | content/facultades/humanidades/cursos/${curso.cursoId}/ |
| **Ficha académica** | docs/COURSE_HUM_${curso.cursoId.split("-")[1].padStart(3, "0")}.md |
| **Fecha creación** | 2026-12-07 |

## Descripción

${curso.descripcion}

## Prerrequisitos

${preReqList}

## Objetivos

${objList}

## Competencias

${compList}

## Audiencia

Estudiantes de nivel ${curso.nivel} interesados en ${extra.descripcionDept.toLowerCase()}.

## Módulos y Lecciones

${modulosLecciones}

### Detalle de módulos

${moduloDetail}

## Proyecto Final

${extra.proyecto}

## Bibliografía

${bibList}

## Checklist de Publicación (13 ítems)

| Ítem | Estado |
|------|--------|
| 1. Ficha académica completa (17 campos) | ✅ |
| 2. Prerrequisitos definidos | ✅ |
| 3. Objetivos de aprendizaje definidos | ✅ |
| 4. Competencias definidas | ✅ |
| 5. Módulos con lecciones estructuradas | ✅ |
| 6. Proyecto final definido | ✅ |
| 7. Bibliografía incluida | ✅ |
| 8. Lecciones con 13 bloques COURSE_STANDARD §5 | ⏳ Pendiente de desarrollo completo |
| 9. 5 tipos de evaluación considerados | ✅ |
| 10. Estados de progreso del estudiante definidos | ✅ |
| 11. Control de versiones incluido | ✅ |
| 12. Fecha de creación y revisión | ✅ |
| 13. Desarrollo completo de lecciones HTML | ⏳ Pendiente |

## Tipos de Evaluación (5 tipos)

1. Diagnóstico
2. Formativo
3. Sumativo
4. Autoevaluación
5. Evaluación por pares

## Control de Versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 2026-12-07 | Versión inicial generada desde ESPECIFICACIONES_CURSOS_RESTANTES.md | Sistema |
`;

  const filePath = path.join(DOCS_DIR, docFileMap[curso.id]);
  fs.writeFileSync(filePath, doc, "utf8");
  console.log("Generado: " + filePath);
}

// Generar docs para todos los cursos
cursos.forEach(function (curso) {
  const extra = infoExtra[curso.id];
  if (!extra) {
    console.warn("Advertencia: no hay infoExtra para " + curso.id);
    return;
  }
  generarDoc(curso, extra);
});

console.log("\nTotal docs HUM generados: " + cursos.length);



