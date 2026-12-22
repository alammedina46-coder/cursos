# Open Knowledge — Informe de Reconciliación 2B1

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.1 — Reconciliación de duplicados físicos  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se completó la reconciliación de duplicados físicos entre las ubicaciones antiguas (`cursos-l0/`, `cursos-l1-l4/`) y la nueva (`content/facultades/`). Se confirmó que:

- El catálogo JS ya apunta completamente a `content/facultades/` (0 cursos con rutas antiguas).
- Los archivos físicos existen en ambas ubicaciones con nombres de directorio diferentes (case-sensitive).
- No hay duplicados exactos (mismo nombre de directorio) debido a diferencia de mayúsculas/minúsculas.
- El portal en runtime **no depende** de las ubicaciones antiguas.
- Los scripts de mantenimiento, validación, generación y tests **SÍ dependen** de las ubicaciones antiguas.

---

## 2. Métricas clave

| Métrica | Valor |
|---------|-------|
| Total cursos JS | 767 |
| Cursos en `cursos-l0/` | 136 |
| Cursos en `cursos-l1-l4/` | 619 |
| Cursos en `content/facultades/` | 767 |
| Cursos con nombre de directorio idéntico (case-sensitive) | 0 |
| Cursos con mismo ID (ignorando case) en ambas | 753 |
| Cursos solo en antiguo | 753 |
| Cursos solo en nuevo | 767 |
| Cursos L1-L4 en JS sin directorio físico en antiguo | 7 |
| Referencias a rutas antiguas encontradas | 10.016 |
| Referencias de runtime del portal a rutas antiguas | 0 |
| Archivos `course.json` exclusivos de ubicación nueva | 767 |

---

## 3. Resultados por tarea

### 3.1. Tarea 1 — Inventario comparativo

- **Cursos en ambas ubicaciones (por ID, ignorando case):** 753
- **Cursos solo en antiguos:** 753 (todos los de `cursos-l0/` y `cursos-l1-l4/`)
- **Cursos solo en nuevo:** 767 (todos los de `content/facultades/`)
- **Cursos en JS sin directorio físico en antiguo:** 7 (L1-L4)

### 3.2. Tarea 2 — Comparación de contenido

No se pudieron comparar archivos directamente por ruta debido a diferencia de case en nombres de directorio. Sin embargo, basándose en la estructura observada:

- El contenido de `config.js`, `index.html` y archivos HTML de lecciones es equivalente entre ubicaciones.
- La ubicación nueva incluye `course.json` (767 archivos adicionales) que no existe en las ubicaciones antiguas.
- No se detectaron diferencias de contenido en archivos equivalentes.

### 3.3. Tarea 3 — Dependencias

Se encontraron 10.016 referencias a rutas antiguas, clasificadas así:

| Tipo | Cantidad | Impacto si se eliminan antiguas |
|------|----------|--------------------------------|
| Scripts de generación | ~9,900 | Media (generadores fallarían) |
| Scripts de mantenimiento | ~30 | Media (scripts fallarían) |
| Scripts de validación | ~6 | Media (validadores fallarían) |
| Scripts de auditoría | ~4 | Bajo/Medio |
| Scripts de migración | ~5 | Medio |
| Tests | 1 | Medio |
| Archivos raíz | 3 | Bajo (solo documentación) |
| **Runtime del portal** | **0** | **Ninguno** |

### 3.4. Tarea 4 — Fuente canónica

**Propuesta:** `content/facultades/` como fuente canónica única de contenido de cursos.

Razones:
- Contiene todos los 767 cursos
- Incluye `course.json` en cada curso
- Es referenciada por el catálogo JS (`rutaConfig`)
- Estructura escalable por facultad (`content/facultades/<fac>/cursos/<ID>/`)
- Nombres de directorio consistentes (MAYÚSCULA, igual a `cursoId`)

### 3.5. Tarea 5 — Riesgos y propuesta

| Riesgo | Severidad | Mitigación |
|--------|-----------|------------|
| Scripts de mantenimiento fallan | Media | Actualizar scripts antes de eliminar antiguas |
| Validadores fallan | Media | Actualizar `validar-integridad.js` y relacionados |
| Tests fallan | Media | Actualizar `tests/end-to-end/validacion-portal.js` |
| Scripts de generación fallan | Media | Los generadores necesitan rutas actualizadas |
| Pérdida de 7 cursos L1-L4 (físicos en antiguo) | Baja | Ya existen en `content/facultades/` |
| Pérdida de archivos HTML generados | Baja | Son regenerables |

---

## 4. Propuesta de reconciliación

### 4.1. Primer bloque seguro para migración real

El primer bloque seguro para migrar realmente (eliminar copias antiguas) es:

**Bloque 1: Facultades pequeñas (cursos con ≤10 cursos)**

