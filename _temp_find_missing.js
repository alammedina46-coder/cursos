global.window = { CURSOS: [], CURSOS_L0: [], CURSOS_L1_L4: [] };
require('./data/catalog/cursos-l0.js');
require('./data/catalog/cursos-l1-l4.js');
require('./data/catalog/courses.js');

const fs = require('fs');
const path = require('path');

const all = [...window.CURSOS_L0, ...window.CURSOS_L1_L4, ...window.CURSOS];
const docsDir = path.join(process.cwd(), 'docs');

// Read all COURSE_*.md files
const fichasMD = fs.readdirSync(docsDir).filter(f => f.startsWith('COURSE_') && f.endsWith('.md') && f !== 'COURSE_STANDARD.md');

// Extract IDs from MD filenames (normalize underscores to dashes)
const idsMD = new Set();
fichasMD.forEach(f => {
  let id = f.replace('COURSE_', '').replace('.md', '').replace(/_/g, '-');
  idsMD.add(id);
});

console.log('Total cursos JS:', all.length);
console.log('Total fichas MD (excluyendo COURSE_STANDARD.md):', fichasMD.length);

// Find courses that match ONLY via prefix (department fiche) but NOT via direct ID match
const onlyDeptMatch = [];
const noMatch = [];

all.forEach(c => {
  const cursoId = c.cursoId || c.id;
  const slug = c.slug || c.id;
  const id = c.id;
  
  let directMatch = false;
  if (idsMD.has(cursoId)) directMatch = true;
  if (idsMD.has(id)) directMatch = true;
  if (idsMD.has(slug)) directMatch = true;
  const idUnderscore = id.replace(/-/g, '_');
  if (idsMD.has(idUnderscore)) directMatch = true;
  
  // Check prefix match (department fiche)
  let prefixMatch = false;
  const parts = cursoId.split('-');
  if (parts.length >= 2) {
    const prefix = parts[0] + '-' + parts[1];
    if (idsMD.has(prefix)) prefixMatch = true;
  }
  
  if (!directMatch && !prefixMatch) {
    noMatch.push({ cursoId: cursoId, id: id, facultad: c.facultad || '?', nivel: c.nivel || '?', estadoEditorial: c.estadoEditorial || c.status || '?' });
  } else if (!directMatch && prefixMatch) {
    onlyDeptMatch.push({ cursoId: cursoId, id: id, facultad: c.facultad || '?', depto: c.departamento || '?', nivel: c.nivel || '?', estadoEditorial: c.estadoEditorial || c.status || '?' });
  }
});

console.log('\n=== CURSOS SIN NINGUNA FICHA MD (ni curso, ni departamento) ===');
console.log('Cantidad:', noMatch.length);
noMatch.forEach(m => console.log('  ' + m.cursoId + ' | facultad:' + m.facultad + ' | nivel:' + m.nivel + ' | estado:' + m.estadoEditorial));

console.log('\n=== CURSOS CON SOLO FICHA DE DEPARTAMENTO (sin ficha de curso específica) ===');
console.log('Cantidad:', onlyDeptMatch.length);
onlyDeptMatch.forEach(m => console.log('  ' + m.cursoId + ' | facultad:' + m.facultad + ' | depto:' + m.depto + ' | nivel:' + m.nivel + ' | estado:' + m.estadoEditorial));
