# COURSE_SWE_BAC_001.md
**Ficha académica y contenido del curso: Backend (Migración del curso existente)**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | SWE-BAC-001 |
| **slug** | backend |
| **title** | Curso Completo de Backend |
| **faculty_id** | SWE |
| **department_id** | SWE-BAC |
| **description** | Todo el backend: herramientas, HTTP, lenguajes y frameworks, bases de datos, seguridad, APIs de producción, testing, deploy y arquitectura. Incluye proyectos guiados para tu portafolio. |
| **academic_level** | L2 |
| **depth_levels** | ["L1", "L2", "L3"] |
| **audience** | ["beginners", "developers", "backend-engineers"] |
| **estimated_duration** | 16-20 semanas (120-160 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| CSC-PRO-003 | required | Se requiere dominio de Python para entender los ejemplos de FastAPI y lógica de backend. |

### Objetivos de aprendizaje

1. Entender la arquitectura cliente-servidor y el papel del backend.
2. Dominar el protocolo HTTP: métodos, cabeceras y códigos de estado.
3. Crear servidores con Node.js y Express, y APIs con FastAPI en Python.
4. Modelar y consultar bases de datos SQL y NoSQL.
5. Implementar autenticación y autorización (sesiones, cookies, JWT, OAuth2).
6. Validar entradas, paginar resultados y manejar errores de forma estándar.
7. Desplegar aplicaciones backend en producción (Docker, PaaS, CI/CD).
8. Aplicar buenas prácticas de seguridad (OWASP, hashing, roles, HTTPS).
9. Escribir tests unitarios y de integración para APIs.
10. Diseñar arquitecturas limpias y microservicios.

### Competencias

- Desarrollar servidores backend con Node.js/Express y Python/FastAPI.
- Diseñar e implementar APIs RESTful seguras y documentadas.
- Gestionar bases de datos relacionales y no relacionales.
- Autenticar y autorizar usuarios en aplicaciones web.
- Desplegar y operar servicios backend en entornos de producción.
- Escribir pruebas automatizadas y pipelines de CI/CD.

### Módulos

9 módulos + proyectos para portafolio (ver sección 2).

### Evaluaciones

- Diagnóstica (al inicio del curso).
- Formativa (al final de cada módulo).
- Práctica (ejercicios en cada lección).
- Integradora (proyectos de portafolio).
- Final (examen de dominio de backend).

### Proyecto final

**"API de red social"**: El estudiante construye una API completa con autenticación JWT, CRUD de usuarios/posts, comentarios, likes, subida de archivos y documentación Swagger, desplegada en producción con Docker.

### Bibliografía

- Richardson, L. & Ruby, S. (2007). *RESTful Web Services*. O'Reilly.
- Brown, E. (2018). *Web Development with Node and Express*. O'Reilly.
- Kluyver, T. (2021). *FastAPI: Build Python Web Applications*.
- OWASP Foundation (2023). *OWASP Top 10*. https://owasp.org/www-project-top-ten/
- Newman, S. (2015). *Building Microservices*. O'Reilly.

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M00 | SWE-BAC-001-M00 | Herramientas esenciales | Terminal, Git, Node.js/Python, Docker, Postman, VS Code, .env | L001-L008 |
| M01 | SWE-BAC-001-M01 | Fundamentos del backend | Arquitectura cliente-servidor, HTTP, JSON, REST, ciclo de petición | L009-L013 |
| M02 | SWE-BAC-001-M02 | Lenguajes y frameworks | JavaScript moderno, Node.js, Express, FastAPI, estructura de proyecto, TypeScript | L014-L019 |
| M03 | SWE-BAC-001-M03 | Bases de datos | SQL y modelado, PostgreSQL, MongoDB, ORMs, migraciones, joins | L020-L025 |
| M04 | SWE-BAC-001-M04 | Seguridad y autenticación | Hashing bcrypt, sesiones/cookies, JWT, roles, OWASP, OAuth2, reset de contraseña | L026-L032 |
| M05 | SWE-BAC-001-M05 | APIs de producción | Validación con Zod, paginación/filtros, errores, logging, Swagger, subida de archivos, correos | L033-L039 |
| M06 | SWE-BAC-001-M06 | Testing | Postman colecciones, Vitest unitarios, integración, CI/CD GitHub Actions | L040-L043 |
| M07 | SWE-BAC-001-M07 | Deploy y producción | Preparar para producción, Railway/Render/Vercel, Docker producción, DNS/HTTPS, BD producción | L044-L048 |
| M08 | SWE-BAC-001-M08 | Temas avanzados y trabajo real | Redis, BullMQ, WebSockets, microservicios, equipo real, arquitectura limpia, procesos, system design | L049-L056 |
| MP | SWE-BAC-001-MP | Proyectos para tu portafolio | 7 proyectos guiados de portafolio | P1-P7 |

Total: 56 lecciones + 7 proyectos.

### Descripción de módulos y lecciones

**M00 · Herramientas esenciales (L001-L008)**
- L001: El terminal de comandos — navegación, permisos, redirección.
- L002: Git y GitHub — control de versiones, ramas, pull requests.
- L003: Node.js, npm, Python y pip — entornos de ejecución, gestores de paquetes.
- L004: Postman e Insomnia para APIs — pruebas de endpoints, colecciones.
- L005: Docker y contenedores — imágenes, contenedores, Dockerfile.
- L006: Bases de datos locales — instalación y uso local de SQL/NoSQL.
- L007: VS Code y extensiones — editor, depuración, extensiones útiles.
- L008: Variables de entorno y .env — configuración segura, secretos.

**M01 · Fundamentos del backend (L009-L013)**
- L009: Qué es el backend y arquitectura cliente-servidor.
- L010: HTTP: métodos, cabeceras y códigos de estado.
- L011: JSON y formatos de datos.
- L012: REST: recursos, rutas y buenas prácticas.
- L013: Ciclo de vida de una petición.

**M02 · Lenguajes y frameworks (L014-L019)**
- L014: JavaScript moderno para backend.
- L015: Primer servidor con Node.js.
- L016: Express: routing y middlewares.
- L017: FastAPI con Python.
- L018: Estructura de un proyecto profesional.
- L019: TypeScript para backend.

**M03 · Bases de datos (L020-L025)**
- L020: SQL y modelado de datos.
- L021: PostgreSQL.
- L022: MongoDB.
- L023: ORMs: Prisma, Mongoose y Sequelize.
- L024: Migraciones y seeds.
- L025: Consultas, joins y relaciones reales.

**M04 · Seguridad y autenticación (L026-L032)**
- L026: Hashing de contraseñas con bcrypt.
- L027: Sesiones y cookies.
- L028: Tokens JWT.
- L029: Roles, autorización y middlewares.
- L030: OWASP y buenas prácticas de seguridad.
- L031: OAuth2 y login con Google/GitHub.
- L032: Recuperación de contraseña.

**M05 · APIs de producción (L033-L039)**
- L033: Validación de entradas con zod.
- L034: Paginación, filtros y orden.
- L035: Manejo de errores y respuestas estándar.
- L036: Logging y monitoreo.
- L037: Documentación con Swagger y OpenAPI.
- L038: Subida de archivos con multer.
- L039: Envío de correos desde la API.

**M06 · Testing (L040-L043)**
- L040: Pruebas manuales con Postman.
- L041: Tests unitarios con Vitest.
- L042: Tests de integración y de API.
- L043: CI/CD con GitHub Actions.

**M07 · Deploy y producción (L044-L048)**
- L044: Preparar la app para producción.
- L045: Deploy en Railway, Render y Vercel.
- L046: Docker para producción.
- L047: Dominios, DNS y HTTPS.
- L048: Bases de datos en producción y backups.

**M08 · Temas avanzados y trabajo real (L049-L056)**
- L049: Caché con Redis.
- L050: Colas de trabajos con BullMQ.
- L051: WebSockets y tiempo real.
- L052: Microservicios y Docker Compose.
- L053: Cómo se trabaja en un equipo real de backend.
- L054: Arquitectura limpia, SOLID e inyección de dependencias.
- L055: Procesos en producción y Server-Sent Events.
- L056: System design y entrevistas técnicas.

**MP · Proyectos para tu portafolio (P1-P7)**
- P1: API de notas (CRUD básico).
- P2: API de blog con autenticación JWT.
- P3: API de e-commerce.
- P4: API de red social.
- P5: Chat en tiempo real con WebSockets.
- P6: Microservicios con Docker Compose.
- P7: Cómo presentar tu portafolio.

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
*Nota: Este curso existe previamente en `programacion/backend/` con su `config.js`, lecciones HTML y proyectos. Esta ficha documenta su estructura académica para su registro en el esquema de BD y publicación.*
