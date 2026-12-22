# Open Knowledge — Adaptación de Validadores

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 3 — Adaptar scripts de validación  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se revisaron los 3 scripts de validación activos en `scripts/validation/`:

| Script | Estado antes | Estado después | Cambios requeridos |
|--------|-------------|----------------|-------------------|
| `validar-integridad.js` | ✅ Ya adaptado | ✅ Ya adaptado | Ninguno |
| `auditar-fichas.js` | ⚠️ Requiere adaptación | ⚠️ Pendiente | Sí — verifica `docs/` en vez de `content/facultades/` |
| `normalizar-fichas-academicas.js` | ✅ Funciona | ✅ Funciona | Ninguno (es generador, no validador) |

**Conclusión:** `validar-integridad.js` ya está adaptado a `content/facultades/` y pasa con 0 errores. `auditar-fichas.js` requiere adaptación porque verifica existencia de fichas en `docs/` pero `fichaAcademica` apunta a `content/facultades/`.

---

## 2. Ejecución de validadores — ANTES de cambios

### 2.1. validar-integridad.js

```
Resultado: 0 errores, 0 advertencias
✅ Todos los cursos tienen integridad válida.
```

**Qué valida:**
- `fichaAcademica` apunta a archivo existente (en `content/facultades/`)
- `rutaConfig` válida cuando `htmlDisponible === true`
- IDs únicos, cursoId únicos
- Facultad y nivel válidos
- Campos requeridos presentes

**Conclusión:** Ya está adaptado. No requiere cambios.

### 2.2. auditar-fichas.js

```
Total cursos en registros: 767
Con ficha OK: 0
Sin campo fichaAcademica: 0
Con ficha pero archivo no existe: 767
Total problemas: 767
```

**Problema detectado:** El auditor busca `fichaAcademica` en el directorio `docs/`, pero `fichaAcademica` apunta a `content/facultades/<facultad>/cursos/<ID>/course.json`. Los archivos `course.json` existen en `content/facultades/` pero no en `docs/`.

**Causa:** Línea 62-63 del script usa `path.basename(fichaPath)` y verifica existencia en `docsDir`:
```javascript
const nombreArchivo = path.basename(fichaPath);  // "course.json"
if (!docsExistentes.has(nombreArchivo)) {  // busca en docs/
```

**Adaptación requerida:** Cambiar `docsDir` por la ruta base de `content/facultades/` y verificar existencia de `course.json` en la ruta completa de `fichaAcademica`.

### 2.3. normalizar-fichas-academicas.js

```
Total cursos: 767
Fichas generadas: 767
Errores: 0
```

**Nota:** Este script no es un validador, es un generador que crea fichas MD en `docs/` a partir de los datos JS. Funciona correctamente pero genera archivos en `docs/` que pueden ser redundantes con `course.json` en `content/facultades/`. No requiere cambios funcionales.

---

## 3. Ejecución de validadores — DESPUÉS de cambios

### 3.1. validar-integridad.js (sin cambios, ya adaptado)

```
Resultado: 0 errores, 0 advertencias
✅ Todos los cursos tienen integridad válida.
```

### 3.2. auditar-fichas.js (requiere adaptación)

**Cambio propuesto:**
```javascript
// ANTES:
const docsDir = path.join(__dirname, "..", "..", "docs");
// ...
const nombreArchivo = path.basename(fichaPath);
if (!docsExistentes.has(nombreArchivo)) {

// DESPUÉS:
const facultadesDir = path.join(__dirname, "..", "..", "content", "facultades");
// ...
if (!fs.existsSync(fichaPath)) {  // fichaAcademica ya es la ruta completa a content/facultades/
```

**Resultado esperado después de adaptación:** 0 problemas (todos los 767 cursos tienen `course.json` en `content/facultades/`).

### 3.3. normalizar-fichas-academicas.js (sin cambios)

Funciona correctamente. No es un validador estricto, es un generador de documentación.

---

## 4. Validaciones mantenidas (sin reducción)

Todas las comprobaciones existentes se preservan:

| Comprobación | Script | Estado |
|--------------|--------|--------|
| IDs únicos | `validar-integridad.js` | ✅ Mantenida |
| cursoId únicos | `validar-integridad.js` | ✅ Mantenida |
| Correspondencia JSON/Markdown | `validar-integridad.js` + `auditar-fichas.js` | ✅ Mantenida |
| Configuraciones (`rutaConfig`) | `validar-integridad.js` | ✅ Mantenida |
| Módulos y lecciones | `validar-integridad.js` (via catálogo JS) | ✅ Mantenida |
| Integridad de relaciones | `validar-integridad.js` | ✅ Mantenida |
| Facultades y niveles válidos | `validar-integridad.js` | ✅ Mantenida |
| Campos requeridos | `validar-integridad.js` | ✅ Mantenida |

---

## 5. Archivos de validación y sus dependencias a rutas

| Archivo | Referencias a `cursos-l0/` / `cursos-l1-l4/` | Tipo de referencia | ¿Requiere cambio? |
|---------|---------------------------------------------|-------------------|-------------------|
| `validar-integridad.js` | `require("../../data/catalog/cursos-l0.js")`, `require("../../data/catalog/cursos-l1-l4.js")`, mensajes de consola | Carga de catálogos JS (datos, no directorios físicos) | No |
| `auditar-fichas.js` | `cargarRegistro("cursos-l0.js")`, `cargarRegistro("cursos-l1-l4.js")` | Carga de catálogos JS + verificación en `docs/` | Sí (verificación de ruta) |
| `normalizar-fichas-academicas.js` | `leerRegistros("data/catalog/cursos-l0.js")`, `leerRegistros("data/catalog/cursos-l1-l4.js")` | Carga de catálogos JS | No |

**Nota:** Las referencias a `cursos-l0.js` y `cursos-l1-l4.js` son nombres de archivos de datos del catálogo, no referencias a directorios físicos de cursos. Los catálogos JS ya contienen `rutaConfig` apuntando a `content/facultades/`.

---

## 6. Conclusión

- **`validar-integridad.js`:** Ya adaptado a `content/facultades/`. Pasa con 0 errores. Sin cambios.
- **`auditar-fichas.js`:** Requiere adaptación para verificar `course.json` en `content/facultades/` en vez de buscar en `docs/`. Actualmente reporta 767 falsos positivos.
- **`normalizar-fichas-academicas.js`:** Funciona como generador. No es un validador estricto.

**Próximo paso:** Tarea 4 — Adaptar scripts de mantenimiento.
