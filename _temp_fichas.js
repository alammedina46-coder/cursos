const fs = require('fs');
const path = require('path');

const ROOT = '.';
const docsDir = path.join(ROOT, 'docs');

const fichas = fs.readdirSync(docsDir).filter(f => f.startsWith('COURSE_') && f.endsWith('.md'));

console.log('=== ARCHIVOS MARKDOWN COURSE_*.md ===');
console.log('Total:', fichas.length);

const standard = fichas.filter(f => f === 'COURSE_STANDARD.md');
const courseFichas = fichas.filter(f => f !== 'COURSE_STANDARD.md');

console.log('COURSE_STANDARD.md (normativo):', standard.length);
console.log('Otras fichas COURSE_*.md:', courseFichas.length);

// Analizar patrones de nombre
const patrones = {};
courseFichas.forEach(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  const tieneNumero = /-\d+$/.test(nombreSinExt);
  const usaGuionBajo = nombreSinExt.includes('_');
  const clave = (usaGuionBajo ? 'con_guion_bajo' : 'sin_guion_bajo') + ' | ' + (tieneNumero ? 'con_numero' : 'sin_numero');
  if (!patrones[clave]) patrones[clave] = [];
  patrones[clave].push(f);
});

console.log('');
console.log('=== PATRONES DE NOMBRE ===');
Object.entries(patrones).forEach(([k, v]) => {
  console.log(k + ': ' + v.length);
  v.slice(0, 5).forEach(f => console.log('  ' + f));
  if (v.length > 5) console.log('  ... y ' + (v.length - 5) + ' más');
});

// Extraer ID interno aproximado de cada ficha
function extraerIdInterno(nombreSinExt) {
  let id = nombreSinExt;
  id = id.replace(/([A-Z])_([A-Z])/g, '$1-$2');
  id = id.replace(/(_)(\d+)/g, '-$2');
  id = id.replace(/_/g, '-');
  return id;
}

console.log('');
console.log('=== FICHAS SIN SUFijo NUMÉRICO (posibles departamentos) ===');
courseFichas.forEach(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  if (!/-\d+$/.test(nombreSinExt)) {
    console.log(f + ' -> ID interno: ' + extraerIdInterno(nombreSinExt));
  }
});

console.log('');
console.log('=== TODOS LOS IDs INTERNOS (muestra primeros 30) ===');
courseFichas.slice(0, 30).forEach(f => {
  const nombreSinExt = f.replace('COURSE_', '').replace('.md', '');
  console.log(f + ' -> ' + extraerIdInterno(nombreSinExt));
});
