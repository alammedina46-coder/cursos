// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad COM
// Genera docs/COURSE_COM-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-com.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "com-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comunicar ideas con claridad", "Escuchar activamente", "Mejorar comunicación en el trabajo"],
    competencias: ["Comunicación verbal", "Escucha activa", "Expresión clara"],
    duracion: "8 semanas",
    proyecto: "Plan de comunicación personal y retroalimentación",
    bibliografia: ["Material académico de Open Knowledge - Comunicación y Oratoria", "Fundamentos de comunicación efectiva"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-002": {
    prerrequisitos: ["COM-001 recomendado"],
    objetivos: ["Hablar en público con confianza", "Crear presentaciones efectivas", "Manejar el escenario"],
    competencias: ["Oratoria", "Presentaciones públicas", "Presencia escénica"],
    duracion: "8 semanas",
    proyecto: "Presentación pública y manejo del escenario",
    bibliografia: ["Material académico de Open Knowledge - Oratoria", "Hablar en público con confianza"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-003": {
    prerrequisitos: ["COM-001 recomendado"],
    objetivos: ["Persuadir éticamente", "Construir argumentos convincentes", "Influir en otros"],
    competencias: ["Persuasión ética", "Argumentación", "Influencia comunicativa"],
    duracion: "10 semanas",
    proyecto: "Estrategia de persuasión y argumentos convincentes",
    bibliografia: ["Material académico de Open Knowledge - Comunicación Persuasiva", "Técnicas de persuasión y retórica"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-004": {
    prerrequisitos: ["COM-003 recomendado"],
    objetivos: ["Negociar acuerdos", "Manejar conflictos comunicativos", "Llegar a soluciones mutuamente beneficiosas"],
    competencias: ["Negociación comunicativa", "Resolución de conflictos", "Acuerdos beneficiosos"],
    duracion: "10 semanas",
    proyecto: "Estrategia de negociación y resolución de conflictos",
    bibliografia: ["Material académico de Open Knowledge - Negociación Comunicativa", "Negociación y comunicación para acuerdos"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-005": {
    prerrequisitos: ["COM-003 recomendado"],
    objetivos: ["Contar historias para negocios", "Usar storytelling en ventas", "Conectar emocionalmente con audiencias"],
    competencias: ["Storytelling para negocios", "Narrativa empresarial", "Conexión emocional"],
    duracion: "10 semanas",
    proyecto: "Estrategia de storytelling y narrativas de negocio",
    bibliografia: ["Material académico de Open Knowledge - Storytelling", "Historias que venden y conectan"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-006": {
    prerrequisitos: ["COM-001 recomendado"],
    objetivos: ["Comunicar por canales digitales", "Escribir emails profesionales", "Gestionar videollamadas efectivas"],
    competencias: ["Comunicación digital", "Escritura profesional", "Videollamadas y reuniones virtuales"],
    duracion: "10 semanas",
    proyecto: "Estrategia de comunicación digital y herramientas remotas",
    bibliografia: ["Material académico de Open Knowledge - Comunicación Digital", "Comunicación por canales digitales y remotos"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-007": {
    prerrequisitos: ["COM-002 recomendado"],
    objetivos: ["Gestionar relaciones públicas", "Crear comunicados de prensa", "Construir reputación de marca"],
    competencias: ["Relaciones públicas", "Comunicados de prensa", "Gestión de reputación"],
    duracion: "12 semanas",
    proyecto: "Estrategia de relaciones públicas y gestión de reputación",
    bibliografia: ["Material académico de Open Knowledge - Relaciones Públicas", "RP y gestión de reputación empresarial"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-008": {
    prerrequisitos: ["COM-007 recomendado"],
    objetivos: ["Comunicar en crisis", "Crear plan de comunicación de crisis", "Proteger reputación en momentos difíciles"],
    competencias: ["Comunicación de crisis", "Plan de contingencia", "Protección de reputación"],
    duracion: "12 semanas",
    proyecto: "Plan de comunicación de crisis y gestión de reputación",
    bibliografia: ["Material académico de Open Knowledge - Comunicación de Crisis", "Gestión de crisis empresarial y comunicación"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-009": {
    prerrequisitos: ["COM-002, COM-005 recomendados"],
    objetivos: ["Comunicar como líder", "Dar feedback efectivo", "Liderar conversaciones difíciles"],
    competencias: ["Comunicación de liderazgo", "Feedback efectivo", "Conversaciones difíciles"],
    duracion: "12 semanas",
    proyecto: "Estrategia de comunicación de liderazgo y feedback",
    bibliografia: ["Material académico de Open Knowledge - Liderazgo Comunicativo", "Comunicación para líderes y equipos"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios",
  },
  "com-010": {
    prerrequisitos: ["COM-007 recomendado"],
    objetivos: ["Etiqueta empresarial", "Protocolo en reuniones y eventos", "Negociar en contextos sensibles"],
    competencias: ["Protocolo empresarial", "Etiqueta profesional", "Diplomacia en negocios"],
    duracion: "12 semanas",
    proyecto: "Plan de protocolo empresarial y diplomacia comercial",
    bibliografia: ["Material académico de Open Knowledge - Diplomacia Empresarial", "Protocolo y etiqueta en negocios"],
    departamento: "COM — Comunicación",
    descripcionDept: "Departamento de Comunicación y Oratoria para Negocios"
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

*Generado automáticamente por Open Knowledge - Generador de Docs COM*
`;}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_COM-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad COM`);




