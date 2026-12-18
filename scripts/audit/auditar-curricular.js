const fs = require("fs");
const path = require("path");

// Simular window para poder requerir archivos que usan window.CURSOS
global.window = {};

// Leer todos los registros de cursos
const courses = require("../../data/catalog/courses.js");
const cursosL0 = require("../../data/catalog/cursos-l0.js");
const cursosL1L4 = require("../../data/catalog/cursos-l1-l4.js");

// Extraer los arrays de window
const cursosFromCourses = window.CURSOS || [];
const cursosFromL0 = window.CURSOS_L0 || [];
const cursosFromL1L4 = window.CURSOS_L1_L4 || [];

// Combinar todos los cursos
const todosLosCursos = [...cursosFromCourses, ...cursosFromL0, ...cursosFromL1L4];

// Deduplicar por ID (un curso puede aparecer en múltiples registros)
const cursosUnicos = {};
todosLosCursos.forEach(c => {
  if (!cursosUnicos[c.id]) {
    cursosUnicos[c.id] = c;
  }
});

const cursosArray = Object.values(cursosUnicos);

console.log("=== AUDITORÍA CURRICULAR — FASE 6 ===\n");
console.log(`Total de cursos únicos: ${cursosArray.length}\n`);

// 1. Agrupar por facultad
const porFacultad = {};
cursosArray.forEach(c => {
  if (!porFacultad[c.facultad]) {
    porFacultad[c.facultad] = [];
  }
  porFacultad[c.facultad].push(c);
});

const facultades = Object.keys(porFacultad).sort();
console.log(`Total de facultades: ${facultades.length}\n`);

// 2. Para cada facultad: departamentos, niveles, cursos
const reporteFacultades = {};

facultades.forEach(fac => {
  const cursos = porFacultad[fac];
  
  // Departamentos (extraer de courseId o inferir)
  const departamentos = {};
  cursos.forEach(c => {
    // Intentar extraer departamento del courseId (ej: MAT-ALG-001 → ALG)
    const partes = c.cursoId.split("-");
    const dept = partes.length >= 2 ? partes[1] : "GENERAL";
    if (!departamentos[dept]) {
      departamentos[dept] = [];
    }
    departamentos[dept].push(c);
  });
  
  // Niveles
  const niveles = {};
  cursos.forEach(c => {
    const n = c.nivel || "N/D";
    if (!niveles[n]) {
      niveles[n] = [];
    }
    niveles[n].push(c);
  });
  
  reporteFacultades[fac] = {
    total: cursos.length,
    departamentos: Object.keys(departamentos).length,
    deptDetalle: Object.entries(departamentos).map(([d, cs]) => ({
      dept: d,
      total: cs.length,
      cursos: cs.map(c => ({ id: c.cursoId, titulo: c.titulo, nivel: c.nivel }))
    })),
    niveles: Object.entries(niveles).map(([n, cs]) => ({
      nivel: n,
      total: cs.length
    }))
  };
  
  console.log(`\n--- ${fac} (${cursos.length} cursos) ---`);
  console.log(`  Departamentos: ${Object.keys(departamentos).length}`);
  Object.entries(departamentos).forEach(([d, cs]) => {
    console.log(`    ${d}: ${cs.length} cursos`);
    cs.forEach(c => console.log(`      - ${c.cursoId}: ${c.titulo} (${c.nivel})`));
  });
});

// 3. Detectar cursos repetidos (títulos similares)
console.log("\n\n=== DETECCIÓN DE CURSOS REPETIDOS ===");
const titulosNormalizados = {};
cursosArray.forEach(c => {
  const norm = c.titulo.toLowerCase()
    .replace(/[áàäâ]/g, 'a')
    .replace(/[éèê]/g, 'e')
    .replace(/[íìî]/g, 'i')
    .replace(/[óòô]/g, 'o')
    .replace(/[úùû]/g, 'u')
    .replace(/[^a-z0-9\s]/g, '')
    .trim();
  
  // Extraer palabras clave (primeras 3 palabras)
  const palabras = norm.split(/\s+/).slice(0, 3).join(" ");
  if (!titulosNormalizados[palabras]) {
    titulosNormalizados[palabras] = [];
  }
  titulosNormalizados[palabras].push({ id: c.cursoId, titulo: c.titulo, facultad: c.facultad });
});

