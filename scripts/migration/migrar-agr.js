const fs = require("fs");
const path = require("path");

// Script de migración piloto para facultad AGR
// Mueve cursos de cursos-l0/ y cursos-l1-l4/ a content/facultades/agricultura/cursos/

const FACULTAD_CODIGO = "AGR";
const FACULTAD_NOMBRE = "agricultura";
const CURSOS = [
  { id: "agr-001", cursoId: "AGR-001", origen: "cursos-l0", nivel: "L0-L1" },
  { id: "agr-002", cursoId: "AGR-002", origen: "cursos-l1-l4", nivel: "L1" },
  { id: "agr-003", cursoId: "AGR-003", origen: "cursos-l1-l4", nivel: "L1-L2" },
  { id: "agr-004", cursoId: "AGR-004", origen: "cursos-l1-l4", nivel: "L1-L2" },
  { id: "agr-005", cursoId: "AGR-005", origen: "cursos-l1-l4", nivel: "L2" },
  { id: "agr-006", cursoId: "AGR-006", origen: "cursos-l1-l4", nivel: "L2" },
  { id: "agr-007", cursoId: "AGR-007", origen: "cursos-l1-l4", nivel: "L2" },
  { id: "agr-008", cursoId: "AGR-008", origen: "cursos-l1-l4", nivel: "L2-L3" },
  { id: "agr-009", cursoId: "AGR-009", origen: "cursos-l1-l4", nivel: "L2-L3" },
  { id: "agr-010", cursoId: "AGR-010", origen: "cursos-l1-l4", nivel: "L3" },
];

const COLOR = "#84cc16";

function leerArrayJS(nombreArchivo, variableGlobal) {
  const contenido = fs.readFileSync(nombreArchivo, "utf8");
  const match = contenido.match(new RegExp(`${variableGlobal}\\s*=\\s*\\[([\\s\\S]*?)\\];?\\s*$`));
  if (!match) throw new Error(`No se encontró ${variableGlobal} en ${nombreArchivo}`);
  const arrayStr = "[" + match[1] + "]";
  const fn = new Function("return " + arrayStr + ";");
  return fn();
}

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
        // Reemplazar rutas CSS/JS: ../../../../assets/ → ../../../../../../../assets/
        // Desde la nueva ubicación necesitamos 8 niveles arriba en lugar de 4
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

function generarCourseJson(curso, datosCurso) {
  const modulos = datosCurso.modulos.map((m, i) => ({
    id: `M${String(i + 1).padStart(2, "0")}`,
    titulo: m.titulo,
    orden: i + 1,
    lecciones: m.lecciones.map((l, j) => ({
      id: `L${String(j + 1).padStart(3, "0")}`,
      titulo: l.titulo,
      archivo: l.archivo,
      orden: j + 1
    }))
  }));

  return {
    id: curso.cursoId,
    slug: curso.id,
    titulo: datosCurso.titulo,
    facultad: FACULTAD_CODIGO,
    departamento: `${FACULTAD_CODIGO}-GEN`,
    descripcion: datosCurso.descripcion,
    publicoObjetivo: "Estudiantes principiantes",
    nivelAcademico: curso.nivel,
    nivelesProfundidad: curso.nivel.split("-"),
    prerrequisitos: [],
    objetivos: ["Comprender los fundamentos de " + datosCurso.titulo.toLowerCase()],
    competencias: ["Aplicar conocimientos de " + datosCurso.titulo.toLowerCase() + " en la práctica"],
    duracionEstimada: "6-8 semanas",
    version: "1.0.0",
    estadoEditorial: "draft",
    ultimaRevision: null,
    revisor: null,
    fichaAcademica: `docs/COURSE_${FACULTAD_CODIGO}-${curso.cursoId.split("-")[1]}.md`,
    modulos: modulos,
    evaluaciones: [],
    proyectoFinal: null,
    bibliografia: [],
    rutaConfig: `content/facultades/${FACULTAD_NOMBRE}/cursos/${curso.cursoId}/config.js`,
    rutaIndex: `content/facultades/${FACULTAD_NOMBRE}/cursos/${curso.cursoId}/index.html`,
    htmlDisponible: true,
    modulosCount: modulos.length,
    leccionesTotales: datosCurso.modulos.reduce((s, m) => s + m.lecciones.length, 0),
    proyectos: 0,
    color: COLOR
  };
}

function migrar() {
  console.log(`=== MIGRACIÓN PILOTO: Facultad ${FACULTAD_CODIGO} (${FACULTAD_NOMBRE}) ===\n`);

  // Cargar definiciones de cursos
  const definicion = require(`../../definicion-cursos-${FACULTAD_CODIGO.toLowerCase()}.js`);
  const cursosMap = {};
  for (const c of definicion) {
    cursosMap[c.id] = c;
  }

  const baseDestino = path.join("content", "facultades", FACULTAD_NOMBRE, "cursos");
  let totalHtmlActualizados = 0;

  for (const curso of CURSOS) {
    const datosCurso = cursosMap[curso.id];
    if (!datosCurso) {
      console.log(`  ⚠️  No se encontró definición para ${curso.id}`);
      continue;
    }

    const origenBase = path.join(curso.origen, curso.id);
    const destinoBase = path.join(baseDestino, curso.cursoId);

    console.log(`\nMigrando ${curso.id} (${curso.origen}) → ${destinoBase}`);

    // Copiar directorio completo
    copiarDirectorioRecursivo(origenBase, destinoBase);

    // Actualizar rutas en HTML
    const htmlActualizados = actualizarRutasHTML(destinoBase);
    totalHtmlActualizados += htmlActualizados;
    console.log(`  HTML actualizados: ${htmlActualizados}`);

    // Crear course.json
    const courseJson = generarCourseJson(curso, datosCurso);
    fs.writeFileSync(
      path.join(destinoBase, "course.json"),
      JSON.stringify(courseJson, null, 2),
      "utf8"
    );
    console.log(`  course.json creado`);
  }

  console.log(`\n=== Total HTML actualizados: ${totalHtmlActualizados} ===`);
  console.log("\n✅ Migración piloto completada");
}

migrar();
