// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad EMP
// Genera docs/COURSE_EMP-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-emp.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "emp-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender qué es el emprendimiento", "Validar una idea de negocio", "Crear un modelo de negocio básico"],
    competencias: ["Pensamiento emprendedor", "Validación de ideas", "Modelo de negocio"],
    duracion: "8 semanas",
    proyecto: "Validación de idea de negocio y modelo canvas",
    bibliografia: ["Material académico de Open Knowledge - Emprendimiento y Startups", "El método Lean Startup de Eric Ries"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-002": {
    prerrequisitos: ["EMP-001 recomendado"],
    objetivos: ["Identificar problemas reales", "Entrevistar a clientes potenciales", "Validar el problema antes de construir"],
    competencias: ["Descubrimiento de clientes", "Entrevistas de validación", "Análisis de problemas"],
    duracion: "8 semanas",
    proyecto: "10 entrevistas de clientes y reporte de validación de problema",
    bibliografia: ["Material académico de Open Knowledge - Validación de Ideas", "The Mom Test de Rob Fitzpatrick"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-003": {
    prerrequisitos: ["EMP-002 recomendado"],
    objetivos: ["Crear producto mínimo viable", "Definir características esenciales", "Lanzar MVP al mercado"],
    competencias: ["Desarrollo de MVP", "Priorización de características", "Lanzamiento de producto"],
    duracion: "10 semanas",
    proyecto: "Producto mínimo viable (MVP) y plan de lanzamiento",
    bibliografia: ["Material académico de Open Knowledge - Desarrollo de MVP", "Running Lean de Ash Maurya"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-004": {
    prerrequisitos: ["EMP-003 recomendado"],
    objetivos: ["Encontrar ajuste producto-mercado", "Medir métricas de tracción", "Iterar basado en feedback"],
    competencias: ["Producto-mercado fit", "Métricas de tracción", "Iteración basada en datos"],
    duracion: "10 semanas",
    proyecto: "Estrategia de producto-mercado y métricas de tracción",
    bibliografia: ["Material académico de Open Knowledge - Producto-Mercado", "Traction de Gabriel Weinberg"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-005": {
    prerrequisitos: ["EMP-004 recomendado"],
    objetivos: ["Crear modelo de negocio sostenible", "Definir fuentes de ingresos", "Estructurar costos y operaciones"],
    competencias: ["Modelo de negocio", "Estructura de costos", "Flujos de ingresos"],
    duracion: "10 semanas",
    proyecto: "Modelo de negocio completo y plan financiero inicial",
    bibliografia: ["Material académico de Open Knowledge - Modelo de Negocio", "Business Model Generation de Alexander Osterwalder"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-006": {
    prerrequisitos: ["EMP-005 recomendado"],
    objetivos: ["Construir equipo fundador", "Definir roles y responsabilidades", "Cultura de startup temprana"],
    competencias: ["Construcción de equipos", "Liderazgo fundador", "Cultura organizacional"],
    duracion: "10 semanas",
    proyecto: "Estructura del equipo fundador y plan de cultura",
    bibliografia: ["Material académico de Open Knowledge - Equipo Fundador", "The Founder's Dilemmas de Noam Wasserman"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-007": {
    prerrequisitos: ["EMP-003, EMP-006 recomendados"],
    objetivos: ["Crear deck de presentación para inversionistas", "Definir estrategia de financiación", "Presentar a inversores"],
    competencias: ["Pitch deck", "Financiación de startups", "Presentación a inversionistas"],
    duracion: "12 semanas",
    proyecto: "Pitch deck y estrategia de financiación para inversionistas",
    bibliografia: ["Material académico de Open Knowledge - Financiación de Startups", "The Art of Fundraising para emprendedores"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-008": {
    prerrequisitos: ["EMP-004 recomendado"],
    objetivos: ["Escalar operaciones", "Automatizar procesos", "Gestionar crecimiento acelerado"],
    competencias: ["Escalabilidad", "Operaciones de crecimiento", "Automatización empresarial"],
    duracion: "12 semanas",
    proyecto: "Estrategia de escalamiento y automatización de operaciones",
    bibliografia: ["Material académico de Open Knowledge - Escalamiento", "Scaling Up de Verne Harnish"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-009": {
    prerrequisitos: ["EMP-005 recomendado"],
    objetivos: ["Definir estrategia de crecimiento", "Canales de adquisición", "Crecimiento sostenible a largo plazo"],
    competencias: ["Estrategia de crecimiento", "Adquisición de clientes", "Crecimiento sostenible"],
    duracion: "12 semanas",
    proyecto: "Plan de crecimiento y adquisición de clientes",
    bibliografia: ["Material académico de Open Knowledge - Crecimiento de Startups", "Growth Hacking para emprendedores"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups",
  },
  "emp-010": {
    prerrequisitos: ["EMP-008, EMP-009 recomendados"],
    objetivos: ["Preparar salida o expansión", "Opciones de salida (venta, IPO, fusión)", "Liderazgo de empresa consolidada"],
    competencias: ["Estrategia de salida", "Liderazgo ejecutivo", "Gestión de empresa escalada"],
    duracion: "14 semanas",
    proyecto: "Estrategia de salida o expansión internacional",
    bibliografia: ["Material académico de Open Knowledge - Salida y Expansión", "Exit strategies para startups y scaleups"],
    departamento: "EMP — Emprendimiento",
    descripcionDept: "Departamento de Emprendimiento y Startups"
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

*Generado automáticamente por Open Knowledge - Generador de Docs EMP*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_EMP-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad EMP`);




