// ============================================================================
// Open Knowledge - Definición de cursos SEC faltantes (21 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIBERSEGURIDAD — 21 cursos ============

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "sec-gen-002",
    "cursoId": "SEC-GEN-002",
    "titulo": "Redes para ciberseguridad",
    "descripcion": "Protocolos de red desde perspectiva de seguridad, TCP/IP, puertos, servicios, topologías, dispositivos de red, análisis de tráfico con Wireshark, detección de anomalías en red.",
    "facultad": "SEC",
    "nivel": "L1-L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Protocolos de red y seguridad", "lecciones": [
        { "titulo": "Modelo OSI y TCP/IP", "archivo": "L001.html" },
        { "titulo": "Protocolos comunes y puertos", "archivo": "L002.html" },
        { "titulo": "Dispositivos de red", "archivo": "L003.html" },
        { "titulo": "Topologías de red", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Puertos y servicios", "lecciones": [
        { "titulo": "Puertos bien conocidos", "archivo": "L006.html" },
        { "titulo": "Identificación de servicios", "archivo": "L007.html" },
        { "titulo": "Servicios vulnerables", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Topologías y dispositivos", "lecciones": [
        { "titulo": "Topologías de red", "archivo": "L010.html" },
        { "titulo": "Routers y switches", "archivo": "L011.html" },
        { "titulo": "Load balancers", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Análisis de tráfico con Wireshark", "lecciones": [
        { "titulo": "Instalación de Wireshark", "archivo": "L014.html" },
        { "titulo": "Captura de paquetes", "archivo": "L015.html" },
        { "titulo": "Filtros de visualización", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Detección de anomalías en red", "lecciones": [
        { "titulo": "Análisis de tráfico normal", "archivo": "L018.html" },
        { "titulo": "Patrones de ataque", "archivo": "L019.html" },
        { "titulo": "Proyecto: Análisis forense de tráfico de red", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-003",
    "cursoId": "SEC-GEN-003",
    "titulo": "Linux para seguridad",
    "descripcion": "Linux desde perspectiva de seguridad, permisos de archivos, usuarios y grupos, SSH, cortafuegos (iptables, nftables), servicios, hardening básico de Linux, auditoría de logs.",
    "facultad": "SEC",
    "nivel": "L1",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Linux y seguridad", "lecciones": [
        { "titulo": "Introducción a Linux", "archivo": "L001.html" },
        { "titulo": "Distribuciones para seguridad", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Permisos y usuarios", "lecciones": [
        { "titulo": "Usuarios y grupos", "archivo": "L004.html" },
        { "titulo": "Permisos de archivos", "archivo": "L005.html" },
        { "titulo": "Sudo y privilegios", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "SSH", "lecciones": [
        { "titulo": "Configuración SSH", "archivo": "L008.html" },
        { "titulo": "Claves SSH", "archivo": "L009.html" },
        { "titulo": "Hardening de SSH", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Cortafuegos (iptables, nftables)", "lecciones": [
        { "titulo": "iptables básico", "archivo": "L012.html" },
        { "titulo": "nftables", "archivo": "L013.html" },
        { "titulo": "Reglas de firewall", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Servicios y hardening", "lecciones": [
        { "titulo": "Servicios innecesarios", "archivo": "L016.html" },
        { "titulo": "Hardening básico", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Auditoría de logs", "lecciones": [
        { "titulo": "Logs del sistema", "archivo": "L019.html" },
        { "titulo": "Auditoría con auditd", "archivo": "L020.html" },
        { "titulo": "Proyecto: Hardening de un servidor Linux", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-004",
    "cursoId": "SEC-GEN-004",
    "titulo": "Criptografía",
    "descripcion": "Criptografía simétrica y asimétrica, funciones hash, firmas digitales, PKI, certificados, protocolos criptográficos (TLS/SSL), ataques criptográficos, mejores prácticas.",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Criptografía simétrica", "lecciones": [
        { "titulo": "Conceptos básicos", "archivo": "L001.html" },
        { "titulo": "AES", "archivo": "L002.html" },
        { "titulo": "DES y 3DES", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Criptografía asimétrica", "lecciones": [
        { "titulo": "RSA", "archivo": "L005.html" },
        { "titulo": "Diffie-Hellman", "archivo": "L006.html" },
        { "titulo": "Criptografía de curva elíptica", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Funciones hash", "lecciones": [
        { "titulo": "MD5 y SHA", "archivo": "L009.html" },
        { "titulo": "HMAC", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Firmas digitales", "lecciones": [
        { "titulo": "Cómo funcionan", "archivo": "L012.html" },
        { "titulo": "Implementación", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "PKI y certificados", "lecciones": [
        { "titulo": "Infraestructura de claves públicas", "archivo": "L015.html" },
        { "titulo": "Certificados digitales", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L017.html" }
      ]},
      { "titulo": "Protocolos TLS/SSL", "lecciones": [
        { "titulo": "Handshake TLS", "archivo": "L018.html" },
        { "titulo": "Configuración de TLS", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L020.html" }
      ]},
      { "titulo": "Ataques criptográficos", "lecciones": [
        { "titulo": "Ataques comunes", "archivo": "L021.html" },
        { "titulo": "Proyecto: Sistema de cifrado de archivos", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-005",
    "cursoId": "SEC-GEN-005",
    "titulo": "Seguridad de sistemas operativos",
    "descripcion": "Seguridad de Windows y Linux, control de acceso, permisos, registro (Windows Registry), políticas de grupo, actualizaciones, antivirus, EDR, sandboxing, contenedores seguros.",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Seguridad de Windows", "lecciones": [
        { "titulo": "Arquitectura de seguridad Windows", "archivo": "L001.html" },
        { "titulo": "Usuario y cuentas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Seguridad de Linux", "lecciones": [
        { "titulo": "Seguridad en el kernel", "archivo": "L004.html" },
        { "titulo": "SELinux y AppArmor", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Control de acceso y permisos", "lecciones": [
        { "titulo": "ACL y permisos", "archivo": "L007.html" },
        { "titulo": "Control de acceso basado en roles", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Políticas de seguridad", "lecciones": [
        { "titulo": "Políticas de grupo", "archivo": "L010.html" },
        { "titulo": "Seguridad en el registro", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Actualizaciones y parches", "lecciones": [
        { "titulo": "Gestión de parches", "archivo": "L013.html" },
        { "titulo": "Actualizaciones automáticas", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Antivirus y EDR", "lecciones": [
        { "titulo": "Antivirus tradicional", "archivo": "L016.html" },
        { "titulo": "EDR (Endpoint Detection and Response)", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Sandboxing y contenedores seguros", "lecciones": [
        { "titulo": "Sandboxing", "archivo": "L019.html" },
        { "titulo": "Contenedores seguros", "archivo": "L020.html" },
        { "titulo": "Proyecto: Endurecimiento de endpoints corporativos", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-006",
    "cursoId": "SEC-GEN-006",
    "titulo": "Seguridad de redes",
    "descripcion": "Firewalls, IDS/IPS, VPN, segmentación de redes, DMZ, NAC, seguridad inalámbrica, análisis de vulnerabilidades de red, herramientas de escaneo (Nmap, Nessus).",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Firewalls", "lecciones": [
        { "titulo": "Tipos de firewalls", "archivo": "L001.html" },
        { "titulo": "Reglas de firewall", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "IDS/IPS", "lecciones": [
        { "titulo": "Sistemas de detección de intrusos", "archivo": "L004.html" },
        { "titulo": "Sistemas de prevención de intrusos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "VPN", "lecciones": [
        { "titulo": "VPN site-to-site", "archivo": "L007.html" },
        { "titulo": "VPN remoto", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Segmentación de redes y DMZ", "lecciones": [
        { "titulo": "VLANs y segmentación", "archivo": "L010.html" },
        { "titulo": "DMZ", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "NAC", "lecciones": [
        { "titulo": "Control de acceso de red", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L014.html" }
      ]},
      { "titulo": "Seguridad inalámbrica", "lecciones": [
        { "titulo": "Wi-Fi y seguridad", "archivo": "L015.html" },
        { "titulo": "WPA2/WPA3", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L017.html" }
      ]},
      { "titulo": "Escaneo de vulnerabilidades de red", "lecciones": [
        { "titulo": "Nmap", "archivo": "L018.html" },
        { "titulo": "Nessus", "archivo": "L019.html" },
        { "titulo": "Proyecto: Diseño de red segura para una empresa", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-007",
    "cursoId": "SEC-GEN-007",
    "titulo": "Ethical Hacking",
    "descripcion": "Hacking ético, fases de un test de penetración, reconocimiento, escaneo, enumeración, explotación, post-explotación, reportes, marcos legales y éticos, laboratorios autorizados.",
    "facultad": "SEC",
    "nivel": "L2-L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Hacking ético y legalidad", "lecciones": [
        { "titulo": "Marco legal", "archivo": "L001.html" },
        { "titulo": "Ética en hacking", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Fases de pentesting", "lecciones": [
        { "titulo": "Metodología", "archivo": "L004.html" },
        { "titulo": "Planificación", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Reconocimiento", "lecciones": [
        { "titulo": "Reconocimiento pasivo", "archivo": "L007.html" },
        { "titulo": "Reconocimiento activo", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Escaneo y enumeración", "lecciones": [
        { "titulo": "Escaneo de puertos", "archivo": "L010.html" },
        { "titulo": "Enumeración de servicios", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Explotación", "lecciones": [
        { "titulo": "Técnicas de explotación", "archivo": "L013.html" },
        { "titulo": "Metasploit", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Post-explotación", "lecciones": [
        { "titulo": "Mantenimiento de acceso", "archivo": "L016.html" },
        { "titulo": "Limpieza", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Reportes de seguridad", "lecciones": [
        { "titulo": "Estructura de reporte", "archivo": "L019.html" },
        { "titulo": "Proyecto: Test de penetración autorizado a una aplicación de prueba", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-008",
    "cursoId": "SEC-GEN-008",
    "titulo": "Pentesting",
    "descripcion": "Pruebas de penetración avanzadas, redes, aplicaciones web, sistemas operativos, redes inalámbricas, ingeniería social, escalación de privilegios, movimiento lateral, reportes ejecutivos.",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Pentesting avanzado", "lecciones": [
        { "titulo": "Metodología avanzada", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Redes y sistemas", "lecciones": [
        { "titulo": "Pentesting de redes", "archivo": "L003.html" },
        { "titulo": "Pentesting de sistemas", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Aplicaciones web", "lecciones": [
        { "titulo": "Pentesting web", "archivo": "L006.html" },
        { "titulo": "Vulnerabilidades web", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Redes inalámbricas", "lecciones": [
        { "titulo": "Pentesting inalámbrico", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L010.html" }
      ]},
      { "titulo": "Ingeniería social", "lecciones": [
        { "titulo": "Técnicas de ingeniería social", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L012.html" }
      ]},
      { "titulo": "Escalación de privilegios", "lecciones": [
        { "titulo": "Windows", "archivo": "L013.html" },
        { "titulo": "Linux", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L015.html" }
      ]},
      { "titulo": "Movimiento lateral", "lecciones": [
        { "titulo": "Técnicas de movimiento lateral", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L017.html" }
      ]},
      { "titulo": "Reportes ejecutivos", "lecciones": [
        { "titulo": "Reporte para dirección", "archivo": "L018.html" },
        { "titulo": "Proyecto: Pentest completo a una infraestructura simulada", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-009",
    "cursoId": "SEC-GEN-009",
    "titulo": "Análisis de malware",
    "descripcion": "Tipos de malware, análisis estático, análisis dinámico, ingeniería inversa básica, sandboxing, detección de malware, respuesta ante incidentes de malware, herramientas de análisis (IDA Pro, Ghidra, Wireshark).",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Tipos de malware", "lecciones": [
        { "titulo": "Virus y gusanos", "archivo": "L001.html" },
        { "titulo": "Troyanos y ransomware", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Análisis estático", "lecciones": [
        { "titulo": "Análisis de archivos", "archivo": "L004.html" },
        { "titulo": "Strings y hexdump", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Análisis dinámico", "lecciones": [
        { "titulo": "Ejecución controlada", "archivo": "L007.html" },
        { "titulo": "Monitoreo de comportamiento", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Ingeniería inversa básica", "lecciones": [
        { "titulo": "Desensambladores", "archivo": "L010.html" },
        { "titulo": "IDA Pro y Ghidra", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Sandboxing", "lecciones": [
        { "titulo": "Entornos aislados", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L014.html" }
      ]},
      { "titulo": "Detección de malware", "lecciones": [
        { "titulo": "Firmas y heurística", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L016.html" }
      ]},
      { "titulo": "Respuesta ante incidentes de malware", "lecciones": [
        { "titulo": "Contención y erradicación", "archivo": "L017.html" },
        { "titulo": "Proyecto: Análisis de una muestra de malware", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-010",
    "cursoId": "SEC-GEN-010",
    "titulo": "Forense digital",
    "descripcion": "Forense digital, adquisición de evidencia, cadena de custodia, análisis de sistemas de archivos, recuperación de archivos borrados, análisis de memoria, forense de redes, herramientas forense (Autopsy, FTK).",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Forense digital y cadena de custodia", "lecciones": [
        { "titulo": "Principios forenses", "archivo": "L001.html" },
        { "titulo": "Cadena de custodia", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Adquisición de evidencia", "lecciones": [
        { "titulo": "Imágenes forenses", "archivo": "L004.html" },
        { "titulo": "Write blockers", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Análisis de sistemas de archivos", "lecciones": [
        { "titulo": "NTFS y FAT", "archivo": "L007.html" },
        { "titulo": "ext4 y APFS", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Recuperación de archivos", "lecciones": [
        { "titulo": "Archivos borrados", "archivo": "L010.html" },
        { "titulo": "Carving", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Análisis de memoria", "lecciones": [
        { "titulo": "Volcados de memoria", "archivo": "L013.html" },
        { "titulo": "Volatility", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Forense de redes", "lecciones": [
        { "titulo": "Captura de tráfico", "archivo": "L016.html" },
        { "titulo": "Análisis de red forense", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Herramientas forense", "lecciones": [
        { "titulo": "Autopsy", "archivo": "L019.html" },
        { "titulo": "FTK", "archivo": "L020.html" },
        { "titulo": "Proyecto: Investigación forense simulada", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-011",
    "cursoId": "SEC-GEN-011",
    "titulo": "SOC y Blue Team",
    "descripcion": "Centro de operaciones de seguridad (SOC), Blue Team, monitoreo de seguridad, SIEM, respuesta a incidentes, threat hunting, inteligencia de amenazas, playbooks de respuesta.",
    "facultad": "SEC",
    "nivel": "L2-L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "SOC y Blue Team", "lecciones": [
        { "titulo": "Centro de operaciones de seguridad", "archivo": "L001.html" },
        { "titulo": "Blue Team", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Monitoreo de seguridad", "lecciones": [
        { "titulo": "Monitoreo continuo", "archivo": "L004.html" },
        { "titulo": "Dashboards de seguridad", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "SIEM", "lecciones": [
        { "titulo": "Splunk y ELK", "archivo": "L007.html" },
        { "titulo": "Correlación de eventos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Respuesta a incidentes", "lecciones": [
        { "titulo": "Procedimientos de respuesta", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L011.html" }
      ]},
      { "titulo": "Threat hunting", "lecciones": [
        { "titulo": "Búsqueda proactiva", "archivo": "L012.html" },
        { "titulo": "Hipótesis de amenaza", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L014.html" }
      ]},
      { "titulo": "Inteligencia de amenazas", "lecciones": [
        { "titulo": "Feeds de inteligencia", "archivo": "L015.html" },
        { "titulo": "IOCs", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L017.html" }
      ]},
      { "titulo": "Playbooks de respuesta", "lecciones": [
        { "titulo": "Creación de playbooks", "archivo": "L018.html" },
        { "titulo": "Proyecto: Operación de SOC simulada", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-012",
    "cursoId": "SEC-GEN-012",
    "titulo": "Red Team",
    "descripcion": "Red Team, simulación de adversarios, tacticas, técnicas y procedimientos (TTPs), frameworks MITRE ATT&CK, operaciones de equipo rojo, ejercicios de equipo púrpura, reporte de hallazgos.",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Red Team y simulación de adversarios", "lecciones": [
        { "titulo": "Conceptos de Red Team", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "TTPs y MITRE ATT&CK", "lecciones": [
        { "titulo": "Tácticas y técnicas", "archivo": "L003.html" },
        { "titulo": "Framework MITRE ATT&CK", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Operaciones de equipo rojo", "lecciones": [
        { "titulo": "Planificación", "archivo": "L006.html" },
        { "titulo": "Ejecución", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Ejercicios de equipo púrpura", "lecciones": [
        { "titulo": "Colaboración Red/Blue", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L010.html" }
      ]},
      { "titulo": "Reporte de hallazgos ofensivos", "lecciones": [
        { "titulo": "Documentación de hallazgos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L012.html" }
      ]},
      { "titulo": "Ética y legalidad en Red Team", "lecciones": [
        { "titulo": "Marco legal", "archivo": "L013.html" },
        { "titulo": "Proyecto: Ejercicio de Red Team autorizado", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-013",
    "cursoId": "SEC-GEN-013",
    "titulo": "Respuesta a incidentes",
    "descripcion": "Ciclo de vida de respuesta a incidentes, preparación, detección y análisis, contención, erradicación, recuperación, lecciones aprendidas, plan de respuesta a incidentes, comunicación durante incidentes.",
    "facultad": "SEC",
    "nivel": "L2-L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Ciclo de vida de respuesta a incidentes", "lecciones": [
        { "titulo": "Fases del ciclo", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Preparación", "lecciones": [
        { "titulo": "Plan de respuesta", "archivo": "L003.html" },
        { "titulo": "Herramientas", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Detección y análisis", "lecciones": [
        { "titulo": "Detección de incidentes", "archivo": "L006.html" },
        { "titulo": "Análisis inicial", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Contención", "lecciones": [
        { "titulo": "Estrategias de contención", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L010.html" }
      ]},
      { "titulo": "Erradicación y recuperación", "lecciones": [
        { "titulo": "Eliminación de amenazas", "archivo": "L011.html" },
        { "titulo": "Restauración", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L013.html" }
      ]},
      { "titulo": "Lecciones aprendidas", "lecciones": [
        { "titulo": "Post-mortem", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L015.html" }
      ]},
      { "titulo": "Plan de respuesta a incidentes", "lecciones": [
        { "titulo": "Documentación del plan", "archivo": "L016.html" },
        { "titulo": "Proyecto: Plan de respuesta a incidentes para una empresa", "archivo": "L017.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-014",
    "cursoId": "SEC-GEN-014",
    "titulo": "Cloud Security",
    "descripcion": "Seguridad en la nube, modelo de responsabilidad compartida, IAM en la nube, seguridad de contenedores en la nube, almacenamiento seguro en la nube, cumplimiento en la nube, herramientas de seguridad de nube (CSPM, CWPP).",
    "facultad": "SEC",
    "nivel": "L2-L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Seguridad en la nube", "lecciones": [
        { "titulo": "Conceptos de cloud security", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Modelo de responsabilidad compartida", "lecciones": [
        { "titulo": "Responsabilidades del proveedor", "archivo": "L003.html" },
        { "titulo": "Responsabilidades del cliente", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "IAM en la nube", "lecciones": [
        { "titulo": "Identidad y acceso", "archivo": "L006.html" },
        { "titulo": "Roles y políticas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Seguridad de contenedores en la nube", "lecciones": [
        { "titulo": "Contenedores en cloud", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L010.html" }
      ]},
      { "titulo": "Almacenamiento seguro en la nube", "lecciones": [
        { "titulo": "Cifrado de datos", "archivo": "L011.html" },
        { "titulo": "Controles de acceso", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L013.html" }
      ]},
      { "titulo": "Cumplimiento en la nube", "lecciones": [
        { "titulo": "Normativas cloud", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L015.html" }
      ]},
      { "titulo": "Herramientas CSPM y CWPP", "lecciones": [
        { "titulo": "Cloud Security Posture Management", "archivo": "L016.html" },
        { "titulo": "Cloud Workload Protection Platform", "archivo": "L017.html" },
        { "titulo": "Proyecto: Arquitectura de nube segura", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-015",
    "cursoId": "SEC-GEN-015",
    "titulo": "DevSecOps",
    "descripcion": "DevSecOps, seguridad en CI/CD, escaneo de dependencias, análisis estático de código (SAST), análisis dinámico (DAST), seguridad de contenedores en pipelines, políticas de seguridad como código.",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "DevSecOps fundamentales", "lecciones": [
        { "titulo": "Cultura DevSecOps", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Seguridad en CI/CD", "lecciones": [
        { "titulo": "Pipelines seguros", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L004.html" }
      ]},
      { "titulo": "Escaneo de dependencias", "lecciones": [
        { "titulo": "Vulnerabilidades en dependencias", "archivo": "L005.html" },
        { "titulo": "Herramientas de escaneo", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L007.html" }
      ]},
      { "titulo": "SAST y DAST", "lecciones": [
        { "titulo": "Análisis estático", "archivo": "L008.html" },
        { "titulo": "Análisis dinámico", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L010.html" }
      ]},
      { "titulo": "Seguridad de contenedores en pipelines", "lecciones": [
        { "titulo": "Imágenes seguras", "archivo": "L011.html" },
        { "titulo": "Escaneo de contenedores", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L013.html" }
      ]},
      { "titulo": "Seguridad como código", "lecciones": [
        { "titulo": "Políticas como código", "archivo": "L014.html" },
        { "titulo": "Proyecto: Pipeline DevSecOps completo", "archivo": "L015.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-016",
    "cursoId": "SEC-GEN-016",
    "titulo": "Gestión de riesgos",
    "descripcion": "Gestión de riesgos de ciberseguridad, identificación de activos, evaluación de riesgos, matriz de riesgos, mitigación, transferencia, aceptación, evitación, marcos de riesgo (NIST, ISO 27005).",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Gestión de riesgos de ciberseguridad", "lecciones": [
        { "titulo": "Conceptos de riesgo", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Identificación de activos", "lecciones": [
        { "titulo": "Inventario de activos", "archivo": "L003.html" },
        { "titulo": "Clasificación", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Evaluación de riesgos", "lecciones": [
        { "titulo": "Metodologías", "archivo": "L006.html" },
        { "titulo": "Análisis de impacto", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "Matriz de riesgos", "lecciones": [
        { "titulo": "Probabilidad e impacto", "archivo": "L009.html" },
        { "titulo": "Matriz de calor", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L011.html" }
      ]},
      { "titulo": "Mitigación y estrategias", "lecciones": [
        { "titulo": "Estrategias de mitigación", "archivo": "L012.html" },
        { "titulo": "Transferencia y aceptación", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L014.html" }
      ]},
      { "titulo": "Marcos de riesgo (NIST, ISO 27005)", "lecciones": [
        { "titulo": "NIST SP 800-30", "archivo": "L015.html" },
        { "titulo": "ISO 27005", "archivo": "L016.html" },
        { "titulo": "Proyecto: Evaluación de riesgos de ciberseguridad para una PYME", "archivo": "L017.html" }
      ]}
    ]
  },
  {
    "id": "sec-gen-017",
    "cursoId": "SEC-GEN-017",
    "titulo": "Gobierno y cumplimiento",
    "descripcion": "Gobierno de TI, cumplimiento normativo, marcos (ISO 27001, NIST CSF, SOC2, PCI-DSS, GDPR), auditoría de seguridad, controles de seguridad, documentación de cumplimiento.",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Gobierno de TI", "lecciones": [
        { "titulo": "IT Governance", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Marcos de cumplimiento (ISO 27001, NIST CSF, SOC2, PCI-DSS, GDPR)", "lecciones": [
        { "titulo": "ISO 27001", "archivo": "L003.html" },
        { "titulo": "NIST CSF", "archivo": "L004.html" },
        { "titulo": "SOC2 y PCI-DSS", "archivo": "L005.html" },
        { "titulo": "GDPR", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Auditoría de seguridad", "lecciones": [
        { "titulo": "Auditorías internas y externas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Controles de seguridad", "lecciones": [
        { "titulo": "Controles preventivos y correctivos", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L011.html" }
      ]},
      { "titulo": "Documentación de cumplimiento", "lecciones": [
        { "titulo": "Evidencias y documentación", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L013.html" }
      ]},
      { "titulo": "Proyecto: Plan de cumplimiento ISO 27001", "lecciones": [
        { "titulo": "Alcances y controles", "archivo": "L014.html" },
        { "titulo": "Certificación", "archivo": "L015.html" }
      ]}
    ]
  },
  {
    "id": "sec-app-002",
    "cursoId": "SEC-APP-002",
    "titulo": "OWASP y vulnerabilidades",
    "descripcion": "OWASP Top 10, inyección SQL, XSS, CSRF, autenticación rota, exposición de datos sensibles, vulnerabilidades comunes de aplicaciones web, mitigación.",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "OWASP Top 10", "lecciones": [
        { "titulo": "Lista OWASP Top 10", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Inyección SQL", "lecciones": [
        { "titulo": "Cómo funciona", "archivo": "L003.html" },
        { "titulo": "Prevención", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "XSS", "lecciones": [
        { "titulo": "Cross-site scripting", "archivo": "L006.html" },
        { "titulo": "Mitigación", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L008.html" }
      ]},
      { "titulo": "CSRF", "lecciones": [
        { "titulo": "Cross-site request forgery", "archivo": "L009.html" },
        { "titulo": "Tokens CSRF", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L011.html" }
      ]},
      { "titulo": "Autenticación rota", "lecciones": [
        { "titulo": "Vulnerabilidades de auth", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L013.html" }
      ]},
      { "titulo": "Exposición de datos sensibles", "lecciones": [
        { "titulo": "Cifrado de datos", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L015.html" }
      ]},
      { "titulo": "Mitigación de vulnerabilidades", "lecciones": [
        { "titulo": "Controles de mitigación", "archivo": "L016.html" },
        { "titulo": "Proyecto: Auditoría OWASP de una aplicación web", "archivo": "L017.html" }
      ]}
    ]
  },
  {
    "id": "sec-app-003",
    "cursoId": "SEC-APP-003",
    "titulo": "Seguridad de APIs",
    "descripcion": "Seguridad de APIs REST y GraphQL, autenticación y autorización de APIs, rate limiting, validación de entrada, protección contra inyección, cifrado de tráfico (TLS), documentación segura de APIs.",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Seguridad de APIs REST y GraphQL", "lecciones": [
        { "titulo": "Vulnerabilidades de API", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Autenticación y autorización de APIs", "lecciones": [
        { "titulo": "API keys y JWT", "archivo": "L003.html" },
        { "titulo": "OAuth2 para APIs", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L005.html" }
      ]},
      { "titulo": "Rate limiting", "lecciones": [
        { "titulo": "Límite de solicitudes", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L007.html" }
      ]},
      { "titulo": "Validación de entrada", "lecciones": [
        { "titulo": "Sanitización de datos", "archivo": "L008.html" },
        { "titulo": "Esquemas de validación", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L010.html" }
      ]},
      { "titulo": "Protección contra inyección", "lecciones": [
        { "titulo": "SQL injection en APIs", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L012.html" }
      ]},
      { "titulo": "Cifrado de tráfico (TLS)", "lecciones": [
        { "titulo": "HTTPS para APIs", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L014.html" }
      ]},
      { "titulo": "Documentación segura de APIs", "lecciones": [
        { "titulo": "OpenAPI sin exponer datos", "archivo": "L015.html" },
        { "titulo": "Proyecto: API segura con autenticación y rate limiting", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "sec-app-004",
    "cursoId": "SEC-APP-004",
    "titulo": "Secure coding",
    "descripcion": "Programación segura, validación de entrada, manejo de errores seguro, almacenamiento seguro de secretos, prevención de vulnerabilidades comunes, revisión de código seguro, estándares de codificación segura (CERT, OWASP).",
    "facultad": "SEC",
    "nivel": "L2",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Programación segura", "lecciones": [
        { "titulo": "Principios de código seguro", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Validación de entrada", "lecciones": [
        { "titulo": "Validar todo lo que entra", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L004.html" }
      ]},
      { "titulo": "Manejo de errores seguro", "lecciones": [
        { "titulo": "No filtrar información", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L006.html" }
      ]},
      { "titulo": "Almacenamiento de secretos", "lecciones": [
        { "titulo": "Variables de entorno", "archivo": "L007.html" },
        { "titulo": "Secret managers", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L009.html" }
      ]},
      { "titulo": "Prevención de vulnerabilidades", "lecciones": [
        { "titulo": "Buffer overflow", "archivo": "L010.html" },
        { "titulo": "Race conditions", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L012.html" }
      ]},
      { "titulo": "Revisión de código seguro", "lecciones": [
        { "titulo": "Code review de seguridad", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L014.html" }
      ]},
      { "titulo": "Estándares de codificación (CERT, OWASP)", "lecciones": [
        { "titulo": "CERT secure coding", "archivo": "L015.html" },
        { "titulo": "OWASP secure coding", "archivo": "L016.html" },
        { "titulo": "Proyecto: Revisión de código segura", "archivo": "L017.html" }
      ]}
    ]
  },
  {
    "id": "sec-app-005",
    "cursoId": "SEC-APP-005",
    "titulo": "Auditoría de aplicaciones",
    "descripcion": "Auditoría de aplicaciones de software, revisión de código, pruebas de penetración a aplicaciones, revisión de arquitectura de seguridad, documentación de auditoría, reporte de hallazgos, remediación.",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Auditoría de aplicaciones", "lecciones": [
        { "titulo": "Metodología de auditoría", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Revisión de código", "lecciones": [
        { "titulo": "Revisión manual y automática", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L004.html" }
      ]},
      { "titulo": "Pruebas de penetración a aplicaciones", "lecciones": [
        { "titulo": "Pentesting de aplicaciones", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L006.html" }
      ]},
      { "titulo": "Revisión de arquitectura de seguridad", "lecciones": [
        { "titulo": "Análisis de arquitectura", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L008.html" }
      ]},
      { "titulo": "Documentación de auditoría", "lecciones": [
        { "titulo": "Informes de auditoría", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L010.html" }
      ]},
      { "titulo": "Reporte de hallazgos", "lecciones": [
        { "titulo": "Hallazgos y recomendaciones", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L012.html" }
      ]},
      { "titulo": "Remediación", "lecciones": [
        { "titulo": "Plan de remediación", "archivo": "L013.html" },
        { "titulo": "Seguimiento", "archivo": "L014.html" },
        { "titulo": "Proyecto: Auditoría completa de una aplicación web", "archivo": "L015.html" }
      ]}
    ]
  },
  {
    "id": "sec-ai-001",
    "cursoId": "SEC-AI-001",
    "titulo": "Seguridad de sistemas de IA",
    "descripcion": "Seguridad de modelos de IA, ataques adversariales a modelos de ML, envenenamiento de datos, extracción de modelos, inferencia de membresía, alineación de modelos, gobernanza de IA segura.",
    "facultad": "SEC",
    "nivel": "L3",
    "color": "#ef4444",
    "modulos": [
      { "titulo": "Seguridad de modelos de IA", "lecciones": [
        { "titulo": "Vulnerabilidades de modelos ML", "archivo": "L001.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L002.html" }
      ]},
      { "titulo": "Ataques adversariales a ML", "lecciones": [
        { "titulo": "Ejemplos adversariales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L004.html" }
      ]},
      { "titulo": "Envenenamiento de datos", "lecciones": [
        { "titulo": "Data poisoning", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L006.html" }
      ]},
      { "titulo": "Extracción de modelos", "lecciones": [
        { "titulo": "Model extraction", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L008.html" }
      ]},
      { "titulo": "Inferencia de membresía", "lecciones": [
        { "titulo": "Membership inference", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L010.html" }
      ]},
      { "titulo": "Alineación de modelos", "lecciones": [
        { "titulo": "Alignement de IA", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L012.html" }
      ]},
      { "titulo": "Gobernanza de IA segura", "lecciones": [
        { "titulo": "Frameworks de gobernanza", "archivo": "L013.html" },
        { "titulo": "Proyecto: Evaluación de seguridad de un modelo de ML", "archivo": "L014.html" }
      ]}
    ]
  }
];