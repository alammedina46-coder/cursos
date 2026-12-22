// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para CHM/BIO
// Lee definicion-cursos-chm.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-chm.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "chm-002": {
    prerrequisitos: ["CHM-001 (obligatorio)"],
    objetivos: ["Identificar grupos funcionales", "Predecir reacciones orgánicas simples", "Entender isomería", "Interpretar espectros básicos"],
    competencias: ["Clasificar compuestos orgánicos", "Predecir productos de reacciones", "Interpretar datos espectroscópicos simples"],
    duracion: "6-8 semanas",
    proyecto: "Síntesis de un compuesto orgánico simple — plan de síntesis y análisis de producto.",
    bibliografia: ["McMurry (2015) Organic Chemistry", "Wade (2016) Organic Chemistry"],
    departamento: "CHM-ORG",
    descripcionDept: "Química Orgánica",
  },
  "chm-003": {
    prerrequisitos: ["CHM-001 (obligatorio)"],
    objetivos: ["Entender química inorgánica", "Trabajar con complejos de coordinación", "Entender química de estado sólido", "Clasificar minerales"],
    competencias: ["Predecir propiedades de compuestos inorgánicos", "Entender estructura de materiales inorgánicos", "Trabajar con minerales"],
    duracion: "6-8 semanas",
    proyecto: "Síntesis de un complejo de coordinación — preparación y caracterización de un complejo metálico.",
    bibliografia: ["Housecroft (2018) Inorganic Chemistry", "Miessler (2014) Inorganic Chemistry"],
    departamento: "CHM-INO",
    descripcionDept: "Química Inorgánica",
  },
  "chm-004": {
    prerrequisitos: ["CHM-001 (obligatorio)"],
    objetivos: ["Realizar análisis químicos volumétricos y gravimétricos", "Usar espectroscopía y cromatografía", "Analizar errores", "Validar métodos"],
    competencias: ["Realizar análisis cuantitativo de muestras", "Usar instrumentos de análisis químico", "Validar procedimientos analíticos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de una muestra real — análisis químico completo de una muestra de interés ambiental o industrial.",
    bibliografia: ["Skoog (2017) Principles of Instrumental Analysis", "Harris (2015) Quantitative Chemical Analysis"],
    departamento: "CHM-ANA",
    descripcionDept: "Química Analítica",
  },
  "chm-005": {
    prerrequisitos: ["CHM-001 (obligatorio)", "MAT-CAL-002 (obligatorio)", "PHY-005 (obligatorio)"],
    objetivos: ["Aplicar termodinámica a sistemas químicos", "Analizar cinética de reacciones", "Entender equilibrio químico", "Aplicar electroquímica", "Introducirse a química cuántica"],
    competencias: ["Calcular cambios termodinámicos", "Modelar velocidades de reacción", "Entender equilibrio y electroquímica"],
    duracion: "8-10 semanas",
    proyecto: "Estudio cinético de una reacción — medición de velocidad de reacción y determinación de orden y constante de velocidad.",
    bibliografia: ["Atkins (2017) Physical Chemistry", "Engel (2019) Physical Chemistry"],
    departamento: "CHM-FIS",
    descripcionDept: "Fisicoquímica",
  },
  "chm-006": {
    prerrequisitos: ["CHM-002 (obligatorio)", "BIO-002 (obligatorio)"],
    objetivos: ["Entender estructura y función de biomoléculas", "Entender metabolismo y vías metabólicas", "Entender función de enzimas", "Comprender bioenergética"],
    competencias: ["Analizar rutas metabólicas", "Entender función enzimática", "Relacionar estructura y función de biomoléculas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de una vía metabólica — descripción detallada de una vía metabólica con regulación y enzimas clave.",
    bibliografia: ["Berg (2015) Biochemistry", "Voet (2016) Fundamentals of Biochemistry"],
    departamento: "CHM-BIOQ",
    descripcionDept: "Bioquímica",
  },
  "chm-007": {
    prerrequisitos: ["CHM-001 (obligatorio)", "BIO-005 (obligatorio)"],
    objetivos: ["Entender ecosistemas", "Identificar tipos de contaminación", "Comprender cambio climático", "Proponer soluciones de sostenibilidad"],
    competencias: ["Analizar problemas ambientales", "Proponer medidas de mitigación", "Entender conceptos de sostenibilidad"],
    duracion: "4-6 semanas",
    proyecto: "Plan de sostenibilidad para una comunidad — propuesta de medidas ambientales para una localidad.",
    bibliografia: ["Cunningham (2019) Environmental Science", "Miller (2018) Living in the Environment"],
    departamento: "CHM-AMB",
    descripcionDept: "Ciencias Ambientales",
  },
  "bio-002": {
    prerrequisitos: ["BIO-001 (obligatorio)"],
    objetivos: ["Aplicar leyes de Mendel", "Entender estructura de ADN y ARN", "Describir síntesis de proteínas", "Entender mutaciones básicas"],
    competencias: ["Resolver problemas de herencia", "Explicar flujo de información genética", "Entender bases de la ingeniería genética"],
    duracion: "6-8 semanas",
    proyecto: "Árbol genealógico y herencia de un rasgo — análisis de herencia en una familia o población simulada.",
    bibliografia: ["Klug (2019) Essentials of Genetics", "Pierce (2017) Genetics: A Conceptual Approach"],
    departamento: "BIO-GEN",
    descripcionDept: "Genética",
  },
  "bio-003": {
    prerrequisitos: ["BIO-002 (obligatorio)", "CHM-006 (obligatorio)"],
    objetivos: ["Entender replicación, transcripción y traducción", "Regular expresión génica", "Usar técnicas de biología molecular básica", "Entender CRISPR"],
    competencias: ["Diseñar experimentos de biología molecular básica", "Interpretar resultados de PCR y electroforesis", "Entender edición génica"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un experimento de PCR — diseño completo de un protocolo de PCR con justificación de cada paso.",
    bibliografia: ["Lodish (2016) Molecular Cell Biology", "Brown (2018) Molecular Biology"],
    departamento: "BIO-MOL",
    descripcionDept: "Biología Molecular",
  },
  "bio-004": {
    prerrequisitos: ["BIO-001 (obligatorio)"],
    objetivos: ["Clasificar microorganismos", "Hacer cultivos microbianos", "Identificar patógenos", "Entender control microbiano", "Entender inmunología básica"],
    competencias: ["Trabajar con microorganismos en laboratorio", "Identificar agentes infecciosos", "Aplicar medidas de control microbiano"],
    duracion: "6-8 semanas",
    proyecto: "Identificación de un microorganismo — proceso completo de cultivo, tinción e identificación de una muestra microbiana.",
    bibliografia: ["Tortora (2019) Microbiology: An Introduction", "Madigan (2017) Brock Biology of Microorganisms"],
    departamento: "BIO-MIC",
    descripcionDept: "Microbiología",
  },
  "bio-005": {
    prerrequisitos: ["BIO-001 (obligatorio)"],
    objetivos: ["Entender estructura de ecosistemas", "Analizar interacciones ecológicas", "Entender ciclos biogeoquímicos", "Comprender sucesión y conservación"],
    competencias: ["Analizar ecosistemas", "Evaluar interacciones entre especies", "Proponer medidas de conservación"],
    duracion: "4-6 semanas",
    proyecto: "Estudio de un ecosistema local — caracterización de un ecosistema con análisis de interacciones y biodiversidad.",
    bibliografia: ["Begon (2006) Ecology: From Individuals to Ecosystems", "Molles (2016) Ecology: Concepts and Applications"],
    departamento: "BIO-ECO",
    descripcionDept: "Ecología",
  },
  "bio-006": {
    prerrequisitos: ["BIO-002 (obligatorio)"],
    objetivos: ["Entender teoría de la evolución", "Explicar selección natural", "Entender especiación", "Interpretar filogenias", "Evaluar evidencia evolutiva"],
    competencias: ["Analizar evidencia de evolución", "Construir filogenias simples", "Explicar procesos evolutivos"],
    duracion: "4-6 semanas",
    proyecto: "Árbol filogenético de un grupo de organismos — construcción y análisis de un árbol filogenético basado en características morfológicas o moleculares.",
    bibliografia: ["Futuyma (2017) Evolution", "Ridley (2004) Evolution"],
    departamento: "BIO-EVO",
    descripcionDept: "Evolución",
  },
  "bio-007": {
    prerrequisitos: ["BIO-001 (obligatorio)", "PHY-001 (obligatorio)"],
    objetivos: ["Entender estructura y función del sistema nervioso", "Describir potenciales de acción y sinapsis", "Entender sistemas sensoriales y motores", "Relacionar cerebro y comportamiento"],
    competencias: ["Explicar comunicación neuronal", "Analizar funciones cerebrales básicas", "Entender bases biológicas del comportamiento"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de una función cerebral — descripción detallada de una función cerebral con bases neuronales y evidencia científica.",
    bibliografia: ["Kandel (2012) Principles of Neural Science", "Bear (2015) Neuroscience: Exploring the Brain"],
    departamento: "BIO-NEU",
    descripcionDept: "Neurociencia"
  }
};

const CHECKLIST_ITEMS = [
  { id: "objetivos", texto: "Tiene objetivos de aprendizaje medibles."},
  { id: "prerrequisitos", texto: "Tiene prerrequisitos correctamente definidos."},
  { id: "secuencia", texto: "La secuencia pedagógica es coherente."},
  { id: "no-presupone", texto: "No presupone conocimientos no enseñados."},
  { id: "explicaciones", texto: "Las explicaciones son completas y correctas."},
  { id: "ejemplos", texto: "Los ejemplos están verificados."},
  { id: "ejercicios", texto: "Los ejercicios tienen soluciones o criterios de corrección."},
  { id: "evaluaciones", texto: "Las evaluaciones miden los objetivos del curso."},
  { id: "proyecto", texto: "Tiene un proyecto o aplicación integradora cuando corresponde."},
  { id: "bibliografia", texto: "Tiene fuentes bibliográficas verificables."},
  { id: "actualidad", texto: "Tiene revisión de actualidad cuando corresponde."},
  { id: "accesibilidad", texto: "Tiene revisión de accesibilidad y legibilidad."},
  { id: "version-revisor", texto: "Tiene versión y responsable de revisión."},
];

const EVALUATION_TYPES = [
  { id: "diagnostico", nombre: "Diagnóstico", descripcion: "Evaluación inicial para conocer el nivel del estudiante."},
  { id: "formativa", nombre: "Formativa", descripcion: "Evaluación durante el aprendizaje para retroalimentar."},
  { id: "practica", nombre: "Práctica", descripcion: "Ejercicios prácticos para consolidar conocimientos."},
  { id: "integrativa", nombre: "Integrativa", descripcion: "Evaluación que integra varios módulos del curso."},
  { id: "final", nombre: "Final", descripcion: "Evaluación final de certificación del curso."},
];

function generarDoc(curso, info) {
  const modulosHtml = curso.modulos.map((mod, mi) => {
    const leccionesHtml = mod.lecciones.map((le, li) => {
      const num = (mi + 1).toString().padStart(2, "0") + "-" + (li + 1).toString().padStart(2, "0");
      const idLeccion = `${curso.cursoId}-M${(mi + 1).toString().padStart(2, "0")}-L${(li + 1).toString().padStart(2, "0")}`;
      return `        - **Lección ${num}** [${le.titulo}] (${le.archivo}) — ID: ${idLeccion}`;
    }).join("\n");
    return `    - **Módulo ${mi + 1}: ${mod.titulo}**\n${leccionesHtml}`;
  }).join("\n");

  const prerrequisitosHtml = info.prerrequisitos.map(p => `    - ${p}`).join("\n");
  const objetivosHtml = info.objetivos.map(o => `    - ${o}`).join("\n");
  const competenciasHtml = info.competencias.map(c => `    - ${c}`).join("\n");
  const bibliografiaHtml = info.bibliografia.map(b => `    - ${b}`).join("\n");
  const checklistHtml = CHECKLIST_ITEMS.map(i => `    - [ ] ${i.texto}`).join("\n");
  const evaluacionesHtml = EVALUATION_TYPES.map(e => `    - **${e.nombre}**: ${e.descripcion}`).join("\n");

  return `# ${curso.titulo}

**ID del curso:** ${curso.cursoId}
**Facultad:** CHM/BIO — Química y Ciencias Naturales
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** content/facultades/quimica-y-ciencias-naturales/cursos/${curso.cursoId}/index.html
**Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md
**Fecha de creación:** 7 de diciembre de 2026
**Última actualización:** 7 de diciembre de 2026

---

## 1. Descripción del curso

${curso.descripcion}

---

## 2. Prerrequisitos

${prerrequisitosHtml}

---

## 3. Objetivos de aprendizaje

${objetivosHtml}

---

## 4. Competencias

${competenciasHtml}

---

## 5. Audiencia objetivo

- Estudiantes sin conocimientos previos en ${curso.titulo.toLowerCase()}
- Personas interesadas en ${curso.titulo.toLowerCase()}
- Estudiantes de nivel ${curso.nivel} de la Facultad de Química y Ciencias Naturales

---

## 6. Duración estimada

${info.duracion}

---

## 7. Módulos y lecciones

${modulosHtml}

---

## 8. Proyecto final

**Título:** ${info.proyecto}
**Descripción:** Proyecto integrador que aplica los conceptos aprendidos a lo largo del curso.

---

## 9. Bibliografía

${bibliografiaHtml}

---

## 10. Tipos de evaluación (5 tipos)

${evaluacionesHtml}

---

## 11. Estados de progreso del estudiante

- **not_started**: No iniciado
- **in_progress**: En progreso
- **practiced**: Practicado
- **mastered**: Dominado

---

## 12. Checklist de publicación (13 ítems)

${checklistHtml}

---

## 13. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 7 de diciembre de 2026 | Versión inicial | Open Knowledge |

---

*Generado automáticamente por Open Knowledge — Sistema de generación de cursos académicos*
`;
}

// Generar todos los docs
let generados = 0;
for (const curso of cursos) {
  const info = infoExtra[curso.id];
  if (!info) {
    console.log(`  SALTADO: ${curso.id} (sin info extra)`);
    continue;
  }
  const nombreArchivo = `COURSE_${curso.cursoId.replace("-", "_")}.md`;
  const rutaArchivo = path.join("docs", nombreArchivo);
  const contenido = generarDoc(curso, info);
  fs.writeFileSync(rutaArchivo, contenido, "utf8");
  generados++;
  console.log(`  CREADO: ${nombreArchivo}`);
}

console.log(`\nTotal: ${generados} docs generados en docs/`);




