// Script para eliminar cursos duplicados de cursos-l1-l4.js
// Los cursos que ya existen en cursos-l0.js no deben repetirse en cursos-l1-l4.js

const fs = require("fs");
const path = require("path");

// Ejecutar cursos-l0.js para obtener los IDs de L0
const l0Module = { exports: [] };
// Leer y evaluar cursos-l0.js de forma segura
const l0Code = fs.readFileSync("./cursos-l0.js", "utf8");
// Extraer el array de cursos de cursos-l0.js
let l0Ids = [];
try {
  // Evaluar en un contexto aislado
  const wrapper = `(function(){${l0Code.replace(/window\.CURSOS_L0\s*=\s*/, "return ")} })()`;
  const l0Array = eval(wrapper);
  l0Ids = l0Array.map(c => c.id);
} catch (e) {
  console.log("Error leyendo cursos-l0.js:", e.message);
  // Fallback: extraer IDs con regex
  const idMatches = l0Code.match(/"id"\s*:\s*"([^"]+)"/g);
  if (idMatches) l0Ids = idMatches.map(m => m.match(/"([^"]+)"/)[1]);
}

console.log("IDs en cursos-l0.js:", l0Ids.length);
console.log("IDs duplicados a eliminar:", l0Ids.filter(id => ["swe-fro-002","swe-tst-002","swe-bac-002","dat-ds-002","swe-fro-003"].includes(id)));

// Leer cursos-l1-l4.js
const l1l4Code = fs.readFileSync("./cursos-l1-l4.js", "utf8");

// Encontrar el array de cursos
const startMarker = "window.CURSOS_L1_L4 = [";
const endMarker = "];";
const startIdx = l1l4Code.indexOf(startMarker);
const endIdx = l1l4Code.lastIndexOf(endMarker);

if (startIdx === -1 || endIdx === -1) {
  console.log("ERROR: No se encontró la estructura del array en cursos-l1-l4.js");
  process.exit(1);
}

const header = l1l4Code.substring(0, startIdx + startMarker.length);
const arrayContent = l1l4Code.substring(startIdx + startMarker.length, endIdx);
const footer = l1l4Code.substring(endIdx);

// Parsear el array usando eval en un contexto seguro
let cursosL1L4;
try {
  cursosL1L4 = eval("[" + arrayContent + "]");
} catch (e) {
  console.log("Error parseando array de cursos-l1-l4.js:", e.message);
  process.exit(1);
}

console.log("Total cursos en cursos-l1-l4.js:", cursosL1L4.length);

// Filtrar duplicados
const l0IdSet = new Set(l0Ids);
const cursosFiltrados = cursosL1L4.filter(c => !l0IdSet.has(c.id));
const eliminados = cursosL1L4.length - cursosFiltrados.length;
console.log("Cursos eliminados (duplicados):", eliminados);

// Mostrar qué se eliminó
const idsEliminados = cursosL1L4.filter(c => l0IdSet.has(c.id)).map(c => c.id);
console.log("IDs eliminados:", idsEliminados);

// Reconstruir el archivo
const nuevoArray = JSON.stringify(cursosFiltrados, null, 2);
// Restaurar comillas simples si es necesario (el archivo original usa comillas dobles)
// JSON.stringify usa comillas dobles, que es lo que usa el archivo original

const nuevoContenido = header + "\n" + nuevoArray + "\n" + footer;

fs.writeFileSync("./cursos-l1-l4.js", nuevoContenido);
console.log("Archivo cursos-l1-l4.js actualizado. Cursos restantes:", cursosFiltrados.length);

// Verificar sintaxis
const { execSync } = require("child_process");
try {
  execSync("node --check ./cursos-l1-l4.js", { stdio: "pipe" });
  console.log("node --check: OK");
} catch (e) {
  console.log("node --check: ERROR -", e.message);
}
