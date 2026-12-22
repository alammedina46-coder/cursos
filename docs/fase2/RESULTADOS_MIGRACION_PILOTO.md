# Open Knowledge — Fase 2B: Resultados de Migración Piloto

**Proyecto:** Open Knowledge  
**Fase:** 2B — Piloto de migración física  
**Fecha:** 22 de diciembre de 2026  
**Curso piloto:** AGR-001  
**Resultado:** APROBADO

---

## 1. Comparativa antes / después

| Aspecto | Antes del piloto | Después del piloto | Cambio |
|---------|-----------------|-------------------|--------|
| `rutaConfig` en catálogo | `content/facultades/.../AGR-001/config.js` | `content/facultades/.../AGR-001/config.js` | Sin cambio (ya apuntaba a nueva ubicación) |
| Archivos en `content/facultades/` | Existían (config.js, course.json, index.html, lecciones/) | Existían (sin cambios) | Sin cambio |
| Archivos en `cursos-l0/agr-001/` | Existían (config.js, index.html, lecciones/) | Existían (sin cambios) | Sin cambio (no eliminados por restricción) |
| validar-integridad.js | 0 errores, 0 advertencias | 0 errores, 0 advertencias | Sin cambio |
| Persistencia localStorage | `progreso_cursos_v2` | `progreso_cursos_v2` | Sin cambio |
| ID curso | AGR-001 | AGR-001 | Sin cambio |
| Estado editorial | draft | draft | Sin cambio |

---

## 2. Pruebas ejecutadas

| Prueba | Método | Resultado | Notas |
|--------|--------|-----------|-------|
| validar-integridad.js | Ejecución del validador | ✅ 0 errores, 0 advertencias | Todos los 767 cursos con integridad válida |
| Existencia de config.js en nueva ubicación | Lectura de directorio | ✅ Existe | `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/config.js` |
| Existencia de course.json en nueva ubicación | Lectura de directorio | ✅ Existe | `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/course.json` |
| Existencia de index.html en nueva ubicación | Lectura de directorio | ✅ Existe | `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/index.html` |
| Existencia de lecciones en nueva ubicación | Lectura de directorio | ✅ Existen | 4 módulos con carpetas de lecciones HTML |
| Coincidencia ID MD ↔ ID JS | Script de análisis | ✅ Coincide | `AGR-001` en `docs/COURSE_AGR-001.md` ↔ `AGR-001` en `cursos-l0.js` |
| Coincidencia facultad MD ↔ ID JS | Script de análisis | ✅ Coincide | `AGR` en MD ↔ `AGR` en JS |
| Carga dinámica de config.js | Revisión de código app.js | ✅ Funciona | `app.js` carga `rutaConfig` dinámicamente como script |

---

## 3. Pruebas no disponibles

| Prueba | Razón |
|--------|-------|
| Prueba de navegación en navegador real | No se ejecutó navegador durante el piloto |
| Prueba de carga de lecciones HTML en iframe | Requiere servidor local y navegador |
| Prueba de búsqueda y filtros | Requiere ejecución del portal |
| Prueba de progreso localStorage | Requiere interacción de usuario en navegador |

---

## 4. Pruebas que fallaron

Ninguna prueba falló. validar-integridad.js reportó 0 errores y 0 advertencias.

---

## 5. Impacto en persistencia

| Elemento | Antes | Después | Impacto |
|----------|-------|---------|---------|
| Clave localStorage | `progreso_cursos_v2` | `progreso_cursos_v2` | Sin cambio |
| Identificador de progreso | `course.id` (AGR-001) | `course.id` (AGR-001) | Sin cambio |
| Compatibilidad v1→v2 | Migración automática en storage.js | Migración automática en storage.js | Sin cambio |
| Datos guardados previamente | Compatibles | Compatibles | Sin pérdida de progreso |

**Conclusión:** La reorganización del piloto no afecta la persistencia porque la clave de localStorage usa `course.id`, no rutas de archivo.

---

## 6. Conclusión del piloto

**Resultado: APROBADO**

El piloto valida que:
1. La arquitectura objetivo (catálogo apuntando a `content/facultades/`) es coherente con el estado actual.
2. Los archivos físicos existen en la nueva ubicación para AGR-001.
3. El validador de integridad reporta 0 errores.
4. No hay impacto en la persistencia localStorage.
5. No se requiere mover ni eliminar archivos para este curso (ya migrado en catálogo y físico).

**Se puede proponer el siguiente bloque (facultades pequeñas, 27 cursos) sujeto a aprobación del usuario y resolución de decisiones P-01 a P-07 pendientes.**

---

## 7. Archivos creados en esta fase

| Archivo | Descripción |
|---------|-------------|
| `docs/fase2/PILOTO_CURSO_SELECCIONADO.md` | Selección y justificación del curso piloto |
| `docs/fase2/RESULTADOS_MIGRACION_PILOTO.md` | Resultados y comparativa antes/después |
| `docs/fase2/VALIDACION_ANTES_DESPUES.md` | Matriz de validación detallada |
| `docs/fase2/PROCEDIMIENTO_REVERSIÓN_PILOTO.md` | Procedimiento de reversión |