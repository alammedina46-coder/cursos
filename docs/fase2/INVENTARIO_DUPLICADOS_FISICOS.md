# Open Knowledge — Inventario de Duplicados Físicos

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.1 — Reconciliación de duplicados físicos  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se compararon las ubicaciones físicas antiguas (`cursos-l0/`, `cursos-l1-l4/`) con la ubicación nueva (`content/facultades/`). Se confirmó que:

- Los catálogos JS apuntan ya a `content/facultades/` (0 cursos con rutas en ubicaciones antiguas).
- Los archivos físicos existen en **ambas** ubicaciones con nombres de directorio diferentes (case-sensitive: minúsculas en antiguo vs MAYÚSCULAS en nuevo).
- No hay directorios con nombre idéntico en ambas ubicaciones (diferencia de mayúsculas/minúsculas).
- Existen 10.016 referencias a rutas antiguas en scripts, generación, mantenimiento, tests, `index.html` y `README.md`.

---

## 2. Inventario comparativo por ubicación

### 2.1. Ubicaciones antiguas

| Ubicación | Cantidad de directorios de curso | Rango de IDs |
|-----------|----------------------------------|--------------|
| `cursos-l0/` | 136 | IDs en minúscula (ej: `agr-001`, `csc-fou-001`) |
| `cursos-l1-l4/` | 619 | IDs en minúscula (ej: `aer-002`, `csc-dbs-001`) |
| **Total antiguos** | **755** | |

**Nota:** El catálogo JS reporta 626 cursos L1-L4, pero el directorio `cursos-l1-l4/` contiene 619 directorios físicos (diferencia de 7).

### 2.2. Ubicación nueva

| Ubicación | Cantidad de facultades | Cantidad de cursos | Rango de IDs |
|-----------|------------------------|--------------------|--------------|
| `content/facultades/` | 65 | 767 | IDs en MAYÚSCULA (ej: `AGR-001`, `CSC-FOU-001`) |

### 2.3. Comparación de IDs de directorio

| Categoría | Cantidad | Descripción |
|-----------|----------|-------------|
| Directorios en ambas ubicaciones (nombre idéntico) | 0 | Diferencia de case: antiguo usa minúsculas, nuevo usa MAYÚSCULAS |
| Solo en antiguos (`cursos-l0/`, `cursos-l1-l4/`) | 753 | IDs en minúscula |
| Solo en nuevo (`content/facultades/`) | 767 | IDs en MAYÚSCULA |
| **Total cursos JS** | **767** | |

**Observación:** Los 767 cursos del catálogo JS tienen `rutaConfig` apuntando a `content/facultades/`. Los 753 directorios en ubicaciones antiguas representan los mismos cursos (mapeo por ID ignorando case), pero con nombres de directorio en minúscula.

---

## 3. Cursos presentes exclusivamente en cada ubicación

### 3.1. Solo en ubicaciones antiguas (753 cursos)

Todos los cursos de `cursos-l0/` (136) y `cursos-l1-l4/` (619) están solo en la ubicación antigua, con nombres de directorio en minúscula. Ejemplos:

- `cursos-l0/agr-001/`, `cursos-l0/csc-fou-001/`, `cursos-l0/mat-ari-001/`
- `cursos-l1-l4/aer-002/`, `cursos-l1-l4/csc-dbs-001/`, `cursos-l1-l4/swe-bac-002/`

### 3.2. Solo en ubicación nueva (767 cursos)

Todos los cursos de `content/facultades/` están solo en la ubicación nueva, con nombres de directorio en MAYÚSCULA. Ejemplos:

- `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/`
- `content/facultades/ingenieria-de-software/cursos/CSC-FOU-001/`
- `content/facultades/matematicas/cursos/MAT-ARI-001/`

### 3.3. Cursos sin correspondencia física en ubicación antigua

7 cursos del catálogo JS (626 L1-L4 reportados) no tienen directorio físico en `cursos-l1-l4/` (619 directorios físicos). Estos cursos existen en el catálogo JS y en `content/facultades/` pero no en la ubicación antigua.

---

## 4. Tipos de archivos encontrados

