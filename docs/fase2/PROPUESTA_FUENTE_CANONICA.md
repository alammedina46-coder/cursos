# Open Knowledge — Propuesta de Fuente Canónica

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.1 — Reconciliación de duplicados físicos  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Propuesta de arquitectura (sin modificaciones físicas)

---

## 1. Estado actual: dos ubicaciones físicas

| Ubicación | Cursos | Estado | Problemas |
|-----------|--------|--------|-----------|
| `cursos-l0/` | 136 | Antigua | Rutas en minúscula, sin `course.json`, 7 cursos L1-L4 faltan |
| `cursos-l1-l4/` | 619 | Antigua | Rutas en minúscula, sin `course.json`, 7 cursos faltan |
| `content/facultades/` | 767 | Nueva | Rutas en MAYÚSCULA, con `course.json`, todos los 767 cursos |

**Problema:** Los mismos cursos existen en ambas ubicaciones con nombres de directorio diferentes (case-sensitive), creando duplicación física innecesaria.

---

## 2. Propuesta: `content/facultades/` como fuente canónica única

### 2.1. Justificación

| Criterio | `content/facultades/` | `cursos-l0/` + `cursos-l1-l4/` |
|----------|----------------------|-------------------------------|
| Cantidad de cursos | 767 (todos) | 755 (falta 7 L1-L4) |
| Incluye `course.json` | ✅ Sí | ❌ No |
| Referenciado por catálogo JS | ✅ Sí (`rutaConfig`) | ❌ No |
| Estructura por facultad | ✅ Sí (`content/facultades/<fac>/cursos/<ID>/`) | ❌ No (plano por nivel) |
| Escalable a 64 facultades | ✅ Sí | ❌ No |
| Nombres de directorio consistentes | ✅ MAYÚSCULA (cursoId) | ❌ minúscula (slug) |

### 2.2. Estructura canónica propuesta

```
content/facultades/
├── <facultad-slug>/
│   ├── cursos/
│   │   ├── <CURSO-ID>/
│   │   │   ├── config.js
│   │   │   ├── course.json
│   │   │   ├── index.html
│   │   │   └── lecciones/
│   │   │       ├── <modulo>/
│   │   │       │   └── L###.html
│   │   │       └── ...
│   │   └── ...
│   └── ...
└── ...
```

**Reglas:**
- Cada curso tiene su propio directorio bajo `content/facultades/<facultad>/cursos/<CURSO-ID>/`
- El nombre del directorio usa el `cursoId` en MAYÚSCULA (ej: `CSC-FOU-001`)
- `config.js` define módulos y lecciones
- `course.json` contiene la ficha académica (17 campos)
- `index.html` es el punto de entrada
- `lecciones/` contiene los archivos HTML de cada lección

---

## 3. Archivos por tipo y fuente de verdad

| Tipo de archivo | Fuente canónica | Ubicación | Notas |
|-----------------|-----------------|-----------|-------|
| Catálogo de cursos (JS) | JSON estático | `data/catalog/` | `cursos-l0.js`, `cursos-l1-l4.js`, `courses.js` |
| Configuración de curso | JS | `content/facultades/<fac>/cursos/<ID>/config.js` | Cargado dinámicamente por el portal |
| Ficha académica | JSON | `content/facultades/<fac>/cursos/<ID>/course.json` | 17 campos de COURSE_STANDARD.md |
| Punto de entrada curso | HTML | `content/facultades/<fac>/cursos/<ID>/index.html` | |
| Lecciones | HTML | `content/facultades/<fac>/cursos/<ID>/lecciones/<mod>/L###.html` | |
| Fichas académicas MD | Markdown | `docs/COURSE_*.md` | Documentación, no fuente de runtime |
| Estándares académicos | Markdown | `docs/academic/` | LESSON_STANDARD, COURSE_STANDARD, etc. |
| Arquitectura | Markdown | `docs/architecture/` | DATA_MODEL, PROJECT_STRUCTURE, etc. |
| Scripts de validación | JS | `scripts/validation/` | No modifican contenido |
| Scripts de mantenimiento | JS | `scripts/maintenance/` | No ejecutar en producción |
| Tests | JS | `tests/` | Pruebas de validación |

---

## 4. Compatibilidad con futuro backend

La estructura propuesta es compatible con futura integración de backend:

| Componente actual | Futuro con backend | Cambio requerido |
|-------------------|-------------------|------------------|
| `data/catalog/cursos-*.js` | Endpoint API `/api/courses` | Migrar datos JS a BD |
| `content/facultades/<fac>/cursos/<ID>/config.js` | Endpoint API `/api/courses/<ID>/config` | Servir desde BD |
| `content/facultades/<fac>/cursos/<ID>/course.json` | Endpoint API `/api/courses/<ID>/ficha` | Servir desde BD |
| `content/facultades/<fac>/cursos/<ID>/lecciones/` | Endpoint API `/api/courses/<ID>/lessons/<L>` | Servir HTML desde BD o CDN |
| `localStorage` (progreso) | Base de datos de progreso de estudiante | Requiere autenticación |

---

## 5. Reglas de migrar a fuente canónica

| Regla | Descripción |
|-------|-------------|
| R1 | `content/facultades/` es la única ubicación física de cursos para runtime |
| R2 | Los nombres de directorio usan `cursoId` en MAYÚSCULA |
| R3 | Cada curso tiene `config.js`, `course.json`, `index.html`, `lecciones/` |
| R4 | Las ubicaciones antiguas (`cursos-l0/`, `cursos-l1-l4/`) se mantienen como respaldo hasta que se actualicen todos los scripts dependientes |
| R5 | No se eliminan ni renombran archivos en ubicaciones antiguas durante esta etapa |
| R6 | Los scripts de validación y mantenimiento deben actualizarse para referenciar `content/facultades/` antes de eliminar las copias antiguas |

---

## 6. Conclusión

`content/facultades/` debe convertirse en la **fuente canónica única** de contenido de cursos. Es la ubicación más completa (767 cursos, incluye `course.json`), es la referenciada por el catálogo JS, y tiene una estructura escalable por facultad.

Las ubicaciones antiguas (`cursos-l0/`, `cursos-l1-l4/`) deben mantenerse como respaldo hasta que:
1. Todos los scripts de mantenimiento y validación sean actualizados para usar `content/facultades/`
2. Los tests end-to-end sean actualizados
3. Se verifique que el portal funcione correctamente con la nueva estructura
