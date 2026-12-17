const fs = require("fs");
const path = require("path");

const docsDir = path.join(__dirname, "..", "..", "docs");
const catalogDir = path.join(__dirname, "..", "..", "data", "catalog");

// Función para cargar archivos con window.CURSOS_*
function cargarRegistro(archivo) {
  const contenido = fs.readFileSync(path.join(catalogDir, archivo), "utf8");
  // Extraer el array entre window.CURSOS_* = [ y el último ];
  const match = contenido.match(/window\.\w+\s*=\s*(\[[\s\S]*\])\s*;?\s*$/);
  if (!match) {
    console.error("No se pudo parsear: " + archivo);
    return [];
  }
  try {
    return eval("(" + match[1] + ")");
  } catch (e) {
    console.error("Error evaluando " + archivo + ": " + e.message);
    return [];
  }
}

const cursosL0 = cargarRegistro("cursos-l0.js");
const cursosL1L4 = cargarRegistro("cursos-l1-l4.js");
const cursosProg = cargarRegistro("courses.js");

const todosLosCursos = [...cursosL0, ...cursosL1L4, ...cursosProg];

console.log("Total cursos en registros: " + todosLosCursos.length);
console.log("  L0: " + cursosL0.length);
console.log("  L1-L4: " + cursosL1L4.length);
console.log("  Programacion: " + cursosProg.length);

// Obtener lista de docs existentes
const docsExistentes = new Set();
const archivosDocs = fs.readdirSync(docsDir).filter(f => f.startsWith("COURSE_") && f.endsWith(".md"));
for (const archivo of archivosDocs) {
  docsExistentes.add(archivo);
}
console.log("\nDocs existentes en docs/: " + archivosDocs.length);

// Verificar cada curso
let sinFicha = 0;
let conFichaFaltante = 0;
let conFichaOk = 0;
const detallesSinFicha = [];

for (const curso of todosLosCursos) {
  const fichaPath = curso.fichaAcademica;
  if (!fichaPath) {
    sinFicha++;
    detallesSinFicha.push({
      id: curso.id,
      cursoId: curso.cursoId,
      facultad: curso.facultad,
      problema: "Sin campo fichaAcademica"
    });
    continue;
  }
  
  const nombreArchivo = path.basename(fichaPath);
  if (!docsExistentes.has(nombreArchivo)) {
    conFichaFaltante++;
    detallesSinFicha.push({
      id: curso.id,
      cursoId: curso.cursoId,
      facultad: curso.facultad,
      problema: "Ficha no existe: " + nombreArchivo,
      rutaReferenciada: fichaPath
    });
    continue;
  }
  
  conFichaOk++;
}

console.log("\n=== RESULTADOS ===");
console.log("Con ficha OK: " + conFichaOk);
console.log("Sin campo fichaAcademica: " + sinFicha);
console.log("Con ficha pero archivo no existe: " + conFichaFaltante);
console.log("Total problemas: " + (sinFicha + conFichaFaltante));

if (detallesSinFicha.length > 0) {
  console.log("\n=== DETALLE DE PROBLEMAS (primeros 40) ===");
  for (const d of detallesSinFicha.slice(0, 40)) {
    console.log(d.id + " | " + d.cursoId + " | " + d.facultad + " | " + d.problema + (d.rutaReferenciada ? " | ref: " + d.rutaReferenciada : ""));
  }
  if (detallesSinFicha.length > 40) {
    console.log("... y " + (detallesSinFicha.length - 40) + " más");
  }
}

// Agrupar problemas por facultad
const problemasPorFacultad = {};
for (const d of detallesSinFicha) {
  if (!problemasPorFacultad[d.facultad]) problemasPorFacultad[d.facultad] = 0;
  problemasPorFacultad[d.facultad]++;
}

console.log("\n=== PROBLEMOS POR FACULTAD ===");
const facs = Object.keys(problemasPorFacultad).sort();
for (const f of facs) {
  console.log(f + ": " + problemasPorFacultad[f]);
}
