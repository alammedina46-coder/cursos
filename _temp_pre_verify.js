global.window = { CURSOS: [], CURSOS_L0: [], CURSOS_L1_L4: [] };
require('./data/catalog/cursos-l0.js');
require('./data/catalog/cursos-l1-l4.js');
require('./data/catalog/courses.js');

const l0 = window.CURSOS_L0 || [];
const l1l4 = window.CURSOS_L1_L4 || [];
const courses = window.CURSOS || [];
const all = [...l0, ...l1l4, ...courses];

const allIds = new Set(all.map(c => c.cursoId || c.id));

// Las 11 prerreferencias encontradas en fichas MD
const relaciones = [
  { origen: 'CSC-DAT-001', destino: 'CSC-PRO-003', tipo: 'recomendado', ficha: 'COURSE_CSC-DAT.md' },
  { origen: 'DAT-ML-001', destino: 'DAT-DS-001', tipo: 'obligatorio', ficha: 'COURSE_DAT-ML.md' },
  { origen: 'DAT-ML-001', destino: 'MAT-STA-001', tipo: 'recomendado', ficha: 'COURSE_DAT-ML.md' },
  { origen: 'CSC-ALG-001', destino: 'CSC-DAT-001', tipo: 'obligatorio', ficha: 'COURSE_CSC-ALG.md' },
  { origen: 'SWE-PAT-001', destino: 'CSC-SWE-002', tipo: 'obligatorio', ficha: 'COURSE_SWE-PAT.md' },
  { origen: 'SWE-ARC-001', destino: 'SWE-BAC-001', tipo: 'obligatorio', ficha: 'COURSE_SWE-ARC.md' },
  { origen: 'SWE-ARC-001', destino: 'CSC-SWE-001', tipo: 'recomendado', ficha: 'COURSE_SWE-ARC.md' },
  { origen: 'IAI-NLP-003', destino: 'IAI-DL-001', tipo: 'obligatorio', ficha: 'COURSE_IAI-NLP.md' },
  { origen: 'IAI-NLP-003', destino: 'IAI-NLP-001', tipo: 'recomendado', ficha: 'COURSE_IAI-NLP.md' },
  { origen: 'LRN-PRO-001', destino: 'LRN-001', tipo: 'recomendado', ficha: 'COURSE_LRN-PRO.md' },
  { origen: 'LNG-RED-001', destino: 'LNG-ESP-001', tipo: 'recomendado', ficha: 'COURSE_LNG-RED.md' },
  { origen: 'LNG-ORA-001', destino: 'LNG-COM-001', tipo: 'recomendado', ficha: 'COURSE_LNG-ORA.md' }
];

console.log('=== VERIFICACIÓN DE PRERREQUISITOS ===');
console.log('Total relaciones:', relaciones.length);
console.log('');

relaciones.forEach(r => {
  const existe = allIds.has(r.destino);
  console.log(r.origen + ' → ' + r.destino + ' (' + r.tipo + ') | En JS: ' + (existe ? '✅ SÍ' : '❌ NO') + ' | Ficha: ' + r.ficha);
});

console.log('');
console.log('=== RESUMEN ===');
const existentes = relaciones.filter(r => allIds.has(r.destino)).length;
const inexistentes = relaciones.filter(r => !allIds.has(r.destino)).length;
console.log('Existen en JS:', existentes);
console.log('No existen en JS:', inexistentes);

// También verificar qué cursos de origen existen
console.log('');
console.log('=== VERIFICACIÓN DE CURSOS ORIGEN ===');
relaciones.forEach(r => {
  const existe = allIds.has(r.origen);
  console.log(r.origen + ' | En JS: ' + (existe ? '✅ SÍ' : '❌ NO'));
});

// Verificar LRN-001 específicamente (es uno de los cursos L0)
console.log('');
console.log('=== DETALLE LRN-001 ===');
const lrn001 = all.find(c => (c.cursoId || c.id) === 'LRN-001');
console.log(lrn001 ? JSON.stringify(lrn001, null, 2) : 'NO ENCONTRADO');
