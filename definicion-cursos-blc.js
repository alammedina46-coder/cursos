// ============================================================================
// Open Knowledge - Definición de cursos BLC (10 cursos)
// Facultad: Blockchain y Criptoactivos | Color: #f59e0b
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ BLOCKCHAIN Y CRIPTOACTIVOS — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "blc-001",
    "cursoId": "BLC-001",
    "titulo": "Introducción a Blockchain y Criptoactivos",
    "descripcion": "Fundamentos de blockchain: cómo funciona, bloques, cadenas, consenso, criptomonedas, billeteras y casos de uso. Curso de nivel L0 para personas sin conocimientos previos de tecnología distribuida.",
    "facultad": "BLC",
    "nivel": "L0-L1",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Fundamentos de Blockchain", "lecciones": [
        { "titulo": "¿Qué es Blockchain?", "archivo": "L001.html" },
        { "titulo": "Bloques y cadenas de bloques", "archivo": "L002.html" },
        { "titulo": "Nodos y redes distribuidas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Criptografía Básica", "lecciones": [
        { "titulo": "Funciones hash", "archivo": "L005.html" },
        { "titulo": "Claves pública y privada", "archivo": "L006.html" },
        { "titulo": "Firmas digitales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Criptomonedas y Billeteras", "lecciones": [
        { "titulo": "Bitcoin y criptomonedas", "archivo": "L009.html" },
        { "titulo": "Billeteras digitales", "archivo": "L010.html" },
        { "titulo": "Direcciones y transacciones", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Casos de Uso", "lecciones": [
        { "titulo": "Casos de uso de blockchain", "archivo": "L013.html" },
        { "titulo": "Futuro de los criptoactivos", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "blc-002",
    "cursoId": "BLC-002",
    "titulo": "Criptografía para Blockchain",
    "descripcion": "Criptografía aplicada a blockchain: funciones hash, firmas digitales, esquemas de prueba de trabajo, criptografía asimétrica y seguridad criptográfica en redes descentralizadas.",
    "facultad": "BLC",
    "nivel": "L1",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Funciones Hash y Criptografía", "lecciones": [
        { "titulo": "Funciones hash criptográficas", "archivo": "L001.html" },
        { "titulo": "Merkle trees", "archivo": "L002.html" },
        { "titulo": "Criptografía de clave pública", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Firmas Digitales", "lecciones": [
        { "titulo": "Esquemas de firma digital", "archivo": "L005.html" },
        { "titulo": "Verificación de firmas", "archivo": "L006.html" },
        { "titulo": "Seguridad de claves", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Prueba de Trabajo", "lecciones": [
        { "titulo": "Proof of Work", "archivo": "L009.html" },
        { "titulo": "Minería de bloques", "archivo": "L010.html" },
        { "titulo": "Dificultad y ajuste", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Seguridad Criptográfica", "lecciones": [
        { "titulo": "Ataques criptográficos", "archivo": "L013.html" },
        { "titulo": "Mejores prácticas de seguridad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-003",
    "cursoId": "BLC-003",
    "titulo": "Arquitectura de Blockchain",
    "descripcion": "Arquitectura de redes blockchain: capas, consenso, nodos, sincronización, bifurcaciones (forks), sharding y escalabilidad en cadenas de bloques.",
    "facultad": "BLC",
    "nivel": "L1-L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Capas de Blockchain", "lecciones": [
        { "titulo": "Arquitectura por capas", "archivo": "L001.html" },
        { "titulo": "Capa de red y P2P", "archivo": "L002.html" },
        { "titulo": "Capa de consenso", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Mecanismos de Consenso", "lecciones": [
        { "titulo": "Proof of Work vs Proof of Stake", "archivo": "L005.html" },
        { "titulo": "Delegated Proof of Stake", "archivo": "L006.html" },
        { "titulo": "Otros mecanismos de consenso", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Forks y Escalabilidad", "lecciones": [
        { "titulo": "Soft forks y hard forks", "archivo": "L009.html" },
        { "titulo": "Escalabilidad de Layer 1 y Layer 2", "archivo": "L010.html" },
        { "titulo": "Sharding", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Redes en Producción", "lecciones": [
        { "titulo": "Mainnets y testnets", "archivo": "L013.html" },
        { "titulo": "Despliegue de nodos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-004",
    "cursoId": "BLC-004",
    "titulo": "Bitcoin y Criptomonedas",
    "descripcion": "Bitcoin en profundidad: historia, funcionamiento, minería, billeteras, exchanges, trading, regulación y otras criptomonedas principales (Ethereum, Litecoin, etc.).",
    "facultad": "BLC",
    "nivel": "L2",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Bitcoin en Profundidad", "lecciones": [
        { "titulo": "Historia de Bitcoin", "archivo": "L001.html" },
        { "titulo": "Whitepaper de Bitcoin", "archivo": "L002.html" },
        { "titulo": "Minería de Bitcoin", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Billeteras y Exchanges", "lecciones": [
        { "titulo": "Tipos de billeteras", "archivo": "L005.html" },
        { "titulo": "Exchanges centralizados y descentralizados", "archivo": "L006.html" },
        { "titulo": "Compra y venta de criptomonedas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Altcoins y Tokens", "lecciones": [
        { "titulo": "Ethereum y contratos inteligentes", "archivo": "L009.html" },
        { "titulo": "Litecoin, Ripple y otras altcoins", "archivo": "L010.html" },
        { "titulo": "Tokens y estándares", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Trading y Regulación", "lecciones": [
        { "titulo": "Trading de criptomonedas", "archivo": "L013.html" },
        { "titulo": "Regulación y cumplimiento", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-005",
    "cursoId": "BLC-005",
    "titulo": "Contratos Inteligentes con Solidity",
    "descripcion": "Desarrollo de contratos inteligentes en Ethereum con Solidity: sintaxis, tipos de datos, funciones, modificadores, herencia, eventos, pruebas y despliegue.",
    "facultad": "BLC",
    "nivel": "L2-L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Solidity Básico", "lecciones": [
        { "titulo": "Introducción a Solidity", "archivo": "L001.html" },
        { "titulo": "Tipos de datos y variables", "archivo": "L002.html" },
        { "titulo": "Funciones y modificadores", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Patrones de Contratos", "lecciones": [
        { "titulo": "Herencia y bibliotecas", "archivo": "L005.html" },
        { "titulo": "Eventos y logs", "archivo": "L006.html" },
        { "titulo": "Patrones de diseño comunes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Pruebas y Despliegue", "lecciones": [
        { "titulo": "Pruebas de contratos inteligentes", "archivo": "L009.html" },
        { "titulo": "Despliegue en testnet", "archivo": "L010.html" },
        { "titulo": "Despliegue en mainnet", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Contratos Avanzados", "lecciones": [
        { "titulo": "Contratos multicapa", "archivo": "L013.html" },
        { "titulo": "Actualización de contratos", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-006",
    "cursoId": "BLC-006",
    "titulo": "Finanzas Descentralizadas (DeFi)",
    "descripcion": "Ecosistema DeFi: protocolos de préstamo, exchanges descentralizados (DEX), market makers automáticos, farming, staking, stablecoins y gestión de riesgos en DeFi.",
    "facultad": "BLC",
    "nivel": "L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Introducción a DeFi", "lecciones": [
        { "titulo": "¿Qué es DeFi?", "archivo": "L001.html" },
        { "titulo": "Historia y evolución de DeFi", "archivo": "L002.html" },
        { "titulo": "Componentes del ecosistema DeFi", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "DEXs y Market Makers", "lecciones": [
        { "titulo": "Exchanges descentralizados", "archivo": "L005.html" },
        { "titulo": "Market Makers Automáticos (AMM)", "archivo": "L006.html" },
        { "titulo": "Liquidity pools", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Préstamos y Farming", "lecciones": [
        { "titulo": "Protocolos de préstamo", "archivo": "L009.html" },
        { "titulo": "Yield farming", "archivo": "L010.html" },
        { "titulo": "Staking y recompensas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Stablecoins y Riesgos", "lecciones": [
        { "titulo": "Stablecoins algorítmicas y colateralizadas", "archivo": "L013.html" },
        { "titulo": "Riesgos y seguridad en DeFi", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-007",
    "cursoId": "BLC-007",
    "titulo": "Tokenización y NFTs",
    "descripcion": "Tokenización de activos: estándares ERC-20, ERC-721, ERC-1155, NFTs, marketplaces, propiedad digital, tokenización de bienes raíces y activos reales (RWA).",
    "facultad": "BLC",
    "nivel": "L3-L4",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Estándares de Tokens", "lecciones": [
        { "titulo": "ERC-20 y tokens fungibles", "archivo": "L001.html" },
        { "titulo": "ERC-721 y NFTs", "archivo": "L002.html" },
        { "titulo": "ERC-1155 y tokens semifungibles", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "NFTs y Marketplaces", "lecciones": [
        { "titulo": "Creación de NFTs", "archivo": "L005.html" },
        { "titulo": "Marketplaces de NFTs", "archivo": "L006.html" },
        { "titulo": "Propiedad digital y derechos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Tokenización de Activos", "lecciones": [
        { "titulo": "Tokenización de bienes raíces", "archivo": "L009.html" },
        { "titulo": "Activos reales (RWA) en blockchain", "archivo": "L010.html" },
        { "titulo": "Fracción de activos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Proyecto de Tokenización", "lecciones": [
        { "titulo": "Diseño de un token", "archivo": "L013.html" },
        { "titulo": "Lanzamiento y gestión", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-008",
    "cursoId": "BLC-008",
    "titulo": "Seguridad y Auditoría de Contratos Inteligentes",
    "descripcion": "Seguridad en contratos inteligentes: vulnerabilidades comunes (reentrancy, overflow, etc.), herramientas de análisis estático, auditoría profesional y mejores prácticas de seguridad.",
    "facultad": "BLC",
    "nivel": "L3",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Vulnerabilidades Comunes", "lecciones": [
        { "titulo": "Reentrancy y ataques comunes", "archivo": "L001.html" },
        { "titulo": "Integer overflow y underflow", "archivo": "L002.html" },
        { "titulo": "Control de acceso y permisos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Herramientas de Análisis", "lecciones": [
        { "titulo": "Análisis estático de contratos", "archivo": "L005.html" },
        { "titulo": "Análisis dinámico y testing", "archivo": "L006.html" },
        { "titulo": "Herramientas: Slither, MythX, Echidna", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Auditoría Profesional", "lecciones": [
        { "titulo": "Metodología de auditoría", "archivo": "L009.html" },
        { "titulo": "Reportes de auditoría", "archivo": "L010.html" },
        { "titulo": "Certificación de contratos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Casos Reales", "lecciones": [
        { "titulo": "Análisis de hacks famosos", "archivo": "L013.html" },
        { "titulo": "Mejores prácticas de seguridad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-009",
    "cursoId": "BLC-009",
    "titulo": "Blockchain Empresarial",
    "descripcion": "Blockchain para empresas: Hyperledger Fabric, Corda, Quorum, redes de consorcio, gobernanza corporativa, casos de uso empresariales y adopción institucional.",
    "facultad": "BLC",
    "nivel": "L4",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Blockchain para Empresas", "lecciones": [
        { "titulo": "Diferencias blockchain pública vs privada", "archivo": "L001.html" },
        { "titulo": "Casos de uso empresariales", "archivo": "L002.html" },
        { "titulo": "Adopción institucional", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Hyperledger Fabric", "lecciones": [
        { "titulo": "Arquitectura de Hyperledger Fabric", "archivo": "L005.html" },
        { "titulo": "Canales y organizaciones", "archivo": "L006.html" },
        { "titulo": "Chaincode y transacciones", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Corda y Quorum", "lecciones": [
        { "titulo": "R3 Corda para empresas", "archivo": "L009.html" },
        { "titulo": "Quorum y Ethereum empresarial", "archivo": "L010.html" },
        { "titulo": "Comparativa de plataformas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Gobernanza e Implementación", "lecciones": [
        { "titulo": "Gobernanza de redes de consorcio", "archivo": "L013.html" },
        { "titulo": "Implementación empresarial", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "blc-010",
    "cursoId": "BLC-010",
    "titulo": "Proyecto Integrador Blockchain",
    "descripcion": "Desarrollo de un proyecto integral de blockchain: definición del problema, arquitectura, desarrollo de contratos inteligentes, despliegue, pruebas de seguridad y presentación de resultados.",
    "facultad": "BLC",
    "nivel": "L4",
    "color": "#f59e0b",
    "modulos": [
      { "titulo": "Definición del Proyecto", "lecciones": [
        { "titulo": "Planteamiento del problema blockchain", "archivo": "L001.html" },
        { "titulo": "Objetivos y alcances del proyecto", "archivo": "L002.html" },
        { "titulo": "Plan de trabajo y cronograma", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Arquitectura y Desarrollo", "lecciones": [
        { "titulo": "Diseño de arquitectura blockchain", "archivo": "L005.html" },
        { "titulo": "Desarrollo de contratos inteligentes", "archivo": "L006.html" },
        { "titulo": "Integración con frontend", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Pruebas y Despliegue", "lecciones": [
        { "titulo": "Pruebas de seguridad y funcionalidad", "archivo": "L009.html" },
        { "titulo": "Despliegue en red blockchain", "archivo": "L010.html" },
        { "titulo": "Auditoría del proyecto", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Presentación Final", "lecciones": [
        { "titulo": "Informe técnico del proyecto", "archivo": "L013.html" },
        { "titulo": "Defensa del proyecto blockchain", "archivo": "L014.html" }
      ]}
    ]
  }
];