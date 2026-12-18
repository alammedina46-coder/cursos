const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const CATALOG_DIR = path.join(ROOT, "data", "catalog");
const FACULTIES_DIR = path.join(ROOT, "content", "facultades");

// Leer un archivo JS que exporta window.CURSOS_* = [...]
function loadCatalogArray(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const start = content.indexOf("[");
  const end = content.lastIndexOf("];");
  if (start === -1 || end === -1) return null;
  let arrayStr = content.substring(start, end + 1);
  arrayStr = arrayStr.replace(/^window\.CURSOS_\w+\s*=\s*/, "");
  // Limpiar comentarios JS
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

// Construir índice: cursoId -> ruta del course.json
function buildCourseIndex() {
  const index = {};
  const facultyDirs = fs.readdirSync(FACULTIES_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  for (const facultyDir of facultyDirs) {
    const cursosDir = path.join(FACULTIES_DIR, facultyDir, "cursos");
    if (!fs.existsSync(cursosDir)) continue;
    const courseDirs = fs.readdirSync(cursosDir, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
    for (const courseDir of courseDirs) {
      const courseJsonPath = path.join(cursosDir, courseDir, "course.json");
      if (fs.existsSync(courseJsonPath)) {
        index[courseDir] = courseJsonPath;
      }
    }
  }
  return index;
}

function main() {
  const courseIndex = buildCourseIndex();
  console.log(`📚 Índice construido: ${Object.keys(courseIndex).length} course.json encontrados`);

  const catalogFiles = [
    path.join(CATALOG_DIR, "courses.js"),
    path.join(CATALOG_DIR, "cursos-l0.js"),
    path.join(CATALOG_DIR, "cursos-l1-l4.js")
  ];

  let totalEnriched = 0;
  let totalMissingJson = 0;

  for (const catFile of catalogFiles) {
    if (!fs.existsSync(catFile)) continue;

    const content = fs.readFileSync(catFile, "utf8");
    const varName = content.match(/window\.(\w+)\s*=/)?.[1] || "CURSOS";
    const courses = loadCatalogArray(catFile);
    if (!courses) continue;

    console.log(`\n📦 Procesando ${path.basename(catFile)} (${courses.length} cursos)`);

    for (const course of courses) {
      const courseJsonPath = courseIndex[course.cursoId];
      if (!courseJsonPath) {
        totalMissingJson++;
        continue;
      }

      const courseJson = JSON.parse(fs.readFileSync(courseJsonPath, "utf8"));

      // Enriquecer con campos académicos del course.json
      course.slug = courseJson.slug || course.id;
      course.departamento = courseJson.departamento || null;
      course.publicoObjetivo = courseJson.publicoObjetivo || null;
      course.nivelAcademico = courseJson.nivelAcademico || course.nivel;
      course.nivelesProfundidad = courseJson.nivelesProfundidad || [course.nivel];
      course.prerequisites = courseJson.prerrequisitos || [];
      course.objectives = courseJson.objetivos || [];
      course.competencies = courseJson.competencias || [];
      course.duracionEstimada = courseJson.duracionEstimada || null;
      course.estadoEditorial = courseJson.estadoEditorial || course.status;
      course.ultimaRevision = courseJson.ultimaRevision || course.last_reviewed;
      course.revisor = courseJson.revisor || course.reviewer;
      course.modulosAcademicos = courseJson.modulos || [];
      course.evaluaciones = courseJson.evaluaciones || [];
      course.proyectoFinal = courseJson.proyectoFinal || null;
      course.bibliografia = courseJson.bibliografia || [];
      course.rutaIndex = courseJson.rutaIndex || null;
      course.modulosCount = courseJson.modulosCount || course.modulos || 0;
      course.leccionesTotalesJson = courseJson.leccionesTotales || course.leccionesTotales || 0;
      course.proyectosJson = courseJson.proyectos || course.proyectos || 0;
      course.colorJson = courseJson.color || course.color;

      // Cambiar estado de publicación basado en disponibilidad de HTML
      if (course.htmlDisponible && course.leccionesTotales > 0) {
        course.status = "published";
        course.estadoEditorial = "published";
      } else if (course.htmlDisponible) {
        course.status = "review";
        course.estadoEditorial = "review";
      } else {
        course.status = "draft";
        course.estadoEditorial = "draft";
      }

      totalEnriched++;
    }

    // Reescribir el archivo
    const output = `window.${varName} = ${JSON.stringify(courses, null, 2)};\n`;
    fs.writeFileSync(catFile, output, "utf8");
    console.log(`  ✅ ${courses.length} cursos procesados`);
  }

  console.log(`\n📊 RESUMEN:`);
  console.log(`   Cursos enriquecidos: ${totalEnriched}`);
  console.log(`   course.json no encontrados: ${totalMissingJson}`);
}

main();