const repetidos = Object.entries(titulosNormalizados)
  .filter(([, cs]) => cs.length > 1);

if (repetidos.length > 0) {
  console.log(`\nSe encontraron ${repetidos.length} grupos de títulos similares:\n`);
  repetidos.forEach(([palabras, cs]) => {
    console.log(`  "${palabras}":`);
    cs.forEach(c => console.log(`    - ${c.id} (${c.facultad}): ${c.titulo}`));
  });
} else {
  console.log("\nNo se encontraron títulos repetidos.");
}

// 4. Detectar vacíos curriculares por facultad
console.log("\n\n=== VACÍOS CURRICULARES POR FACULTAD ===\n");

// Materias fundamentales esperadas por área (heurística básica)
const fundamentalesPorArea = {
  MAT: ["Álgebra", "Cálculo", "Geometría", "Estadística", "Probabilidad", "Lógica", "Matemática Discreta"],
  CSC: ["Programación", "Estructuras de Datos", "Algoritmos", "Bases de Datos", "Sistemas Operativos", "Redes", "Arquitectura"],
  IAI: ["Machine Learning", "Redes Neuronales", "Procesamiento de Lenguaje", "Computer Vision", "IA Generativa"],
  DAT: ["Ciencia de Datos", "Análisis de Datos", "Machine Learning", "Visualización", "Big Data"],
  SWE: ["Ingeniería de Software", "Patrones de Diseño", "Testing", "DevOps", "Arquitectura de Software"],
  SEC: ["Ciberseguridad", "Criptografía", "Redes", "Ethical Hacking", "Forense Digital"],
  PHY: ["Mecánica", "Termodinámica", "Electromagnetismo", "Óptica", "Física Moderna"],
  CHM: ["Química General", "Química Orgánica", "Química Inorgánica", "Química Analítica", "Fisicoquímica"],
  BIO: ["Biología Celular", "Genética", "Biología Molecular", "Microbiología", "Ecología"],
  BUS: ["Administración", "Economía", "Contabilidad", "Finanzas", "Marketing", "Operaciones"],
  DES: ["Diseño Gráfico", "UI/UX", "Identidad Visual", "Diseño Web", "Diseño de Productos"],
  LNG: ["Inglés", "Español", "Comunicación", "Redacción", "Oratoria"],
  HLT: ["Anatomía", "Fisiología", "Nutrición", "Psicología", "Entrenamiento"],
  HSS: ["Psicología", "Sociología", "Ciencia Política", "Educación", "Comunicación"],
  HUM: ["Filosofía", "Historia", "Literatura", "Ética", "Lógica"],
  LRN: ["Aprendizaje", "Memoria", "Estudio", "Productividad", "Organización"]
};

// Ver qué faltan por facultad (solo para las 15 originales)
const facultadesOriginales = ["MAT", "CSC", "IAI", "DAT", "SWE", "SEC", "PHY", "CHM", "BIO", "BUS", "DES", "LNG", "HLT", "HSS", "HUM", "LRN"];

facultadesOriginales.forEach(fac => {
  const cursos = porFacultad[fac] || [];
  const titulos = cursos.map(c => c.titulo.toLowerCase());
  const fundamentales = fundamentalesPorArea[fac] || [];
  
  const faltantes = fundamentales.filter(fund => 
    !titulos.some(t => t.includes(fund.toLowerCase()))
  );
  
  if (faltantes.length > 0) {
    console.log(`${fac}: Faltan fundamentos - ${faltantes.join(", ")}`);
  }
});

// 5. Guardar reporte
const reporteFinal = {
  fecha: new Date().toISOString(),
  fase: "Fase 6 - Cobertura Curricular",
  resumen: {
    totalCursos: cursosArray.length,
    totalFacultades: facultades.length,
    cursosRepetidos: repetidos.length
  },
  facultades: reporteFacultades,
  cursosRepetidos: repetidos.map(([palabras, cs]) => ({ palabras, cursos: cs }))
};

fs.writeFileSync("../reporte-fase6-curricular.json", JSON.stringify(reporteFinal, null, 2), "utf8");
console.log("\n\nReporte guardado en scripts/audit/reporte-fase6-curricular.json");
