// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad LOG
// Genera docs/COURSE_LOG-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-log.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "log-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de logística", "Identificar tipos de almacenes", "Conocer modos de transporte"],
    competencias: ["Gestión logística básica", "Almacenamiento", "Transporte y distribución"],
    duracion: "8 semanas",
    proyecto: "Diagnóstico logístico de una empresa",
    bibliografia: ["Chopra, S. - Supply Chain Management", "Ballou, R.H. - Gestión de la Logística y la Cadena de Suministro"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-002": {
    prerrequisitos: ["LOG-001 recomendado"],
    objetivos: ["Aplicar modelos de inventario", "Calcular lote económico", "Gestionar stock de seguridad"],
    competencias: ["Gestión de inventarios", "Control de existencias", "Optimización de stock"],
    duracion: "10 semanas",
    proyecto: "Sistema de gestión de inventarios para almacén",
    bibliografia: ["Silver, E.A. - Inventory Management", "Tersine, R.J. - Principles of Inventory and Materials Management"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-003": {
    prerrequisitos: ["LOG-001 recomendado"],
    objetivos: ["Planificar rutas de transporte", "Gestionar flotas de vehículos", "Aplicar normativa de transporte"],
    competencias: ["Planificación de rutas", "Gestión de flotas", "Distribución de mercancías"],
    duracion: "10 semanas",
    proyecto: "Plan de distribución para empresa de retail",
    bibliografia: ["Coyle, J.J. - Supply Chain Management: A Logistics Perspective", "Murphy, P.R. - Contemporary Logistics"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-004": {
    prerrequisitos: ["LOG-001 recomendado"],
    objetivos: ["Diseñar almacenes", "Implementar WMS", "Aplicar automatización de almacenes"],
    competencias: ["Diseño de almacenes", "WMS y automatización", "Operaciones de almacén"],
    duracion: "10 semanas",
    proyecto: "Diseño de centro de distribución",
    bibliografia: ["Tompkins, J.A. - Facilities Planning", "Bartholdi, J.J. - Warehouse & Distribution Science"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-005": {
    prerrequisitos: ["LOG-003 recomendado"],
    objetivos: ["Gestionar transporte internacional", "Aplicar Incoterms", "Realizar trámites aduaneros"],
    competencias: ["Logística internacional", "Incoterms", "Gestión aduanera"],
    duracion: "10 semanas",
    proyecto: "Operación de importación/exportación internacional",
    bibliografia: ["Cavinato, J.L. - The Global Sourcing and Procurement Handbook", "James, S.M. - Guide to Import Compliance"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-006": {
    prerrequisitos: ["LOG-001 recomendado"],
    objetivos: ["Gestionar logística inversa", "Aplicar economía circular", "Diseñar embalajes sostenibles"],
    competencias: ["Logística inversa", "Economía circular", "Logística verde"],
    duracion: "10 semanas",
    proyecto: "Sistema de logística inversa para productos electrónicos",
    bibliografia: ["Rogers, D.S. - Going Backwards: Reverse Logistics Trends and Practices", "Fichtinger, J. - Reverse Logistics"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-007": {
    prerrequisitos: ["LOG-001, LOG-004 recomendados"],
    objetivos: ["Implementar TMS y WMS", "Usar RFID en logística", "Aplicar IoT en cadena de suministro"],
    competencias: ["Tecnología logística", "Automatización de almacenes", "IoT en supply chain"],
    duracion: "10 semanas",
    proyecto: "Sistema de gestión de almacén con RFID",
    bibliografia: ["Venkatadri, U. - Logistics Information Systems", "Christopher, M. - Logistics and Supply Chain Management"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-008": {
    prerrequisitos: ["LOG-001 recomendado"],
    objetivos: ["Gestionar logística de proyectos", "Aplicar logística humanitaria", "Manejar crisis logísticas"],
    competencias: ["Logística de proyectos", "Logística humanitaria", "Gestión de crisis"],
    duracion: "12 semanas",
    proyecto: "Plan logístico para evento humanitario",
    bibliografia: ["Kovács, G. - Humanitarian Logistics", "Thomas, A. - Humanitarian Logistics"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-009": {
    prerrequisitos: ["LOG-001, LOG-004 recomendados"],
    objetivos: ["Gestionar cadena de frío", "Aplicar logística alimentaria", "Gestionar logística farmacéutica"],
    competencias: ["Cadena de frío", "Logística de alimentos", "Logística farmacéutica"],
    duracion: "12 semanas",
    proyecto: "Sistema de cadena de frío para productos perecibles",
    bibliografia: ["Woxenius, J. - Framework for Analysis of Intermodal Freight Transport", "van der Vorst, J.G. - Food Supply Chain Management"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain",
  },
  "log-010": {
    prerrequisitos: ["LOG-002, LOG-003 recomendados"],
    objetivos: ["Modelar cadenas de suministro", "Aplicar S&OP", "Optimizar redes logísticas"],
    competencias: ["Análisis de supply chain", "Planificación de demanda", "Optimización de redes"],
    duracion: "14 semanas",
    proyecto: "Diseño y optimización de red de distribución nacional",
    bibliografia: ["Chopra, S. - Supply Chain Management", "Simchi-Levi, D. - Designing and Managing the Supply Chain"],
    departamento: "LOG — Logística",
    descripcionDept: "Departamento de Logística y Supply Chain"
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

*Generado automáticamente por Open Knowledge - Generador de Docs LOG*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_LOG-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad LOG`);



