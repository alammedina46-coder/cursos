// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad FNE
// Genera docs/COURSE_FNE-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-fne.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "fne-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Gestionar finanzas personales", "Crear presupuesto y ahorrar", "Entender conceptos básicos de dinero"],
    competencias: ["Presupuesto personal", "Ahorro e inversión básica", "Gestión de finanzas personales"],
    duracion: "8 semanas",
    proyecto: "Presupuesto personal y plan de ahorro",
    bibliografia: ["Material académico de Open Knowledge - Finanzas para Emprendedores", "Finanzas personales para emprendedores"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-002": {
    prerrequisitos: ["FNE-001 recomendado"],
    objetivos: ["Separar finanzas personales y del negocio", "Crear presupuesto empresarial", "Gestionar flujo de caja"],
    competencias: ["Finanzas del emprendedor", "Presupuesto empresarial", "Flujo de caja"],
    duracion: "8 semanas",
    proyecto: "Presupuesto empresarial y gestión de flujo de caja",
    bibliografia: ["Material académico de Open Knowledge - Finanzas del Emprendedor", "Gestión financiera para nuevos negocios"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-003": {
    prerrequisitos: ["FNE-002 recomendado"],
    objetivos: ["Estados financieros básicos", "Estado de resultados y balance", "Analizar salud financiera"],
    competencias: ["Estados financieros", "Análisis de resultados", "Salud financiera del negocio"],
    duracion: "10 semanas",
    proyecto: "Estados financieros y análisis de salud financiera",
    bibliografia: ["Material académico de Open Knowledge - Estados Financieros", "Contabilidad y finanzas para emprendedores"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-004": {
    prerrequisitos: ["FNE-003 recomendado"],
    objetivos: ["Buscar financiamiento", "Tipos de capital para startups", "Presentar a inversionistas"],
    competencias: ["Financiamiento de startups", "Tipos de capital", "Presentación financiera a inversionistas"],
    duracion: "10 semanas",
    proyecto: "Estrategia de financiamimiento y pitch financiero",
    bibliografia: ["Material académico de Open Knowledge - Financiamiento", "Fuentes de capital para emprendimientos"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-005": {
    prerrequisitos: ["FNE-004 recomendado"],
    objetivos: ["Gestionar inversiones del negocio", "Invertir excedentes", "Diversificar inversiones"],
    competencias: ["Inversión empresarial", "Gestión de excedentes", "Diversificación de inversiones"],
    duracion: "10 semanas",
    proyecto: "Estrategia de inversión y gestión de excedentes",
    bibliografia: ["Material académico de Open Knowledge - Inversión Empresarial", "Inversión y gestión de capital para emprendedores"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-006": {
    prerrequisitos: ["FNE-005 recomendado"],
    objetivos: ["Gestionar deuda empresarial", "Préstamos y crédito", "Reducir costos financieros"],
    competencias: ["Gestión de deuda", "Crédito empresarial", "Reducción de costos financieros"],
    duracion: "10 semanas",
    proyecto: "Plan de gestión de deuda y crédito empresarial",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Deuda", "Crédito y endeudamiento para emprendedores"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-007": {
    prerrequisitos: ["FNE-003, FNE-006 recomendados"],
    objetivos: ["Impuestos para emprendedores", "Obligaciones fiscales", "Planificación tributaria"],
    competencias: ["Impuestos empresariales", "Obligaciones fiscales", "Planificación tributaria"],
    duracion: "12 semanas",
    proyecto: "Plan de impuestos y planificación tributaria",
    bibliografia: ["Material académico de Open Knowledge - Impuestos para Emprendedores", "Tributación para pequeños negocios"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-008": {
    prerrequisitos: ["FNE-004 recomendado"],
    objetivos: ["Métricas financieras clave", "KPIs de finanzas", "Tomar decisiones financieras basadas en datos"],
    competencias: ["Métricas financieras", "KPIs financieros", "Decisiones basadas en datos"],
    duracion: "10 semanas",
    proyecto: "Dashboard de métricas financieras y toma de decisiones",
    bibliografia: ["Material académico de Open Knowledge - Métricas Financieras", "Indicadores clave de desempeño financiero"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-009": {
    prerrequisitos: ["FNE-007 recomendado"],
    objetivos: ["Planificación financiera a largo plazo", "Proyecciones financieras", "Plan financiero anual"],
    competencias: ["Planificación financiera", "Proyecciones financieras", "Plan financiero anual"],
    duracion: "12 semanas",
    proyecto: "Plan financiero anual y proyecciones a largo plazo",
    bibliografia: ["Material académico de Open Knowledge - Planificación Financiera", "Planificación financiera estratégica para emprendedores"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores",
  },
  "fne-010": {
    prerrequisitos: ["FNE-008, FNE-009 recomendados"],
    objetivos: ["Gestión financiera avanzada", "Finanzas corporativas para emprendedores", "Liderazgo financiero"],
    competencias: ["Gestión financiera avanzada", "Finanzas corporativas", "Liderazgo financiero"],
    duracion: "12 semanas",
    proyecto: "Estrategia de gestión financiera avanzada y liderazgo",
    bibliografia: ["Material académico de Open Knowledge - Gestión Financiera Avanzada", "Liderazgo financiero para emprendedores"],
    departamento: "FNE — Finanzas",
    descripcionDept: "Departamento de Finanzas para Emprendedores"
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

*Generado automáticamente por Open Knowledge - Generador de Docs FNE*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_FNE-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad FNE`);




