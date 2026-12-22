// Script para:
// 1. Crear fichas académicas básicas docs/COURSE_*.md para cursos L1-L4 sin ficha
// 2. Agregar campo fichaAcademica a esos cursos en cursos-l1-l4.js

const fs = require("fs");
const path = require("path");

global.window = global.window || {};
global.window.CURSOS_L1_L4 = [];
require("../../data/catalog/cursos-l1-l4.js");
let cursos = global.window.CURSOS_L1_L4;

const sinFicha = cursos.filter(c => !c.fichaAcademica);
console.log("Cursos sin fichaAcademica:", sinFicha.length);

function nombreArchivo(cursoId) {
  const partes = cursoId.split("-");
  if (partes.length === 3) {
    return `COURSE_${partes[0]}_${partes[1]}-${partes[2]}.md`;
  } else if (partes.length === 2) {
    return `COURSE_${partes[0]}_${partes[1]}.md`;
  }
  return `COURSE_${cursoId}.md`;
}

function nivelNombre(nivel) {
  const map = { L0: "Fundamentos", L1: "Básico", L2: "Intermedio", L3: "Avanzado", L4: "Investigación" };
  return map[nivel] || nivel;
}

function facultadNombre(cod) {
  const map = {
    SWE: "Ingeniería de Software", DAT: "Ciencia de Datos", SEC: "Ciberseguridad",
    MAT: "Matemáticas", CSC: "Computación", IAI: "Inteligencia Artificial",
    PHY: "Física", CHM: "Química", BIO: "Biología", HLT: "Ciencias de la Salud",
    BUS: "Negocios", DES: "Diseño", LNG: "Idiomas", HSS: "Ciencias Sociales",
    HUM: "Humanidades", LRN: "Aprendizaje", ENG: "Ingeniería"
  };
  return map[cod] || cod;
}

// Mapeo código de facultad → nombre de carpeta en content/facultades/
function facultadCarpeta(cod) {
  const map = {
    "SWE": "ingenieria-de-software", "DAT": "ciencia-e-ingenieria-de-datos", "SEC": "ciberseguridad",
    "MAT": "matematicas", "CSC": "ciencias-de-la-computacion", "IAI": "inteligencia-artificial",
    "PHY": "fisica-e-ingenieria", "CHM": "quimica-y-ciencias-naturales", "BIO": "biologia-y-ciencias-de-la-vida",
    "BUS": "negocios-y-economia", "DES": "diseno-y-creatividad", "LNG": "idiomas-y-comunicacion",
    "HLT": "salud-y-rendimiento", "HSS": "humanidades-y-ciencias-sociales", "HUM": "humanidades",
    "LRN": "aprendizaje-y-desarrollo-profesional"
  };
  return map[cod] || cod.toLowerCase();
}

const hoy = new Date().toISOString().split("T")[0];

let creados = 0;
const actualizaciones = {};

for (const c of sinFicha) {
  const archivo = nombreArchivo(c.cursoId);
  const ruta = path.join("docs", archivo);
  
  if (fs.existsSync(ruta)) {
    console.log("  Ya existe:", archivo);
    continue;
  }

  const facultad = facultadNombre(c.facultad);
  const nivel = nivelNombre(c.nivel);
  const depto = c.facultad + "-GEN";

  const contenido = `# ${c.titulo}

**Facultad:** ${c.facultad} — ${facultad}
**Departamento:** ${depto}
**Nivel:** ${c.nivel} (${nivel})
**Versión:** 1.0.0
**Estado:** draft
**Duración:** 4-6 semanas
**URL:** content/facultades/${facultadCarpeta(c.facultad)}/cursos/${c.cursoId}/
**Ficha académica:** docs/${archivo}
**Fecha creación:** ${hoy}

## Descripción

${c.descripcion || "Sin descripción disponible."}

## Prerrequisitos

Ninguno

## Objetivos de aprendizaje

- Comprender los fundamentos de ${c.titulo.toLowerCase()}
- Aplicar los conceptos clave en situaciones prácticas
- Desarrollar competencias específicas del área

## Competencias

- Conocimiento teórico de ${c.titulo.toLowerCase()}
- Aplicación práctica de técnicas y herramientas
- Análisis y resolución de problemas relacionados

## Audiencia

Estudiantes de nivel ${nivel} interesados en ${facultad.toLowerCase()}.

## Módulos y lecciones

El curso contiene ${c.modulos || 0} módulos con un total de ${c.leccionesTotales || 0} lecciones.

## Proyecto final

Proyecto integrador de ${c.titulo}.

## Bibliografía

- Bibliografía básica de ${c.titulo}
- Referencias adicionales del área

## Checklist de publicación (13 ítems)

| Ítem | Estado |
|------|--------|
| Objetivos de aprendizaje medibles | ⏳ Pendiente |
| Prerrequisitos correctamente definidos | ⏳ Pendiente |
| Secuencia pedagógica coherente | ⏳ Pendiente |
| No presupone conocimientos no enseñados | ⏳ Pendiente |
| Explicaciones completas y correctas | ⏳ Pendiente |
| Ejemplos verificados | ⏳ Pendiente |
| Ejercicios con soluciones o criterios | ⏳ Pendiente |
| Evaluaciones miden los objetivos | ⏳ Pendiente |
| Proyecto o aplicación integradora | ⏳ Pendiente |
| Fuentes bibliográficas verificables | ⏳ Pendiente |
| Revisión de actualidad | ⏳ Pendiente |
| Revisión de accesibilidad y legibilidad | ⏳ Pendiente |
| Versión y responsable de revisión | ⏳ Pendiente |

## 5 tipos de evaluación

1. Diagnóstica
2. Formativa
3. Sumativa
4. Autoevaluación
5. Coevaluación

## Control de versiones

| Versión | Fecha | Cambios | Revisor |
|---------|-------|---------|---------|
| 1.0.0 | ${hoy} | Versión inicial | — |
`;

  fs.writeFileSync(ruta, contenido);
  creados++;
  
  // Registrar actualización para cursos-l1-l4.js
  actualizaciones[c.id] = archivo;
  console.log("  Creado:", archivo, "-> curso:", c.id);
}

