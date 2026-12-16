const fs = require("fs");
const path = require("path");

// Script de migración GENERAL - todas las facultades
// Lee analisis-facultades.json y migra todos los cursos a content/facultades/<nombre>/cursos/<ID>/

const analisis = JSON.parse(fs.readFileSync("./analisis-facultades.json", "utf8"));

// Mapeo de código de facultad → nombre de carpeta (minúsculas, guiones)
const FACULTAD_NOMBRE_CARPETA = {
  "AER": "ingenieria-aeroespacial",
  "AGR": "agricultura-y-ciencias-alimentarias",
  "ANT": "antropologia-y-ciencias-sociales-aplicadas",
  "ARCH": "arquitectura-y-urbanismo",
  "ART": "artes-y-creatividad",
  "BIF": "bioinformatica",
  "BIO": "biologia-y-ciencias-de-la-vida",
  "BLC": "blockchain-y-criptoactivos",
  "BUS": "negocios-y-economia",
  "CHM": "quimica-y-ciencias-naturales",
  "CIV": "ingenieria-civil-y-estructuras",
  "COM": "comunicacion-y-oratoria-para-negocios",
  "CSC": "ciencias-de-la-computacion",
  "DAT": "ciencia-e-ingenieria-de-datos",
  "DEP": "deportes-y-educacion-fisica",
  "DES": "diseno-y-creatividad",
  "DIG": "arte-digital-y-multimedia",
  "ECO": "economia-del-comportamiento",
  "EDI": "educacion-inicial-y-pedagogia",
  "EDU": "educacion",
  "ELD": "derecho-ambiental-y-sostenibilidad",
  "EMP": "emprendimiento-y-startups",
  "ENE": "energias-renovables",
  "ENV": "ciencias-ambientales-y-sostenibilidad",
  "FAR": "farmacia-y-biotecnologia",
  "FIN": "finanzas-y-fintech",
  "FLO": "floristeria-y-jardineria",
  "FNE": "finanzas-para-emprendedores",
  "FRE": "freelance-y-trabajo-independiente",
  "GAST": "gastronomia-y-cocina",
  "GIS": "ciencia-de-datos-geoespacial",
  "GOV": "gobierno-y-politica-publica",
  "HLT": "salud-y-rendimiento",
  "HOT": "hoteleria-y-hospitalidad",
  "HSS": "humanidades-y-ciencias-sociales",
  "HUM": "humanidades",
  "IAI": "inteligencia-artificial",
  "IND": "ingenieria-industrial",
  "JOY": "joyeria-y-orfebreria",
  "JUR": "jurimetria-y-legal-tech",
  "LAW": "derecho",
  "LDR": "liderazgo-y-gestion-de-equipos",
  "LING": "linguistica-y-literatura",
  "LNG": "idiomas-y-comunicacion",
  "LOG": "logistica-y-supply-chain",
  "LRN": "aprendizaje-y-desarrollo-profesional",
  "MAR": "ciencias-marinas-y-acuaticas",
  "MAT": "matematicas",
  "MEC": "mecanica-automotriz",
  "MED": "medicina-y-ciencias-biomedicas",
  "MKT": "marketing-digital-y-personal-branding",
  "MOD": "moda-y-diseno-de-moda",
  "MSC": "ciencia-de-materiales-y-nanotecnologia",
  "NEG": "negocios-y-gestion-emprendedora",
  "PEL": "peluqueria-y-estetica",
  "PHY": "fisica-e-ingenieria",
  "PSY": "psicologia-clinica-y-salud-mental",
  "REC": "recursos-humanos",
  "ROB": "robotica-y-automatizacion",
  "SEC": "ciberseguridad",
  "SWE": "ingenieria-de-software",
  "TUR": "turismo-y-hospitalidad",
  "VEN": "ventas-y-negociacion",
  "XR": "realidad-extendida-e-inmersiva",
};

// Colores por facultad (de la documentación existente)
const COLORES_FACULTAD = {
  "MAT": "#2dd4bf", "CSC": "#818cf8", "IAI": "#a855f7", "DAT": "#f59e0b",
  "SWE": "#14b8a6", "SEC": "#ef4444", "PHY": "#1e40af", "CHM": "#0d9488",
  "BIO": "#059669", "BUS": "#1d4ed8", "DES": "#7c3aed", "LNG": "#0f766e",
  "HLT": "#dc2626", "HSS": "#be185d", "HUM": "#7c3aed", "LRN": "#059669",
  "LAW": "#4f46e5", "EDU": "#059669", "ENV": "#0d9488", "ART": "#7c3aed",
  "GOV": "#1e40af", "ARCH": "#b45309", "LING": "#d97706", "AGR": "#84cc16",
  "MED": "#dc2626", "ELD": "#16a34a", "PSY": "#be185d", "DIG": "#a21caf",
  "CIV": "#b45309", "ECO": "#0891b2", "EDI": "#059669", "MSC": "#7c3aed",
  "GIS": "#14b8a6", "BLC": "#f59e0b", "BIF": "#059669", "AER": "#1e40af",
  "JUR": "#4f46e5", "MAR": "#0d9488", "XR": "#a21caf", "ANT": "#7c3aed",
  "ROB": "#e11d48", "FIN": "#0284c7", "ENE": "#15803d", "LOG": "#7c2d12",
  "TUR": "#be185d", "IND": "#a16207", "FAR": "#86198f", "REC": "#1e3a8a",
  "FRE": "#a855f7", "VEN": "#db2777", "EMP": "#10b981", "MKT": "#c026d3",
  "NEG": "#1d4ed8", "COM": "#0f766e", "FNE": "#0369a1", "LDR": "#ea580c",
  "HOT": "#e17055", "GAST": "#fd79a8", "DEP": "#00b894", "MOD": "#6c5ce7",
  "PEL": "#a29bfe", "JOY": "#ffeaa7", "FLO": "#00cec9", "MEC": "#0984e3",
};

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

