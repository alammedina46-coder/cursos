# Open Knowledge — Plan de Migración Gradual

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2A — Preparación de migración y reorganización  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Propuesta para revisión  

---

## 1. Resumen ejecutivo

Este plan diseña una secuencia de migración gradual, verificable y reversible para mover el contenido de cursos desde las ubicaciones actuales (`cursos-l0/`, `cursos-l1-l4/`, `programacion/`) a la estructura objetivo (`content/facultades/*/cursos/*/`).

**Restricción clave:** Esta autorización (Fase 2A) **NO permite ejecutar la migración física.** Este documento solo prepara el plan. La ejecución se autorizará en Fase 2B tras revisión de este plan.

---

## 2. Estado inicial y respaldo

### 2.1. Estado actual (línea base)

| Métrica | Valor |
|---------|-------|
| Cursos en `cursos-l0/` | 136 carpetas |
| Cursos en `cursos-l1-l4/` | 626 carpetas |
| Cursos en `programacion/` | 5 carpetas |
| Total cursos a migrar | 767 |
| Referencias `rutaConfig` en catálogo JS | 767 |
| Referencias `fichaAcademica` en catálogo JS | 767 |

### 2.2. Procedimiento de respaldo

Antes de cualquier migración:

1. Crear respaldo completo del repositorio (`cursos.zip` existe; crear uno nuevo con fecha).
2. Exportar el estado de Git: `git status`, `git log --oneline -5`, `git diff --stat`.
3. Ejecutar validadores existentes y guardar resultados:
   - `scripts/validation/validar-integridad.js`
   - `scripts/validation/validar-fichas-academicas.js`
4. Documentar el commit SHA actual como punto de reversión.

---

## 3. Unidades de migración

La migración se realiza en **bloques pequeños**. Cada bloque es un conjunto de cursos que se migran juntos. No se continúa al siguiente bloque si falla una validación.

### 3.1. Bloque 1: Curso piloto (1 curso)

**Objetivo:** Validar el procedimiento de migración en un curso real antes de masificar.

| Campo | Valor |
|-------|-------|
| Curso piloto | `MAT-ARI-001` (Aritmética desde cero, nivel L0, publicado) |
| Origen | `cursos-l0/mat-ari-001/` |
| Destino | `content/facultades/matematicas/cursos/MAT-ARI-001/` |
| Archivos afectados | config.js, index.html, lecciones/ (8 subcarpetas, ~50 HTML) |
| Referencias JS a actualizar | `cursos-l0.js`: `rutaConfig`, `rutaIndex` |

**Pasos:**
1. Copiar carpeta completa `cursos-l0/mat-ari-001/` a `content/facultades/matematicas/cursos/MAT-ARI-001/`.
2. Verificar que el destino tenga exactamente los mismos archivos que el origen.
3. Actualizar `rutaConfig` en `cursos-l0.js` de `"cursos-l0/mat-ari-001/config.js"` a `"content/facultades/matematicas/cursos/MAT-ARI-001/config.js"`.
4. Actualizar `rutaIndex` si existe en el registro.
5. Ejecutar `validar-integridad.js` y verificar 0 errores para este curso.
6. Abrir `index.html` y verificar que el curso carga correctamente.
7. Navegar a una lección y verificar que el iframe carga.
8. Si todo OK, marcar bloque 1 como completado.

**Procedimiento de reversión del bloque 1:**
1. Revertir `rutaConfig` en `cursos-l0.js` al valor original.
2. Eliminar `content/facultades/matematicas/cursos/MAT-ARI-001/`.
3. Verificar que el curso siga funcionando desde la ubicación original.

---

### 3.2. Bloque 2: Facultad pequeña (LRN, CHM, BIO, LNG — 27 cursos)

**Objetivo:** Migrar una facultad completa pequeña para validar migración de múltiples cursos.

| Facultad | Cursos | Origen |
|----------|--------|--------|
| LRN | 7 | cursos-l0/, cursos-l1-l4/ |
| CHM | 7 | cursos-l0/, cursos-l1-l4/ |
| BIO | 7 | cursos-l0/, cursos-l1-l4/ |
| LNG | 6 | cursos-l0/, cursos-l1-l4/ |
| **Total** | **27** | |

