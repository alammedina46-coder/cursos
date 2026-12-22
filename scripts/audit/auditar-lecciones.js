const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const bloquesEsperados = [
  "bloque-titulo",
  "bloque-objetivos",
  "bloque-previos",
  "bloque-introduccion",
  "bloque-explicacion",
  "bloque-desarrollo",
  "bloque-ejemplos",
  "bloque-errores",
  "bloque-aplicaciones",
  "bloque-resumen",
  "bloque-ejercicios",
  "bloque-evaluacion",
  "bloque-fuentes"
];

// Contenido genérico detectado (placeholder)
const patronGenerico = /Comprender los conceptos fundamentales de|Aplicar los conocimientos de esta lección|Identificar los elementos clave de|un concepto clave que te permitirá|Esta lección forma parte del programa|Material académico de Open Knowledge/;

let totalLecciones = 0;
let leccionesCon13Bloques = 0;
let leccionesConBloquesFaltantes = [];
let leccionesConContenidoGenerico = [];
let cursosSinLeccionesHTML = [];
let cursosAuditados = new Set();

// Buscar en content/facultades/ (fuente canónica desde Fase 2B)
// Las ubicaciones antiguas (cursos-l0/, cursos-l1-l4/) se mantienen como copias de respaldo pero no se auditan como fuente principal
const locations = [
  path.join("content", "facultades")
];

for (const loc of locations) {
  if (!fs.existsSync(loc)) continue;
  
  const facultades = fs.readdirSync(loc, { withFileTypes: true }).filter(d => d.isDirectory());
  
  for (const fac of facultades) {
    const facPath = path.join(loc, fac.name);
    const cursos = fs.readdirSync(facPath, { withFileTypes: true }).filter(d => d.isDirectory());
    
    for (const curso of cursos) {
      const cursoPath = path.join(facPath, curso.name);
      const leccionesPath = path.join(cursoPath, "lecciones");
      
      if (!fs.existsSync(leccionesPath)) continue;
      
      const modulos = fs.readdirSync(leccionesPath, { withFileTypes: true }).filter(d => d.isDirectory());
      
      for (const mod of modulos) {
        const modPath = path.join(leccionesPath, mod.name);
        const archivos = fs.readdirSync(modPath).filter(f => f.endsWith(".html"));
        
        for (const archivo of archivos) {
          const archivoPath = path.join(modPath, archivo);
          const contenido = fs.readFileSync(archivoPath, "utf8");
          totalLecciones++;
          cursosAuditados.add(curso.name);
          
          // Verificar bloques
          let bloquesEncontrados = 0;
          let bloquesFaltantes = [];
          
          for (const bloque of bloquesEsperados) {
            if (contenido.includes(`class="${bloque}"`)) {
              bloquesEncontrados++;
            } else {
              bloquesFaltantes.push(bloque);
            }
          }
          
          if (bloquesEncontrados === 13) {
            leccionesCon13Bloques++;
          } else {
            leccionesConBloquesFaltantes.push({
              curso: curso.name,
              modulo: mod.name,
              leccion: archivo,
              faltantes: bloquesFaltantes,
              encontrado: bloquesEncontrados
            });
          }
          
          // Verificar contenido genérico
          if (patronGenerico.test(contenido)) {
            leccionesConContenidoGenerico.push({
              curso: curso.name,
              modulo: mod.name,
              leccion: archivo
            });
          }
        }
      }
    }
  }
}

// También buscar en content/facultades/ si existen
const contentFacPath = path.join("content", "facultades");
if (fs.existsSync(contentFacPath)) {
  const facultades = fs.readdirSync(contentFacPath, { withFileTypes: true }).filter(d => d.isDirectory());
  
  for (const fac of facultades) {
    const facPath = path.join(contentFacPath, fac.name);
    const cursosDir = path.join(facPath, "cursos");
    if (!fs.existsSync(cursosDir)) continue;
    
    const cursos = fs.readdirSync(cursosDir, { withFileTypes: true }).filter(d => d.isDirectory());
    
    for (const curso of cursos) {
      const cursoPath = path.join(cursosDir, curso.name);
      const leccionesPath = path.join(cursoPath, "lecciones");
      
      if (!fs.existsSync(leccionesPath)) continue;
      
      const modulos = fs.readdirSync(leccionesPath, { withFileTypes: true }).filter(d => d.isDirectory());
      
      for (const mod of modulos) {
        const modPath = path.join(leccionesPath, mod.name);
        const archivos = fs.readdirSync(modPath).filter(f => f.endsWith(".html"));
        
        for (const archivo of archivos) {
          const archivoPath = path.join(modPath, archivo);
          const contenido = fs.readFileSync(archivoPath, "utf8");
          totalLecciones++;
          cursosAuditados.add(curso.name);
          
          let bloquesEncontrados = 0;
          let bloquesFaltantes = [];
          
          for (const bloque of bloquesEsperados) {
            if (contenido.includes(`class="${bloque}"`)) {
              bloquesEncontrados++;
            } else {
              bloquesFaltantes.push(bloque);
            }
          }
          
          if (bloquesEncontrados === 13) {
            leccionesCon13Bloques++;
          } else {
            leccionesConBloquesFaltantes.push({
              curso: curso.name,
              modulo: mod.name,
              leccion: archivo,
              faltantes: bloquesFaltantes,
              encontrado: bloquesEncontrados
            });
          }
          
          if (patronGenerico.test(contenido)) {
            leccionesConContenidoGenerico.push({
              curso: curso.name,
              modulo: mod.name,
              leccion: archivo
            });
          }
        }
      }
    }
  }
}

console.log("=== AUDITORÍA DE LECCIONES HTML ===");
console.log(`Total lecciones encontradas: ${totalLecciones}`);
console.log(`Lecciones con 13/13 bloques: ${leccionesCon13Bloques}`);
console.log(`Lecciones con bloques faltantes: ${leccionesConBloquesFaltantes.length}`);
console.log(`Lecciones con contenido genérico: ${leccionesConContenidoGenerico.length}`);
console.log(`Cursos auditados: ${cursosAuditados.size}`);

if (leccionesConBloquesFaltantes.length > 0) {
  console.log("\n--- Primeras 10 lecciones con bloques faltantes ---");
  leccionesConBloquesFaltantes.slice(0, 10).forEach(l => {
    console.log(`${l.curso}/${l.modulo}/${l.leccion}: ${l.encontrado}/13, faltantes: ${l.faltantes.join(", ")}`);
  });
}

if (leccionesConContenidoGenerico.length > 0) {
  console.log(`\n--- Primeras 10 lecciones con contenido genérico ---`);
  leccionesConContenidoGenerico.slice(0, 10).forEach(l => {
    console.log(`${l.curso}/${l.modulo}/${l.leccion}`);
  });
}

// Guardar reporte
const reporte = {
  fecha: new Date().toISOString(),
  totalLecciones,
  leccionesCon13Bloques,
  leccionesConBloquesFaltantes: leccionesConBloquesFaltantes.length,
  leccionesConContenidoGenerico: leccionesConContenidoGenerico.length,
  cursosAuditados: cursosAuditados.size,
  detallesBloquesFaltantes: leccionesConBloquesFaltantes,
  detallesContenidoGenerico: leccionesConContenidoGenerico
};

fs.writeFileSync("scripts/audit/reporte-lecciones.json", JSON.stringify(reporte, null, 2), "utf8");
console.log("\nReporte guardado en scripts/audit/reporte-lecciones.json");