function generarCourseJson(curso, datosCurso, facultadCodigo) {
  const numero = curso.cursoId.split("-")[1];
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

  const totalLecciones = datosCurso.modulos.reduce((s, m) => s + m.lecciones.length, 0);

  return {
    id: curso.cursoId,
    slug: curso.id,
    titulo: datosCurso.titulo,
    facultad: facultadCodigo,
    departamento: `${facultadCodigo}-GEN`,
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
    fichaAcademica: `docs/COURSE_${facultadCodigo}-${numero}.md`,
    modulos: modulos,
    evaluaciones: [],
    proyectoFinal: null,
    bibliografia: [],
    rutaConfig: `content/facultades/${FACULTAD_NOMBRE_CARPETA[facultadCodigo]}/cursos/${curso.cursoId}/config.js`,
    rutaIndex: `content/facultades/${FACULTAD_NOMBRE_CARPETA[facultadCodigo]}/cursos/${curso.cursoId}/index.html`,
    htmlDisponible: true,
    modulosCount: modulos.length,
    leccionesTotales: totalLecciones,
    proyectos: 0,
    color: COLORES_FACULTAD[facultadCodigo] || "#6b7280"
  };
}

function migrar() {
  console.log("=== MIGRACIÓN GENERAL: Todas las facultades ===\n");

  let totalCursos = 0;
  let totalHtmlActualizados = 0;
  let totalCursosMigrados = 0;
  const errores = [];

  // Ordenar facultades para migración determinística
  const facultadesOrdenadas = Object.entries(analisis).sort();

  for (const [facCodigo, info] of facultadesOrdenadas) {
    const facCarpeta = FACULTAD_NOMBRE_CARPETA[facCodigo];
    if (!facCarpeta) {
      errores.push(`Facultad ${facCodigo} no tiene mapeo de carpeta`);
      continue;
    }

    console.log(`\n📚 Facultad ${facCodigo} (${info.cursos.length} cursos)`);

    const baseDestino = path.join("content", "facultades", facCarpeta, "cursos");

    for (const curso of info.cursos) {
      const origenBase = path.join(curso.origen, curso.id);
      const destinoBase = path.join(baseDestino, curso.cursoId);

      // Verificar que el origen existe
      if (!fs.existsSync(origenBase)) {
        errores.push(`Origen no encontrado: ${origenBase}`);
        continue;
      }

      try {
        // Cargar definición del curso para obtener módulos y lecciones
        const definicion = require(`../../definicion-cursos-${facCodigo.toLowerCase()}.js`);
        const datosCurso = definicion.find(c => c.id === curso.id);

        if (!datosCurso) {
          errores.push(`Definición no encontrada para ${curso.id} en facultad ${facCodigo}`);
          continue;
        }

        // Copiar directorio completo
        copiarDirectorioRecursivo(origenBase, destinoBase);

        // Actualizar rutas en HTML
        const htmlActualizados = actualizarRutasHTML(destinoBase);
        totalHtmlActualizados += htmlActualizados;

        // Crear course.json
        const courseJson = generarCourseJson(curso, datosCurso, facCodigo);
        fs.writeFileSync(
          path.join(destinoBase, "course.json"),
          JSON.stringify(courseJson, null, 2),
          "utf8"
        );

        totalCursosMigrados++;
        totalCursos++;
      } catch (e) {
        errores.push(`Error migrando ${curso.id}: ${e.message}`);
      }
    }
  }

  console.log(`\n=== RESUMEN ===\n`);
  console.log(`Cursos migrados: ${totalCursosMigrados}`);
  console.log(`HTML actualizados: ${totalHtmlActualizados}`);
  console.log(`Errores: ${errores.length}`);

  if (errores.length > 0) {
    console.log("\nErrores:");
    for (const e of errores) {
      console.log(`  ❌ ${e}`);
    }
  }

  // Guardar reporte
  const reporte = {
    fecha: new Date().toISOString(),
    totalCursosMigrados,
    totalHtmlActualizados,
    errores,
  };
  fs.writeFileSync("./reporte-migracion.json", JSON.stringify(reporte, null, 2), "utf8");
  console.log("\nReporte guardado en reporte-migracion.json");
}

migrar();