**Destino:** `content/facultades/lrn/`, `content/facultades/chm/`, `content/facultades/bio/`, `content/facultades/lng/`

**Validaciones entre bloques:**
- `validar-integridad.js`: 0 errores globales
- `validar-fichas-academicas.js`: 0 errores para las fichas de estas facultades
- Prueba manual: cargar al menos un curso de cada facultad y navegar a una lección

---

### 3.3. Bloque 3: Facultad mediana (DAT, DES, PHY, HLT, HUM, HSS — 105 cursos)

| Facultad | Cursos |
|----------|--------|
| DAT | 20 |
| DES | 19 |
| PHY | 19 |
| HLT | 16 |
| HUM | 16 |
| HSS | 15 |
| **Total** | **105** |

---

### 3.4. Bloque 4: Facultades grandes (BUS, CSC, IAI, SWE, MAT, SEC — 155 cursos)

| Facultad | Cursos |
|----------|--------|
| BUS | 28 |
| CSC | 27 |
| IAI | 27 |
| SWE | 27 |
| MAT | 23 |
| SEC | 23 |
| **Total** | **155** |

---

### 3.5. Bloque 5: 48 facultades adicionales (480 cursos)

48 facultades con 10 cursos cada una (o menos en casos como LRN=7, CHM=7, BIO=7, LNG=6 que ya se migraron en bloque 2).

---

### 3.6. Bloque 6: programacion/ (5 cursos)

| Curso | Origen | Destino sugerido |
|-------|--------|------------------|
| backend | `programacion/backend/` | `content/facultades/swe/cursos/SWE-BAC-001/` |
| frontend | `programacion/frontend/` | `content/facultades/swe/cursos/SWE-FRO-001/` |
| ciencia-datos | `programacion/ciencia-datos/` | `content/facultades/dat/cursos/DAT-DS-001/` |
| seguridad-web | `programacion/seguridad-web/` | `content/facultades/sec/cursos/SEC-WEB-001/` |
| ciberseguridad | `programacion/ciberseguridad/` | `content/facultades/sec/cursos/SEC-CIB-001/` |

---

## 4. Archivos afectados por bloque

Para cada bloque, los archivos que requieren actualización:

| Tipo de archivo | Qué se actualiza | Cómo |
|-----------------|------------------|------|
| `data/catalog/cursos-l0.js` | `rutaConfig`, `rutaIndex` para cursos migrados de L0 | Reemplazar ruta antigua por nueva |
| `data/catalog/cursos-l1-l4.js` | `rutaConfig`, `rutaIndex` para cursos migrados de L1-L4 | Reemplazar ruta antigua por nueva |
| `data/catalog/courses.js` | `rutaConfig`, `rutaIndex` para cursos de programacion/ | Reemplazar ruta antigua por nueva |
| `docs/COURSE_*.md` | `URL` si apunta a ubicación antigua | Actualizar ruta del curso |
| `index.html` | No requiere cambios (rutas a data/catalog/ y assets/ no cambian) | N/A |

**Nota:** Los scripts en `scripts/` no se mueven en Fase 2A. Sus rutas internas no se ven afectadas por la migración de contenido.

---

## 5. Pruebas necesarias por bloque

Después de cada bloque, ejecutar:

| Prueba | Script/Comando | Criterio de aceptación |
|--------|---------------|----------------------|
| Integridad de IDs | `validar-integridad.js` | 0 errores, 0 advertencias nuevas |
| Integridad de fichas MD | `validar-fichas-academicas.js` | 0 errores para fichas de la facultad migrada |
| Carga de curso | Abrir `index.html`, buscar curso, click | Curso carga sin errores en consola |
| Carga de lección | Navegar a primera lección, verificar iframe | Iframe carga contenido HTML |
| Navegación entre lecciones | Flechas izquierda/derecha | Cambia de lección correctamente |
| Progreso local | Marcar lección como completada, refrescar página | Progreso se persiste en localStorage |
| Búsqueda y filtros | Usar buscador y filtros de facultad | Curso aparece en resultados correctos |
| Favoritos | Marcar curso como favorito, refrescar | Favorito se persiste |

