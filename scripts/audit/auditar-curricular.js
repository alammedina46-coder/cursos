var fs = require("fs");
var path = require("path");

var facultiesDir = path.join(process.cwd(), "content", "facultades");

console.log("Directorio:", facultiesDir);
console.log("Existe:", fs.existsSync(facultadesDir));

var facultades = fs.readdirSync(facultadesDir, { withFileTypes: true })
  .filter(function(d) { return d.isDirectory(); })
  .map(function(d) { return d.name; })
  .sort();

console.log("Total facultades:", facultades.length);

var resultado = {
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

for (var i = 0; i < facultades.length; i++) {
  var facName = facultades[i];
  var facPath = path.join(facultadesDir, facName);
  var cursosDir = path.join(facPath, "cursos");
  
  var cursos = [];
  if (fs.existsSync(cursosDir)) {
    cursos = fs.readdirSync(cursosDir, { withFileTypes: true })
      .filter(function(d) { return d.isDirectory(); })
      .map(function(d) { return d.name; })
      .sort();
  }
  
  var cursosInfo = [];
  for (var j = 0; j < cursos.length; j++) {
    var cursoName = cursos[j];
    var cursoPath = path.join(cursosDir, cursoName);
    var courseJson = path.join(cursoPath, "course.json");
    var cursoData = null;
    if (fs.existsSync(courseJson)) {
      try {
        cursoData = JSON.parse(fs.readFileSync(courseJson, "utf8"));
      } catch (e) {
        cursoData = { error: e.message };
      }
    }
    
    var leccionesPath = path.join(cursoPath, "lecciones");
    var modulos = 0, lecciones = 0;
    if (fs.existsSync(leccionesPath)) {
      var modDirs = fs.readdirSync(leccionesPath, { withFileTypes: true }).filter(function(d) { return d.isDirectory(); });
      modulos = modDirs.length;
      for (var k = 0; k < modDirs.length; k++) {
        var modPath = path.join(leccionesPath, modDirs[k].name);
        lecciones += fs.readdirSync(modPath).filter(function(f) { return f.endsWith(".html"); }).length;
      }
    }
    
    var nivel = cursoData && cursoData.academic_level ? cursoData.academic_level : "N/A";
    var facultyId = cursoData && cursoData.faculty_id ? cursoData.faculty_id : "N/A";
    var deptId = cursoData && cursoData.department_id ? cursoData.department_id : "N/A";
    
    resultado.resumen.cursosPorNivel[nivel] = (resultado.resumen.cursosPorNivel[nivel] || 0) + 1;
    resultado.resumen.totalCursos++;
    
    cursosInfo.push({
      id: cursoName,
      nombre: cursoData && cursoData.title ? cursoData.title : cursoName,
      nivel: nivel,
      faculty_id: facultyId,
      department_id: deptId,
      modulos: modulos,
      lecciones: lecciones,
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
    resultado.resumen.facultadesConUnSoloCurso.push({ nombre: facName, curso: cursosInfo[0] ? cursosInfo[0].id : null });
  }
}

fs.writeFileSync("scripts/audit/reporte-fase6-curricular.json", JSON.stringify(resultado, null, 2), "utf8");

console.log("\n=== FASE 6 - AUDITORÍA CURRICULAR ===");
console.log("Total facultades:", resultado.facultades.length);
console.log("Total cursos:", resultado.resumen.totalCursos);
console.log("\nCursos por nivel:");
for (var nivel in resultado.resumen.cursosPorNivel) {
  if (resultado.resumen.cursosPorNivel.hasOwnProperty(nivel)) {
    console.log("  " + nivel + ": " + resultado.resumen.cursosPorNivel[nivel]);
  }
}
console.log("\nFacultades sin cursos:", resultado.resumen.facultadesSinCursos.length);
console.log("Facultades con un solo curso:", resultado.resumen.facultadesConUnSoloCurso.length);

console.log("\n--- Facultades con menos de 5 cursos ---");
var pocas = resultado.facultades.filter(function(f) { return f.totalCursos < 5 && f.totalCursos > 0; });
pocas.sort(function(a, b) { return a.totalCursos - b.totalCursos; });
pocas.forEach(function(f) { console.log("  " + f.nombre + ": " + f.totalCursos + " cursos"); });

console.log("\n--- Facultades con más cursos ---");
var muchas = resultado.facultades.slice().sort(function(a, b) { return b.totalCursos - a.totalCursos; });
for (var m = 0; m < Math.min(10, muchas.length); m++) {
  console.log("  " + muchas[m].nombre + ": " + muchas[m].totalCursos + " cursos");
}

console.log("\nReporte guardado en scripts/audit/reporte-fase6-curricular.json");
