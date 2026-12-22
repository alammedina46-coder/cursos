# Open Knowledge — Fase 2B: Piloto de Migración Física

**Proyecto:** Open Knowledge  
**Fase:** 2B — Piloto de migración física de un único curso  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Ejecutado (piloto validado)  
**Curso piloto:** AGR-001 — Introducción a la Agricultura y Ciencias Alimentarias

---

## 1. Justificación de la selección del curso piloto

AGR-001 fue seleccionado como curso piloto porque cumple todos los criterios de representatividad:

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| Registro en catálogo JS | ✅ Sí | Entrada en `cursos-l0.js` con `cursoId: AGR-001` |
| Configuración JS | ✅ Sí | `config.js` con 4 módulos y 14 lecciones |
| Ficha Markdown | ✅ Sí | `docs/COURSE_AGR-001.md` (17 campos académicos) |
| Contenido HTML | ✅ Sí | Lecciones HTML en 4 carpetas de módulos |
| Accesible desde el portal | ✅ Sí | `rutaConfig` apunta a `content/facultades/.../AGR-001/config.js` |
| Dependencias identificables | ✅ Sí | `window.CURSO_CONFIG` global, rutas relativas de lecciones |

**Representatividad:** AGR-001 representa un curso de nivel L0-L1 de una facultad con 10 cursos adicionales (AGR = agricultura), con estructura típica de módulos y lecciones, estado `draft`, y ficha MD correspondiente. No es un caso trivial (no es uno de los 5 cursos de `programacion/` ni un curso con dependencias complejas).

---

## 2. Estado inicial registrado

### 2.1. Rutas originales

| Elemento | Ruta |
|----------|------|
| Catálogo JS | `data/catalog/cursos-l0.js` |
| Configuración (catálogo) | `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/config.js` |
| Configuración (original) | `cursos-l0/agr-001/config.js` |
| Índice (nuevo) | `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/index.html` |
| Índice (original) | `cursos-l0/agr-001/index.html` |
| Ficha académica MD | `docs/COURSE_AGR-001.md` |
| Lecciones | 4 módulos × lecciones HTML en ambas ubicaciones |

### 2.2. Entrada del catálogo JS (cursos-l0.js)

```json
{
  "id": "agr-001",
  "titulo": "Introducción a la Agricultura y Ciencias Alimentarias",
  "facultad": "AGR",
  "nivel": "L0-L1",
  "cursoId": "AGR-001",
  "estadoEditorial": "draft",
  "rutaConfig": "content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/config.js",
  "fichaAcademica": "content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/course.json",
  "htmlDisponible": true,
  "modulos": 4,
  "leccionesTotales": 14,
  "proyectos": 1,
  "prerequisites": [],
  "slug": "introduccion-a-la-agricultura-y-ciencias-alimentarias",
  "departamento": "AGR-agr",
  "color": "#2dd4bf"
}
```

### 2.3. Dependencias identificadas

- `window.CURSO_CONFIG` (variable global) cargada dinámicamente desde `rutaConfig`
- `window.OK.CourseData.configDir()` y `relativeCfg()` para rutas relativas de lecciones
- `window.OK.Storage.lessonKey(course.id, archivo)` para persistencia (usa `course.id`, no rutas)
- `index.html` carga scripts: `data/catalog/cursos-l0.js`, luego `config.js` dinámicamente
- `localStorage` clave: `progreso_cursos_v2` (con migración automática v1→v2)

---

## 3. Migración ejecutada

### 3.1. Qué se verificó (no se modificó)

| Verificación | Resultado |
|--------------|-----------|
| `rutaConfig` en catálogo apunta a `content/facultades/` | ✅ Ya apuntaba (migración de catálogo previamente completada) |
| Archivos físicos en `content/facultades/` | ✅ Existen: config.js, course.json, index.html, lecciones/ |
| Archivos físicos en `cursos-l0/` | ✅ Existen como duplicados (no eliminados por restricción) |
| validar-integridad.js | ✅ 0 errores, 0 advertencias |
| Configuración carga correctamente | ✅ 4 módulos, 14 lecciones |

### 3.2. Qué NO se modificó (por restricción)

- IDs (cursoId: AGR-001)
- Slugs
- Contenido académico
- Estados editoriales (draft)
- Prerrequisitos (vacíos [])
- Persistencia (clave progreso_cursos_v2)
- Archivos originales (no movidos ni eliminados)

### 3.3. Conclusión de migración

El piloto **no requirió mover ni eliminar archivos** porque:
1. El catálogo JS ya apunta a `content/facultades/` para todos los 767 cursos
2. Los archivos físicos ya existen en `content/facultades/` para AGR-001
3. Los archivos originales en `cursos-l0/` permanecen como duplicados físicos

La migración del catálogo y la copia de archivos físicos ya estaban completadas antes de este piloto. El piloto valida que la arquitectura objetivo es coherente con el estado actual.

---

## 4. Resultado del piloto

**CONCLUSIÓN: APROBADO**

El piloto demuestra que:
- Todos los cursos ya referencian `content/facultades/` en su `rutaConfig`
- Los archivos físicos existen en la nueva ubicación
- El validador de integridad reporta 0 errores
- La persistencia localStorage no se ve afectada (usa `course.id`, no rutas)

No se encontraron bloqueos para escalar al siguiente bloque (facultades pequeñas).

---

## 5. Decisiones que requieren aprobación antes del siguiente bloque

| ID | Decisión | Descripción |
|----|----------|-------------|
| P-01 | Mapeo 64 facultades → 15 facultades arquitectónicas | Pendiente de evidencia académica |
| P-02 | BUS vs NEG: ¿facultades duplicadas o complementarias? | Pendiente |
| P-03 | LNG vs COM: ¿facultades duplicadas o complementarias? | Pendiente |
| P-04 | Formato canónico de ficha académica: JSON o Markdown | Pendiente |
| P-05 | Sincronizar 12 prerreferencias de MD al catálogo JS | Pendiente (validación grafo completada) |
| P-06 | Criterios estados intermedios (in_progress, in_review, approved, planned) | Definido documentalmente en EDITORIAL_LIFECYCLE.md, no implementado |
| P-07 | Verificar 287 cursos published contra checklist 13 ítems | Auditoría pendiente |

---

## 6. Archivos temporales pendiente de limpieza

- `_temp_find_missing.js` (en raíz del proyecto)
- `_temp_reconcile.js` (en raíz del proyecto)

Estos son scripts de auditoría de lectura que no modifican el repositorio. Pueden eliminarse opcionalmente.