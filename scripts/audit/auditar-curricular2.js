var fs = require("fs");
var path = require("path");

var d = path.join(process.cwd(), "content", "facultades");
var faculties = fs.readdirSync(d, { withFileTypes: true }).filter(function(x) { return x.isDirectory(); }).map(function(x) { return x.name; }).sort();

var resultado = {
  fecha: new Date().toISOString(),
  fase: "Fase 6 - Cobertura Curricular",
  totalFacultades: faculties.length,
  facultades: [],
  resumen: {
    totalCursos: 0,
    cursosPorNivel: {},
    departamentosUnicos: new Set(),
    facultadesSinCursos: [],
    cursosPocoProfundos: [],
    vaciosPosibles: []
  }
};

for (var i = 0; i < faculties.length; i++) {
  var facName = faculties[i];
  var cdir = path.join(d, facName, "cursos");
  var cursos = [];
  if (fs.existsSync(cdir)) {
    cursos = fs.readdirSync(cdir, { withFileTypes: true }).filter(function(x) { return x.isDirectory(); }).map(function(x) { return x.name; }).sort();
  }
  
  var cursosInfo = [];
  for (var j = 0; j < cursos.length; j++) {
    var cname = cursos[j];
    var cpath = path.join(cdir, cname);
    var cj = path.join(cpath, "course.json");
    var cd = null;
    if (fs.existsSync(cj)) {
      try { cd = JSON.parse(fs.readFileSync(cj, "utf8")); } catch(e) { cd = {error: e.message}; }
    }
    
    var nivel = cd && cd.academic_level ? cd.academic_level : "N/A";
    var dept = cd && cd.department_id ? cd.department_id : "N/A";
    var title = cd && cd.title ? cd.title : cname;
    
    if (dept !== "N/A") { resultado.resumen.departamentosUnicos.add(dept); }
    resultado.resumen.cursosPorNivel[nivel] = (resultado.resumen.cursosPorNivel[nivel] || 0) + 1;
    resultado.resumen.totalCursos++;
    
    var modulos = 0, lecciones = 0;
    var lpath = path.join(cpath, "lecciones");
    if (fs.existsSync(lpath)) {
      var mdirs = fs.readdirSync(lpath, { withFileTypes: true }).filter(function(x) { return x.isDirectory(); });
      modulos = mdirs.length;
      for (var k = 0; k < mdirs.length; k++) {
        var mpath = path.join(lpath, mdirs[k].name);
        lecciones += fs.readdirSync(mpath).filter(function(f) { return f.endsWith(".html"); }).length;
      }
    }
    
    if (modulos <= 3 && lecciones <= 15) {
      resultado.resumen.cursosPocoProfundos.push({ facultad: facName, curso: cname, modulos: modulos, lecciones: lecciones });
    }
    
    cursosInfo.push({ id: cname, nombre: title, nivel: nivel, departamento: dept, modulos: modulos, lecciones: lecciones });
  }
  
  resultado.facultades.push({ nombre: facName, totalCursos: cursos.length, cursos: cursosInfo });
  
  if (cursos.length === 0) { resultado.resumen.facultadesSinCursos.push(facName); }
}

resultado.resumen.departamentosUnicos = Array.from(resultado.resumen.departamentosUnicos).sort();

fs.writeFileSync("scripts/audit/reporte-fase6-detallado.json", JSON.stringify(resultado, null, 2), "utf8");

console.log("=== FASE 6 - AUDITORÍA CURRICULAR DETALLADA ===");
console.log("Total facultades:", resultado.facultades.length);
console.log("Total cursos:", resultado.resumen.totalCursos);
console.log("Departamentos únicos:", resultado.resumen.departamentosUnicos.length);
console.log("\nCursos por nivel:");
for (var n in resultado.resumen.cursosPorNivel) { console.log("  " + n + ": " + resultado.resumen.cursosPorNivel[n]); }
console.log("\nCursos poco profundos (<=3 modulos, <=15 lecciones):", resultado.resumen.cursosPocoProfundos.length);
console.log("Facultades sin cursos:", resultado.resumen.facultadesSinCursos.length);

console.log("\n--- Niveles por facultad (ejemplo) ---");
for (var i = 0; i < Math.min(10, resultado.facultades.length); i++) {
  var f = resultado.facultades[i];
  var nivs = {};
  f.cursos.forEach(function(c) { nivs[c.nivel] = (nivs[c.nivel] || 0) + 1; });
  console.log(f.nombre + " (" + f.totalCursos + "): " + JSON.stringify(nivs));
}

console.log("\nReporte guardado en scripts/audit/reporte-fase6-detallado.json");
