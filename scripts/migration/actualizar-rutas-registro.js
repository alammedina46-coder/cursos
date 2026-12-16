const fs = require("fs");
const path = require("path");

// Script corregido para actualizar rutas en archivos de registro
// Solo reemplaza el valor de rutaConfig, sin tocar otros campos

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

function leerArrayJS(nombreArchivo, variableGlobal) {
  const contenido = fs.readFileSync(nombreArchivo, "utf8");
  const match = contenido.match(new RegExp(`${variableGlobal}\\s*=\\s*\\[([\\s\\S]*?)\\];?\\s*$`));
  if (!match) throw new Error(`No se encontró ${variableGlobal} en ${nombreArchivo}`);
  const arrayStr = "[" + match[1] + "]";
  const fn = new Function("return " + arrayStr + ";");
  return fn();
}

function construirNuevaRuta(curso) {
  const facCodigo = curso.facultad;
  const facCarpeta = FACULTAD_NOMBRE_CARPETA[facCodigo];
  if (!facCarpeta) return null;
  return `content/facultades/${facCarpeta}/cursos/${curso.cursoId}/config.js`;
}

function actualizarArchivo(nombreArchivo, variableGlobal) {
  console.log(`\nActualizando ${nombreArchivo}...`);
  
  let contenido = fs.readFileSync(nombreArchivo, "utf8");
  const cursos = leerArrayJS(nombreArchivo, variableGlobal);
  
  let cambios = 0;
  let sinMapeo = 0;
  
  for (const curso of cursos) {
    const nuevaRuta = construirNuevaRuta(curso);
    if (!nuevaRuta) {
      sinMapeo++;
      continue;
    }
    
    const rutaVieja = curso.rutaConfig;
    if (rutaVieja === nuevaRuta) continue;
    
    // Solo reemplazar el valor de rutaConfig: "rutaConfig": "VIEJO" → "rutaConfig": "NUEVO"
    const rutaViejaEscapada = rutaVieja.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`("rutaConfig":\\s*)"${rutaViejaEscapada}"`, 'g');
    
    contenido = contenido.replace(regex, '$1"' + nuevaRuta + '"');
    cambios++;
  }
  
  fs.writeFileSync(nombreArchivo, contenido, "utf8");
  console.log(`  Cambios: ${cambios}, Sin mapeo: ${sinMapeo}`);
  return { cambios, sinMapeo };
}

function main() {
  const r1 = actualizarArchivo("./cursos-l0.js", "window.CURSOS_L0");
  const r2 = actualizarArchivo("./cursos-l1-l4.js", "window.CURSOS_L1_L4");
  const r3 = actualizarArchivo("./courses.js", "window.CURSOS");
  
  console.log(`\n=== TOTAL ===\n`);
  console.log(`cursos-l0.js: ${r1.cambios} cambios, ${r1.sinMapeo} sin mapeo`);
  console.log(`cursos-l1-l4.js: ${r2.cambios} cambios, ${r2.sinMapeo} sin mapeo`);
  console.log(`courses.js: ${r3.cambios} cambios, ${r3.sinMapeo} sin mapeo`);
}

main();
