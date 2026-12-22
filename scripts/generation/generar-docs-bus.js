// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para BUS
// Lee definicion-cursos-bus.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-bus.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "bus-adm-001": {
    prerrequisitos: [],
    objetivos: ["Entender funciones administrativas", "Diseñar estructuras organizacionales", "Aplicar liderazgo", "Tomar decisiones de gestión"],
    competencias: ["Administrar recursos de una organización", "Diseñar estructuras simples", "Liderar equipos de trabajo"],
    duracion: "4-6 semanas",
    proyecto: "Plan administrativo para una pequeña empresa — documento con funciones, estructura y procesos de gestión.",
    bibliografia: ["Robbins (2018) Management", "Daft (2019) Organization Theory and Design"],
    departamento: "BUS-ADM",
    descripcionDept: "Administración",
  },
  "bus-eco-002": {
    prerrequisitos: ["BUS-ECO-001 (obligatorio)"],
    objetivos: ["Analizar comportamiento del consumidor y la empresa", "Comparar estructuras de mercado", "Evaluar bienestar económico", "Identificar fallas de mercado"],
    competencias: ["Modelar decisiones de consumidores y empresas", "Analizar competencia en mercados", "Proponer políticas para corrección de fallas"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de estructura de mercado de una industria — estudio de competencia y poder de mercado en un sector.",
    bibliografia: ["Varian (2014) Intermediate Microeconomics", "Pindyck (2017) Microeconomics"],
    departamento: "BUS-ECO",
    descripcionDept: "Economía",
  },
  "bus-eco-003": {
    prerrequisitos: ["BUS-ECO-001 (obligatorio)"],
    objetivos: ["Calcular e interpretar PIB, inflación y desempleo", "Entender política fiscal y monetaria", "Analizar modelos macroeconómicos", "Interpretar ciclos económicos"],
    competencias: ["Analizar indicadores macroeconómicos", "Evaluar políticas económicas", "Comprender crecimiento y ciclos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis macroeconómico de un país — reporte con indicadores principales y evaluación de políticas.",
    bibliografia: ["Mankiw (2019) Macroeconomics", "Blanchard (2017) Macroeconomics"],
    departamento: "BUS-ECO",
    descripcionDept: "Economía",
  },
  "bus-acc-002": {
    prerrequisitos: ["BUS-ACC-001 (obligatorio)"],
    objetivos: ["Preparar estados financieros completos", "Analizar estados financieros", "Manejar cuentas por cobrar/pagar", "Gestionar inventarios y activos fijos"],
    competencias: ["Elaborar y analizar estados financieros", "Gestionar activos y pasivos", "Calcular depreciación"],
    duracion: "6-8 semanas",
    proyecto: "Estado financiero de una empresa mediana — elaboración y análisis de estados financieros anuales.",
    bibliografia: ["Libby (2019) Financial Accounting", "Harrison (2018) Financial Accounting"],
    departamento: "BUS-ACC",
    descripcionDept: "Contabilidad",
  },
  "bus-acc-003": {
    prerrequisitos: ["BUS-ACC-002 (obligatorio)"],
    objetivos: ["Aplicar sistemas de costos", "Calcular costos de productos", "Usar análisis CVP", "Preparar presupuestos de costos"],
    competencias: ["Determinar costos de productos", "Analizar rentabilidad por producto", "Preparar presupuestos de costos"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de costos para una empresa manufacturera — diseño e implementación de un sistema de costeo.",
    bibliografia: ["Horngren (2017) Cost Accounting", "Drury (2018) Management and Cost Accounting"],
    departamento: "BUS-ACC",
    descripcionDept: "Contabilidad",
  },
  "bus-fin-002": {
    prerrequisitos: ["BUS-ACC-002 (obligatorio)"],
    objetivos: ["Aplicar valor del dinero en el tiempo", "Evaluar inversiones", "Calcular costo de capital", "Tomar decisiones de financiación y dividendos"],
    competencias: ["Evaluar proyectos de inversión", "Determinar costo de capital", "Decidir estructura de financiación"],
    duracion: "6-8 semanas",
    proyecto: "Evaluación de un proyecto de inversión — análisis de viabilidad financiera con VAN, TIR y período de recuperación.",
    bibliografia: ["Ross (2019) Fundamentals of Corporate Finance", "Brealey (2019) Principles of Corporate Finance"],
    departamento: "BUS-FIN",
    descripcionDept: "Finanzas",
  },
  "bus-fin-003": {
    prerrequisitos: ["BUS-FIN-002 (obligatorio)"],
    objetivos: ["Entender fusiones y adquisiciones", "Valorar empresas", "Gestionar riesgo financiero", "Entender derivados y finanzas internacionales"],
    competencias: ["Valorar empresas para M&A", "Gestionar exposición a riesgos financieros", "Entender mercados internacionales"],
    duracion: "6-8 semanas",
    proyecto: "Valoración de una empresa para adquisición — modelo de valoración completo con múltiplos y flujo de caja descontado.",
    bibliografia: ["Damodaran (2012) Investment Valuation", "Koller (2015) Valuation: Measuring and Managing the Value of Companies"],
    departamento: "BUS-FIN",
    descripcionDept: "Finanzas",
  },
  "bus-fin-004": {
    prerrequisitos: ["BUS-FIN-002 (obligatorio)", "MAT-STA-001 (obligatorio)"],
    objetivos: ["Analizar activos financieros", "Construir carteras diversificadas", "Aplicar modelo CAPM", "Hacer análisis técnico y fundamental", "Gestionar portafolios"],
    competencias: ["Evaluar inversiones", "Construir carteras", "Gestionar riesgo de inversión", "Tomar decisiones de asignación de activos"],
    duracion: "6-8 semanas",
    proyecto: "Construcción de una cartera de inversión — diseño de cartera con justificación de activos y gestión de riesgo.",
    bibliografia: ["Bodie (2018) Investments", "Reilly (2019) Investment Analysis and Portfolio Management"],
    departamento: "BUS-FIN",
    descripcionDept: "Finanzas",
  },
  "bus-mkt-001": {
    prerrequisitos: [],
    objetivos: ["Entender conceptos de marketing", "Aplicar mezcla de marketing", "Analizar comportamiento del consumidor", "Segmentar mercados", "Posicionar marcas"],
    competencias: ["Diseñar estrategias de marketing básicas", "Investigar mercados", "Desarrollar posicionamiento de marca"],
    duracion: "4-6 semanas",
    proyecto: "Plan de marketing para un producto — estrategia de marketing completa con mezcla de marketing y posicionamiento.",
    bibliografia: ["Kotler (2019) Marketing Management", "Armstrong (2018) Principles of Marketing"],
    departamento: "BUS-MKT",
    descripcionDept: "Marketing",
  },
  "bus-mkt-002": {
    prerrequisitos: ["BUS-MKT-001 (obligatorio)"],
    objetivos: ["Ejecutar campañas en redes sociales", "Aplicar SEO y SEM", "Hacer email marketing", "Crear contenidos", "Medir con analítica web"],
    competencias: ["Gestionar presencia digital", "Optimizar para motores de búsqueda", "Ejecutar publicidad online", "Analizar conversiones"],
    duracion: "6-8 semanas",
    proyecto: "Campaña de marketing digital — ejecución y medición de una campaña completa en canales digitales.",
    bibliografia: ["Ryan (2016) Understanding Digital Marketing", "Chaffey (2019) Digital Marketing"],
    departamento: "BUS-MKT",
    descripcionDept: "Marketing",
  },
  "bus-sal-001": {
    prerrequisitos: [],
    objetivos: ["Aplicar proceso de venta", "Hacer prospección", "Manejar objeciones", "Cerrar ventas", "Gestionar postventa"],
    competencias: ["Vender productos o servicios", "Gestionar relaciones con clientes", "Aplicar técnicas de cierre"],
    duracion: "3-4 semanas",
    proyecto: "Simulación de ventas — role play completo de un proceso de ventas desde prospección hasta cierre.",
    bibliografia: ["Tracy (2014) The Psychology of Selling", "Gitomer (2010) Little Red Book of Selling"],
    departamento: "BUS-SAL",
    descripcionDept: "Ventas",
  },
  "bus-sal-002": {
    prerrequisitos: [],
    objetivos: ["Preparar negociaciones", "Aplicar estrategias y tácticas", "Manejar conflictos", "Alcanzar acuerdos ganar-ganar"],
    competencias: ["Negociar acuerdos", "Resolver conflictos", "Crear valor en negociaciones"],
    duracion: "3-4 semanas",
    proyecto: "Simulación de negociación comercial — negociación completa con preparación, ejecución y análisis de resultados.",
    bibliografia: ["Fisher (2011) Getting to Yes", "Lewicki (2019) Negotiation"],
    departamento: "BUS-SAL",
    descripcionDept: "Ventas",
  },
  "bus-sal-003": {
    prerrequisitos: [],
    objetivos: ["Escribir copy persuasivo", "Crear anuncios efectivos", "Escribir para web y email", "Aplicar storytelling", "Medir resultados"],
    competencias: ["Escribir textos que vendan", "Crear copy para diferentes canales", "Optimizar copy basado en datos"],
    duracion: "3-4 semanas",
    proyecto: "Campaña de copywriting — creación de copy completo para una campaña publicitaria con múltiples piezas.",
    bibliografia: ["Ray (2011) The Copywriter's Handbook", "Sugarman (1998) The Adweek Copywriting Handbook"],
    departamento: "BUS-SAL",
    descripcionDept: "Ventas",
  },
  "bus-sal-004": {
    prerrequisitos: ["BUS-MKT-001 (obligatorio)", "MAT-STA-001 (obligatorio)"],
    objetivos: ["Diseñar investigaciones de mercado", "Crear encuestas", "Conducir grupos focales", "Analizar datos", "Reportar hallazgos"],
    competencias: ["Realizar estudios de mercado", "Recolectar y analizar datos de consumidores", "Comunicar insights de mercado"],
    duracion: "4-6 semanas",
    proyecto: "Estudio de mercado para un nuevo producto — investigación completa con diseño, recolección y análisis.",
    bibliografia: ["Aaker (2011) Marketing Research", "Malhotra (2019) Marketing Research: An Applied Orientation"],
    departamento: "BUS-SAL",
    descripcionDept: "Ventas",
  },
  "bus-pro-001": {
    prerrequisitos: [],
    objetivos: ["Generar ideas de negocio", "Validar oportunidades", "Crear modelo de negocio", "Elaborar plan de negocio", "Buscar financiación"],
    competencias: ["Identificar oportunidades de negocio", "Validar ideas con clientes", "Crear modelos de negocio viables"],
    duracion: "4-6 semanas",
    proyecto: "Plan de negocio para una startup — documento completo con modelo de negocio, validación y proyecciones.",
    bibliografia: ["Blank (2012) The Four Steps to the Epiphany", "Ries (2011) The Lean Startup"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-pro-002": {
    prerrequisitos: ["BUS-PRO-001 (recomendado)"],
    objetivos: ["Usar Canvas de modelo de negocio", "Definir propuesta de valor", "Identificar segmentos", "Diseñar flujos de ingresos y estructura de costos"],
    competencias: ["Crear modelos de negocio", "Comunicar propuestas de valor", "Validar modelos con clientes"],
    duracion: "2-3 semanas",
    proyecto: "Canvas de modelo de negocio para una idea propia — completado y validado con entrevistas a clientes potenciales.",
    bibliografia: ["Osterwalder (2010) Business Model Generation", "Maurya (2012) Running Lean"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-pro-003": {
    prerrequisitos: ["BUS-PRO-001 (obligatorio)"],
    objetivos: ["Aplicar metodología Lean Startup", "Construir MVP", "Medir innovación", "Decidir pivote o perseverar", "Validar problemas y soluciones"],
    competencias: ["Desarrollar productos con metodología ágil de validación", "Medir progreso de startups", "Tomar decisiones basadas en datos"],
    duracion: "4-6 semanas",
    proyecto: "MVP de una startup — construcción y validación de un producto mínimo viable con usuarios reales.",
    bibliografia: ["Ries (2011) The Lean Startup", "Maurya (2012) Running Lean"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-pro-004": {
    prerrequisitos: ["BUS-PRO-001 (obligatorio)"],
    objetivos: ["Gestionar ciclo de vida de producto", "Crear roadmaps", "Definir requisitos", "Priorizar funcionalidades", "Medir éxito de producto"],
    competencias: ["Liderar desarrollo de productos", "Definir visión y estrategia de producto", "Colaborar con equipos técnicos y de diseño"],
    duracion: "4-6 semanas",
    proyecto: "Roadmap de producto para una startup — planificación de producto con roadmap, métricas y priorización.",
    bibliografia: ["Cagan (2018) Inspired", "Horowitz (2019) The Product Book"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-pro-005": {
    prerrequisitos: ["BUS-PRO-004 (obligatorio)"],
    objetivos: ["Aplicar product management estratégico", "Hacer descubrimiento y entrega de producto", "Definir estrategia", "Impulsar crecimiento"],
    competencias: ["Liderar productos desde la visión hasta el crecimiento", "Descubrir necesidades de usuarios", "Entregar valor continuamente"],
    duracion: "4-6 semanas",
    proyecto: "Estrategia de producto y crecimiento — plan estratégico de producto con hoja de ruta de crecimiento.",
    bibliografia: ["Cagan (2018) Inspired", "Patel (2020) Hooked"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-pro-006": {
    prerrequisitos: ["BUS-PRO-005 (obligatorio)"],
    objetivos: ["Entender modelo SaaS", "Calcular métricas clave", "Diseñar estrategias de adquisición y retención", "Definir precios de suscripción"],
    competencias: ["Gestionar negocios de suscripción", "Optimizar métricas SaaS", "Escalar productos digitales"],
    duracion: "4-6 semanas",
    proyecto: "Plan de negocio SaaS — modelo completo con métricas, precios y estrategia de crecimiento.",
    bibliografia: ["Lincoln (2015) The SaaS Sales Method", "Yasufuku (2018) Lean Analytics"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-pro-007": {
    prerrequisitos: ["BUS-FIN-002 (obligatorio)", "BUS-MKT-001 (obligatorio)"],
    objetivos: ["Aplicar marcos de estrategia", "Analizar competencia", "Definir ventajas competitivas", "Diseñar estrategias de crecimiento", "Ejecutar estrategia"],
    competencias: ["Desarrollar estrategias empresariales", "Analizar entornos competitivos", "Tomar decisiones estratégicas"],
    duracion: "6-8 semanas",
    proyecto: "Plan estratégico empresarial — documento completo con análisis externo, interno y plan de acción estratégico.",
    bibliografia: ["Porter (1998) Competitive Strategy", "Kim (2005) Blue Ocean Strategy"],
    departamento: "BUS-PRO",
    descripcionDept: "Emprendimiento",
  },
  "bus-ops-001": {
    prerrequisitos: ["BUS-ADM-001 (obligatorio)"],
    objetivos: ["Gestionar operaciones", "Diseñar procesos", "Planificar capacidad", "Gestionar inventarios", "Controlar calidad", "Entender cadena de suministro"],
    competencias: ["Optimizar procesos operativos", "Gestionar inventarios", "Asegurar calidad", "Coordinar cadena de suministro"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de procesos operativos para una empresa — análisis y mejora de procesos operativos con medición de indicadores.",
    bibliografia: ["Heizer (2017) Operations Management", "Slack (2019) Operations Management"],
    departamento: "BUS-OPS",
    descripcionDept: "Operaciones",
  },
  "bus-ops-002": {
    prerrequisitos: ["BUS-ADM-001 (obligatorio)"],
    objetivos: ["Gestionar reclutamiento y selección", "Diseñar capacitación", "Evaluar desempeño", "Administrar compensación", "Gestionar relaciones laborales"],
    competencias: ["Contratar y desarrollar talento", "Evaluar desempeño", "Administrar compensaciones", "Mantener buen clima laboral"],
    duracion: "4-6 semanas",
    proyecto: "Plan de recursos humanos para una empresa — política completa de RRHH con procesos de selección, capacitación y evaluación.",
    bibliografia: ["Noe (2019) Human Resource Management", "Dessler (2020) Human Resource Management"],
    departamento: "BUS-OPS",
    descripcionDept: "Operaciones",
  },
  "bus-ops-003": {
    prerrequisitos: ["BUS-ADM-001 (obligatorio)"],
    objetivos: ["Gestionar proyectos", "Definir alcance", "Planificar tiempo y costo", "Controlar calidad", "Gestionar riesgos y comunicaciones"],
    competencias: ["Planificar y ejecutar proyectos", "Gestionar alcance, tiempo y costo", "Controlar riesgos y calidad"],
    duracion: "6-8 semanas",
    proyecto: "Plan de gestión de proyectos — documento completo con todos las áreas de conocimiento del proyecto.",
    bibliografia: ["PMI (2017) PMBOK Guide", "Kerzner (2017) Project Management: A Systems Approach"],
    departamento: "BUS-OPS",
    descripcionDept: "Operaciones",
  },
  "bus-ops-004": {
    prerrequisitos: ["MAT-STA-002 (obligatorio)", "DAT-DS-005 (obligatorio)"],
    objetivos: ["Aplicar análisis de negocios con datos", "Hacer modelado predictivo", "Optimizar decisiones", "Crear tableros ejecutivos", "Comunicar insights de negocio"],
    competencias: ["Tomar decisiones basadas en datos", "Construir modelos predictivos para negocios", "Crear dashboards ejecutivos"],
    duracion: "6-8 semanas",
    proyecto: "Proyecto de business analytics — análisis de datos de negocio con modelo predictivo y dashboard ejecutivo.",
    bibliografia: ["Evans (2016) Business Analytics", "Ragsdale (2018) Spreadsheet Modeling and Decision Analysis"],
    departamento: "BUS-OPS",
    descripcionDept: "Operaciones"
  }
};

// Mapeo de ids a nombres de archivo de doc
const docFileMap = {
  "bus-adm-001": "COURSE_BUS_ADM-001.md",
  "bus-eco-002": "COURSE_BUS_ECO-002.md",
  "bus-eco-003": "COURSE_BUS_ECO-003.md",
  "bus-acc-002": "COURSE_BUS_ACC-002.md",
  "bus-acc-003": "COURSE_BUS_ACC-003.md",
  "bus-fin-002": "COURSE_BUS_FIN-002.md",
  "bus-fin-003": "COURSE_BUS_FIN-003.md",
  "bus-fin-004": "COURSE_BUS_FIN-004.md",
  "bus-mkt-001": "COURSE_BUS_MKT-001.md",
  "bus-mkt-002": "COURSE_BUS_MKT-002.md",
  "bus-sal-001": "COURSE_BUS_SAL-001.md",
  "bus-sal-002": "COURSE_BUS_SAL-002.md",
  "bus-sal-003": "COURSE_BUS_SAL-003.md",
  "bus-sal-004": "COURSE_BUS_SAL-004.md",
  "bus-pro-001": "COURSE_BUS_PRO-001.md",
  "bus-pro-002": "COURSE_BUS_PRO-002.md",
  "bus-pro-003": "COURSE_BUS_PRO-003.md",
  "bus-pro-004": "COURSE_BUS_PRO-004.md",
  "bus-pro-005": "COURSE_BUS_PRO-005.md",
  "bus-pro-006": "COURSE_BUS_PRO-006.md",
  "bus-pro-007": "COURSE_BUS_PRO-007.md",
  "bus-ops-001": "COURSE_BUS_OPS-001.md",
  "bus-ops-002": "COURSE_BUS_OPS-002.md",
  "bus-ops-003": "COURSE_BUS_OPS-003.md",
  "bus-ops-004": "COURSE_BUS_OPS-004.md"
};

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function generarModulosMarkdown(curso) {
  let md = "";
  curso.modulos.forEach((modulo, mIdx) => {
    md += `### Módulo ${mIdx + 1}: ${modulo.titulo}\n\n`;
    modulo.lecciones.forEach((leccion, lIdx) => {
      md += `- Lección ${lIdx + 1}: ${leccion.titulo} (${leccion.archivo})\n`;
    });
    md += "\n";
  });
  return md;
}

function generarChecklist() {
  const items = [
    "Definición del curso con ID, título, descripción, nivel, facultad",
    "Prerrequisitos definidos (obligatorios y recomendados)",
    "Objetivos de aprendizaje claros y medibles",
    "Competencias a desarrollar",
    "Módulos con lecciones y archivos asociados",
    "Proyecto final definido",
    "Bibliografía actualizada",
    "Estado de publicación (draft/review/published/archived)",
    "Versión y fecha de creación",
    "Revisor asignado",
    "Duración estimada del curso",
    "Departamento académico responsable",
    "Lecciones con 13 bloques del COURSE_STANDARD.md"
  ];
  return items.map(item => `- [ ] ${item}`).join("\n");
}

const docsDir = path.join(__dirname, "..", "docs");
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

let totalLecciones = 0;
cursos.forEach(curso => {
  const extra = infoExtra[curso.id] || {};
  const docFile = docFileMap[curso.id];
  const docPath = path.join(docsDir, docFile);

  const modulosMarkdown = generarModulosMarkdown(curso);
  const prereqList = extra.prerrequisitos && extra.prerrequisitos.length > 0
    ? extra.prerrequisitos.map(p => `- ${p}`).join("\n")
    : "- Ninguno";
  const objetivosList = extra.objetivos && extra.objetivos.length > 0
    ? extra.objetivos.map(o => `- ${o}`).join("\n")
    : "- No especificados";
  const compList = extra.competencias && extra.competencias.length > 0
    ? extra.competencias.map(c => `- ${c}`).join("\n")
    : "- No especificadas";
  const bibList = extra.bibliografia && extra.bibliografia.length > 0
    ? extra.bibliografia.map(b => `- ${b}`).join("\n")
    : "- No definida";

  const moduloCount = curso.modulos.length;
  const leccionCount = curso.modulos.reduce((s, m) => s + m.lecciones.length, 0);
  totalLecciones += leccionCount;

  const fecha = new Date().toISOString().split("T")[0];

  const md = `# ${curso.titulo}\n\n` +
  `---\n\n` +
  `**ID:** ${curso.cursoId}\n` +
  `**Facultad:** ${curso.facultad}\n` +
  `**Departamento:** ${extra.departamento || "BUS-GEN"}\n` +
  `**Nivel:** ${curso.nivel}\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Duración:** ${extra.duracion || "4-6 semanas"}\n` +
  `**URL:** content/facultades/negocios-y-economia/cursos/${curso.cursoId}/index.html\n` +
  `**Ficha académica:** docs/${docFile}\n` +
  `**Fecha creación:** ${fecha}\n` +
  `**Descripción:** ${curso.descripcion}\n\n` +
  `---\n\n` +
  `## Ficha académica\n\n` +
  `### Descripción\n${curso.descripcion}\n\n` +
  `### Prerrequisitos\n${prereqList}\n\n` +
  `### Objetivos\n${objetivosList}\n\n` +
  `### Competencias\n${compList}\n\n` +
  `### Audiencia\nEstudiantes de la facultad ${curso.facultad}, nivel ${curso.nivel}\n\n` +
  `### Módulos y lecciones\n${modulosMarkdown}` +
  `### Proyecto final\n${extra.proyecto || "No definido"}\n\n` +
  `### Bibliografía\n${bibList}\n\n` +
  `### Checklist de publicación (13 ítems)\n${generarChecklist()}\n\n` +
  `### 5 tipos de evaluación\n1. Diagnóstica\n2. Formativa\n3. Sumativa\n4. Autoevaluación\n5. Pares\n\n` +
  `### Control de versiones\n- v1.0.0 (${fecha}): Versión inicial\n`;

  fs.writeFileSync(docPath, md, "utf8");
  console.log(`Generado: ${docFile} (${moduloCount} módulos, ${leccionCount} lecciones)`);
});

console.log(`\nTotal: ${cursos.length} cursos BUS, ${totalLecciones} lecciones`);
console.log(`Docs guardados en: ${docsDir}`);



