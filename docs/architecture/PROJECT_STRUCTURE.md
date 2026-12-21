# Open Knowledge — Estructura de Proyecto

**Proyecto:** Open Knowledge  
**Versión:** 1.1 (Fase 0 — Auditoría cerrada, estructura parcialmente reorganizada)  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Fase 0 cerrada pendiente de aprobación para Fase 1  

---

## 1. Estructura actual del repositorio (estado real, verificado el 21 de diciembre de 2026)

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
├── cursos-l0/              # 136 cursos L0 con lecciones HTML
├── cursos-l1-l4/           # 626 cursos L1-L4 con lecciones HTML
├── programacion/           # 5 cursos originales (backend, ciberseguridad, ciencia-datos, frontend, seguridad-web)
├── docs/                   # ~457 entradas (fichas COURSE_*.md + especificaciones + arquitectura)
├── data/
│   └── catalog/
│       ├── courses.js
│       ├── cursos-l0.js
│       └── cursos-l1-l4.js
├── scripts/
│   ├── audit/
│   ├── generation/
│   ├── maintenance/
│   ├── migration/
│   └── validation/
├── tests/
│   ├── validation/
│   └── end-to-end/
├── content/
│   └── facultades/
│       ├── agricultura/
│       │   └── cursos/
│       ├── ventas-y-negociacion/
│       │   └── cursos/
│       └── (otras facultades migradas parcialmente)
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
└── cursos.zip
```

### 1.2. Cambios ya realizados (estructura física vs PROJECT_STRUCTURE v1.0)

La versión v1.0 de este documento (15 de diciembre de 2026) describía una estructura con todos los scripts sueltos en raíz, sin carpeta `tests/`, sin `scripts/` y sin `data/catalog/`. Al 21 de diciembre de 2026 ya existen físicamente:

| Carpeta | Estado | Qué contiene |
|---------|--------|--------------|
| `scripts/` | ✅ Creada | `audit/`, `generation/`, `maintenance/`, `migration/`, `validation/` |
| `tests/` | ✅ Creada | `validation/`, `end-to-end/` |
| `data/catalog/` | ✅ Creada | `courses.js`, `cursos-l0.js`, `cursos-l1-l4.js` |
| `content/facultades/` | ⚠️ Parcial | Solo algunas facultades (agricultura, ventas-y-negociacion) tienen cursos migrados |

**Nota importante:** La existencia de una carpeta no implica que su contenido esté correctamente organizado. `content/facultades/` está solo parcialmente poblado y `cursos-l0/`, `cursos-l1-l4/`, `programacion/` aún coexisten con la nueva estructura sin criterio unificado de migración.

### 1.3. Problemas que todavía existen

| Problema | Descripción | Severidad |
|----------|-------------|-----------|
| Scripts de mantenimiento duplicados | `eliminar-duplicados.js`, `eliminar-duplicados-2.js`, `eliminar-duplicados-3.js`, `corregir-integridad.js`, `corregir-integridad-v2.js`, `corregir-final.js` | P2 |
| Estructura inconsistente | Cursos en `cursos-l0/`, `cursos-l1-l4/` y `programacion/` sin criterio unificado; `content/facultades/` solo parcialmente poblado | P1 |
| README desactualizado | Describe solo 5 cursos de `programacion/` | P3 |
| docs/ sin subcategorías | Todos los documentos planos en `docs/` (sin `roadmap/`, `architecture/`, etc. a pesar de que existen carpetas) | P2 |
| `cursos.zip` presente en raíz | Archivo ZIP de ~cursos en la raíz del repositorio | P2 |

### 1.4. Arquitectura objetivo (estado futuro)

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

### 1.5. Criterios para decidir qué mover y qué mantener

| Elemento | Decisión | Justificación |
|----------|----------|---------------|
| `index.html` | Mantener en raíz | Punto de entrada único |
| `assets/` | Mantener | Código de la aplicación |
| `cursos-l0/` | Mover a `content/facultades/...` | Separación contenido-aplicación |
| `cursos-l1-l4/` | Mover a `content/facultades/...` | Separación contenido-aplicación |
| `programacion/` | Mantener durante transición | Compatibilidad |
| `docs/COURSE_*.md` | Migrar o mantener como fichas | Fichas académicas de 17 campos |
| Scripts en raíz | Mover a `scripts/` | Organización por herramienta |
| `tests/` | Crear carpeta (ya existe) | Estándar de pruebas |

### 1.6. Prioridad de reorganización (estado al cierre de Fase 0)

| Fase | Acción | Prioridad | Estado |
|------|--------|-----------|--------|
| 0 | Crear carpetas de docs/ y scripts/ | P0 | ✅ Hecho (físicamente existe) |
| 0 | Mover `validar-integridad.js` y `test_publicacion.js` a `scripts/validation/` | P1 | ✅ Hecho (físicamente existe) |
| 0 | Crear `data/` con catálogos JSON | P1 | ⚠️ Parcial (`data/catalog/` existe con 3 archivos JS) |
| 1 | Migrar `cursos-l0/` y `cursos-l1-l4/` a `content/facultades/...` | P1 | Pendiente |
| 1 | Unificar `programacion/` con nueva estructura | P1 | Pendiente |
| 2 | Crear `data/faculties/`, `data/departments/`, `data/courses/` | P2 | Pendiente |

### 1.7. Notas sobre complejidad

El proyecto no justifica una arquitectura de monorepo. La estructura propuesta es modular pero simple: una sola aplicación estática con separación clara entre código, datos, contenido y documentación.

@1684@