// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para HLT
// Lee definicion-cursos-hlt.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-hlt.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "hlt-002": {
    prerrequisitos: ["HLT-001 (obligatorio)"],
    objetivos: ["Entender funciones corporales", "Explicar homeostasis", "Describir sistemas fisiológicos", "Entender regulación e integración"],
    competencias: ["Explicar cómo funcionan los sistemas corporales", "Entender mecanismos de regulación", "Relacionar estructura y función"],
    duracion: "4-6 semanas",
    proyecto: "Informe de fisiología de un sistema corporal — descripción detallada de la fisiología de un sistema específico.",
    bibliografia: ["Marieb (2018) Human Anatomy & Physiology", "Guyton (2016) Textbook of Medical Physiology"],
    departamento: "HLT-FIS",
    descripcionDept: "Fisiología Humana",
  },
  "hlt-003": {
    prerrequisitos: ["HLT-002 (obligatorio)", "PHY-002 (obligatorio)"],
    objetivos: ["Aplicar mecánica al movimiento humano", "Analizar fuerzas en el cuerpo", "Entender ergonomía", "Prevenir lesiones biomecánicas"],
    competencias: ["Analizar movimiento humano desde la física", "Evaluar riesgos biomecánicos", "Aplicar principios ergonómicos"],
    duracion: "4-6 semanas",
    proyecto: "Análisis biomecánico de un gesto deportivo — análisis de fuerzas y movimiento en un gesto deportivo específico.",
    bibliografia: ["Hall (2018) Basic Biomechanics", "Nordin (2012) Basic Biomechanics of the Musculoskeletal System"],
    departamento: "HLT-BIO",
    descripcionDept: "Biomecánica",
  },
  "hlt-004": {
    prerrequisitos: ["HLT-002 (obligatorio)"],
    objetivos: ["Entender respuesta fisiológica al ejercicio", "Describir sistemas energéticos", "Entender adaptación al entrenamiento", "Analizar fatiga y recuperación"],
    competencias: ["Explicar cómo el cuerpo responde al ejercicio", "Diseñar principios básicos de entrenamiento", "Entender límites del rendimiento"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de respuesta fisiológica al ejercicio — medición y análisis de respuestas cardíacas y respiratorias al ejercicio.",
    bibliografia: ["McArdle (2018) Exercise Physiology", "Powers (2019) Exercise Physiology"],
    departamento: "HLT-FIE",
    descripcionDept: "Fisiología del Ejercicio",
  },
  "hlt-005": {
    prerrequisitos: ["CHM-001 (recomendado)"],
    objetivos: ["Identificar nutrientes esenciales", "Entender digestión y absorción", "Conocer requerimientos nutricionales", "Leer etiquetas de alimentos", "Planificar dietas equilibradas"],
    competencias: ["Evaluar calidad nutricional de alimentos", "Planificar dietas básicas", "Entender funciones de nutrientes"],
    duracion: "3-4 semanas",
    proyecto: "Plan de alimentación equilibrada — diseño de un plan de comidas para una semana con balance de macronutrientes.",
    bibliografia: ["Whitney (2019) Understanding Nutrition", "Brown (2018) Nutrition: Concepts and Controversies"],
    departamento: "HLT-NUT",
    descripcionDept: "Nutrición Humana",
  },
  "hlt-006": {
    prerrequisitos: ["HLT-005 (obligatorio)", "CHM-006 (obligatorio)"],
    objetivos: ["Entender metabolismo de nutrientes", "Describir bioenergética humana", "Entender función de enzimas", "Conocer papel de vitaminas y cofactores"],
    competencias: ["Explicar rutas metabólicas humanas", "Relacionar bioquímica con nutrición y salud", "Entender función enzimática"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de una ruta metabólica humana — descripción detallada de una vía metabólica con regulación y relación con la salud.",
    bibliografia: ["Berg (2015) Biochemistry", "Mathews (2012) Biochemistry"],
    departamento: "HLT-BQH",
    descripcionDept: "Bioquímica Humana",
  },
  "hlt-007": {
    prerrequisitos: ["HLT-002 (obligatorio)", "HLT-004 (obligatorio)"],
    objetivos: ["Aplicar principios de entrenamiento", "Diseñar periodización", "Diferenciar tipos de entrenamiento", "Evaluar condición física", "Crear programas de entrenamiento"],
    competencias: ["Diseñar programas de entrenamiento", "Evaluar nivel de condición física", "Aplicar principios de periodización"],
    duracion: "6-8 semanas",
    proyecto: "Programa de entrenamiento personalizado — diseño de un programa de 12 semanas con objetivos, periodización y evaluación.",
    bibliografia: ["Bompa (2015) Periodization Training for Sports", "NSCA (2016) Essentials of Strength Training and Conditioning"],
    departamento: "HLT-ENT",
    descripcionDept: "Ciencias del Entrenamiento",
  },
  "hlt-008": {
    prerrequisitos: ["HLT-007 (obligatorio)"],
    objetivos: ["Entender mecanismos de hipertrofia", "Diseñar entrenamiento de fuerza para hipertrofia", "Manejar volumen e intensidad", "Aplicar progresión", "Entender nutrición para hipertrofia"],
    competencias: ["Diseñar programas de hipertrofia", "Ajustar variables de entrenamiento", "Recomendar nutrición básica para ganancia muscular"],
    duracion: "4-6 semanas",
    proyecto: "Programa de hipertrofia de 8 semanas — diseño completo con ejercicios, series, repeticiones, progresión y pautas nutricionales.",
    bibliografia: ["Schoenfeld (2016) Science and Development of Muscle Hypertrophy", "Zatsiorsky (2006) Science and Practice of Strength Training"],
    departamento: "HLT-HIP",
    descripcionDept: "Hipertrofia Muscular",
  },
  "hlt-009": {
    prerrequisitos: ["HLT-007 (obligatorio)"],
    objetivos: ["Entrenar fuerza máxima y potencia", "Aplicar pliometría", "Entender levantamiento olímpico básico", "Probar fuerza (1RM)", "Programar fuerza y potencia"],
    competencias: ["Diseñar programas de fuerza y potencia", "Ejecutar ejercicios pliométricos", "Evaluar fuerza máxima"],
    duracion: "4-6 semanas",
    proyecto: "Programa de fuerza y potencia para un atleta — diseño específico para un deporte con pruebas y programación.",
    bibliografia: ["Stone (2007) Periodization-Ready Strength Training Programs", "Haff (2015) Periodization: Theory and Methodology of Training"],
    departamento: "HLT-FYP",
    descripcionDept: "Fuerza y Potencia",
  },
  "hlt-010": {
    prerrequisitos: ["HLT-004 (obligatorio)", "HLT-007 (obligatorio)"],
    objetivos: ["Entrenar resistencia aeróbica", "Usar zonas de frecuencia cardíaca", "Diferenciar entrenamiento continuo e intervalos", "Entender VO2 máx", "Programar resistencia"],
    competencias: ["Diseñar programas de resistencia cardiovascular", "Monitorear intensidad de esfuerzo", "Evaluar capacidad aeróbica"],
    duracion: "4-6 semanas",
    proyecto: "Programa de resistencia para una carrera de 10K — diseño de entrenamiento progresivo con monitoreo de intensidad.",
    bibliografia: ["Daniels (2013) Daniels' Running Formula", "Friel (2019) The Cyclist's Training Bible"],
    departamento: "HLT-RES",
    descripcionDept: "Resistencia Cardiovascular",
  },
  "hlt-011": {
    prerrequisitos: ["HLT-002 (obligatorio)"],
    objetivos: ["Mejorar movilidad articular y flexibilidad", "Aplicar estiramientos estáticos y dinámicos", "Evaluar rango de movimiento", "Prevenir lesiones por falta de movilidad"],
    competencias: ["Diseñar rutinas de movilidad", "Realizar estiramientos adecuados", "Evaluar limitaciones de movimiento"],
    duracion: "2-3 semanas",
    proyecto: "Rutina de movilidad personalizada — diseño de una rutina diaria de movilidad para una articulación o región corporal específica.",
    bibliografia: ["Kiely (2019) The Complete Guide to Mobility Training", "Spector (2017) Stretching Anatomy"],
    departamento: "HLT-MOV",
    descripcionDept: "Movilidad y Flexibilidad",
  },
  "hlt-012": {
    prerrequisitos: ["HLT-007 (obligatorio)"],
    objetivos: ["Entender procesos de recuperación", "Aplicar técnicas de recuperación", "Reconocer signos de sobreentrenamiento", "Equilibrar entrenamiento y recuperación"],
    competencias: ["Diseñar estrategias de recuperación", "Identificar sobreentrenamiento", "Optimizar descanso para rendimiento"],
    duracion: "2-3 semanas",
    proyecto: "Plan de recuperación para un atleta — diseño de estrategias de recuperación integradas a un programa de entrenamiento.",
    bibliografia: ["Peake (2018) Recovery for Performance in Sport", "Hausswirth (2011) Recovery for Performance in Sport"],
    departamento: "HLT-REC",
    descripcionDept: "Recuperación",
  },
  "hlt-013": {
    prerrequisitos: ["HLT-002 (obligatorio)"],
    objetivos: ["Entender fisiología del sueño", "Describir ciclos del sueño", "Aplicar higiene del sueño", "Entender relación sueño-rendimiento", "Usar estrategias para mejorar el sueño"],
    competencias: ["Evaluar calidad del sueño", "Recomendar mejoras de higiene del sueño", "Entender impacto del sueño en salud y rendimiento"],
    duracion: "2-3 semanas",
    proyecto: "Diario de sueño y plan de mejora — registro de sueño durante 2 semanas con análisis y plan de mejoras.",
    bibliografia: ["Walker (2017) Why We Sleep", "Hirshkowitz (2015) National Sleep Foundation's sleep time duration recommendations"],
    departamento: "HLT-SUE",
    descripcionDept: "Sueño",
  },
  "hlt-014": {
    prerrequisitos: ["HLT-007 (obligatorio)"],
    objetivos: ["Entender factores psicológicos en el deporte", "Aplicar técnicas de motivación y concentración", "Manejar ansiedad competitiva", "Usar visualización", "Establecer metas deportivas"],
    competencias: ["Aplicar técnicas psicológicas para mejorar rendimiento deportivo", "Gestionar ansiedad", "Fomentar resiliencia"],
    duracion: "4-6 semanas",
    proyecto: "Plan de habilidades mentales para un atleta — diseño de estrategias psicológicas para mejorar el rendimiento deportivo.",
    bibliografia: ["Weinberg (2018) Foundations of Sport and Exercise Psychology", "Gill (2017) Psychological Dynamics of Sport and Exercise"],
    departamento: "HLT-PSD",
    descripcionDept: "Psicología Deportiva",
  },
  "hlt-015": {
    prerrequisitos: ["MAT-STA-002 (obligatorio)", "BIO-001 (obligatorio)"],
    objetivos: ["Aplicar principios de medicina basada en evidencia", "Buscar y evaluar evidencia científica", "Entender jerarquía de evidencia", "Aplicar resultados a decisiones de salud"],
    competencias: ["Buscar y evaluar evidencia científica", "Interpretar estudios clínicos", "Tomar decisiones de salud basadas en evidencia"],
    duracion: "4-6 semanas",
    proyecto: "Revisión de evidencia sobre una intervención de salud — búsqueda, evaluación y síntesis de evidencia sobre un tema de salud específico.",
    bibliografia: ["Sackett (2000) Evidence-Based Medicine", "Greenhalgh (2019) How to Read a Paper"],
    departamento: "HLT-EBE",
    descripcionDept: "Medicina Basada en Evidencia",
  },
  "hlt-016": {
    prerrequisitos: ["HLT-002 (obligatorio)", "BIO-007 (obligatorio)"],
    objetivos: ["Entender fisiología del sistema nervioso", "Describir transmisión sináptica", "Analizar sistemas sensoriales y motores", "Entender sistema nervioso autónomo"],
    competencias: ["Explicar comunicación neuronal", "Entender bases fisiológicas de la función y disfunción neurológica"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de una función neurológica — descripción detallada de una función del sistema nervioso con base fisiológica y evidencia científica.",
    bibliografia: ["Kandel (2012) Principles of Neural Science", "Bear (2015) Neuroscience: Exploring the Brain"],
    departamento: "HLT-NFI",
    descripcionDept: "Neurofisiología"
  }
};

// Contar lecciones totales
function contarLecciones(curso) {
  let total = 0;
  curso.modulos.forEach(function (m) { total += m.lecciones.length; });
  return total;
}

// Fecha actual
const fecha = new Date().toISOString().split("T")[0];

// Generar docs
const docsDir = path.join(__dirname, "..", "docs");
if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });

