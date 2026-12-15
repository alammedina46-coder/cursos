// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad FLO
// Genera docs/COURSE_FLO-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-flo.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "flo-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de floristería", "Tipos de flores y plantas", "Arreglos florales básicos"],
    competencias: ["Floristería básica", "Conocimiento de flores", "Arreglos florales"],
    duracion: "8 semanas",
    proyecto: "Arreglos florales básicos",
    bibliografia: ["Material académico de Open Knowledge - Floristería y Jardinería", "Fundamentos de floristería"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-002": {
    prerrequisitos: ["FLO-001 recomendado"],
    objetivos: ["Técnicas de composición floral", "Diseño de arreglos", "Composición y equilibrio floral"],
    competencias: ["Composición floral", "Diseño de arreglos", "Equilibrio floral"],
    duracion: "8 semanas",
    proyecto: "Diseño de arreglos florales",
    bibliografia: ["Material académico de Open Knowledge - Composición Floral", "Diseño y composición de arreglos florales"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-003": {
    prerrequisitos: ["FLO-001 recomendado"],
    objetivos: ["Flores para eventos", "Decoración floral para bodas y eventos", "Arreglos para ocasiones especiales"],
    competencias: ["Flores para eventos", "Decoración floral para eventos", "Arreglos para ocasiones especiales"],
    duracion: "10 semanas",
    proyecto: "Decoración floral para evento",
    bibliografia: ["Material académico de Open Knowledge - Flores para Eventos", "Decoración floral para bodas y eventos"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-004": {
    prerrequisitos: ["FLO-002 recomendado"],
    objetivos: ["Jardinería básica", "Cultivo de plantas", "Cuidado de jardines"],
    competencias: ["Jardinería básica", "Cultivo de plantas", "Cuidado de jardines"],
    duracion: "10 semanas",
    proyecto: "Plan de jardín básico",
    bibliografia: ["Material académico de Open Knowledge - Jardinería Básica", "Cultivo y cuidado de plantas y jardines"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-005": {
    prerrequisitos: ["FLO-003 recomendado"],
    objetivos: ["Plantas de interior", "Cuidado de plantas de interior", "Decoración con plantas"],
    competencias: ["Plantas de interior", "Cuidado de plantas de interior", "Decoración con plantas"],
    duracion: "10 semanas",
    proyecto: "Colección de plantas de interior y decoración",
    bibliografia: ["Material académico de Open Knowledge - Plantas de Interior", "Cuidado y decoración con plantas de interior"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-006": {
    prerrequisitos: ["FLO-004, FLO-005 recomendados"],
    objetivos: ["Gestión de florería", "Operaciones de florería", "Experiencia del cliente en florería"],
    competencias: ["Gestión de florería", "Operaciones de florería", "Atención al cliente en florería"],
    duracion: "12 semanas",
    proyecto: "Plan de gestión de florería",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Florería", "Operaciones y atención en florerías"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-007": {
    prerrequisitos: ["FLO-001 recomendado"],
    objetivos: ["Paisajismo básico", "Diseño de jardines", "Planificación de espacios verdes"],
    competencias: ["Paisajismo básico", "Diseño de jardines", "Planificación de espacios verdes"],
    duracion: "10 semanas",
    proyecto: "Diseño de jardín paisajístico",
    bibliografia: ["Material académico de Open Knowledge - Paisajismo", "Diseño de jardines y espacios verdes"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-008": {
    prerrequisitos: ["FLO-002 recomendado"],
    objetivos: ["Flores secas y preservadas", "Arreglos con flores secas", "Conservación floral"],
    competencias: ["Flores secas", "Arreglos preservados", "Conservación floral"],
    duracion: "12 semanas",
    proyecto: "Arreglos con flores secas y preservadas",
    bibliografia: ["Material académico de Open Knowledge - Flores Secas", "Conservación y arreglos con flores secas"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-009": {
    prerrequisitos: ["FLO-006 recomendado"],
    objetivos: ["Gestión de redes de florerías", "Franquicias de floristería", "Estrategia corporativa en floristería"],
    competencias: ["Gestión de redes de florerías", "Franquicias de floristería", "Estrategia corporativa"],
    duracion: "12 semanas",
    proyecto: "Estrategia de expansión de cadena de florerías",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Cadenas de Floristería", "Estrategia corporativa en floristería"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
  },
  "flo-010": {
    prerrequisitos: ["FLO-003, FLO-007 recomendados"],
    objetivos: ["Floristería sostenible", "Flores de temporada y locales", "Floristería ecológica"],
    competencias: ["Floristería sostenible", "Flores de temporada", "Floristería ecológica"],
    duracion: "12 semanas",
    proyecto: "Estrategia de floristería sostenible y flores locales",
    bibliografia: ["Material académico de Open Knowledge - Floristería Sostenible", "Flores locales y floristería ecológica"],
    departamento: "FLO — Floristería",
    descripcionDept: "Departamento de Floristería y Jardinería"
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

*Generado automáticamente por Open Knowledge - Generador de Docs FLO*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_FLO-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad FLO");


