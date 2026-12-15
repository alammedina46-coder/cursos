// Script para eliminar los 3 cursos duplicados restantes de cursos-l1-l4.js
// Duplicados: swe-fro-002, swe-tst-002, swe-fro-003
// Estos cursos ya existen en cursos-l0.js

const fs = require("fs");

// Leer cursos-l0.js para obtener los IDs (usando regex para evitar problemas de eval)
const l0Code = fs.readFileSync("./cursos-l0.js", "utf8");
const l0IdMatches = l0Code.match(/"id"\s*:\s*"([^"]+)"/g);
const l0Ids = l0IdMatches ? l0IdMatches.map(m => m.match(/"([^"]+)"/)[1]) : [];
console.log("IDs en cursos-l0.js:", l0Ids.length);

// Leer cursos-l1-l4.js
const l1l4Code = fs.readFileSync("./cursos-l1-l4.js", "utf8");

// Extraer el contenido del array (entre "window.CURSOS_L1_L4 = [" y el último "];")
const startMarker = "window.CURSOS_L1_L4 = [";
const startIdx = l1l4Code.indexOf(startMarker);
const arrayStart = startIdx + startMarker.length;
const arrayContent = "[" + l1l4Code.substring(arrayStart);

// Eliminar comentarios de línea (// ...) para poder usar eval
const arraySinComentarios = arrayContent.replace(/\/\/.*$/gm, "");

// Eliminar el ; final si existe
let arrayLimpio = arraySinComentarios.trim();
// Quitar solo el ; final, mantener el ] de cierre del array
if (arrayLimpio.endsWith("];")) {
  arrayLimpio = arrayLimpio.slice(0, -1); // quitar solo ;
}
// El arrayContent ya empieza con [ y termina con ], así que arrayLimpio debería ser un array JSON válido
// Pero puede tener comas finales, lo cual eval acepta en JS

// Evaluar el array
let cursos;
try {
  cursos = eval("(" + arrayLimpio + ")");
} catch (e) {
  console.log("Error evaluando array:", e.message);
  process.exit(1);
}

console.log("Total cursos en cursos-l1-l4.js:", cursos.length);

// Filtrar cursos cuyo id está en cursos-l0.js
const l0IdSet = new Set(l0Ids);
const cursosFiltrados = cursos.filter(c => !l0IdSet.has(c.id));
const eliminados = cursos.length - cursosFiltrados.length;
console.log("Cursos eliminados:", eliminados);
const idsEliminados = cursos.filter(c => l0IdSet.has(c.id)).map(c => c.id);
console.log("IDs eliminados:", idsEliminados);

// Escribir el archivo de vuelta con el formato original
const nuevoArray = JSON.stringify(cursosFiltrados, null, 2);
const nuevoContenido = "window.CURSOS_L1_L4 = " + nuevoArray + ";\n";

fs.writeFileSync("./cursos-l1-l4.js", nuevoContenido);
console.log("Archivo actualizado. Cursos restantes:", cursosFiltrados.length);

// Verificar sintaxis
const { execSync } = require("child_process");
try {
  execSync("node --check ./cursos-l1-l4.js", { stdio: "pipe" });
  console.log("node --check: OK");
} catch (e) {
  console.log("node --check: ERROR -", e.message);
}
