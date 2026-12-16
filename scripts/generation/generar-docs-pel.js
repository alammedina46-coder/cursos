// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad PEL
// Genera docs/COURSE_PEL-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-pel.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "pel-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de peluquería", "Técnicas básicas de corte", "Higiene y seguridad en peluquería"],
    competencias: ["Peluquería básica", "Técnicas de corte", "Higiene y seguridad"],
    duracion: "8 semanas",
    proyecto: "Servicios básicos de peluquería",
    bibliografia: ["Material académico de Open Knowledge - Peluquería y Estética", "Fundamentos de peluquería profesional"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-002": {
    prerrequisitos: ["PEL-001 recomendado"],
    objetivos: ["Técnicas de coloración", "Tintes y decoloración", "Colorimetría capilar"],
    competencias: ["Coloración capilar", "Tintes y decoloración", "Colorimetría"],
    duracion: "8 semanas",
    proyecto: "Técnicas de coloración capilar",
    bibliografia: ["Material académico de Open Knowledge - Coloración Capilar", "Técnicas de tinte y colorimetría"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-003": {
    prerrequisitos: ["PEL-001 recomendado"],
    objetivos: ["Peinados y recogidos", "Estilismo capilar", "Peinados para eventos"],
    competencias: ["Peinados", "Estilismo capilar", "Peinados para eventos"],
    duracion: "10 semanas",
    proyecto: "Catálogo de peinados y recogidos",
    bibliografia: ["Material académico de Open Knowledge - Peinados y Estilismo", "Peinados y recogidos para eventos"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-004": {
    prerrequisitos: ["PEL-002 recomendado"],
    objetivos: ["Tratamientos capilares", "Cuidado del cabello", "Tratamientos de queratina y más"],
    competencias: ["Tratamientos capilares", "Cuidado del cabello", "Tratamientos de queratina"],
    duracion: "10 semanas",
    proyecto: "Programa de tratamientos capilares",
    bibliografia: ["Material académico de Open Knowledge - Tratamientos Capilares", "Cuidado y tratamientos del cabello"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-005": {
    prerrequisitos: ["PEL-003 recomendado"],
    objetivos: ["Maquillaje profesional", "Técnicas de maquillaje", "Maquillaje para eventos"],
    competencias: ["Maquillaje profesional", "Técnicas de maquillaje", "Maquillaje para eventos"],
    duracion: "10 semanas",
    proyecto: "Portafolio de maquillaje profesional",
    bibliografia: ["Material académico de Open Knowledge - Maquillaje Profesional", "Técnicas de maquillaje para eventos"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-006": {
    prerrequisitos: ["PEL-004, PEL-005 recomendados"],
    objetivos: ["Gestión de salón de belleza", "Operaciones de salón", "Experiencia del cliente en estética"],
    competencias: ["Gestión de salón de belleza", "Operaciones de salón", "Experiencia del cliente"],
    duracion: "12 semanas",
    proyecto: "Plan de gestión de salón de belleza",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Salón de Belleza", "Operaciones y experiencia en salones de estética"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-007": {
    prerrequisitos: ["PEL-001 recomendado"],
    objetivos: ["Estética facial", "Tratamientos de piel", "Cuidado facial"],
    competencias: ["Estética facial", "Tratamientos de piel", "Cuidado facial"],
    duracion: "10 semanas",
    proyecto: "Programa de tratamientos faciales",
    bibliografia: ["Material académico de Open Knowledge - Estética Facial", "Tratamientos de piel y cuidado facial"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-008": {
    prerrequisitos: ["PEL-002 recomendado"],
    objetivos: ["Extensiones y postizos", "Técnicas de extensiones capilares", "Postizos y pelucas"],
    competencias: ["Extensiones capilares", "Postizos", "Técnicas de colocación de extensiones"],
    duracion: "12 semanas",
    proyecto: "Servicio de extensiones y postizos capilares",
    bibliografia: ["Material académico de Open Knowledge - Extensiones Capilares", "Técnicas de extensiones y postizos"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-009": {
    prerrequisitos: ["PEL-006 recomendado"],
    objetivos: ["Gestión de redes de salones de belleza", "Franquicias de estética", "Estrategia corporativa en belleza"],
    competencias: ["Gestión de redes de salones", "Franquicias de estética", "Estrategia corporativa"],
    duracion: "12 semanas",
    proyecto: "Estrategia de expansión de cadena de salones de belleza",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Cadenas de Belleza", "Estrategia corporativa en salones de estética"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
  },
  "pel-010": {
    prerrequisitos: ["PEL-005, PEL-007 recomendados"],
    objetivos: ["Belleza sostenible", "Productos naturales y orgánicos", "Estética ecológica y responsable"],
    competencias: ["Belleza sostenible", "Productos naturales y orgánicos", "Estética ecológica"],
    duracion: "12 semanas",
    proyecto: "Estrategia de belleza sostenible y productos naturales",
    bibliografia: ["Material académico de Open Knowledge - Belleza Sostenible", "Cosmética natural y estética ecológica"],
    departamento: "PEL — Peluquería",
    descripcionDept: "Departamento de Peluquería y Estética"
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

*Generado automáticamente por Open Knowledge - Generador de Docs PEL*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_PEL-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad PEL");


