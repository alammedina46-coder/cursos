// ============================================================================
// Open Knowledge - Script de corrección final de integridad
// 1. Elimina fichaAcademica de cursos cuyo archivo docs/ no existe
// 2. Elimina cursos duplicados de cursos-l1-l4.js (IDs que ya están en cursos-l0.js)
// ============================================================================

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

// ------------------------------------------------------------
// Cargar IDs de cursos-l0.js para detectar duplicados
// ------------------------------------------------------------
global.window = global.window || {};
global.window.CURSOS_L0 = [];
require("./cursos-l0.js");
const idsL0 = new Set(global.window.CURSOS_L0.map(c => c.id));
console.log("IDs en cursos-l0.js: " + idsL0.size);

// ------------------------------------------------------------
// 1. Corregir fichaAcademica en cursos-l0.js y cursos-l1-l4.js
// ------------------------------------------------------------
function corregirFichaAcademica(archivoJs) {
  const filePath = path.join(ROOT, archivoJs);
  let content = fs.readFileSync(filePath, "utf8");
  let cambios = 0;

  const patron = /"fichaAcademica":\s*"([^"]+)"/g;
  content = content.replace(patron, function (match, rutaOriginal) {
    const rutaCompleta = path.join(ROOT, rutaOriginal);
    if (!fs.existsSync(rutaCompleta)) {
      cambios++;
      return ""; // eliminar el campo fichaAcademica
    }
    return match;
  });

  if (cambios > 0) {
    fs.writeFileSync(filePath, content);
    console.log(archivoJs + ": " + cambios + " campos fichaAcademica eliminados (archivo docs/ no existe)");
  }
  return cambios;
}

const cambiosL0 = corregirFichaAcademica("cursos-l0.js");
const cambiosL1L4 = corregirFichaAcademica("cursos-l1-l4.js");

// ------------------------------------------------------------
// 2. Eliminar cursos duplicados de cursos-l1-l4.js
// ------------------------------------------------------------
const l1l4Path = path.join(ROOT, "cursos-l1-l4.js");
let l1l4Content = fs.readFileSync(l1l4Path, "utf8");
const lineas = l1l4Content.split("\n");
let eliminados = 0;
let i = 0;

while (i < lineas.length) {
  const linea = lineas[i];
  const idMatch = linea.match(/"id":\s*"([^"]+)"/);
  if (idMatch && idsL0.has(idMatch[1])) {
    // Encontrado un curso duplicado. Encontrar el bloque completo del objeto.
    let llavesAbiertas = 0;
    let inicioObjeto = -1;
    // Retroceder para encontrar el { del objeto
    for (let j = i; j >= 0; j--) {
      const l = lineas[j];
      for (let k = l.length - 1; k >= 0; k--) {
        if (l[k] === '}') llavesAbiertas++;
        if (l[k] === '{') {
          llavesAbiertas--;
          if (llavesAbiertas === 0) {
            inicioObjeto = j;
            break;
          }
        }
      }
      if (inicioObjeto !== -1) break;
    }

    if (inicioObjeto === -1) { i++; continue; }

    // Avanzar para encontrar el } de cierre
    llavesAbiertas = 0;
    let finObjeto = -1;
    for (let j = inicioObjeto; j < lineas.length; j++) {
      const l = lineas[j];
      for (let k = 0; k < l.length; k++) {
        if (l[k] === '{') llavesAbiertas++;
        if (l[k] === '}') {
          llavesAbiertas--;
          if (llavesAbiertas === 0) {
            finObjeto = j;
            break;
          }
        }
      }
      if (finObjeto !== -1) break;
    }

    if (finObjeto === -1) { i++; continue; }

    // Eliminar líneas desde inicioObjeto hasta finObjeto
    let numLineas = finObjeto - inicioObjeto + 1;
    // Verificar coma después
    if (finObjeto + 1 < lineas.length && lineas[finObjeto + 1].trim() === ",") {
      numLineas++;
    }

    lineas.splice(inicioObjeto, numLineas);
    eliminados++;
    console.log("  Eliminado duplicado de cursos-l1-l4.js: " + idMatch[1]);
    // No incrementar i, reprocesar desde inicioObjeto (ahora tiene el siguiente elemento)
  } else {
    i++;
  }
}

l1l4Content = lineas.join("\n");

// Limpiar comas sueltas antes del cierre del array
l1l4Content = l1l4Content.replace(/,\s*\n\s*\]/g, "\n]");

fs.writeFileSync(l1l4Path, l1l4Content);

console.log("\n==========================================");
console.log("Corrección final completada");
console.log("==========================================");
console.log("Campos fichaAcademica eliminados (cursos-l0.js): " + cambiosL0);
console.log("Campos fichaAcademica eliminados (cursos-l1-l4.js): " + cambiosL1L4);
console.log("Cursos duplicados eliminados de cursos-l1-l4.js: " + eliminados);
