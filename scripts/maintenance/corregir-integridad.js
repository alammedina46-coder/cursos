// ============================================================================
// Open Knowledge - Script de corrección automática de integridad
// 1. Corrige rutas fichaAcademica (guion bajo -> guion antes del número)
// 2. Elimina cursos duplicados de cursos-l1-l4.js que ya están en cursos-l0.js
// ============================================================================

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

// IDs duplicados que ya están en cursos-l0.js y deben eliminarse de cursos-l1-l4.js
const DUPLICADOS = ["swe-fro-002", "swe-tst-002", "swe-bac-002", "dat-ds-002", "swe-fro-003"];

let cambios = 0;
let eliminados = 0;

// ------------------------------------------------------------
// 1. Corregir rutas fichaAcademica en cursos-l1-l4.js
// ------------------------------------------------------------
const l1l4Path = path.join(ROOT, "../../data/catalog/cursos-l1-l4.js");
let l1l4Content = fs.readFileSync(l1l4Path, "utf8");

// Patrón: COURSE_XXX_YYY_00Z.md -> COURSE_XXX_YYY-00Z.md (cambiar guion bajo por guion antes del número)
const patronRuta = /docs\/COURSE_([A-Z]+)_([A-Z]+)_(\d+)\.md/g;
l1l4Content = l1l4Content.replace(patronRuta, function (match, facultad, codigo, numero) {
  cambios++;
  return "docs/COURSE_" + facultad + "_" + codigo + "-" + numero + ".md";
});

fs.writeFileSync(l1l4Path, l1l4Content);
console.log("Rutas fichaAcademica corregidas: " + cambios);

// ------------------------------------------------------------
// 2. Eliminar cursos duplicados de cursos-l1-l4.js
// ------------------------------------------------------------
l1l4Content = fs.readFileSync(l1l4Path, "utf8");

// Buscar y eliminar bloques de cursos duplicados.
// Cada curso es un objeto entre { ... } dentro del array.
// Estrategia: encontrar el id del curso y eliminar todo el bloque objeto correspondiente.
let contenidoModificado = true;
while (contenidoModificado) {
  contenidoModificado = false;
  for (const idDuplicado of DUPLICADOS) {
    // Patrón para encontrar un objeto con "id": "swe-fro-002" (con espacios variables)
    const patronId = new RegExp('\\{\\s*"id":\\s*"' + idDuplicado + '"[\\s\\S]*?\\n\\}', 'g');
    const antes = l1l4Content;
    l1l4Content = l1l4Content.replace(patronId, function (match) {
      eliminados++;
      contenidoModificado = true;
      return ""; // eliminar el bloque
    });
  }
}

// Limpiar comas sobrantes (comas seguidas de cierre de array o coma seguida de coma)
// El array termina con ]; necesitamos asegurar que no haya comas sueltas.
l1l4Content = l1l4Content.replace(/,\s*\n\s*\]/g, "\n]"); // coma antes del cierre del array

fs.writeFileSync(l1l4Path, l1l4Content);
console.log("Cursos duplicados eliminados: " + eliminados);

// ------------------------------------------------------------
// 3. Corregir rutas fichaAcademica en cursos-l0.js también (por si acaso)
// ------------------------------------------------------------
const l0Path = path.join(ROOT, "../../data/catalog/cursos-l0.js");
let l0Content = fs.readFileSync(l0Path, "utf8");
let cambiosL0 = 0;
l0Content = l0Content.replace(patronRuta, function (match, facultad, codigo, numero) {
  cambiosL0++;
  return "docs/COURSE_" + facultad + "_" + codigo + "-" + numero + ".md";
});
if (cambiosL0 > 0) {
  fs.writeFileSync(l0Path, l0Content);
  console.log("Rutas fichaAcademica corregidas en cursos-l0.js: " + cambiosL0);
}

console.log("\n==========================================");
console.log("Corrección completada");
console.log("==========================================");
console.log("Rutas corregidas (cursos-l1-l4.js): " + cambios);
console.log("Cursos eliminados (cursos-l1-l4.js): " + eliminados);
console.log("Rutas corregidas (cursos-l0.js): " + cambiosL0);
