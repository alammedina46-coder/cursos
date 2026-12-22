global.window = { CURSOS: [], CURSOS_L0: [], CURSOS_L1_L4: [] };
require('./data/catalog/cursos-l0.js');
require('./data/catalog/cursos-l1-l4.js');
require('./data/catalog/courses.js');

const l0 = window.CURSOS_L0 || [];
const l1l4 = window.CURSOS_L1_L4 || [];
const courses = window.CURSOS || [];

const all = [...l0, ...l1l4, ...courses];

function getFac(c) { return c.facultad || c.faculty || 'SIN_FACULTAD'; }
function getDept(c) { return c.departamento || c.department || c.department_id || 'SIN_DEPTO'; }
function getId(c) { return c.cursoId || c.id || 'SIN_ID'; }
function getLevel(c) { return c.nivel || c.nivel_academico || c.academic_level || 'SIN_NIVEL'; }
function getStatus(c) { return c.estadoEditorial || c.status || c.estado || 'SIN_ESTADO'; }

// Cursos por facultad
const byFac = {};
all.forEach(c => {
  const f = getFac(c);
  if (!byFac[f]) byFac[f] = [];
  byFac[f].push(c);
});

const facEntries = Object.entries(byFac).sort((a,b) => b[1].length - a[1].length);

// Departamentos por facultad
const deptByFac = {};
all.forEach(c => {
  const f = getFac(c);
  const d = getDept(c);
  if (!deptByFac[f]) deptByFac[f] = new Set();
  deptByFac[f].add(d);
});

console.log('=== RESUMEN GENERAL ===');
console.log('Total cursos:', all.length);
console.log('Total facultades:', Object.keys(byFac).length);
console.log('');

console.log('=== INVENTARIO POR FACULTAD ===');
facEntries.forEach(([fac, cursos]) => {
  const depts = deptByFac[fac] ? deptByFac[fac].size : 0;
  const levels = {};
  const statuses = {};
  cursos.forEach(c => {
    const l = getLevel(c);
    levels[l] = (levels[l] || 0) + 1;
    const s = getStatus(c);
    statuses[s] = (statuses[s] || 0) + 1;
  });
  console.log(fac + ' | cursos:' + cursos.length + ' | deptos:' + depts + ' | niveles:' + JSON.stringify(levels) + ' | estados:' + JSON.stringify(statuses));
});

console.log('');
console.log('=== CURSOS SIN FACULTAD ===');
const noFac = all.filter(c => !getFac(c) || getFac(c) === 'SIN_FACULTAD');
console.log('Cantidad:', noFac.length);
noFac.forEach(c => console.log('  ' + getId(c) + ' | ' + getLevel(c) + ' | ' + getStatus(c)));

console.log('');
console.log('=== IDs DUPLICADOS ===');
const ids = all.map(getId);
const dups = ids.filter((id, i) => ids.indexOf(id) !== i);
console.log('IDs duplicados únicos:', [...new Set(dups)].length);
if ([...new Set(dups)].length > 0) {
  [...new Set(dups)].forEach(d => {
    const cursosDupe = all.filter(c => getId(c) === d);
    console.log('  ' + d + ': ' + cursosDupe.length + ' registros');
  });
}

console.log('');
console.log('=== SLUGS DUPLICADOS ===');
const slugs = all.map(c => c.slug || c.id || '').filter(Boolean);
const slugDups = slugs.filter((s, i) => slugs.indexOf(s) !== i);
console.log('Slugs duplicados únicos:', [...new Set(slugDups)].length);

console.log('');
console.log('=== RESUMEN ESTADOS ===');
const allStatuses = {};
all.forEach(c => { const s = getStatus(c); allStatuses[s] = (allStatuses[s] || 0) + 1; });
console.log(JSON.stringify(allStatuses, null, 2));

console.log('');
console.log('=== RESUMEN NIVELES ===');
const allLevels = {};
all.forEach(c => { const l = getLevel(c); allLevels[l] = (allLevels[l] || 0) + 1; });
console.log(JSON.stringify(allLevels, null, 2));

console.log('');
console.log('=== CURSOS POR ARCHIVO ORIGEN ===');
console.log('cursos-l0.js:', l0.length);
console.log('cursos-l1-l4.js:', l1l4.length);
console.log('courses.js:', courses.length);
