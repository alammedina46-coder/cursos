// Script para eliminar cursos duplicados de cursos-l1-l4.js por ID
// Duplicados a eliminar: swe-fro-002, swe-tst-002, swe-fro-003

const fs = require("fs");

const duplicados = ["swe-fro-002", "swe-tst-002", "swe-fro-003"];

let code = fs.readFileSync("./cursos-l1-l4.js", "utf8");

function encontrarBloqueCurso(texto, idBuscado) {
  // Buscar "id": "idBuscado"
  const patronId = '"id"\\s*:\\s*"' + idBuscado + '"';
  const regexId = new RegExp(patronId);
  const match = texto.match(regexId);
  if (!match) return null;

  const idxId = match.index;
  // Retroceder para encontrar la llave de apertura del objeto (el { del curso)
  let i = idxId;
  let llaves = 0;
  let inicio = -1;
  while (i >= 0) {
    if (texto[i] === '}') llaves++;
    if (texto[i] === '{') {
      llaves--;
      if (llaves === 0) { inicio = i; break; }
    }
    i--;
  }
  if (inicio === -1) return null;

  // Avanzar para encontrar la llave de cierre correspondiente
  i = inicio;
  llaves = 0;
  let fin = -1;
  while (i < texto.length) {
    if (texto[i] === '{') llaves++;
    if (texto[i] === '}') {
      llaves--;
      if (llaves === 0) { fin = i; break; }
    }
    i++;
  }
  if (fin === -1) return null;

  return { inicio, fin };
}

let eliminados = 0;
for (const id of duplicados) {
  let bloque;
  while ((bloque = encontrarBloqueCurso(code, id))) {
    // Eliminar el bloque y la coma posterior si existe
    let inicio = bloque.inicio;
    let fin = bloque.fin + 1; // incluir la llave de cierre

    // Retroceder para quitar espacios y coma anterior
    let antes = inicio;
    while (antes > 0 && (code[antes - 1] === ' ' || code[antes - 1] === '\n' || code[antes - 1] === '\t' || code[antes - 1] === ',')) antes--;

    // Avanzar para quitar espacios y coma posterior
    let despues = fin;
    while (despues < code.length && (code[despues] === ' ' || code[despues] === '\n' || code[despues] === '\t' || code[despues] === ',')) despues++;

    code = code.substring(0, antes) + code.substring(despues);
    eliminados++;
    console.log("Eliminado curso duplicado:", id);
  }
}

fs.writeFileSync("./cursos-l1-l4.js", code);
console.log("Total cursos eliminados:", eliminados);

// Verificar sintaxis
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
  console.log("Cursos restantes en cursos-l1-l4.js:", ids.length);
}
