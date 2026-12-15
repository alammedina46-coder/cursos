// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad MEC
// Genera docs/COURSE_MEC-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-mec.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "mec-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de mecánica automotriz", "Sistemas del automóvil", "Mantenimiento básico de vehículos"],
    competencias: ["Mecánica automotriz básica", "Sistemas del vehículo", "Mantenimiento básico"],
    duracion: "8 semanas",
    proyecto: "Mantenimiento básico de un vehículo",
    bibliografia: ["Material académico de Open Knowledge - Mecánica Automotriz", "Fundamentos de mecánica de vehículos"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-002": {
    prerrequisitos: ["MEC-001 recomendado"],
    objetivos: ["Sistema de motor", "Componentes del motor", "Funcionamiento del motor"],
    competencias: ["Sistema de motor", "Componentes del motor", "Funcionamiento del motor"],
    duracion: "8 semanas",
    proyecto: "Diagnóstico y mantenimiento de motor",
    bibliografia: ["Material académico de Open Knowledge - Sistemas de Motor", "Componentes y funcionamiento del motor"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-003": {
    prerrequisitos: ["MEC-001 recomendado"],
    objetivos: ["Sistema de frenos", "Mantenimiento de frenos", "Seguridad en frenado"],
    competencias: ["Sistema de frenos", "Mantenimiento de frenos", "Seguridad vehicular"],
    duracion: "10 semanas",
    proyecto: "Mantenimiento y reparación de sistema de frenos",
    bibliografia: ["Material académico de Open Knowledge - Sistema de Frenos", "Mantenimiento y seguridad en frenado"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-004": {
    prerrequisitos: ["MEC-002 recomendado"],
    objetivos: ["Sistema de transmisión", "Caja de cambios", "Transmisión manual y automática"],
    competencias: ["Sistema de transmisión", "Caja de cambios", "Transmisión de vehículos"],
    duracion: "10 semanas",
    proyecto: "Mantenimiento de sistema de transmisión",
    bibliografia: ["Material académico de Open Knowledge - Sistemas de Transmisión", "Caja de cambios y transmisión"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-005": {
    prerrequisitos: ["MEC-003 recomendado"],
    objetivos: ["Sistema de suspensión y dirección", "Amortiguadores y dirección", "Alineación y balanceo"],
    competencias: ["Suspensión y dirección", "Alineación y balanceo", "Sistema de dirección"],
    duracion: "10 semanas",
    proyecto: "Mantenimiento de suspensión y dirección",
    bibliografia: ["Material académico de Open Knowledge - Suspensión y Dirección", "Alineación, balanceo y sistema de dirección"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-006": {
    prerrequisitos: ["MEC-004, MEC-005 recomendados"],
    objetivos: ["Diagnóstico automotriz", "Escáner y diagnóstico electrónico", "Detección de fallas"],
    competencias: ["Diagnóstico automotriz", "Diagnóstico electrónico", "Detección de fallas"],
    duracion: "12 semanas",
    proyecto: "Sistema de diagnóstico automotriz",
    bibliografia: ["Material académico de Open Knowledge - Diagnóstico Automotriz", "Escáner y detección de fallas en vehículos"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-007": {
    prerrequisitos: ["MEC-001 recomendado"],
    objetivos: ["Sistema eléctrico del vehículo", "Batería y alternador", "Iluminación y señalización"],
    competencias: ["Sistema eléctrico automotriz", "Batería y alternador", "Iluminación vehicular"],
    duracion: "10 semanas",
    proyecto: "Mantenimiento del sistema eléctrico del vehículo",
    bibliografia: ["Material académico de Open Knowledge - Sistema Eléctrico Automotriz", "Electricidad y electrónica en vehículos"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-008": {
    prerrequisitos: ["MEC-002 recomendado"],
    objetivos: ["Sistema de escape y emisiones", "Control de emisiones", "Catalizador y escape"],
    competencias: ["Sistema de escape", "Control de emisiones", "Catalizador"],
    duracion: "12 semanas",
    proyecto: "Mantenimiento de sistema de escape y control de emisiones",
    bibliografia: ["Material académico de Open Knowledge - Sistema de Escape", "Control de emisiones y escape vehicular"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-009": {
    prerrequisitos: ["MEC-006 recomendado"],
    objetivos: ["Gestión de taller automotriz", "Operaciones de taller mecánico", "Experiencia del cliente en mecánica"],
    competencias: ["Gestión de taller automotriz", "Operaciones de taller", "Atención al cliente en mecánica"],
    duracion: "12 semanas",
    proyecto: "Plan de gestión de taller automotriz",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Taller Automotriz", "Operaciones y atención en talleres mecánicos"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
  },
  "mec-010": {
    prerrequisitos: ["MEC-007, MEC-008 recomendados"],
    objetivos: ["Vehículos híbridos y eléctricos", "Tecnología de vehículos eléctricos", "Mantenimiento de autos híbridos"],
    competencias: ["Vehículos híbridos y eléctricos", "Tecnología de autos eléctricos", "Mantenimiento de vehículos híbridos"],
    duracion: "12 semanas",
    proyecto: "Estrategia de mantenimiento de vehículos híbridos y eléctricos",
    bibliografia: ["Material académico de Open Knowledge - Vehículos Híbridos y Eléctricos", "Tecnología y mantenimiento de autos eléctricos"],
    departamento: "MEC — Mecánica",
    descripcionDept: "Departamento de Mecánica Automotriz"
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

*Generado automáticamente por Open Knowledge - Generador de Docs MEC*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_MEC-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad MEC");


