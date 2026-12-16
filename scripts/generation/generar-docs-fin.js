// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad FIN
// Genera docs/COURSE_FIN-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-fin.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "fin-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de finanzas", "Aplicar valor del tiempo del dinero", "Elaborar presupuestos personales"],
    competencias: ["Análisis financiero básico", "Presupuestación", "Planificación financiera"],
    duracion: "8 semanas",
    proyecto: "Plan financiero personal",
    bibliografia: ["Ross, S.A. - Fundamentals of Corporate Finance", "Brigham, E.F. - Fundamentals of Financial Management"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-002": {
    prerrequisitos: ["FIN-001 recomendado"],
    objetivos: ["Gestionar finanzas corporativas", "Aplicar presupuesto de capital", "Valorar empresas"],
    competencias: ["Gestión financiera corporativa", "Análisis de inversión", "Valoración empresarial"],
    duracion: "10 semanas",
    proyecto: "Análisis de inversión y valoración de empresa",
    bibliografia: ["Damodaran, A. - Investment Valuation", "Brealey, R.A. - Principles of Corporate Finance"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-003": {
    prerrequisitos: ["FIN-001 recomendado"],
    objetivos: ["Entender mercados financieros", "Operar en bolsa", "Analizar renta fija y derivados"],
    competencias: ["Análisis de mercados", "Operación bursátil", "Gestión de cartera básica"],
    duracion: "10 semanas",
    proyecto: "Simulación de inversión en mercados financieros",
    bibliografia: ["Mishkin, F.S. - Mercados e Instituciones Financieras", "Hull, J.C. - Opciones, Futuros y otros Derivados"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-004": {
    prerrequisitos: ["FIN-002 recomendado"],
    objetivos: ["Aplicar análisis fundamental", "Aplicar análisis técnico", "Gestionar portafolios de inversión"],
    competencias: ["Análisis de inversiones", "Valoración de activos", "Gestión de portafolios"],
    duracion: "10 semanas",
    proyecto: "Cartera de inversión diversificada",
    bibliografia: ["Graham, B. - The Intelligent Investor", "Elton, E.J. - Modern Portfolio Theory and Investment Analysis"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-005": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Elaborar presupuestos personales", "Gestionar deudas y crédito", "Planificar jubilación"],
    competencias: ["Finanzas personales", "Gestión de crédito", "Planificación de jubilación"],
    duracion: "8 semanas",
    proyecto: "Plan financiero personal completo",
    bibliografia: ["Ramsey, D. - The Total Money Makeover", "Kiyosaki, R. - Padre Rico, Padre Pobre"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-006": {
    prerrequisitos: ["FIN-001 recomendado"],
    objetivos: ["Entender banca digital", "Aplicar blockchain en finanzas", "Usar robo-advisors"],
    competencias: ["FinTech y banca digital", "Criptomonedas y DeFi", "Inversión automatizada"],
    duracion: "10 semanas",
    proyecto: "Análisis de una startup FinTech",
    bibliografia: ["Arner, D. - The Evolution of Fintech", "Chishti, S. - The Fintech Book"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-007": {
    prerrequisitos: ["FIN-002 recomendado"],
    objetivos: ["Identificar riesgos financieros", "Medir valor en riesgo", "Aplicar estrategias de cobertura"],
    competencias: ["Gestión de riesgos financieros", "Modelos de riesgo", "Cobertura y derivados"],
    duracion: "10 semanas",
    proyecto: "Matriz de riesgos y plan de mitigación",
    bibliografia: ["Hull, J.C. - Risk Management and Financial Institutions", "Jorion, P. - Value at Risk"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-008": {
    prerrequisitos: ["FIN-001 recomendado"],
    objetivos: ["Entender sistema bancario", "Conocer productos bancarios", "Aplicar seguros"],
    competencias: ["Banca y productos financieros", "Seguros", "Atención al cliente bancario"],
    duracion: "10 semanas",
    proyecto: "Análisis de productos bancarios y de seguros",
    bibliografia: ["Mishkin, F.S. - Economía Monetaria y Bancaria", "Rejda, G.E. - Principios de Gestión de Riesgos y Seguros"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-009": {
    prerrequisitos: ["FIN-002 recomendado"],
    objetivos: ["Entender finanzas públicas", "Analizar presupuesto público", "Aplicar política fiscal"],
    competencias: ["Finanzas públicas", "Presupuesto gubernamental", "Política fiscal"],
    duracion: "10 semanas",
    proyecto: "Análisis de presupuesto público municipal",
    bibliografia: ["Rosen, H.S. - Finanzas Públicas", "Stiglitz, J.E. - Economía del Sector Público"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech",
  },
  "fin-010": {
    prerrequisitos: ["FIN-002, FIN-004 recomendados"],
    objetivos: ["Valorar empresas", "Estructurar fusiones y adquisiciones", "Realizar due diligence"],
    competencias: ["Valoración de empresas", "Fusiones y adquisiciones", "Financiación corporativa"],
    duracion: "14 semanas",
    proyecto: "Análisis de fusión o adquisición empresarial",
    bibliografia: ["Damodaran, A. - Damodaran on Valuation", "Gaughan, P.A. - Mergers, Acquisitions, and Corporate Restructurings"],
    departamento: "FIN — Finanzas",
    descripcionDept: "Departamento de Finanzas y FinTech"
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

*Generado automáticamente por Open Knowledge - Generador de Docs FIN*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_FIN-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad FIN`);



