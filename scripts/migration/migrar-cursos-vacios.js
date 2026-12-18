const fs = require("fs");
const path = require("path");

// Mapeo: id del curso → facultad (nombre de directorio en content/facultades/)
const cursosAMigrar = [
  { id: "csc-dat-001", cursoId: "CSC-DAT-001", facultad: "ciencias-de-la-computacion" },
  { id: "csc-alg-001", cursoId: "CSC-ALG-001", facultad: "ciencias-de-la-computacion" },
  { id: "iai-nlp-003", cursoId: "IAI-NLP-003", facultad: "inteligencia-artificial" },
  { id: "dat-ml-001", cursoId: "DAT-ML-001", facultad: "ciencia-e-ingenieria-de-datos" },
  { id: "swe-arc-001", cursoId: "SWE-ARC-001", facultad: "ingenieria-de-software" },
  { id: "swe-pat-001", cursoId: "SWE-PAT-001", facultad: "ingenieria-de-software" },
  { id: "lng-red-001", cursoId: "LNG-RED-001", facultad: "idiomas-y-comunicacion" },
  { id: "lng-ora-001", cursoId: "LNG-ORA-001", facultad: "idiomas-y-comunicacion" },
  { id: "lrn-pro-001", cursoId: "LRN-PRO-001", facultad: "aprendizaje-y-desarrollo-profesional" },
];

let copiados = 0;
let errores = 0;

for (const c of cursosAMigrar) {
  const origen = path.join(__dirname, "..", "..", "scripts", "generation", "cursos-l1-l4", c.id);
  const destino = path.join(__dirname, "..", "..", "content", "facultades", c.facultad, "cursos", c.cursoId);

  if (!fs.existsSync(origen)) {
    console.error("ORIGEN NO EXISTE: " + origen);
    errores++;
    continue;
  }

  // Crear directorio destino
  if (!fs.existsSync(destino)) {
    fs.mkdirSync(destino, { recursive: true });
  }

  // Copiar todo el contenido del origen al destino
  function copiarRecursivo(src, dst) {
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const dstPath = path.join(dst, entry.name);
      if (entry.isDirectory()) {
        if (!fs.existsSync(dstPath)) fs.mkdirSync(dstPath, { recursive: true });
        copiarRecursivo(srcPath, dstPath);
      } else {
        fs.copyFileSync(srcPath, dstPath);
      }
    }
  }

  copiarRecursivo(origen, destino);
  console.log("Copiado: " + c.id + " → " + destino);
  copiados++;
}

console.log("\nTotal copiados: " + copiados + ", errores: " + errores);
