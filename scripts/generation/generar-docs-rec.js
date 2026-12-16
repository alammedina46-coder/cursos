// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad REC
// Genera docs/COURSE_REC-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-rec.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "rec-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de RRHH", "Aplicar reclutamiento y selección", "Diseñar programas de capacitación"],
    competencias: ["Gestión del talento humano", "Reclutamiento y selección", "Capacitación y desarrollo"],
    duracion: "8 semanas",
    proyecto: "Diagnóstico del departamento de RRHH",
    bibliografía: ["Noe, R.A. - Fundamentos de la gestión de recursos humanos", "Dessler, G. - Gestión de recursos humanos"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-002": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Diseñar descripciones de puestos", "Aplicar entrevista competencial", "Implementar employer branding"],
    competencias: ["Reclutamiento", "Selección de personal", "Marca empleadora"],
    duracion: "10 semanas",
    proyecto: "Proceso completo de selección para posición crítica",
    bibliografía: ["Gatewood, R.D. - Recursos Humanos en las organizaciones", "Mathis, R.L. - Gestión de Recursos Humanos"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-003": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Analizar necesidades de capacitación", "Diseñar programas de entrenamiento", "Evaluar impacto de capacitación"],
    competencias: ["Capacitación y desarrollo", "Diseño instruccional", "Evaluación de aprendizaje"],
    duracion: "10 semanas",
    proyecto: "Programa de capacitación para líderes",
    bibliografía: ["Noe, R.A. - Entrenamiento y desarrollo de empleados", "Kirkpatrick, D.L. - Evaluating Training Programs"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-004": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Implementar sistemas de evaluación", "Aplicar OKRs y Balance Scorecard", "Dar feedback efectivo"],
    competencias: ["Evaluación de desempeño", "Gestión del desempeño", "Feedback y desarrollo"],
    duracion: "10 semanas",
    proyecto: "Sistema de evaluación de desempeño 360 grados",
    bibliografía: ["Aguinis, H. - Gestión del desempeño", "Cardy, R. - Performance Management"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-005": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Diseñar estructuras salariales", "Aplicar evaluación de puestos", "Gestionar beneficios e incentivos"],
    competencias: ["Compensación y beneficios", "Evaluación de puestos", "Administración de nómina"],
    duracion: "10 semanas",
    proyecto: "Estructura salarial y programa de beneficios",
    bibliografía: ["Milkovich, G.T. - Compensación", "Martocchio, J.J. - Strategic Compensation"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-006": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Aplicar legislación laboral", "Gestionar contratos de trabajo", "Manejar relaciones sindicales"],
    competencias: ["Relaciones laborales", "Legislación laboral", "Negociación colectiva"],
    duracion: "10 semanas",
    proyecto: "Auditoría de cumplimiento laboral",
    bibliografía: ["Byars, L.L. - Gestión de recursos humanos", "Gómez-Mejía, L.R. - Administración de recursos humanos"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-007": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Definir cultura organizacional", "Medir clima laboral", "Aplicar DEI"],
    competencias: ["Cultura organizacional", "Clima laboral", "Diversidad e inclusión"],
    duracion: "10 semanas",
    proyecto: "Programa de cultura y clima organizacional",
    bibliografía: ["Schein, E.H. - Cultura y liderazgo en las organizaciones", "Cameron, K.S. - Diagnosing and Changing Organizational Culture"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-008": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Aplicar modelos de cambio", "Implementar desarrollo organizacional", "Liderar transformación organizacional"],
    competencias: ["Gestión del cambio", "Desarrollo organizacional", "Transformación organizacional"],
    duracion: "12 semanas",
    proyecto: "Plan de gestión del cambio organizacional",
    bibliografía: ["Kotter, J.P. - Liderando el cambio", "Cummings, T.G. - Desarrollo organizacional"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-009": {
    prerrequisitos: ["REC-001 recomendado"],
    objetivos: ["Diseñar programas DEI", "Identificar sesgos inconscientes", "Implementar políticas de inclusión"],
    competencias: ["Diversidad, equidad e inclusión", "Gestión de la diversidad", "Políticas de inclusión"],
    duracion: "12 semanas",
    proyecto: "Programa DEI para organización",
    bibliografía: ["Kalev, A. - Diversity and Inclusion", "Mor Barak, M.E. - Managing Diversity Toward a Globally Inclusive Workplace"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional",
  },
  "rec-010": {
    prerrequisitos: ["REC-002, REC-005 recomendados"],
    objetivos: ["Aplicar People Analytics", "Diseñar estrategia de talento", "Implementar tecnología de RRHH"],
    competencias: ["People Analytics", "Estrategia de talento", "HR Technology"],
    duracion: "14 semanas",
    proyecto: "Panel de métricas de RRHH y estrategia de talento",
    bibliografía: ["Fitz-enz, J. - The ROI of Human Capital", "Marler, J.H. - Strategic Human Resource Management"],
    departamento: "REC — Recursos Humanos",
    descripcionDept: "Departamento de Recursos Humanos y Desarrollo Organizacional"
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

*Generado automáticamente por Open Knowledge - Generador de Docs REC*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_REC-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad REC`);



