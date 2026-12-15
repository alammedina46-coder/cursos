# Open Knowledge — Estructura de Proyecto

**Proyecto:** Open Knowledge  
**Versión:** 1.0 (Fase 0 — Auditoría)  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Estructura actual del repositorio (estado real)

Inspeccionado el 15 de diciembre de 2026. El repositorio es un Git local en `C:\Users\Maria Arreyes Taddei\OneDrive\Desktop\cursos`.

### 1.1. Raíz del proyecto

```
cursos/
├── .git/
├── admin/
│   ├── config.yml
│   └── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js
│       ├── lesson.js
│       └── components/
│           ├── app.js
│           ├── course-card.js
│           ├── course-data.js
│           ├── course-detail.js
│           ├── course-filters.js
│           ├── course-grid.js
│           ├── lesson-player.js
│           ├── lesson-sidebar.js
│           ├── progress-ui.js
│           ├── publication-workflow.js
│           └── storage.js
├── cursos-l0/
├── cursos-l1-l4/
├── programacion/
├── docs/
├── *.js (raíz)
├── index.html
├── iniciar.bat
├── README.md
├── DESPLIEGUE_PASO_A_PASO.md
├── GUIA_ADMIN_AGREGAR_CURSO.md
├── GUIA_AGREGAR_CURSO_PROMPT.md
├── MENSAJES_USUARIO.md
├── MENSAJES_USUARIO_OPTIMIZADO.md
├── PASOS_DESPLIEGUE.md
├── SEGURIDAD.md
├── open_knowledge_schema.sql
├── open_knowledge_inserts.sql
└── test_publicacion.js
```

### 1.2. Problemas de organización detectados

| Problema | Descripción | Severidad |
|----------|-------------|-----------|
| Scripts en raíz | ~30 archivos JS sueltos en la raíz del proyecto | P2 |
| Estructura inconsistente | Cursos en `cursos-l0/`, `cursos-l1-l4/` y `programacion/` sin criterio unificado | P1 |
| README desactualizado | Describe solo 5 cursos de `programacion/` | P3 |
| docs/ sin subcategorías | Todos los documentos planos | P2 |
| Sin `tests/` | Pruebas sueltas en raíz | P2 |
| Sin `scripts/` | Scripts de generación/migración no organizados | P2 |

---

## 2. Estructura propuesta (estado futuro)

```
open-knowledge/
├── README.md
├── CHANGELOG.md
├── LICENSE
├── package.json
├── .gitignore
├── index.html
├── iniciar.bat
├── assets/
│   ├── css/
│   └── js/
│       └── components/
├── data/
│   ├── faculties/
│   ├── departments/
│   ├── courses/
│   ├── prerequisites/
│   └── taxonomy/
├── content/
│   ├── faculties/
│   ├── programs/
│   ├── learning-paths/
│   ├── assessments/
│   ├── projects/
│   └── shared-resources/
├── programacion/
├── docs/
│   ├── roadmap/
│   ├── architecture/
│   ├── academic/
│   ├── development/
│   ├── quality/
│   ├── operations/
│   ├── decisions/
│   └── audits/
├── scripts/
│   ├── audit/
│   ├── migration/
│   ├── validation/
│   ├── generation/
│   └── maintenance/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── validation/
│   └── end-to-end/
└── .github/
    └── workflows/
```

---

## 3. Criterios para decidir qué mover y qué mantener

| Elemento | Decisión | Justificación |
|----------|----------|---------------|
| `index.html` | Mantener en raíz | Punto de entrada único |
| `assets/` | Mantener | Código de la aplicación |
| `cursos-l0/` | Mover a `content/facultades/...` | Separación contenido-aplicación |
| `cursos-l1-l4/` | Mover a `content/facultades/...` | Separación contenido-aplicación |
| `programacion/` | Mantener durante transición | Compatibilidad |
| `docs/COURSE_*.md` | Migrar o mantener como fichas | Fichas académicas de 17 campos |
| Scripts en raíz | Mover a `scripts/` | Organización por herramienta |
| `tests/` | Crear carpeta | Estándar de pruebas |

---

## 4. Prioridad de reorganización

| Fase | Acción | Prioridad |
|------|--------|-----------|
| 0 | Crear carpetas de docs/ y scripts/ | P0 |
| 0 | Mover `validar-integridad.js` y `test_publicacion.js` a `scripts/validation/` | P1 |
| 1 | Crear `data/` con catálogos JSON | P1 |
| 2 | Migrar `cursos-l0/` y `cursos-l1-l4/` a `content/facultades/...` | P1 |

---

## 5. Notas sobre complejidad

El proyecto no justifica una arquitectura de monorepo. La estructura propuesta es modular pero simple: una sola aplicación estática con separación clara entre código, datos, contenido y documentación.

@1684@