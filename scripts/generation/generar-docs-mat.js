// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para MAT
// Lee definicion-cursos-mat.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-mat.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "mat-alg-002": {
    prerrequisitos: ["MAT-ALG-001 (obligatorio)"],
    objetivos: ["Resolver ecuaciones lineales", "Resolver desigualdades", "Resolver sistemas por sustitución y eliminación", "Graficar rectas"],
    competencias: ["Modelar problemas reales con sistemas de ecuaciones", "Interpretar soluciones gráficamente"],
    duracion: "4-6 semanas",
    proyecto: "Comparación de planes telefónicos — modelo con dos variables y sistema de ecuaciones",
    bibliografia: ["Lial et al. (2019) Cap. 4", "Cantoral & Farfán (2010) Cap. 3"],
    departamento: "MAT-ALG",
    descripcionDept: "Álgebra elemental y ecuaciones",
  },
  "mat-cal-001": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)", "MAT-GEO-002 (recomendado)"],
    objetivos: ["Calcular límites", "Determinar continuidad", "Derivar funciones", "Aplicar derivada a optimización"],
    competencias: ["Resolver problemas de optimización", "Interpretar la derivada como tasa de cambio instantáneo"],
    duracion: "8-10 semanas",
    proyecto: "Optimización de una lata cilíndrica — minimizar material con volumen fijo",
    bibliografia: ["Stewart (2015) Cálculo de una variable", "Spivak (2008) Cálculo"],
    departamento: "MAT-CAL",
    descripcionDept: "Cálculo diferencial e integral",
  },
  "mat-cal-002": {
    prerrequisitos: ["MAT-CAL-001 (obligatorio)"],
    objetivos: ["Calcular integrales", "Aplicar el Teorema Fundamental", "Calcular áreas entre curvas", "Calcular volúmenes de revolución"],
    competencias: ["Resolver problemas de acumulación", "Calcular áreas y volúmenes geométricos"],
    duracion: "8-10 semanas",
    proyecto: "Volumen de un jarrón — cálculo por revolución de una curva",
    bibliografia: ["Stewart (2015) Cap. 5-7", "Thomas (2018) Cálculo"],
    departamento: "MAT-CAL",
    descripcionDept: "Cálculo diferencial e integral",
  },
  "mat-lin-003": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)", "MAT-CAL-001 (recomendado)"],
    objetivos: ["Operar con matrices", "Calcular determinantes", "Resolver sistemas lineales", "Calcular autovalores"],
    competencias: ["Representar datos como vectores", "Aplicar descomposición matricial a problemas de datos"],
    duracion: "10-12 semanas",
    proyecto: "Reducción de dimensionalidad con PCA — aplicación a dataset real",
    bibliografia: ["Strang (2016) Introduction to Linear Algebra", "Lay (2015) Linear Algebra and Its Applications"],
    departamento: "MAT-LIN",
    descripcionDept: "Álgebra lineal",
  },
  "mat-cal-003": {
    prerrequisitos: ["MAT-CAL-002 (obligatorio)", "MAT-LIN-003 (recomendado)"],
    objetivos: ["Calcular derivadas parciales", "Calcular gradiente", "Integrar sobre regiones", "Aplicar integrales múltiples"],
    competencias: ["Optimizar funciones de varias variables", "Calcular flujo a través de superficies"],
    duracion: "8-10 semanas",
    proyecto: "Campo de temperaturas en una placa — análisis de gradientes y flujo de calor",
    bibliografia: ["Stewart (2015) Cálculo con varias variables", "Marsden (2012) Vector Calculus"],
    departamento: "MAT-CAL",
    descripcionDept: "Cálculo multivariable",
  },
  "mat-pro-001": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)", "MAT-CAL-001 (recomendado)"],
    objetivos: ["Calcular probabilidades", "Trabajar con variables aleatorias", "Usar distribuciones binomial, normal, exponencial"],
    competencias: ["Modelar incertidumbre", "Calcular valores esperados y varianzas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de riesgos en un juego de azar — cálculo de valor esperado y varianza",
    bibliografia: ["Ross (2014) A First Course in Probability", "DeGroot (2012) Probability and Statistics"],
    departamento: "MAT-PRO",
    descripcionDept: "Probabilidad y estadística",
  },
  "mat-sta-001": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)", "MAT-PRO-001 (recomendado)"],
    objetivos: ["Calcular media, mediana, moda, desviación estándar", "Interpretar gráficos", "Resumir datos"],
    competencias: ["Resumir datasets", "Identificar outliers", "Comunicar hallazgos estadísticos"],
    duracion: "4-6 semanas",
    proyecto: "Análisis de un dataset público — resumen estadístico completo con visualizaciones",
    bibliografia: ["DeGroot (2012) Cap. 1-2", "Freedman (2007) Statistics"],
    departamento: "MAT-STA",
    descripcionDept: "Estadística",
  },
  "mat-sta-002": {
    prerrequisitos: ["MAT-STA-001 (obligatorio)", "MAT-PRO-001 (obligatorio)"],
    objetivos: ["Construir intervalos de confianza", "Realizar pruebas de hipótesis", "Calcular correlación", "Ajustar regresión lineal simple"],
    competencias: ["Extraer conclusiones de muestras", "Validar afirmaciones con datos", "Modelar relaciones lineales"],
    duracion: "6-8 semanas",
    proyecto: "Encuesta de opinión pública — diseño, recolección, análisis e inferencia",
    bibliografia: ["DeGroot (2012) Cap. 3-6", "Moore (2018) The Practice of Statistics"],
    departamento: "MAT-STA",
    descripcionDept: "Estadística",
  },
  "mat-dis-001": {
    prerrequisitos: ["MAT-ALG-001 (obligatorio)"],
    objetivos: ["Operar con conjuntos", "Usar lógica proposicional", "Contar elementos", "Demostrar por inducción"],
    competencias: ["Demostrar propiedades matemáticas", "Contar configuraciones combinatorias"],
    duracion: "6-8 semanas",
    proyecto: "Demostración de propiedades de grafos — demostración formal de teoremas básicos",
    bibliografia: ["Rosen (2018) Discrete Mathematics", "Epp (2010) Discrete Mathematics with Applications"],
    departamento: "MAT-DIS",
    descripcionDept: "Matemáticas discretas",
  },
  "mat-opt-001": {
    prerrequisitos: ["MAT-CAL-001 (obligatorio)", "MAT-LIN-003 (obligatorio)"],
    objetivos: ["Optimizar funciones de varias variables", "Usar multiplicadores de Lagrange", "Resolver problemas de programación lineal"],
    competencias: ["Resolver problemas de asignación de recursos", "Optimizar funciones objetivo con restricciones"],
    duracion: "6-8 semanas",
    proyecto: "Asignación óptima de recursos en una fábrica — modelo de programación lineal",
    bibliografia: ["Chong (2013) An Introduction to Optimization", "Chvátal (1983) Linear Programming"],
    departamento: "MAT-OPT",
    descripcionDept: "Optimización matemática",
  },
  "mat-opt-002": {
    prerrequisitos: ["MAT-CAL-001 (obligatorio)", "CSC-PRO-003 (obligatorio)"],
    objetivos: ["Aproximar raíces de funciones", "Interpolación de datos", "Integrar y derivar numéricamente", "Resolver EDO numéricamente"],
    competencias: ["Implementar algoritmos numéricos en Python", "Estimar errores de aproximación"],
    duracion: "6-8 semanas",
    proyecto: "Simulación de caída libre con resistencia del aire — resolución numérica de EDO",
    bibliografia: ["Burden (2015) Numerical Analysis", "Chapra (2018) Numerical Methods for Engineers"],
    departamento: "MAT-OPT",
    descripcionDept: "Optimización matemática",
  },
  "mat-opt-003": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)"],
    objetivos: ["Calcular intereses", "Calcular valor presente y futuro", "Amortizar deudas", "Valorar bonos"],
    competencias: ["Comparar opciones de financiación", "Calcular cuotas de préstamo", "Evaluar inversiones"],
    duracion: "4-6 semanas",
    proyecto: "Simulador de hipoteca — cálculo de cuotas y costo total de un préstamo hipotecario",
    bibliografia: ["Broverman (2018) Mathematics of Investment and Credit", "Kellison (2008) Theory of Interest"],
    departamento: "MAT-OPT",
    descripcionDept: "Optimización matemática",
  },
  "mat-dis-003": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)", "MAT-DIS-001 (recomendado)"],
    objetivos: ["Trabajar con congruencias", "Identificar primos", "Aplicar teorema fundamental", "Entender RSA básico"],
    competencias: ["Implementar algoritmos de criptografía simple", "Demostrar propiedades de divisibilidad"],
    duracion: "6-8 semanas",
    proyecto: "Implementación de cifrado RSA simple — generación de claves y cifrado/descifrado",
    bibliografia: ["Burton (2011) Elementary Number Theory", "Rosen (2018) Elementary Number Theory"],
    departamento: "MAT-DIS",
    descripcionDept: "Matemáticas discretas",
  },
  "mat-dis-004": {
    prerrequisitos: ["MAT-ALG-002 (obligatorio)", "MAT-DIS-001 (recomendado)"],
    objetivos: ["Modelar problemas con grafos", "Aplicar BFS y DFS", "Encontrar caminos más cortos", "Construir árboles de expansión mínima"],
    competencias: ["Modelar redes de transporte o comunicación", "Optimizar rutas en grafos"],
    duracion: "6-8 semanas",
    proyecto: "Red de transporte urbano — modelado y optimización de rutas de autobuses",
    bibliografia: ["West (2001) Introduction to Graph Theory", "Diestel (2017) Graph Theory"],
    departamento: "MAT-DIS",
    descripcionDept: "Matemáticas discretas",
  },
  "mat-ana-001": {
    prerrequisitos: ["MAT-CAL-003 (obligatorio)", "MAT-LIN-003 (obligatorio)"],
    objetivos: ["Trabajar en espacios métricos", "Demostrar convergencia", "Integrar funciones de varias variables", "Entender espacios de Banach"],
    competencias: ["Demostrar teoremas de análisis", "Trabajar con funciones en espacios abstractos"],
    duracion: "10-12 semanas",
    proyecto: "Demostración del Teorema de Convergencia Dominada — trabajo de análisis avanzado",
    bibliografia: ["Rudin (1976) Principles of Mathematical Analysis", "Apostol (1974) Mathematical Analysis"],
    departamento: "MAT-ANA",
    descripcionDept: "Análisis matemático",
  },
  "mat-ecu-001": {
    prerrequisitos: ["MAT-CAL-002 (obligatorio)", "MAT-LIN-003 (recomendado)"],
    objetivos: ["Resolver EDO de primer orden", "Resolver EDO lineales", "Usar transformada de Laplace", "Modelar con EDO"],
    competencias: ["Modelar fenómenos físicos con EDO", "Resolver sistemas dinámicos simples"],
    duracion: "6-8 semanas",
    proyecto: "Modelo de población depredador-presa — sistema de EDO y análisis de equilibrio",
    bibliografia: ["Boyce (2017) Elementary Differential Equations", "Zill (2017) Differential Equations"],
    departamento: "MAT-ECU",
    descripcionDept: "Ecuaciones diferenciales",
  },
  "mat-num-001": {
    prerrequisitos: ["MAT-DIS-003 (obligatorio)", "MAT-ALG-004 (recomendado)"],
    objetivos: ["Aplicar teorema de restos chinos", "Trabajar con fracciones continuas", "Entender campos numéricos básicos"],
    competencias: ["Resolver sistemas de congruencias", "Demostrar teoremas de reciprocidad"],
    duracion: "8-10 semanas",
    proyecto: "Criptografía basada en teoría de números — análisis de seguridad de un sistema criptográfico",
    bibliografia: ["Ireland (1990) A Classical Introduction to Modern Number Theory", "Marcus (1977) Number Fields"],
    departamento: "MAT-NUM",
    descripcionDept: "Teoría de números",
  },
  "mat-fin-001": {
    prerrequisitos: ["MAT-OPT-003 (obligatorio)", "MAT-PRO-001 (recomendado)"],
    objetivos: ["Valorar activos financieros", "Calcular duración y convexidad", "Entender opciones básicas"],
    competencias: ["Valorar bonos y acciones", "Gestionar riesgo de tasas de interés"],
    duracion: "6-8 semanas",
    proyecto: "Portafolio de inversión simulado — valoración y gestión de riesgo",
    bibliografia: ["Hull (2018) Options, Futures, and Other Derivatives", "McCutcheon (2000) An Introduction to the Mathematics of Finance"],
    departamento: "MAT-FIN",
    descripcionDept: "Matemática financiera"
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
**Facultad:** MAT — Matemáticas
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** content/facultades/matematicas/cursos/${curso.cursoId}/index.html
**Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md
**Fecha de creación:** 6 de diciembre de 2026
**Última actualización:** 6 de diciembre de 2026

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
- Estudiantes de nivel ${curso.nivel} de la Facultad de Matemáticas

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
| 1.0.0 | 6 de diciembre de 2026 | Versión inicial | Open Knowledge |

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



