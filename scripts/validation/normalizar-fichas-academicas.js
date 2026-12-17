const fs = require("fs");
const path = require("path");

// Leer los 3 archivos de registro
function leerRegistros(archivo) {
  const contenido = fs.readFileSync(archivo, "utf8");
  // Extraer el array entre window.CURSOS_* = [ y ];
  const match = contenido.match(/window\.CURSOS(_\w+)?\s*=\s*(\[[\s\S]*?\])\s*;?\s*$/);
  if (!match) {
    console.error("No se pudo extraer array de: " + archivo);
    return [];
  }
  try {
    return eval(match[2]);
  } catch (e) {
    console.error("Error parseando " + archivo + ": " + e.message);
    return [];
  }
}

const cursosL0 = leerRegistros("data/catalog/cursos-l0.js");
const cursosL1L4 = leerRegistros("data/catalog/cursos-l1-l4.js");
const cursosProg = leerRegistros("data/catalog/courses.js");

const todosLosCursos = [...cursosL0, ...cursosL1L4, ...cursosProg];

console.log("Total cursos en registros: " + todosLosCursos.length);

// Función para generar slug desde título
function slugify(titulo) {
  return titulo
    .toLowerCase()
    .replace(/[áàäâ]/g, "a")
    .replace(/[éèëê]/g, "e")
    .replace(/[íìïî]/g, "i")
    .replace(/[óòöô]/g, "o")
    .replace(/[úùüû]/g, "u")
    .replace(/ñ/g, "n")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 80);
}

// Función para obtener department_id del cursoId
// Ej: MAT-ALG-001 → MAT-ALG, GIS-001 → GIS-FUND
function obtenerDepartmentId(cursoId, facultad) {
  const partes = cursoId.split("-");
  if (partes.length >= 3) {
    // MAT-ALG-001 → MAT-ALG
    return partes[0] + "-" + partes[1];
  }
  if (partes.length === 2) {
    // GIS-001 → usar facultad + descripción corta del dept
    return facultad + "-" + partes[0].toLowerCase();
  }
  return facultad;
}

// Función para parsear depth_levels desde nivel
function parsearDepthLevels(nivel) {
  if (!nivel) return ["L0"];
  if (nivel.includes("-")) {
    const partes = nivel.split("-");
    return partes;
  }
  return [nivel];
}

// Función para generar objetivos por defecto
function generarObjetivos(titulo) {
  return [
    "Comprender los fundamentos de " + titulo.toLowerCase() + ".",
    "Aplicar los conceptos de " + titulo.toLowerCase() + " en casos prácticos.",
    "Evaluar los resultados de aprendizaje de " + titulo.toLowerCase() + "."
  ];
}

// Función para generar competencias por defecto
function generarCompetencias(titulo) {
  return [
    "Identificar elementos clave de " + titulo.toLowerCase() + ".",
    "Describir procesos relacionados con " + titulo.toLowerCase() + ".",
    "Aplicar " + titulo.toLowerCase() + " en situaciones reales."
  ];
}

// Función para generar prerrequisitos por defecto
function generarPrerrequisitos(nivel) {
  if (nivel === "L0" || nivel.includes("L0")) {
    return [{ curso: null, tipo: "none", razon: "Ninguno" }];
  }
  return [{ curso: null, tipo: "recommended", razon: "Conocimientos previos del nivel anterior" }];
}

let generadas = 0;
let errores = 0;
const docsDir = path.join(__dirname, "..", "..", "docs");

