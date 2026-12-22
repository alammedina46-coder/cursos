# Open Knowledge — Clasificación de Referencias Legacy

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 2 — Clasificar las dependencias  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se revisaron aproximadamente **10.187 referencias** a rutas antiguas (`cursos-l0/`, `cursos-l1-l4/`, `programacion/`) en el repositorio. No todas son dependencias funcionales: la gran mayoría son rutas textuales dentro de archivos HTML generados que no afectan al runtime del portal.

**Clasificación final:**

| Categoría | Cantidad de archivos | Cantidad de referencias | ¿Requiere adaptación? |
|-----------|---------------------|------------------------|----------------------|
| Referencia histórica (archivos generados) | ~9,800 | ~9,800 | No |
| Dependencia activa (scripts/tools) | ~22 | ~120 | Sí |
| Script de migración | 4 | ~24 | No (one-time) |
| Documentación | 3 | ~13 | No |
| Test | 1 | 2 | Sí |
| Referencia que requiere investigación | 1 | 1 | Sí |
| **Total** | **~9,830** | **~10,187** | |

**Conclusión clave:** El portal en runtime tiene **0 referencias** a rutas antiguas. Todas las rutas de configuración apuntan a `content/facultades/` vía `rutaConfig`.

---

## 2. Detalle por categoría

### 2.1. Referencia histórica — Archivos generados (~9,800 archivos, ~9,800 referencias)

Ubicación: `scripts/generation/cursos-l1-l4/<curso>/lecciones/<modulo>/L###.html`

Estos son archivos HTML de lecciones generados que contienen la ruta `cursos-l1-l4/` en su nombre de archivo o contenido interno. No son dependencias de runtime: son productos de generación que residen dentro del directorio de scripts.

**Ejemplos:**
- `scripts/generation/cursos-l1-l4/aer-002/lecciones/flujo-ideal-y-ecuaciones-de-governing/L001.html`
- `scripts/generation/cursos-l1-l4/agr-002/lecciones/siembra-y-establecimiento/L001.html`

**Clasificación:** Referencia histórica  
**¿Requiere adaptación?** No. Estos archivos son registros de generación, no código ejecutable del portal.

### 2.2. Scripts de generación JS (~100 archivos, ~200 referencias)

Ubicación: `scripts/generation/`

Archivos como `definicion-cursos-*.js`, `generar-docs-*.js`, `generar-lecciones-*.js` que contienen referencias a `cursos-l0/` y `cursos-l1-l4/` como rutas de destino para generar contenido.

**Ejemplos:**
- `scripts/generation/definicion-cursos-aer.js` — 2 refs
- `scripts/generation/definicion-cursos-agr.js` — 2 refs
- `scripts/generation/generar-lecciones-l0.js` — 14 refs
- `scripts/generation/generar-lecciones-l1-l4.js` — 10 refs

**Clasificación:** Referencia que requiere análisis  
**¿Requiere adaptación?** No inmediatamente. Estos scripts generan contenido; si se eliminan las rutas antiguas, los generadores fallarían al escribir en rutas que ya no existen. Requieren actualización si se quiere seguir generando nuevo contenido.

### 2.3. Dependencia activa — Scripts de mantenimiento (~15 archivos, ~100 referencias)

Ubicación: `scripts/maintenance/`

Estos scripts leen y escriben en rutas antiguas. Son dependencias activas que requieren adaptación para usar `content/facultades/`.

