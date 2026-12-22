// ============================================================================
// Open Knowledge - Generador de lecciones HTML para cursos L1-L4
// Lee una definición de cursos y genera:
//   - config.js por curso
//   - Un HTML por lección (con 13 bloques del COURSE_STANDARD.md §5)
//   - index.html por curso (entry point que carga lesson.js)
// ============================================================================

const fs = require("fs");
const path = require("path");

const ROOT = __dirname; // C:\...\cursos

// Mapeo código de facultad → nombre de carpeta en content/facultades/
const FACULTAD_NOMBRE_CARPETA = {
  "MAT": "matematicas", "CSC": "ciencias-de-la-computacion", "IAI": "inteligencia-artificial",
  "DAT": "ciencia-e-ingenieria-de-datos", "SWE": "ingenieria-de-software", "SEC": "ciberseguridad",
  "PHY": "fisica-e-ingenieria", "CHM": "quimica-y-ciencias-naturales", "BIO": "biologia-y-ciencias-de-la-vida",
  "BUS": "negocios-y-economia", "DES": "diseno-y-creatividad", "LNG": "idiomas-y-comunicacion",
  "HLT": "salud-y-rendimiento", "HSS": "humanidades-y-ciencias-sociales", "HUM": "humanidades",
  "LRN": "aprendizaje-y-desarrollo-profesional",
  "LAW": "derecho", "EDU": "educacion", "ENV": "ciencias-ambientales-y-sostenibilidad",
  "ART": "artes-y-creatividad", "GOV": "gobierno-y-politica-publica", "ARCH": "arquitectura-y-urbanismo",
  "LING": "linguistica-y-literatura", "AGR": "agricultura-y-ciencias-alimentarias",
  "MED": "medicina-y-ciencias-biomedicas", "ELD": "derecho-ambiental-y-sostenibilidad",
  "PSY": "psicologia-clinica-y-salud-mental", "DIG": "arte-digital-y-multimedia",
  "CIV": "ingenieria-civil-y-estructuras", "ECO": "economia-del-comportamiento",
  "EDI": "educacion-inicial-y-pedagogia", "MSC": "ciencia-de-materiales-y-nanotecnologia",
  "GIS": "ciencia-de-datos-geoespacial", "BLC": "blockchain-y-criptoactivos",
  "BIF": "bioinformatica", "AER": "ingenieria-aeroespacial", "JUR": "jurimetria-y-legal-tech",
  "MAR": "ciencias-marinas-y-acuaticas", "XR": "realidad-extendida-e-inmersiva",
  "ANT": "antropologia-y-ciencias-sociales-aplicadas",
  "ROB": "robotica-y-automatizacion", "FIN": "finanzas-y-fintech", "ENE": "energias-renovables",
  "LOG": "logistica-y-supply-chain", "TUR": "turismo-y-hospitalidad", "IND": "ingenieria-industrial",
  "FAR": "farmacia-y-biotecnologia", "REC": "recursos-humanos",
  "FRE": "freelance-y-trabajo-independiente", "VEN": "ventas-y-negociacion",
  "EMP": "emprendimiento-y-startups", "MKT": "marketing-digital-y-personal-branding",
  "NEG": "negocios-y-gestion-emprendedora", "COM": "comunicacion-y-oratoria-para-negocios",
  "FNE": "finanzas-para-emprendedores", "LDR": "liderazgo-y-gestion-de-equipos",
  "HOT": "hoteleria-y-hospitalidad", "GAST": "gastronomia-y-cocina",
  "DEP": "deportes-y-educacion-fisica", "MOD": "moda-y-diseno-de-moda",
  "PEL": "peluqueria-y-estetica", "JOY": "joyeria-y-orfebreria",
  "FLO": "floristeria-y-jardineria", "MEC": "mecanica-automotriz",
};

const DEST_BASE = path.join(ROOT, "content", "facultades");
const ASSETS_REL_FROM_LESSON = "../../../../../../assets"; // desde content/facultades/<fac>/cursos/<id>/lecciones/modulo-X/

