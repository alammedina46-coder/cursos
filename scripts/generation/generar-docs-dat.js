// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para DAT
// Lee definicion-cursos-dat.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-dat.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md (líneas 838-1039)
const infoExtra = {
  "dat-ds-002": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Manipular datos con Python", "Usar estructuras de datos", "Aplicar funciones de análisis", "Introducirse a NumPy y pandas"],
    competencias: ["Escribir scripts de análisis de datos", "Manejar datasets en memoria", "Usar librerías básicas de análisis"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de un dataset de ventas — limpieza y resumen de datos con Python",
    bibliografia: ["McKinney (2022) Python for Data Analysis", "VanderPlas (2016) Python Data Science Handbook"],
    departamento: "DAT-DS",
    descripcionDept: "Ciencia de datos",
  },
  "dat-ds-003": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)", "MAT-LIN-003 (recomendado)"],
    objetivos: ["Crear y manipular arrays de NumPy", "Usar operaciones vectorizadas", "Aplicar broadcasting", "Hacer álgebra lineal básica"],
    competencias: ["Procesar datos numéricos eficientemente", "Implementar operaciones matriciales", "Optimizar cálculos numéricos"],
    duracion: "3-4 semanas",
    proyecto: "Procesamiento de señales con NumPy — operaciones sobre datos de sensores",
    bibliografia: ["Harris (2020) Array programming with NumPy", "Oliphant (2006) A guide to NumPy"],
    departamento: "DAT-DS",
    descripcionDept: "NumPy",
  },
  "dat-ds-004": {
    prerrequisitos: ["DAT-DS-002", "DAT-DS-003"],
    objetivos: ["Crear y manipular DataFrames", "Filtrar y agregar datos", "Hacer joins", "Manejar datos faltantes", "Trabajar con fechas"],
    competencias: ["Limpiar y transformar datos", "Combinar datasets", "Preparar datos para análisis"],
    duracion: "4-6 semanas",
    proyecto: "Limpieza y combinación de datasets — preparación de datos de múltiples fuentes",
    bibliografia: ["McKinney (2022) Python for Data Analysis", "Chen (2022) Pandas for Everyone"],
    departamento: "DAT-DS",
    descripcionDept: "Pandas",
  },
  "dat-ds-005": {
    prerrequisitos: ["DAT-DS-004 (obligatorio)"],
    objetivos: ["Crear visualizaciones efectivas", "Usar matplotlib y seaborn", "Hacer gráficos interactivos con plotly", "Diseñar paneles"],
    competencias: ["Comunicar datos visualmente", "Elegir el gráfico adecuado", "Crear dashboards interactivos"],
    duracion: "4-6 semanas",
    proyecto: "Dashboard ejecutivo — panel interactivo con KPIs de un negocio",
    bibliografia: ["Cairo (2016) The Functional Art", "Few (2012) Show Me the Numbers"],
    departamento: "DAT-DS",
    descripcionDept: "Visualización de datos",
  },
  "dat-ds-006": {
    prerrequisitos: ["DAT-DS-005", "MAT-STA-001"],
    objetivos: ["Realizar EDA completo", "Detectar outliers", "Analizar correlaciones", "Generar hipótesis a partir de datos"],
    competencias: ["Explorar datasets de forma sistemática", "Identificar patrones y anomalías", "Formular preguntas de investigación"],
    duracion: "4-6 semanas",
    proyecto: "Informe de EDA de un dataset público — análisis exploratorio completo con visualizaciones y hallazgos",
    bibliografia: ["Healy (2018) Data Visualization", "Wickham (2014) Tidy Data"],
    departamento: "DAT-DS",
    descripcionDept: "Análisis exploratorio",
  },
  "dat-ds-007": {
    prerrequisitos: ["MAT-STA-002 (obligatorio)"],
    objetivos: ["Aplicar técnicas estadísticas a datos reales", "Interpretar resultados", "Tomar decisiones basadas en evidencia estadística"],
    competencias: ["Diseñar experimentos", "Analizar resultados estadísticos", "Comunicar conclusiones estadísticas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de efectividad de un tratamiento — estudio estadístico completo con datos reales o simulados",
    bibliografia: ["Altman (1999) Practical Statistics for Medical Research", "Crawley (2012) Statistics: An Introduction using R"],
    departamento: "DAT-DS",
    descripcionDept: "Estadística aplicada",
  },
  "dat-ds-008": {
    prerrequisitos: ["CSC-DBS-002 (obligatorio)"],
    objetivos: ["Escribir consultas SQL para análisis", "Usar funciones de ventana", "Optimizar consultas", "Extraer insights de bases de datos"],
    competencias: ["Extraer datos para análisis", "Crear reportes con SQL", "Optimizar rendimiento de consultas"],
    duracion: "3-4 semanas",
    proyecto: "Reporte de ventas con SQL — consultas complejas para análisis de negocio",
    bibliografia: ["Fehily (2018) SQL: Visual QuickStart Guide", "Castro (2012) SQL: Visual QuickStart Guide"],
    departamento: "DAT-DS",
    descripcionDept: "SQL para análisis",
  },
  "dat-ds-009": {
    prerrequisitos: ["DAT-DS-001", "IAI-ML-001 (recomendado)"],
    objetivos: ["Descubrir patrones en datos", "Aplicar reglas de asociación", "Hacer clustering", "Detectar anomalías", "Evaluar modelos de minería"],
    competencias: ["Extraer conocimiento de grandes datasets", "Identificar patrones ocultos", "Aplicar técnicas de minería a problemas de negocio"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de cesta de compras — descubrimiento de reglas de asociación en datos de transacciones",
    bibliografia: ["Tan (2005) Introduction to Data Mining", "Han (2011) Data Mining: Concepts and Techniques"],
    departamento: "DAT-DS",
    descripcionDept: "Data Mining",
  },
  "dat-de-001": {
    prerrequisitos: ["CSC-DBS-001 (obligatorio)", "CSC-PRO-003 (obligatorio)"],
    objetivos: ["Construir pipelines de datos", "Implementar ETL", "Garantizar calidad de datos", "Orquestar procesos", "Diseñar almacenamiento de datos"],
    competencias: ["Construir infraestructura de datos", "Automatizar flujos de datos", "Garantizar confiabilidad de datos"],
    duracion: "6-8 semanas",
    proyecto: "Pipeline de datos para una startup — arquitectura completa de ingesta y transformación",
    bibliografia: ["Kleppmann (2017) Designing Data-Intensive Applications", "Moniruzzaman (2012) Data Engineering"],
    departamento: "DAT-DE",
    descripcionDept: "Ingeniería de datos",
  },
  "dat-de-002": {
    prerrequisitos: ["DAT-DE-001 (obligatorio)"],
    objetivos: ["Implementar procesos ETL y ELT", "Usar herramientas de orquestación", "Transformar datos en destino", "Monitorear pipelines"],
    competencias: ["Diseñar flujos de extracción y carga", "Automatizar transformaciones", "Garantizar integridad en pipelines"],
    duracion: "4-6 semanas",
    proyecto: "Pipeline ETL de datos de sensores — extracción, transformación y carga de datos IoT",
    bibliografia: ["Kimball (2008) The Data Warehouse ETL Toolkit", "Wrembel (2014) Data Warehouses and OLAP"],
    departamento: "DAT-DE",
    descripcionDept: "ETL y ELT",
  },
  "dat-de-003": {
    prerrequisitos: ["DAT-DE-001 (obligatorio)"],
    objetivos: ["Diseñar data warehouses", "Aplicar modelado dimensional", "Optimizar consultas analíticas", "Entender almacenamiento columnar"],
    competencias: ["Diseñar esquemas de data warehouse", "Optimizar consultas OLAP", "Gestionar grandes volúmenes de datos analíticos"],
    duracion: "6-8 semanas",
    proyecto: "Data warehouse de ventas minoristas — diseño completo con modelado dimensional",
    bibliografia: ["Kimball (2002) The Data Warehouse Toolkit", "Inmon (2005) Building the Data Warehouse"],
    departamento: "DAT-DE",
    descripcionDept: "Data Warehousing",
  },
  "dat-de-004": {
    prerrequisitos: ["DAT-DE-002 (obligatorio)", "CSC-NET-002 (obligatorio)"],
    objetivos: ["Entender conceptos de Big Data", "Usar Hadoop y Spark", "Procesar datos distribuidos", "Trabajar con streaming"],
    competencias: ["Procesar grandes volúmenes de datos", "Implementar jobs de Spark", "Diseñar arquitecturas de Big Data"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de logs de servidor con Spark — procesamiento distribuido de grandes volúmenes de datos",
    bibliografia: ["White (2012) Hadoop: The Definitive Guide", "Zaharia (2015) Spark: The Definitive Guide"],
    departamento: "DAT-DE",
    descripcionDept: "Big Data",
  },
  "dat-de-005": {
    prerrequisitos: ["DAT-DE-001 (obligatorio)", "CSC-PRO-003 (obligatorio)"],
    objetivos: ["Usar Spark para procesamiento distribuido", "Trabajar con DataFrames", "Hacer consultas con Spark SQL", "Procesar streaming"],
    competencias: ["Desarrollar aplicaciones de Spark", "Optimizar jobs distribuidos", "Desplegar en clusters"],
    duracion: "6-8 semanas",
    proyecto: "Procesamiento de eventos en tiempo real con Spark Streaming — pipeline de streaming con agregaciones",
    bibliografia: ["Konwinski (2020) Learning Spark", "Karau (2017) High Performance Spark"],
    departamento: "DAT-DE",
    descripcionDept: "Apache Spark",
  },
  "dat-de-006": {
    prerrequisitos: ["MAT-STA-002 (obligatorio)", "DAT-DS-005 (obligatorio)"],
    objetivos: ["Analizar series temporales", "Identificar tendencia y estacionalidad", "Ajustar modelos ARIMA", "Hacer predicciones", "Detectar anomalías"],
    competencias: ["Modelar datos temporales", "Pronosticar valores futuros", "Identificar patrones estacionales"],
    duracion: "6-8 semanas",
    proyecto: "Pronóstico de demanda de energía — modelo de series temporales para predicción de consumo",
    bibliografia: ["Hyndman (2018) Forecasting: Principles and Practice", "Shumway (2017) Time Series Analysis and Its Applications"],
    departamento: "DAT-DE",
    descripcionDept: "Series temporales",
  },
  "dat-bi-001": {
    prerrequisitos: ["DAT-DE-001 (obligatorio)"],
    objetivos: ["Implementar gobernanza de datos", "Definir políticas", "Gestionar calidad", "Asegurar cumplimiento", "Rastrear linaje de datos"],
    competencias: ["Establecer frameworks de gobernanza", "Auditar calidad de datos", "Cumplir regulaciones de privacidad"],
    duracion: "4-6 semanas",
    proyecto: "Framework de gobernanza de datos para una empresa — políticas y procedimientos de gobernanza",
    bibliografia: ["Ladley (2019) Data Governance", "Taylor (2017) Data Governance: How to Design, Deploy and Sustain an Effective Data Governance Program"],
    departamento: "DAT-BI",
    descripcionDept: "Data Governance",
  },
  "dat-bi-002": {
    prerrequisitos: ["DAT-DS-005 (obligatorio)", "DAT-DS-006 (obligatorio)"],
    objetivos: ["Crear dashboards de BI", "Definir KPIs", "Usar herramientas de BI", "Hacer análisis OLAP", "Apoyar toma de decisiones"],
    competencias: ["Construir informes de negocio", "Diseñar dashboards ejecutivos", "Extraer insights para decisiones de negocio"],
    duracion: "6-8 semanas",
    proyecto: "Dashboard ejecutivo de ventas — dashboard completo con KPIs y drill-down",
    bibliografia: ["Cokins (2008) Performance Management", "Perdana (2020) Business Intelligence Guidebook"],
    departamento: "DAT-BI",
    descripcionDept: "Business Intelligence",
  },
  "dat-bi-003": {
    prerrequisitos: ["DAT-DS-005 (obligatorio)"],
    objetivos: ["Contar historias con datos", "Diseñar presentaciones efectivas", "Estructurar argumentos basados en evidencia", "Comunicar a stakeholders"],
    competencias: ["Presentar datos de forma persuasiva", "Diseñar narrativas con datos", "Adaptar mensajes a diferentes audiencias"],
    duracion: "3-4 semanas",
    proyecto: "Presentación de datos para dirección ejecutiva — presentación narrativa con visualizaciones y recomendaciones",
    bibliografia: ["Cole (2015) Storytelling with Data", "Reynolds (2011) Presentation Zen"],
    departamento: "DAT-BI",
    descripcionDept: "Storytelling con datos",
  },
  "dat-bi-004": {
    prerrequisitos: ["MAT-STA-002 (obligatorio)", "DAT-DS-007 (obligatorio)"],
    objetivos: ["Diseñar experimentos", "Hacer pruebas A/B", "Inferir causalidad", "Controlar confusores", "Evaluar impacto de intervenciones"],
    competencias: ["Diseñar estudios experimentales y cuasi-experimentales", "Inferir relaciones causales", "Evaluar políticas y productos"],
    duracion: "6-8 semanas",
    proyecto: "Evaluación de impacto de una función de producto — experimento A/B con análisis causal",
    bibliografia: ["Imbens (2015) Causal Inference for Statistics, Social, and Biomedical Sciences", "Kohavi (2020) Trustworthy Online Controlled Experiments"],
    departamento: "DAT-BI",
    descripcionDept: "Experimentación y análisis causal"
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
**Facultad:** DAT — Ciencia e Ingeniería de Datos
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** ${curso.nivel.startsWith("L0") || curso.nivel === "L1" ? "cursos-l0/" : "cursos-l1-l4/"}${curso.id}/index.html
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

- Estudiantes interesados en ${curso.titulo.toLowerCase()}
- Profesionales del área de datos
- Estudiantes de nivel ${curso.nivel} de la Facultad de Ciencia e Ingeniería de Datos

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



