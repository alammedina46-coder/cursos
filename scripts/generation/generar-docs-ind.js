// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad IND
// Genera docs/COURSE_IND-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-ind.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "ind-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de ingeniería industrial", "Optimizar procesos", "Aplicar conceptos de calidad y seguridad"],
    competencias: ["Ingeniería industrial básica", "Optimización de procesos", "Gestión de operaciones"],
    duracion: "8 semanas",
    proyecto: "Diagnóstico de mejora de procesos en una empresa",
    bibliografia: ["Chase, R.B. - Operations Management", "Heizer, J. - Operations Management"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-002": {
    prerrequisitos: ["IND-001 recomendado"],
    objetivos: ["Implementar ISO 9001", "Aplicar control estadístico de procesos", "Implementar Six Sigma"],
    competencias: ["Gestión de calidad", "ISO 9001", "Seis Sigma"],
    duracion: "10 semanas",
    proyecto: "Sistema de gestión de calidad ISO 9001",
    bibliografia: ["Evans, J.R. - Managing for Quality and Performance Excellence", "Oakland, J.S. - Oakland on Quality Management"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-003": {
    prerrequisitos: ["MAT-CAL-001 recomendado"],
    objetivos: ["Formular modelos matemáticos", "Aplicar programación lineal", "Resolver problemas de redes"],
    competencias: ["Modelado matemático", "Optimización", "Toma de decisiones"],
    duracion: "10 semanas",
    proyecto: "Modelo de optimización de producción",
    bibliografia: ["Taha, H.A. - Investigación de Operaciones", "Hillier, F.S. - Introduction to Operations Research"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-004": {
    prerrequisitos: ["IND-001 recomendado"],
    objetivos: ["Aplicar ergonomía", "Implementar seguridad industrial", "Gestionar emergencias"],
    competencias: ["Ergonomía", "Seguridad industrial", "Prevención de riesgos"],
    duracion: "10 semanas",
    proyecto: "Evaluación ergonómica y de seguridad en puesto de trabajo",
    bibliografia: ["Merry, R.J. - Introduction to Ergonomics", "Goetsch, D.L. - Construction Safety and Health"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-005": {
    prerrequisitos: ["IND-001 recomendado"],
    objetivos: ["Planificar producción", "Implementar MRP", "Aplicar Lean manufacturing"],
    competencias: ["Planeamiento de producción", "MRP y ERP", "Lean manufacturing"],
    duracion: "10 semanas",
    proyecto: "Plan maestro de producción y control de inventarios",
    bibliografia: ["Orlicky, J. - MRP II: Evolution and Beyond", "Womack, J.P. - The Machine That Changed the World"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-006": {
    prerrequisitos: ["IND-001 recomendado"],
    objetivos: ["Implementar mantenimiento preventivo", "Aplicar RCM", "Gestionar paradas de planta"],
    competencias: ["Mantenimiento industrial", "Gestión de activos", "Confiabilidad"],
    duracion: "10 semanas",
    proyecto: "Plan de mantenimiento para planta industrial",
    bibliografia: ["Moubray, J. - Reliability-Centered Maintenance", "Wilson, A.D. - Maintenance Planning and Control"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-007": {
    prerrequisitos: ["IND-001, LOG-001 recomendados"],
    objetivos: ["Gestionar logística interna", "Aplicar kanban en producción", "Integrar logística con supply chain"],
    competencias: ["Logística de producción", "Manejo de materiales", "Abastecimiento"],
    duracion: "10 semanas",
    proyecto: "Sistema kanban para línea de producción",
    bibliografia: ["Ohno, T. - Toyota Production System", "Monden, Y. - Toyota Production System"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-008": {
    prerrequisitos: ["IND-001 recomendado"],
    objetivos: ["Aplicar PMBOK", "Gestionar proyectos industriales", "Controlar tiempo y costo"],
    competencias: ["Gestión de proyectos", "PMBOK", "Control de proyectos"],
    duracion: "12 semanas",
    proyecto: "Plan de proyecto para planta de manufactura",
    bibliografia: ["PMI - PMBOK Guide", "Meredith, J.R. - Project Management in Practice"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-009": {
    prerrequisitos: ["IND-001 recomendado"],
    objetivos: ["Aplicar pensamiento sistémico", "Simular eventos discretos", "Validar modelos de simulación"],
    competencias: ["Ingeniería de sistemas", "Simulación de eventos discretos", "Modelado de sistemas"],
    duracion: "12 semanas",
    proyecto: "Modelo de simulación de línea de producción",
    bibliografia: ["Banks, J. - Discrete-Event System Simulation", "Checkland, P. - Systems Thinking"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones",
  },
  "ind-010": {
    prerrequisitos: ["IND-002, IND-005 recomendados"],
    objetivos: ["Aplicar Lean Six Sigma", "Implementar 5S", "Liderar excelencia operacional"],
    competencias: ["Lean Six Sigma", "Mejora continua", "Excelencia operacional"],
    duracion: "14 semanas",
    proyecto: "Programa de mejora continua en planta",
    bibliografia: ["Liker, J.K. - The Toyota Way", "Pande, P.S. - The Six Sigma Way"],
    departamento: "IND — Ingeniería Industrial",
    descripcionDept: "Departamento de Ingeniería Industrial y Operaciones"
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

*Generado automáticamente por Open Knowledge - Generador de Docs IND*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_IND-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad IND`);



