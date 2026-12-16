// Script para arreglar el array anidado en cursos-l1-l4.js
// El archivo quedó como: window.CURSOS_L1_L4 = [\n[\n ... \n]];\n
// Necesitamos: window.CURSOS_L1_L4 = [\n ... \n];\n

const fs = require("fs");

let code = fs.readFileSync("./cursos-l1-l4.js", "utf8");

// Paso 1: Eliminar el corchete extra después de "window.CURSOS_L1_L4 = [\n"
// Buscar: "window.CURSOS_L1_L4 = [\n[" y reemplazar por "window.CURSOS_L1_L4 = [\n"
const startMarker = "window.CURSOS_L1_L4 = [\n[";
if (code.includes(startMarker)) {
  code = code.replace(startMarker, "window.CURSOS_L1_L4 = [\n");
  console.log("Paso 1 completado: corchete extra de inicio eliminado");
} else {
  console.log("ADVERTENCIA: No se encontró el marcador de inicio");
}

// Paso 2: Eliminar el corchete extra del cierre "]];" → "];"
// El archivo termina con "]\n];" (dos corchetes). Necesitamos "];" (un corchete).
// Buscar el último "\n];" y verificar si hay un "]" extra antes
const endMarker = "]\n];";
const lastIdx = code.lastIndexOf(endMarker);
if (lastIdx !== -1) {
  // Verificar si hay un "]" extra antes de este "];"
  // El patrón correcto es: ...\n}\n];\n  pero tenemos ...\n}\n]\n];\n
  // Buscar "\n]\n];" y reemplazar por "\n];"
  const doubleClose = "\n]\n];";
  if (code.includes(doubleClose)) {
    code = code.replace(doubleClose, "\n];");
    console.log("Paso 2 completado: corchete extra de cierre eliminado");
  } else {
    console.log("ADVERTENCIA: No se encontró el patrón de cierre doble");
  }
} else {
  console.log("ADVERTENCIA: No se encontró el marcador de cierre");
}

fs.writeFileSync("./cursos-l1-l4.js", code);
console.log("Archivo actualizado. Verificando sintaxis...");

const { execSync } = require("child_process");
try {
  execSync("node --check ./cursos-l1-l4.js", { stdio: "pipe" });
  console.log("node --check: OK");
} catch (e) {
  console.log("node --check: ERROR -", e.message);
}

// Contar cursos
const cursosMatch = code.match(/"id"\s*:\s*"([^"]+)"/g);
if (cursosMatch) {
  const ids = cursosMatch.map(m => m.match(/"([^"]+)"/)[1]);
  console.log("Cursos en el archivo:", ids.length);
}
