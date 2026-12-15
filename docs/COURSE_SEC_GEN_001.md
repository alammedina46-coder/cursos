# COURSE_SEC_GEN_001.md
**Ficha académica y contenido del curso: Ciberseguridad (Migración del curso existente)**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | SEC-GEN-001 |
| **slug** | ciberseguridad |
| **title** | Curso Completo de Ciberseguridad |
| **faculty_id** | SEC |
| **department_id** | SEC-GEN |
| **description** | Aprende ciberseguridad desde cero hasta nivel laboral: redes y protocolos, criptografía, hardening de sistemas, malware, blue team y SOC, respuesta a incidentes y forense, aplicaciones, cloud y DevSecOps, y GRC, con proyectos de portafolio. |
| **academic_level** | L1 |
| **depth_levels** | ["L1", "L2", "L3"] |
| **audience** | ["beginners", "security-analysts", "soc-analysts"] |
| **estimated_duration** | 16-20 semanas (120-160 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| CSC-FOU-001 | required | Se requieren fundamentos de computación para entender redes, sistemas operativos y seguridad. |

### Objetivos de aprendizaje

1. Entender los fundamentos de la ciberseguridad y la tríada CIA.
2. Analizar redes y protocolos desde perspectiva de seguridad (OSI, TCP/IP, Wireshark).
3. Aplicar criptografía simétrica y asimétrica, hash, PKI y certificados.
4. Hardening de sistemas Linux y Windows (IAM, vulnerabilidades, bases de datos, monitoreo).
5. Analizar malware (estático, dinámico, phishing, ransomware).
6. Operar un blue team y SOC (SIEM, IDS/IPS, threat hunting, MITRE ATT&CK).
7. Gestionar respuesta a incidentes y forense digital básica.
8. Asegurar aplicaciones web (SDLC, OWASP Top 10, autenticación, SAST/DAST, APIs).
9. Implementar seguridad en cloud y DevSecOps (IAM, contenedores, Kubernetes, CI/CD seguro).
10. Aplicar GRC (gestión de riesgos, ISO 27001, NIST, GDPR, políticas, auditorías).

### Competencias

- Analizar tráfico de red y detectar anomalías con Wireshark.
- Aplicar criptografía para proteger datos en reposo y en tránsito.
- Endurecer sistemas operativos y gestionar accesos e identidades.
- Detectar y responder incidentes de seguridad con herramientas SOC.
- Realizar análisis de malware en entornos aislados.
- Aplicar seguridad en aplicaciones web y APIs.
- Implementar prácticas de DevSecOps y seguridad en la nube.
- Gestionar riesgos y cumplimiento normativo (ISO 27001, NIST, GDPR).

### Módulos

10 módulos + proyectos para portafolio (ver sección 2).

### Evaluaciones

- Diagnóstica (al inicio del curso).
- Formativa (al final de cada módulo).
- Práctica (ejercicios de laboratorio en cada lección).
- Integradora (proyectos de portafolio de defensa).
- Final (examen de dominio de ciberseguridad).

### Proyecto final

**"Reporte GRC y portafolio de ciberseguridad"**: El estudiante realiza un análisis de riesgos, aplica controles de seguridad, documenta hallazgos y entrega un reporte GRC completo con portafolio de proyectos prácticos.

### Bibliografía

- Stallings, W. (2017). *Cryptography and Network Security*. Pearson.
- Sikorski, M. & Honig, A. (2012). *Practical Malware Analysis*. No Starch Press.
- Donald, O. (2018). *Linux Basics for Hackers*. No Starch Press.
- NIST (2023). *NIST Cybersecurity Framework*. https://www.nist.gov/cyberframework
- OWASP Foundation (2023). *OWASP Top 10*. https://owasp.org/www-project-top-ten/

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M00 | SEC-GEN-001-M00 | Entorno del profesional de ciberseguridad | Introducción, dominios, tríada CIA, Kali, Docker, Linux, entornos de práctica, ética | L001-L008 |
| M01 | SEC-GEN-001-M01 | Redes y protocolos para seguridad | OSI/TCP/IP, protocolos, HTTP/TLS, Wireshark, firewalls, VPN | L009-L014 |
| M02 | SEC-GEN-001-M02 | Criptografía y PKI | Fundamentos, cifrado simétrico/asimétrico, hashing, PKI/TLS | L015-L019 |
| M03 | SEC-GEN-001-M03 | Sistemas y hardening | Hardening Linux/Windows, IAM, vulnerabilidades, BD, monitoreo | L020-L025 |
| M04 | SEC-GEN-001-M04 | Malware y análisis | Tipos malware, análisis estático/dinámico, phishing, ransomware | L026-L030 |
| M05 | SEC-GEN-001-M05 | Blue team y SOC | Introducción SOC, SIEM, IDS/IPS, threat hunting, MITRE ATT&CK | L031-L035 |
| M06 | SEC-GEN-001-M06 | Respuesta a incidentes y forense | Fases, preparación, detección/contención, erradicación, forense, reportes | L036-L041 |
| M07 | SEC-GEN-001-M07 | Seguridad de aplicaciones | SDLC, OWASP Top 10, autenticación, SAST/DAST, APIs, contraseñas/secretos | L042-L047 |
| M08 | SEC-GEN-001-M08 | Cloud y DevSecOps | Responsabilidad compartida, cloud security, IAM cloud, DevSecOps, K8s | L048-L052 |
| M09 | SEC-GEN-001-M09 | GRC y trabajo real | Gestión riesgos, cumplimiento ISO/NIST/GDPR, políticas/awareness, auditorías, entrevistas | L053-L057 |
| MP | SEC-GEN-001-MP | Proyectos para tu portafolio | 7 proyectos guiados de portafolio | P1-P7 |

Total: 57 lecciones + 7 proyectos.

### Descripción de módulos y lecciones

**M00 · Entorno del profesional de ciberseguridad (L001-L008)**
- L001: Introducción a la ciberseguridad.
- L002: Dominios de la ciberseguridad.
- L003: Tríada CIA y modelo de riesgo.
- L004: Kali Linux y herramientas del analista.
- L005: Laboratorio local con Docker.
- L006: Linux y terminal para seguridad.
- L007: Entornos de práctica: TryHackMe y HTB.
- L008: Ética, legalidad y autorización.

**M01 · Redes y protocolos para seguridad (L009-L014)**
- L009: Modelo OSI y TCP/IP.
- L010: Protocolos: TCP, UDP, DNS y DHCP.
- L011: HTTP, HTTPS y TLS.
- L012: Análisis de tráfico con Wireshark.
- L013: Firewalls y segmentación de red.
- L014: VPN, túneles y posturas de red.

**M02 · Criptografía y PKI (L015-L019)**
- L015: Fundamentos de criptografía.
- L016: Cifrado simétrico: AES y cifrado en bloque.
- L017: Cifrado asimétrico: RSA y ECC.
- L018: Hashing e integridad de datos.
- L019: PKI, certificados y TLS.

**M03 · Sistemas y hardening (L020-L025)**
- L020: Hardening de Linux.
- L021: Hardening de Windows.
- L022: Gestión de identidad y accesos (IAM).
- L023: Gestión de vulnerabilidades.
- L024: Seguridad de bases de datos.
- L025: Monitoreo y logging.

**M04 · Malware y análisis (L026-L030)**
- L026: Tipos de malware y vectores.
- L027: Análisis estático de malware.
- L028: Análisis dinámico y sandboxing.
- L029: Phishing e ingeniería social.
- L030: Ransomware y defensa.

**M05 · Blue team y SOC (L031-L035)**
- L031: Introducción al blue team y SOC.
- L032: SIEM: correlación de eventos.
- L033: IDS, IPS y detección de intrusos.
- L034: Threat hunting y análisis de logs.
- L035: Caza de incidentes con MITRE ATT&CK.

**M06 · Respuesta a incidentes y forense (L036-L041)**
- L036: Fases de la respuesta a incidentes.
- L037: Preparación y equipo de respuesta.
- L038: Detección, análisis y contención.
- L039: Erradicación y recuperación.
- L040: Forensia digital básica.
- L041: Comunicación y reportes de incidentes.

**M07 · Seguridad de aplicaciones (L042-L047)**
- L042: Seguridad en el ciclo de desarrollo (SDLC).
- L043: OWASP Top 10 y vulnerabilidades web.
- L044: Autenticación y sesiones seguras.
- L045: SAST, DAST y análisis de dependencias.
- L046: Seguridad en APIs.
- L047: Contraseñas y gestión de secretos.

**M08 · Cloud y DevSecOps (L048-L052)**
- L048: Modelo de responsabilidad compartida.
- L049: Seguridad en AWS, Azure y GCP.
- L050: IAM en la nube.
- L051: DevSecOps y CI/CD seguro.
- L052: Kubernetes y contenedores seguros.

**M09 · GRC y trabajo real (L053-L057)**
- L053: Gestión de riesgos (GRC).
- L054: Cumplimiento: ISO 27001, NIST y GDPR.
- L055: Políticas, procedimientos y awareness.
- L056: Auditorías de seguridad.
- L057: Entrevistas técnicas de ciberseguridad.

**MP · Proyectos para tu portafolio (P1-P7)**
- P1: Laboratorio y postura de red.
- P2: Análisis de tráfico con Wireshark.
- P3: Hardening de un servidor Linux.
- P4: Análisis de malware en sandbox.
- P5: Caza de amenazas con SIEM.
- P6: Simulación de respuesta a incidentes.
- P7: Reporte GRC y portafolio.

---

## 3. Estados de progreso del estudiante

| Estado | Significado |
|--------|-------------|
| No iniciado | El estudiante no ha accedido a la lección. |
| En curso | El estudiante está estudiando la lección. |
| Practicado | El estudiante completó ejercicios o práctica. |
| Dominado | El estudiante aprobó la evaluación de la lección. |

Regla: completar una lección o marcarla como "vista" no equivale a dominarla. El estado `Dominado` solo se alcanza tras aprobar la evaluación correspondiente.

---

## 4. Checklist de publicación (13 ítems)

| # | Ítem | Estado |
|---|------|--------|
| 1 | Tiene objetivos de aprendizaje medibles. | Pendiente |
| 2 | Tiene prerrequisitos correctamente definidos. | Pendiente |
| 3 | La secuencia pedagógica es coherente. | Pendiente |
| 4 | No presupone conocimientos no enseñados. | Pendiente |
| 5 | Las explicaciones son completas y correctas. | Pendiente |
| 6 | Los ejemplos están verificados. | Pendiente |
| 7 | Los ejercicios tienen soluciones o criterios de corrección. | Pendiente |
| 8 | Las evaluaciones miden los objetivos del curso. | Pendiente |
| 9 | Tiene un proyecto o aplicación integradora cuando corresponde. | Cumplido (7 proyectos) |
| 10 | Tiene fuentes bibliográficas verificables. | Cumplido |
| 11 | Tiene revisión de actualidad cuando corresponde. | Pendiente |
| 12 | Tiene revisión de accesibilidad y legibilidad. | Pendiente |
| 13 | Tiene versión y responsable de revisión. | Pendiente (version 1.0.0, reviewer pendiente) |

**Estado general:** Revisión pendiente (2/13 cumplidos).

---

## 5. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Ficha académica creada por migración del curso existente del ZIP. | Open Knowledge |

---
*Nota: Este curso existe previamente en `programacion/ciberseguridad/` con su `config.js`, lecciones HTML y proyectos. Esta ficha documenta su estructura académica para su registro en el esquema de BD y publicación.*
