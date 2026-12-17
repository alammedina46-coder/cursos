const fs = require("fs");
const path = require("path");

const docsDir = path.join(__dirname, "..", "..", "docs");

// Campos obligatorios del estándar (17 campos)
const CAMPOS_OBLIGATORIOS = [
  "id", "slug", "title", "faculty_id", "department_id", "description",
  "academic_level", "depth_levels", "audience", "estimated_duration",
  "version", "status", "last_reviewed", "reviewer",
  "prerequisites", "objectives", "competencies"
];

// Estados editoriales válidos
const ESTADOS_VALIDOS = ["draft", "review", "published", "archived"];

// Niveles válidos
const NIVELES_VALIDOS = ["L0", "L1", "L2", "L3", "L4"];

// Función para extraer valor de una fila de tabla Markdown
function extraerValorTabla(linea) {
  const match = linea.match(/\|\s*\*\*([^*]+)\*\*\s*\|\s*([^|]+?)\s*\|/);
  if (match) {
    return { campo: match[1].trim(), valor: match[2].trim() };
  }
  return null;
}

// Función para verificar si un valor de array está vacío o es placeholder
function esValorPlaceholder(valor) {
  return valor === "N/A" || valor === "null" || valor === "" || valor === "—";
}

function validarFicha(rutaArchivo) {
  const contenido = fs.readFileSync(rutaArchivo, "utf8");
  const lineas = contenido.split("\n");
  const errores = [];
  const advertencias = [];
  const camposEncontrados = {};

  // Buscar la tabla de ficha académica
  enTabla = false;
  for (const linea of lineas) {
    if (linea.includes("## 1. Ficha académica")) {
      enTabla = true;
      continue;
    }
    if (enTabla && linea.startsWith("---")) {
      enTabla = false;
      continue;
    }
    if (enTabla) {
      const campo = extraerValorTabla(linea);
      if (campo) {
        camposEncontrados[campo.campo] = campo.valor;
      }
    }
  }

  // Verificar campos obligatorios
  for (const campo of CAMPOS_OBLIGATORIOS) {
    if (!(campo in camposEncontrados)) {
      errores.push("Campo faltante: " + campo);
    } else {
      const valor = camposEncontrados[campo];
      if (esValorPlaceholder(valor)) {
        advertencias.push("Campo con valor placeholder: " + campo + " = " + valor);
      }
    }
  }

  // Validar estado editorial
  if (camposEncontrados["status"] && !ESTADOS_VALIDOS.includes(camposEncontrados["status"])) {
    errores.push("Estado editorial inválido: " + camposEncontrados["status"]);
  }

  // Validar nivel académico
  if (camposEncontrados["academic_level"]) {
    const nivel = camposEncontrados["academic_level"];
    if (!NIVELES_VALIDOS.some(n => nivel.includes(n))) {
      advertencias.push("Nivel académico no estándar: " + nivel);
    }
  }

  // Verificar que depth_levels sea un array válido
  if (camposEncontrados["depth_levels"]) {
    try {
      const niveles = eval(camposEncontrados["depth_levels"]);
      if (!Array.isArray(niveles) || niveles.length === 0) {
        advertencias.push("depth_levels no es un array válido o está vacío");
      }
    } catch (e) {
      advertencias.push("depth_levels no se puede parsear como array");
    }
  }

  // Verificar que audience sea un array válido
  if (camposEncontrados["audience"]) {
    try {
      const audiencia = eval(camposEncontrados["audience"]);
      if (!Array.isArray(audiencia) || audiencia.length === 0) {
        advertencias.push("audience no es un array válido o está vacío");
      }
    } catch (e) {
      advertencias.push("audience no se puede parsear como array");
    }
  }

  return {
    archivo: path.basename(rutaArchivo),
    errores: errores,
    advertencias: advertencias,
    camposEncontrados: Object.keys(camposEncontrados).length
  };
}

// Ejecutar validación
const archivosDocs = fs.readdirSync(docsDir)
  .filter(f => f.startsWith("COURSE_") && f.endsWith(".md"))
  .sort();

let totalErrores = 0;
let totalAdvertencias = 0;
let fichasConErrores = 0;

console.log("Validando " + archivosDocs.length + " fichas académicas...\n");

for (const archivo of archivosDocs) {
  const resultado = validarFicha(path.join(docsDir, archivo));
  totalErrores += resultado.errores.length;
  totalAdvertencias += resultado.advertencias.length;
  
  if (resultado.errores.length > 0) {
    fichasConErrores++;
    console.log("❌ " + resultado.archivo);
    for (const e of resultado.errores) {
      console.log("   ERROR: " + e);
    }
    if (resultado.advertencias.length > 0) {
      for (const a of resultado.advertencias) {
        console.log("   ⚠️  " + a);
      }
    }
  }
}

console.log("\n=== RESUMEN ===");
console.log("Total fichas: " + archivosDocs.length);
console.log("Fichas con errores: " + fichasConErrores);
console.log("Total errores: " + totalErrores);
console.log("Total advertencias: " + totalAdvertencias);

if (totalErrores === 0) {
  console.log("\n✅ Todas las fichas cumplen con el estándar de 17 campos");
} else {
  console.log("\n⚠️  Hay fichas que requieren corrección");
}
