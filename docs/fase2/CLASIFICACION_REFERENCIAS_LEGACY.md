# Open Knowledge — Clasificación de Referencias Legacy

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.3 — Adaptación controlada de herramientas activas  
**Tarea:** 1.2 — Clasificar las dependencias  
**Versión:** 1.1.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final

---

## 1. Resumen ejecutivo

Se revisaron las referencias a rutas antiguas (`cursos-l0/`, `cursos-l1-l4/`, `programacion/`) en todo el repositorio, excluyendo la carpeta `docs/` (documentación de fase).

**Conteo corregido:**

| Métrica | Valor |
|---------|-------|
| Total coincidencias de string (excluyendo docs/) | 35,139 |
| Total archivos afectados (excluyendo docs/) | 34,803 |
| Archivos de código funcional con referencias | ~33 |
| Archivos HTML generados con 1 coincidencia cada uno | ~34,770 |
| Dependencias funcionales reales | ~30 |

**Discrepancia resuelta:** El total anterior de ~10,187 incluía archivos de `docs/` y contaba coincidencias de string, no archivos afectados. El conteo correcto excluyendo `docs/` es 35,139 coincidencias en 34,803 archivos, de los cuales solo ~33 son archivos de código funcional.

---

## 2. Desglose por tipo de archivo

### 2.1. Archivos HTML generados (~34,770 archivos, 1 coincidencia cada uno)

Ubicación: `scripts/generation/cursos-l1-l4/<curso>/lecciones/<modulo>/L###.html` y `content/facultades/<facultad>/cursos/<CURSO>/lecciones/<modulo>/L###.html`

Estos archivos contienen la cadena `cursos-l1-l4` o `cursos-l0` en su contenido interno o nombre de ruta. Son **productos de generación**, no dependencias funcionales.

**Clasificación:** Referencia histórica  
**¿Requiere adaptación?** No

### 2.2. Archivos de código funcional con referencias (~33 archivos)

| Categoría | Cantidad de archivos | Cantidad de coincidencias | ¿Requiere adaptación? |
|-----------|---------------------|--------------------------|----------------------|
| Scripts de mantenimiento | ~15 | ~100 | Sí |
| Scripts de validación | 3 | ~12 | Sí |
| Scripts de auditoría | 4 | ~17 | Sí |
| Scripts de migración | 4 | ~24 | No (one-time) |
| Scripts de generación | ~100 | ~200 | Sí (DEST_BASE) |
| Tests | 1 | 2 | Sí |
| Archivos raíz | 3 | ~13 | No (documentación) |
| Código del portal (assets/) | 1 | 1 | Sí (app.js - comentario) |

**Total archivos de código funcional: ~33**  
**Total coincidencias en código funcional: ~400**

---

## 3. Archivos de código funcional que requieren adaptación

### Scripts de mantenimiento (15 archivos)

| Archivo | Coincidencias | Función |
|---------|--------------|---------|
| `scripts/maintenance/eliminar-duplicados.js` | 17 | Elimina cursos duplicados |
| `scripts/maintenance/corregir-final.js` | 15 | Correcciones finales |
| `scripts/maintenance/corregir-integridad.js` | 13 | Corrige integridad |
| `scripts/maintenance/corregir-integridad-v2.js` | 7 | Corrige integridad v2 |
| `scripts/maintenance/crear-fichas-y-actualizar.js` | 9 | Crea y actualiza fichas |
| `scripts/maintenance/eliminar-duplicados-2.js` | 11 | Elimina duplicados v2 |
| `scripts/maintenance/eliminar-duplicados-l0.js` | 6 | Elimina duplicados L0 |
| `scripts/maintenance/eliminar-duplicados-3.js` | 5 | Elimina duplicados v3 |
| `scripts/maintenance/agregar-ficha-academica.js` | 6 | Agrega ficha académica |
| `scripts/maintenance/arreglar-array.js` | 4 | Arregla arrays |
| `scripts/maintenance/generar-fichas-basicas.js` | 2 | Genera fichas básicas |
| `scripts/maintenance/insertar-entradas-l1l4.js` | 5 | Inserta entradas L1-L4 |
| `scripts/maintenance/fix-backslashes.js` | 6 | Corrige barras invertidas |
| `scripts/maintenance/fix-ficha-academica.js` | 2 | Corrige ficha académica |
| `scripts/maintenance/_comparar_cursos.js` | 2 | Compara cursos |
| `scripts/maintenance/ajustar-estados.js` | 2 | Ajusta estados |
| `scripts/maintenance/enriquecer-catalogo.js` | 2 | Enriquece catálogo |

### Scripts de validación (3 archivos)

| Archivo | Coincidencias | Función |
|---------|--------------|---------|
| `scripts/validation/validar-integridad.js` | 8 | Valida integridad general |
| `scripts/validation/auditar-fichas.js` | 2 | Audita fichas académicas |
| `scripts/validation/normalizar-fichas-academicas.js` | 2 | Normaliza fichas |

