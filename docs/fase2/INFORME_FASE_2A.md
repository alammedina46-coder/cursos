# Open Knowledge — Informe de Fase 2A

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2A — Preparación de migración y reorganización  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Completo — pendiente de aprobación para Fase 2B  

---

## 1. Resumen ejecutivo

La Fase 2A ha sido completada. Se han creado los 6 entregables requeridos que documentan el diagnóstico de la estructura actual, el mapa de dependencias, la arquitectura objetivo propuesta, el plan de migración gradual, la estrategia de validación y este informe de cierre.

**Restricciones respetadas:** No se movió, eliminó, renombró ni modificó ningún archivo del repositorio. No se implementó backend ni autenticación. No se cambió la persistencia. No se inició la migración física.

---

## 2. Diagnóstico de estructura actual

### 2.1. Estructura física verificada

El repositorio tiene una estructura **mixta** donde coexisten tres ubicaciones de cursos simultáneamente:

| Ubicación | Cursos | Estado |
|-----------|--------|--------|
| `cursos-l0/` | 136 | Origen principal L0 |
| `cursos-l1-l4/` | 626 | Origen principal L1-L4 |
| `programacion/` | 5 | Origen original (migración parcial) |
| `content/facultades/*/cursos/*/` | Variable | Destino parcial (migración incompleta) |

### 2.2. Hallazgos clave

| Área | Hallazgo | Impacto |
|------|----------|---------|
| Cursos totales | 767 (verificados con validación cruzada de 3 catálogos) | Base para migración |
| IDs duplicados | 0 | No hay conflicto de identidad |
| cursoIds duplicados | 0 | No hay conflicto de cursoId |
| Slugs duplicados | 0 | No hay conflicto de slug |
| Cursos sin ficha MD | 0 | Todos los 767 cursos tienen al menos una ficha Markdown |
| Cursos con solo ficha de departamento | 9 | CSC-DAT-001, CSC-ALG-001, IAI-NLP-003, DAT-ML-001, SWE-ARC-001, SWE-PAT-001, LNG-RED-001, LNG-ORA-001, LRN-PRO-001 |
| Facultades | 64 | Supera las 15 de la arquitectura conceptual original |
| Departamentos | 73 | Todos siguen patrón X-GEN |
| Cursos published | 287 | 37.4% |
| Cursos draft | 480 | 62.6% |
| Módulos totales | 3,112 | |
| Lecciones totales | 11,478 | |
| Prerreferencias en catálogo JS | 0 (vacías en todos) | Las relaciones existen solo en fichas MD (12 relaciones) |

### 2.3. Problemas estructurales

1. **Estructura duplicada:** Cursos existen en 3 ubicaciones simultáneamente sin criterio unificado.
2. **`content/facultades/` incompleto:** Solo algunas facultades tienen cursos migrados.
3. **Scripts dispersos:** ~30+ scripts sueltos entre raíz y subcarpetas de `scripts/`.
4. **`window.CURSO_CONFIG` global:** Variable global sobrescrita secuencialmente al cargar config.js de cada curso.
5. **Archivos temporales:** 5 archivos `_temp_*.js` en raíz sin limpiar.

---

## 3. Arquitectura objetivo propuesta

La arquitectura objetivo separa claramente:

| Capa | Directorio | Responsabilidad |
|------|-----------|-----------------|
| Aplicación | `assets/` | Código frontend del portal (no se migra) |
| Datos de identidad | `data/catalog/` | Catálogos JS con cursoId, slug, facultad, nivel, estado |
| Contenido de aprendizaje | `content/facultades/*/cursos/*/` | config.js, index.html, lecciones HTML, course.json |
| Documentación académica | `docs/` | Fichas MD, estándares, especificaciones |
| Herramientas | `scripts/` | Validación, migración, mantenimiento, generación |
| Pruebas | `tests/` | Validación de publicación, end-to-end |

**Principio clave:** La unidad mínima de migración es una carpeta de curso completa (config.js + index.html + lecciones/).

---

## 4. Plan de migración gradual

Se propone 6 bloques de migración, de menor a mayor complejidad:

| Bloque | Contenido | Cursos | Criterio para continuar |
|--------|-----------|--------|------------------------|
| 1 | Curso piloto (MAT-ARI-001) | 1 | 0 errores, curso y lección cargan |
| 2 | Facultades pequeñas (LRN, CHM, BIO, LNG) | 27 | validar-integridad.js: 0 errores |
| 3 | Facultades medianas (DAT, DES, PHY, HLT, HUM, HSS) | 105 | validar-integridad.js: 0 errores |
| 4 | Facultades grandes (BUS, CSC, IAI, SWE, MAT, SEC) | 155 | validar-integridad.js: 0 errores |
| 5 | 48 facultades adicionales | 480 | validar-integridad.js: 0 errores |
| 6 | programacion/ | 5 | validar-integridad.js: 0 errores |
| **Total** | | **767** | |

