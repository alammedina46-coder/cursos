// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad FRE
// Genera docs/COURSE_FRE-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-fre.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "fre-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender el modelo de freelance", "Definir servicios y tarifas", "Crear portafolio profesional"],
    competencias: ["Autogestión", "Búsqueda de clientes", "Gestión de proyectos freelance"],
    duracion: "8 semanas",
    proyecto: "Portafolio de freelancer y propuesta de servicios",
    bibliografia: ["Material académico de Open Knowledge - Freelance y Trabajo Independiente", "Guía de plataformas de trabajo independiente"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-002": {
    prerrequisitos: ["FRE-001 recomendado"],
    objetivos: ["Crear portafolio atractivo", "Escribir propuestas ganadoras", "Optimizar perfiles en plataformas"],
    competencias: ["Diseño de portafolio", "Redacción de propuestas", "Perfiles profesionales"],
    duracion: "8 semanas",
    proyecto: "Portafolio digital y 3 propuestas de servicios",
    bibliografia: ["Material académico de Open Knowledge - Portafolio y Propuestas", "Casos de éxito de freelancers"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-003": {
    prerrequisitos: ["FRE-001 recomendado"],
    objetivos: ["Definir tarifas competitivas", "Negociar contratos", "Gestionar pagos y facturación"],
    competencias: ["Estrategia de precios", "Negociación de contratos", "Facturación y cobros"],
    duracion: "8 semanas",
    proyecto: "Plan de precios y modelo de contrato para freelancers",
    bibliografia: ["Material académico de Open Knowledge - Tarifas y Contratos", "Guía de negociación de honorarios"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-004": {
    prerrequisitos: ["FRE-002 recomendado"],
    objetivos: ["Gestionar múltiples clientes", "Organizar tiempo y proyectos", "Mantener comunicación efectiva"],
    competencias: ["Gestión de clientes", "Organización de proyectos", "Comunicación profesional"],
    duracion: "8 semanas",
    proyecto: "Sistema de gestión de clientes freelance",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Clientes", "Herramientas de productividad para freelancers"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-005": {
    prerrequisitos: ["FRE-001 recomendado"],
    objetivos: ["Identificar mercados internacionales", "Adaptar servicios a otros países", "Trabajar con clientes globales"],
    competencias: ["Mercados internacionales", "Adaptación cultural", "Trabajo remoto global"],
    duracion: "10 semanas",
    proyecto: "Estrategia de expansión internacional para servicios freelance",
    bibliografia: ["Material académico de Open Knowledge - Mercados Globales", "Trabajo remoto transfronterizo"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-006": {
    prerrequisitos: ["FRE-001, FRE-003 recomendados"],
    objetivos: ["Crear agencia de freelancers", "Contratar y gestionar equipo", "Escalar ingresos"],
    competencias: ["Emprendimiento de agencias", "Gestión de equipos remotos", "Escalabilidad de servicios"],
    duracion: "12 semanas",
    proyecto: "Plan de negocio para agencia freelance",
    bibliografia: ["Material académico de Open Knowledge - Agencia Freelance", "Escalamiento de servicios profesionales"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-007": {
    prerrequisitos: ["FRE-004 recomendado"],
    objetivos: ["Fidelizar clientes recurrentes", "Crear paquetes de servicios", "Generar ingresos recurrentes"],
    competencias: ["Fidelización de clientes", "Modelos de suscripción", "Ingresos recurrentes"],
    duracion: "10 semanas",
    proyecto: "Modelo de negocio con ingresos recurrentes para freelancers",
    bibliografia: ["Material académico de Open Knowledge - Clientes Recurrentes", "Modelos de suscripción profesional"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-008": {
    prerrequisitos: ["FRE-001 recomendado"],
    objetivos: ["Usar herramientas de productividad", "Automatizar tareas repetitivas", "Gestionar flujo de trabajo"],
    competencias: ["Herramientas digitales", "Automatización de workflow", "Productividad personal"],
    duracion: "8 semanas",
    proyecto: "Sistema de automatización para flujo de trabajo freelance",
    bibliografia: ["Material académico de Open Knowledge - Herramientas Freelance", "Automatización para profesionales independientes"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-009": {
    prerrequisitos: ["FRE-002 recomendado"],
    objetivos: ["Especializarse en un nicho", "Posicionarse como experto", "Diferenciarse de la competencia"],
    competencias: ["Especialización de nicho", "Posicionamiento de marca", "Diferenciación competitiva"],
    duracion: "10 semanas",
    proyecto: "Estrategia de especialización y posicionamiento de nicho",
    bibliografia: ["Material académico de Open Knowledge - Nicho de Mercado", "Posicionamiento profesional para freelancers"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente",
  },
  "fre-010": {
    prerrequisitos: ["FRE-006, FRE-008 recomendados"],
    objetivos: ["Crear marca personal sólida", "Atraer clientes de alto valor", "Liderar como experto independiente"],
    competencias: ["Marca personal", "Atracción de clientes premium", "Liderazgo independiente"],
    duracion: "12 semanas",
    proyecto: "Estrategia de marca personal y atracción de clientes premium",
    bibliografia: ["Material académico de Open Knowledge - Marca Personal", "Branding profesional para freelancers"],
    departamento: "FRE — Freelance",
    descripcionDept: "Departamento de Freelance y Trabajo Independiente"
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

*Generado automáticamente por Open Knowledge - Generador de Docs FRE*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_FRE-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad FRE`);