cursos.forEach(function (curso) {
  const extra = infoExtra[curso.id] || {};
  const leccionesTotales = contarLecciones(curso);
  const modulosTexto = curso.modulos.map(function (m) {
    const lesTexto = m.lecciones.map(function (l) { return "- " + l.titulo + " (" + l.archivo + ")"; }).join("\n");
    return "### " + m.titulo + "\n" + lesTexto;
  }).join("\n\n");

  const prerrequisitosTexto = extra.prerrequisitos && extra.prerrequisitos.length > 0
    ? extra.prerrequisitos.map(function (p) { return "- " + p; }).join("\n")
    : "- Ninguno";

  const objetivosTexto = extra.objetivos && extra.objetivos.length > 0
    ? extra.objetivos.map(function (o) { return "- " + o; }).join("\n")
    : "- Sin objetivos definidos";

  const competenciasTexto = extra.competencias && extra.competencias.length > 0
    ? extra.competencias.map(function (c) { return "- " + c; }).join("\n")
    : "- Sin competencias definidas";

  const bibliografiaTexto = extra.bibliografia && extra.bibliografia.length > 0
    ? extra.bibliografia.map(function (b) { return "- " + b; }).join("\n")
    : "- Sin bibliografía definida";

  const contenido = `# ${curso.titulo}\n\n` +
  `---\n\n` +
  `## Ficha Académica\n\n` +
  `- **ID:** ${curso.cursoId}\n` +
  `- **Facultad:** ${curso.facultad}\n` +
  `- **Departamento:** ${extra.departamento || "HLT-GEN"}\n` +
  `- **Nivel:** ${curso.nivel}\n` +
  `- **Versión:** 1.0.0\n` +
  `- **Estado:** draft\n` +
  `- **Duración:** ${extra.duracion || "4-6 semanas"}\n` +
  `- **URL:** content/facultades/salud-y-rendimiento/cursos/${curso.cursoId}/index.html\n` +
  `- **Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md\n` +
  `- **Fecha creación:** ${fecha}\n` +
  `- **Descripción:** ${curso.descripcion}\n` +
  `- **Prerrequisitos:**\n${prerrequisitosTexto}\n` +
  `- **Objetivos:**\n${objetivosTexto}\n` +
  `- **Competencias:**\n${competenciasTexto}\n` +
  `- **Audiencia:** Estudiantes de nivel ${curso.nivel} de la facultad ${curso.facultad}\n` +
  `- **Duración estimada:** ${extra.duracion || "4-6 semanas"}\n` +
  `- **Módulos y lecciones:**\n${modulosTexto}\n` +
  `- **Lecciones totales:** ${leccionesTotales}\n` +
  `- **Módulos totales:** ${curso.modulos.length}\n` +
  `- **Proyecto final:** ${extra.proyecto || "Sin proyecto definido"}\n` +
  `- **Bibliografía:**\n${bibliografiaTexto}\n` +
  `- **Checklist publicación (13 ítems):**\n` +
  `  1. [ ] ID de curso definido\n` +
  `  2. [ ] Ficha académica completa (17 campos)\n` +
  `  3. [ ] Módulos con IDs\n` +
  `  4. [ ] Lecciones con 13 bloques (COURSE_STANDARD §5)\n` +
  `  5. [ ] 5 tipos de evaluación definidos\n` +
  `  6. [ ] Proyecto final especificado\n` +
  `  7. [ ] Bibliografía incluida\n` +
  `  8. [ ] Prerrequisitos documentados\n` +
  `  9. [ ] Objetivos de aprendizaje\n` +
  `  10. [ ] Competencias desarrolladas\n` +
  `  11. [ ] Audiencia identificada\n` +
  `  12. [ ] Control de versiones\n` +
  `  13. [⏳] Desarrollo completo de lecciones HTML (pendiente)\n` +
  `- **5 tipos de evaluación:** Diagnóstica, Formativa, Sumativa, Autoevaluación, Pares\n` +
  `- **Control de versiones:** v1.0.0 - ${fecha} - Versión inicial\n` +
  `---\n`;

  const nombreArchivo = "COURSE_" + curso.cursoId.replace("-", "_") + ".md";
  const rutaArchivo = path.join(docsDir, nombreArchivo);
  fs.writeFileSync(rutaArchivo, contenido, "utf8");
  console.log("Generado: " + nombreArchivo);
});

console.log("\nTotal: " + cursos.length + " docs generados para HLT");