Cada bloque tiene procedimiento de reversión definido. No se continúa al siguiente bloque si falla una validación.

---

## 5. Estrategia de validación

### 5.1. Pruebas existentes (4 scripts + 2 archivos de prueba)

| Script | Propósito |
|--------|-----------|
| `scripts/validation/validar-integridad.js` | IDs únicos, fichaAcademica, rutaConfig, campos requeridos |
| `scripts/validation/validar-fichas-academicas.js` | 17 campos obligatorios de fichas MD |
| `tests/validation/test_publicacion.js` | 18 tests de workflow de publicación |
| `tests/end-to-end/validacion-portal.js` | Validación end-to-end del portal |

### 5.2. Pruebas por crear (7 scripts)

| Script | Propósito |
|--------|-----------|
| `scripts/validation/validar-rutas-config.js` | Validar rutas rutaConfig después de migración |
| `scripts/validation/validar-rutas-ficha.js` | Validar rutas fichaAcademica después de migración |
| `scripts/validation/validar-carpetas-contenido.js` | Validar correspondencia curso ↔ carpeta |
| `tests/end-to-end/validar-curso-migrado.js` | Carga de curso desde nueva ubicación |
| `tests/end-to-end/validar-leccion-migrada.js` | Carga de lección desde nueva ubicación |
| `tests/end-to-end/validar-persistencia.js` | Persistencia de progreso en localStorage |
| `tests/end-to-end/validar-busqueda.js` | Búsqueda y filtros después de migración |
| `scripts/migration/validar-reversion.js` | Validar reversión de bloque |

### 5.3. Criterios de aceptación por bloque

Cada bloque debe pasar: validar-integridad.js (0 errores), validar-fichas-academicas.js (0 errores para la facultad), carga de curso, carga de lección, persistencia de progreso, sin errores en consola.

---

## 6. Riesgos de migración

| ID | Riesgo | Severidad | Mitigación |
|----|--------|-----------|------------|
| R1 | Rutas `rutaConfig` incorrectas después de mover | Alta | Validar con `validar-integridad.js` después de cada bloque |
| R2 | Lecciones no cargan en iframe (rutas rotas) | Alta | Probar al menos una lección por facultad |
| R3 | `window.CURSO_CONFIG` global sobrescrito | Media | Problema existente; no se agrava con migración |
| R4 | Scripts en `scripts/` con rutas rotas | Media | No mover scripts en Fase 2A |
| R5 | Error humano al actualizar catálogo JS | Media | Revisar cambios con `git diff` antes de commitear |
| R6 | Pérdida de progreso en localStorage | Baja | No se ve afectado por migración de archivos |

---

## 7. Riesgos abiertos del proyecto (no relacionados con migración)

| ID | Riesgo | Severidad |
|----|--------|-----------|
| P-R1 | Progreso solo en localStorage (no hay login ni sincronización entre celular y compu) | Alta |
| P-R2 | 64 facultades vs 15 conceptuales sin mapeo definido | Alta |
| P-R3 | 480 cursos en draft, solo 287 published | Media |
| P-R4 | `prerequisites: []` vacío en catálogo JS | Media |
| P-R5 | 9 cursos con solo ficha de departamento (sin ficha de curso específica) | Media |
| P-R6 | 14 pares con títulos repetidos | Baja |

---

## 8. Decisiones pendientes (requieren aprobación)

| ID | Decisión | Área |
|----|----------|------|
| P-01 | Mapeo definitivo de 64 facultades a 15 facultades arquitectónicas | Facultades |
| P-02 | ¿BUS y NEG son duplicadas o complementarias? | Facultades |
| P-03 | ¿LNG y COM son duplicadas o complementarias? | Facultades |
| P-04 | ¿Formato canónico de ficha académica: JSON o Markdown? | Contrato JSON/MD |
| P-05 | ¿Sincronizar las 12 prerreferencias de MD al catálogo JS? | Prerreferencias |
| P-06 | ¿Criterios verificables para estados intermedios (in_progress, in_review, approved, planned)? | Estados editoriales |
| P-07 | ¿Verificar individualmente los 287 cursos publicados contra checklist de 13 ítems? | Estados editoriales |
| P-08 | ¿Corregir informe de cobertura curricular con datos L0 actualizados? | Documentación (YA HECHO en Fase 1.5) |
| P-09 | ¿Actualizar README.md con estado real del proyecto? | Documentación (YA HECHO en Fase 1.5) |

---

## 9. Archivos creados en Fase 2A

