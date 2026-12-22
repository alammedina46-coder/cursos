// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para CSC
// Lee definicion-cursos-csc.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-csc.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "csc-pro-001": {
    prerrequisitos: ["CSC-FOU-001 (recomendado)", "MAT-DIS-002 (recomendado)"],
    objetivos: ["Diseñar algoritmos eficientes", "Escribir pseudocódigo claro", "Resolver problemas con diagramas de flujo", "Implementar soluciones básicas en cualquier lenguaje"],
    competencias: ["Pensamiento computacional", "Análisis de problemas", "Diseño de algoritmos"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de gestión de inventarios — diseño completo con algoritmos y diagramas de flujo",
    bibliografia: ["Cormen et al. (2009) Introduction to Algorithms", "Pseudocódigo y diagramas de flujo — Editorial McGraw-Hill"],
    departamento: "CSC-PRO",
    descripcionDept: "Fundamentos de programación",
  },
  "csc-pro-002": {
    prerrequisitos: ["CSC-PRO-001 (obligatorio)"],
    objetivos: ["Escribir programas en C", "Manipular memoria con punteros", "Manejar archivos en C", "Compilar y depurar código C"],
    competencias: ["Programación de bajo nivel", "Gestión de memoria", "Sistemas embebidos básicos"],
    duracion: "8-10 semanas",
    proyecto: "Gestor de contactos en C — almacenamiento en archivos y manejo de memoria dinámica",
    bibliografia: ["Kernighan & Ritchie (1988) The C Programming Language", "Deitel & Deitel (2016) C How to Program"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación en C",
  },
  "csc-pro-003": {
    prerrequisitos: ["CSC-PRO-001 (obligatorio)"],
    objetivos: ["Escribir programas en Python", "Usar estructuras de datos de Python", "Aplicar POO en Python", "Trabajar con archivos y excepciones"],
    competencias: ["Programación en Python", "Análisis de datos básico", "Automatización de tareas"],
    duracion: "8-10 semanas",
    proyecto: "Analizador de datos en Python — lectura de CSV, procesamiento y generación de reportes",
    bibliografia: ["Lutz (2013) Learning Python", "Van Rossum & Drake (2009) Python 3 Reference"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación en Python",
  },
  "csc-pro-004": {
    prerrequisitos: ["CSC-PRO-002 (obligatorio)"],
    objetivos: ["Escribir programas en C++", "Aplicar POO en C++", "Usar plantillas y STL", "Gestionar memoria con smart pointers"],
    competencias: ["Programación en C++", "POO avanzada", "Desarrollo de sistemas de alto rendimiento"],
    duracion: "8-10 semanas",
    proyecto: "Sistema de gestión en C++ — aplicación de escritorio con POO y STL",
    bibliografia: ["Stroustrup (2013) The C++ Programming Language", "Lippman et al. (2012) C++ Primer"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación en C++",
  },
  "csc-pro-005": {
    prerrequisitos: ["CSC-PRO-001 (obligatorio)"],
    objetivos: ["Escribir programas en Java", "Aplicar POO en Java", "Usar colecciones y genéricos", "Trabajar con JDBC y archivos"],
    competencias: ["Programación en Java", "Desarrollo empresarial", "Bases de datos con Java"],
    duracion: "8-10 semanas",
    proyecto: "Sistema de inventario en Java — aplicación de escritorio con base de datos",
    bibliografia: ["Schildt (2018) Java: The Complete Reference", "Horstmann (2018) Core Java"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación en Java",
  },
  "csc-pro-006": {
    prerrequisitos: ["CSC-PRO-001 (obligatorio)"],
    objetivos: ["Escribir programas en JavaScript", "Manipular el DOM", "Manejar eventos del navegador", "Consumir APIs con Fetch"],
    competencias: ["Desarrollo web frontend", "JavaScript moderno", "Interactividad web"],
    duracion: "8-10 semanas",
    proyecto: "App web con JavaScript — aplicación de una sola página con consumo de API",
    bibliografia: ["Flanagan (2020) JavaScript: The Definitive Guide", "Marijn Haverbeke (2018) Eloquent JavaScript"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación en JavaScript",
  },
  "csc-pro-007": {
    prerrequisitos: ["CSC-PRO-006 (obligatorio)"],
    objetivos: ["Escribir código tipado en TypeScript", "Usar interfaces y clases", "Aplicar tipos genéricos", "Compilar TypeScript a JavaScript"],
    competencias: ["TypeScript", "Tipado estático", "Desarrollo frontend con tipos"],
    duracion: "6-8 semanas",
    proyecto: "Biblioteca de componentes tipados — librería reutilizable en TypeScript",
    bibliografia: ["Basarat (2017) TypeScript Deep Dive", "Vanderkam (2018) Effective TypeScript"],
    departamento: "CSC-PRO",
    descripcionDept: "TypeScript",
  },
  "csc-pro-008": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Aplicar principios de POO", "Usar herencia y polimorfismo", "Diseñar con interfaces y clases abstractas", "Aplicar principios SOLID"],
    competencias: ["Diseño orientado a objetos", "Arquitectura de software", "Principios SOLID"],
    duracion: "8-10 semanas",
    proyecto: "Diseño POO completo — modelado de dominio con diagramas UML y código",
    bibliografia: ["Gamma et al. (1994) Design Patterns", "Martin (2008) Clean Code"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación Orientada a Objetos",
  },
  "csc-pro-009": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Escribir código funcional", "Usar funciones de orden superior", "Aplicar inmutabilidad", "Trabajar con recursión y currying"],
    competencias: ["Programación funcional", "Inmutabilidad", "Composición de funciones"],
    duracion: "8-10 semanas",
    proyecto: "Aplicación funcional — procesamiento de datos con funciones puras y composición",
    bibliografia: ["Bird & Wadler (1988) Introduction to Functional Programming", "Hutton (2016) Programming in Haskell"],
    departamento: "CSC-PRO",
    descripcionDept: "Programación funcional",
  },
  "csc-pro-010": {
    prerrequisitos: ["CSC-PRO-008 (obligatorio)", "CSC-PRO-009 (obligatorio)"],
    objetivos: ["Comparar paradigmas de programación", "Elegir el paradigma adecuado según el problema", "Identificar cuándo usar cada enfoque", "Diseñar sistemas con paradigmas mixtos"],
    competencias: ["Análisis comparativo de paradigmas", "Diseño de arquitectura de software", "Toma de decisiones técnicas"],
    duracion: "10-12 semanas",
    proyecto: "Comparativa de paradigmas — misma funcionalidad implementada con diferentes paradigmas",
    bibliografia: ["Van Roy & Haridi (2004) Concepts, Techniques, and Models of Computer Programming", "Gabriel (1996) Patterns of Software"],
    departamento: "CSC-PRO",
    descripcionDept: "Paradigmas de programación",
  },
  "csc-dbs-001": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Diseñar bases de datos relacionales", "Escribir consultas SQL avanzadas", "Aplicar normalización", "Gestionar transacciones ACID"],
    competencias: ["Diseño de bases de datos", "SQL avanzado", "Modelado de datos"],
    duracion: "10-12 semanas",
    proyecto: "Base de datos empresarial — diseño completo con diagrama ER, SQL y consultas",
    bibliografia: ["Elmasri & Navathe (2016) Fundamentals of Database Systems", "Silberschatz et al. (2019) Database System Concepts"],
    departamento: "CSC-DBS",
    descripcionDept: "Bases de datos",
  },
  "csc-dbs-002": {
    prerrequisitos: ["CSC-DBS-001 (obligatorio)"],
    objetivos: ["Escribir consultas analíticas con SQL", "Usar CTEs y funciones de ventana", "Analizar series temporales", "Optimizar consultas de análisis"],
    competencias: ["Análisis de datos con SQL", "Consultas analíticas avanzadas", "Business Intelligence básico"],
    duracion: "8-10 semanas",
    proyecto: "Dashboard SQL — análisis de ventas con consultas complejas y agregaciones",
    bibliografia: ["Itzik Ben-Gan (2015) T-SQL Querying", "Dan Tow (2003) SQL Tuning"],
    departamento: "CSC-DBS",
    descripcionDept: "SQL para análisis",
  },
  "csc-net-001": {
    prerrequisitos: ["CSC-FOU-001 (recomendado)"],
    objetivos: ["Entender el modelo OSI y TCP/IP", "Configurar direccionamiento IP", "Entender protocolos de red", "Configurar redes básicas"],
    competencias: ["Administración de redes", "Diagnóstico de conectividad", "Configuración de red local"],
    duracion: "8-10 semanas",
    proyecto: "Configuración de red empresarial — diseño de red local con direccionamiento y servicios",
    bibliografia: ["Kurose & Ross (2021) Computer Networking", "Comer (2018) Computer Networks and Internets"],
    departamento: "CSC-NET",
    descripcionDept: "Redes informáticas",
  },
  "csc-net-002": {
    prerrequisitos: ["CSC-NET-001 (obligatorio)", "CSC-OPS-001 (obligatorio)"],
    objetivos: ["Diseñar sistemas distribuidos", "Aplicar consistencia y replicación", "Implementar tolerancia a fallos", "Trabajar con microservicios"],
    competencias: ["Arquitectura distribuida", "Sistemas tolerantes a fallos", "Microservicios"],
    duracion: "10-12 semanas",
    proyecto: "Sistema de mensajería distribuida — arquitectura con múltiples nodos y consenso",
    bibliografia: ["Coulouris et al. (2011) Distributed Systems", "Kleppmann (2017) Designing Data-Intensive Applications"],
    departamento: "CSC-NET",
    descripcionDept: "Sistemas distribuidos",
  },
  "csc-ops-001": {
    prerrequisitos: ["CSC-FOU-001 (obligatorio)"],
    objetivos: ["Entender la estructura de un SO", "Gestionar procesos y hilos", "Aplicar algoritmos de planificación", "Entender memoria virtual y sistemas de archivos"],
    competencias: ["Administración de sistemas operativos", "Análisis de rendimiento de SO", "Programación de sistemas"],
    duracion: "10-12 semanas",
    proyecto: "Simulador de planificador — implementación de algoritmos de planificación de procesos",
    bibliografia: ["Silberschatz et al. (2018) Operating System Concepts", "Tanenbaum (2015) Modern Operating Systems"],
    departamento: "CSC-OPS",
    descripcionDept: "Sistemas operativos",
  },
  "csc-ops-002": {
    prerrequisitos: ["CSC-OPS-001 (obligatorio)", "CSC-PRO-003 (obligatorio)"],
    objetivos: ["Programar concurrentemente", "Aplicar sincronización de hilos", "Usar modelos de actores y paso de mensajes", "Optimizar paralelismo de datos"],
    competencias: ["Programación concurrente", "Sincronización de hilos", "Computación paralela"],
    duracion: "10-12 semanas",
    proyecto: "Procesamiento paralelo de datos — aplicación con múltiples hilos y sincronización",
    bibliografia: ["Goetz et al. (2006) Java Concurrency in Practice", "Anderson & Dahlin (2014) Principles of Concurrent and Distributed Programming"],
    departamento: "CSC-OPS",
    descripcionDept: "Concurrencia y paralelismo",
  },
  "csc-arc-001": {
    prerrequisitos: ["CSC-FOU-001 (obligatorio)"],
    objetivos: ["Entender la organización de computadoras", "Programar en ensamblador", "Entender jerarquía de memoria", "Aplicar pipelining"],
    competencias: ["Arquitectura de computadoras", "Programación a bajo nivel", "Análisis de rendimiento de hardware"],
    duracion: "10-12 semanas",
    proyecto: "Simulador de CPU — implementación de un procesador simple con ciclo de instrucción",
    bibliografia: ["Patterson & Hennessy (2017) Computer Organization and Design", "Stallings (2015) Computer Organization and Architecture"],
    departamento: "CSC-ARC",
    descripcionDept: "Arquitectura de computadoras",
  },
  "csc-arc-002": {
    prerrequisitos: ["CSC-PRO-002 (obligatorio)", "CSC-ARC-001 (obligatorio)"],
    objetivos: ["Entender fases de compilación", "Implementar análisis léxico y sintáctico", "Generar código intermedio", "Optimizar código generado"],
    competencias: ["Construcción de compiladores", "Análisis de lenguajes", "Generación de código"],
    duracion: "12-14 semanas",
    proyecto: "Compilador de lenguaje pequeño — implementación completa de un compilador funcional",
    bibliografia: ["Aho et al. (2006) Compilers: Principles, Techniques, and Tools", "Cooper & Torczon (2011) Engineering a Compiler"],
    departamento: "CSC-ARC",
    descripcionDept: "Compiladores e intérpretes",
  },
  "csc-swe-001": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Aplicar ciclo de vida del software", "Usar metodologías ágiles", "Definir requisitos de software", "Aplicar pruebas y aseguramiento de calidad"],
    competencias: ["Ingeniería de software", "Gestión de proyectos de software", "Aseguramiento de calidad"],
    duracion: "12-14 semanas",
    proyecto: "Plan de desarrollo de software — documentación completa de un proyecto de software",
    bibliografia: ["Pressman (2019) Software Engineering", "Sommerville (2016) Software Engineering"],
    departamento: "CSC-SWE",
    descripcionDept: "Ingeniería de software",
  },
  "csc-swe-002": {
    prerrequisitos: ["CSC-PRO-008 (obligatorio)"],
    objetivos: ["Aplicar patrones de diseño GoF", "Identificar y usar anti-patrones", "Aplicar refactoring", "Diseñar con patrones creacionales, estructurales y comportamentales"],
    competencias: ["Diseño con patrones", "Refactoring de código", "Arquitectura de software orientada a objetos"],
    duracion: "10-12 semanas",
    proyecto: "Aplicación de patrones — refactoring de código legacy usando patrones de diseño",
    bibliografia: ["Gamma et al. (1994) Design Patterns", "Fowler (1999) Refactoring"],
    departamento: "CSC-SWE",
    descripcionDept: "Patrones de diseño",
  },
  "csc-tst-001": {
    prerrequisitos: ["MAT-DIS-001 (obligatorio)", "CSC-PRO-001 (obligatorio)"],
    objetivos: ["Entender autómatas y lenguajes formales", "Diseñar máquinas de Turing", "Aplicar conceptos de decidibilidad", "Analizar complejidad computacional"],
    competencias: ["Teoría de la computación", "Análisis de complejidad", "Diseño de autómatas"],
    duracion: "10-12 semanas",
    proyecto: "Demostración de NP-completitud — reducción formal de un problema conocido",
    bibliografia: ["Sipser (2012) Introduction to the Theory of Computation", "Hopcroft & Ullman (1979) Introduction to Automata Theory"],
    departamento: "CSC-TST",
    descripcionDept: "Teoría de la computación",
  },
  "csc-emb-001": {
    prerrequisitos: ["CSC-PRO-002 (obligatorio)", "CSC-OPS-001 (obligatorio)"],
    objetivos: ["Programar microcontroladores en C", "Configurar GPIO y periféricos", "Usar interrupciones y temporizadores", "Comunicar con sensores vía I2C/SPI/UART"],
    competencias: ["Programación embebida", "Interfaz hardware-software", "Sistemas en tiempo real"],
    duracion: "10-12 semanas",
    proyecto: "Sistema embebido con sensores — dispositivo IoT con lectura de sensores y comunicación",
    bibliografia: ["Yiu (2020) The Definitive Guide to ARM Cortex-M", "Michael Barr & Anthony Massa (2006) Programming Embedded Systems"],
    departamento: "CSC-EMB",
    descripcionDept: "Sistemas embebidos",
  },
  "csc-mob-001": {
    prerrequisitos: ["CSC-PRO-006 (obligatorio)", "SWE-FRO-004 (obligatorio)"],
    objetivos: ["Desarrollar aplicaciones móviles", "Diseñar interfaces de usuario móviles", "Consumir APIs REST desde apps móviles", "Desplegar aplicaciones en tiendas"],
    competencias: ["Desarrollo móvil", "UI/UX móvil", "Integración de servicios backend"],
    duracion: "10-12 semanas",
    proyecto: "Aplicación móvil completa — app con interfaz, almacenamiento local y consumo de API",
    bibliografia: ["Philipp (2020) React Native in Action", "Griffiths (2015) Swift Development with Cocoa"],
    departamento: "CSC-MOB",
    descripcionDept: "Desarrollo móvil"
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
**Facultad:** CSC — Computación
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** content/facultades/ciencias-de-la-computacion/cursos/${curso.cursoId}/index.html
**Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md
**Fecha de creación:** 6 de diciembre de 2026
**Última actualización:** 6 de diciembre de 2026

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
- Estudiantes de nivel ${curso.nivel} de la Facultad de Computación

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
| 1.0.0 | 6 de diciembre de 2026 | Versión inicial | Open Knowledge |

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



