const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

// Arreglar cursos-l0.js: está codificado en UTF-16LE, convertir a UTF-8 y arreglar backslashes
const file = path.join(ROOT, "data/catalog/cursos-l0.js");
const buf = fs.readFileSync(file);

// Detectar UTF-16LE (BOM: FF FE)
if (buf[0] === 0xFF && buf[1] === 0xFE) {
  // UTF-16LE con BOM
  const utf16str = buf.slice(2).toString("utf16le");
  const fixed = utf16str.replace(
    /"fichaAcademica":\s*"([^"]*)"/g,
    (match, ruta) => `"fichaAcademica": "${ruta.replace(/\\/g, "/")}"`
  );
  fs.writeFileSync(file, fixed, "utf8");
  console.log("✅ cursos-l0.js: convertido de UTF-16LE a UTF-8, backslashes arreglados");
} else {
  // Ya es UTF-8, solo arreglar backslashes
  const content = buf.toString("utf8");
  const fixed = content.replace(
    /"fichaAcademica":\s*"([^"]*)"/g,
    (match, ruta) => `"fichaAcademica": "${ruta.replace(/\\/g, "/")}"`
  );
  fs.writeFileSync(file, fixed, "utf8");
  console.log("✅ cursos-l0.js: backslashes arreglados");
}

// Verificar
const { execSync } = require("child_process");
for (const f of ["cursos-l0.js", "courses.js", "cursos-l1-l4.js"]) {
  const fp = path.join(ROOT, "data/catalog", f);
  try {
    execSync(`node --check "${fp}"`, { stdio: "pipe" });
    console.log(`✅ ${f}: node --check OK`);
  } catch (e) {
    console.log(`❌ ${f}: node --check ERROR`);
  }
}