// Ahora actualizar cursos-l1-l4.js para agregar fichaAcademica
let code = fs.readFileSync("./cursos-l1-l4.js", "utf8");

for (const [id, archivo] of Object.entries(actualizaciones)) {
  // Buscar el curso por su id y agregar fichaAcademica antes de la llave de cierre
  const patronId = '"id"\\s*:\\s*"' + id + '"';
  const regexId = new RegExp(patronId);
  const match = code.match(regexId);
  if (!match) {
    console.log("  No encontrado en archivo:", id);
    continue;
  }

  // Encontrar el objeto del curso (contar llaves desde la posición del id)
  let idx = match.index;
  let llaves = 0;
  let inicioObjeto = -1;
  for (let i = idx; i >= 0; i--) {
    if (code[i] === '}') llaves++;
    if (code[i] === '{') {
      llaves--;
      if (llaves === 0) { inicioObjeto = i; break; }
    }
  }
  if (inicioObjeto === -1) continue;

  // Encontrar el final del objeto (llave de cierre + coma)
  llaves = 0;
  let finObjeto = -1;
  for (let i = inicioObjeto; i < code.length; i++) {
    if (code[i] === '{') llaves++;
    if (code[i] === '}') {
      llaves--;
      if (llaves === 0) { finObjeto = i; break; }
    }
  }
  if (finObjeto === -1) continue;

  // Incluir la coma después de la llave de cierre
  let finConComa = finObjeto + 1;
  while (finConComa < code.length && (code[finConComa] === '\n' || code[finConComa] === ' ' || code[finConComa] === '\t')) finConComa++;
  if (code[finConComa] === ',') finConComa++;

  // Insertar fichaAcademica antes de la llave de cierre del objeto
  // Buscar el último campo antes de la llave de cierre (buscar hacia atrás desde finObjeto)
  let posInsert = finObjeto;
  while (posInsert > inicioObjeto && (code[posInsert - 1] === '\n' || code[posInsert - 1] === ' ' || code[posInsert - 1] === '\t')) posInsert--;
  
  const campoFicha = '    "fichaAcademica": "docs/' + archivo + '"';
  
  // Verificar si ya hay una coma después del último campo
  let hayComa = false;
  let p = posInsert - 1;
  while (p > inicioObjeto && (code[p] === ' ' || code[p] === '\n' || code[p] === '\t')) p--;
  if (code[p] === ',') hayComa = true;

  const insercion = (hayComa ? '' : ',') + '\n' + campoFicha;
  code = code.substring(0, posInsert) + insercion + code.substring(posInsert);
}

fs.writeFileSync("./cursos-l1-l4.js", code);
console.log("\nTotal fichas creadas:", creados);
console.log("Total cursos actualizados en cursos-l1-l4.js:", Object.keys(actualizaciones).length);

// Verificar sintaxis
const { execSync } = require("child_process");
try {
  execSync("node --check ./cursos-l1-l4.js", { stdio: "pipe" });
  console.log("node --check: OK");
} catch (e) {
  console.log("node --check: ERROR -", e.message);
}
