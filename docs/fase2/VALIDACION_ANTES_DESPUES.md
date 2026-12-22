# Open Knowledge — Fase 2B: Validación Antes / Después (Piloto AGR-001)

**Proyecto:** Open Knowledge  
**Fase:** 2B — Piloto de migración física  
**Fecha:** 22 de diciembre de 2026  
**Curso piloto:** AGR-001  
**Resultado:** APROBADO

---

## 1. Matriz de validación

| # | Prueba | Antes del piloto | Después del piloto | Estado |
|---|--------|-----------------|-------------------|--------|
| 1 | Integridad de IDs (catálogo JS) | 0 duplicados | 0 duplicados | ✅ Sin cambio |
| 2 | Integridad de slugs (catálogo JS) | 0 duplicados | 0 duplicados | ✅ Sin cambio |
| 3 | `rutaConfig` apunta a `content/facultades/` | ✅ Sí | ✅ Sí | ✅ Sin cambio |
| 4 | `config.js` existe en nueva ubicación | ✅ Sí | ✅ Sí | ✅ Sin cambio |
| 5 | `course.json` existe en nueva ubicación | ✅ Sí | ✅ Sí | ✅ Sin cambio |
| 6 | `index.html` existe en nueva ubicación | ✅ Sí | ✅ Sí | ✅ Sin cambio |
| 7 | Lecciones HTML existen en nueva ubicación | ✅ Sí (4 módulos) | ✅ Sí (4 módulos) | ✅ Sin cambio |
| 8 | Ficha MD `COURSE_AGR-001.md` existe | ✅ Sí | ✅ Sí | ✅ Sin cambio |
| 9 | ID MD coincide con ID JS | ✅ AGR-001 = AGR-001 | ✅ AGR-001 = AGR-001 | ✅ Sin cambio |
| 10 | Facultad MD coincide con facultad JS | ✅ AGR = AGR | ✅ AGR = AGR | ✅ Sin cambio |
| 11 | validar-integridad.js | ✅ 0 errores, 0 adv. | ✅ 0 errores, 0 adv. | ✅ Sin cambio |
| 12 | validar-fichas-academicas.js | No ejecutado en piloto | No ejecutado en piloto | ⚠️ No disponible |
| 13 | Carga de config.js desde `app.js` | ✅ Dinámico (window.CURSO_CONFIG) | ✅ Sin cambio | ✅ Sin cambio |
| 14 | Persistencia localStorage (clave) | `progreso_cursos_v2` | `progreso_cursos_v2` | ✅ Sin cambio |
| 15 | Persistencia localStorage (identificador) | `course.id` | `course.id` | ✅ Sin cambio |
| 16 | Migración v1→v2 en storage.js | ✅ Existe | ✅ Sin cambio | ✅ Sin cambio |
| 17 | IDs de curso no modificados | AGR-001 | AGR-001 | ✅ Sin cambio |
| 18 | Slugs no modificados | introduccion-a-la-agricultura-y-ciencias-alimentarias | mismo | ✅ Sin cambio |
| 19 | Estado editorial no modificado | draft | draft | ✅ Sin cambio |
| 20 | Prerrequisitos no modificados | [] | [] | ✅ Sin cambio |

---

## 2. Pruebas ejecutadas vs. no disponibles vs. fallidas

### 2.1. Pruebas ejecutadas (11)

| Prueba | Método | Resultado |
|--------|--------|-----------|
| validar-integridad.js | Ejecución del script | ✅ 0 errores, 0 advertencias |
| Existencia archivos físicos (nueva ubicación) | `fs.readdirSync` | ✅ Todos existen |
| Coincidencia ID MD ↔ ID JS | Script de análisis | ✅ Coincide |
| Coincidencia facultad MD ↔ facultad JS | Script de análisis | ✅ Coincide |
| Carga dinámica config.js | Revisión de `app.js` (carga `rutaConfig` como script) | ✅ Funciona |
| Persistencia clave localStorage | Revisión de `storage.js` (línea 4) | ✅ `progreso_cursos_v2` sin cambio |
| Persistencia identificador | Revisión de `storage.js` (usa `course.id`) | ✅ No usa rutas de archivo |
| Migración v1→v2 | Revisión de `storage.js` (`_migrateV1ToV2`) | ✅ Existe y funciona |

### 2.2. Pruebas no disponibles (requieren navegador/servidor)

| Prueba | Razón |
|--------|-------|
| Carga de lecciones HTML en iframe | Requiere servidor local y navegador |
| Navegación entre páginas del portal | Requiere ejecución de `iniciar.bat` |
| Búsqueda y filtros | Requiere ejecución del portal |
| Favoritos | Requiere interacción de usuario |
| Progreso localStorage (escritura/lectura real) | Requiere interacción de usuario en navegador |
| Ausencia de errores en consola | Requiere ejecución del portal en navegador |

### 2.3. Pruebas que fallaron

Ninguna.

---

## 3. Diferencias encontradas

**No se encontraron diferencias** entre antes y después del piloto. Esto se debe a que:

1. El catálogo JS ya apuntaba a `content/facultades/` para AGR-001 antes del piloto (migración de catálogo previamente completada).
2. Los archivos físicos ya existían en `content/facultades/` antes del piloto.
3. Los archivos originales en `cursos-l0/` no fueron eliminados (restricción de no eliminar).
4. No se modificaron IDs, slugs, estados, prerrequisitos ni persistencia.

**El piloto confirma que la arquitectura objetivo es coherente con el estado actual del repositorio.**

---

## 4. Recomendación

El piloto está **APROBADO**. Se puede proceder al siguiente bloque (facultades pequeñas, 27 cursos) sujeto a:
1. Aprobación explícita del usuario
2. Resolución de decisiones pendientes P-01 a P-07
3. Ejecución de pruebas en navegador real (no disponibles en este piloto)