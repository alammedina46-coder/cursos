// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para PHY/ENG
// Lee definicion-cursos-phy.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-phy.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "phy-002": {
    prerrequisitos: ["PHY-001 (obligatorio)", "MAT-CAL-001 (obligatorio)"],
    objetivos: ["Aplicar leyes de Newton", "Resolver problemas de dinámica", "Usar leyes de conservación", "Analizar movimiento circular y oscilatorio"],
    competencias: ["Modelar sistemas mecánicos", "Resolver problemas de dinámica", "Analizar oscilaciones y movimientos periódicos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de un péndulo real — medición y modelado del movimiento de un péndulo.",
    bibliografia: ["Halliday (2013) Fundamentals of Physics", "Kleppner (2010) An Introduction to Mechanics"],
    departamento: "PHY-FIS",
    descripcionDept: "Física Clásica",
  },
  "phy-003": {
    prerrequisitos: ["PHY-002 (obligatorio)"],
    objetivos: ["Analizar movimiento en 1D y 2D", "Calcular velocidad y aceleración", "Aplicar leyes de Newton a problemas de contacto y fricción"],
    competencias: ["Resolver problemas de movimiento", "Analizar fuerzas de contacto", "Modelar proyectiles"],
    duracion: "4-6 semanas",
    proyecto: "Lanzamiento de proyectiles — medición experimental y teórica de trayectoria de proyectiles.",
    bibliografia: ["Halliday (2013) Fundamentals of Physics"],
    departamento: "PHY-FIS",
    descripcionDept: "Mecánica",
  },
  "phy-004": {
    prerrequisitos: ["PHY-002 (obligatorio)"],
    objetivos: ["Calcular trabajo y energía", "Aplicar conservación de energía", "Calcular potencia", "Analizar máquinas simples"],
    competencias: ["Resolver problemas de trabajo y energía", "Analizar eficiencia de sistemas mecánicos"],
    duracion: "3-4 semanas",
    proyecto: "Análisis de eficiencia de una polea — medición de trabajo y eficiencia en un sistema de poleas.",
    bibliografia: ["Halliday (2013) Fundamentals of Physics"],
    departamento: "PHY-FIS",
    descripcionDept: "Mecánica",
  },
  "phy-005": {
    prerrequisitos: ["PHY-002 (obligatorio)", "MAT-CAL-002 (obligatorio)"],
    objetivos: ["Entender leyes de termodinámica", "Analizar transferencia de calor", "Estudiar motores térmicos", "Comprender entropia"],
    competencias: ["Resolver problemas termodinámicos", "Analizar eficiencia de motores térmicos", "Comprender procesos térmicos"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de un motor térmico — cálculo de eficiencia de un ciclo termodinámico real o simulado.",
    bibliografia: ["Halliday (2013) Fundamentals of Physics", "Reif (1965) Fundamentals of Statistical and Thermal Physics"],
    departamento: "PHY-FIS",
    descripcionDept: "Termodinámica",
  },
  "phy-006": {
    prerrequisitos: ["PHY-002 (obligatorio)", "MAT-CAL-002 (obligatorio)"],
    objetivos: ["Analizar campos eléctricos y magnéticos", "Aplicar leyes de Gauss y Ohm", "Analizar circuitos DC", "Entender inducción electromagnética"],
    competencias: ["Resolver problemas de electromagnetismo", "Analizar circuitos eléctricos", "Comprender fenómenos magnéticos"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un circuito DC — diseño y medición de un circuito eléctrico simple.",
    bibliografia: ["Halliday (2013) Fundamentals of Physics", "Griffiths (2017) Introduction to Electrodynamics"],
    departamento: "PHY-FIS",
    descripcionDept: "Electromagnetismo",
  },
  "phy-007": {
    prerrequisitos: ["PHY-006 (obligatorio)"],
    objetivos: ["Analizar fenómenos ópticos", "Diseñar sistemas con lentes y espejos", "Entender interferencia y difracción", "Aplicar polarización"],
    competencias: ["Resolver problemas de óptica geométrica y ondulatoria", "Diseñar instrumentos ópticos simples"],
    duracion: "4-6 semanas",
    proyecto: "Construcción de un telescopio simple — montaje y análisis de un sistema óptico básico.",
    bibliografia: ["Hecht (2016) Optics", "Halliday (2013) Fundamentals of Physics"],
    departamento: "PHY-FIS",
    descripcionDept: "Óptica",
  },
  "phy-008": {
    prerrequisitos: ["PHY-002 (obligatorio)"],
    objetivos: ["Analizar ondas mecánicas", "Entender propagación del sonido", "Analizar acústica de espacios", "Aplicar efecto Doppler"],
    competencias: ["Resolver problemas de ondas", "Analizar fenómenos acústicos", "Diseñar espacios con consideraciones acústicas"],
    duracion: "4-6 semanas",
    proyecto: "Análisis acústico de una habitación — medición de reverberación y diseño de tratamiento acústico.",
    bibliografia: ["Halliday (2013) Fundamentals of Physics", "Rossing (2007) Springer Handbook of Acoustics"],
    departamento: "PHY-FIS",
    descripcionDept: "Ondas y Acústica",
  },
  "phy-009": {
    prerrequisitos: ["PHY-005 (obligatorio)", "PHY-006 (obligatorio)"],
    objetivos: ["Entender relatividad especial", "Comprender dualidad onda-partícula", "Analizar efecto fotoeléctrico", "Entender modelo atómico básico"],
    competencias: ["Resolver problemas de física moderna", "Aplicar conceptos cuánticos básicos", "Entender estructura atómica"],
    duracion: "6-8 semanas",
    proyecto: "Análisis del efecto fotoeléctrico — experimento o simulación del efecto fotoeléctrico con análisis de datos.",
    bibliografia: ["Krane (2012) Modern Physics", "Tipler (2002) Modern Physics"],
    departamento: "PHY-FIS",
    descripcionDept: "Física Moderna",
  },
  "phy-010": {
    prerrequisitos: ["PHY-009 (obligatorio)", "MAT-LIN-003 (obligatorio)"],
    objetivos: ["Aplicar formalismo cuántico", "Resolver ecuación de Schrödinger simple", "Entender estados propios y operadores", "Analizar túnel cuántico"],
    competencias: ["Resolver problemas de mecánica cuántica elemental", "Interpretar estados cuánticos", "Entender fenómenos cuánticos"],
    duracion: "8-10 semanas",
    proyecto: "Simulación de un pozo de potencial cuántico — resolución numérica de la ecuación de Schrödinger para un sistema simple.",
    bibliografia: ["Griffiths (2018) Introduction to Quantum Mechanics", "Sakurai (2010) Modern Quantum Mechanics"],
    departamento: "PHY-FIS",
    descripcionDept: "Mecánica Cuántica",
  },
  "eng-001": {
    prerrequisitos: ["PHY-002 (obligatorio)", "CHM-001 (obligatorio)"],
    objetivos: ["Entender propiedades de materiales", "Clasificar materiales", "Seleccionar materiales para aplicaciones", "Hacer pruebas mecánicas básicas"],
    competencias: ["Seleccionar materiales para diseños de ingeniería", "Interpretar pruebas mecánicas", "Entender comportamiento de materiales"],
    duracion: "6-8 semanas",
    proyecto: "Selección de materiales para un componente mecánico — análisis de requisitos y selección óptima de material.",
    bibliografia: ["Callister (2018) Materials Science and Engineering", "Ashby (2011) Materials Selection in Mechanical Design"],
    departamento: "PHY-ING",
    descripcionDept: "Ingeniería de Materiales",
  },
  "eng-002": {
    prerrequisitos: ["PHY-006 (obligatorio)"],
    objetivos: ["Analizar circuitos DC", "Aplicar leyes de Kirchhoff", "Usar teoremas de Thevenin y Norton", "Analizar respuesta transitoria simple"],
    competencias: ["Diseñar y analizar circuitos eléctricos", "Calcular voltajes y corrientes", "Simplificar circuitos complejos"],
    duracion: "4-6 semanas",
    proyecto: "Diseño de un circuito de alimentación — diseño y simulación de un circuito de suministro de energía.",
    bibliografia: ["Nilsson (2015) Electric Circuits", "Boylestad (2019) Introductory Circuit Analysis"],
    departamento: "PHY-ING",
    descripcionDept: "Circuitos Eléctricos",
  },
  "eng-003": {
    prerrequisitos: ["ENG-002 (obligatorio)"],
    objetivos: ["Analizar circuitos con diodos y transistores", "Diseñar amplificadores simples", "Entender puertas lógicas", "Analizar fuentes de alimentación"],
    competencias: ["Diseñar circuitos electrónicos básicos", "Analizar amplificadores", "Trabajar con componentes discretos e integrados"],
    duracion: "6-8 semanas",
    proyecto: "Amplificador de audio simple — diseño y montaje de un amplificador de audio básico.",
    bibliografia: ["Sedra (2016) Microelectronic Circuits", "Boylestad (2020) Electronic Devices and Circuit Theory"],
    departamento: "PHY-ING",
    descripcionDept: "Electrónica",
  },
  "eng-004": {
    prerrequisitos: ["MAT-CAL-002 (obligatorio)", "PHY-006 (obligatorio)"],
    objetivos: ["Analizar señales y sistemas", "Aplicar convolución", "Usar series y transformadas de Fourier", "Analizar respuesta en frecuencia"],
    competencias: ["Analizar señales en tiempo y frecuencia", "Diseñar sistemas LTI simples", "Interpretar espectros de frecuencia"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de frecuencia de una señal de audio — transformación de Fourier de una señal de sonido y análisis de componentes de frecuencia.",
    bibliografia: ["Oppenheim (2010) Signals and Systems", "Haykin (2014) Signals and Systems"],
    departamento: "PHY-ING",
    descripcionDept: "Señales y Sistemas",
  },
  "eng-005": {
    prerrequisitos: ["ENG-004 (obligatorio)", "MAT-OPT-001 (obligatorio)"],
    objetivos: ["Analizar sistemas de control", "Usar funciones de transferencia", "Evaluar estabilidad", "Diseñar controladores PID"],
    competencias: ["Diseñar sistemas de control básicos", "Analizar estabilidad", "Implementar control PID"],
    duracion: "6-8 semanas",
    proyecto: "Control de temperatura con PID — implementación de un controlador PID para regulación de temperatura.",
    bibliografia: ["Ogata (2010) Modern Control Engineering", "Nise (2019) Control Systems Engineering"],
    departamento: "PHY-ING",
    descripcionDept: "Control Automático",
  },
  "eng-rob-001": {
    prerrequisitos: ["ENG-003 (obligatorio)", "CSC-PRO-003 (obligatorio)", "ENG-005 (obligatorio)"],
    objetivos: ["Aplicar cinemática de robots", "Usar sensores y actuadores", "Planificar trayectorias", "Controlar brazos robóticos", "Introducirse a ROS"],
    competencias: ["Programar robots simples", "Calcular cinemática", "Integrar sensores en sistemas robóticos"],
    duracion: "8-10 semanas",
    proyecto: "Brazo robótico controlado — implementación de control de un brazo robótico con cinemática inversa.",
    bibliografia: ["Siciliano (2009) Robotics: Modelling, Planning and Control", "Corke (2011) Robotics, Vision and Control"],
    departamento: "PHY-ING",
    descripcionDept: "Robótica",
  },
  "eng-006": {
    prerrequisitos: ["ENG-002 (obligatorio)", "ENG-003 (obligatorio)"],
    objetivos: ["Programar PLC", "Diseñar sistemas de automatización", "Usar SCADA", "Integrar sensores y actuadores industriales", "Crear HMIs"],
    competencias: ["Desarrollar sistemas de automatización industrial", "Programar PLC", "Integrar sistemas de control de planta"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de automatización de línea de producción — diseño y programación de un sistema automatizado.",
    bibliografia: ["Bolton (2015) Programmable Logic Controllers", "Hughes (2016) Programmable Controllers"],
    departamento: "PHY-ING",
    descripcionDept: "Automatización Industrial",
  },
  "eng-007": {
    prerrequisitos: ["CSC-NET-001 (obligatorio)", "ENG-003 (obligatorio)"],
    objetivos: ["Diseñar arquitecturas de IoT", "Usar protocolos de IoT", "Conectar dispositivos", "Prototipar con microcontroladores", "Asegurar sistemas IoT"],
    competencias: ["Desarrollar proyectos de IoT", "Integrar dispositivos conectados", "Implementar seguridad básica en IoT"],
    duracion: "4-6 semanas",
    proyecto: "Estación meteorológica IoT — dispositivo conectado que envía datos a una plataforma en la nube.",
    bibliografia: ["Honbo (2016) The Internet of Things in the Cloud", "Raj (2017) Internet of Things: A Hands-on Approach"],
    departamento: "PHY-ING",
    descripcionDept: "Internet de las Cosas",
  },
  "eng-008": {
    prerrequisitos: ["PHY-005 (obligatorio)", "ENG-002 (obligatorio)"],
    objetivos: ["Entender sistemas de generación y distribución de energía", "Analizar sistemas de potencia", "Comprender energías renovables", "Analizar almacenamiento y redes inteligentes"],
    competencias: ["Diseñar sistemas básicos de distribución de energía", "Evaluar opciones de energía renovable", "Entender operación de redes eléctricas"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de un sistema solar residencial — dimensionamiento y diseño de una instalación solar para una vivienda.",
    bibliografia: ["Grainger (1994) Power System Analysis", "Twidell (2006) Renewable Energy Resources"],
    departamento: "PHY-ING",
    descripcionDept: "Sistemas de Energía"
  }
};

const CHECKLIST_ITEMS = [
  { id: "objetivos", texto: "Tiene objetivos de aprendizaje medibles."},
  { id: "prerrequisitos", texto: "Tiene prerrequisitos correctamente definidos."},
  { id: "secuencia", texto: "La secuencia pedagógica es coherente."},
  { id: "no-presupone", texto: "No presupone conocimientos no enseñados."},
  { id: "explicaciones", texto: "Las explicaciones son completas y correctas."},
  { id: "ejemplos", texto: "Los ejemplos están verificados."},
  { id: "ejercicios", texto: "Los ejercicios tienen soluciones o criterios de corrección."},
  { id: "evaluaciones", texto: "Las evaluaciones miden los objetivos del curso."},
  { id: "proyecto", texto: "Tiene un proyecto o aplicación integradora cuando corresponde."},
  { id: "bibliografia", texto: "Tiene fuentes bibliográficas verificables."},
  { id: "actualidad", texto: "Tiene revisión de actualidad cuando corresponde."},
  { id: "accesibilidad", texto: "Tiene revisión de accesibilidad y legibilidad."},
  { id: "version-revisor", texto: "Tiene versión y responsable de revisión."},
];

const EVALUATION_TYPES = [
  { id: "diagnostico", nombre: "Diagnóstico", descripcion: "Evaluación inicial para conocer el nivel del estudiante."},
  { id: "formativa", nombre: "Formativa", descripcion: "Evaluación durante el aprendizaje para retroalimentar."},
  { id: "practica", nombre: "Práctica", descripcion: "Ejercicios prácticos para consolidar conocimientos."},
  { id: "integrativa", nombre: "Integrativa", descripcion: "Evaluación que integra varios módulos del curso."},
  { id: "final", nombre: "Final", descripcion: "Evaluación final de certificación del curso."},
];

function generarDoc(curso, info) {
  const modulosHtml = curso.modulos.map((mod, mi) => {
    const leccionesHtml = mod.lecciones.map((le, li) => {
      const num = (mi + 1).toString().padStart(2, "0") + "-" + (li + 1).toString().padStart(2, "0");
      const idLeccion = `${curso.cursoId}-M${(mi + 1).toString().padStart(2, "0")}-L${(li + 1).toString().padStart(2, "0")}`;
      return `        - **Lección ${num}** [${le.titulo}] (${le.archivo}) — ID: ${idLeccion}`;
    }).join("\n");
    return `    - **Módulo ${mi + 1}: ${mod.titulo}**\n${leccionesHtml}`;
  }).join("\n");

  const prerrequisitosHtml = info.prerrequisitos.map(p => `    - ${p}`).join("\n");
  const objetivosHtml = info.objetivos.map(o => `    - ${o}`).join("\n");
  const competenciasHtml = info.competencias.map(c => `    - ${c}`).join("\n");
  const bibliografiaHtml = info.bibliografia.map(b => `    - ${b}`).join("\n");
  const checklistHtml = CHECKLIST_ITEMS.map(i => `    - [ ] ${i.texto}`).join("\n");
  const evaluacionesHtml = EVALUATION_TYPES.map(e => `    - **${e.nombre}**: ${e.descripcion}`).join("\n");

  return `# ${curso.titulo}

**ID del curso:** ${curso.cursoId}
**Facultad:** PHY/ENG — Física e Ingeniería
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** content/facultades/fisica-e-ingenieria/cursos/${curso.cursoId}/index.html
**Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md
**Fecha de creación:** 9 de diciembre de 2026
**Última actualización:** 9 de diciembre de 2026

---

## 1. Descripción del curso

${curso.descripcion}

---

## 2. Prerrequisitos

${prerrequisitosHtml}

---

## 3. Objetivos de aprendizaje

${objetivosHtml}

---

## 4. Competencias

${competenciasHtml}

---

## 5. Audiencia objetivo

- Estudiantes sin conocimientos previos en ${curso.titulo.toLowerCase()}
- Personas interesadas en ${curso.titulo.toLowerCase()}
- Estudiantes de nivel ${curso.nivel} de la Facultad de Física e Ingeniería

---

## 6. Duración estimada

${info.duracion}

---

## 7. Módulos y lecciones

${modulosHtml}

---

## 8. Proyecto final

**Título:** ${info.proyecto}
**Descripción:** Proyecto integrador que aplica los conceptos aprendidos a lo largo del curso.

---

## 9. Bibliografía

${bibliografiaHtml}

---

## 10. Tipos de evaluación (5 tipos)

${evaluacionesHtml}

---

## 11. Estados de progreso del estudiante

- **not_started**: No iniciado
- **in_progress**: En progreso
- **practiced**: Practicado
- **mastered**: Dominado

---

## 12. Checklist de publicación (13 ítems)

${checklistHtml}

---

## 13. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 9 de diciembre de 2026 | Versión inicial | Open Knowledge |

---

*Generado automáticamente por Open Knowledge — Sistema de generación de cursos académicos*
`;
}

// Generar todos los docs
let generados = 0;
for (const curso of cursos) {
  const info = infoExtra[curso.id];
  if (!info) {
    console.log(`  SALTADO: ${curso.id} (sin info extra)`);
    continue;
  }
  const nombreArchivo = `COURSE_${curso.cursoId.replace("-", "_")}.md`;
  const rutaArchivo = path.join("docs", nombreArchivo);
  const contenido = generarDoc(curso, info);
  fs.writeFileSync(rutaArchivo, contenido, "utf8");
  generados++;
  console.log(`  CREADO: ${nombreArchivo}`);
}

console.log(`\nTotal: ${generados} docs generados en docs/`);




