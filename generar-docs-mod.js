// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad MOD
// Genera docs/COURSE_MOD-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-mod.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "mod-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de moda y diseño", "Historia de la moda", "Proceso de diseño de moda"],
    competencias: ["Diseño de moda", "Historia de la moda", "Proceso creativo de moda"],
    duracion: "8 semanas",
    proyecto: "Colección cápsula de diseño de moda",
    bibliografia: ["Material académico de Open Knowledge - Moda y Diseño de Moda", "Historia y fundamentos del diseño de moda"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-002": {
    prerrequisitos: ["MOD-001 recomendado"],
    objetivos: ["Dibujo de moda y ilustración", "Croquis de moda", "Representación de prendas"],
    competencias: ["Ilustración de moda", "Croquis de moda", "Dibujo de prendas"],
    duracion: "8 semanas",
    proyecto: "Portafolio de ilustración de moda",
    bibliografia: ["Material académico de Open Knowledge - Ilustración de Moda", "Dibujo y representación de moda"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-003": {
    prerrequisitos: ["MOD-001 recomendado"],
    objetivos: ["Conocimiento de telas y materiales", "Textiles para moda", "Selección de materiales"],
    competencias: ["Conocimiento de telas", "Textiles para moda", "Selección de materiales"],
    duracion: "10 semanas",
    proyecto: "Catálogo de materiales textiles para moda",
    bibliografia: ["Material académico de Open Knowledge - Textiles para Moda", "Conocimiento de telas y materiales"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-004": {
    prerrequisitos: ["MOD-002 recomendado"],
    objetivos: ["Confección de prendas", "Técnicas de costura", "Construcción de prendas"],
    competencias: ["Confección de prendas", "Técnicas de costura", "Construcción de moda"],
    duracion: "10 semanas",
    proyecto: "Prenda confeccionada desde el diseño",
    bibliografia: ["Material académico de Open Knowledge - Confección de Moda", "Técnicas de costura y confección"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-005": {
    prerrequisitos: ["MOD-003 recomendado"],
    objetivos: ["Patronaje y modelado", "Creación de patrones", "Ajuste y gradación de tallas"],
    competencias: ["Patronaje", "Modelado de prendas", "Ajuste de tallas"],
    duracion: "10 semanas",
    proyecto: "Sistema de patronaje y modelado",
    bibliografia: ["Material académico de Open Knowledge - Patronaje de Moda", "Creación de patrones y modelado"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-006": {
    prerrequisitos: ["MOD-004, MOD-005 recomendados"],
    objetivos: ["Desarrollo de colección", "Lanzamiento de colección de moda", "Desfile de moda"],
    competencias: ["Desarrollo de colección", "Lanzamiento de moda", "Desfile de moda"],
    duracion: "12 semanas",
    proyecto: "Colección de moda completa y desfile",
    bibliografia: ["Material académico de Open Knowledge - Desarrollo de Colección", "Lanzamiento de colecciones de moda"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-007": {
    prerrequisitos: ["MOD-001 recomendado"],
    objetivos: ["Historia de la moda", "Tendencias y ciclos de moda", "Moda a través del tiempo"],
    competencias: ["Historia de la moda", "Análisis de tendencias", "Ciclos de moda"],
    duracion: "10 semanas",
    proyecto: "Análisis histórico de tendencias de moda",
    bibliografia: ["Material académico de Open Knowledge - Historia de la Moda", "Tendencias y evolución de la moda"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-008": {
    prerrequisitos: ["MOD-002 recomendado"],
    objetivos: ["Diseño digital de moda", "Software de diseño de moda", "Muestras digitales"],
    competencias: ["Diseño digital de moda", "Software de diseño", "Muestras digitales"],
    duracion: "12 semanas",
    proyecto: "Colección diseñada digitalmente",
    bibliografia: ["Material académico de Open Knowledge - Diseño Digital de Moda", "Herramientas digitales para diseño de moda"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-009": {
    prerrequisitos: ["MOD-006 recomendado"],
    objetivos: ["Marketing de moda", "Comunicación de marca de moda", "Estrategias de venta en moda"],
    competencias: ["Marketing de moda", "Comunicación de marca", "Estrategias de venta en moda"],
    duracion: "12 semanas",
    proyecto: "Estrategia de marketing para marca de moda",
    bibliografia: ["Material académico de Open Knowledge - Marketing de Moda", "Comunicación y venta en la industria de la moda"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
  },
  "mod-010": {
    prerrequisitos: ["MOD-007, MOD-008 recomendados"],
    objetivos: ["Moda sostenible", "Eco-moda", "Moda ética y responsable"],
    competencias: ["Moda sostenible", "Eco-moda", "Moda ética y responsable"],
    duracion: "12 semanas",
    proyecto: "Estrategia de moda sostenible y eco-moda",
    bibliografia: ["Material académico de Open Knowledge - Moda Sostenible", "Eco-moda y moda ética"],
    departamento: "MOD — Moda",
    descripcionDept: "Departamento de Moda y Diseño de Moda"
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

*Generado automáticamente por Open Knowledge - Generador de Docs MOD*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_MOD-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad MOD");


