const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

// --- Función para limpiar comentarios JS y extraer array ---
function extractArrayFromJS(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  
  // Remover comentarios de línea // ... y de bloque /* ... */
  content = content.replace(/\/\/.*$/gm, "");
  content = content.replace(/\/\*[\s\S]*?\*\//g, "");
  
  // Buscar window.CURSOS_XXX = [...] o window.CURSOS = [...]
  const match = content.match(/window\.CURSOS_\w*\s*=\s*(\[[\s\S]*?\])\s*;?\s*$/);
  if (!match) {
    // Intentar con pattern más flexible
    const match2 = content.match(/window\.CURSOS\w*\s*=\s*(\[[\s\S]*?\])\s*;?\s*$/);
    if (!match2) return { entries: [], raw: content };
    return { entries: JSON.parse(match2[1]), raw: content };
  }
  return { entries: JSON.parse(match[1]), raw: content };
}

// --- 1. Leer los 3 archivos de catálogo ---
const catalogs = [
  { file: path.join(ROOT, "data/catalog/courses.js"), varName: "CURSOS" },
  { file: path.join(ROOT, "data/catalog/cursos-l0.js"), varName: "CURSOS_L0" },
  { file: path.join(ROOT, "data/catalog/cursos-l1-l4.js"), varName: "CURSOS_L1_L4" },
];

let allCatalogEntries = [];
for (const cat of catalogs) {
  const result = extractArrayFromJS(cat.file);
  console.log(`📄 ${cat.varName}: ${result.entries.length} entradas`);
  allCatalogEntries = allCatalogEntries.concat(result.entries);
  cat.entries = result.entries;
  cat.raw = result.raw;
}
console.log(`\n📊 Total entradas en catálogos JS: ${allCatalogEntries.length}`);

// --- 2. Escanear content/facultades/ para todos los course.json ---
const facultadesDir = path.join(ROOT, "content/facultades");
const discCourses = [];

function scanDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (entry.name === "course.json") {
      try {
        const content = JSON.parse(fs.readFileSync(fullPath, "utf8"));
        const relPathWin2 = path.relative(facultadesDir, fullPath);
        const parts = relPathWin2.split(path.sep);
        const facuDir = parts[0];
        const cursoDirId = parts[2];
        const relPathWin = path.relative(ROOT, fullPath);
        const relPath = relPathWin.split(path.sep).join("/");
        discCourses.push({
          filePath: fullPath,
          relPath,
          id: content.id || cursoDirId,
          cursoId: content.cursoId || cursoDirId,
          facultadDir: facuDir,
          cursoDir: cursoDirId,
          titulo: content.titulo || "",
          descripcion: content.descripcion || "",
          facultad: content.facultad || "",
          nivel: content.nivel || "",
          color: content.color || "",
          modulos: content.modulos?.length || 0,
          leccionesTotales: content.lecciones?.reduce((a, b) => a + b.lecciones.length, 0) || 0,
        });
      } catch (e) {
        console.error(`❌ Error leyendo ${fullPath}: ${e.message}`);
      }
    }
  }
}

scanDir(facultadesDir);
console.log(`💿 Total course.json en disco: ${discCourses.length}`);

// --- 3. Construir mapas ---
const catalogByCursoId = new Map();
for (const e of allCatalogEntries) {
  catalogByCursoId.set(e.cursoId, e);
}

const discByCursoId = new Map();
for (const e of discCourses) {
  discByCursoId.set(e.cursoId, e);
}

// --- 4. Cross-check ---
console.log("\n════════════════════════════════════════════════════════════════════");
console.log("CROSS-CHECK: catálogos JS vs content/facultades/");
console.log("════════════════════════════════════════════════════════════════════");

const enCatalogoNoEnDisco = [];
const enDiscoNoEnCatalogo = [];

for (const [cursoId, catEntry] of catalogByCursoId) {
  if (!discByCursoId.has(cursoId)) {
    enCatalogoNoEnDisco.push({ cursoId, fuente: catEntry.file || "desconocido", titulo: catEntry.titulo });
  }
}

for (const [cursoId, discEntry] of discByCursoId) {
  if (!catalogByCursoId.has(cursoId)) {
    enDiscoNoEnCatalogo.push(discEntry);
  }
}

const enAmbos = [];
for (const [cursoId, catEntry] of catalogByCursoId) {
  if (discByCursoId.has(cursoId)) {
    enAmbos.push({ catEntry, discEntry: discByCursoId.get(cursoId) });
  }
}

