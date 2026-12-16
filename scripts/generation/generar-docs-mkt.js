// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad MKT
// Genera docs/COURSE_MKT-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-mkt.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "mkt-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Entender fundamentos de marketing", "Crear estrategia de marketing básica", "Definir público objetivo y posicionamiento"],
    competencias: ["Estrategia de marketing", "Segmentación de mercado", "Posicionamiento de marca"],
    duracion: "8 semanas",
    proyecto: "Estrategia de marketing y plan de posicionamiento",
    bibliografia: ["Material académico de Open Knowledge - Marketing Digital", "Fundamentos de marketing de Philip Kotler"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-002": {
    prerrequisitos: ["MKT-001 recomendado"],
    objetivos: ["Crear marca personal en redes", "Optimizar perfiles profesionales", "Construir autoridad en línea"],
    competencias: ["Personal branding", "Presencia en redes sociales", "Autoridad digital"],
    duracion: "8 semanas",
    proyecto: "Estrategia de marca personal y perfiles profesionales",
    bibliografia: ["Material académico de Open Knowledge - Personal Branding", "Branding personal para profesionales"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-003": {
    prerrequisitos: ["MKT-001 recomendado"],
    objetivos: ["Crear contenido atractivo", "Distribuir contenido en canales", "Medir impacto del contenido"],
    competencias: ["Creación de contenido", "Distribución de contenido", "Marketing de contenidos"],
    duracion: "10 semanas",
    proyecto: "Estrategia de marketing de contenidos y calendario editorial",
    bibliografia: ["Material académico de Open Knowledge - Marketing de Contenidos", "Estrategias de contenido para marcas"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-004": {
    prerrequisitos: ["MKT-003 recomendado"],
    objetivos: ["Usar redes sociales para negocios", "Crear comunidad en línea", "Publicidad en redes sociales"],
    competencias: ["Social media marketing", "Gestión de comunidad", "Publicidad social pagada"],
    duracion: "10 semanas",
    proyecto: "Plan de redes sociales y publicidad en plataformas sociales",
    bibliografia: ["Material académico de Open Knowledge - Social Media", "Marketing en redes sociales para negocios"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-005": {
    prerrequisitos: ["MKT-002 recomendado"],
    objetivos: ["Crear embudo de marketing digital", "Capturar leads por internet", "Nutrir prospectos por email"],
    competencias: ["Embudo de marketing", "Generación de leads", "Email marketing"],
    duracion: "10 semanas",
    proyecto: "Embudo de marketing digital y estrategia de email",
    bibliografia: ["Material académico de Open Knowledge - Embudo Digital", "Email marketing y automatización"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-006": {
    prerrequisitos: ["MKT-004, MKT-005 recomendados"],
    objetivos: ["Publicidad en Google Ads", "Publicidad en Meta Ads", "Medir retorno de inversión publicitaria"],
    competencias: ["Google Ads", "Meta Ads", "ROI publicitario"],
    duracion: "12 semanas",
    proyecto: "Campañas publicitarias pagadas y medición de ROI",
    bibliografia: ["Material académico de Open Knowledge - Publicidad Digital", "Publicidad pagada en plataformas digitales"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-007": {
    prerrequisitos: ["MKT-003 recomendado"],
    objetivos: ["Optimizar para motores de búsqueda", "SEO on-page y off-page", "Posicionamiento orgánico en Google"],
    competencias: ["SEO", "Posicionamiento orgánico", "Optimización de búsqueda"],
    duracion: "10 semanas",
    proyecto: "Estrategia SEO y optimización para motores de búsqueda",
    bibliografia: ["Material académico de Open Knowledge - SEO", "SEO para negocios digitales"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-008": {
    prerrequisitos: ["MKT-001 recomendado"],
    objetivos: ["Analizar datos de marketing", "Usar Google Analytics", "Tomar decisiones basadas en datos"],
    competencias: ["Analítica web", "Google Analytics", "Marketing basado en datos"],
    duracion: "10 semanas",
    proyecto: "Dashboard de analítica y medición de marketing",
    bibliografia: ["Material académico de Open Knowledge - Analítica de Marketing", "Google Analytics para profesionales"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-009": {
    prerrequisitos: ["MKT-006 recomendado"],
    objetivos: ["Crear estrategias de crecimiento", "Crecimiento viral y referidos", "Marketing de crecimiento (growth hacking)"],
    competencias: ["Growth marketing", "Crecimiento viral", "Estrategias de adquisición"],
    duracion: "12 semanas",
    proyecto: "Estrategia de growth marketing y adquisición de usuarios",
    bibliografia: ["Material académico de Open Knowledge - Growth Marketing", "Hacking del crecimiento para startups"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding",
  },
  "mkt-010": {
    prerrequisitos: ["MKT-007, MKT-009 recomendados"],
    objetivos: ["Gestionar marca a largo plazo", "Estrategia de marca integral", "Liderazgo en marketing"],
    competencias: ["Gestión de marca", "Estrategia de marca", "Liderazgo de marketing"],
    duracion: "12 semanas",
    proyecto: "Estrategia de marca integral y plan de marketing anual",
    bibliografia: ["Material académico de Open Knowledge - Gestión de Marca", "Estrategia de marca y liderazgo de marketing"],
    departamento: "MKT — Marketing",
    descripcionDept: "Departamento de Marketing Digital y Personal Branding"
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

*Generado automáticamente por Open Knowledge - Generador de Docs MKT*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_MKT-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad MKT`);




