// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad LDR
// Genera docs/COURSE_LDR-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-ldr.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "ldr-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender qué es el liderazgo", "Diferenciar líder de jefe", "Desarrollar estilo de liderazgo propio"],
    competencias: ["Liderazgo fundamental", "Autoconocimiento de líder", "Estilo de liderazgo"],
    duracion: "8 semanas",
    proyecto: "Diagnóstico de estilo de liderazgo y plan de desarrollo",
    bibliografia: ["Material académico de Open Knowledge - Liderazgo y Gestión de Equipos", "Fundamentos de liderazgo para equipos"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-002": {
    prerrequisitos: ["LDR-001 recomendado"],
    objetivos: ["Comunicar visión y valores", "Inspirar al equipo", "Alinear al equipo con la misión"],
    competencias: ["Comunicación de visión", "Inspiración de equipos", "Alineación con misión"],
    duracion: "8 semanas",
    proyecto: "Comunicación de visión y alineación del equipo",
    bibliografia: ["Material académico de Open Knowledge - Comunicación de Líderes", "Comunicar visión y valores al equipo"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-003": {
    prerrequisitos: ["LDR-001 recomendado"],
    objetivos: ["Gestionar desempeño del equipo", "Dar feedback constructivo", "Evaluar rendimiento"],
    competencias: ["Gestión de desempeño", "Feedback efectivo", "Evaluación de rendimiento"],
    duracion: "10 semanas",
    proyecto: "Sistema de feedback y evaluación de desempeño",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Desempeño", "Feedback y evaluación en equipos de trabajo"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-004": {
    prerrequisitos: ["LDR-003 recomendado"],
    objetivos: ["Contratar el talento correcto", "Onboarding de empleados", "Retener empleados valiosos"],
    competencias: ["Contratación de talento", "Integración de empleados", "Retención de personal"],
    duracion: "10 semanas",
    proyecto: "Estrategia de contratación y retención de talento",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Talento", "Contratación y retención de empleados"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-005": {
    prerrequisitos: ["LDR-004 recomendado"],
    objetivos: ["Resolver conflictos en el equipo", "Manejar situaciones difíciles", "Mantener armonía laboral"],
    competencias: ["Resolución de conflictos", "Manejo de situaciones difíciles", "Armonía en el equipo"],
    duracion: "10 semanas",
    proyecto: "Plan de resolución de conflictos y armonía del equipo",
    bibliografia: ["Material académico de Open Knowledge - Resolución de Conflictos", "Manejo de conflictos en equipos de trabajo"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-006": {
    prerrequisitos: ["LDR-005 recomendado"],
    objetivos: ["Motivar al equipo", "Reconocer logros", "Mantener engagement laboral"],
    competencias: ["Motivación de equipos", "Reconocimiento de logros", "Engagement laboral"],
    duracion: "10 semanas",
    proyecto: "Estrategia de motivación y reconocimiento del equipo",
    bibliografia: ["Material académico de Open Knowledge - Motivación de Equipos", "Motivación y compromiso laboral"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-007": {
    prerrequisitos: ["LDR-006 recomendado"],
    objetivos: ["Delegar efectivamente", "Empoderar al equipo", "Confiar en el equipo"],
    competencias: ["Delegación efectiva", "Empoderamiento de equipos", "Confianza en el equipo"],
    duracion: "12 semanas",
    proyecto: "Sistema de delegación y empoderamiento del equipo",
    bibliografia: ["Material académico de Open Knowledge - Delegación y Empoderamiento", "Delegar y empoderar en el liderazgo"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-008": {
    prerrequisitos: ["LDR-007 recomendado"],
    objetivos: ["Liderar en tiempos de cambio", "Gestionar resistencia al cambio", "Comunicar cambios organizacionales"],
    competencias: ["Liderazgo en el cambio", "Gestión de resistencia", "Comunicación de cambios"],
    duracion: "12 semanas",
    proyecto: "Plan de liderazgo en tiempos de cambio organizacional",
    bibliografia: ["Material académico de Open Knowledge - Liderazgo en el Cambio", "Gestión del cambio y liderazgo adaptativo"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-009": {
    prerrequisitos: ["LDR-008 recomendado"],
    objetivos: ["Equipos de alto rendimiento", "Cultura de excelencia", "Mantener desempeño superior"],
    competencias: ["Equipos de alto rendimiento", "Cultura de excelencia", "Desempeño superior sostenido"],
    duracion: "12 semanas",
    proyecto: "Estrategia para construir equipos de alto rendimiento",
    bibliografia: ["Material académico de Open Knowledge - Equipos de Alto Rendimiento", "Construcción de equipos de excelencia"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos",
  },
  "ldr-010": {
    prerrequisitos: ["LDR-009 recomendado"],
    objetivos: ["Liderazgo estratégico", "Toma de decisiones ejecutivas", "Legado como líder"],
    competencias: ["Liderazgo estratégico", "Toma de decisiones ejecutivas", "Legado de liderazgo"],
    duracion: "12 semanas",
    proyecto: "Plan de liderazgo estratégico y legado",
    bibliografia: ["Material académico de Open Knowledge - Liderazgo Estratégico", "Liderazgo ejecutivo y legado organizacional"],
    departamento: "LDR — Liderazgo",
    descripcionDept: "Departamento de Liderazgo y Gestión de Equipos"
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

*Generado automáticamente por Open Knowledge - Generador de Docs LDR*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_LDR-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad LDR`);




