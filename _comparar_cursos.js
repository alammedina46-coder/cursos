const fs = require('fs');
const path = require('path');

// 1. Obtener todos los cursoId de docs/ COURSE_*.md
const docsDir = path.join(__dirname, 'docs');
const docFiles = fs.readdirSync(docsDir).filter(f => f.startsWith('COURSE_') && f.endsWith('.md') && f !== 'COURSE_STANDARD.md');

const docsCursos = docFiles.map(f => {
  const content = fs.readFileSync(path.join(docsDir, f), 'utf-8');
  const match = content.match(/\b([A-Z]{2,5}-[A-Z]{2,6}-\d{3})\b/);
  return { file: f, cursoId: match ? match[1] : 'NO_ENCONTRADO' };
});

console.log('=== CURSOS EN DOCS/ (' + docsCursos.length + ') ===');
docsCursos.forEach(c => console.log(c.cursoId.padEnd(15) + ' <- ' + c.file));

// 2. Obtener todos los cursoId de los archivos JS del portal
const jsFiles = ['courses.js', 'cursos-l0.js', 'cursos-l1-l4.js'];
const portalCursos = [];

jsFiles.forEach(jsFile => {
  const content = fs.readFileSync(jsFile, 'utf-8');
  const regex = /"cursoId"\s*:\s*"([A-Z]{2,5}-[A-Z]{2,6}-\d{3})"/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    portalCursos.push({ archivo: jsFile, cursoId: m[1] });
  }
});

console.log('\n=== CURSOS EN PORTAL (JS) (' + portalCursos.length + ') ===');
portalCursos.forEach(c => console.log(c.cursoId.padEnd(15) + ' <- ' + c.archivo));

// 3. Comparar
const docsIds = new Set(docsCursos.map(c => c.cursoId));
const portalIds = new Set(portalCursos.map(c => c.cursoId));

console.log('\n=== EN DOCS PERO NO EN PORTAL ===');
let faltanEnPortal = 0;
docsCursos.forEach(c => {
  if (!portalIds.has(c.cursoId)) {
    console.log(c.cursoId.padEnd(15) + ' <- ' + c.file);
    faltanEnPortal++;
  }
});
if (faltanEnPortal === 0) console.log('Ninguno. Todos los cursos de docs/ están en el portal.');

console.log('\n=== EN PORTAL PERO NO EN DOCS ===');
let faltanEnDocs = 0;
portalCursos.forEach(c => {
  if (!docsIds.has(c.cursoId)) {
    console.log(c.cursoId.padEnd(15) + ' <- ' + c.archivo);
    faltanEnDocs++;
  }
});
if (faltanEnDocs === 0) console.log('Ninguno. Todos los cursos del portal tienen ficha en docs/.');

console.log('\n=== RESUMEN ===');
console.log('Docs/: ' + docsCursos.length + ' cursos');
console.log('Portal JS: ' + portalCursos.length + ' cursos');
console.log('Faltan en portal: ' + faltanEnPortal);
console.log('Faltan en docs/: ' + faltanEnDocs);
