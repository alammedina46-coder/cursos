# COURSE_SEC_APP_001.md
**Ficha académica y contenido del curso: Seguridad Web (Migración del curso existente)**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | SEC-APP-001 |
| **slug** | seguridad-web |
| **title** | Curso Completo de Seguridad Web |
| **faculty_id** | SEC |
| **department_id** | SEC-APP |
| **description** | Aprende seguridad de aplicaciones web desde cero hasta nivel laboral: OWASP Top 10, inyecciones, XSS y CSRF, autenticación, hardening, auditoría y pentesting, APIs, cloud y DevSecOps, con proyectos de portafolio. |
| **academic_level** | L2 |
| **depth_levels** | ["L1", "L2"] |
| **audience** | ["beginners", "appsec-analysts", "penetration-testers"] |
| **estimated_duration** | 14-18 semanas (100-140 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| SWE-FRO-002 | required | Se requiere conocimiento de HTML/CSS para entender vulnerabilidades del lado del cliente (XSS, CSRF). |
| SWE-BAC-004 | required | Se requiere conocimiento de APIs REST para entender seguridad de APIs y deserialización. |

### Objetivos de aprendizaje

1. Entender la seguridad de aplicaciones web y el ciclo de desarrollo seguro (SDLC, threat modeling).
2. Dominar OWASP Top 10 y vulnerabilidades web comunes.
3. Explotar y mitigar inyecciones (SQL, NoSQL, command, SSRF).
4. Prevenir y mitigar XSS y CSRF (CSP, cookies SameSite, headers de seguridad).
5. Implementar autenticación y sesiones seguras (hashing, MFA, JWT, OAuth2, OIDC).
6. Aplicar hardening de servidores web, bases de datos y contenedores Docker.
7. Realizar auditoría y pentesting de aplicaciones web (reconocimiento, escaneo, pruebas manuales WSTG).
8. Asegurar APIs (OWASP API Top 10, deserialización, lógica de negocio, WebSockets).
9. Implementar seguridad en cloud y DevSecOps (IAM, secrets, WAF, monitoreo).
10. Escribir reportes de auditoría y participar en bug bounty.

### Competencias

- Identificar y explotar vulnerabilidades OWASP Top 10 en aplicaciones web.
- Mitigar inyecciones, XSS y CSRF con técnicas defensivas.
- Implementar autenticación y autorización seguras en aplicaciones web.
- Realizar auditorías de seguridad y pentesting siguiendo metodología WSTG.
- Asegurar APIs REST y gestionar secretos en CI/CD.
- Aplicar hardening de servidores web y contenedores.
- Escribir reportes de auditoría de seguridad profesional.

### Módulos

9 módulos + proyectos para portafolio (ver sección 2).

### Evaluaciones

- Diagnóstica (al inicio del curso).
- Formativa (al final de cada módulo).
- Práctica (laboratorios de explotación y mitigación en cada lección).
- Integradora (proyectos de auditoría de portafolio).
- Final (examen de dominio de seguridad web).

### Proyecto final

**"Auditoría completa de una aplicación web"**: El estudiante realiza reconocimiento, explotación de inyecciones, auditoría XSS/CSRF, hardening de servidor y entrega un reporte final de auditoría con portafolio.

### Bibliografía

- Dafoukas, P. (2014). *Web Application Security, A Beginner's Guide*. McGraw-Hill.
- OWASP Foundation (2023). *OWASP Top 10*. https://owasp.org/www-project-top-ten/
- OWASP Foundation (2023). *OWASP Testing Guide v4*. https://owasp.org/www-project-web-security-testing-guide/
- Stuttard, D. & Pinto, M. (2011). *The Web Application Hacker's Handbook*. Wiley.
- OWASP Foundation (2023). *OWASP API Security Top 10*. https://owasp.org/www-project-api-security/

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M00 | SEC-APP-001-M00 | Entorno del analista de seguridad | Introducción, HTTP/TLS, Burp Suite, OWASP ZAP, entornos DVWA/Juice Shop, Linux, Docker, ética/bug bounty | L001-L008 |
| M01 | SEC-APP-001-M01 | Fundamentos de seguridad web | OWASP Top 10, autenticación/sesiones, autorización, criptografía web, SDLC/threat modeling, ASVS | L009-L014 |
| M02 | SEC-APP-001-M02 | Inyección | SQLi, NoSQL/ORM, command/SSTI, SSRF, mitigación parametrizada | L015-L019 |
| M03 | SEC-APP-001-M03 | XSS, CSRF y cliente | XSS tipos, mitigación XSS/CSP, CSRF SameSite, clickjacking, headers, CORS | L020-L025 |
| M04 | SEC-APP-001-M04 | Autenticación y sesiones | Hashing contraseñas, MFA, JWT/OAuth2, OIDC/SSO, account takeover | L026-L030 |
| M05 | SEC-APP-001-M05 | Hardening | Hardening servidor web, frameworks, BD, Docker, secretos | L031-L035 |
| M06 | SEC-APP-001-M06 | Auditoría y pentesting | Metodologías, OSINT, escaneo, pruebas WSTG, SAST/DAST, red team/reportes | L036-L041 |
| M07 | SEC-APP-001-M07 | APIs y otras superficies | API Top 10, APIs REST seguras, deserialización, lógica negocio, WebSockets, supply chain | L042-L047 |
| M08 | SEC-APP-001-M08 | Cloud y DevSecOps | Cloud seguridad, IAM permisos, secrets CI/CD, monitoreo, WAF | L048-L052 |
| M09 | SEC-APP-001-M09 | Trabajo real de seguridad | Rol appsec, reportes auditoría, bug bounty, cumplimiento ASVS/PCI-DSS, entrevistas | L053-L057 |
| MP | SEC-APP-001-MP | Proyectos para tu portafolio | 7 proyectos guiados de portafolio | P1-P7 |

Total: 57 lecciones + 7 proyectos.

### Descripción de módulos y lecciones

**M00 · Entorno del analista de seguridad (L001-L008)**
- L001: Introducción a la seguridad web.
- L002: HTTP, HTTPS y TLS.
- L003: Burp Suite: intercepción y análisis.
- L004: OWASP ZAP: escaneo automatizado.
- L005: Entornos de práctica: DVWA, Juice Shop y WebGoat.
- L006: Linux y terminal para seguridad.
- L007: Laboratorio local con Docker.
- L008: Ética, legalidad y bug bounty.

**M01 · Fundamentos de seguridad web (L009-L014)**
- L009: OWASP Top 10: panorama general.
- L010: Autenticación y sesiones: cookies y JWT.
- L011: Autorización y control de acceso.
- L012: Criptografía aplicada a la web.
- L013: SDLC y threat modeling.
- L014: OWASP ASVS: estándar de verificación.

**M02 · Inyección (L015-L019)**
- L015: SQL Injection.
- L016: Inyección en NoSQL y ORMs.
- L017: Command Injection y SSTI.
- L018: SSRF: peticiones del lado del servidor.
- L019: Mitigación: consultas parametrizadas.

**M03 · XSS, CSRF y cliente (L020-L025)**
- L020: XSS: reflejado, almacenado y DOM.
- L021: Mitigación de XSS y Content Security Policy.
- L022: CSRF y cookies SameSite.
- L023: Clickjacking y seguridad de frames.
- L024: Headers de seguridad.
- L025: CORS y restricciones del navegador.

**M04 · Autenticación y sesiones (L026-L030)**
- L026: Hashing seguro de contraseñas.
- L027: MFA y gestión de sesiones.
- L028: JWT y OAuth 2.0.
- L029: OIDC, SSO y federación.
- L030: Account takeover y reset de contraseñas.

**M05 · Hardening (L031-L035)**
- L031: Hardening del servidor web.
- L032: Configuración segura de frameworks.
- L033: Hardening de bases de datos.
- L034: Hardening de Docker y contenedores.
- L035: Gestión de secretos y configuración.

**M06 · Auditoría y pentesting (L036-L041)**
- L036: Metodologías de pentesting.
- L037: Reconocimiento y OSINT.
- L038: Escaneo y enumeración.
- L039: Pruebas manuales de la WSTG.
- L040: SAST, DAST y análisis de dependencias.
- L041: Red teaming y reportes de auditoría.

**M07 · APIs y otras superficies (L042-L047)**
- L042: OWASP API Security Top 10.
- L043: Seguridad en APIs REST.
- L044: Deserialización insegura.
- L045: Vulnerabilidades de lógica de negocio.
- L046: WebSockets y superficies modernas.
- L047: Supply chain y dependencias.

**M08 · Cloud y DevSecOps (L048-L052)**
- L048: Seguridad en la nube: AWS, Azure y GCP.
- L049: IAM y gestión de permisos.
- L050: Secrets en CI/CD y DevSecOps.
- L051: Monitoreo, logging y respuesta a incidentes.
- L052: WAF y mitigaciones de red.

**M09 · Trabajo real de seguridad (L053-L057)**
- L053: El rol del analista de seguridad.
- L054: Escritura de reportes de auditoría.
- L055: Bug bounty y divulgación responsable.
- L056: Cumplimiento: ASVS, PCI-DSS y normativa.
- L057: Entrevistas técnicas de seguridad.

**MP · Proyectos para tu portafolio (P1-P7)**
- P1: Reconocimiento y análisis inicial.
- P2: Auditoría de autenticación y sesiones.
- P3: Explotación de inyecciones en laboratorio.
- P4: Auditoría XSS/CSRF con reporte.
- P5: Hardening de un servidor web.
- P6: Auditoría de una API REST.
- P7: Portafolio y reporte final de auditoría.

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
*Nota: Este curso existe previamente en `programacion/seguridad-web/` con su `config.js`, lecciones HTML y proyectos. Esta ficha documenta su estructura académica para su registro en el esquema de BD y publicación.*
