// Script para eliminar cursos duplicados dentro de cursos-l0.js

const fs = require("fs");

// Cargar cursos-l0.js
global.window = global.window || {};
global.window.CURSOS_L0 = [];
require("./cursos-l0.js");
let cursos = global.window.CURSOS_L0;

console.log("Total cursos cargados:", cursos.length);

// Encontrar duplicados
const ids = cursos.map(c => c.id);
const duplicados = ids.filter((id, idx) => ids.indexOf(id) !== idx);
console.log("IDs duplicados:", [...new Set(duplicados)]);

// Filtrar: mantener la primera ocurrencia de cada ID
const vistos = new Set();
const cursosFiltrados = [];
for (const c of cursos) {
  if (!vistos.has(c.id)) {
    vistos.add(c.id);
    cursosFiltrados.push(c);
  }
}

const eliminados = cursos.length - cursosFiltrados.length;
console.log("Cursos eliminados:", eliminados);

// Reescribir cursos-l0.js
const contenido = "window.CURSOS_L0 = " + JSON.stringify(cursosFiltrados, null, 2) + ";\n";
fs.writeFileSync("./cursos-l0.js", contenido);
console.log("Total cursos restantes:", cursosFiltrados.length);

// Verificar sintaxis
const { execSync } = require("child_process");
try {
  execSync("node --check ./cursos-l0.js", { stdio: "pipe" });
  console.log("node --check: OK");
} catch (e) {
  console.log("node --check: ERROR -", e.message);
}
