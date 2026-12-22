global.window = { CURSOS: [], CURSOS_L0: [], CURSOS_L1_L4: [] };
require('./data/catalog/cursos-l0.js');
require('./data/catalog/cursos-l1-l4.js');
require('./data/catalog/courses.js');

const l0 = window.CURSOS_L0 || [];
const l1l4 = window.CURSOS_L1_L4 || [];
const courses = window.CURSOS || [];
const all = [...l0, ...l1l4, ...courses];

const fs = require('fs');
const path = require('path');

const docsDir = path.join('.', 'docs');
const mdFiles = fs.readdirSync(docsDir).filter(f => f.startsWith('COURSE_') && f.endsWith('.md') && f !== 'COURSE_STANDARD.md');

// Extraer ID interno de nombre de archivo MD
function extraerIdInterno(nombreSinExt) {
  let id = nombreSinExt;
  id = id.replace(/([A-Z])_([A-Z])/g, '$1-$2');
  id = id.replace(/(_)(\d+)/g, '-$2');
  id = id.replace(/_/g, '-');
  return id;
}

// Conjunto de IDs extraídos de MD
const mdIds = new Set();
mdFiles.forEach(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  const id = extraerIdInterno(nombreSinExt);
  mdIds.add(id);
});

// Cursos JS sin ficha MD correspondiente
const jsCoursesWithoutMd = [];
all.forEach(c => {
  const id = c.cursoId || c.id;
  if (!mdIds.has(id)) {
    jsCoursesWithoutMd.push(c);
  }
});

console.log('=== CURSOS JS SIN FICHA MD CORRESPONDIENTE ===');
console.log('Total:', jsCoursesWithoutMd.length);
jsCoursesWithoutMd.forEach(c => {
  console.log('  ' + (c.cursoId || c.id) + ' | ' + c.titulo + ' | Facultad: ' + c.facultad + ' | Nivel: ' + c.nivel + ' | Estado: ' + c.estadoEditorial);
});

// Cursos MD sin correspondencia en JS (solo los con ID numérico)
const mdCoursesWithoutJs = [];
mdFiles.forEach(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  const id = extraerIdInterno(nombreSinExt);
  // Solo verificar los que tienen número (no los 9 de departamento)
  if (/\d/.test(id) && !all.some(c => (c.cursoId || c.id) === id)) {
    mdCoursesWithoutJs.push({ ficha: f, id: id });
  }
});

console.log('');
console.log('=== FICHAS MD SIN CORRESPONDENCIA EN JS (con ID numérico) ===');
console.log('Total:', mdCoursesWithoutJs.length);
mdCoursesWithoutJs.forEach(x => console.log('  ' + x.ficha + ' -> ' + x.id));

// Los 9 fichas de departamento (sin número)
const deptFichas = mdFiles.filter(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  const id = extraerIdInterno(nombreSinExt);
  return !/\d/.test(id);
});
console.log('');
console.log('=== FICHAS DE DEPARTAMENTO (9) ===');
deptFichas.forEach(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  console.log('  ' + f + ' -> ' + extraerIdInterno(nombreSinExt));
});
