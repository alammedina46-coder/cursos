const fs = require("fs");
const path = require("path");

// Script para migrar los 47 cursos que faltan (no tienen definicion-cursos-*.js)
// Lee información de cursos-l0.js, cursos-l1-l4.js y courses.js

const FACULTAD_NOMBRE_CARPETA = {
  "MAT": "matematicas", "CSC": "ciencias-de-la-computacion", "IAI": "inteligencia-artificial",
  "DAT": "ciencia-e-ingenieria-de-datos", "SWE": "ingenieria-de-software", "SEC": "ciberseguridad",
  "PHY": "fisica-e-ingenieria", "CHM": "quimica-y-ciencias-naturales", "BIO": "biologia-y-ciencias-de-la-vida",
  "BUS": "negocios-y-economia", "DES": "diseno-y-creatividad", "LNG": "idiomas-y-comunicacion",
  "HLT": "salud-y-rendimiento", "HSS": "humanidades-y-ciencias-sociales", "HUM": "humanidades",
  "LRN": "aprendizaje-y-desarrollo-profesional",
};

const COLORES_FACULTAD = {
  "MAT": "#2dd4bf", "CSC": "#818cf8", "IAI": "#a855f7", "DAT": "#f59e0b",
  "SWE": "#14b8a6", "SEC": "#ef4444", "PHY": "#1e40af", "CHM": "#0d9488",
  "BIO": "#059669", "BUS": "#1d4ed8", "DES": "#7c3aed", "LNG": "#0f766e",
  "HLT": "#dc2626", "HSS": "#be185d", "HUM": "#7c3aed", "LRN": "#059669",
};

function leerArrayJS(nombreArchivo, variableGlobal) {
  const contenido = fs.readFileSync(nombreArchivo, "utf8");
  const match = contenido.match(new RegExp(`${variableGlobal}\\s*=\\s*\\[([\\s\\S]*?)\\];?\\s*$`));
  if (!match) throw new Error(`No se encontró ${variableGlobal} en ${nombreArchivo}`);
  const arrayStr = "[" + match[1] + "]";
  const fn = new Function("return " + arrayStr + ";");
  return fn();
}

// Cargar todos los registros
const cursosProgramacion = leerArrayJS("./courses.js", "window.CURSOS");
const cursosL0 = leerArrayJS("./cursos-l0.js", "window.CURSOS_L0");
const cursosL1L4 = leerArrayJS("./cursos-l1-l4.js", "window.CURSOS_L1_L4");

// Combinar todos los cursos en un mapa por id
const todosLosCursos = {};
for (const c of cursosProgramacion) todosLosCursos[c.id] = { ...c, origen: "programacion/" };
for (const c of cursosL0) todosLosCursos[c.id] = { ...c, origen: "cursos-l0/" };
for (const c of cursosL1L4) todosLosCursos[c.id] = { ...c, origen: "cursos-l1-l4/" };

// Lista de cursos que faltan por migrar (de los errores del script anterior)
const CURSOS_FALTANTES = [
  "bio-001", "bio-002", "bio-003", "bio-004", "bio-005", "bio-006", "bio-007",
  "bus-eco-001", "bus-acc-001", "bus-fin-001",
  "chm-001",
  "csc-fou-001", "csc-fou-002",
  "ciencia-datos",
  "des-001", "des-002", "des-003", "des-015",
  "hlt-001",
  "hss-psy-001", "hss-soc-001", "hss-pol-001",
  "hum-001", "hum-007", "hum-009",
  "iai-fou-001", "iai-fou-002",
  "lng-eng-001", "lng-eng-002", "lng-esp-001", "lng-com-001",
  "lrn-stu-001", "lrn-001", "lrn-002", "lrn-006", "lrn-009", "lrn-010",
  "mat-ari-001", "mat-alg-001",
  "mat-dis-002",
  "mat-geo-001", "mat-geo-002",
  "phy-001",
  "seguridad-web", "ciberseguridad",
  "backend", "frontend",
];

function copiarDirectorioRecursivo(origen, destino) {
  if (!fs.existsSync(destino)) {
    fs.mkdirSync(destino, { recursive: true });
  }
  const entries = fs.readdirSync(origen, { withFileTypes: true });
  for (const entry of entries) {
    const origenPath = path.join(origen, entry.name);
    const destinoPath = path.join(destino, entry.name);
    if (entry.isDirectory()) {
      copiarDirectorioRecursivo(origenPath, destinoPath);
    } else {
      fs.copyFileSync(origenPath, destinoPath);
    }
  }
}