console.log(`\n❌ En catálogo pero NO en disco: ${enCatalogoNoEnDisco.length}`);
for (const e of enCatalogoNoEnDisco) {
  console.log(`   • ${e.cursoId} (${e.titulo})`);
}

console.log(`\n❌ En disco pero NO en catálogo: ${enDiscoNoEnCatalogo.length}`);
for (const e of enDiscoNoEnCatalogo) {
  console.log(`   • ${e.cursoId} | ${e.facultad} | ${e.titulo} | ${e.relPath}`);
}

console.log(`\n✅ En ambos: ${enAmbos.length}`);

// --- 5. Corregir rutas fichaAcademica ---
console.log("\n════════════════════════════════════════════════════════════════════");
console.log("CORRECCIÓN DE RUTAS fichaAcademica");
console.log("════════════════════════════════════════════════════════════════════");

// Re-leer todos los archivos de catálogo desde disco (estado actual)
const catalogRaw = new Map();
for (const cat of catalogs) {
  catalogRaw.set(cat.file, fs.readFileSync(cat.file, "utf8"));
}

let cambios = 0;

for (const { catEntry, discEntry } of enAmbos) {
  const nuevaRuta = discEntry.relPath;
  const rutaActual = catEntry.fichaAcademica;

  if (rutaActual !== nuevaRuta) {
    for (const cat of catalogs) {
      const cursoIdEscaped = catEntry.cursoId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rutaEscaped = rutaActual.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      
      // Patrón: encontrar "cursoId": "XXX" seguido por ... "fichaAcademica": "docs/..."
      const regex = new RegExp(
        `("cursoId":\\s*"${cursoIdEscaped}"[\\s\\S]*?"fichaAcademica":\\s*)"${rutaEscaped}"`,
        "g"
      );
      
      let currentContent = catalogRaw.get(cat.file);
      const nuevoContenido = currentContent.replace(regex, `$1"${nuevaRuta}"`);
      if (nuevoContenido !== currentContent) {
        fs.writeFileSync(cat.file, nuevoContenido, "utf8");
        catalogRaw.set(cat.file, nuevoContenido);
        cambios++;
        console.log(`   ✏️  ${catEntry.cursoId}: ${rutaActual} → ${nuevaRuta}`);
      }
    }
  }
}

console.log(`\n📝 Total cambios realizados: ${cambios}`);

// --- 6. Verificar node --check ---
console.log("\n════════════════════════════════════════════════════════════════════");
console.log("VERIFICACIÓN node --check");
console.log("════════════════════════════════════════════════════════════════════");

const { execSync } = require("child_process");
for (const cat of catalogs) {
  try {
    execSync(`node --check "${cat.file}"`, { stdio: "pipe" });
    console.log(`✅ ${cat.varName}: OK`);
  } catch (e) {
    console.log(`❌ ${cat.varName}: ERROR - ${e.message}`);
  }
}

// --- 7. Reporte final ---
console.log("\n════════════════════════════════════════════════════════════════════");
console.log("REPORTE FINAL");
console.log("════════════════════════════════════════════════════════════════════");
console.log(`Entradas en catálogos JS: ${allCatalogEntries.length}`);
console.log(`course.json en disco:     ${discCourses.length}`);
console.log(`En ambos:                 ${enAmbos.length}`);
console.log(`Solo en catálogo:         ${enCatalogoNoEnDisco.length}`);
console.log(`Solo en disco:            ${enDiscoNoEnCatalogo.length}`);
console.log(`Rutas fichaAcademica corregidas: ${cambios}`);

if (enDiscoNoEnCatalogo.length > 0) {
  console.log(`\n⚠️  CURSOS EN DISCO NO REGISTRADOS (${enDiscoNoEnCatalogo.length}):`);
  for (const e of enDiscoNoEnCatalogo) {
    console.log(`   • ${e.cursoId} | ${e.facultad} | ${e.titulo}`);
  }
}

if (enCatalogoNoEnDisco.length > 0) {
  console.log(`\n⚠️  CURSOS EN CATÁLOGO SIN ARCHIVO EN DISCO (${enCatalogoNoEnDisco.length}):`);
  for (const e of enCatalogoNoEnDisco) {
    console.log(`   • ${e.cursoId} | ${e.titulo}`);
  }
}

console.log("\n✅ Corrección de deuda técnica completada.");