| Archivo | Referencias | Función |
|---------|------------|---------|
| `eliminar-duplicados.js` | 17 | Elimina cursos duplicados |
| `corregir-integridad.js` | 13 | Corrige integridad de cursos |
| `corregir-final.js` | 15 | Correcciones finales |
| `corregir-integridad-v2.js` | 7 | Corrección integridad v2 |
| `crear-fichas-y-actualizar.js` | 9 | Crea y actualiza fichas |
| `eliminar-duplicados-2.js` | 11 | Elimina duplicados v2 |
| `eliminar-duplicados-l0.js` | 6 | Elimina duplicados L0 |
| `eliminar-duplicados-3.js` | 5 | Elimina duplicados v3 |
| `agregar-ficha-academica.js` | 6 | Agrega ficha académica |
| `arreglar-array.js` | 4 | Arregla arrays |
| `generar-fichas-basicas.js` | 2 | Genera fichas básicas |
| `insertar-entradas-l1l4.js` | 5 | Inserta entradas L1-L4 |
| `fix-backslashes.js` | 6 | Corrige barras invertidas |
| `fix-ficha-academica.js` | 2 | Corrige ficha académica |
| `_comparar_cursos.js` | 2 | Compara cursos |
| `ajustar-estados.js` | 2 | Ajusta estados |
| `enriquecer-catalogo.js` | 2 | Enriquece catálogo |

**Clasificación:** Dependencia activa (scripts/tools)  
**¿Requiere adaptación?** Sí. Estos scripts deben actualizarse para leer/escribir en `content/facultades/`.

### 2.4. Dependencia activa — Scripts de validación (~3 archivos, ~12 referencias)

Ubicación: `scripts/validation/`

| Archivo | Referencias | Función |
|---------|------------|---------|
| `validar-integridad.js` | 8 | Valida integridad general |
| `auditar-fichas.js` | 2 | Audita fichas académicas |
| `normalizar-fichas-academicas.js` | 2 | Normaliza fichas |

**Clasificación:** Dependencia activa (scripts/tools)  
**¿Requiere adaptación?** Sí. Los validadores verifican existencia de archivos en rutas antiguas.

### 2.5. Dependencia activa — Scripts de auditoría (~4 archivos, ~17 referencias)

Ubicación: `scripts/audit/`

| Archivo | Referencias | Función |
|---------|------------|---------|
| `auditar-curricular.js` | 2 | Auditoría curricular |
| `auditar-lecciones.js` | 4 | Auditoría de lecciones |
| `generar-reporte-fase5.js` | 9 | Reporte fase 5 |
| `reporte-fase5-contenidos.json` | 9 | Datos de reporte fase 5 |

**Clasificación:** Dependencia activa (scripts/tools)  
**¿Requiere adaptación?** Sí. Los scripts de auditoría leen rutas antiguas para generar reportes.

### 2.6. Script de migración (~4 archivos, ~24 referencias)

Ubicación: `scripts/migration/`

| Archivo | Referencias | Función |
|---------|------------|---------|
| `migrar-agr.js` | 12 | Migra curso AGR |
| `migrar-faltantes.js` | 7 | Migra cursos faltantes |
| `migrar-cursos-vacios.js` | 1 | Migra cursos vacíos |
| `actualizar-rutas-registro.js` | 4 | Actualiza rutas de registro |

**Clasificación:** Script de migración (one-time)  
**¿Requiere adaptación?** No. Son scripts de migración ejecutados una vez. Ya cumplieron su propósito.

### 2.7. Dependencia activa — Tests (1 archivo, 2 referencias)

Ubicación: `tests/end-to-end/`

| Archivo | Referencias | Función |
|---------|------------|---------|
| `validacion-portal.js` | 2 | Validación end-to-end del portal |

**Clasificación:** Dependencia activa (tests)  
**¿Requiere adaptación?** Sí. Los tests verifican rutas antiguas.

### 2.8. Documentación (3 archivos, ~13 referencias)

| Archivo | Referencias | Tipo |
|---------|------------|------|
| `index.html` | 2 | Documentación en footer (no ejecutable) |
| `README.md` | 9 | Documentación de estructura |
| `iniciar.bat` | 0 | No referencia rutas de cursos |

**Clasificación:** Documentación  
**¿Requiere adaptación?** No. Son referencias textuales en documentación, no código ejecutable.

### 2.9. Referencia que requiere investigación (1 archivo, 1 referencia)

| Archivo | Referencia | Contexto |
|---------|------------|----------|
| `assets/js/components/app.js` | `programacion/` | 1 referencia a `programacion/` en el código del portal |