function actualizarRutasHTML(directorio) {
  let cont = 0;
  function recorrer(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        recorrer(fullPath);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        let contenido = fs.readFileSync(fullPath, "utf8");
        const original = contenido;
        contenido = contenido.replace(/(\.\.\/){4}assets\//g, "$1../../../../assets/");
        if (contenido !== original) {
          fs.writeFileSync(fullPath, contenido, "utf8");
          cont++;
        }
      }
    }
  }
  recorrer(directorio);
  return cont;
}

function generarCourseJson(curso) {
  const numero = curso.cursoId.split("-")[1];
  const facCodigo = curso.facultad;
  const facCarpeta = FACULTAD_NOMBRE_CARPETA[facCodigo];

  return {
    id: curso.cursoId,
    slug: curso.id,
    titulo: curso.titulo,
    facultad: facCodigo,
    departamento: `${facCodigo}-GEN`,
    descripcion: curso.descripcion,
    publicoObjetivo: "Estudiantes principiantes",
    nivelAcademico: curso.nivel,
    nivelesProfundidad: curso.nivel.split("-"),
    prerrequisitos: [],
    objetivos: ["Comprender los fundamentos de " + curso.titulo.toLowerCase()],
    competencias: ["Aplicar conocimientos de " + curso.titulo.toLowerCase() + " en la práctica"],
    duracionEstimada: "6-8 semanas",
    version: "1.0.0",
    estadoEditorial: "draft",
    ultimaRevision: null,
    revisor: null,
    fichaAcademica: `docs/COURSE_${facCodigo}-${numero}.md`,
    modulos: [],
    evaluaciones: [],
    proyectoFinal: null,
    bibliografia: [],
    rutaConfig: `content/facultades/${facCarpeta}/cursos/${curso.cursoId}/config.js`,
    rutaIndex: `content/facultades/${facCarpeta}/cursos/${curso.cursoId}/index.html`,
    htmlDisponible: curso.htmlDisponible || true,
    modulosCount: curso.modulos || 0,
    leccionesTotales: curso.leccionesTotales || 0,
    proyectos: curso.proyectos || 0,
    color: COLORES_FACULTAD[facCodigo] || "#6b7280"
  };
}

function migrar() {
  console.log("=== MIGRACIÓN CURSOS FALTANTES (47) ===\n");

  let migrados = 0;
  let htmlActualizados = 0;
  const errores = [];

  for (const idCurso of CURSOS_FALTANTES) {
    const curso = todosLosCursos[idCurso];
    if (!curso) {
      errores.push(`Curso no encontrado en registros: ${idCurso}`);
      continue;
    }

    const facCodigo = curso.facultad;
    const facCarpeta = FACULTAD_NOMBRE_CARPETA[facCodigo];
    if (!facCarpeta) {
      errores.push(`Facultad no mapeada para ${idCurso}: ${facCodigo}`);
      continue;
    }

    const origenBase = path.join(curso.origen, idCurso);
    const destinoBase = path.join("content", "facultades", facCarpeta, "cursos", curso.cursoId);

    if (!fs.existsSync(origenBase)) {
      errores.push(`Origen no encontrado: ${origenBase}`);
      continue;
    }

    try {
      // Copiar directorio completo
      copiarDirectorioRecursivo(origenBase, destinoBase);

      // Actualizar rutas en HTML
      const ha = actualizarRutasHTML(destinoBase);
      htmlActualizados += ha;

      // Crear course.json
      const courseJson = generarCourseJson(curso);
      fs.writeFileSync(
        path.join(destinoBase, "course.json"),
        JSON.stringify(courseJson, null, 2),
        "utf8"
      );

      migrados++;
      console.log(`  ✅ ${idCurso} → ${destinoBase} (${ha} HTML)`);
    } catch (e) {
      errores.push(`Error migrando ${idCurso}: ${e.message}`);
      console.log(`  ❌ ${idCurso}: ${e.message}`);
    }
  }

  console.log(`\n=== RESUMEN ===\n`);
  console.log(`Cursos migrados: ${migrados} de ${CURSOS_FALTANTES.length}`);
  console.log(`HTML actualizados: ${htmlActualizados}`);
  console.log(`Errores: ${errores.length}`);

  if (errores.length > 0) {
    console.log("\nErrores:");
    for (const e of errores) console.log(`  ❌ ${e}`);
  }
}

migrar();
