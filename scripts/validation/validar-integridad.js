// ============================================================================
// Open Knowledge - Script de validación de integridad de cursos
// Verifica que todos los cursos tengan:
// - fichaAcademica apuntando a un archivo docs/COURSE_*.md existente
// - rutaConfig válida (cuando htmlDisponible === true)
// - IDs únicos (no duplicados)
// - cursoId único
// - Facultad y nivel válidos
// ============================================================================

const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const errors = [];
let warnings = 0;

function addError(msg) {
  errors.push(msg);
  console.log("  ❌ " + msg);
}

function addWarning(msg) {
  warnings++;
  console.log("  ⚠️  " + msg);
}

// Cargar los registros de cursos.
// Los archivos cursos-*.js asignan a window.CURSOS_*, así que definimos window global.
global.window = global.window || {};
global.window.CURSOS = [];
global.window.CURSOS_L0 = [];
global.window.CURSOS_L1_L4 = [];

let cursosL0 = [];
let cursosL1L4 = [];
let cursosProg = [];

try {
  require("../../data/catalog/cursos-l0.js");
  cursosL0 = global.window.CURSOS_L0;
} catch (e) {
  addError("No se pudo cargar cursos-l0.js: " + e.message);
}

try {
  require("../../data/catalog/cursos-l1-l4.js");
  cursosL1L4 = global.window.CURSOS_L1_L4;
} catch (e) {
  addError("No se pudo cargar cursos-l1-l4.js: " + e.message);
}

try {
  require("../../data/catalog/courses.js");
  cursosProg = global.window.CURSOS;
} catch (e) {
  addError("No se pudo cargar courses.js: " + e.message);
}

console.log("==========================================");
console.log("Validación de integridad de cursos");
console.log("==========================================");
console.log("Cursos programacion/: " + cursosProg.length);
console.log("Cursos cursos-l0/: " + cursosL0.length);
console.log("Cursos cursos-l1-l4/: " + cursosL1L4.length);
console.log("Total: " + (cursosProg.length + cursosL0.length + cursosL1L4.length));
console.log("------------------------------------------");

// Verificar cursos L0.
cursosL0.forEach(function (c) {
  var prefijo = "L0 [" + c.id + "]";

  // Verificar fichaAcademica.
  if (!c.fichaAcademica) {
    addError(prefijo + " - Falta fichaAcademica");
  } else {
    var fichaPath = path.join(ROOT, c.fichaAcademica);
    if (!fs.existsSync(fichaPath)) {
      addError(prefijo + " - fichaAcademica no existe: " + c.fichaAcademica);
    }
  }

  // Verificar rutaConfig cuando hay HTML.
  if (c.htmlDisponible && !c.rutaConfig) {
    addError(prefijo + " - htmlDisponible=true pero falta rutaConfig");
  }
  if (c.rutaConfig) {
    var cfgPath = path.join(ROOT, c.rutaConfig);
    if (!fs.existsSync(cfgPath)) {
      addError(prefijo + " - rutaConfig no existe: " + c.rutaConfig);
    }
  }

  // Verificar campos requeridos.
  if (!c.id) addError(prefijo + " - Falta id");
  if (!c.cursoId) addError(prefijo + " - Falta cursoId");
  if (!c.facultad) addError(prefijo + " - Falta facultad");
  if (!c.nivel) addError(prefijo + " - Falta nivel");
  if (!c.color) addError(prefijo + " - Falta color");
});

// Verificar cursos L1-L4.
cursosL1L4.forEach(function (c) {
  var prefijo = "L1-L4 [" + c.id + "]";

  if (!c.fichaAcademica) {
    addError(prefijo + " - Falta fichaAcademica");
  } else {
    var fichaPath = path.join(ROOT, c.fichaAcademica);
    if (!fs.existsSync(fichaPath)) {
      addError(prefijo + " - fichaAcademica no existe: " + c.fichaAcademica);
    }
  }

  if (c.htmlDisponible && !c.rutaConfig) {
    addError(prefijo + " - htmlDisponible=true pero falta rutaConfig");
  }
  if (c.rutaConfig) {
    var cfgPath = path.join(ROOT, c.rutaConfig);
    if (!fs.existsSync(cfgPath)) {
      addError(prefijo + " - rutaConfig no existe: " + c.rutaConfig);
    }
  }

  if (!c.id) addError(prefijo + " - Falta id");
  if (!c.cursoId) addError(prefijo + " - Falta cursoId");
  if (!c.facultad) addError(prefijo + " - Falta facultad");
  if (!c.nivel) addError(prefijo + " - Falta nivel");
  if (!c.color) addError(prefijo + " - Falta color");
});

// Verificar cursos programacion/.
cursosProg.forEach(function (c) {
  var prefijo = "PROG [" + c.id + "]";
  if (!c.rutaConfig) {
    addError(prefijo + " - Falta rutaConfig");
  }
  if (!c.facultad) addError(prefijo + " - Falta facultad");
  if (!c.cursoId) addError(prefijo + " - Falta cursoId");
});

// Verificar IDs duplicados entre todos los registros.
var todosIds = [];
var todosCursoIds = [];

[cursosL0, cursosL1L4, cursosProg].forEach(function (lista) {
  lista.forEach(function (c) {
    if (c.id) {
      if (todosIds.indexOf(c.id) !== -1) {
        addError("ID duplicado: " + c.id);
      } else {
        todosIds.push(c.id);
      }
    }
    if (c.cursoId) {
      if (todosCursoIds.indexOf(c.cursoId) !== -1) {
        addError("cursoId duplicado: " + c.cursoId);
      } else {
        todosCursoIds.push(c.cursoId);
      }
    }
  });
});

// Verificar que todas las fichas docs/COURSE_*.md (excepto COURSE_STANDARD.md) tengan un curso correspondiente en el portal.
var fichasDocs = fs.readdirSync(path.join(ROOT, "docs")).filter(function (f) {
  return f.startsWith("COURSE_") && f.endsWith(".md") && f !== "COURSE_STANDARD.md";
});

fichasDocs.forEach(function (f) {
  // El nombre del archivo sigue el estándar COURSE_<ID>.md
  // Ej: COURSE_CSC-ALG-001.md -> CSC-ALG-001 ; COURSE_CSC-ALG.md -> CSC-ALG
  // Algunos usan guion bajo: COURSE_MAT_ALG_001.md -> MAT_ALG_001
  var cursoIdDoc = f.replace("COURSE_", "").replace(".md", "").replace(/_/g, "-");

  var encontrado = todosCursoIds.indexOf(cursoIdDoc) !== -1;
  if (!encontrado) {
    // Búsqueda por prefijo: cuando el nombre de archivo no lleva el sufijo numérico
    // Ej: archivo "CSC-ALG" debe encontrar cursoId "CSC-ALG-001"
    var encontradoPorPrefijo = todosCursoIds.some(function (cid) {
      return cid.indexOf(cursoIdDoc + "-") === 0;
    });
    if (!encontradoPorPrefijo) {
      addWarning("Ficha docs/ sin curso correspondiente en el portal: " + f + " (cursoId extraído: " + cursoIdDoc + ")");
    }
  }
});

console.log("------------------------------------------");
console.log("Resultado: " + errors.length + " errores, " + warnings + " advertencias");
if (errors.length === 0) {
  console.log("✅ Todos los cursos tienen integridad válida.");
} else {
  console.log("❌ Se encontraron " + errors.length + " errores que deben corregirse.");
}
console.log("==========================================");

process.exit(errors.length > 0 ? 1 : 0);
