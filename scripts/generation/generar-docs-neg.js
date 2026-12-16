// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad NEG
// Genera docs/COURSE_NEG-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-neg.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "neg-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender fundamentos de negocios", "Crear plan de negocio básico", "Gestionar una pequeña empresa"],
    competencias: ["Gestión empresarial", "Planificación de negocios", "Administración de operaciones"],
    duracion: "8 semanas",
    proyecto: "Plan de negocio para emprendimiento",
    bibliografia: ["Material académico de Open Knowledge - Negocios y Gestión", "Administración de pequeñas empresas"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-002": {
    prerrequisitos: ["NEG-001 recomendado"],
    objetivos: ["Crear plan operativo", "Gestionar procesos diarios", "Optimizar operaciones del negocio"],
    competencias: ["Planificación operativa", "Gestión de procesos", "Operaciones empresariales"],
    duracion: "8 semanas",
    proyecto: "Plan operativo y gestión de procesos del negocio",
    bibliografia: ["Material académico de Open Knowledge - Operaciones", "Gestión de operaciones para emprendedores"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-003": {
    prerrequisitos: ["NEG-001 recomendado"],
    objetivos: ["Estrategia competitiva", "Análisis de mercado", "Posicionamiento competitivo"],
    competencias: ["Estrategia empresarial", "Análisis competitivo", "Posicionamiento en el mercado"],
    duracion: "10 semanas",
    proyecto: "Estrategia competitiva y análisis de mercado",
    bibliografia: ["Material académico de Open Knowledge - Estrategia de Negocios", "Estrategia competitiva de Michael Porter"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-004": {
    prerrequisitos: ["NEG-003 recomendado"],
    objetivos: ["Gestionar equipo de trabajo", "Liderazgo en el negocio", "Cultura organizacional"],
    competencias: ["Gestión de personas", "Liderazgo empresarial", "Cultura organizacional"],
    duracion: "10 semanas",
    proyecto: "Plan de gestión de equipos y cultura organizacional",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Equipos", "Liderazgo y cultura en empresas"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-005": {
    prerrequisitos: ["NEG-002 recomendado"],
    objetivos: ["Gestión de proveedores", "Cadena de suministro", "Logística del negocio"],
    competencias: ["Gestión de proveedores", "Cadena de suministro", "Logística empresarial"],
    duracion: "10 semanas",
    proyecto: "Estrategia de proveedores y cadena de suministro",
    bibliografia: ["Material académico de Open Knowledge - Proveedores y Logística", "Gestión de la cadena de suministro"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-006": {
    prerrequisitos: ["NEG-004 recomendado"],
    objetivos: ["Gestión de calidad", "Mejorar productos y servicios", "Satisfacción del cliente"],
    competencias: ["Gestión de calidad", "Mejoramiento continuo", "Experiencia del cliente"],
    duracion: "10 semanas",
    proyecto: "Sistema de gestión de calidad y experiencia del cliente",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Calidad", "Calidad total y satisfacción del cliente"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-007": {
    prerrequisitos: ["NEG-005, NEG-006 recomendados"],
    objetivos: ["Expansión del negocio", "Abrir nuevas sedes o mercados", "Escalamiento operativo"],
    competencias: ["Expansión empresarial", "Nuevos mercados", "Escalamiento de operaciones"],
    duracion: "12 semanas",
    proyecto: "Plan de expansión y apertura de nuevos mercados",
    bibliografia: ["Material académico de Open Knowledge - Expansión de Negocios", "Escalamiento de empresas y nuevos mercados"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-008": {
    prerrequisitos: ["NEG-001 recomendado"],
    objetivos: ["Gestión de riesgos empresariales", "Plan de continuidad", "Protección del negocio"],
    competencias: ["Gestión de riesgos", "Continuidad del negocio", "Protección empresarial"],
    duracion: "10 semanas",
    proyecto: "Plan de gestión de riesgos y continuidad del negocio",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Riesgos", "Riesgos empresariales y continuidad"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-009": {
    prerrequisitos: ["NEG-002 recomendado"],
    objetivos: ["Innovación en el negocio", "Nuevos productos y servicios", "Modelos de negocio innovadores"],
    competencias: ["Innovación empresarial", "Desarrollo de nuevos productos", "Innovación de modelo de negocio"],
    duracion: "12 semanas",
    proyecto: "Estrategia de innovación y nuevos productos",
    bibliografia: ["Material académico de Open Knowledge - Innovación de Negocios", "Innovación disruptiva para empresas"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora",
  },
  "neg-010": {
    prerrequisitos: ["NEG-007, NEG-009 recomendados"],
    objetivos: ["Gestión estratégica avanzada", "Liderazgo de empresa consolidada", "Toma de decisiones ejecutivas"],
    competencias: ["Gestión estratégica", "Liderazgo ejecutivo", "Toma de decisiones empresariales"],
    duracion: "12 semanas",
    proyecto: "Plan estratégico y liderazgo de empresa consolidada",
    bibliografia: ["Material académico de Open Knowledge - Gestión Estratégica", "Liderazgo ejecutivo y gestión de empresas"],
    departamento: "NEG — Negocios",
    descripcionDept: "Departamento de Negocios y Gestión Emprendedora"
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

*Generado automáticamente por Open Knowledge - Generador de Docs NEG*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_NEG-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad NEG`);