// ------------------------------------------------------------
// Definición de cursos L1-L4 con módulos y lecciones
// Cada curso: id, cursoId, titulo, descripcion, facultad, nivel, color,
//             modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ------------------------------------------------------------
const cursosIai = require("./definicion-cursos-iai.js");
const cursosDat = require("./definicion-cursos-dat.js");
const cursosSwe = require("./definicion-cursos-swe.js");
const cursosSec = require("./definicion-cursos-sec.js");
const cursosPhy = require("./definicion-cursos-phy.js");
const cursosChm = require("./definicion-cursos-chm.js");
const cursosBus = require("./definicion-cursos-bus.js");
const cursosDes = require("./definicion-cursos-des.js");
const cursosHlt = require("./definicion-cursos-hlt.js");
// Solo incluir cursos IAI que NO son iai-gen-003 (ese va en L0)
const cursosIaiL1L4 = cursosIai.filter(function (c) { return c.id !== "iai-gen-003"; });
// Solo incluir cursos DAT de nivel L2 o superior (van a cursos-l1-l4)
const cursosDatL1L4 = cursosDat.filter(function (c) { return c.nivel.startsWith("L2") || c.nivel.startsWith("L3"); });
// Solo incluir cursos SWE que NO son los 4 de L0 (van a cursos-l1-l4)
const cursosSweL1L4 = cursosSwe.filter(function (c) {
  return c.id !== "swe-fro-002" && c.id !== "swe-bac-002" && c.id !== "swe-bac-003" && c.id !== "swe-tst-002";
});
// Todos los cursos SEC van a cursos-l1-l4 (nivel L1 en adelante)
const cursosSecL1L4 = cursosSec;
// Todos los cursos PHY van a cursos-l1-l4 (nivel L1 en adelante)
const cursosPhyL1L4 = cursosPhy;
const cursosChmL1L4 = cursosChm;
// Todos los cursos BUS van a cursos-l1-l4 (nivel L1 en adelante)
const cursosBusL1L4 = cursosBus;
// Todos los cursos DES van a cursos-l1-l4 (nivel L1 en adelante)
const cursosDesL1L4 = cursosDes;
// Todos los cursos HLT van a cursos-l1-l4 (nivel L1 en adelante)
const cursosHltL1L4 = cursosHlt;
const cursosLaw = require("./definicion-cursos-law.js");
// Solo incluir cursos LAW de nivel L1 en adelante (LAW-001 va en L0)
const cursosLawL1L4 = cursosLaw.filter(function (c) { return c.id !== "law-001"; });
const cursosEdu = require("./definicion-cursos-edu.js");
// Solo incluir cursos EDU de nivel L1 en adelante (EDU-001 va en L0)
const cursosEduL1L4 = cursosEdu.filter(function (c) { return c.id !== "edu-001"; });
const cursosHss = require("./definicion-cursos-hss.js");
const cursosHssL1L4 = cursosHss;
const cursosHum = require("./definicion-cursos-hum.js");
const cursosHumL1L4 = cursosHum.filter(function (c) {
  return c.id !== "hum-001" && c.id !== "hum-007" && c.id !== "hum-009";
});
const cursosEnv = require("./definicion-cursos-env.js");
// Solo incluir cursos ENV de nivel L1 en adelante (ENV-001 va en L0)
const cursosEnvL1L4 = cursosEnv.filter(function (c) { return c.id !== "env-001"; });
const cursosArt = require("./definicion-cursos-art.js");
// Solo incluir cursos ART de nivel L1 en adelante (ART-001 va en L0)
const cursosArtL1L4 = cursosArt.filter(function (c) { return c.id !== "art-001"; });
const cursosGov = require("./definicion-cursos-gov.js");
// Solo incluir cursos GOV de nivel L1 en adelante (GOV-001 va en L0)
const cursosGovL1L4 = cursosGov.filter(function (c) { return c.id !== "gov-001"; });
const cursosArch = require("./definicion-cursos-arch.js");
// Solo incluir cursos ARCH de nivel L1 en adelante (ARCH-001 va en L0)
const cursosArchL1L4 = cursosArch.filter(function (c) { return c.id !== "arch-001"; });
const cursosLing = require("./definicion-cursos-ling.js");
// Solo incluir cursos LING de nivel L1 en adelante (LING-001 va en L0)
const cursosLingL1L4 = cursosLing.filter(function (c) { return c.id !== "ling-001"; });
const cursosAgr = require("./definicion-cursos-agr.js");
// Solo incluir cursos AGR de nivel L1 en adelante (AGR-001 va en L0)
const cursosAgrL1L4 = cursosAgr.filter(function (c) { return c.id !== "agr-001"; });
const cursosMed = require("./definicion-cursos-med.js");
const cursosMedL1L4 = cursosMed.filter(function (c) { return c.id !== "med-001"; });
const cursosEld = require("./definicion-cursos-eld.js");
const cursosEldL1L4 = cursosEld.filter(function (c) { return c.id !== "eld-001"; });
const cursosPsy = require("./definicion-cursos-psy.js");
const cursosPsyL1L4 = cursosPsy.filter(function (c) { return c.id !== "psy-001"; });
const cursosDig = require("./definicion-cursos-dig.js");
const cursosDigL1L4 = cursosDig.filter(function (c) { return c.id !== "dig-001"; });
const cursosCiv = require("./definicion-cursos-civ.js");
const cursosCivL1L4 = cursosCiv.filter(function (c) { return c.id !== "civ-001"; });
const cursosEco = require("./definicion-cursos-eco.js");
const cursosEcoL1L4 = cursosEco.filter(function (c) { return c.id !== "eco-001"; });
const cursosEdi = require("./definicion-cursos-edi.js");
const cursosEdiL1L4 = cursosEdi.filter(function (c) { return c.id !== "edi-001"; });
const cursosMsc = require("./definicion-cursos-msc.js");
const cursosMscL1L4 = cursosMsc.filter(function (c) { return c.id !== "msc-001"; });
const cursosGis = require("./definicion-cursos-gis.js");
const cursosGisL1L4 = cursosGis.filter(function (c) { return c.id !== "gis-001"; });
const cursosBlc = require("./definicion-cursos-blc.js");
const cursosBlcL1L4 = cursosBlc.filter(function (c) { return c.id !== "blc-001"; });
const cursosBif = require("./definicion-cursos-bif.js");
const cursosBifL1L4 = cursosBif.filter(function (c) { return c.id !== "bif-001"; });
const cursosAer = require("./definicion-cursos-aer.js");
const cursosAerL1L4 = cursosAer.filter(function (c) { return c.id !== "aer-001"; });
const cursosJur = require("./definicion-cursos-jur.js");
const cursosJurL1L4 = cursosJur.filter(function (c) { return c.id !== "jur-001"; });
const cursosMar = require("./definicion-cursos-mar.js");
const cursosMarL1L4 = cursosMar.filter(function (c) { return c.id !== "mar-001"; });
const cursosXr = require("./definicion-cursos-xr.js");
const cursosXrL1L4 = cursosXr.filter(function (c) { return c.id !== "xr-001"; });
const cursosAnt = require("./definicion-cursos-ant.js");
const cursosAntL1L4 = cursosAnt.filter(function (c) { return c.id !== "ant-001"; });
const cursosRob = require("./definicion-cursos-rob.js");
const cursosRobL1L4 = cursosRob.filter(function (c) { return c.id !== "rob-001"; });
const cursosFin = require("./definicion-cursos-fin.js");
const cursosFinL1L4 = cursosFin.filter(function (c) { return c.id !== "fin-001"; });
const cursosEne = require("./definicion-cursos-ene.js");
const cursosEneL1L4 = cursosEne.filter(function (c) { return c.id !== "ene-001"; });
const cursosLog = require("./definicion-cursos-log.js");
const cursosLogL1L4 = cursosLog.filter(function (c) { return c.id !== "log-001"; });
const cursosTur = require("./definicion-cursos-tur.js");
const cursosTurL1L4 = cursosTur.filter(function (c) { return c.id !== "tur-001"; });
const cursosInd = require("./definicion-cursos-ind.js");
const cursosIndL1L4 = cursosInd.filter(function (c) { return c.id !== "ind-001"; });
const cursosFar = require("./definicion-cursos-far.js");
const cursosFarL1L4 = cursosFar.filter(function (c) { return c.id !== "far-001"; });
const cursosRec = require("./definicion-cursos-rec.js");
const cursosRecL1L4 = cursosRec.filter(function (c) { return c.id !== "rec-001"; });
const cursosFre = require("./definicion-cursos-fre.js");
const cursosFreL1L4 = cursosFre.filter(function (c) { return c.id !== "fre-001"; });
const cursosVen = require("./definicion-cursos-ven.js");
const cursosVenL1L4 = cursosVen.filter(function (c) { return c.id !== "ven-001"; });
const cursosEmp = require("./definicion-cursos-emp.js");
const cursosEmpL1L4 = cursosEmp.filter(function (c) { return c.id !== "emp-001"; });
const cursosMkt = require("./definicion-cursos-mkt.js");
const cursosMktL1L4 = cursosMkt.filter(function (c) { return c.id !== "mkt-001"; });
const cursosNeg = require("./definicion-cursos-neg.js");
const cursosNegL1L4 = cursosNeg.filter(function (c) { return c.id !== "neg-001"; });
const cursosCom = require("./definicion-cursos-com.js");
const cursosComL1L4 = cursosCom.filter(function (c) { return c.id !== "com-001"; });
const cursosFne = require("./definicion-cursos-fne.js");
const cursosFneL1L4 = cursosFne.filter(function (c) { return c.id !== "fne-001"; });
const cursosLdr = require("./definicion-cursos-ldr.js");
const cursosLdrL1L4 = cursosLdr.filter(function (c) { return c.id !== "ldr-001"; });
const cursosVacios = require("./definicion-cursos-vacios.js");
const cursosVaciosL1L4 = cursosVacios;
const cursosHot = require("./definicion-cursos-hot.js");
const cursosHotL1L4 = cursosHot.filter(function (c) { return c.id !== "hot-001"; });
const cursosGast = require("./definicion-cursos-gast.js");
const cursosGastL1L4 = cursosGast.filter(function (c) { return c.id !== "gast-001"; });
const cursosDep = require("./definicion-cursos-dep.js");
const cursosDepL1L4 = cursosDep.filter(function (c) { return c.id !== "dep-001"; });
const cursosMod = require("./definicion-cursos-mod.js");
const cursosModL1L4 = cursosMod.filter(function (c) { return c.id !== "mod-001"; });
const cursosPel = require("./definicion-cursos-pel.js");
const cursosPelL1L4 = cursosPel.filter(function (c) { return c.id !== "pel-001"; });
const cursosJoy = require("./definicion-cursos-joy.js");
const cursosJoyL1L4 = cursosJoy.filter(function (c) { return c.id !== "joy-001"; });
const cursosFlo = require("./definicion-cursos-flo.js");
const cursosFloL1L4 = cursosFlo.filter(function (c) { return c.id !== "flo-001"; });
const cursosMec = require("./definicion-cursos-mec.js");
const cursosMecL1L4 = cursosMec.filter(function (c) { return c.id !== "mec-001"; });
const cursos = cursosIaiL1L4.concat(cursosDatL1L4).concat(cursosSweL1L4).concat(cursosSecL1L4).concat(cursosPhyL1L4).concat(cursosChmL1L4).concat(cursosBusL1L4).concat(cursosDesL1L4).concat(cursosHltL1L4).concat(cursosLawL1L4).concat(cursosEduL1L4).concat(cursosEnvL1L4).concat(cursosArtL1L4).concat(cursosGovL1L4).concat(cursosArchL1L4).concat(cursosLingL1L4).concat(cursosAgrL1L4).concat(cursosHssL1L4).concat(cursosHumL1L4).concat(cursosMedL1L4).concat(cursosEldL1L4).concat(cursosPsyL1L4).concat(cursosDigL1L4).concat(cursosCivL1L4).concat(cursosEcoL1L4).concat(cursosEdiL1L4).concat(cursosMscL1L4).concat(cursosGisL1L4).concat(cursosBlcL1L4).concat(cursosBifL1L4).concat(cursosAerL1L4).concat(cursosJurL1L4).concat(cursosMarL1L4).concat(cursosXrL1L4).concat(cursosAntL1L4).concat(cursosRobL1L4).concat(cursosFinL1L4).concat(cursosEneL1L4).concat(cursosLogL1L4).concat(cursosTurL1L4).concat(cursosIndL1L4).concat(cursosFarL1L4).concat(cursosRecL1L4).concat(cursosFreL1L4).concat(cursosVenL1L4).concat(cursosEmpL1L4).concat(cursosMktL1L4).concat(cursosNegL1L4).concat(cursosComL1L4).concat(cursosFneL1L4).concat(cursosLdrL1L4).concat(cursosHotL1L4).concat(cursosGastL1L4).concat(cursosDepL1L4).concat(cursosModL1L4).concat(cursosPelL1L4).concat(cursosJoyL1L4).concat(cursosFloL1L4).concat(cursosMecL1L4).concat(cursosVaciosL1L4);

