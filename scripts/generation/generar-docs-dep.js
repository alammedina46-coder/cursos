// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad DEP
// Genera docs/COURSE_DEP-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-dep.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "dep-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de actividad física", "Salud y bienestar", "Rutinas de ejercicio básicas"],
    competencias: ["Actividad física", "Salud y bienestar", "Ejercicio básico"],
    duracion: "8 semanas",
    proyecto: "Plan de actividad física personal",
    bibliografia: ["Material académico de Open Knowledge - Deportes y Educación Física", "Fundamentos de actividad física y salud"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-002": {
    prerrequisitos: ["DEP-001 recomendado"],
    objetivos: ["Entrenamiento de fuerza", "Técnicas de levantamiento", "Programación de fuerza"],
    competencias: ["Entrenamiento de fuerza", "Técnicas de levantamiento", "Programación de entrenamiento"],
    duracion: "8 semanas",
    proyecto: "Programa de entrenamiento de fuerza",
    bibliografia: ["Material académico de Open Knowledge - Entrenamiento de Fuerza", "Fuerza y acondicionamiento físico"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-003": {
    prerrequisitos: ["DEP-001 recomendado"],
    objetivos: ["Resistencia cardiovascular", "Entrenamiento aeróbico", "Salud del corazón"],
    competencias: ["Resistencia cardiovascular", "Entrenamiento aeróbico", "Salud cardiovascular"],
    duracion: "10 semanas",
    proyecto: "Plan de resistencia cardiovascular",
    bibliografia: ["Material académico de Open Knowledge - Resistencia Cardiovascular", "Entrenamiento aeróbico y salud del corazón"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-004": {
    prerrequisitos: ["DEP-002 recomendado"],
    objetivos: ["Flexibilidad y movilidad", "Estiramientos", "Prevención de lesiones"],
    competencias: ["Flexibilidad", "Movilidad articular", "Prevención de lesiones"],
    duracion: "10 semanas",
    proyecto: "Programa de flexibilidad y movilidad",
    bibliografia: ["Material académico de Open Knowledge - Flexibilidad y Movilidad", "Estiramientos y prevención de lesiones"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-005": {
    prerrequisitos: ["DEP-003 recomendado"],
    objetivos: ["Deportes colectivos", "Táctica y estrategia deportiva", "Trabajo en equipo"],
    competencias: ["Deportes colectivos", "Táctica deportiva", "Trabajo en equipo"],
    duracion: "10 semanas",
    proyecto: "Estrategia y táctica de deportes colectivos",
    bibliografia: ["Material académico de Open Knowledge - Deportes Colectivos", "Táctica y estrategia en deportes de equipo"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-006": {
    prerrequisitos: ["DEP-004, DEP-005 recomendados"],
    objetivos: ["Entrenamiento funcional", "Movimientos naturales", "Acondicionamiento funcional"],
    competencias: ["Entrenamiento funcional", "Movimientos naturales", "Acondicionamiento físico funcional"],
    duracion: "12 semanas",
    proyecto: "Programa de entrenamiento funcional",
    bibliografia: ["Material académico de Open Knowledge - Entrenamiento Funcional", "Movimientos funcionales y acondicionamiento"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-007": {
    prerrequisitos: ["DEP-001 recomendado"],
    objetivos: ["Deportes de combate", "Técnicas de lucha y defensa", "Disciplina marcial"],
    competencias: ["Deportes de combate", "Técnicas de lucha", "Disciplina marcial"],
    duracion: "10 semanas",
    proyecto: "Programa de deportes de combate y defensa personal",
    bibliografia: ["Material académico de Open Knowledge - Deportes de Combate", "Artes marciales y defensa personal"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-008": {
    prerrequisitos: ["DEP-002 recomendado"],
    objetivos: ["Suplementación basada en evidencia", "Nutrición deportiva", "Suplementos para atletas"],
    competencias: ["Suplementación deportiva", "Nutrición para atletas", "Evidencia científica en suplementos"],
    duracion: "12 semanas",
    proyecto: "Plan de suplementación y nutrición deportiva",
    bibliografia: ["Material académico de Open Knowledge - Suplementación Deportiva", "Nutrición y suplementos para atletas"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-009": {
    prerrequisitos: ["DEP-006 recomendado"],
    objetivos: ["Entrenamiento de alto rendimiento", "Periodización del entrenamiento", "Rendimiento deportivo elite"],
    competencias: ["Alto rendimiento deportivo", "Periodización del entrenamiento", "Rendimiento elite"],
    duracion: "12 semanas",
    proyecto: "Plan de entrenamiento de alto rendimiento",
    bibliografia: ["Material académico de Open Knowledge - Alto Rendimiento", "Periodización y entrenamiento de élite"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  },
  "dep-010": {
    prerrequisitos: ["DEP-007, DEP-008 recomendados"],
    objetivos: ["Educación física escolar", "Enseñanza de actividad física", "Programación de clases de educación física"],
    competencias: ["Educación física", "Enseñanza de actividad física", "Programación de clases EF"],
    duracion: "12 semanas",
    proyecto: "Programa de educación física escolar",
    bibliografia: ["Material académico de Open Knowledge - Educación Física Escolar", "Enseñanza de actividad física en la escuela"],
    departamento: "DEP — Deportes",
    descripcionDept: "Departamento de Deportes y Educación Física"
  }
};

function generarDoc(curso) {
  const ie = infoExtra[curso.id] || {};
  const modulosTexto = curso.modulos.map(m => `### ${m.titulo}\n` + m.lecciones.map(l => `- ${l.titulo} (${l.archivo})`).join("\n")).join("\n\n");
  const prerrequisitosTexto = (ie.prerrequisitos || []).map(p => `- ${p}`).join("\n");
  const objetivosTexto = (ie.objetivos || []).map(o => `- ${o}`).join("\n");
  const competenciasTexto = (ie.competencias || []).map(c => `- ${c}`).join("\n");
  const bibliografiaTexto = (ie.bibliografia || []).map(b => `- ${b}`).join("\n");

  const modulosLecciones = curso.modulos.map(m => {
    const les = m.lecciones.map(l => `- ${l.titulo} (${l.archivo})`).join("\n");
    return `#### ${m.titulo}\n${les}`;
  }).join("\n\n");

  return `# Curso ${curso.cursoId}: ${curso.titulo}

## Ficha Académica

| Campo | Valor |
|-------|-------|
| **ID** | ${curso.cursoId} |
| **Facultad** | ${curso.facultad} |
| **Departamento** | ${ie.departamento || "N/A"} |
| **Nivel** | ${curso.nivel} |
| **Versión** | 1.0.0 |
| **Estado** | draft |
| **Duración** | ${ie.duracion || "N/A"} |
| **URL** | cursos-${curso.nivel === "L0-L1" ? "l0" : "l1-l4"}/${curso.id}/index.html |
| **Ficha académica** | docs/COURSE_${curso.facultad}-${slugify(curso.titulo).toUpperCase()}-${curso.cursoId.split("-")[1]}.md |
| **Fecha creación** | ${new Date().toISOString().split("T")[0]} |
| **Descripción** | ${curso.descripcion} |

## Prerrequisitos

${prerrequisitosTexto || "Ninguno"}

## Objetivos

${objetivosTexto}

## Competencias

${competenciasTexto}

## Audiencia

Estudiantes de nivel ${curso.nivel} interesados en ${curso.facultad.toLowerCase()}.

## Duración

${ie.duracion || "N/A"}

## Módulos y Lecciones

${modulosLecciones}

## Proyecto Final

${ie.proyecto || "Por definir"}

## Bibliografía

${bibliografiaTexto}

## Checklist de Publicación (13 ítems)

- [ ] 1. ID del curso válido y único
- [ ] 2. Ficha académica completa con 17 campos
- [ ] 3. Módulos definidos con lecciones
- [ ] 4. Prerrequisitos documentados
- [ ] 5. Objetivos de aprendizaje claros
- [ ] 6. Competencias definidas
- [ ] 7. Audiencia objetivo especificada
- [ ] 8. Duración del curso indicada
- [ ] 9. Proyecto final definido
- [ ] 10. Bibliografía incluida
- [ ] 11. Estados de progreso del estudiante definidos
- [ ] 12. Lecciones con 13 bloques del COURSE_STANDARD.md §5
- [ ] 13. ⏳ Pendiente de desarrollo completo de lecciones HTML

## 5 Tipos de Evaluación

1. Diagnóstica
2. Formativa
3. Sumativa
4. Auténtica
5. Ipsativa

## Control de Versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | ${new Date().toISOString().split("T")[0]} | Versión inicial | Open Knowledge |

---

*Generado automáticamente por Open Knowledge - Generador de Docs DEP*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_DEP-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad DEP");


