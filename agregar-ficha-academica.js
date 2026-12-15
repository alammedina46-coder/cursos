// Script para agregar fichaAcademica a cursos L1-L4 que no la tienen
// Carga cursos-l1-l4.js como JS, modifica, y reescribe con JSON.stringify

const fs = require("fs");
const path = require("path");

// Cargar cursos-l1-l4.js
global.window = global.window || {};
global.window.CURSOS_L1_L4 = [];
require("./cursos-l1-l4.js");
let cursos = global.window.CURSOS_L1_L4;

console.log("Total cursos cargados:", cursos.length);

function nombreArchivo(cursoId) {
  const partes = cursoId.split("-");
  if (partes.length === 3) {
    return `COURSE_${partes[0]}_${partes[1]}-${partes[2]}.md`;
  } else if (partes.length === 2) {
    return `COURSE_${partes[0]}_${partes[1]}.md`;
  }
  return `COURSE_${cursoId}.md`;
}

// Encontrar cursos sin fichaAcademica
const sinFicha = cursos.filter(c => !c.fichaAcademica);
console.log("Cursos sin fichaAcademica:", sinFicha.length);

let actualizados = 0;
for (const c of sinFicha) {
  const archivo = nombreArchivo(c.cursoId);
  c.fichaAcademica = "docs/" + archivo;
  actualizados++;
  console.log("  Actualizado:", c.id, "->", c.fichaAcademica);
}

// Reescribir cursos-l1-l4.js con JSON.stringify
const contenido = "window.CURSOS_L1_L4 = " + JSON.stringify(cursos, null, 2) + ";\n";
fs.writeFileSync("./cursos-l1-l4.js", contenido);
console.log("\nTotal cursos actualizados:", actualizados);

// Verificar sintaxis
const { execSync } = require("child_process");
try {
  execSync("node --check ./cursos-l1-l4.js", { stdio: "pipe" });
  console.log("node --check: OK");
} catch (e) {
  console.log("node --check: ERROR -", e.message);
}