---

## 6. Criterios de aceptación para continuar al siguiente bloque

Todos los siguientes deben cumplirse antes de iniciar el siguiente bloque:

- [ ] `validar-integridad.js` reporta 0 errores globales
- [ ] `validar-fichas-academicas.js` reporta 0 errores para las fichas de la facultad migrada
- [ ] Al menos un curso de cada facultad migrada carga correctamente en el portal
- [ ] Al menos una lección de cada facultad migrada carga en el iframe
- [ ] No hay errores nuevos en consola del navegador
- [ ] El progreso en localStorage se persiste correctamente

Si falla cualquiera, **detener y revisar antes de continuar.**

---

## 7. Procedimiento de reversión (cualquier bloque)

Si se detecta un problema después de migrar un bloque:

1. **Revertir referencias JS:** Restaurar `rutaConfig` y `rutaIndex` en el catálogo JS correspondiente a los valores originales.
2. **Eliminar destino:** Borrar las carpetas migradas en `content/facultades/*/cursos/*/`.
3. **Verificar funcionamiento:** Abrir `index.html` y confirmar que los cursos del bloque cargan desde su ubicación original.
4. **Ejecutar validadores:** `validar-integridad.js` debe reportar 0 errores.
5. **Documentar el incidente:** Registrar qué falló y por qué para corregir antes de reintentar.

---

## 8. Dependencias para el siguiente bloque

| Bloque | Dependencia para el siguiente |
|--------|------------------------------|
| 1 (piloto) | Validación exitosa del curso piloto |
| 2 (facultades pequeñas) | Bloque 1 completado + validaciones aprobadas |
| 3 (facultades medianas) | Bloque 2 completado + validaciones aprobadas |
| 4 (facultades grandes) | Bloque 3 completado + validaciones aprobadas |
| 5 (48 facultades adicionales) | Bloque 4 completado + validaciones aprobadas |
| 6 (programacion/) | Bloque 5 completado + validaciones aprobadas |

---

## 9. Estimación de esfuerzo

| Bloque | Cursos | Tiempo estimado (migración + validación) |
|--------|--------|------------------------------------------|
| 1 (piloto) | 1 | 2-4 horas |
| 2 (facultades pequeñas) | 27 | 1-2 días |
| 3 (facultades medianas) | 105 | 3-5 días |
| 4 (facultades grandes) | 155 | 5-7 días |
| 5 (48 facultades adicionales) | 480 | 10-14 días |
| 6 (programacion/) | 5 | 1-2 días |
| **Total** | **767** | **3-4 semanas** |

*Estimación basada en migración manual semiautomatizada con scripts de lectura/validación.*

---

## 10. Riesgos de migración

| Riesgo | Descripción | Mitigación |
|--------|-------------|------------|
| R1 | Rutas `rutaConfig` incorrectas después de mover | Validar con `validar-integridad.js` después de cada bloque |
| R2 | Lecciones no cargan en iframe (rutas rotas) | Probar al menos una lección por facultad |
| R3 | `window.CURSO_CONFIG` global sobrescrito | Ya es un problema existente; no se agrava con migración |
| R4 | Scripts en `scripts/` con rutas rotas | No mover scripts en Fase 2A |
| R5 | Pérdida de progreso en localStorage | No se ve afectado por migración de archivos |
| R6 | Error humano al actualizar catálogo JS | Revisar cambios con `git diff` antes de commitear |

---

## 11. Conclusión

El plan de migración gradual divide la migración de 767 cursos en 6 bloques, empezando por un curso piloto y terminando con los 5 cursos de `programacion/`. Cada bloque tiene validaciones definidas y un procedimiento de reversión claro. **No se ejecuta nada en Fase 2A; este plan espera aprobación para Fase 2B.**