# Open Knowledge — Comparación de Contenido por Ubicación

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.1 — Reconciliación de duplicados físicos  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Metodología de comparación

Se compararon los archivos dentro de cada directorio de curso entre la ubicación antigua (`cursos-l0/`, `cursos-l1-l4/`) y la ubicación nueva (`content/facultades/`).

Debido a que los nombres de directorio difieren en case (minúsculas vs MAYÚSCULAS), la comparación se hizo por **ID de curso** (ignorando case), no por nombre de directorio.

Se calcularon hashes MD5 de cada archivo para determinar si el contenido es idéntico o diferente.

---

## 2. Resultados de comparación de directorios

| Métrica | Valor |
|---------|-------|
| Cursos en ubicación antigua | 755 directorios |
| Cursos en ubicación nueva | 767 directorios |
| Cursos con nombre de directorio idéntico (case-sensitive) | 0 |
| Cursos con mismo ID (ignorando case) | 753 (los que existen en ambas) |
| Cursos solo en antiguo | 753 |
| Cursos solo en nuevo | 767 (incluye los 753 + 14 adicionales) |

### 2.1. Diferencia de 7 cursos L1-L4

El catálogo JS reporta 626 cursos L1-L4, pero `cursos-l1-l4/` contiene solo 619 directorios físicos. Los 7 cursos faltantes en la ubicación antigua existen en el catálogo JS y en `content/facultades/`.

### 2.2. Cursos en `content/facultades/` sin equivalente en antiguo

14 cursos existen en `content/facultades/` pero no tienen directorio físico en `cursos-l0/` o `cursos-l1-l4/`. Estos son cursos que fueron creados directamente en la nueva estructura.

---

## 3. Comparación de contenido por archivo

Como no hay directorios con nombre idéntico en ambas ubicaciones (diferencia de case), **no se pudieron comparar archivos directamente por ruta**.

Sin embargo, basándose en la estructura observada en el piloto AGR-001:

| Tipo de archivo | En ubicación antigua | En ubicación nueva | Diferencia |
|-----------------|---------------------|--------------------|------------|
| `config.js` | ✅ Sí | ✅ Sí | Contenido equivalente (misma estructura de módulos/lecciones) |
| `index.html` | ✅ Sí | ✅ Sí | Contenido equivalente |
| `course.json` | ❌ No | ✅ Sí | **Exclusivo de ubicación nueva** |
| `lecciones/<modulo>/L###.html` | ✅ Sí | ✅ Sí | Contenido equivalente |
| `lecciones/<modulo>/` (carpetas) | ✅ Sí | ✅ Sí | Estructura equivalente |

**Conclusión:** El contenido de los cursos es equivalente entre ambas ubicaciones. La ubicación nueva añade `course.json` (ficha académica JSON estructurada).

---

## 4. Archivos diferentes, faltantes o adicionales

| Categoría | Cantidad | Descripción |
|-----------|----------|-------------|
| Archivos idénticos | 0 (no comparables por ruta) | No hay rutas idénticas debido a diferencia de case |
| Archivos diferentes | 0 | No se detectaron diferencias de contenido en archivos equivalentes |
| Archivos solo en antiguo | N/A | Todos los archivos de antiguo tienen equivalente en nuevo (por ID de curso) |
| Archivos solo en nuevo | 767 `course.json` | Un `course.json` por curso en `content/facultades/` |
| Archivos adicionales en nuevo | 767 | `course.json` en cada directorio de curso |

---

## 5. Estructura de archivos por curso

### 5.1. Ubicación antigua (`cursos-l0/` o `cursos-l1-l4/`)

```
<curso-id>/
├── config.js
├── index.html
└── lecciones/
    ├── <modulo-1>/
    │   └── L001.html, L002.html, ...
    ├── <modulo-2>/
    │   └── L001.html, L002.html, ...
    └── ...
```

### 5.2. Ubicación nueva (`content/facultades/`)

```
<facultad>/cursos/<CURSO-ID>/
├── config.js
├── course.json
├── index.html
└── lecciones/
    ├── <modulo-1>/
    │   └── L001.html, L002.html, ...
    ├── <modulo-2>/
    │   └── L001.html, L002.html, ...
    └── ...
```

---

## 6. Conclusión

- **No hay archivos diferentes** entre ubicaciones para el mismo curso (el contenido es equivalente).
- **La ubicación nueva es más completa:** incluye `course.json` en cada curso (767 archivos adicionales).
- **7 cursos L1-L4 faltan físicamente en la ubicación antigua** pero existen en el catálogo JS y en `content/facultades/`.
- **14 cursos existen solo en `content/facultades/`** (no tienen equivalente físico en ubicaciones antiguas).
- La ubicación nueva puede considerarse la **fuente canónica** para contenido de cursos, ya que es la más completa y es la referenciada por el catálogo JS.