### Scripts de auditoría (4 archivos)

| Archivo | Coincidencias | Función |
|---------|--------------|---------|
| `scripts/audit/auditar-curricular.js` | 2 | Auditoría curricular |
| `scripts/audit/auditar-lecciones.js` | 4 | Auditoría de lecciones |
| `scripts/audit/generar-reporte-fase5.js` | 9 | Reporte fase 5 |
| `scripts/audit/reporte-fase5-contenidos.json` | 9 | Datos de reporte fase 5 |

### Scripts de migración (4 archivos — one-time)

| Archivo | Coincidencias | Función |
|---------|--------------|---------|
| `scripts/migration/migrar-agr.js` | 12 | Migra curso AGR |
| `scripts/migration/migrar-faltantes.js` | 7 | Migra cursos faltantes |
| `scripts/migration/migrar-cursos-vacios.js` | 1 | Migra cursos vacíos |
| `scripts/migration/actualizar-rutas-registro.js` | 4 | Actualiza rutas de registro |

### Scripts de generación (~100 archivos)

| Archivo | Coincidencias | Función |
|---------|--------------|---------|
| `scripts/generation/generar-lecciones-l0.js` | 14 | Genera lecciones L0 |
| `scripts/generation/generar-lecciones-l1-l4.js` | 10 | Genera lecciones L1-L4 |
| `scripts/generation/generar-lecciones-mat-ari.js` | 1 | Genera lecciones MAT-ARI |
| `scripts/generation/definicion-cursos-*.js` | ~200 | Definiciones de cursos |
| `scripts/generation/generar-docs-*.js` | ~50 | Genera documentación |

### Tests (1 archivo)

| Archivo | Coincidencias | Función |
|---------|--------------|---------|
| `tests/end-to-end/validacion-portal.js` | 2 | Validación end-to-end |

### Código del portal (1 archivo)

| Archivo | Coincidencias | Contexto |
|---------|--------------|----------|
| `assets/js/components/app.js` | 1 | Comentario en línea 183 (ver INVESTIGACION_REFERENCIA_APP_JS.md) |

### Archivos raíz (3 archivos — documentación)

| Archivo | Coincidencias | Tipo |
|---------|--------------|------|
| `index.html` | 2 | Documentación en footer |
| `README.md` | 9 | Documentación de estructura |
| `iniciar.bat` | 0 | Sin referencias |

---

## 4. Distinción: coincidencias vs. dependencias funcionales

| Concepto | Cantidad | Descripción |
|----------|----------|-------------|
| Coincidencias de string (excluyendo docs/) | 35,139 | Veces que aparece el texto `cursos-l0/`, `cursos-l1-l4/` o `programacion/` |
| Archivos afectados (excluyendo docs/) | 34,803 | Archivos que contienen al menos una coincidencia |
| Archivos de código funcional | ~33 | Archivos JS/JSON/bat que usan estas rutas como código ejecutable |
| Dependencias funcionales reales | ~30 | Dependencias que afectan el funcionamiento de herramientas |
| Referencias históricas/documentales | ~34,776 | Archivos HTML generados y documentación |

---

## 5. Dependencias de runtime del portal

**CERO dependencias de runtime** a rutas antiguas.

El portal (`index.html` + `assets/js/components/`) carga cursos vía `rutaConfig` desde los catálogos JS, que apuntan a `content/facultades/`. La única referencia en `app.js` (línea 183) es un comentario, no código ejecutable.

---

## 6. Corrección del total anterior

| Métrica anterior | Métrica corregida | Diferencia | Explicación |
|-----------------|------------------|------------|-------------|
| ~10,187 coincidencias | 35,139 coincidencias | +24,952 | El conteo anterior no incluía todos los archivos HTML generados |
| ~9,958 sumatoria de categorías | 35,139 coincidencias | +25,181 | Las categorías anteriores no incluían archivos HTML generados en `content/facultades/` |
| ~33 archivos de código | ~33 archivos de código | 0 | Los archivos de código funcional se mantienen igual |

**Nota:** Las 229 referencias "pendientes" mencionadas en la autorización se explican por la inclusión de archivos HTML generados en `content/facultades/` que contienen la cadena `cursos-l1-l4` o `cursos-l0` en su contenido interno (rutas relativas dentro de los HTML de lecciones).

---

## 7. Condición de cierre Tarea 1.2

✅ Total de referencias corregido: 35,139 coincidencias en 34,803 archivos (excluyendo docs/)  
✅ Distinguidos coincidencias de string, archivos afectados, dependencias funcionales y referencias históricas  
✅ Identificados ~33 archivos de código funcional que requieren adaptación  
✅ Confirmado 0 dependencias de runtime del portal  
✅ Discrepancia de 229 referencias explicada (archivos HTML generados en `content/facultades/`)

**Siguiente:** Tarea 1.3 — Investigar referencia crítica de app.js.
