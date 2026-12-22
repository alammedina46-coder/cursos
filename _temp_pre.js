const fs = require('fs');
const path = require('path');

const ROOT = '.';
const docsDir = path.join(ROOT, 'docs');

const fichas = fs.readdirSync(docsDir).filter(f => f.startsWith('COURSE_') && f.endsWith('.md') && f !== 'COURSE_STANDARD.md');

console.log('=== ANALIZANDO PRERREQUISITOS EN FICHAS MARKDOWN ===');

const prereqPattern = /-+\s*\n\s*## Prerrequisitos\s*\n\s*-+\s*\n((?:\s*- .+\n)*)/gi;

const relaciones = [];

fichas.forEach(f => {
  const content = fs.readFileSync(path.join(docsDir, f), 'utf-8');
  const match = content.match(prereqPattern);
  if (match) {
    const bloque = match[1];
    const lineas = bloque.split('\n').filter(l => l.trim().startsWith('-'));
    lineas.forEach(linea => {
      const texto = linea.replace(/^\s*-\s*/, '').trim();
      const idMatch = texto.match(/([A-Z]{2,}-[A-Z0-9]+(?:-[A-Z0-9]+)*)/);
      const tipoMatch = texto.match(/\((obligatorio|recomendado|complementario|profundizaci[oó]n)\)/i);
      if (idMatch) {
        relaciones.push({
          ficha: f,
          texto: texto,
          idDestino: idMatch[1],
          tipo: tipoMatch ? tipoMatch[1].toLowerCase() : 'no_especificado'
        });
      }
    });
  }
});

console.log('Fichas con sección Prerrequisitos:', new Set(relaciones.map(r => r.ficha)).length);
console.log('Total relaciones encontradas:', relaciones.length);

relaciones.forEach(r => {
  console.log(r.ficha + ' | ' + r.idDestino + ' | ' + r.tipo + ' | ' + r.texto);
});

// Buscar prerreferencias en otros formatos (otras secciones)
console.log('');
console.log('=== BÚSQUEDA DE PRERREQUISITOS EN OTROS FORMATOS ===');
const altPatterns = [
  /Prerrequisitos?:/gi,
  /Prerrequisite:/gi,
  /Pre-?requisito:/gi
];

fichas.forEach(f => {
  const content = fs.readFileSync(path.join(docsDir, f), 'utf-8');
  let found = false;
  altPatterns.forEach(p => {
    if (p.test(content) && !content.match(prereqPattern)) {
      if (!found) {
        console.log('Posible prerrequisito en formato diferente: ' + f);
        found = true;
      }
    }
  });
});
