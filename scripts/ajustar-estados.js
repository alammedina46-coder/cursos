const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const CATALOG_DIR = path.join(ROOT, "data", "catalog");

const ORIGINAL_FACULTIES = [
  "MAT", "CSC", "IAI", "DAT", "SWE", "SEC",
  "PHY", "ENG", "CHM", "BIO", "HLT", "BUS",
  "DES", "LNG", "HSS", "HUM", "LRN"
];

function loadCatalogArray(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const start = content.indexOf("[");
  const end = content.lastIndexOf("];");
  if (start === -1 || end === -1) return null;
  let arrayStr = content.substring(start, end + 1);
  arrayStr = arrayStr.replace(/^window\.CURSOS_\w+\s*=\s*/, "");
  arrayStr = arrayStr
    .replace(/\/\/[^\n]*\n/g, "\n")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  try {
    return JSON.parse(arrayStr);
  } catch (e) {
    console.log(`  ⚠️  Error parseando ${filePath}: ${e.message}`);
    return null;
  }
}

function main() {
  const catalogFiles = [
    path.join(CATALOG_DIR, "courses.js"),
    path.join(CATALOG_DIR, "cursos-l0.js"),
    path.join(CATALOG_DIR, "cursos-l1-l4.js")
  ];

  let publishedCount = 0;
  let draftCount = 0;

  for (const catFile of catalogFiles) {
    if (!fs.existsSync(catFile)) continue;
    const content = fs.readFileSync(catFile, "utf8");
    const varName = content.match(/window\.(\w+)\s*=/)?.[1] || "CURSOS";
    const courses = loadCatalogArray(catFile);
    if (!courses) continue;

    for (const course of courses) {
      const isOriginal = ORIGINAL_FACULTIES.includes(course.facultad);
      course.status = isOriginal ? "published" : "draft";
      course.estadoEditorial = course.status;
      if (course.status === "published") publishedCount++;
      else draftCount++;
    }

    const output = `window.${varName} = ${JSON.stringify(courses, null, 2)};\n`;
    fs.writeFileSync(catFile, output, "utf8");
  }

  console.log(`📊 Estados: ${publishedCount} publicados, ${draftCount} borrador`);
}

main();
