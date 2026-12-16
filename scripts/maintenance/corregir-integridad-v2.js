// ============================================================================
// Open Knowledge - Script de corrección inteligente de integridad
// Para cada curso con fichaAcademica que no existe:
// 1. Prueba variante cambiando guion bajo -> guion antes del número
// 2. Prueba variante cambiando guion -> guion bajo antes del número
// 3. Usa la variante que exista en docs/
// También elimina cursos duplicados de cursos-l1-l4.js
// ============================================================================

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DUPLICADOS = ["swe-fro-002", "swe-tst-002", "swe-bac-002", "dat-ds-002", "swe-fro-003"];

let rutasCorregidas = 0;
let rutasNoEncontradas = 0;
let eliminados = 0;

// ------------------------------------------------------------
// Función: encontrar nombre de archivo existente probando variantes
// ------------------------------------------------------------
function encontrarArchivoExistente(rutaOriginal) {
  const rutaCompleta = path.join(ROOT, rutaOriginal);
  if (fs.existsSync(rutaCompleta)) {
    return rutaOriginal; // Ya existe, no hay que cambiar
  }

  // Extraer la parte del nombre del archivo (ej: COURSE_MAT_ARI_001.md)
  const nombreArchivo = path.basename(rutaOriginal);

  // Variante 1: cambiar guion bajo por guion antes del número al final
  // COURSE_MAT_ARI_001.md -> COURSE_MAT_ARI-001.md
  let v1 = nombreArchivo.replace(/_(\d+)\.md$/, "-$1.md");
  if (v1 !== nombreArchivo) {
    const v1Path = path.join(ROOT, path.dirname(rutaOriginal), v1);
    if (fs.existsSync(v1Path)) {
      return path.dirname(rutaOriginal) + "/" + v1;
    }
  }

  // Variante 2: cambiar guion por guion bajo antes del número al final
  // COURSE_SEC_GEN-003.md -> COURSE_SEC_GEN_003.md
  let v2 = nombreArchivo.replace(/-(\d+)\.md$/, "_$1.md");
  if (v2 !== nombreArchivo) {
    const v2Path = path.join(ROOT, path.dirname(rutaOriginal), v2);
    if (fs.existsSync(v2Path)) {
      return path.dirname(rutaOriginal) + "/" + v2;
    }
  }

  // Variante 3: cambiar TODOS los guiones bajos antes del número por guion
  // COURSE_MAT_ARI_001.md -> COURSE_MAT_ARI-001.md (solo el último guion bajo antes del número)
  // COURSE_BUS_ADM-001.md -> COURSE_BUS_ADM-001.md (ya tiene guion)
  let v3 = nombreArchivo.replace(/_(\d+)\.md$/, "-$1.md");
  if (v3 !== nombreArchivo && v3 !== v1) {
    const v3Path = path.join(ROOT, path.dirname(rutaOriginal), v3);
    if (fs.existsSync(v3Path)) {
      return path.dirname(rutaOriginal) + "/" + v3;
    }
  }

  return null; // No se encontró ninguna variante
}

// ------------------------------------------------------------
// 1. Corregir rutas fichaAcademica en cursos-l0.js
// ------------------------------------------------------------
const l0Path = path.join(ROOT, "cursos-l0.js");
let l0Content = fs.readFileSync(l0Path, "utf8");
const patronRuta = /"fichaAcademica":\s*"([^"]+)"/g;

l0Content = l0Content.replace(patronRuta, function (match, rutaOriginal) {
  const rutaExistente = encontrarArchivoExistente(rutaOriginal);
  if (rutaExistente && rutaExistente !== rutaOriginal) {
    rutasCorregidas++;
    return '"fichaAcademica": "' + rutaExistente + '"';
  }
  if (!rutaExistente) {
    rutasNoEncontradas++;
    console.log("  ⚠️  L0: No se encontró archivo para " + rutaOriginal);
  }
  return match;
});

fs.writeFileSync(l0Path, l0Content);