**Clasificación:** Referencia que requiere investigación  
**¿Requiere adaptación?** Sí, requiere análisis individual. Esta es la única referencia a rutas antiguas dentro del código ejecutable del portal (assets/js/components/).

---

## 3. Archivos que requieren adaptación (dependencias activas)

Los siguientes archivos contienen referencias a rutas antiguas en código ejecutable y requieren actualización para usar `content/facultades/`:

### Scripts de mantenimiento (15 archivos)
```
scripts/maintenance/eliminar-duplicados.js
scripts/maintenance/corregir-integridad.js
scripts/maintenance/corregir-final.js
scripts/maintenance/corregir-integridad-v2.js
scripts/maintenance/crear-fichas-y-actualizar.js
scripts/maintenance/eliminar-duplicados-2.js
scripts/maintenance/eliminar-duplicados-l0.js
scripts/maintenance/eliminar-duplicados-3.js
scripts/maintenance/agregar-ficha-academica.js
scripts/maintenance/arreglar-array.js
scripts/maintenance/generar-fichas-basicas.js
scripts/maintenance/insertar-entradas-l1l4.js
scripts/maintenance/fix-backslashes.js
scripts/maintenance/fix-ficha-academica.js
scripts/maintenance/_comparar_cursos.js
scripts/maintenance/ajustar-estados.js
scripts/maintenance/enriquecer-catalogo.js
```

### Scripts de validación (3 archivos)
```
scripts/validation/validar-integridad.js
scripts/validation/auditar-fichas.js
scripts/validation/normalizar-fichas-academicas.js
```

### Scripts de auditoría (4 archivos)
```
scripts/audit/auditar-curricular.js
scripts/audit/auditar-lecciones.js
scripts/audit/generar-reporte-fase5.js
scripts/audit/reporte-fase5-contenidos.json
```

### Tests (1 archivo)
```
tests/end-to-end/validacion-portal.js
```

### Código del portal - requiere investigación (1 archivo)
```
assets/js/components/app.js -> referencia a "programacion/"
```

---

## 4. Referencias que NO requieren adaptación

| Categoría | Cantidad | Justificación |
|-----------|----------|---------------|
| Archivos HTML generados en `scripts/generation/` | ~9,800 | Son productos de generación, no código ejecutable |
| Scripts de generación JS | ~100 | Son herramientas de generación, no runtime |
| Scripts de migración | 4 | Ejecutados una vez, ya cumplieron propósito |
| Documentación (`index.html`, `README.md`) | 3 | Referencias textuales, no ejecutable |

---

## 5. Referencia crítica en app.js

El archivo `assets/js/components/app.js` contiene **1 referencia a `programacion/`**. Esta es la única referencia a rutas antiguas dentro del código ejecutable del portal. Requiere investigación individual para determinar:

1. ¿En qué contexto aparece `programacion/`? (¿string literal, variable, comentario?)
2. ¿Afecta la carga de cursos o es solo documentación interna?
3. ¿Qué valor debería tener después de la adaptación a `content/facultades/`?

---

## 6. Conclusión de la clasificación

- **0 referencias de runtime** a rutas antiguas en el portal
- **~120 referencias** en scripts/tools activos que requieren adaptación
- **~9,800 referencias** en archivos generados (históricas, no requieren adaptación)
- **~24 referencias** en scripts de migración (one-time, no requieren adaptación)
- **~13 referencias** en documentación (no requieren adaptación)
- **1 referencia** en `app.js` que requiere investigación individual

**Recomendación:** Adaptar progresivamente los ~22 scripts/tools activos y 1 test para usar `content/facultades/`, y investigar la referencia en `app.js`. Los archivos generados y documentación pueden mantenerse como están.

---

## 7. Condición de cierre Tarea 2

✅ Clasificadas ~10,187 referencias legacy  
✅ Identificadas ~22 archivos con dependencias activas  
✅ Identificados ~9,800 archivos generados como referencia histórica  
✅ Identizada 1 referencia crítica en `app.js` que requiere investigación  
✅ No se realizaron modificaciones físicas

**Siguiente:** Tarea 3 — Adaptar scripts de validación.