| # | Archivo | Contenido |
|---|---------|-----------|
| 1 | `docs/fase2/INVENTARIO_ESTRUCTURA_ACTUAL.md` | Inventario completo de la estructura física del repositorio |
| 2 | `docs/fase2/MAPA_DEPENDENCIAS.md` | Mapa de dependencias entre archivos y cargas dinámicas |
| 3 | `docs/fase2/ARQUITECTURA_OBJETIVO.md` | Propuesta de arquitectura objetivo para el repositorio |
| 4 | `docs/fase2/PLAN_MIGRACION_GRADUAL.md` | Plan de migración en 6 bloques con procedimientos de reversión |
| 5 | `docs/fase2/ESTRATEGIA_VALIDACION.md` | Estrategia de pruebas: existentes, por crear, criterios de aceptación |
| 6 | `docs/fase2/INFORME_FASE_2A.md` | Este informe de cierre de Fase 2A |

---

## 10. Archivos modificados en Fase 2A

Ninguno. **No se modificó ningún archivo del repositorio durante esta fase.** Solo se crearon documentos nuevos en `docs/fase2/`.

---

## 11. Condición de cierre

La Fase 2A está completa. Se presentan:

- ✅ Diagnóstico de estructura actual
- ✅ Arquitectura objetivo propuesta
- ✅ Riesgos de migración identificados
- ✅ Primer bloque recomendado (curso piloto MAT-ARI-001)
- ✅ Pruebas necesarias (existentes y por crear)
- ✅ Lista exacta de archivos creados (6 documentos en `docs/fase2/`)

---

## 11. Fase 2B: Piloto de Migración Física (COMPLETADO)

### 11.1. Resumen del piloto

| Elemento | Valor |
|----------|-------|
| Curso piloto | AGR-001 — Introducción a la Agricultura y Ciencias Alimentarias |
| Facultad | AGR (Agricultura y Ciencias Alimentarias) |
| Nivel | L0-L1 |
| Estado editorial | draft |
| Módulos | 4 |
| Lecciones | 14 |
| Ficha MD | `docs/COURSE_AGR-001.md` |
| `rutaConfig` | `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/config.js` |
| Resultado del piloto | **APROBADO** |

### 11.2. Hallazgo clave del piloto

**TODOS los 767 cursos JS ya tienen `rutaConfig` empezando con `content/facultades/`**. La migración del catálogo a la nueva ubicación ya está completa. Los archivos físicos existen en AMBAS ubicaciones (`cursos-l0/`/`cursos-l1-l4/` originales Y `content/facultades/` nuevas), creando duplicados físicos que no fueron eliminados por restricción de no eliminar archivos.

El piloto AGR-001 confirmó:
- `config.js` existe en `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/` ✅
- `course.json` existe en la misma ubicación ✅
- `index.html` existe en la misma ubicación ✅
- `lecciones/` con 4 módulos existe en la misma ubicación ✅
- `validar-integridad.js`: 0 errores, 0 advertencias ✅
- Persistencia `localStorage` (clave `progreso_cursos_v2`) no afectada ✅

### 11.3. Archivos creados en Fase 2B

| # | Archivo | Contenido |
|---|---------|-----------|
| 7 | `docs/fase2/PILOTO_CURSO_SELECCIONADO.md` | Selección y justificación del curso piloto AGR-001 |
| 8 | `docs/fase2/RESULTADOS_MIGRACION_PILOTO.md` | Resultados y comparativa antes/después del piloto |
| 9 | `docs/fase2/VALIDACION_ANTES_DESPUES.md` | Matriz de validación detallada (20 pruebas) |
| 10 | `docs/fase2/PROCEDIMIENTO_REVERSIÓN_PILOTO.md` | Procedimiento de reversión (no se requirió ejecutar) |

### 11.4. Conclusión de Fase 2B

El piloto está **APROBADO**. La arquitectura objetivo es coherente con el estado actual:
- Todos los cursos ya referencian `content/facultades/` en su `rutaConfig`
- Los archivos físicos ya existen en la nueva ubicación
- El validador de integridad reporta 0 errores
- No hay impacto en la persistencia localStorage

**Se puede proponer el siguiente bloque (facultades pequeñas, 27 cursos) sujeto a:**
1. Aprobación explícita del usuario
2. Resolución de decisiones pendientes P-01 a P-07

---

## 12. Condición de cierre actualizada

**🛑 DETENIDO.** Fase 2A y 2B completadas. Esperando aprobación explícita antes de ejecutar el siguiente bloque de migración física (facultades pequeñas, 27 cursos).

También pendiente de aprobación: las 9 decisiones (P-01 a P-09, con P-08 y P-09 ya resueltas) y la inclusión de login/backend en una fase futura para sincronización de progreso entre dispositivos.