for (const curso of todosLosCursos) {
  try {
    const cursoId = curso.cursoId || curso.id;
    const facultad = curso.facultad;
    const nombreArchivoCompleto = curso.fichaAcademica;
    const nombreArchivo = path.basename(nombreArchivoCompleto);
    
    if (!nombreArchivo) {
      console.error("Sin fichaAcademica: " + cursoId);
      errores++;
      continue;
    }
    
    const slug = slugify(curso.titulo);
    const departmentId = obtenerDepartmentId(cursoId, facultad);
    const depthLevels = parsearDepthLevels(curso.nivel);
    const prerequisites = generarPrerrequisitos(curso.nivel);
    const objectives = generarObjetivos(curso.titulo);
    const competencies = generarCompetencias(curso.titulo);
    
    const contenido = `# COURSE_${nombreArchivo.replace("COURSE_", "").replace(".md", "")}\n\n` +
      `**Ficha académica y contenido del curso: ${curso.titulo}**\n\n` +
      `Versión: ${curso.version || "1.0.0"}   \n` +
      `Estado: ${curso.status === "draft" ? "Borrador para revisión" : curso.status === "review" ? "En revisión académica" : curso.status === "published" ? "Publicado y disponible" : "Archivado, no disponible"}   \n` +
      `Última actualización: ${new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}   \n` +
      `\n---\n\n` +
      `## 1. Ficha académica\n\n` +
      `| Campo | Valor |\n` +
      `|-------|-------|\n` +
      `| **id** | ${cursoId} |\n` +
      `| **slug** | ${slug} |\n` +
      `| **title** | ${curso.titulo} |\n` +
      `| **faculty_id** | ${facultad} |\n` +
      `| **department_id** | ${departmentId} |\n` +
      `| **description** | ${curso.descripcion} |\n` +
      `| **academic_level** | ${curso.nivel} |\n` +
      `| **depth_levels** | ${JSON.stringify(depthLevels)} |\n` +
      `| **audience** | ${JSON.stringify(["beginners"])} |\n` +
      `| **estimated_duration** | 6-8 semanas |\n` +
      `| **version** | ${curso.version || "1.0.0"} |\n` +
      `| **status** | ${curso.status || "draft"} |\n` +
      `| **last_reviewed** | ${curso.last_reviewed || null} |\n` +
      `| **reviewer** | ${curso.reviewer || null} |\n` +
      `\n---\n\n` +
      `## 2. Prerrequisitos\n\n` +
      (prerequisites.map(function(p) { return "- " + (p.curso || "Ninguno") + " (" + p.tipo + "): " + p.razon; }).join("\n")) + "\n\n" +
      `---\n\n` +
      `## 3. Objetivos de Aprendizaje\n\n` +
      (objectives.map(function(o) { return "- " + o; }).join("\n")) + "\n\n" +
      `---\n\n` +
      `## 4. Competencias\n\n` +
      (competencies.map(function(c) { return "- " + c; }).join("\n")) + "\n\n" +
      `---\n\n` +
      `## 5. Módulos y Lecciones\n\n` +
      `Módulos: ${curso.modulos || "N/A"}   \n` +
      `Lecciones totales: ${curso.leccionesTotales || "N/A"}   \n` +
      `\n---\n\n` +
      `## 6. Proyecto Final\n\n` +
      `Proyectos: ${curso.proyectos || 0}   \n` +
      `\n---\n\n` +
      `## 7. Checklist de Publicación (13 ítems)\n\n` +
      `- [ ] Ficha académica completa (17 campos)\n` +
      `- [ ] Prerrequisitos definidos\n` +
      `- [ ] Objetivos de aprendizaje claros\n` +
      `- [ ] Competencias identificadas\n` +
      `- [ ] Módulos con lecciones estructuradas\n` +
      `- [ ] Lecciones con 13 bloques COURSE_STANDARD\n` +
      `- [ ] 5 tipos de evaluación definidos\n` +
      `- [ ] Proyecto final especificado\n` +
      `- [ ] Bibliografía incluida\n` +
      `- [ ] Estados de progreso del estudiante\n` +
      `- [ ] Control de versiones\n` +
      `- [ ] Revisor asignado\n` +
      `- [ ] Última revisión documentada\n\n` +
      `---\n\n` +
      `## 8. 5 Tipos de Evaluación\n\n` +
      `1. **Diagnóstica:** Evaluación inicial de conocimientos previos.\n` +
      `2. **Formativa:** Evaluación continua durante cada módulo.\n` +
      `3. **Sumativa:** Evaluación final de cada módulo.\n` +
      `4. **Autoevaluación:** Reflexión del estudiante sobre su aprendizaje.\n` +
      `5. **Proyecto:** Evaluación del proyecto final integrador.\n\n` +
      `---\n\n` +
      `## 9. Control de Versiones\n\n` +
      `**Versión:** ${curso.version || "1.0.0"}   \n` +
      `**Estado:** ${curso.status || "draft"}   \n` +
      `**Revisor:** ${curso.reviewer || "Pendiente"}   \n` +
      `**Última revisión:** ${curso.last_reviewed || "Pendiente"}\n`;
    
    const rutaCompleta = path.join(docsDir, nombreArchivo);
    fs.writeFileSync(rutaCompleta, contenido, "utf8");
    generadas++;
    
    if (generadas % 50 === 0) {
      console.log("Progreso: " + generadas + "/" + todosLosCursos.length);
    }
  } catch (e) {
    console.error("Error procesando curso: " + e.message);
    errores++;
  }
}

console.log("\n=== Resultado ===");
console.log("Total cursos: " + todosLosCursos.length);
console.log("Fichas generadas: " + generadas);
console.log("Errores: " + errores);
