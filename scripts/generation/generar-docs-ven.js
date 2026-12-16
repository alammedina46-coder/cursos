// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad VEN
// Genera docs/COURSE_VEN-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-ven.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "ven-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender el proceso de ventas", "Identificar clientes potenciales", "Realizar la primera venta"],
    competencias: ["Prospección", "Presentación de ventas", "Cierre de acuerdos"],
    duracion: "8 semanas",
    proyecto: "Plan de ventas y estrategia de prospección",
    bibliografia: ["Material académico de Open Knowledge - Ventas y Negociación", "Fundamentos de ventas profesionales"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-002": {
    prerrequisitos: ["VEN-001 recomendado"],
    objetivos: ["Generar leads cualificados", "Usar técnicas de prospección", "Calificar oportunidades"],
    competencias: ["Generación de leads", "Prospección efectiva", "Calificación de prospectos"],
    duracion: "8 semanas",
    proyecto: "Sistema de prospección y generación de leads",
    bibliografia: ["Material académico de Open Knowledge - Prospección", "Técnicas de generación de clientes potenciales"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-003": {
    prerrequisitos: ["VEN-001 recomendado"],
    objetivos: ["Construir relaciones con clientes", "Entender necesidades del comprador", "Crear confianza comercial"],
    competencias: ["Relaciones con clientes", "Entrevista de necesidades", "Construcción de confianza"],
    duracion: "8 semanas",
    proyecto: "Estrategia de relación con clientes y embudo de ventas",
    bibliografia: ["Material académico de Open Knowledge - Relación con Clientes", "Venta consultiva y relaciones comerciales"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-004": {
    prerrequisitos: ["VEN-003 recomendado"],
    objetivos: ["Presentar productos efectivamente", "Demostrar valor al cliente", "Manejar objeciones comunes"],
    competencias: ["Presentación de productos", "Demostración de valor", "Manejo de objeciones"],
    duracion: "10 semanas",
    proyecto: "Presentación de ventas y guion de demostración",
    bibliografia: ["Material académico de Open Knowledge - Presentación de Ventas", "Técnicas de demostración y cierre"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-005": {
    prerrequisitos: ["VEN-004 recomendado"],
    objetivos: ["Cerrar ventas con confianza", "Usar técnicas de cierre", "Obtener el sí del cliente"],
    competencias: ["Técnicas de cierre", "Negociación de términos", "Firma de acuerdos"],
    duracion: "10 semanas",
    proyecto: "Sistema de cierre de ventas y técnicas de conversión",
    bibliografia: ["Material académico de Open Knowledge - Cierre de Ventas", "Métodos de cierre y conversión comercial"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-006": {
    prerrequisitos: ["VEN-001, VEN-005 recomendados"],
    objetivos: ["Crear embudo de ventas", "Automatizar el proceso comercial", "Medir conversión de ventas"],
    competencias: ["Diseño de embudo", "Automatización comercial", "Métricas de conversión"],
    duracion: "12 semanas",
    proyecto: "Embudo de ventas automatizado con métricas",
    bibliografia: ["Material académico de Open Knowledge - Embudo de Ventas", "Automatización del proceso comercial"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-007": {
    prerrequisitos: ["VEN-004 recomendado"],
    objetivos: ["Negociar precios y términos", "Llegar a acuerdos mutuamente beneficiosos", "Mantener rentabilidad"],
    competencias: ["Negociación comercial", "Estrategia de precios", "Acuerdos rentables"],
    duracion: "10 semanas",
    proyecto: "Estrategia de negociación y precios de venta",
    bibliografia: ["Material académico de Open Knowledge - Negociación de Ventas", "Tácticas de negociación comercial"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-008": {
    prerrequisitos: ["VEN-006 recomendado"],
    objetivos: ["Vender por canales digitales", "Usar redes sociales para ventas", "E-commerce y ventas online"],
    competencias: ["Ventas digitales", "Social selling", "E-commerce básico"],
    duracion: "10 semanas",
    proyecto: "Estrategia de ventas digitales y social selling",
    bibliografia: ["Material académico de Open Knowledge - Ventas Digitales", "Ventas por redes sociales y e-commerce"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-009": {
    prerrequisitos: ["VEN-002 recomendado"],
    objetivos: ["Retener clientes existentes", "Aumentar valor de vida del cliente", "Generar referidos"],
    competencias: ["Retención de clientes", "Venta cruzada y adicional", "Programas de lealtad"],
    duracion: "10 semanas",
    proyecto: "Programa de retención y fidelización de clientes",
    bibliografia: ["Material académico de Open Knowledge - Retención de Clientes", "Customer success y lealtad comercial"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación",
  },
  "ven-010": {
    prerrequisitos: ["VEN-007, VEN-009 recomendados"],
    objetivos: ["Liderar equipos de ventas", "Gestionar fuerza de ventas", "Escalar ingresos comerciales"],
    competencias: ["Liderazgo comercial", "Gestión de equipos de ventas", "Escalamiento de ingresos"],
    duracion: "12 semanas",
    proyecto: "Plan de liderazgo y gestión de fuerza de ventas",
    bibliografia: ["Material académico de Open Knowledge - Liderazgo de Ventas", "Gestión de equipos comerciales y escalamiento"],
    departamento: "VEN — Ventas",
    descripcionDept: "Departamento de Ventas y Negociación"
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

*Generado automáticamente por Open Knowledge - Generador de Docs VEN*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_VEN-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad VEN`);




