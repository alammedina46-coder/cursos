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
    departamentosUnicos: [],
    facultadesSinCursos: [],
    cursosSinPrerrequisitos: 0,
    cursosSinObjetivos: 0,
    cursosSinCompetencias: 0,
    cursosSinBibliografia: 0,
    cursosSinProyecto: 0,
    cursosPocoProfundos: [],
    nivelesPorFacultad: {},
    departamentosPorFacultad: {}
  }
};

var todosDepartamentos = {};

for (var i = 0; i < faculties.length; i++) {
  var facName = faculties[i];
  var cdir = path.join(d, facName, "cursos");
  var cursos = [];
  if (fs.existsSync(cdir)) {
    cursos = fs.readdirSync(cdir, { withFileTypes: true }).filter(function(x) { return x.isDirectory(); }).map(function(x) { return x.name; }).sort();
  }
  
  var cursosInfo = [];
  var facNivels = {};
  var facDepts = {};
  
  for (var j = 0; j < cursos.length; j++) {
    var cname = cursos[j];
    var cpath = path.join(cdir, cname);
    var cj = path.join(cpath, "course.json");
    var cd = null;
    if (fs.existsSync(cj)) {
      try { cd = JSON.parse(fs.readFileSync(cj, "utf8")); } catch(e) { cd = null; }
    }
    
    var nivel = cd && cd.nivelAcademico ? cd.nivelAcademico : "N/A";
    var dept = cd && cd.departamento ? cd.departamento : "N/A";
    var title = cd && cd.titulo ? cd.titulo : cname;
    
    resultado.resumen.cursosPorNivel[nivel] = (resultado.resumen.cursosPorNivel[nivel] || 0) + 1;
    facNivels[nivel] = (facNivels[nivel] || 0) + 1;
    facDepts[dept] = (facDepts[dept] || 0) + 1;
    if (dept !== "N/A") {
      todosDepartamentos[dept] = (todosDepartamentos[dept] || 0) + 1;
    }
    resultado.resumen.totalCursos++;
    
    var sinPre = (!cd || cd.prerrequisitos.length === 0);
    var sinObj = (!cd || cd.objetivos.length === 0 || (cd.objetivos.length === 1 && cd.objetivos[0].includes("fundamentos de")));
    var sinComp = (!cd || cd.competencias.length === 0 || (cd.competencias.length === 1 && cd.competencias[0].includes("elementos clave")));
    var sinBib = (!cd || cd.bibliografia.length === 0);
    var sinProy = (!cd || cd.proyectoFinal === null);
    
    if (sinPre) resultado.resumen.cursosSinPrerrequisitos++;
    if (sinObj) resultado.resumen.cursosSinObjetivos++;
    if (sinComp) resultado.resumen.cursosSinCompetencias++;
    if (sinBib) resultado.resumen.cursosSinBibliografia++;
    if (sinProy) resultado.resumen.cursosSinProyecto++;
    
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
  resultado.resumen.nivelesPorFacultad[facName] = facNivels;
  resultado.resumen.departamentosPorFacultad[facName] = facDepts;
  
  if (cursos.length === 0) { resultado.resumen.facultadesSinCursos.push(facName); }
}

resultado.resumen.departamentosUnicos = Object.keys(todosDepartamentos).sort();

fs.writeFileSync("scripts/audit/reporte-fase6-detallado.json", JSON.stringify(resultado, null, 2), "utf8");

console.log("=== FASE 6 - AUDITORÍA CURRICULAR DETALLADA ===");
console.log("Total facultades:", resultado.facultades.length);
console.log("Total cursos:", resultado.resumen.totalCursos);
console.log("Departamentos únicos:", resultado.resumen.departamentosUnicos.length);
console.log("\nCursos por nivel:");
for (var n in resultado.resumen.cursosPorNivel) { console.log("  " + n + ": " + resultado.resumen.cursosPorNivel[n]); }
console.log("\nCalidad de metadatos:");
console.log("  Cursos sin prerrequisitos:", resultado.resumen.cursosSinPrerrequisitos);
console.log("  Cursos con objetivos genéricos:", resultado.resumen.cursosSinObjetivos);
console.log("  Cursos con competencias genéricas:", resultado.resumen.cursosSinCompetencias);
console.log("  Cursos sin bibliografía:", resultado.resumen.cursosSinBibliografia);
console.log("  Cursos sin proyecto final:", resultado.resumen.cursosSinProyecto);
console.log("\nCursos poco profundos:", resultado.resumen.cursosPocoProfundos.length);
console.log("Facultades sin cursos:", resultado.resumen.facultadesSinCursos.length);

console.log("\n--- Top 10 facultades por número de cursos ---");
var sorted = resultado.facultades.slice().sort(function(a,b){return b.totalCursos-a.totalCursos;});
for (var m=0; m<Math.min(10,sorted.length); m++) {
  console.log("  " + sorted[m].nombre + ": " + sorted[m].totalCursos);
}

console.log("\n--- Facultades con menos de 8 cursos ---");
var pocas = resultado.facultades.filter(function(f){return f.totalCursos < 8 && f.totalCursos > 0;});
pocas.forEach(function(f){ console.log("  " + f.nombre + ": " + f.totalCursos); });

console.log("\nReporte guardado en scripts/audit/reporte-fase6-detallado.json");