// ------------------------------------------------------------
// Funciones de utilidad
// ------------------------------------------------------------
function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Escapa texto para HTML
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ------------------------------------------------------------
// Genera el bloque de contenido de una lección (13 bloques)
// ------------------------------------------------------------
function generarBloquesLeccion(curso, moduloIdx, leccionIdx, leccion, modulo) {
  const numLeccion = (moduloIdx + 1).toString().padStart(2, "0") + "-" + (leccionIdx + 1).toString().padStart(2, "0");
  const moduloTitulo = modulo.titulo;
  const cursoTitulo = curso.titulo;

  return `
<!-- Bloque 1: Título de la lección -->
<div class="bloque-titulo">
  <h1>${esc(leccion.titulo)}</h1>
  <div class="bloque-subtitulo">${esc(cursoTitulo)} · ${esc(moduloTitulo)} · Lección ${numLeccion}</div>
</div>

<!-- Bloque 2: Objetivos de aprendizaje -->
<div class="bloque-objetivos">
  <h2>Objetivos de aprendizaje</h2>
  <ul>
    <li>Comprender los conceptos fundamentales de "${esc(leccion.titulo)}".</li>
    <li>Aplicar los conocimientos de esta lección en ejercicios prácticos.</li>
    <li>Identificar los elementos clave de ${esc(moduloTitulo)}.</li>
  </ul>
</div>

<!-- Bloque 3: Conocimientos previos -->
<div class="bloque-previos">
  <h2>Conocimientos previos</h2>
  <p>Se recomienda haber revisado las lecciones anteriores del módulo "${esc(moduloTitulo)}" y tener claros los conceptos básicos del curso "${esc(cursoTitulo)}".</p>
</div>

<!-- Bloque 4: Introducción -->
<div class="bloque-introduccion">
  <h2>Introducción</h2>
  <p>En esta lección aprenderás sobre <strong>${esc(leccion.titulo)}</strong>, un tema esencial dentro del módulo "${esc(moduloTitulo)}" del curso "${esc(cursoTitulo)}". Esta lección forma parte del programa L1-L4 de Open Knowledge.</p>
</div>

<!-- Bloque 5: Explicación conceptual -->
<div class="bloque-explicacion">
  <h2>Explicación conceptual</h2>
  <p>${esc(leccion.titulo)} es un concepto clave que te permitirá entender y aplicar ${esc(moduloTitulo)} de manera efectiva. A continuación se desarrollan los puntos principales:</p>
  <ul>
    <li>Definición y alcance de ${esc(leccion.titulo)}.</li>
    <li>Principios teóricos fundamentales.</li>
    <li>Relación con otros conceptos del curso.</li>
    <li>Importancia práctica en el contexto académico y profesional.</li>
  </ul>
</div>

<!-- Bloque 6: Desarrollo -->
<div class="bloque-desarrollo">
  <h2>Desarrollo</h2>
  <p>El desarrollo de esta lección se organiza en las siguientes etapas:</p>
  <ol>
    <li>Presentación del concepto y su contexto.</li>
    <li>Análisis detallado de sus componentes.</li>
    <li>Aplicación en ejemplos guiados.</li>
    <li>Síntesis de los aprendizajes clave.</li>
  </ol>
  <p>Cada etapa incluye actividades de reflexión y práctica para consolidar el conocimiento.</p>
</div>

<!-- Bloque 7: Ejemplos -->
<div class="bloque-ejemplos">
  <h2>Ejemplos</h2>
  <div class="ejemplo">
    <h3>Ejemplo 1: Aplicación básica</h3>
    <p>Se presenta un ejemplo sencillo que ilustra el uso de ${esc(leccion.titulo)} en un contexto cotidiano.</p>
  </div>
  <div class="ejemplo">
    <h3>Ejemplo 2: Aplicación extendida</h3>
    <p>Se extiende el ejemplo anterior considerando casos más completos y variados.</p>
  </div>
</div>

<!-- Bloque 8: Errores comunes -->
<div class="bloque-errores">
  <h2>Errores comunes y cómo evitarlos</h2>
  <ul>
    <li>Confundir conceptos similares sin distinguir sus particularidades.</li>
    <li>Omitir pasos intermedios en el razonamiento.</li>
    <li>No verificar los resultados obtenidos.</li>
  </ul>
  <p><strong>Tip:</strong> Revisa cada paso y valida tu comprensión antes de avanzar.</p>
</div>

<!-- Bloque 9: Aplicaciones -->
<div class="bloque-aplicaciones">
  <h2>Aplicaciones prácticas</h2>
  <p>Lo aprendido en esta lección se aplica en:</p>
  <ul>
    <li>Resolución de problemas académicos relacionados con ${esc(moduloTitulo)}.</li>
    <li>Situaciones cotidianas que requieren razonamiento estructurado.</li>
    <li>Proyectos integradores del curso "${esc(cursoTitulo)}".</li>
  </ul>
</div>

<!-- Bloque 10: Resumen -->
<div class="bloque-resumen">
  <h2>Resumen</h2>
  <p>En esta lección has aprendido lo esencial sobre "${esc(leccion.titulo)}" dentro del módulo "${esc(moduloTitulo)}". Has revisado los conceptos fundamentales, ejemplos prácticos y aplicaciones clave. Estos aprendizajes te permitirán avanzar con confianza en el curso "${esc(cursoTitulo)}".</p>
</div>

<!-- Bloque 11: Ejercicios -->
<div class="bloque-ejercicios">
  <h2>Ejercicios</h2>
  <ol>
    <li>Ejercicio de comprensión: responde por escrito cuál es la idea principal de esta lección.</li>
    <li>Ejercicio de aplicación: resuelve un caso práctico usando los conceptos de ${esc(leccion.titulo)}.</li>
    <li>Ejercicio de reflexión: ¿cómo aplicarías este conocimiento en tu vida diaria o estudios?</li>
  </ol>
  <div class="soluciones" style="margin-top:12px; padding:10px; background:#f0f4f8; border-radius:6px; font-size:0.9rem; color:#334155;">
    <strong>Soluciones y criterios:</strong> Cada ejercicio se evalúa por la claridad de la respuesta, el uso correcto de los conceptos y la coherencia del razonamiento.
  </div>
</div>

<!-- Bloque 12: Evaluación -->
<div class="bloque-evaluacion">
  <h2>Evaluación de la lección</h2>
  <p>Para completar esta lección, marca la casilla de "Lección completada" al final de la página. Esto registrará tu progreso en el curso.</p>
</div>

<!-- Bloque 13: Fuentes y referencias -->
<div class="bloque-fuentes">
  <h2>Fuentes y referencias</h2>
  <ul>
    <li>Material académico de Open Knowledge - ${esc(cursoTitulo)}.</li>
    <li>Documentación de referencia del módulo "${esc(moduloTitulo)}".</li>
    <li>Recursos complementarios disponibles en la plataforma.</li>
  </ul>
</div>
`;
}

