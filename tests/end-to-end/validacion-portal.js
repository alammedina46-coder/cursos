const fs = require("fs");
const path = require("path");
const http = require("http");

const ROOT = process.cwd();
let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (e) {
    console.log(`  ❌ ${name}: ${e.message}`);
    failed++;
  }
}

function assert(condition, msg) {
  if (!condition) throw new Error(msg || "assert failed");
}

// ───── TEST 1: Sintaxis de todos los archivos JS ─────
console.log("\n━━━ TEST 1: Sintaxis de archivos JS ━━━");

const jsFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".js")) jsFiles.push(full);
  }
}
walk(path.join(ROOT, "assets"));
walk(path.join(ROOT, "data"));
walk(path.join(ROOT, "scripts"));

for (const f of jsFiles) {
  const { execSync } = require("child_process");
  try {
    execSync(`node --check "${f}"`, { stdio: "pipe" });
  } catch (e) {
    throw new Error(`Syntax error in ${path.relative(ROOT, f)}`);
  }
}
test(`${jsFiles.length} archivos JS sin errores de sintaxis`, () => {});

// ───── TEST 2: Catálogos tienen campos académicos ─────
console.log("\n━━━ TEST 2: Campos académicos en catálogos ━━━");

const catalogFiles = [
  path.join(ROOT, "data", "catalog", "courses.js"),
  path.join(ROOT, "data", "catalog", "cursos-l0.js"),
  path.join(ROOT, "data", "catalog", "cursos-l1-l4.js")
];

let totalCourses = 0;
let coursesWithObjectives = 0;
let coursesWithPrerequisites = 0;
let coursesWithBibliography = 0;

for (const cf of catalogFiles) {
  const content = fs.readFileSync(cf, "utf8");
  const start = content.indexOf("[");
  const end = content.lastIndexOf("];");
  const arrayStr = content.substring(start, end + 1)
    .replace(/\/\/[^\n]*\n/g, "\n")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const courses = JSON.parse(arrayStr);
  totalCourses += courses.length;
  for (const c of courses) {
    if (Array.isArray(c.objectives) && c.objectives.length > 0) coursesWithObjectives++;
    if (Array.isArray(c.prerequisites)) coursesWithPrerequisites++;
    if (Array.isArray(c.bibliografia)) coursesWithBibliography++;
  }
}

test(`Total ${totalCourses} cursos en catálogos`, () => assert(totalCourses === 767));
test(`Cursos con objetivos: ${coursesWithObjectives}`, () => assert(coursesWithObjectives > 0));
test(`Cursos con prerrequisitos: ${coursesWithPrerequisites}`, () => assert(coursesWithPrerequisites > 0));
test(`Cursos con bibliografía: ${coursesWithBibliography}`, () => assert(coursesWithBibliography > 0));

// ───── TEST 3: course.json existe para todos los cursos ─────
console.log("\n━━━ TEST 3: course.json para todos los cursos ━━━");

let missingJson = 0;
for (const cf of catalogFiles) {
  const content = fs.readFileSync(cf, "utf8");
  const start = content.indexOf("[");
  const end = content.lastIndexOf("];");
  const arrayStr = content.substring(start, end + 1)
    .replace(/\/\/[^\n]*\n/g, "\n")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const courses = JSON.parse(arrayStr);
  for (const c of courses) {
    const jsonPath = path.join(ROOT, c.fichaAcademica);
    if (!fs.existsSync(jsonPath)) missingJson++;
  }
}
test(`0 course.json faltantes (encontrados ${missingJson})`, () => assert(missingJson === 0));

// ───── TEST 4: Estados de publicación válidos ─────
console.log("\n━━━ TEST 4: Estados de publicación ━━━");

const validStatuses = ["draft", "review", "published", "archived"];
let invalidStatus = 0;
let publishedCount = 0;
let draftCount = 0;

for (const cf of catalogFiles) {
  const content = fs.readFileSync(cf, "utf8");
  const start = content.indexOf("[");
  const end = content.lastIndexOf("];");
  const arrayStr = content.substring(start, end + 1)
    .replace(/\/\/[^\n]*\n/g, "\n")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const courses = JSON.parse(arrayStr);
  for (const c of courses) {
    if (!validStatuses.includes(c.status)) invalidStatus++;
    if (c.status === "published") publishedCount++;
    if (c.status === "draft") draftCount++;
  }
}
test(`0 estados inválidos (encontrados ${invalidStatus})`, () => assert(invalidStatus === 0));
test(`Cursos publicados: ${publishedCount}`, () => assert(publishedCount > 0));
test(`Cursos en borrador: ${draftCount}`, () => assert(draftCount > 0));

// ───── TEST 5: Servidor local responde ─────
console.log("\n━━━ TEST 5: Servidor local HTTP ━━━");

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    }).on("error", reject);
  });
}

test("index.html responde HTTP 200", async () => {
  try {
    const res = await httpGet("http://localhost:8080/");
    assert(res.status === 200, `Status ${res.status}`);
    assert(res.body.includes("publication-workflow.js"), "No incluye publication-workflow.js");
  } catch (e) {
    throw new Error(`Servidor no disponible: ${e.message}`);
  }
});

test("index.html no tiene errores de carga de publication-workflow", async () => {
  const res = await httpGet("http://localhost:8080/assets/js/components/publication-workflow.js");
  assert(res.status === 200, `Status ${res.status}`);
  assert(res.body.includes("evaluate: function"), "No tiene función evaluate");
});

// ───── RESUMEN ─────
console.log("\n━━━ RESUMEN ━━━");
console.log(`✅ Pasaron: ${passed}`);
console.log(`❌ Fallaron: ${failed}`);
process.exit(failed > 0 ? 1 : 0);
