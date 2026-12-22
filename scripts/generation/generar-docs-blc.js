// ============================================================================
// Open Knowledge - Generador de fichas académicas docs/COURSE_*.md para BLC
// Lee definicion-cursos-blc.js y genera las fichas académicas (17 campos)
// ============================================================================

const fs = require("fs");
const path = require("path");

const cursos = require("./definicion-cursos-blc.js");

const infoExtra = {
  "blc-001": {
    prerrequisitos: ["Ninguno"],
    objetivos: ["Comprender fundamentos de blockchain", "Identificar componentes de una red blockchain", "Crear y usar una billetera digital", "Entender transacciones criptográficas"],
    competencias: ["Explicar cómo funciona blockchain", "Identificar bloques y cadenas", "Crear una billetera criptográfica"],
    duracion: "6-8 semanas",
    proyecto: "Memoria introductoria de blockchain con creación de una billetera digital y primera transacción de prueba.",
    bibliografia: ["Antonopoulos (2017) Mastering Bitcoin", "Narayanan (2016) Bitcoin and Cryptocurrency Technologies", "Tapscott (2016) Blockchain Revolution"],
    departamento: "BLC-FUND",
    descripcionDept: "Fundamentos de Blockchain y Criptoactivos",
  },
  "blc-002": {
    prerrequisitos: ["BLC-001 (recomendado)"],
    objetivos: ["Dominar funciones hash criptográficas", "Entender firmas digitales", "Comprender prueba de trabajo", "Aplicar seguridad criptográfica"],
    competencias: ["Aplicar funciones hash en blockchain", "Verificar firmas digitales", "Entender esquemas de consenso criptográfico"],
    duracion: "6-8 semanas",
    proyecto: "Implementación de un sistema de firma digital y verificación de integridad para transacciones blockchain.",
    bibliografia: ["Menezes (1996) Handbook of Applied Cryptography", "Stallings (2017) Cryptography and Network Security", "Schneier (2015) Applied Cryptography"],
    departamento: "BLC-CRIPTO",
    descripcionDept: "Criptografía para Blockchain",
  },
  "blc-003": {
    prerrequisitos: ["BLC-001 (obligatorio)"],
    objetivos: ["Entender arquitectura por capas de blockchain", "Comparar mecanismos de consenso", "Analizar forks y bifurcaciones", "Evaluar escalabilidad de Layer 1 y 2"],
    competencias: ["Diseñar arquitecturas de blockchain", "Seleccionar mecanismos de consenso", "Analizar soluciones de escalabilidad"],
    duracion: "6-8 semanas",
    proyecto: "Análisis comparativo de arquitecturas de blockchain con propuesta de solución de escalabilidad.",
    bibliografia: ["Buterin (2013) Ethereum Whitepaper", "Satoshi Nakamoto (2008) Bitcoin Whitepaper", "Wood (2014) Ethereum Yellow Paper"],
    departamento: "BLC-ARQ",
    descripcionDept: "Arquitectura de Blockchain",
  },
  "blc-004": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-002 (recomendado)"],
    objetivos: ["Entender Bitcoin en profundidad", "Usar billeteras y exchanges", "Conocer altcoins y tokens", "Aplicar trading y regulación"],
    competencias: ["Crear y gestionar billeteras de Bitcoin", "Operar en exchanges de criptomonedas", "Identificar diferentes altcoins y tokens"],
    duracion: "6-8 semanas",
    proyecto: "Guía completa de inversión en criptomonedas con análisis de Bitcoin, Ethereum y altcoins seleccionadas.",
    bibliografia: ["Antonopoulos (2017) Mastering Bitcoin", "Popper (2015) Digital Gold", "Vigna (2016) The Age of Cryptocurrency"],
    departamento: "BLC-BTC",
    descripcionDept: "Bitcoin y Criptomonedas",
  },
  "blc-005": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-003 (recomendado)"],
    objetivos: ["Desarrollar contratos en Solidity", "Aplicar patrones de contratos", "Probar y desplegar contratos", "Crear contratos avanzados"],
    competencias: ["Escribir contratos inteligentes en Solidity", "Implementar pruebas de contratos", "Desplegar contratos en redes de prueba y mainnet"],
    duracion: "6-8 semanas",
    proyecto: "Desarrollo de un contrato inteligente de crowdfunding con pruebas y despliegue en testnet de Ethereum.",
    bibliografia: ["Frank (2018) Solidity Programming Essentials", "Modi (2020) Hands-On Smart Contract Development with Solidity", "Atkinson (2019) Building Ethereum DApps"],
    departamento: "BLC-SOL",
    descripcionDept: "Contratos Inteligentes con Solidity",
  },
  "blc-006": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-005 (recomendado)"],
    objetivos: ["Entender el ecosistema DeFi", "Usar exchanges descentralizados", "Participar en yield farming", "Evaluar riesgos en DeFi"],
    competencias: ["Interactuar con protocolos DeFi", "Proveer liquidez en pools", "Realizar yield farming y staking"],
    duracion: "6-8 semanas",
    proyecto: "Estrategia de inversión en DeFi con análisis de protocolos de préstamo, DEXs y yield farming.",
    bibliografia: ["Hack (2020) Decentralized Finance", "Danielson (2020) DeFi and the Future of Finance", "Werner (2022) Decentralized Finance: A Primer"],
    departamento: "BLC-DEFI",
    descripcionDept: "Finanzas Descentralizadas (DeFi)",
  },
  "blc-007": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-005 (obligatorio)"],
    objetivos: ["Entender estándares de tokens", "Crear y gestionar NFTs", "Tokenizar activos reales", "Lanzar un proyecto de tokenización"],
    competencias: ["Implementar contratos ERC-20, ERC-721 y ERC-1155", "Crear marketplace de NFTs", "Tokenizar activos del mundo real"],
    duracion: "6-8 semanas",
    proyecto: "Desarrollo de un marketplace de NFTs con contrato ERC-721 y frontend de interacción.",
    bibliografia: ["Ethereum Foundation (2023) ERC Standards", "Entriken (2018) ERC-721 Non-Fungible Token Standard", "Witek (2018) ERC-1155 Multi Token Standard"],
    departamento: "BLC-TOKEN",
    descripcionDept: "Tokenización y NFTs",
  },
  "blc-008": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-005 (obligatorio)"],
    objetivos: ["Identificar vulnerabilidades en contratos", "Usar herramientas de análisis estático", "Realizar auditoría profesional", "Aplicar mejores prácticas de seguridad"],
    competencias: ["Detectar vulnerabilidades en contratos inteligentes", "Realizar auditoría de seguridad de contratos", "Elaborar reportes de auditoría profesional"],
    duracion: "6-8 semanas",
    proyecto: "Auditoría de seguridad completa de un contrato inteligente con reporte de vulnerabilidades y mitigaciones.",
    bibliografia: ["ConsenSys (2020) Smart Contract Security", "Atzei (2017) A Survey of Attacks on Ethereum Smart Contracts", "Harz (2018) Towards Blockchain-Based Systems Security"],
    departamento: "BLC-SEG",
    descripcionDept: "Seguridad y Auditoría de Contratos Inteligentes",
  },
  "blc-009": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-003 (obligatorio)", "BLC-005 (recomendado)"],
    objetivos: ["Entender blockchain empresarial", "Usar Hyperledger Fabric", "Comparar Corda y Quorum", "Implementar gobernanza de consorcio"],
    competencias: ["Diseñar redes de consorcio empresarial", "Desarrollar chaincode en Hyperledger Fabric", "Seleccionar plataforma blockchain empresarial adecuada"],
    duracion: "8-10 semanas",
    proyecto: "Prototipo de red de consorcio empresarial con Hyperledger Fabric para cadena de suministro.",
    bibliografia: ["Gorenflo (2019) Blockchain for Enterprise", "Dann (2019) Hyperledger Fabric in Action", "Cachin (2018) Architecture of the Hyperledger Fabric"],
    departamento: "BLC-EMP",
    descripcionDept: "Blockchain Empresarial",
  },
  "blc-010": {
    prerrequisitos: ["BLC-001 (obligatorio)", "BLC-003 (obligatorio)", "BLC-005 (obligatorio)", "BLC-009 (recomendado)"],
    objetivos: ["Definir problema blockchain complejo", "Desarrollar arquitectura completa", "Realizar pruebas de seguridad", "Presentar resultados del proyecto"],
    competencias: ["Gestionar un proyecto blockchain de principio a fin", "Integrar contratos inteligentes con frontend", "Elaborar informe técnico y presentación del proyecto"],
    duracion: "8-10 semanas",
    proyecto: "Proyecto integral de blockchain con definición de problema, desarrollo de contratos, despliegue, auditoría y presentación de resultados.",
    bibliografia: ["Antonopoulos (2017) Mastering Bitcoin", "Wood (2014) Ethereum Yellow Paper", "ConsenSys (2020) Smart Contract Security Best Practices"],
    departamento: "BLC-PROY",
    descripcionDept: "Proyecto Integrador Blockchain"
  }
};