### 4.1. En ubicaciones antiguas

Cada curso en `cursos-l0/` o `cursos-l1-l4/` contiene típicamente:
- `config.js` — Configuración del curso (módulos, lecciones)
- `index.html` — Punto de entrada del curso
- `lecciones/` — Carpeta con subcarpetas por módulo y archivos HTML de lecciones

### 4.2. En ubicación nueva

Cada curso en `content/facultades/<facultad>/cursos/<ID>/` contiene típicamente:
- `config.js` — Configuración del curso
- `course.json` — Ficha académica en formato JSON
- `index.html` — Punto de entrada del curso
- `lecciones/` — Carpeta con subcarpetas por módulo y archivos HTML de lecciones

**Diferencia:** La ubicación nueva incluye `course.json` (ficha académica JSON) que no está presente en las ubicaciones antiguas.

---

## 5. Scripts con referencias a rutas antiguas

Se encontraron 10.016 referencias a `cursos-l0/`, `cursos-l1-l4/` o `programacion/` en:

| Tipo de archivo | Cantidad | Ejemplos |
|-----------------|----------|----------|
| Scripts de generación (`scripts/generation/`) | ~9,900 | `definicion-cursos-*.js`, `generar-docs-*.js`, `generar-lecciones-*.js` |
| Scripts de mantenimiento (`scripts/maintenance/`) | ~30 | `eliminar-duplicados.js`, `corregir-integridad.js`, `migrar-*.js` |
| Scripts de validación (`scripts/validation/`) | ~6 | `validar-integridad.js`, `auditar-fichas.js`, `normalizar-fichas-academicas.js` |
| Scripts de auditoría (`scripts/audit/`) | ~4 | `auditar-curricular.js`, `auditar-lecciones.js`, `generar-reporte-fase5.js` |
| Scripts de migración (`scripts/migration/`) | ~5 | `migrar-agr.js`, `migrar-faltantes.js`, `actualizar-rutas-registro.js` |
| Tests | 1 | `tests/end-to-end/validacion-portal.js` |
| Root files | 3 | `index.html`, `README.md`, `iniciar.bat` |

**Nota:** La gran mayoría de las ~9,900 referencias en `scripts/generation/` son rutas de archivos HTML de lecciones generadas (ej: `scripts/generation/cursos-l1-l4/aer-002/lecciones/.../L013.html`). Estos son archivos generados, no referencias de runtime del portal.

**Referencias de runtime críticas:**
- `index.html`: menciona `cursos-l0/` y `cursos-l1-l4/` en documentación (no en código ejecutable)
- `README.md`: menciona `cursos-l0/`, `cursos-l1-l4/` y `programacion/` en documentación
- `scripts/validation/validar-integridad.js`: referencia rutas para verificación de existencia
- `scripts/migration/`: scripts de migración que leen de rutas antiguas

---

## 6. Archivos sin correspondencia clara

| Archivo/Ubicación | Observación |
|-------------------|-------------|
| `cursos-l1-l4/` (619 dirs) vs JS (626 cursos L1-L4) | 7 cursos en JS sin directorio físico en ubicación antigua |
| `content/facultades/` (767 cursos) vs JS (767 cursos) | Coincidencia exacta en cantidad |
| `scripts/generation/cursos-l1-l4/` | Contiene archivos HTML de lecciones generadas (no son rutas de runtime) |

---

## 7. Conclusión del inventario

- **No hay duplicados físicos exactos** (mismo nombre de directorio en ambas ubicaciones) debido a diferencia de case.
- **Los mismos cursos existen en ambas ubicaciones** con nombres de directorio diferentes (minúscula vs MAYÚSCULA).
- **767 cursos en `content/facultades/`** coinciden exactamente con los 767 cursos del catálogo JS.
- **755 directorios en ubicaciones antiguas** representan los mismos cursos (menos 7 que faltan en `cursos-l1-l4/`).
- La ubicación nueva es más completa (incluye `course.json` y todos los 767 cursos).
- Existen 10.016 referencias a rutas antiguas, principalmente en scripts de generación y mantenimiento (no en runtime del portal).
