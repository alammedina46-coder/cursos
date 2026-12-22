# Open Knowledge — Adaptación de Herramientas 2B3

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.3 — Adaptación controlada de herramientas activas  
**Tarea:** 2 — Adaptación de herramientas  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Plan de adaptación (sin modificaciones físicas aún)

---

## 1. Resumen ejecutivo

Se planifica la adaptación de ~33 archivos de código funcional que contienen referencias a rutas antiguas (`cursos-l0/`, `cursos-l1-l4/`, `programacion/`). La adaptación consistirá en actualizar estas referencias para que utilicen `content/facultades/` como fuente canónica.

**No se ha modificado ningún archivo aún.** Este documento describe el plan de adaptación.

---

## 2. Archivos a adaptar (por categoría)

### 2.1. Scripts de validación (3 archivos)

| Archivo | Cambio requerido |
|---------|-----------------|
| `scripts/validation/validar-integridad.js` | Ya adaptado (usa `rutaConfig` que apunta a `content/facultades/`). No requiere cambios. |
| `scripts/validation/auditar-fichas.js` | Cambiar verificación de `docs/` por `content/facultades/` para validar existencia de `course.json`. |
| `scripts/validation/normalizar-fichas-academicas.js` | Genera fichas en `docs/`. Puede mantenerse, pero debería generar también en `content/facultades/`. |

### 2.2. Scripts de mantenimiento (15 archivos)

| Archivo | Cambio requerido |
|---------|-----------------|
| `scripts/maintenance/agregar-ficha-academica.js` | **Crítico:** Línea 32 establece `c.fichaAcademica = "docs/" + archivo`. Cambiar a `"content/facultades/" + facultad + "/cursos/" + cursoId + "/course.json"`. |
| `scripts/maintenance/corregir-integridad.js` | Actualizar patrón regex para generar rutas `content/facultades/.../course.json` en vez de `docs/COURSE_*.md`. |
| `scripts/maintenance/eliminar-duplicados.js` | Lee `cursos-l0.js` y `cursos-l1-l4.js` (archivos de datos, no directorios físicos). No requiere cambio de rutas físicas. |
| Otros 12 scripts de mantenimiento | Actualizar referencias a `cursos-l0/` y `cursos-l1-l4/` como directorios físicos por `content/facultades/<fac>/cursos/<ID>/`. |

### 2.3. Scripts de auditoría (4 archivos)

| Archivo | Cambio requerido |
|---------|-----------------|
| `scripts/audit/auditar-curricular.js` | Actualizar referencias a rutas antiguas. |
| `scripts/audit/auditar-lecciones.js` | Actualizar referencias a rutas antiguas. |
| `scripts/audit/generar-reporte-fase5.js` | Actualizar referencias a `programacion/`. |
| `scripts/audit/reporte-fase5-contenidos.json` | Actualizar referencias a `programacion/`. |

### 2.4. Scripts de generación (2 principales)

| Archivo | Cambio requerido |
|---------|-----------------|
| `scripts/generation/generar-lecciones-l0.js` | Cambiar `DEST_BASE` de `cursos-l0/` a `content/facultades/`. Actualizar `ASSETS_REL_FROM_LESSON`. |
| `scripts/generation/generar-lecciones-l1-l4.js` | Cambiar `DEST_BASE` de `cursos-l1-l4/` a `content/facultades/`. Actualizar `ASSETS_REL_FROM_LESSON`. |

### 2.5. Tests (1 archivo)

| Archivo | Cambio requerido |
|---------|-----------------|
| `tests/end-to-end/validacion-portal.js` | No requiere cambios funcionales. TEST 3 ya usa `c.fichaAcademica` que apunta a `content/facultades/`. |

### 2.6. Código del portal (1 archivo)

| Archivo | Cambio requerido |
|---------|-----------------|
| `assets/js/components/app.js` | Línea 183 es un comentario. No requiere cambio funcional. Opcional: actualizar comentario. |

---

## 3. Plan de adaptación por archivo

### 3.1. agregar-ficha-academica.js (crítico)

**Código actual (línea 32):**
```javascript
c.fichaAcademica = "docs/" + archivo;
```

**Código propuesto:**
```javascript
const facultadSlug = obtenerSlugFacultad(c.facultad);
c.fichaAcademica = "content/facultades/" + facultadSlug + "/cursos/" + c.cursoId + "/course.json";
```

### 3.2. corregir-integridad.js

**Patrón actual:**
```javascript
const patronRuta = /docs\/COURSE_([A-Z]+)_([A-Z]+)_(\d+)\.md/g;
l1l4Content = l1l4Content.replace(patronRuta, function (match, facultad, codigo, numero) {
  return "docs/COURSE_" + facultad + "_" + codigo + "-" + numero + ".md";
});
```

**Patrón propuesto:** Generar rutas `content/facultades/<facultad>/cursos/<cursoId>/course.json`.

### 3.3. generar-lecciones-l0.js y generar-lecciones-l1-l4.js

**Actual:**
```javascript
const DEST_BASE = path.join(ROOT, "cursos-l0");
// o
const DEST_BASE = path.join(ROOT, "cursos-l1-l4");
```

**Propuesto:**
```javascript
const DEST_BASE = path.join(ROOT, "content", "facultades");
// Construir ruta: DEST_BASE + "/" + facultadSlug + "/cursos/" + cursoId + "/"
```

**ASSETS_REL_FROM_LESSON:** Actualizar de `../../../../assets` a `../../../../../assets` (nueva profundidad de directorio).

---

## 4. Restricciones respetadas

| Restricción | Estado |
|-------------|--------|
| No eliminar directorios antiguos | ✅ Se respetará |
| No mover cursos | ✅ Se respetará |
| No renombrar archivos | ✅ Se respetará |
| No modificar contenido académico | ✅ Se respetará |
| No cambiar IDs o slugs | ✅ Se respetará |
| No modificar la persistencia | ✅ Se respetará (`progreso_cursos_v2`) |
| No implementar login ni backend | ✅ Se respetará |
| No iniciar migración física de 27 cursos | ✅ Se respetará |
| No iniciar siguiente fase automáticamente | ✅ Se respetará |
| No reemplazos globales sin inspección individual | ✅ Se respetará |

---

## 5. Pruebas obligatorias (pendiente de ejecución)

Después de la adaptación, se deben ejecutar:

1. **Validador de integridad:** `node scripts/validation/validar-integridad.js`
2. **Auditoría de fichas:** `node scripts/validation/auditar-fichas.js`
3. **Test E2E:** `node tests/end-to-end/validacion-portal.js` (requiere servidor en puerto 8080)
4. **Prueba de generación controlada:** Ejecutar generador en directorio temporal y verificar que no crea contenido en ubicaciones antiguas
5. **Verificación de persistencia:** Confirmar que `progreso_cursos_v2` y migración v1→v2 están intactos
6. **Revisión de referencias runtime:** Confirmar 0 referencias a rutas antiguas en código ejecutable del portal

---

## 6. Condición de cierre Tarea 2

⏳ Pendiente de ejecución física

**No se han modificado archivos aún.** Este es solo el plan de adaptación.

**Siguiente:** Ejecutar las adaptaciones y luego las pruebas obligatorias (Tarea 3).
