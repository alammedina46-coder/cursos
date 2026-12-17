const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const facultiesDir = path.join(ROOT, "content", "facultades");

const facultades = fs.readdirSync(facultadesDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

const resultado = {
  fecha: new Date().toISOString(),
  fase: "Fase 6 - Cobertura Curricular",
  totalFacultades: facultades.length,
  facultades: [],
  resumen: {
    totalCursos: 0,
    cursosPorNivel: {},
    facultadesSinCursos: [],
    facultadesConUnSoloCurso: [],
    departamentosSinDefinir: [],
    vaciosCurriculares: []
  }
};

for (const facName of facultades) {
  const facPath = path.join(facultadesDir, facName);
  const cursosDir = path.join(facPath, "cursos");
  
  let cursos = [];
  if (fs.existsSync(cursosDir)) {
    cursos = fs.readdirSync(cursosDir, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name)
      .sort();
  }
  
  const cursosInfo = [];
  for (const cursoName of cursos) {
    const cursoPath = path.join(cursosDir, cursoName);
    const courseJson = path.join(cursoPath, "course.json");
    let cursoData = null;
    if (fs.existsSync(courseJson)) {
      try {
        cursoData = JSON.parse(fs.readFileSync(courseJson, "utf8"));
      } catch (e) {
        cursoData = { error: e.message };
      }
    }
    
    // Contar módulos y lecciones
    const leccionesPath = path.join(cursoPath, "lecciones");
    let modulos = 0, lecciones = 0;
    if (fs.existsSync(leccionesPath)) {
      const modDirs = fs.readdirSync(leccionesPath, { withFileTypes: true }).filter(d => d.isDirectory());
      modulos = modDirs.length;
      for (const mod of modDirs) {
        const modPath = path.join(leccionesPath, mod.name);
        lecciones += fs.readdirSync(modPath).filter(f => f.endsWith(".html")).length;
      }
    }
    
    const nivel = cursoData?.academic_level || "N/A";
    const facultyId = cursoData?.faculty_id || "N/A";
    const deptId = cursoData?.department_id || "N/A";
    
    resultado.resumen.cursosPorNivel[nivel] = (resultado.resumen.cursosPorNivel[nivel] || 0) + 1;
    resultado.resumen.totalCursos++;
    
    cursosInfo.push({
      id: cursoName,
      nombre: cursoData?.title || cursoName,
      nivel,
      faculty_id: facultyId,
      department_id: deptId,
      modulos,
      lecciones,
      tieneCourseJson: !!cursoData
    });
  }
  
  resultado.facultades.push({
    nombre: facName,
    codigo: facName.toUpperCase().replace(/-/g, "_"),
    totalCursos: cursos.length,
    cursos: cursosInfo
  });
  
  if (cursos.length === 0) {
    resultado.resumen.facultadesSinCursos.push(facName);
  }
  if (cursos.length === 1) {
    resultado.resumen.facultadesConUnSoloCurso.push({ nombre: facName, curso: cursosInfo[0]?.id });
  }
}

fs.writeFileSync("scripts/audit/reporte-fase6-curricular.json", JSON.stringify(resultado, null, 2), "utf8");

console.log("=== FASE 6 - AUDITORÍA CURRICULAR ===");
console.log(`Total facultades: ${resultado.facultades.length}`);
console.log(`Total cursos: ${resultado.resumen.totalCursos}`);
console.log(`\nCursos por nivel:`);
for (const [nivel, count] of Object.entries(resultado.resumen.cursosPorNivel).sort()) {
  console.log(`  ${nivel}: ${count}`);
}
console.log(`\nFacultades sin cursos: ${resultado.resumen.facultadesSinCursos.length}`);
console.log(`Facultades con un solo curso: ${resultado.resumen.facultadesConUnSoloCurso.length}`);

console.log("\n--- Facultades con menos de 5 cursos ---");
resultado.facultades
  .filter(f => f.totalCursos < 5 && f.totalCursos > 0)
  .sort((a, b) => a.totalCursos - b.totalCursos)
  .forEach(f => console.log(`  ${f.nombre}: ${f.totalCursos} cursos`));

console.log("\n--- Facultades con más cursos ---");
resultado.facultades
  .sort((a, b) => b.totalCursos - a.totalCursos)
  .slice(0, 10)
  .forEach(f => console.log(`  ${f.nombre}: ${f.totalCursos} cursos`));

console.log("\nReporte guardado en scripts/audit/reporte-fase6-curricular.json");