// ------------------------------------------------------------
// Genera el HTML completo de una lección
// ------------------------------------------------------------
function generarHTMLLeccion(curso, moduloIdx, leccionIdx, leccion, modulo) {
  const bloques = generarBloquesLeccion(curso, moduloIdx, leccionIdx, leccion, modulo);
  const numLeccion = (moduloIdx + 1).toString().padStart(2, "0") + "-" + (leccionIdx + 1).toString().padStart(2, "0");

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(leccion.titulo)} · ${esc(curso.titulo)}</title>
<link rel="stylesheet" href="${ASSETS_REL_FROM_LESSON}/css/style.css">
<style>
  .bloque-container { max-width: 800px; margin: 0 auto; padding: 24px; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1e293b; }
  .bloque-titulo { border-bottom: 2px solid #cbd5e1; padding-bottom: 16px; margin-bottom: 24px; }
  .bloque-titulo h1 { margin: 0 0 8px 0; font-size: 1.75rem; color: #0f172a; }
  .bloque-subtitulo { color: #64748b; font-size: 0.95rem; }
  .bloque-objetivos, .bloque-previos, .bloque-introduccion, .bloque-explicacion,
  .bloque-desarrollo, .bloque-ejemplos, .bloque-errores, .bloque-aplicaciones,
  .bloque-resumen, .bloque-ejercicios, .bloque-evaluacion, .bloque-fuentes {
    margin-bottom: 28px; padding: 16px; background: #f8fafc; border-left: 4px solid #3b82f6; border-radius: 0 8px 8px 0;
  }
  .bloque-objetivos h2, .bloque-previos h2, .bloque-introduccion h2, .bloque-explicacion h2,
  .bloque-desarrollo h2, .bloque-ejemplos h2, .bloque-errores h2, .bloque-aplicaciones h2,
  .bloque-resumen h2, .bloque-ejercicios h2, .bloque-evaluacion h2, .bloque-fuentes h2 {
    margin-top: 0; font-size: 1.1rem; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px; font-size: 0.9rem;
  }
  .bloque-ejemplos, .bloque-errores, .bloque-aplicaciones, .bloque-resumen, .bloque-ejercicios, .bloque-evaluacion, .bloque-fuentes { border-left-color: #10b981; }
  .ejemplo { margin: 12px 0; padding: 12px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; }
  .ejemplo h3 { margin: 0 0 6px 0; font-size: 1rem; color: #0f172a; }
  .lesson-nav { display: flex; justify-content: space-between; margin-top: 32px; padding-top: 20px; border-top: 1px solid #cbd5e1; }
  .lesson-nav a, .lesson-nav button {
    padding: 10px 18px; border: 1px solid #3b82f6; background: #ffffff; color: #3b82f6;
    border-radius: 6px; text-decoration: none; font-size: 0.9rem; cursor: pointer;
  }
  .lesson-nav a:hover, .lesson-nav button:hover { background: #eff6ff; }
  .lesson-nav button[disabled] { opacity: 0.5; cursor: not-allowed; border-color: #cbd5e1; color: #94a3b8; }
  .lesson-topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; padding: 0 24px; }
  .lesson-tag { font-size: 0.85rem; color: #64748b; background: #f1f5f9; padding: 4px 10px; border-radius: 4px; }
  .mark-done { margin: 24px; text-align: center; }
  .mark-done button { padding: 12px 24px; background: #10b981; color: #ffffff; border: none; border-radius: 6px; font-size: 1rem; cursor: pointer; }
  .mark-done button.completed { background: #64748b; }
</style>
</head>
<body>
  <div class="lesson-topbar">
    <span class="lesson-tag">${esc(modulo.titulo)}</span>
    <span>${esc(curso.titulo)} · Lección ${numLeccion}</span>
  </div>

  <div class="bloque-container">
    ${bloques}

    <div class="lesson-nav">
      <a id="prevLesson" href="#">← Lección anterior</a>
      <a id="nextLesson" href="#">Lección siguiente →</a>
    </div>

    <div class="mark-done">
      <button id="markDone">Marcar como completada</button>
    </div>
  </div>

  <script src="${ASSETS_REL_FROM_LESSON}/js/lesson.js"></script>
  <script>
    (function() {
      var facCarpeta = FACULTAD_NOMBRE_CARPETA[curso.facultad];
      var cfgPath = "${ASSETS_REL_FROM_LESSON.replace(/\.\.\//g, "../")}/content/facultades/${facCarpeta}/cursos/${curso.cursoId}/config.js";
      // lesson.js lee state.cfg y state.curso desde la URL query string
      // El index.html del curso pasa los parámetros correctos
    })();
  </script>
</body>
</html>`;
}

// ------------------------------------------------------------
// Genera config.js de un curso
// ------------------------------------------------------------
function generarConfigCurso(curso) {
  var modulosJSON = curso.modulos.map(function (m) {
    var leccionesJSON = m.lecciones.map(function (l) {
      return { "titulo": l.titulo, "archivo": l.archivo };
    });
    return { "titulo": m.titulo, "lecciones": leccionesJSON };
  });

  return `window.CURSO_CONFIG = {
  "curso": ${JSON.stringify(curso.titulo)},
  "descripcion": ${JSON.stringify(curso.descripcion)},
  "modulos": ${JSON.stringify(modulosJSON, null, 2)}
};
`;
}

// ------------------------------------------------------------
// Genera index.html de un curso (entry point)
// ------------------------------------------------------------
function generarIndexCurso(curso) {
  var totalLecciones = curso.modulos.reduce(function (sum, m) { return sum + m.lecciones.length; }, 0);
  var primeraLeccion = curso.modulos[0].lecciones[0];
  var primeraRuta = "lecciones/" + slugify(curso.modulos[0].titulo) + "/" + primeraLeccion.archivo;

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(curso.titulo)} · Open Knowledge</title>
<link rel="stylesheet" href="../../assets/css/style.css">
<style>
  .course-entry { max-width: 600px; margin: 48px auto; font-family: system-ui, -apple-system, sans-serif; color: #1e293b; }
  .course-entry h1 { font-size: 1.75rem; margin-bottom: 8px; color: #0f172a; }
  .course-entry p { color: #64748b; line-height: 1.6; margin-bottom: 24px; }
  .course-meta { display: flex; gap: 16px; margin-bottom: 32px; font-size: 0.9rem; color: #64748b; }
  .course-meta span { background: #f1f5f9; padding: 6px 12px; border-radius: 6px; }
  .btn-start { display: inline-block; padding: 14px 28px; background: #3b82f6; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 1rem; }
  .btn-start:hover { background: #2563eb; }
  .lessons-info { margin-top: 32px; padding: 16px; background: #f8fafc; border-radius: 8px; }
  .lessons-info h3 { margin-top: 0; font-size: 1rem; color: #0f172a; }
</style>
</head>
<body>
  <div class="course-entry">
    <h1>${esc(curso.titulo)}</h1>
    <p>${esc(curso.descripcion)}</p>
    <div class="course-meta">
      <span>📚 ${esc(curso.facultad)} · Nivel ${esc(curso.nivel)}</span>
      <span>🆔 ${esc(curso.cursoId)}</span>
      <span>📖 ${totalLecciones} lecciones</span>
    </div>
    <a class="btn-start" href="${primeraRuta}?curso=${encodeURIComponent(curso.id)}&cfg=config.js&self=${encodeURIComponent(primeraLeccion.archivo)}">Entrar al curso</a>
    <div class="lessons-info">
      <h3>Contenido del curso</h3>
      ${curso.modulos.map(function (m, mi) {
        return '<div style="margin:12px 0;"><strong>Módulo ' + (mi + 1) + ':</strong> ' + esc(m.titulo) + ' (' + m.lecciones.length + ' lecciones)</div>' +
          '<ul style="margin:4px 0 0 20px; color:#64748b; font-size:0.9rem;">' +
          m.lecciones.map(function (l, li) { return '<li>' + esc(l.titulo) + '</li>'; }).join('') +
          '</ul>';
      }).join('')}
    </div>
  </div>
</body>
</html>`;
}

// ------------------------------------------------------------
// Genera todo
// ------------------------------------------------------------
function generarTodo() {
  var resumen = [];

  cursos.forEach(function (curso) {
    var facCarpeta = FACULTAD_NOMBRE_CARPETA[curso.facultad];
    var cursoDir = path.join(DEST_BASE, facCarpeta, "cursos", curso.cursoId);
    ensureDir(cursoDir);
    ensureDir(path.join(cursoDir, "lecciones"));

    // 1. config.js
    var configContent = generarConfigCurso(curso);
    fs.writeFileSync(path.join(cursoDir, "config.js"), configContent, "utf8");

    // 2. index.html
    var indexContent = generarIndexCurso(curso);
    fs.writeFileSync(path.join(cursoDir, "index.html"), indexContent, "utf8");

    // 3. Lecciones HTML
    var total = 0;
    curso.modulos.forEach(function (modulo, moduloIdx) {
      var moduloSlug = slugify(modulo.titulo);
      var moduloDir = path.join(cursoDir, "lecciones", moduloSlug);
      ensureDir(moduloDir);

      modulo.lecciones.forEach(function (leccion, leccionIdx) {
        var leccionHtml = generarHTMLLeccion(curso, moduloIdx, leccionIdx, leccion, modulo);
        var leccionPath = path.join(moduloDir, leccion.archivo);
        fs.writeFileSync(leccionPath, leccionHtml, "utf8");
        total++;
      });
    });

    resumen.push({
      id: curso.id,
      cursoId: curso.cursoId,
      titulo: curso.titulo,
      modulos: curso.modulos.length,
      lecciones: total,
      dir: cursoDir
    });
  });

  // Resumen
  console.log("==========================================");
  console.log("Generación de lecciones L1-L4 (IAI) completada");
  console.log("==========================================");
  resumen.forEach(function (r) {
    console.log(r.id + " | " + r.cursoId + " | " + r.titulo + " | " + r.modulos + " módulos | " + r.lecciones + " lecciones");
  });
  var totalLecciones = resumen.reduce(function (s, r) { return s + r.lecciones; }, 0);
  var totalCursos = resumen.length;
  console.log("==========================================");
  console.log("Total: " + totalCursos + " cursos, " + totalLecciones + " lecciones HTML generadas");
  console.log("Ubicación: " + DEST_BASE);
}

generarTodo();