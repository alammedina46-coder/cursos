// ============================================================================
// Open Knowledge - Generador de docs académicos para Facultad ROB
// Genera docs/COURSE_ROB-*.md con 17 campos académicos cada uno
// ============================================================================

const fs = require("fs");
const path = require("path");
const cursos = require("./definicion-cursos-rob.js");

const DEST_DIR = path.join(__dirname, "..", "docs");

function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const infoExtra = {
  "rob-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender los fundamentos de la robótica", "Identificar componentes de un robot", "Conocer conceptos básicos de cinemática"],
    competencias: ["Pensamiento sistémico", "Conocimiento de componentes robóticos", "Comprensión de movimiento robótico"],
    duracion: "8 semanas",
    proyecto: "Diseño conceptual de un robot móvil simple",
    bibliografia: ["Siciliano, B. - Robotics: Modelling, Planning and Control", "Craig, J.J. - Introduction to Robotics"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-002": {
    prerrequisitos: ["ROB-001 recomendado"],
    objetivos: ["Programar robots usando ROS", "Implementar arquitecturas de control", "Simular entornos robóticos"],
    competencias: ["Programación en Python/C++ para robótica", "Uso de ROS", "Simulación robótica"],
    duracion: "10 semanas",
    proyecto: "Programar un robot simulado para navegación autónoma",
    bibliografia: ["Quigley, M. - A Gentle Introduction to ROS", "Lentin, J. - ROS Robotics Projects"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-003": {
    prerrequisitos: ["ROB-001 recomendado"],
    objetivos: ["Identificar tipos de sensores robóticos", "Aplicar visión por computadora", "Realizar fusione de sensores"],
    competencias: ["Uso de sensores robóticos", "Procesamiento de imágenes", "Localización y mapeo"],
    duracion: "10 semanas",
    proyecto: "Sistema de percepción para detección de objetos",
    bibliografia: ["Siegwart, R. - Introduction to Autonomous Mobile Robots", "Trucco, E. - Computer Vision"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-004": {
    prerrequisitos: ["ROB-001 recomendado"],
    objetivos: ["Conocer tipos de actuadores", "Controlar motores eléctricos", "Diseñar sistemas de transmisión"],
    competencias: ["Control de actuadores", "Diseño de transmisión", "Mantenimiento de sistemas de movimiento"],
    duracion: "10 semanas",
    proyecto: "Brazo robótico con 3 grados de libertad",
    bibliografia: ["Nise, N.S. - Control Systems Engineering", "Merlet, J.P. - Parallel Robots"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-005": {
    prerrequisitos: ["ROB-004 recomendado"],
    objetivos: ["Programar PLCs", "Implementar sistemas SCADA", "Integrar robots con PLC"],
    competencias: ["Programación de PLC", "Sistemas SCADA/HMI", "Automatización industrial"],
    duracion: "10 semanas",
    proyecto: "Celda de automatización con robot y PLC",
    bibliografia: ["Bolton, W. - Programmable Logic Controllers", "Nolan, D.T. - Fundamentals of Industrial Instrumentation"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-006": {
    prerrequisitos: ["ROB-001, ROB-003 recomendados"],
    objetivos: ["Implementar SLAM", "Planear rutas autónomas", "Navegar robots móviles"],
    competencias: ["Navegación autónoma", "SLAM", "Planeamiento de rutas"],
    duracion: "12 semanas",
    proyecto: "Robot móvil autónomo con navegación SLAM",
    bibliografia: ["Thrun, S. - Probabilistic Robotics", "Lozano-Pérez, T. - Robot Motion Planning"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-007": {
    prerrequisitos: ["ROB-004 recomendado"],
    objetivos: ["Diseñar brazos robóticos", "Aplicar cinemática de manipuladores", "Controlar precisión de movimiento"],
    competencias: ["Diseño de manipuladores", "Cinemática robótica", "Control de precisión"],
    duracion: "12 semanas",
    proyecto: "Brazo robótico para tarea de ensamblaje",
    bibliografia: ["Spong, M.W. - Robot Modeling and Control", "Sciavicco, L. - Robotics: Modelling, Planning and Control"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-008": {
    prerrequisitos: ["ROB-001, ROB-007 recomendados"],
    objetivos: ["Conocer robots quirúrgicos", "Entender prótesis robóticas", "Aplicar normativa médica"],
    competencias: ["Robótica médica", "Prótesis y exoesqueletos", "Normativa sanitaria"],
    duracion: "12 semanas",
    proyecto: "Diseño de exoesqueleto de rehabilitación",
    bibliografia: ["Dario, P. - Medical Robotics", "Webster, R.J. - Design of Mechanisms for Robotic Surgery"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-009": {
    prerrequisitos: ["ROB-001 recomendado"],
    objetivos: ["Diseñar robots de servicio", "Implementar interacción humano-robot", "Aplicar ética en robótica social"],
    competencias: ["Robots de servicio", "Interacción humano-robot", "Ética robótica"],
    duracion: "12 semanas",
    proyecto: "Robot asistente para el hogar",
    bibliografia: ["Breazeal, C. - Designing Sociable Robots", "Bartneck, C. - Human-Robot Interaction"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización",
  },
  "rob-010": {
    prerrequisitos: ["ROB-002, ROB-006 recomendados"],
    objetivos: ["Aplicar aprendizaje por refuerzo", "Implementar visión artificial avanzada", "Coordinar sistemas multi-robot"],
    competencias: ["RL para robótica", "Visión artificial", "Sistemas multi-robot"],
    duracion: "14 semanas",
    proyecto: "Sistema multi-robot coordinado con IA",
    bibliografia: ["Sutton, R.S. - Reinforcement Learning", "Goodfellow, I. - Deep Learning"],
    departamento: "ROB — Robótica",
    descripcionDept: "Departamento de Robótica y Automatización"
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

*Generado automáticamente por Open Knowledge - Generador de Docs ROB*
`;
}

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

for (const curso of cursos) {
  const fileName = `COURSE_ROB-${curso.cursoId.split("-")[1]}.md`;
  const filePath = path.join(DEST_DIR, fileName);
  fs.writeFileSync(filePath, generarDoc(curso));
  console.log(`Generado: ${fileName}`);
}

console.log(`\n✅ Generados ${cursos.length} docs para Facultad ROB`);