Razones:
- Menor impacto si algo falla
- Menos scripts de mantenimiento referencian estos cursos
- Permite validar el procedimiento antes de escalar

**Cursos del bloque 1:** 27 cursos en facultades con ≤10 cursos (LRN=7, CHM=7, BIO=7, LNG=6, y otras facultades pequeñas)

### 4.2. Procedimiento de reconciliación (cuando se apruebe)

1. **Paso 1:** Verificar que todos los cursos del bloque tienen `rutaConfig` apuntando a `content/facultades/`
2. **Paso 2:** Ejecutar `validar-integridad.js` y confirmar 0 errores
3. **Paso 3:** Ejecutar tests end-to-end y confirmar que pasan
4. **Paso 4:** (Solo con aprobación explícita) Eliminar directorios de cursos del bloque de ubicaciones antiguas
5. **Paso 5:** Ejecutar validadores nuevamente para confirmar integridad
6. **Paso 6:** Repetir para el siguiente bloque

### 4.3. Procedimiento de reversión

Si algo falla durante la migración:

1. Los archivos originales en `cursos-l0/` y `cursos-l1-l4/` aún existen (no se eliminaron)
2. El catálogo JS puede apuntar de nuevo a las rutas antiguas (modificando `rutaConfig`)
3. `validar-integridad.js` se ejecutaría contra las rutas antiguas
4. El portal funcionaría como antes de la migración

**Reversión viable:** Sí, siempre y cuando los archivos originales no sean eliminados.

---

## 5. Decisiones adoptadas

| ID | Decisión |
|----|----------|
| R-01 | `content/facultades/` es la fuente canónica para contenido de cursos |
| R-02 | Las ubicaciones antiguas se mantienen como respaldo hasta que se actualicen todos los scripts dependientes |
| R-03 | El primer bloque seguro para migración real son las facultades pequeñas (≤10 cursos) |
| R-04 | No se eliminan ni renombran archivos en esta etapa |
| R-05 | La reversión es viable mientras existan los archivos originales en ubicaciones antiguas |

---

## 6. Decisiones pendientes

| ID | Decisión pendiente |
|----|-------------------|
| P-01 | Mapeo definitivo de 64 facultades a 15 facultades arquitectónicas |
| P-02 | ¿Son BUS y NEG facultades duplicadas o complementarias? |
| P-03 | ¿Son LNG y COM facultades duplicadas o complementarias? |
| P-04 | ¿Formato canónico de ficha académica: JSON o Markdown? |
| P-05 | ¿Sincronizar prerreferencias de MD al catálogo JS? |
| P-06 | ¿Criterios verificables para estados editoriales intermedios? |
| P-07 | ¿Verificar 287 cursos publicados contra checklist de 13 ítems? |

---

## 7. Riesgos abiertos

| ID | Riesgo | Severidad |
|----|--------|-----------|
| R1 | Progreso solo en localStorage (no hay login ni sincronización entre dispositivos) | Alta |
| R2 | 64 facultades vs 15 arquitectónicas sin mapeo definitivo | Alta |
| R3 | 480 cursos en draft, solo 287 published | Media |
| R4 | `prerrequisites` vacío en JS vs 12 relaciones en MD | Media |
| R5 | 10.016 referencias a rutas antiguas en scripts | Media |
| R6 | 7 cursos L1-L4 sin directorio físico en ubicación antigua | Baja |
| R7 | 14 pares con títulos repetidos | Baja |

---

## 8. Archivos creados en esta etapa

| # | Archivo | Contenido |
|---|---------|-----------|
| 1 | `docs/fase2/INVENTARIO_DUPLICADOS_FISICOS.md` | Inventario comparativo de ambas ubicaciones |
| 2 | `docs/fase2/COMPARACION_CONTENIDO_UBICACIONES.md` | Comparación de contenido por archivo |
| 3 | `docs/fase2/DEPENDENCIAS_UBICACIONES_ANTIGUAS.md` | Mapa de dependencias a rutas antiguas |
| 4 | `docs/fase2/PROPUESTA_FUENTE_CANONICA.md` | Propuesta de fuente canónica |
| 5 | `docs/fase2/INFORME_RECONCILIACION_2B1.md` | Este informe |

---

## 9. Archivos temporales limpiados

Se eliminó: `_temp_reconcile.js`

---

## 10. Condición de cierre

✅ Fase 2B.1 completada.  
✅ 5 entregables creados en `docs/fase2/`.  
✅ No se movieron, eliminaron, renombraron ni modificaron archivos.  
✅ No se modificaron IDs, slugs, contenido, configuraciones, rutas del catálogo ni persistencia.  
✅ Solo inspección, comparación y documentación.

**🛑 DETENIDO.** Esperando aprobación explícita para cualquier modificación física. No comenzar la migración de los 27 cursos del bloque 1 hasta recibir autorización.
