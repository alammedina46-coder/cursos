// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad FAR
// Genera docs/COURSE_FAR-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-far.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "far-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de farmacia", "Identificar formas farmacéuticas", "Conocer laboratorio farmacéutico"],
    competencias: ["Práctica farmacéutica básica", "Formas farmacéuticas", "Dispensación de medicamentos"],
    duracion: "8 semanas",
    proyecto: "Análisis de formas farmacéuticas comerciales",
    bibliografia: ["Ansel, H.C. - Pharmaceutical Dosage Forms", "Lachman, L. - The Theory and Practice of Industrial Pharmacy"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-002": {
    prerrequisitos: ["FAR-001 recomendado"],
    objetivos: ["Aplicar farmacocinética", "Entender farmacodinamia", "Identificar interacciones medicamentosas"],
    competencias: ["Farmacología básica", "Farmacocinética y farmacodinamia", "Terapia farmacológica"],
    duracion: "10 semanas",
    proyecto: "Análisis de interacciones medicamentosas",
    bibliografia: ["Katzung, B.G. - Basic & Clinical Pharmacology", "Goodman & Gilman - Las Bases Farmacológicas de la Terapéutica"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-003": {
    prerrequisitos: ["FAR-001 recomendado"],
    objetivos: ["Aplicar química medicinal", "Sintetizar fármacos", "Controlar calidad analítica"],
    competencias: ["Química farmacéutica", "Síntesis de fármacos", "Control analítico"],
    duracion: "10 semanas",
    proyecto: "Síntesis y caracterización de un fármaco modelo",
    bibliografia: ["Wilson, C.O. - Química Farmacéutica", "Burger, A. - Medicinal Chemistry"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-004": {
    prerrequisitos: ["FAR-002 recomendado"],
    objetivos: ["Descubrir fármacos", "Conducir ensayos clínicos", "Aplicar regulación sanitaria"],
    competencias: ["Desarrollo de fármacos", "Ensayos clínicos", "Regulación farmacéutica"],
    duracion: "10 semanas",
    proyecto: "Protocolo de ensayo clínico fase I",
    bibliografía: ["Sato, Y. - Drug Discovery and Development", "Comer, S.P. - The Drug Development Process"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-005": {
    prerrequisitos: ["FAR-004 recomendado"],
    objetivos: ["Producir fármacos biotecnológicos", "Operar bioreactores", "Controlar calidad de biológicos"],
    competencias: ["Biotecnología farmacéutica", "Producción de biológicos", "Anticuerpos monoclonales"],
    duracion: "10 semanas",
    proyecto: "Proceso de producción de proteína terapéutica",
    bibliografía: ["Walsh, G. - Pharmaceutical Biotechnology", "Kuchler, M. - Therapeutic Proteins"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-006": {
    prerrequisitos: ["FAR-001 recomendado"],
    objetivos: ["Diseñar formas farmacéuticas", "Evaluar biodisponibilidad", "Asegurar estabilidad de formulaciones"],
    competencias: ["Galénica y formulación", "Liberación de fármacos", "Estabilidad farmacéutica"],
    duracion: "10 semanas",
    proyecto: "Formulación de forma farmacéutica de liberación modificada",
    bibliografía: ["Aulton, M.E. - Aulton's Pharmaceutics", "Martin, A. - Physical Pharmacy"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-007": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Aplicar atención farmacéutica", "Dispensar medicamentos", "Consejería al paciente"],
    competencias: ["Atención farmacéutica", "Dispensación de medicamentos", "Farmacia comunitaria"],
    duracion: "8 semanas",
    proyecto: "Programa de atención farmacéutica en farmacia comunitaria",
    bibliografía: ["Cipolle, R.J. - Pharmaceutical Care Practice", "Ring, M. - Pharmacy Practice"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-008": {
    prerrequisitos: ["FAR-002 recomendado"],
    objetivos: ["Detectar reacciones adversas", "Gestionar farmacovigilancia", "Aplicar seguridad post-comercialización"],
    competencias: ["Farmacovigilancia", "Seguridad del medicamento", "Gestión de riesgos"],
    duracion: "10 semanas",
    proyecto: "Sistema de farmacovigilancia para centro de salud",
    bibliografía: ["Strom, B.L. - Pharmacoepidemiology", "Mann, R.D. - Pharmacovigilance"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-009": {
    prerrequisitos: ["FAR-001 recomendado"],
    objetivos: ["Formular productos cosméticos", "Evaluar seguridad cosmética", "Aplicar normativa cosmética"],
    competencias: ["Cosmetología", "Formulación cosmética", "Seguridad de productos"],
    duracion: "10 semanas",
    proyecto: "Formulación de producto cosmético para cuidado de la piel",
    bibliografía: ["Draelos, Z.D. - Cosmetic Dermatology", "Schmitt, C.M. - Cosmetic Science and Technology"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología",
  },
  "far-010": {
    prerrequisitos: ["FAR-002, FAR-004 recomendados"],
    objetivos: ["Aplicar terapia farmacológica", "Practicar farmacia clínica", "Realizar farmacoeconomía"],
    competencias: ["Farmacia clínica", "Terapia farmacológica", "Farmacoeconomía"],
    duracion: "14 semanas",
    proyecto: "Intervención de farmacia clínica en paciente complejo",
    bibliografía: ["DiPiro, J.T. - Pharmacotherapy: A Pathophysiologic Approach", "Koda-Kimble, M.A. - Applied Therapeutics"],
    departamento: "FAR — Farmacia",
    descripcionDept: "Departamento de Farmacia y Biotecnología"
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

*Generado automáticamente por Open Knowledge - Generador de Docs FAR*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_FAR-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad FAR`);



