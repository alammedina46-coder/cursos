// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para SEC
// Lee definicion-cursos-sec.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-sec.js");

// Información adicional de ESPECIFICACIONES_CURSOS_RESTANTES.md
const infoExtra = {
  "sec-gen-002": {
    prerrequisitos: ["CSC-NET-001 (obligatorio)"],
    objetivos: ["Analizar tráfico de red", "Identificar puertos y servicios", "Usar Wireshark", "Detectar anomalías en red"],
    competencias: ["Realizar análisis de tráfico", "Identificar vulnerabilidades de red", "Diagnosticar incidentes de red"],
    duracion: "4-6 semanas",
    proyecto: "Análisis forense de tráfico de red — captura y análisis de paquetes con identificación de actividad sospechosa.",
    bibliografia: ["Sanders (2017) Practical Packet Analysis", "Bejtlich (2013) The Practice of Network Security Monitoring"],
    departamento: "SEC-GEN",
    descripcionDept: "Redes y Seguridad de Redes",
  },
  "sec-gen-003": {
    prerrequisitos: ["CSC-OPS-001 (recomendado)"],
    objetivos: ["Gestionar permisos y usuarios en Linux", "Configurar SSH", "Aplicar cortafuegos", "Hacer hardening básico", "Auditar logs"],
    competencias: ["Asegurar sistemas Linux", "Gestionar accesos", "Detectar actividades sospechosas en logs"],
    duracion: "3-4 semanas",
    proyecto: "Hardening de un servidor Linux — configuración segura de un servidor Linux básico.",
    bibliografia: ["Donald (2018) Linux Basics for Hackers", "Umbach (2017) Linux Hardening in Hostile Networks"],
    departamento: "SEC-GEN",
    descripcionDept: "Sistemas de Seguridad",
  },
  "sec-gen-004": {
    prerrequisitos: ["MAT-ALG-002", "MAT-NUM-001 (recomendado)"],
    objetivos: ["Entender criptografía simétrica y asimétrica", "Usar funciones hash y firmas digitales", "Entender PKI", "Configurar TLS/SSL"],
    competencias: ["Implementar cifrado básico", "Gestionar certificados", "Asegurar comunicaciones con criptografía"],
    duracion: "6-8 semanas",
    proyecto: "Sistema de cifrado de archivos — implementación de cifrado simétrico y asimétrico para protección de archivos.",
    bibliografia: ["Stallings (2017) Cryptography and Network Security", "Paar (2010) Understanding Cryptography"],
    departamento: "SEC-GEN",
    descripcionDept: "Criptografía",
  },
  "sec-gen-005": {
    prerrequisitos: ["SEC-GEN-003 (obligatorio)", "CSC-OPS-001 (obligatorio)"],
    objetivos: ["Asegurar sistemas operativos Windows y Linux", "Gestionar control de acceso", "Aplicar políticas de seguridad", "Usar herramientas EDR"],
    competencias: ["Endurecer sistemas operativos", "Gestionar accesos y permisos", "Detectar y responder amenazas en endpoints"],
    duracion: "6-8 semanas",
    proyecto: "Endurecimiento de endpoints corporativos — configuración de seguridad para estaciones de trabajo y servidores.",
    bibliografia: ["Yokota (2020) Windows Security Monitoring", "Dusik (2018) Linux Hardening in Hostile Networks"],
    departamento: "SEC-GEN",
    descripcionDept: "Seguridad de Sistemas Operativos",
  },
  "sec-gen-006": {
    prerrequisitos: ["SEC-GEN-002 (obligatorio)"],
    objetivos: ["Configurar firewalls", "Usar IDS/IPS", "Implementar VPN", "Segmentar redes", "Escanear vulnerabilidades de red"],
    competencias: ["Diseñar arquitecturas de red seguras", "Configurar perímetros de seguridad", "Realizar escaneos de vulnerabilidades"],
    duracion: "6-8 semanas",
    proyecto: "Diseño de red segura para una empresa — arquitectura de red con firewalls, DMZ y segmentación.",
    bibliografia: ["Wasserman (2014) Network Security: A Beginner's Guide", "Foster (2014) Network Security Assessment"],
    departamento: "SEC-GEN",
    descripcionDept: "Seguridad de Redes",
  },
  "sec-gen-007": {
    prerrequisitos: ["SEC-GEN-006 (obligatorio)"],
    objetivos: ["Realizar hacking ético siguiendo metodología", "Usar herramientas de reconocimiento y explotación", "Escribir reportes de seguridad", "Respetar marcos legales"],
    competencias: ["Conducir pruebas de penetración autorizadas", "Identificar vulnerabilidades", "Comunicar hallazgos de seguridad"],
    duracion: "6-8 semanas",
    proyecto: "Test de penetración autorizado a una aplicación de prueba — pentest completo en entorno de laboratorio.",
    bibliografia: ["Engebretson (2013) The Basics of Hacking and Penetration Testing", "Patrick (2013) Penetration Testing: A Hands-On Introduction to Hacking"],
    departamento: "SEC-GEN",
    descripcionDept: "Ethical Hacking",
  },
  "sec-gen-008": {
    prerrequisitos: ["SEC-GEN-007 (obligatorio)"],
    objetivos: ["Realizar pentesting avanzado", "Escalar privilegios", "Moverse lateralmente", "Aplicar ingeniería social", "Escribir reportes ejecutivos"],
    competencias: ["Conducir pentests complejos", "Evadir controles de seguridad", "Comunicar riesgos a dirección ejecutiva"],
    duracion: "6-8 semanas",
    proyecto: "Pentest completo a una infraestructura simulada — prueba de penetración integral con reporte ejecutivo.",
    bibliografia: ["Whitaker (2014) Penetration Testing: A Hands-On Introduction to Hacking", "OWASP (2023) OWASP Testing Guide"],
    departamento: "SEC-GEN",
    descripcionDept: "Pentesting",
  },
  "sec-gen-009": {
    prerrequisitos: ["SEC-GEN-003 (obligatorio)", "CSC-PRO-002 (obligatorio)"],
    objetivos: ["Analizar malware estática y dinámicamente", "Hacer ingeniería inversa básica", "Usar sandboxing", "Detectar malware", "Responder incidentes"],
    competencias: ["Analizar muestras de malware", "Entender comportamiento malicioso", "Desarrollar firmas de detección"],
    duracion: "6-8 semanas",
    proyecto: "Análisis de una muestra de malware — análisis completo de una muestra en entorno aislado.",
    bibliografia: ["Sikorski (2012) Practical Malware Analysis", "Honan (2015) The Art of Memory Forensics"],
    departamento: "SEC-GEN",
    descripcionDept: "Análisis de Malware",
  },
  "sec-gen-010": {
    prerrequisitos: ["SEC-GEN-003 (obligatorio)"],
    objetivos: ["Adquirir evidencia digital", "Mantener cadena de custodia", "Analizar sistemas de archivos", "Recuperar archivos", "Hacer forense de memoria y red"],
    competencias: ["Realizar investigaciones forenses digitales", "Preservar evidencia", "Presentar hallazgos forenses"],
    duracion: "6-8 semanas",
    proyecto: "Investigación forense simulada — adquisición y análisis de evidencia digital en un escenario simulado.",
    bibliografia: ["Carrier (2005) File System Forensic Analysis", "Kent (2006) Guide to Integrating Forensic Techniques into Incident Response"],
    departamento: "SEC-GEN",
    descripcionDept: "Forense Digital",
  },
  "sec-gen-011": {
    prerrequisitos: ["SEC-GEN-006 (obligatorio)", "SEC-GEN-010 (obligatorio)"],
    objetivos: ["Operar un SOC", "Usar SIEM", "Hacer threat hunting", "Responder incidentes", "Usar inteligencia de amenazas", "Crear playbooks"],
    competencias: ["Monitorear seguridad de forma continua", "Detectar y responder incidentes", "Hacer búsqueda proactiva de amenazas"],
    duracion: "6-8 semanas",
    proyecto: "Operación de SOC simulada — detección y respuesta a incidentes en un entorno de laboratorio.",
    bibliografia: ["Ondrej (2019) The Practice of Network Security Monitoring", "Scarfone (2012) Guide to Security Information and Event Management"],
    departamento: "SEC-GEN",
    descripcionDept: "SOC y Blue Team",
  },
  "sec-gen-012": {
    prerrequisitos: ["SEC-GEN-008 (obligatorio)"],
    objetivos: ["Realizar operaciones de Red Team", "Usar frameworks MITRE ATT&CK", "Simular adversarios", "Hacer ejercicios de equipo púrpura"],
    competencias: ["Simular ataques realistas", "Evaluar defensas de seguridad", "Mejorar postura de seguridad mediante ejercicios ofensivos autorizados"],
    duracion: "6-8 semanas",
    proyecto: "Ejercicio de Red Team autorizado — simulación de ataque con reporte de hallazgos y recomendaciones.",
    bibliografia: ["Weaver (2020) Red Team Development and Operations", "Mitre (2023) MITRE ATT&CK Framework"],
    departamento: "SEC-GEN",
    descripcionDept: "Red Team",
  },
  "sec-gen-013": {
    prerrequisitos: ["SEC-GEN-011 (obligatorio)"],
    objetivos: ["Implementar ciclo de respuesta a incidentes", "Preparar planes de respuesta", "Detectar y analizar incidentes", "Contener y erradicar amenazas", "Recuperar sistemas"],
    competencias: ["Gestionar incidentes de seguridad", "Coordinar respuesta", "Comunicar durante crisis", "Aprender de incidentes"],
    duracion: "4-6 semanas",
    proyecto: "Plan de respuesta a incidentes para una empresa — documento completo con procedimientos y comunicación.",
    bibliografia: ["Tame (2016) Incident Response & Computer Forensics", "NIST (2012) Computer Security Incident Handling Guide"],
    departamento: "SEC-GEN",
    descripcionDept: "Respuesta a Incidentes",
  },
  "sec-gen-014": {
    prerrequisitos: ["SWE-DEV-003 (obligatorio)", "SEC-GEN-006 (obligatorio)"],
    objetivos: ["Asegurar entornos de nube", "Gestionar IAM en la nube", "Asegurar contenedores y almacenamiento", "Cumplir normativa en la nube"],
    competencias: ["Diseñar arquitecturas de nube seguras", "Gestionar accesos en la nube", "Proteger datos en entornos cloud"],
    duracion: "6-8 semanas",
    proyecto: "Arquitectura de nube segura — diseño de entorno cloud con controles de seguridad.",
    bibliografia: ["NIST (2021) Cloud Computing Security", "CSA (2020) Cloud Controls Matrix"],
    departamento: "SEC-GEN",
    descripcionDept: "Cloud Security",
  },
  "sec-gen-015": {
    prerrequisitos: ["SWE-DEV-004 (obligatorio)", "SEC-GEN-009 (obligatorio)"],
    objetivos: ["Integrar seguridad en pipelines de CI/CD", "Hacer escaneo de dependencias", "Aplicar SAST/DAST", "Asegurar contenedores en pipelines"],
    competencias: ["Implementar seguridad continua en desarrollo", "Escanear vulnerabilidades en código y dependencias", "Asegurar entrega de software"],
    duracion: "6-8 semanas",
    proyecto: "Pipeline DevSecOps completo — integración de seguridad en CI/CD con escaneo y análisis.",
    bibliografia: ["Hirsch (2021) DevSecOps: A Comprehensive Guide", "Stewart (2020) Practical DevSecOps"],
    departamento: "SEC-GEN",
    descripcionDept: "DevSecOps",
  },
  "sec-gen-016": {
    prerrequisitos: ["SEC-GEN-001 (obligatorio)"],
    objetivos: ["Identificar activos", "Evaluar riesgos", "Crear matriz de riesgos", "Aplicar estrategias de mitigación", "Usar marcos de riesgo"],
    competencias: ["Gestionar riesgos de seguridad", "Priorizar mitigaciones", "Comunicar riesgos a la dirección"],
    duracion: "4-6 semanas",
    proyecto: "Evaluación de riesgos de ciberseguridad para una PYME — matriz de riesgos y plan de mitigación.",
    bibliografia: ["NIST (2012) Guide for Conducting Risk Assessments", "ISO (2018) ISO 27005"],
    departamento: "SEC-GEN",
    descripcionDept: "Gestión de Riesgos",
  },
  "sec-gen-017": {
    prerrequisitos: ["SEC-GEN-016 (obligatorio)"],
    objetivos: ["Implementar gobierno de TI", "Aplicar marcos de cumplimiento", "Hacer auditoría de seguridad", "Documentar controles", "Asegurar cumplimiento normativo"],
    competencias: ["Gestionar cumplimiento de seguridad", "Aplicar marcos internacionales", "Preparar organizaciones para auditorías"],
    duracion: "4-6 semanas",
    proyecto: "Plan de cumplimiento ISO 27001 — documento de alcances y controles para certificación.",
    bibliografia: ["ISO (2022) ISO/IEC 27001", "NIST (2020) NIST Cybersecurity Framework"],
    departamento: "SEC-GEN",
    descripcionDept: "Gobierno y Cumplimiento",
  },
  "sec-app-002": {
    prerrequisitos: ["SEC-APP-001 (obligatorio)"],
    objetivos: ["Identificar vulnerabilidades OWASP Top 10", "Explicar inyección SQL, XSS, CSRF", "Aplicar mitigaciones"],
    competencias: ["Auditar aplicaciones web para vulnerabilidades comunes", "Proponer correcciones", "Implementar controles de seguridad"],
    duracion: "4-6 semanas",
    proyecto: "Auditoría OWASP de una aplicación web — análisis de vulnerabilidades y reporte con mitigaciones.",
    bibliografia: ["OWASP (2023) OWASP Top 10", "Dafoulas (2021) Web Application Security"],
    departamento: "SEC-APP",
    descripcionDept: "Seguridad de Aplicaciones Web",
  },
  "sec-app-003": {
    prerrequisitos: ["SWE-BAC-004 (obligatorio)", "SEC-APP-001 (obligatorio)"],
    objetivos: ["Asegurar APIs", "Implementar autenticación y autorización", "Aplicar rate limiting", "Validar entrada", "Cifrar tráfico"],
    competencias: ["Proteger APIs contra ataques comunes", "Implementar controles de acceso", "Documentar APIs de forma segura"],
    duracion: "4-6 semanas",
    proyecto: "API segura con autenticación y rate limiting — implementación de controles de seguridad en una API REST.",
    bibliografia: ["Richardson (2013) RESTful Web APIs", "OWASP (2023) OWASP API Security Top 10"],
    departamento: "SEC-APP",
    descripcionDept: "Seguridad de APIs",
  },
  "sec-app-004": {
    prerrequisitos: ["CSC-PRO-003 (obligatorio)"],
    objetivos: ["Aplicar principios de programación segura", "Validar entrada", "Manejar errores de forma segura", "Almacenar secretos", "Revisar código para vulnerabilidades"],
    competencias: ["Escribir código seguro", "Identificar vulnerabilidades en código fuente", "Aplicar estándares de codificación segura"],
    duracion: "4-6 semanas",
    proyecto: "Revisión de código segura — análisis de una base de código para identificar y corregir vulnerabilidades.",
    bibliografia: ["Howard (2005) The Secure Coding Standard", "OWASP (2023) OWASP Secure Coding Practices"],
    departamento: "SEC-APP",
    descripcionDept: "Secure Coding",
  },
  "sec-app-005": {
    prerrequisitos: ["SEC-APP-002 (obligatorio)", "SEC-APP-003 (obligatorio)"],
    objetivos: ["Auditar aplicaciones de software", "Hacer revisión de código y pruebas de penetración", "Documentar auditorías", "Comunicar hallazgos", "Gestionar remediación"],
    competencias: ["Conducir auditorías de seguridad de aplicaciones", "Identificar vulnerabilidades de software", "Gestionar procesos de remediación"],
    duracion: "6-8 semanas",
    proyecto: "Auditoría completa de una aplicación web — auditoría de seguridad con reporte y plan de remediación.",
    bibliografia: ["OWASP (2023) OWASP Testing Guide", "Mitre (2023) MITRE ATT&CK for Applications"],
    departamento: "SEC-APP",
    descripcionDept: "Auditoría de Aplicaciones",
  },
  "sec-ai-001": {
    prerrequisitos: ["IAI-ML-001 (obligatorio)", "SEC-GEN-001 (obligatorio)"],
    objetivos: ["Entender ataques adversariales a IA", "Proteger modelos de envenenamiento", "Prevenir extracción de modelos", "Aplicar gobernanza de IA segura"],
    competencias: ["Evaluar seguridad de modelos de IA", "Implementar defensas contra ataques adversariales", "Gobernar sistemas de IA de forma segura"],
    duracion: "6-8 semanas",
    proyecto: "Evaluación de seguridad de un modelo de ML — análisis de vulnerabilidades y propuestas de defensa.",
    bibliografia: ["Papernot (2018) Deep Learning: A Technical Overview", "Russell (2019) Human Compatible"],
    departamento: "SEC-AI",
    descripcionDept: "Seguridad de IA"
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
**Facultad:** SEC — Ciberseguridad
**Departamento:** ${info.departamento} — ${info.descripcionDept}
**Nivel académico:** ${curso.nivel}
**Versión:** 1.0.0
**Estado:** Borrador (draft)
**Duración estimada:** ${info.duracion}
**URL del curso:** content/facultades/ciberseguridad/cursos/${curso.cursoId}/index.html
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
- Estudiantes de nivel ${curso.nivel} de la Facultad de Ciberseguridad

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



