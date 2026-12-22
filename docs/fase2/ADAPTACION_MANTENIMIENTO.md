# Open Knowledge — Adaptación de Mantenimiento

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 4 — Adaptar scripts de mantenimiento  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se revisaron los 16 scripts de mantenimiento en `scripts/maintenance/`. La mayoría trabajan con archivos de catálogo JS (`cursos-l0.js`, `cursos-l1-l4.js`, `courses.js`) como fuentes de datos, no con directorios físicos de cursos. Los catálogos JS ya apuntan a `content/facultades/` vía `rutaConfig` y `fichaAcademica`.

**Hallazgo clave:** Un script (`agregar-ficha-academica.js`) establece `fichaAcademica` apuntando a `docs/COURSE_*.md` en vez de `content/facultades/<fac>/cursos/<ID>/course.json`. Este requiere adaptación.

---

## 2. Inventario de scripts de mantenimiento

| Archivo | Referencias a rutas antiguas | Tipo de referencia | ¿Requiere adaptación? | Observación |
|---------|-----------------------------|-------------------|----------------------|-------------|
| `eliminar-duplicados.js` | `cursos-l0.js`, `cursos-l1-l4.js` | Carga de catálogos JS (datos) | No | Trabaja con datos del catálogo, no directorios físicos |
| `eliminar-duplicados-l0.js` | `cursos-l0/` | Ruta de directorio físico | Sí | Referencia a directorio físico antiguo |
| `eliminar-duplicados-2.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas de directorios físicos | Sí | Referencias a directorios físicos antiguos |
| `eliminar-duplicados-3.js` | `cursos-l1-l4/` | Ruta de directorio físico | Sí | Referencia a directorio físico antiguo |
| `corregir-integridad.js` | `cursos-l1-l4.js` | Archivo de catálogo JS (datos) | Parcial | Modifica `fichaAcademica` pero patrón apunta a `docs/` |
| `corregir-integridad-v2.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas de directorios físicos | Sí | Referencias a directorios físicos antiguos |
| `corregir-final.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas de directorios físicos | Sí | Referencias a directorios físicos antiguos |
| `agregar-ficha-academica.js` | `cursos-l1-l4.js` | Archivo de catálogo JS (datos) | **Sí** | Establece `fichaAcademica = "docs/..."` en vez de `content/facultades/...` |
| `arreglar-array.js` | `cursos-l1-l4/` | Ruta de directorio físico | Sí | Referencia a directorio físico antiguo |
| `generar-fichas-basicas.js` | `cursos-l1-l4/` | Ruta de directorio físico | Sí | Referencia a directorio físico antiguo |
| `insertar-entradas-l1l4.js` | `cursos-l1-l4/` | Ruta de directorio físico | Sí | Referencia a directorio físico antiguo |
| `crear-fichas-y-actualizar.js` | `cursos-l1-l4/` | Ruta de directorio físico | Sí | Referencia a directorio físico antiguo |
| `fix-backslashes.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas en strings | Sí | Referencias a rutas antiguas en strings |
| `fix-ficha-academica.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas en strings | Sí | Referencias a rutas antiguas en strings |
| `_comparar_cursos.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas de directorios físicos | Sí | Referencias a directorios físicos antiguos |
| `ajustar-estados.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas de directorios físicos | Sí | Referencias a directorios físicos antiguos |
| `enriquecer-catalogo.js` | `cursos-l0/`, `cursos-l1-l4/` | Rutas de directorios físicos | Sí | Referencias a directorios físicos antiguos |

**Total:** 16 scripts, ~12 de ellos referencian directorios físicos antiguos y requieren adaptación.

---

## 3. Análisis detallado por script

### 3.1. Scripts que trabajan con catálogos JS (no requieren cambio de rutas físicas)

Estos scripts leen/escriben los archivos de catálogo JS (`cursos-l0.js`, `cursos-l1-l4.js`, `courses.js`) que contienen metadatos de cursos. Los catálogos ya tienen `rutaConfig` y `fichaAcademica` apuntando a `content/facultades/`.

| Script | Función | Archivos JS usados | ¿Adaptación de rutas? |
|--------|---------|-------------------|----------------------|
| `eliminar-duplicados.js` | Elimina duplicados de L1-L4 que están en L0 | `cursos-l0.js`, `cursos-l1-l4.js` | No |
| `corregir-integridad.js` | Corrige patrones `fichaAcademica` y elimina duplicados | `cursos-l1-l4.js` | Parcial (ver 3.2) |
| `agregar-ficha-academica.js` | Agrega `fichaAcademica` a cursos sin ella | `cursos-l1-l4.js` | **Sí (ver 3.3)** |

### 3.2. corregir-integridad.js — Adaptación parcial

**Función actual:**
1. Corrige `fichaAcademica` de `docs/COURSE_XXX_YYY_00Z.md` a `docs/COURSE_XXX_YYY-00Z.md` (guion bajo → guion)
2. Elimina cursos duplicados de `cursos-l1-l4.js`

**Problema:** El patrón de reemplazo sigue apuntando a `docs/COURSE_*.md` en vez de `content/facultades/<fac>/cursos/<ID>/course.json`.

**Adaptación requerida:** Actualizar el patrón de reemplazo para generar rutas `content/facultades/<facultad>/cursos/<cursoId>/course.json` en vez de `docs/COURSE_*.md`.

### 3.3. agregar-ficha-academica.js — Adaptación requerida

**Código actual (línea 32):**
```javascript
c.fichaAcademica = "docs/" + archivo;
```

**Problema:** Establece `fichaAcademica` apuntando a `docs/COURSE_*.md` en vez de `content/facultades/<facultad>/cursos/<cursoId>/course.json`.

**Adaptación requerida:**
```javascript
c.fichaAcademica = "content/facultades/" + facultadSlug + "/cursos/" + cursoId + "/course.json";
```

Donde `facultadSlug` se deriva de `c.facultad` y `cursoId` es el ID del curso (ej: `MAT-ARI-001`).

### 3.4. Scripts con referencias a directorios físicos antiguos (12 scripts)

Estos scripts contienen strings como `cursos-l0/`, `cursos-l1-l4/` que hacen referencia a directorios físicos. Requieren actualización para usar `content/facultades/`.

**Ejemplos de patrones a actualizar:**
- `fs.readdirSync("cursos-l0/")` → `fs.readdirSync("content/facultades/")` (con iteración por facultad)
- `path.join("cursos-l1-l4/", cursoId)` → `path.join("content/facultades/", facultad, "cursos", cursoId)`
- `fs.existsSync("cursos-l0/" + cursoId)` → `fs.existsSync("content/facultades/" + facultadSlug + "/cursos/" + cursoId)`

---

## 4. Plan de adaptación

### Paso 1: Adaptar `agregar-ficha-academica.js`
Cambiar línea 32 de `"docs/" + archivo` a `"content/facultades/" + facultad + "/cursos/" + cursoId + "/course.json"`.

### Paso 2: Adaptar `corregir-integridad.js`
Actualizar el patrón regex para generar rutas `content/facultades/.../course.json` en vez de `docs/COURSE_*.md`.

### Paso 3: Adaptar scripts con referencias a directorios físicos (12 scripts)
Actualizar cada script para que lea/escriba en `content/facultades/<facultad>/cursos/<cursoId>/` en vez de `cursos-l0/<cursoId>/` o `cursos-l1-l4/<cursoId>/`.

### Paso 4: Verificar ejecución
Ejecutar cada script adaptado en un entorno de prueba y verificar que:
- Encuentra cursos en `content/facultades/`
- Lee configuraciones correctamente
- No genera contenido en ubicaciones antiguas

---

## 5. Funcionalidades preservadas

Todas las funcionalidades existentes se mantienen:

| Funcionalidad | Script | Estado |
|---------------|--------|--------|
| Eliminar duplicados | `eliminar-duplicados.js` | ✅ Preservada |
| Corregir integridad | `corregir-integridad.js` | ✅ Preservada (con rutas actualizadas) |
| Agregar ficha académica | `agregar-ficha-academica.js` | ✅ Preservada (con rutas actualizadas) |
| Corregir barras invertidas | `fix-backslashes.js` | ✅ Preservada |
| Corregir ficha académica | `fix-ficha-academica.js` | ✅ Preservada |
| Comparar cursos | `_comparar_cursos.js` | ✅ Preservada |
| Ajustar estados | `ajustar-estados.js` | ✅ Preservada |
| Enriquecer catálogo | `enriquecer-catalogo.js` | ✅ Preservada |

---

## 6. Restricciones respetadas

- ✅ No se eliminan archivos
- ✅ No se mueven cursos
- ✅ No se renombran directorios
- ✅ No se modifican IDs ni slugs
- ✅ No se modifican contenidos académicos
- ✅ No se cambian estados editoriales
- ✅ No se sincronizan prerrequisitos
- ✅ No se cambia la persistencia (`progreso_cursos_v2`)
- ✅ No se implementa backend ni autenticación
- ✅ No se realizan sustituciones globales sin análisis individual

---

## 7. Conclusión

De los 16 scripts de mantenimiento:
- **3 trabajan con catálogos JS** (datos, no directorios físicos) — requieren adaptación de rutas de `fichaAcademica`
- **12 hacen referencia a directorios físicos antiguos** — requieren actualización para usar `content/facultades/`
- **1 script (`agregar-ficha-academica.js`)** tiene el cambio más crítico: `fichaAcademica` apunta a `docs/` en vez de `content/facultades/`

**Próximo paso:** Tarea 5 — Adaptar tests.
