// Script para generar fichas académicas básicas docs/COURSE_*.md
// para los cursos L1-L4 que no tienen fichaAcademica (BUS, HLT, HSS, HUM)

const fs = require("fs");
const path = require("path");

global.window = global.window || {};
global.window.CURSOS_L1_L4 = [];
require("./cursos-l1-l4.js");
const cursos = global.window.CURSOS_L1_L4;

// Filtrar cursos sin fichaAcademica
const sinFicha = cursos.filter(c => !c.fichaAcademica);
console.log("Cursos sin fichaAcademica:", sinFicha.length);

function nombreArchivo(cursoId) {
  // cursoId como "BUS-ADM-001" -> COURSE_BUS_ADM-001.md
  // cursoId como "HLT-002" -> COURSE_HLT-002.md
  // cursoId como "HSS-PSY-002" -> COURSE_HSS_PSY-002.md
  // cursoId como "HUM-002" -> COURSE_HUM-002.md
  const partes = cursoId.split("-");
  if (partes.length === 3) {
    // FACULTAD-CODIGO-NUMERO (ej: BUS-ADM-001, HSS-PSY-002)
    return `COURSE_${partes[0]}_${partes[1]}-${partes[2]}.md`;
  } else if (partes.length === 2) {
    // FACULTAD-NUMERO (ej: HLT-002, HUM-002)
    return `COURSE_${partes[0]}-${partes[1]}.md`;
  }
  return `COURSE_${cursoId}.md`;
}

function nivelNombre(nivel) {
  const map = { L0: "Fundamentos", L1: "Básico", L2: "Intermedio", L3: "Avanzado", L4: "Investigación" };
  return map[nivel] || nivel;
}

function facultadNombre(cod) {
  const map = {
    SWE: "Ingeniería de Software", DAT: "Ciencia de Datos", SEC: "Ciberseguridad",
    MAT: "Matemáticas", CSC: "Computación", IAI: "Inteligencia Artificial",
    PHY: "Física", CHM: "Química", BIO: "Biología", HLT: "Ciencias de la Salud",
    BUS: "Negocios", DES: "Diseño", LNG: "Idiomas", HSS: "Ciencias Sociales",
    HUM: "Humanidades", LRN: "Aprendizaje", ENG: "Ingeniería"
  };
  return map[cod] || cod;
}

// Mapeo código de facultad → nombre de carpeta en content/facultades/
function facultadCarpeta(cod) {
  const map = {
    "SWE": "ingenieria-de-software", "DAT": "ciencia-e-ingenieria-de-datos", "SEC": "ciberseguridad",
    "MAT": "matematicas", "CSC": "ciencias-de-la-computacion", "IAI": "inteligencia-artificial",
    "PHY": "fisica-e-ingenieria", "CHM": "quimica-y-ciencias-naturales", "BIO": "biologia-y-ciencias-de-la-vida",
    "BUS": "negocios-y-economia", "DES": "diseno-y-creatividad", "LNG": "idiomas-y-comunicacion",
    "HLT": "salud-y-rendimiento", "HSS": "humanidades-y-ciencias-sociales", "HUM": "humanidades",
    "LRN": "aprendizaje-y-desarrollo-profesional"
  };
  return map[cod] || cod.toLowerCase();
}

const hoy = new Date().toISOString().split("T")[0];

let creados = 0;
for (const c of sinFicha) {
  const archivo = nombreArchivo(c.cursoId);
  const ruta = path.join("docs", archivo);
  
  // Saltar si ya existe
  if (fs.existsSync(ruta)) {
    console.log("  Ya existe:", archivo);
    continue;
  }

  const facultad = facultadNombre(c.facultad);
  const nivel = nivelNombre(c.nivel);
  const depto = c.facultad + "-GEN";
  const descripcionDept = facultadNombre(c.facultad) + " — General";

  const contenido = `# COURSE_${archivo.replace("COURSE_", "").replace(".md", "")}

**Facultad:** ${c.facultad} — ${facultad}
**Departamento:** ${depto}
**Nivel:** ${c.nivel} (${nivel})
**Versión:** 1.0.0
**Estado:** draft
**Duración:** 4-6 semanas
**URL:** content/facultades/${facultadCarpeta(c.facultad)}/cursos/${c.cursoId}/
**Ficha académica:** docs/${archivo}
**Fecha creación:** ${hoy}

## Descripción

${c.descripcion || "Sin descripción disponible."}

## Prerrequisitos

Ninguno

## Objetivos de aprendizaje

- Comprender los fundamentos de ${c.titulo.toLowerCase()}
- Aplicar los conceptos clave en situaciones prácticas
- Desarrollar competencias específicas del área

## Competencias

- Conocimiento teórico de ${c.titulo.toLowerCase()}
- Aplicación práctica de técnicas y herramientas
- Análisis y resolución de problemas relacionados

## Audiencia

Estudiantes de nivel ${nivel} interesados en ${facultad.toLowerCase()}.

## Módulos y lecciones

El curso contiene ${c.modulos || 0} módulos con un total de ${c.leccionesTotales || 0} lecciones.
Cada lección incluye los 13 bloques del estándar COURSE_STANDARD.md §5.

## Proyecto final

Proyecto integrador de ${c.titulo} que aplica los conceptos aprendidos en el curso.

## Bibliografía

- Bibliografía básica de ${c.titulo}
- Referencias adicionales del área

## Checklist de publicación (13 ítems)

| Ítem | Estado | Observación |
|------|--------|-------------|
| Objetivos de aprendizaje medibles | ⏳ Pendiente | |
| Prerrequisitos correctamente definidos | ⏳ Pendiente | |
| Secuencia pedagógica coherente | ⏳ Pendiente | |
| No presupone conocimientos no enseñados | ⏳ Pendiente | |
| Explicaciones completas y correctas | ⏳ Pendiente | |
| Ejemplos verificados | ⏳ Pendiente | |
| Ejercicios con soluciones o criterios | ⏳ Pendiente | |
| Evaluaciones miden los objetivos | ⏳ Pendiente | |
| Proyecto o aplicación integradora | ⏳ Pendiente | |
| Fuentes bibliográficas verificables | ⏳ Pendiente | |
| Revisión de actualidad | ⏳ Pendiente | |
| Revisión de accesibilidad y legibilidad | ⏳ Pendiente | |
| Versión y responsable de revisión | ⏳ Pendiente | |

## 5 tipos de evaluación

1. **Diagnóstica:** Evaluación inicial de conocimientos previos
2. **Formativa:** Evaluación continua durante el curso
3. **Sumativa:** Evaluación final de aprendizaje
4. **Autoevaluación:** Reflexión del estudiante sobre su progreso
5. **Coevaluación:** Evaluación entre pares

## Control de versiones

| Versión | Fecha | Cambios | Revisor |
|---------|-------|---------|---------|
| 1.0.0 | ${hoy} | Versión inicial | — |
`;

  fs.writeFileSync(ruta, contenido);
  creados++;
  console.log("  Creado:", archivo);
}

console.log("\nTotal fichas creadas:", creados);
console.log("Total cursos sin ficha (antes):", sinFicha.length);
