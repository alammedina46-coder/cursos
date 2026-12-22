# Open Knowledge — Arquitectura Objetivo

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2A — Preparación de migración y reorganización  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Propuesta para revisión  

---

## 1. Resumen ejecutivo

Este documento propone la arquitectura objetivo del repositorio Open Knowledge, basada en los hallazgos de las fases 0, 1 y 1.5. La arquitectura busca separar claramente aplicación, datos, contenido, documentación, scripts y pruebas, manteniendo compatibilidad con el contrato híbrido JSON/Markdown definido en Fase 1.5.

**No se implementa todavía.** Este es un plan de diseño únicamente.

---

## 2. Principios de diseño

| Principio | Descripción |
|-----------|-------------|
| Separación de responsabilidades | Aplicación, datos, contenido, documentación, scripts y pruebas en directorios distintos |
| Unidades atómicas de migración | Cada curso se mueve como carpeta completa (config.js + index.html + lecciones/) |
| Compatibilidad con contrato híbrido | JSON = fuente de identidad; Markdown = fuente de prerreferencias y contenido editorial |
| Escalabilidad | Soporte para 64 facultades actuales sin reestructuración |
| Reversibilidad | Cada bloque de migración tiene procedimiento de reversión |
| Simplicidad | No se introduce arquitectura innecesariamente compleja |
| No build step | Se mantiene JavaScript ES5-compatible sin herramientas de compilación |

---

## 3. Estructura de directorios propuesta

```
open-knowledge/                          # Directorio raíz
├── index.html                           # Punto de entrada (portal principal)
├── iniciar.bat                          # Servidor local (puerto 8080)
├── README.md                            # Guía de usuario
├── LICENSE
├── .gitignore
│
├── assets/                              # Código de la aplicación (no se migra)
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js                       # Legacy (reproductor de lección)
│       ├── lesson.js                    # Legacy
│       └── components/                  # 14 componentes del portal
│           ├── app.js                   # Orquestador principal
│           ├── course-card.js
│           ├── course-data.js
│           ├── course-detail.js
│           ├── course-filters.js
│           ├── course-grid.js
│           ├── lesson-player.js
│           ├── lesson-sidebar.js
│           ├── progress-ui.js
│           ├── publication-workflow.js
│           ├── review-ui.js
│           ├── storage.js
│           ├── evaluation-ui.js
│           ├── project-ui.js
│           └── ...
│
├── data/                                # Catálogos de datos (maestros de identidad)
│   └── catalog/
│       ├── courses.js                   # window.CURSOS (5 cursos programacion/)
│       ├── cursos-l0.js                 # window.CURSOS_L0 (136 cursos L0)
│       └── cursos-l1-l4.js              # window.CURSOS_L1_L4 (626 cursos L1-L4)
│
├── content/                             # Contenido de aprendizaje (se migra aquí)
│   └── facultades/
│       ├── <codigo-facultad>/           # Ej: matematicas/, ingenieria-de-software/
│       │   └── cursos/
│       │       └── <CURSO-ID>/          # Ej: MAT-ARI-001/, SWE-BAC-001/
│       │           ├── config.js        # Configuración del curso
│       │           ├── index.html       # Página del curso
│       │           ├── course.json      # Ficha académica en JSON (nuevo)
│       │           └── lecciones/       # Lecciones HTML
│       │               └── <modulo>/
│       │                   └── L001.html ...
│       └── ... (64 facultades)
│
├── docs/                                # Documentación y fichas académicas
│   ├── COURSE_*.md                      # Fichas académicas Markdown (773)
│   ├── COURSE_STANDARD.md               # Estándar normativo
│   ├── academic/                        # Estándares académicos
│   │   ├── LESSON_STANDARD.md
│   │   ├── CURRICULUM_GAP_ANALYSIS.md
│   │   ├── ASSESSMENT_STANDARD.md
│   │   └── EDITORIAL_LIFECYCLE.md
│   ├── architecture/                    # Documentos de arquitectura
│   │   ├── DATA_MODEL.md
│   │   ├── DATA_MODEL_HYBRID.md
│   │   ├── PROJECT_STRUCTURE.md
│   │   └── SOFTWARE_ARCHITECTURE.md
│   ├── roadmap/                         # Planes de transformación
│   │   ├── OPEN_KNOWLEDGE_TRANSFORMATION_PLAN.md
│   │   └── POST_PHASE1_ARCHITECTURE_RESOLUTION.md
│   ├── fase1/                           # Entregables Fase 1
│   ├── fase1.5/                         # Entregables Fase 1.5
│   └── fase2/                           # Entregables Fase 2A y 2B
│
├── scripts/                             # Herramientas (no se migran durante Fase 2A)
│   ├── validation/
│   ├── migration/
│   ├── audit/
│   ├── maintenance/
│   └── generation/
│
├── tests/                               # Pruebas (no se modifican durante Fase 2A)
│   ├── validation/
│   └── end-to-end/
│
├── programacion/                        # 5 cursos originales (se migran a content/facultades/)
│   ├── backend/
│   ├── ciberseguridad/
│   ├── ciencia-datos/
│   ├── frontend/
│   └── seguridad-web/
│
├── cursos-l0/                           # Se migra a content/facultades/*/cursos/
├── cursos-l1-l4/                        # Se migra a content/facultades/*/cursos/
│
├── open_knowledge_schema.sql            # Esquema BD (referencia, no conectado)
├── open_knowledge_inserts.sql           # Inserts de ejemplo
├── DESPLIEGUE_PASO_A_PASO.md
├── GUIA_ADMIN_AGREGAR_CURSO.md
├── GUIA_AGREGAR_CURSO_PROMPT.md
├── MENSAJES_USUARIO.md
├── MENSAJES_USUARIO_OPTIMIZADO.md
├── PASOS_DESPLIEGUE.md
├── SEGURIDAD.md
└── cursos.zip                           # Archivo ZIP (evaluar si se mantiene)
```

