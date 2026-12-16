// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad TUR
// Genera docs/COURSE_TUR-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-tur.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "tur-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos del turismo", "Identificar tipos de turismo", "Conocer destinos turísticos"],
    competencias: ["Gestión turística básica", "Conocimiento de destinos", "Atención al turista"],
    duracion: "8 semanas",
    proyecto: "Análisis de destino turístico local",
    bibliografia: ["Weaver, D. - Tourism Management", "Page, S.J. - Tourism Management"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-002": {
    prerrequisitos: ["TUR-001 recomendado"],
    objetivos: ["Gestionar operaciones hoteleras", "Aplicar revenue management", "Brindar servicio al cliente"],
    competencias: ["Gestión hotelera", "Operaciones de recepción", "Alimentos y bebidas"],
    duracion: "10 semanas",
    proyecto: "Plan de operaciones para hotel boutique",
    bibliografia: ["Walker, J.R. - Introduction to Hospitality", "Ofallon, M.J. - Managing Hospitality Organizations"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-003": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Aplicar estándares de servicio", "Manejar quejas de clientes", "Fidelizar clientes"],
    competencias: ["Servicio al cliente", "Comunicación efectiva", "Gestión de quejas"],
    duracion: "8 semanas",
    proyecto: "Programa de excelencia en servicio al cliente",
    bibliografia: ["Zeithaml, V.A. - Services Marketing", "Heskett, J.L. - The Service Profit Chain"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-004": {
    prerrequisitos: ["TUR-001 recomendado"],
    objetivos: ["Aplicar turismo sostenible", "Desarrollar ecoturismo", "Certificar destinos sostenibles"],
    competencias: ["Turismo sostenible", "Ecoturismo", "Gestión de destinos sostenibles"],
    duracion: "10 semanas",
    proyecto: "Plan de turismo sostenible para área protegida",
    bibliografia: ["Honey, M. - Ecotourism and Sustainable Development", "Farrell, B.H. - Tourism and Sustainability"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-005": {
    prerrequisitos: ["TUR-001 recomendado"],
    objetivos: ["Planificar eventos MICE", "Gestionar congresos", "Coordinar proveedores de eventos"],
    competencias: ["Organización de eventos", "Gestión MICE", "Logística de eventos"],
    duracion: "10 semanas",
    proyecto: "Planificación de congreso internacional",
    bibliografia: ["Hoyle, L. - Event Management", "Bowdin, G.A.J. - Events Management"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-006": {
    prerrequisitos: ["TUR-001 recomendado"],
    objetivos: ["Desarrollar rutas gastronómicas", "Organizar festivales culinarios", "Aplicar maridaje en turismo"],
    competencias: ["Turismo culinario", "Gastronomía turística", "Experiencias gastronómicas"],
    duracion: "10 semanas",
    proyecto: "Ruta gastronómica para turistas",
    bibliografia: ["Everett, S. - Food and Drink Tourism", "Hall, C.M. - Food Tourism Around The World"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-007": {
    prerrequisitos: ["TUR-002 recomendado"],
    objetivos: ["Aplicar revenue management", "Optimizar ocupación hotelera", "Gestionar precios dinámicos"],
    competencias: ["Revenue management hotelero", "Gestión de ingresos", "Optimización de ocupación"],
    duracion: "10 semanas",
    proyecto: "Sistema de precios dinámicos para hotel",
    bibliografia: ["Kimes, S.E. - Revenue Management", "Cross, R.G. - Revenue Management"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-008": {
    prerrequisitos: ["TUR-001 recomendado"],
    objetivos: ["Desarrollar destinos turísticos", "Gestionar atractivos turísticos", "Aplicar accesibilidad turística"],
    competencias: ["Desarrollo de destinos", "Gestión de atractivos", "Accesibilidad turística"],
    duracion: "10 semanas",
    proyecto: "Plan de desarrollo de destino turístico",
    bibliografia: ["Buhalis, D. - Tourism Destination Management", "Page, S.J. - Destination Management"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-009": {
    prerrequisitos: ["TUR-001 recomendado"],
    objetivos: ["Operar agencia de viajes", "Usar sistemas GDS", "Diseñar paquetes turísticos"],
    competencias: ["Operación de agencias de viajes", "Sistemas de reservación", "Diseño de paquetes"],
    duracion: "10 semanas",
    proyecto: "Operación de agencia de viajes con paquetes propios",
    bibliografia: ["Georges, M.P. - Travel Agency Operations", "Walker, J.R. - Introduction to Hospitality"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad",
  },
  "tur-010": {
    prerrequisitos: ["TUR-001, TUR-002 recomendados"],
    objetivos: ["Aplicar marketing de destinos", "Usar marketing digital turístico", "Desarrollar marca de destino"],
    competencias: ["Marketing turístico", "Branding de destinos", "Promoción turística digital"],
    duracion: "14 semanas",
    proyecto: "Plan de marketing para destino turístico",
    bibliografia: ["Morrison, A.M. - Marketing and Managing Tourism Destinations", "Kotler, P. - Marketing for Hospitality and Tourism"],
    departamento: "TUR — Turismo",
    descripcionDept: "Departamento de Turismo y Hospitalidad"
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

*Generado automáticamente por Open Knowledge - Generador de Docs TUR*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_TUR-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad TUR`);



