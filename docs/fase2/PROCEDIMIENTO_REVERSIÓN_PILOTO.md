# Open Knowledge — Fase 2B: Procedimiento de Reversión Piloto (AGR-001)

**Proyecto:** Open Knowledge  
**Fase:** 2B — Piloto de migración física  
**Fecha:** 22 de diciembre de 2026  
**Curso piloto:** AGR-001  
**Resultado del piloto:** APROBADO  
**Estado de reversión:** Verificado teóricamente (no se ejecutaron cambios físicos que requieran reversión)

---

## 1. Estado actual del piloto

No se movieron, eliminaron ni renombraron archivos durante el piloto. El catálogo JS ya apuntaba a `content/facultades/` y los archivos físicos ya existían en esa ubicación antes del piloto. Los archivos originales en `cursos-l0/agr-001/` permanecen sin cambios.

Por lo tanto, **no hay cambios físicos que revertir**. El estado actual es el mismo que el estado inicial.

---

## 2. Procedimiento de reversión (si se requiriera en el futuro)

Si en algún momento futuro se modificara el catálogo para apuntar a una ubicación diferente, el procedimiento de reversión sería:

### Paso 1: Restaurar `rutaConfig` en el catálogo JS

Archivo: `data/catalog/cursos-l0.js`

Buscar la entrada con `cursoId: "AGR-001"` y restaurar el valor original de `rutaConfig`:

```javascript
// Valor actual (nueva ubicación):
"rutaConfig": "content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/config.js",

// Valor a restaurar (si se hubiera cambiado a antigua ubicación):
"rutaConfig": "cursos-l0/agr-001/config.js",
```

### Paso 2: Verificar archivos físicos en ubicación antigua

Confirmar que `cursos-l0/agr-001/config.js` y `cursos-l0/agr-001/index.html` existen (no fueron eliminados durante el piloto).

### Paso 3: Ejecutar validador

```bash
node scripts/validation/validar-integridad.js
```

Resultado esperado: 0 errores, 0 advertencias.

### Paso 4: Verificar persistencia

Confirmar que `progreso_cursos_v2` en `localStorage` sigue usando `course.id: AGR-001` como identificador (no rutas de archivo).

---

## 3. Archivos que se restaurarían

| Archivo | Acción de reversión |
|---------|-------------------|
| `data/catalog/cursos-l0.js` | Restaurar `rutaConfig` a valor original |
| `data/catalog/cursos-l0.js` | Restaurar `fichaAcademica` a valor original (si se hubiera cambiado) |

**Nota:** No se moverían ni eliminarían archivos físicos, ya que ninguno se movió ni eliminó durante el piloto.

---

## 4. Verificación de reversión viable

| Comprobación | Estado | Evidencia |
|-------------|--------|-----------|
| Archivos originales en `cursos-l0/agr-001/` existen | ✅ Sí | `config.js`, `index.html`, `lecciones/` presentes |
| Archivos en `content/facultades/.../AGR-001/` existen | ✅ Sí | `config.js`, `course.json`, `index.html`, `lecciones/` presentes |
| Catálogo puede apuntar a cualquiera de las dos ubicaciones | ✅ Sí | `app.js` carga `rutaConfig` dinámicamente como script |
| validar-integridad.js reporta 0 errores | ✅ Sí | Ejecutado antes del piloto |
| Persistencia no afectada por rutas | ✅ Sí | `storage.js` usa `course.id`, no rutas de archivo |

**Conclusión:** La reversión es viable teóricamente porque no se realizaron cambios físicos durante el piloto. Cualquier cambio futuro al catálogo puede revertirse restaurando el valor original de `rutaConfig` en `cursos-l0.js`.

---

## 5. Dependencias para el siguiente bloque

Antes de proceder al siguiente bloque (facultades pequeñas, 27 cursos), se requiere:

1. **Aprobación explícita del usuario** para iniciar el siguiente bloque.
2. **Resolución de decisiones pendientes P-01 a P-07** (mapeo de facultades, formato canónico, sincronización prerreferencias, etc.).
3. **Ejecutar pruebas en navegador real** (no disponibles en este piloto que usó solo validación de scripts).
4. **Limpiar archivos temporales** (`_temp_find_missing.js`, `_temp_reconcile.js`) opcionalmente.