// ------------------------------------------------------------
// 2. Corregir rutas fichaAcademica en cursos-l1-l4.js
// ------------------------------------------------------------
const l1l4Path = path.join(ROOT, "cursos-l1-l4.js");
let l1l4Content = fs.readFileSync(l1l4Path, "utf8");

l1l4Content = l1l4Content.replace(patronRuta, function (match, rutaOriginal) {
  const rutaExistente = encontrarArchivoExistente(rutaOriginal);
  if (rutaExistente && rutaExistente !== rutaOriginal) {
    rutasCorregidas++;
    return '"fichaAcademica": "' + rutaExistente + '"';
  }
  if (!rutaExistente) {
    rutasNoEncontradas++;
    console.log("  ⚠️  L1-L4: No se encontró archivo para " + rutaOriginal);
  }
  return match;
});

fs.writeFileSync(l1l4Path, l1l4Content);

// ------------------------------------------------------------
// 3. Eliminar cursos duplicados de cursos-l1-l4.js
// ------------------------------------------------------------
l1l4Content = fs.readFileSync(l1l4Path, "utf8");

for (const idDuplicado of DUPLICADOS) {
  // Buscar el bloque del curso con este id y eliminarlo
  // El objeto empieza con { y "id": "swe-fro-002" y termina con },
  // pero puede haber objetos anidados. Usamos un enfoque simple:
  // encontrar la línea con "id": "swe-fro-002" y luego encontrar
  // el cierre del objeto correspondiente.
  const lineas = l1l4Content.split("\n");
  let indiceInicio = -1;
  for (let i = 0; i < lineas.length; i++) {
    if (lineas[i].includes('"id": "' + idDuplicado + '"')) {
      indiceInicio = i;
      break;
    }
  }

  if (indiceInicio === -1) continue;

  // Retroceder para encontrar el inicio del objeto ({)
  let llavesAbiertas = 0;
  let inicioObjeto = -1;
  for (let i = indiceInicio; i >= 0; i--) {
    const linea = lineas[i];
    for (let j = linea.length - 1; j >= 0; j--) {
      if (linea[j] === '}') llavesAbiertas++;
      if (linea[j] === '{') {
        llavesAbiertas--;
        if (llavesAbiertas === 0) {
          inicioObjeto = i;
          break;
        }
      }
    }
    if (inicioObjeto !== -1) break;
  }

  if (inicioObjeto === -1) continue;

  // Avanzar para encontrar el cierre del objeto (})
  llavesAbiertas = 0;
  let finObjeto = -1;
  for (let i = inicioObjeto; i < lineas.length; i++) {
    const linea = lineas[i];
    for (let j = 0; j < linea.length; j++) {
      if (linea[j] === '{') llavesAbiertas++;
      if (linea[j] === '}') {
        llavesAbiertas--;
        if (llavesAbiertas === 0) {
          finObjeto = i;
          break;
        }
      }
    }
    if (finObjeto !== -1) break;
  }

  if (finObjeto === -1) continue;

  // Eliminar las líneas desde inicioObjeto hasta finObjeto (inclusive)
  // También eliminar la coma que pueda estar después
  let lineasAAEliminar = finObjeto - inicioObjeto + 1;
  // Verificar si hay una coma en la línea después de finObjeto
  if (finObjeto + 1 < lineas.length && lineas[finObjeto + 1].trim() === ",") {
    lineasAAEliminar++;
  }

  lineas.splice(inicioObjeto, lineasAAEliminar);
  eliminados++;
  l1l4Content = lineas.join("\n");
}

fs.writeFileSync(l1l4Path, l1l4Content);

console.log("\n==========================================");
console.log("Corrección completada");
console.log("==========================================");
console.log("Rutas fichaAcademica corregidas: " + rutasCorregidas);
console.log("Rutas sin archivo encontrado: " + rutasNoEncontradas);
console.log("Cursos duplicados eliminados de cursos-l1-l4.js: " + eliminados);
