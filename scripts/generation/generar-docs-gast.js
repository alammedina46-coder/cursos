// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad GAST
// Genera docs/COURSE_GAST-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-gast.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "gast-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Fundamentos de gastronomía", "Técnicas básicas de cocina", "Seguridad e higiene alimentaria"],
    competencias: ["Cocina básica", "Seguridad alimentaria", "Técnicas culinarias"],
    duracion: "8 semanas",
    proyecto: "Menú básico y técnicas de cocina",
    bibliografia: ["Material académico de Open Knowledge - Gastronomía y Cocina", "Fundamentos de cocina profesional"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-002": {
    prerrequisitos: ["GAST-001 recomendado"],
    objetivos: ["Cocina de diferentes culturas", "Técnicas internacionales", "Adaptación de recetas tradicionales"],
    competencias: ["Cocina internacional", "Técnicas internacionales", "Adaptación de recetas"],
    duracion: "8 semanas",
    proyecto: "Menú internacional de 5 países",
    bibliografia: ["Material académico de Open Knowledge - Cocina Internacional", "Gastronomía mundial"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-003": {
    prerrequisitos: ["GAST-001 recomendado"],
    objetivos: ["Técnicas de repostería y pastelería", "Masas y cremas", "Postres clásicos y contemporáneos"],
    competencias: ["Repostería", "Pastelería", "Técnicas de horneado"],
    duracion: "10 semanas",
    proyecto: "Línea de repostería y pastelería",
    bibliografia: ["Material académico de Open Knowledge - Repostería y Pastelería", "Técnicas de horneado y postres"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-004": {
    prerrequisitos: ["GAST-002 recomendado"],
    objetivos: ["Operaciones de restaurante", "Gestión de salón", "Atención al cliente y control de pedidos"],
    competencias: ["Operaciones de restaurante", "Gestión de salón", "Atención al cliente"],
    duracion: "10 semanas",
    proyecto: "Plan de operaciones de restaurante",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Restaurante", "Operaciones de servicio de mesa"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-005": {
    prerrequisitos: ["GAST-003 recomendado"],
    objetivos: ["Cálculo de costos de alimentos", "Control de inventarios", "Precios de menú y rentabilidad"],
    competencias: ["Control de costos", "Gestión de inventarios", "Precificación de menú"],
    duracion: "10 semanas",
    proyecto: "Sistema de costos y precificación de menú",
    bibliografia: ["Material académico de Open Knowledge - Costos en Cocina", "Gestión de costos alimentarios"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-006": {
    prerrequisitos: ["GAST-004 recomendado"],
    objetivos: ["Diseño de menús", "Creación de cartas", "Equilibrio de oferta gastronómica"],
    competencias: ["Diseño de menús", "Creación de cartas", "Presentación de platos"],
    duracion: "12 semanas",
    proyecto: "Diseño de menú y carta de restaurante",
    bibliografia: ["Material académico de Open Knowledge - Menú y Carta", "Diseño de oferta gastronómica"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-007": {
    prerrequisitos: ["GAST-005 recomendado"],
    objetivos: ["Cocina saludable y nutrición", "Dietas especiales", "Ingredientes orgánicos"],
    competencias: ["Cocina saludable", "Nutrición", "Dietas especiales"],
    duracion: "12 semanas",
    proyecto: "Menú saludable y nutricionalmente balanceado",
    bibliografia: ["Material académico de Open Knowledge - Cocina Saludable", "Nutrición y cocina saludable"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-008": {
    prerrequisitos: ["GAST-006 recomendado"],
    objetivos: ["Técnicas de coctelería", "Destilados y licores", "Operación de barra de bar"],
    competencias: ["Coctelería", "Destilados", "Operación de barra"],
    duracion: "12 semanas",
    proyecto: "Carta de coctelería y operación de bar",
    bibliografia: ["Material académico de Open Knowledge - Barra y Coctelería", "Técnicas de coctelería clásica y moderna"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-009": {
    prerrequisitos: ["GAST-007 recomendado"],
    objetivos: ["Operaciones de catering", "Eventos gastronómicos", "Logística de servicio externo"],
    competencias: ["Catering", "Eventos gastronómicos", "Logística de servicio"],
    duracion: "12 semanas",
    proyecto: "Plan de catering y eventos gastronómicos",
    bibliografia: ["Material académico de Open Knowledge - Catering y Eventos", "Operaciones de catering y eventos"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
  },
  "gast-010": {
    prerrequisitos: ["GAST-008, GAST-009 recomendados"],
    objetivos: ["Gestión de operaciones gastronómicas", "Cadenas de restaurantes", "Control de calidad y rentabilidad"],
    competencias: ["Gestión de operaciones", "Cadenas de restaurantes", "Control de calidad"],
    duracion: "14 semanas",
    proyecto: "Estrategia de gestión de operaciones gastronómicas",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Operaciones Gastronómicas", "Gestión avanzada de operaciones gastronómicas"],
    departamento: "GAST — Gastronomía",
    descripcionDept: "Departamento de Gastronomía y Cocina"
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

*Generado automáticamente por Open Knowledge - Generador de Docs GAST*
`;

}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_GAST-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log("\nGenerados " + cursos.length + " docs para Facultad GAST");


