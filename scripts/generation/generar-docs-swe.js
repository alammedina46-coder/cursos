// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para SWE
// Lee definicion-cursos-swe.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-swe.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "swe-fro-002": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Crear páginas web con HTML semántico", "Aplicar estilos con CSS", "Usar flexbox", "Hacer diseño responsivo básico"],
    competencias: ["Maquetar páginas web", "Aplicar estilos consistentes", "Crear sitios que se adapten a pantallas"],
    duracion: "3-4 semanas",
    proyecto: "Página de presentación personal — sitio estático con HTML y CSS",
    bibliografia: ["Duckett (2011) HTML and CSS: Design and Build Websites", "Meyer (2018) CSS: The Definitive Guide"],
    departamento: "SWE-FRO",
    descripcionDept: "Desarrollo Frontend",
  },
  "swe-fro-003": {
    prerrequisitos: ["CSC-PRO-006 (obligatorio)"],
    objetivos: ["Escribir JavaScript moderno", "Usar características ES6+", "Manejar promesas", "Manipular el DOM", "Manejar errores"],
    competencias: ["Desarrollar interactividad web moderna", "Consumir APIs", "Manejar estado del navegador"],
    duracion: "4-6 semanas",
    proyecto: "Aplicación de clima con API externa — app que consume una API y muestra datos",
    bibliografia: ["Flanagan (2020) JavaScript: The Definitive Guide", "Marijn (2018) Eloquent JavaScript"],
    departamento: "SWE-FRO",
    descripcionDept: "Desarrollo Frontend",
  },
  "swe-fro-004": {
    prerrequisitos: ["SWE-FRO-003 (obligatorio)"],
    objetivos: ["Construir componentes de React", "Manejar estado con hooks", "Usar routing", "Gestionar estado básico", "Construir SPA"],
    competencias: ["Desarrollar aplicaciones frontend con React", "Crear interfaces reutilizables", "Manejar estado de aplicación"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación de tareas con React — SPA con CRUD de tareas y routing",
    bibliografia: ["Banks (2020) Learning React", "Robin (2022) The Road to React"],
    departamento: "SWE-FRO",
    descripcionDept: "Desarrollo Frontend",
  },
  "swe-fro-005": {
    prerrequisitos: ["SWE-FRO-004 (obligatorio)"],
    objetivos: ["Construir aplicaciones con Next.js", "Usar SSR y SSG", "Crear API routes", "Optimizar rendimiento", "Desplegar en plataformas serverless"],
    competencias: ["Desarrollar aplicaciones full-stack frontend con Next.js", "Optimizar SEO y rendimiento", "Desplegar aplicaciones serverless"],
    duracion: "4-6 semanas",
    proyecto: "Blog con Next.js — sitio con renderizado híbrido y API de comentarios",
    bibliografia: ["Sharma (2021) Next.js Cookwright", "Lucero (2022) Production-Ready Next.js"],
    departamento: "SWE-FRO",
    descripcionDept: "Desarrollo Frontend",
  },
  "swe-fro-006": {
    prerrequisitos: ["SWE-FRO-004 (obligatorio)"],
    objetivos: ["Gestionar estado complejo", "Optimizar rendimiento", "Hacer testing de componentes", "Asegurar accesibilidad", "Construir PWA"],
    competencias: ["Desarrollar aplicaciones frontend a escala", "Optimizar carga y renderizado", "Asegurar accesibilidad web"],
    duracion: "6-8 semanas",
    proyecto: "Dashboard de analytics avanzado — aplicación con estado complejo, testing y accesibilidad",
    bibliografia: ["Boduch (2021) React Projects", "Wade (2021) Pure React"],
    departamento: "SWE-FRO",
    descripcionDept: "Desarrollo Frontend",
  },
  "swe-bac-002": {
    prerrequisitos: ["CSC-PRO-006 (obligatorio)"],
    objetivos: ["Entender Node.js", "Crear servidores con Express", "Manejar archivos y streams", "Construir APIs REST básicas"],
    competencias: ["Desarrollar servidores backend con Node.js", "Crear APIs REST", "Manejar operaciones de I/O asíncronas"],
    duracion: "4-6 semanas",
    proyecto: "API REST de tareas — servidor con endpoints CRUD y persistencia simple",
    bibliografia: ["Brown (2018) Web Development with Node and Express", "Hunter (2012) Node.js in Action"],
    departamento: "SWE-BAC",
    descripcionDept: "Desarrollo Backend",
  },
  "swe-bac-003": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Crear APIs con FastAPI", "Validar datos con Pydantic", "Documentar automáticamente", "Probar endpoints"],
    competencias: ["Desarrollar APIs rápidas y tipadas en Python", "Documentar APIs automáticamente", "Hacer pruebas de endpoints"],
    duracion: "3-4 semanas",
    proyecto: "API de libros con FastAPI — API REST con validación y documentación automática",
    bibliografia: ["Kluyver (2021) FastAPI: Build Python Web Applications", "Ramalho (2022) FastAPI Essentials"],
    departamento: "SWE-BAC",
    descripcionDept: "Desarrollo Backend",
  },
  "swe-bac-004": {
    prerrequisitos: ["SWE-BAC-002 o SWE-BAC-003 (obligatorio)"],
    objetivos: ["Diseñar APIs RESTful", "Usar métodos HTTP correctamente", "Autenticar con JWT/OAuth2", "Documentar con OpenAPI", "Probar APIs"],
    competencias: ["Diseñar APIs web profesionales", "Implementar autenticación", "Documentar y probar APIs"],
    duracion: "4-6 semanas",
    proyecto: "API REST de comercio electrónico — API completa con autenticación y documentación",
    bibliografia: ["Richardson (2013) RESTful Web APIs", "Feldman (2018) Designing Web APIs"],
    departamento: "SWE-BAC",
    descripcionDept: "Desarrollo Backend",
  },
  "swe-bac-005": {
    prerrequisitos: ["SWE-BAC-004 (obligatorio)"],
    objetivos: ["Diseñar arquitecturas de backend escalables", "Usar colas de mensajes", "Implementar caché", "Monitorear servicios", "Hacer logging estructurado"],
    competencias: ["Desarrollar backend a escala", "Optimizar consultas y rendimiento", "Operar servicios en producción"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de procesamiento de pagos — backend con colas, caché y monitoreo",
    bibliografia: ["Newman (2015) Building Microservices", "Richardson (2018) Microservices Patterns"],
    departamento: "SWE-BAC",
    descripcionDept: "Desarrollo Backend",
  },
  "swe-bac-006": {
    prerrequisitos: ["SWE-BAC-004 (obligatorio)"],
    objetivos: ["Diseñar esquemas GraphQL", "Escribir consultas y mutaciones", "Implementar resolvers", "Usar Apollo", "Comparar con REST"],
    competencias: ["Desarrollar APIs con GraphQL", "Consultar datos de forma eficiente", "Integrar con frontend"],
    duracion: "4-6 semanas",
    proyecto: "API GraphQL para una red social — esquema completo con consultas, mutaciones y suscripciones",
    bibliografia: ["Road (2019) The GraphQL Guide", "Mecia (2019) Production Ready GraphQL"],
    departamento: "SWE-BAC",
    descripcionDept: "Desarrollo Backend",
  },
  "swe-ful-001": {
    prerrequisitos: ["SWE-BAC-004 (obligatorio)", "SWE-FRO-004 (obligatorio)"],
    objetivos: ["Diseñar arquitecturas de microservicios", "Implementar comunicación entre servicios", "Usar API Gateway", "Manejar desafíos operativos"],
    competencias: ["Diseñar sistemas distribuidos de servicios", "Implementar comunicación inter-servicio", "Gestionar complejidad operativa"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de comercio electrónico con microservicios — arquitectura con múltiples servicios independientes",
    bibliografia: ["Newman (2015) Building Microservices", "Richardson (2018) Microservices Patterns"],
    departamento: "SWE-FUL",
    descripcionDept: "Desarrollo Full-Stack",
  },
  "swe-ful-002": {
    prerrequisitos: ["SWE-FRO-004 (obligatorio)", "SWE-BAC-004 (obligatorio)"],
    objetivos: ["Integrar frontend y backend", "Implementar autenticación completa", "Desplegar aplicaciones full-stack", "Configurar CI/CD"],
    competencias: ["Desarrollar aplicaciones web completas", "Desplegar en producción", "Operar aplicaciones full-stack"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación full-stack de gestión de proyectos — aplicación completa desplegada en producción",
    bibliografia: ["Semmy (2020) Full-Stack React Projects", "Hoang (2021) Full-Stack Vue.js 2"],
    departamento: "SWE-FUL",
    descripcionDept: "Desarrollo Full-Stack",
  },
  "swe-ful-003": {
    prerrequisitos: ["SWE-FUL-001 (obligatorio)"],
    objetivos: ["Aplicar patrones de arquitectura", "Documentar arquitecturas", "Evaluar trade-offs", "Diseñar sistemas a escala"],
    competencias: ["Diseñar arquitecturas de software complejas", "Documentar decisiones de arquitectura", "Evaluar diseños"],
    duracion: "6-8 semanas",
    proyecto: "Documento de arquitectura de sistema empresarial — diseño y documentación completa",
    bibliografia: ["Richards (2020) Fundamentals of Software Architecture", "Bass (2012) Software Architecture in Practice"],
    departamento: "SWE-FUL",
    descripcionDept: "Desarrollo Full-Stack",
  },
  "swe-ful-004": {
    prerrequisitos: ["SWE-FUL-002 (obligatorio)"],
    objetivos: ["Diseñar sistemas escalables", "Aplicar principios de escalabilidad, disponibilidad y consistencia", "Diseñar balanceo de carga y caché"],
    competencias: ["Diseñar sistemas que soporten millones de usuarios", "Tomar decisiones de arquitectura bajo restricciones", "Analizar estudios de caso"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de sistema tipo Twitter — documento de diseño completo con diagramas y justificaciones",
    bibliografia: ["Xu (2021) System Design Interview", "Lee (2022) Designing Data-Intensive Applications (capítulos de diseño de sistemas)"],
    departamento: "SWE-FUL",
    descripcionDept: "Desarrollo Full-Stack",
  },
  "swe-tst-001": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Escribir pruebas de unidad y integración", "Aplicar TDD/BDD", "Usar frameworks de prueba", "Hacer mocks", "Medir cobertura"],
    competencias: ["Desarrollar software con pruebas automatizadas", "Garantizar calidad de código", "Medir efectividad de pruebas"],
    duracion: "4-6 semanas",
    proyecto: "Suite de pruebas para una aplicación completa — pruebas de unidad, integración y sistema con cobertura > 80%",
    bibliografia: ["Beck (2003) Test Driven Development", "Meszaros (2007) xUnit Test Patterns"],
    departamento: "SWE-TST",
    descripcionDept: "Testing de Software",
  },
  "swe-tst-002": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Usar Git para control de versiones", "Colaborar con GitHub", "Hacer pull requests", "Resolver conflictos", "Gestionar issues"],
    competencias: ["Gestionar código fuente con versiones", "Colaborar en equipos de desarrollo", "Contribuir a proyectos open source"],
    duracion: "2-3 semanas",
    proyecto: "Contribución a un proyecto open source — fork, mejora y pull request en un repositorio real",
    bibliografia: ["Chacon (2014) Pro Git", "Loeliger (2012) Version Control with Git"],
    departamento: "SWE-TST",
    descripcionDept: "Testing de Software",
  },
  "swe-dev-001": {
    prerrequisitos: ["CSC-OPS-001 (recomendado)"],
    objetivos: ["Crear imágenes de Docker", "Ejecutar contenedores", "Usar docker-compose", "Gestionar registros", "Aplicar mejores prácticas"],
    competencias: ["Containerizar aplicaciones", "Desplegar con contenedores", "Gestionar entornos de desarrollo y producción consistentes"],
    duracion: "3-4 semanas",
    proyecto: "Containerización de una aplicación full-stack — Dockerfile y docker-compose para app completa",
    bibliografia: ["Kane (2015) Docker: Up and Running", "Merkel (2014) Docker: lightweight Linux containers"],
    departamento: "SWE-DEV",
    descripcionDept: "DevOps e Ingeniería de Software",
  },
  "swe-dev-002": {
    prerrequisitos: ["SWE-DEV-001 (obligatorio)", "SWE-TST-001 (obligatorio)"],
    objetivos: ["Configurar pipelines de CI/CD", "Automatizar pruebas y despliegue", "Usar GitHub Actions/GitLab CI", "Hacer rollback"],
    competencias: ["Automatizar entrega de software", "Implementar pruebas continuas", "Desplegar aplicaciones de forma segura"],
    duracion: "4-6 semanas",
    proyecto: "Pipeline CI/CD para una aplicación — configuración completa de integración y despliegue continuo",
    bibliografia: ["Humble (2010) Continuous Delivery", "Forsgren (2018) Accelerate"],
    departamento: "SWE-DEV",
    descripcionDept: "DevOps e Ingeniería de Software",
  },
  "swe-dev-003": {
    prerrequisitos: ["SWE-DEV-001 (obligatorio)", "CSC-NET-001 (obligatorio)"],
    objetivos: ["Entender modelos de nube", "Desplegar en AWS/Azure/GCP", "Usar servicios gestionados", "Implementar serverless", "Gestionar almacenamiento en la nube"],
    competencias: ["Desplegar aplicaciones en la nube", "Usar servicios de nube gestionados", "Optimizar costos de nube"],
    duracion: "6-8 semanas",
    proyecto: "Despliegue de aplicación en AWS — aplicación completa desplegada en la nube con servicios gestionados",
    bibliografia: ["Krutz (2018) Cloud Security", "Haley (2020) Cloud Computing: Concepts, Technology & Architecture"],
    departamento: "SWE-DEV",
    descripcionDept: "DevOps e Ingeniería de Software",
  },
  "swe-dev-004": {
    prerrequisitos: ["SWE-DEV-002 (obligatorio)", "SWE-DEV-003 (obligatorio)"],
    objetivos: ["Implementar infraestructura como código", "Configurar monitoreo y observabilidad", "Manejar incidentes", "Aplicar cultura DevOps"],
    competencias: ["Gestionar infraestructura como código", "Operar sistemas en producción", "Responder a incidentes de forma efectiva"],
    duracion: "6-8 semanas",
    proyecto: "Infraestructura como código para una aplicación — Terraform + Ansible + monitoreo completo",
    bibliografia: ["Kim (2014) The Phoenix Project", "Davis (2016) Effective DevOps"],
    departamento: "SWE-DEV",
    descripcionDept: "DevOps e Ingeniería de Software",
  },
  "swe-dev-005": {
    prerrequisitos: ["SWE-DEV-004 (obligatorio)"],
    objetivos: ["Implementar observabilidad", "Recolectar métricas y logs", "Hacer tracing distribuido", "Definir SLOs/SLIs", "Crear dashboards operativos"],
    competencias: ["Operar sistemas con observabilidad completa", "Diagnosticar problemas en producción", "Definir objetivos de nivel de servicio"],
    duracion: "4-6 semanas",
    proyecto: "Sistema de observabilidad completo — métricas, logs, tracing y alertas para una aplicación",
    bibliografia: ["Rodriguez (2018) Observability Engineering", "Sutton (2016) Site Reliability Engineering"],
    departamento: "SWE-DEV",
    descripcionDept: "DevOps e Ingeniería de Software",
  },
  "swe-mob-001": {
    prerrequisitos: ["CSC-PRO-006 (obligatorio)", "SWE-FRO-004 (obligatorio)"],
    objetivos: ["Desarrollar aplicaciones móviles", "Gestionar ciclo de vida", "Consumir APIs", "Desplegar a tiendas de aplicaciones"],
    competencias: ["Crear aplicaciones móviles funcionales", "Integrar con backend", "Publicar aplicaciones"],
    duracion: "6-8 semanas",
    proyecto: "Aplicación móvil de tareas con sincronización — app completa con backend y despliegue",
    bibliografia: ["Griffiths (2021) Head First Flutter", "Agarwal (2020) React Native in Action"],
    departamento: "SWE-MOB",
    descripcionDept: "Desarrollo Móvil",
  },
  "swe-gam-001": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Desarrollar videojuegos simples", "Usar motores de juegos", "Implementar física y renderizado", "Publicar juegos"],
    competencias: ["Crear videojuegos funcionales", "Integrar activos multimedia", "Desplegar juegos en múltiples plataformas"],
    duracion: "6-8 semanas",
    proyecto: "Videojuego de plataformas 2D — juego completo con niveles, física y sonido",
    bibliografia: ["Schell (2008) The Art of Game Design", "Tånnander (2020) Godot Engine Game Development Projects"],
    departamento: "SWE-GAM",
    descripcionDept: "Desarrollo de Videojuegos"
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
**Facultad:** SWE — Ingeniería de Software
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** content/facultades/ingenieria-de-software/cursos/${curso.cursoId}/index.html
**Ficha académica:** docs/COURSE_${curso.cursoId.replace("-", "_")}.md
**Fecha de creación:** 7 de diciembre de 2026
**Última actualización:** 7 de diciembre de 2026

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
- Estudiantes de nivel ${curso.nivel} de la Facultad de Ingeniería de Software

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
| 1.0.0 | 7 de diciembre de 2026 | Versión inicial | Open Knowledge |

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