---

## 4. Responsabilidades por directorio

| Directorio | Responsabilidad | ¿Se migra en Fase 2A? |
|------------|-----------------|----------------------|
| `index.html` | Punto de entrada del portal | No (ancla) |
| `assets/` | Código frontend de la aplicación | No (permanece en raíz) |
| `data/catalog/` | Catálogos maestros de identidad (JSON) | No (permanece en raíz) |
| `content/facultades/*/cursos/*/` | Contenido de cursos: config.js, index.html, lecciones HTML, course.json | Sí (destino de migración) |
| `cursos-l0/` | Cursos L0 (origen de migración) | Sí (origen, se vacía tras migración) |
| `cursos-l1-l4/` | Cursos L1-L4 (origen de migración) | Sí (origen, se vacía tras migración) |
| `programacion/` | Cursos originales (origen de migración) | Sí (origen, se vacía tras migración) |
| `docs/` | Documentación y fichas académicas MD | No (permanece) |
| `scripts/` | Herramientas de validación, migración, mantenimiento | No (permanece) |
| `tests/` | Pruebas de validación | No (permanece) |

---

## 5. Contrato de datos (JSON/Markdown híbrido)

Basado en `docs/architecture/DATA_MODEL_HYBRID.md` (Fase 1.5):

| Campo | Fuente de verdad | Formato | Ubicación |
|-------|-----------------|---------|-----------|
| cursoId, id, slug | JSON | Único global | `data/catalog/*.js` |
| facultad, departamento | JSON | Código + nombre | `data/catalog/*.js` |
| nivel, estadoEditorial, versión | JSON | Estado operativo | `data/catalog/*.js` |
| prerequisites | Markdown (fichas .md) | Relaciones académicas | `docs/COURSE_*.md` |
| objectives, competencies | Ambas (sincronizadas) | JSON + MD detalle | `data/catalog/` + `docs/` |
| Descripción extensa, explicaciones | Markdown | Contenido editorial | `docs/COURSE_*.md` |
| Módulos y lecciones detallados | Markdown | Estructura completa | `docs/COURSE_*.md` |
| Bibliografía detallada | Markdown | Citas con autores/años | `docs/COURSE_*.md` |
| Checklist de publicación | Markdown | 13 ítems | `docs/COURSE_*.md` |
| Contenido HTML de lecciones | Archivos HTML | Lecciones interactivas | `content/facultades/*/cursos/*/lecciones/` |

---

## 6. Compatibilidad con futuro backend y autenticación

La arquitectura objetivo está diseñada para incorporar posteriormente:

1. **Backend + autenticación:** Se puede agregar un servidor API sin modificar la estructura de contenido. Los endpoints leerían de `data/catalog/` y `content/facultades/`.
2. **Base de datos:** `open_knowledge_schema.sql` ya existe como referencia. Las tablas de estudiantes, inscripciones y progreso se conectarían al backend.
3. **Sincronización multi-dispositivo:** El progreso pasaría de `localStorage` a base de datos remota mediante autenticación de usuario.

**Nota:** Nada de esto se implementa en Fase 2A. La arquitectura solo contempla la compatibilidad futura.

---

## 7. Justificación de cada carpeta

| Carpeta | Justificación |
|---------|---------------|
| `assets/` | Código de la aplicación. Separado del contenido para permitir actualizaciones de la UI sin afectar cursos. |
| `data/catalog/` | Catálogos maestros de identidad. Fuente única de verdad para IDs, slugs, facultades, niveles. |
| `content/facultades/*/cursos/*/` | Contenido de aprendizaje. Separado de la aplicación para permitir migración independiente de cursos. |
| `docs/` | Documentación y fichas académicas. Markdown es apropiado para contenido editorial y versionado con Git. |
| `scripts/` | Herramientas de desarrollo y mantenimiento. No forman parte del producto final. |
| `tests/` | Pruebas automatizadas. Estándar de calidad. |
| `programacion/` | Cursos originales. Se migran a `content/facultades/` como parte de la reorganización. |

---

## 8. Decisiones pendientes que afectan la arquitectura

| ID | Decisión | Impacto en arquitectura |
|----|----------|------------------------|
| P-01 | Mapeo de 64 facultades a 15 facultades arquitectónicas | Podría requerir reorganizar `content/facultades/` |
| P-02 | BUS vs NEG (¿duplicadas o complementarias?) | Afecta nombres de carpetas en `content/facultades/` |
| P-03 | LNG vs COM (¿duplicadas o complementarias?) | Afecta nombres de carpetas en `content/facultades/` |
| P-04 | Formato canónico de ficha académica (JSON o MD) | Determina si se crea `course.json` en cada carpeta de curso |
| P-05 | Sincronizar prerreferencias de MD al JS | Afecta `data/catalog/*.js` |

---

## 9. Conclusión

La arquitectura objetivo mantiene la simplicidad del proyecto actual (portal estático sin build step) pero introduce una separación clara entre aplicación, datos y contenido. La migración física se realizará en Fase 2B (no autorizada todavía) siguiendo el plan gradual de `PLAN_MIGRACION_GRADUAL.md`.