// ------------------------------------------------------------
// Genera una ficha académica COURSE_*.md con 17 campos
// ------------------------------------------------------------
function generarFicha(curso) {
  const extra = infoExtra[curso.id] || {};
  const modulosLecciones = curso.modulos.map(function (m, mi) {
    var les = m.lecciones.map(function (l, li) {
      return "- " + l.titulo + " (`" + l.archivo + "`)";
    }).join("\n");
    return "### Módulo " + (mi + 1) + ": " + m.titulo + "\n" + les;
  }).join("\n\n");

  const totalLecciones = curso.modulos.reduce(function (sum, m) { return sum + m.lecciones.length; }, 0);

  return `# ${curso.titulo}\n\n` +
  `**ID:** ${curso.cursoId}\n` +
  `**Facultad:** ${curso.facultad}\n` +
  `**Departamento:** ${extra.departamento || "N/A"}\n` +
  `**Descripción del Departamento:** ${extra.descripcionDept || curso.titulo}\n` +
  `**Nivel:** ${curso.nivel}\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Duración:** ${extra.duracion || "6-8 semanas"}\n` +
  `**URL:** content/facultades/blockchain-y-criptoactivos/cursos/${curso.cursoId}/index.html\n` +
  `**Ficha académica:** docs/COURSE_${curso.facultad}-${curso.cursoId.split("-")[1]}.md\n` +
  `**Fecha de creación:** ${new Date().toISOString().split("T")[0]}\n\n` +
  `---\n\n` +
  `## Descripción\n\n${curso.descripcion}\n\n` +
  `---\n\n` +
  `## Prerrequisitos\n\n` + (extra.prerrequisitos ? extra.prerrequisitos.map(function (p) { return "- " + p; }).join("\n") : "- Ninguno") + `\n\n` +
  `---\n\n` +
  `## Objetivos de Aprendizaje\n\n` + (extra.objetivos ? extra.objetivos.map(function (o) { return "- " + o; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Competencias\n\n` + (extra.competencias ? extra.competencias.map(function (c) { return "- " + c; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Audiencia\n\nEstudiantes de ${curso.nivel} interesados en ${curso.titulo.toLowerCase()}.\n\n` +
  `---\n\n` +
  `## Módulos y Lecciones (${totalLecciones} lecciones)\n\n${modulosLecciones}\n\n` +
  `---\n\n` +
  `## Proyecto Final\n\n${extra.proyecto || "Proyecto integrador del curso."}\n\n` +
  `---\n\n` +
  `## Bibliografía\n\n` + (extra.bibliografia ? extra.bibliografia.map(function (b) { return "- " + b; }).join("\n") : "") + `\n\n` +
  `---\n\n` +
  `## Checklist de Publicación (13 ítems)\n\n` +
  `- [ ] Ficha académica completa (17 campos)\n` +
  `- [ ] Prerrequisitos definidos\n` +
  `- [ ] Objetivos de aprendizaje claros\n` +
  `- [ ] Competencias identificadas\n` +
  `- [ ] Módulos con lecciones estructuradas\n` +
  `- [ ] Lecciones con 13 bloques COURSE_STANDARD\n` +
  `- [ ] 5 tipos de evaluación definidos\n` +
  `- [ ] Proyecto final especificado\n` +
  `- [ ] Bibliografía incluida\n` +
  `- [ ] Estados de progreso del estudiante\n` +
  `- [ ] Control de versiones\n` +
  `- [ ] Revisor asignado\n` +
  `- [ ] Última revisión documentada\n\n` +
  `---\n\n` +
  `## 5 Tipos de Evaluación\n\n` +
  `1. **Diagnóstica:** Evaluación inicial de conocimientos previos.\n` +
  `2. **Formativa:** Evaluación continua durante cada módulo.\n` +
  `3. **Sumativa:** Evaluación final de cada módulo.\n` +
  `4. **Autoevaluación:** Reflexión del estudiante sobre su aprendizaje.\n` +
  `5. **Proyecto:** Evaluación del proyecto final integrador.\n\n` +
  `---\n\n` +
  `## Control de Versiones\n\n` +
  `**Versión:** 1.0.0\n` +
  `**Estado:** draft\n` +
  `**Revisor:** Pendiente\n` +
  `**Última revisión:** Pendiente\n`;
}

// ------------------------------------------------------------
// Genera todo
// ------------------------------------------------------------
function generarTodo() {
  var docsDir = path.join(__dirname, "..", "docs");
  cursos.forEach(function (curso) {
    var nombreArchivo = "COURSE_" + curso.facultad + "-" + curso.cursoId.split("-")[1] + ".md";
    var contenido = generarFicha(curso);
    fs.writeFileSync(path.join(docsDir, nombreArchivo), contenido, "utf8");
    console.log("Generado: " + nombreArchivo);
  });
  console.log("Total: " + cursos.length + " fichas académicas generadas en docs/");
}

generarTodo();



