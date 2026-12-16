// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad JOY
// Genera docs/COURSE_JOY-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-joy.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "joy-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de joyería", "Técnicas básicas de orfebrería", "Materiales y metales preciosos"],
    competencias: ["Joyería básica", "Orfebrería", "Materiales preciosos"],
    duracion: "8 semanas",
    proyecto: "Pieza de joyería básica",
    bibliografia: ["Material académico de Open Knowledge - Joyería y Orfebrería", "Fundamentos de joyería profesional"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-002": {
    prerrequisitos: ["JOY-001 recomendado"],
    objetivos: ["Técnicas de soldadura", "Unión de metales", "Soldadura en joyería"],
    competencias: ["Soldadura de metales", "Unión de piezas", "Técnicas de soldadura en joyería"],
    duracion: "8 semanas",
    proyecto: "Pieza unida por soldadura",
    bibliografia: ["Material académico de Open Knowledge - Soldadura en Joyería", "Técnicas de soldadura para metales preciosos"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-003": {
    prerrequisitos: ["JOY-001 recomendado"],
    objetivos: ["Engaste de piedras", "Colocación de gemas", "Técnicas de engaste"],
    competencias: ["Engaste de piedras", "Colocación de gemas", "Técnicas de engaste"],
    duracion: "10 semanas",
    proyecto: "Joya con piedra engastada",
    bibliografia: ["Material académico de Open Knowledge - Engaste de Piedras", "Técnicas de engaste y colocación de gemas"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-004": {
    prerrequisitos: ["JOY-002 recomendado"],
    objetivos: ["Fundición de metales", "Moldeo y fundición", "Reproducción de piezas"],
    competencias: ["Fundición de metales", "Moldeo en joyería", "Reproducción de piezas"],
    duracion: "10 semanas",
    proyecto: "Pieza fundida y reproducida",
    bibliografia: ["Material académico de Open Knowledge - Fundición de Metales", "Moldeo y fundición en joyería"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-005": {
    prerrequisitos: ["JOY-003 recomendado"],
    objetivos: ["Diseño de joyas", "Dibujo de joyería", "Creación de diseños originales"],
    competencias: ["Diseño de joyas", "Dibujo de joyería", "Diseño original de piezas"],
    duracion: "10 semanas",
    proyecto: "Colección de diseños de joyería",
    bibliografia: ["Material académico de Open Knowledge - Diseño de Joyas", "Dibujo y creación de diseños de joyería"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-006": {
    prerrequisitos: ["JOY-004, JOY-005 recomendados"],
    objetivos: ["Gestión de taller de joyería", "Operaciones de taller", "Experiencia del cliente en joyería"],
    competencias: ["Gestión de taller de joyería", "Operaciones de taller", "Atención al cliente en joyería"],
    duracion: "12 semanas",
    proyecto: "Plan de gestión de taller de joyería",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Taller de Joyería", "Operaciones y atención en talleres de joyería"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-007": {
    prerrequisitos: ["JOY-001 recomendado"],
    objetivos: ["Joyería contemporánea", "Diseño moderno de joyas", "Tendencias en joyería"],
    competencias: ["Joyería contemporánea", "Diseño moderno", "Tendencias en joyería"],
    duracion: "10 semanas",
    proyecto: "Colección de joyería contemporánea",
    bibliografia: ["Material académico de Open Knowledge - Joyería Contemporánea", "Diseño moderno y tendencias en joyería"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-008": {
    prerrequisitos: ["JOY-002 recomendado"],
    objetivos: ["Reparación de joyas", "Restauración de piezas", "Mantenimiento de joyería"],
    competencias: ["Reparación de joyas", "Restauración de piezas", "Mantenimiento de joyería"],
    duracion: "12 semanas",
    proyecto: "Servicio de reparación y restauración de joyas",
    bibliografia: ["Material académico de Open Knowledge - Reparación de Joyas", "Restauración y mantenimiento de joyería"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-009": {
    prerrequisitos: ["JOY-006 recomendado"],
    objetivos: ["Gestión de redes de talleres de joyería", "Franquicias de joyería", "Estrategia corporativa en joyería"],
    competencias: ["Gestión de redes de talleres", "Franquicias de joyería", "Estrategia corporativa"],
    duracion: "12 semanas",
    proyecto: "Estrategia de expansión de cadena de talleres de joyería",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Cadenas de Joyería", "Estrategia corporativa en joyería"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
  },
  "joy-010": {
    prerrequisitos: ["JOY-005, JOY-007 recomendados"],
    objetivos: ["Joyería sostenible", "Metales reciclados", "Joyería ética y responsable"],
    competencias: ["Joyería sostenible", "Metales reciclados", "Joyería ética"],
    duracion: "12 semanas",
    proyecto: "Estrategia de joyería sostenible y metales reciclados",
    bibliografia: ["Material académico de Open Knowledge - Joyería Sostenible", "Metales reciclados y joyería ética"],
    departamento: "JOY — Joyería",
    descripcionDept: "Departamento de Joyería y Orfebrería"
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

*Generado automáticamente por Open Knowledge - Generador de Docs JOY*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_JOY-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad JOY");


