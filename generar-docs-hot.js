// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad HOT
// Genera docs/COURSE_HOT-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-hot.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "hot-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender la industria hotelera", "Gestionar operaciones básicas de hotel", "Atender a huéspedes con excelencia"],
    competencias: ["Operaciones hoteleras", "Atención al huésped", "Gestión de recepción"],
    duracion: "8 semanas",
    proyecto: "Plan de operaciones de un hotel boutique",
    bibliografia: ["Material académico de Open Knowledge - Hotelería y Hospitalidad", "Fundamentos de gestión hotelera"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-002": {
    prerrequisitos: ["HOT-001 recomendado"],
    objetivos: ["Gestionar recepción y reservas", "Check-in y check-out eficientes", "Manejo de quejas de huéspedes"],
    competencias: ["Gestión de recepción", "Reservas y check-in", "Servicio al cliente"],
    duracion: "8 semanas",
    proyecto: "Sistema de gestión de recepción hotelera",
    bibliografia: ["Material académico de Open Knowledge - Recepción Hotelera", "Gestión de reservas y atención al huésped"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-003": {
    prerrequisitos: ["HOT-001 recomendado"],
    objetivos: ["Gestión de limpieza y mantenimiento", "Control de inventarios de piso", "Estándares de calidad en habitaciones"],
    competencias: ["Housekeeping", "Control de inventarios", "Estándares de calidad"],
    duracion: "10 semanas",
    proyecto: "Plan de operaciones de housekeeping",
    bibliografia: ["Material académico de Open Knowledge - Housekeeping", "Gestión de limpieza y mantenimiento hotelero"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-004": {
    prerrequisitos: ["HOT-002 recomendado"],
    objetivos: ["Gestión de alimentos y bebidas", "Operaciones de restaurante hotelero", "Control de costos de F&B"],
    competencias: ["Gestión F&B", "Operaciones de restaurante", "Control de costos"],
    duracion: "10 semanas",
    proyecto: "Operaciones de restaurante y bar hotelero",
    bibliografia: ["Material académico de Open Knowledge - F&B Hotelero", "Gestión de alimentos y bebidas en hoteles"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-005": {
    prerrequisitos: ["HOT-002 recomendado"],
    objetivos: ["Planificación de eventos y banquetes", "Coordinación de bodas y conferencias", "Logística de eventos hoteleros"],
    competencias: ["Planificación de eventos", "Coordinación de banquetes", "Logística hotelera"],
    duracion: "10 semanas",
    proyecto: "Plan de evento y banquete hotelero",
    bibliografia: ["Material académico de Open Knowledge - Eventos Hoteleros", "Organización de banquetes y eventos"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-006": {
    prerrequisitos: ["HOT-003 recomendado"],
    objetivos: ["Estándares de calidad hotelera", "Medición de satisfacción del huésped", "Programas de fidelidad"],
    competencias: ["Calidad hotelera", "Satisfacción del huésped", "Programas de fidelidad"],
    duracion: "10 semanas",
    proyecto: "Sistema de gestión de calidad hotelera",
    bibliografia: ["Material académico de Open Knowledge - Calidad Hotelera", "Estándares de servicio hotelero"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-007": {
    prerrequisitos: ["HOT-004 recomendado"],
    objetivos: ["Sistemas PMS y operaciones", "Check-in online y llaves digitales", "Transformación digital hotelera"],
    competencias: ["Sistemas PMS", "Tecnología hotelera", "Transformación digital"],
    duracion: "12 semanas",
    proyecto: "Implementación de PMS hotelero",
    bibliografia: ["Material académico de Open Knowledge - Tecnología Hotelera", "Sistemas de gestión hotelera"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-008": {
    prerrequisitos: ["HOT-005 recomendado"],
    objetivos: ["Prácticas sostenibles en hotelería", "Eficiencia energética y agua", "Certificaciones verdes"],
    competencias: ["Sostenibilidad hotelera", "Gestión ambiental", "Certificaciones verdes"],
    duracion: "12 semanas",
    proyecto: "Plan de sostenibilidad hotelera",
    bibliografia: ["Material académico de Open Knowledge - Sostenibilidad Hotelera", "Prácticas verdes en hotelería"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-009": {
    prerrequisitos: ["HOT-006 recomendado"],
    objetivos: ["Liderazgo en la industria hotelera", "Gestión de equipos multidisciplinarios", "Cultura organizacional hotelera"],
    competencias: ["Liderazgo hotelero", "Gestión de equipos", "Cultura organizacional"],
    duracion: "12 semanas",
    proyecto: "Plan de liderazgo y gestión de equipos",
    bibliografia: ["Material académico de Open Knowledge - Liderazgo Hotelero", "Gestión de equipos en hotelería"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
  },
  "hot-010": {
    prerrequisitos: ["HOT-008, HOT-009 recomendados"],
    objetivos: ["Consultoría hotelera", "Auditorías operativas", "Estrategia de negocio corporativa"],
    competencias: ["Consultoría hotelera", "Auditorías operativas", "Estrategia corporativa"],
    duracion: "14 semanas",
    proyecto: "Proyecto de consultoría hotelera",
    bibliografia: ["Material académico de Open Knowledge - Consultoría Hotelera", "Gestión avanzada de hotelería"],
    departamento: "HOT — Hotelería",
    descripcionDept: "Departamento de Hotelería y Hospitalidad"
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

*Generado automáticamente por Open Knowledge - Generador de Docs HOT*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_HOT-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad HOT");

