// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad ENE
// Genera docs/COURSE_ENE-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-ene.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "ene-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de energía", "Identificar fuentes renovables", "Conocer transición energética"],
    competencias: ["Conocimiento de energía renovable", "Análisis de fuentes energéticas", "Comprensión de transición energética"],
    duracion: "8 semanas",
    proyecto: "Análisis de potencial de energías renovables en una región",
    bibliografia: ["Twidell, J. - Renewable Energy Resources", "Duffie, J.A. - Solar Engineering of Thermal Processes"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-002": {
    prerrequisitos: ["ENE-001 recomendado"],
    objetivos: ["Diseñar sistemas fotovoltaicos", "Instalar paneles solares", "Mantener sistemas FV"],
    competencias: ["Diseño solar FV", "Instalación de paneles", "Mantenimiento solar"],
    duracion: "10 semanas",
    proyecto: "Diseño de instalación solar fotovoltaica para vivienda",
    bibliografia: ["Dunlop, J. - Photovoltaic Systems", "Markvart, T. - Solar Electricity"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-003": {
    prerrequisitos: ["ENE-001 recomendado"],
    objetivos: ["Evaluar recurso eólico", "Diseñar parques eólicos", "Integrar energía eólica a red"],
    competencias: ["Evaluación eólica", "Diseño de parques eólicos", "Integración de energía eólica"],
    duracion: "10 semanas",
    proyecto: "Estudio de viabilidad de parque eólico",
    bibliografia: ["Hansen, A.D. - Wind Energy", "Manwell, J.F. - Wind Energy Explained"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-004": {
    prerrequisitos: ["ENE-002 recomendado"],
    objetivos: ["Conocer tecnologías de almacenamiento", "Diseñar sistemas de baterías", "Gestionar almacenamiento de energía"],
    competencias: ["Almacenamiento de energía", "Sistemas de baterías", "Gestión de energía almacenada"],
    duracion: "10 semanas",
    proyecto: "Sistema de almacenamiento con baterías para energía solar",
    bibliografia: ["Linden, D. - Handbook of Batteries", "Boyle, G. - Energy Storage Systems"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-005": {
    prerrequisitos: ["ENE-004 recomendado"],
    objetivos: ["Producir hidrógeno verde", "Operar pilas de combustible", "Aplicar hidrógeno en transporte"],
    competencias: ["Producción de hidrógeno", "Pilas de combustible", "Aplicaciones de hidrógeno"],
    duracion: "10 semanas",
    proyecto: "Sistema de producción y uso de hidrógeno verde",
    bibliografia: ["Barbir, F. - PEM Electrolyzer for Hydrogen Production", "Larminie, J. - Fuel Cell Systems Explained"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-006": {
    prerrequisitos: ["ENE-001 recomendado"],
    objetivos: ["Identificar tipos de biomasa", "Aplicar procesos de conversión", "Evaluar sostenibilidad de biocombustibles"],
    competencias: ["Conversión de biomasa", "Producción de biocombustibles", "Sostenibilidad energética"],
    duracion: "10 semanas",
    proyecto: "Planta de producción de biocombustibles",
    bibliografia: ["Klass, D.L. - Biomass for Renewable Energy, Fuels, and Chemicals", "Ayhan, D. - Biofuels"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-007": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Realizar auditorías energéticas", "Aplicar eficiencia en edificios", "Implementar iluminación eficiente"],
    competencias: ["Auditoría energética", "Eficiencia energética", "Ahorro de energía"],
    duracion: "8 semanas",
    proyecto: "Auditoría energética de un edificio",
    bibliografia: ["Turner, W.C. - Energy Management Handbook", "Thumann, A. - Plant Engineers and Managers Guide to Energy Conservation"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-008": {
    prerrequisitos: ["ENE-002 recomendado"],
    objetivos: ["Diseñar microredes", "Gestionar generación distribuida", "Aplicar gestión de demanda"],
    competencias: ["Microredes", "Generación distribuida", "Gestión de demanda energética"],
    duracion: "10 semanas",
    proyecto: "Diseño de microred para comunidad rural",
    bibliografia: ["Hatziargyriou, N. - Microgrids", "Lasseter, R.H. - Microgrids"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-009": {
    prerrequisitos: ["ENE-001 recomendado"],
    objetivos: ["Evaluar recurso geotérmico", "Diseñar centrales geotérmicas", "Aplicar bombas de calor geotérmicas"],
    competencias: ["Energía geotérmica", "Centrales geotérmicas", "Bombeo de calor"],
    duracion: "10 semanas",
    proyecto: "Estudio de viabilidad geotérmica",
    bibliografia: ["DiPippo, R. - Geothermal Power Plants", "Lund, J.W. - Geothermal Energy"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad",
  },
  "ene-010": {
    prerrequisitos: ["ENE-002, ENE-007 recomendados"],
    objetivos: ["Aplicar política energética", "Planificar transición energética", "Gestionar financiación verde"],
    competencias: ["Política energética", "Transición energética", "Financiación verde"],
    duracion: "14 semanas",
    proyecto: "Hoja de ruta de transición energética para una ciudad",
    bibliografia: ["Sovacool, B.K. - The Routledge Handbook of Energy Policy", "Kozloff, K. - Energy Policy"],
    departamento: "ENE — Energías Renovables",
    descripcionDept: "Departamento de Energías Renovables y Sostenibilidad"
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

*Generado automáticamente por Open Knowledge - Generador de Docs ENE*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_ENE-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad ENE`);



