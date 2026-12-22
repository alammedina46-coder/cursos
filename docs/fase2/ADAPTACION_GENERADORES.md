# Open Knowledge — Adaptación de Generadores

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 6 — Adaptar scripts de generación  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se revisaron los scripts de generación en `scripts/generation/`. Los dos generadores principales de lecciones tienen `DEST_BASE` hardcodeado a las ubicaciones antiguas:

| Script | DEST_BASE actual | Genera en | ¿Requiere adaptación? |
|--------|-----------------|-----------|----------------------|
| `generar-lecciones-l0.js` | `cursos-l0/` | `cursos-l0/<curso>/` | **Sí** |
| `generar-lecciones-l1-l4.js` | `cursos-l1-l4/` | `cursos-l1-l4/<curso>/` | **Sí** |

Otros scripts de generación (`definicion-cursos-*.js`, `generar-docs-*.js`) son archivos de definición de datos o generan documentación en `docs/`, no contenido de cursos en directorios físicos antiguos.

---

## 2. Scripts de generación principales

### 2.1. generar-lecciones-l0.js

**Línea 13:** `const DEST_BASE = path.join(ROOT, "cursos-l0");`

**Función:** Genera HTML de lecciones, `config.js` e `index.html` para cursos L0 en `cursos-l0/<curso>/`.

**Adaptación requerida:** Cambiar `DEST_BASE` para generar en `content/facultades/<facultad>/cursos/<cursoId>/`.

**Nuevo destino propuesto:**
```javascript
const DEST_BASE = path.join(ROOT, "content", "facultades");
// Luego: DEST_BASE + "/" + facultadSlug + "/cursos/" + cursoId + "/"
```

### 2.2. generar-lecciones-l1-l4.js

**Línea 13:** `const DEST_BASE = path.join(ROOT, "cursos-l1-l4");`

**Función:** Genera HTML de lecciones, `config.js` e `index.html` para cursos L1-L4 en `cursos-l1-l4/<curso>/`.

**Adaptación requerida:** Cambiar `DEST_BASE` para generar en `content/facultades/<facultad>/cursos/<cursoId>/`.

**Nuevo destino propuesto:**
```javascript
const DEST_BASE = path.join(ROOT, "content", "facultades");
// Luego: DEST_BASE + "/" + facultadSlug + "/cursos/" + cursoId + "/"
```

---

## 3. Otros scripts de generación

### 3.1. Scripts de definición (`definicion-cursos-*.js`)

Estos archivos exportan arrays de objetos con definiciones de cursos (id, cursoId, título, módulos, lecciones). No generan archivos físicos; son consumidos por `generar-lecciones-*.js`.

**No requieren adaptación de rutas.** Solo definen datos.

Ejemplo: `definicion-cursos-swe.js` exporta 23 cursos SWE con sus módulos y lecciones.

### 3.2. Scripts de generación de documentación (`generar-docs-*.js`)

Estos scripts generan fichas MD en `docs/COURSE_*.md`. No generan contenido en `cursos-l0/` o `cursos-l1-l4/`.

**No requieren adaptación de rutas de cursos.** Generan documentación en `docs/`, que es una ubicación separada.

### 3.3. Scripts `generar-lecciones-mat-ari.js`

Generador específico para el curso MAT-ARI-001. Referencia `cursos-l0/` como destino. Requiere la misma adaptación que `generar-lecciones-l0.js`.

---

## 4. Estructura de destino propuesta

Cuando se adapten los generadores, la nueva estructura de destino debería ser:

```
content/facultades/
├── <facultad-slug>/
│   └── cursos/
│       └── <CURSO-ID>/
│           ├── config.js
│           ├── index.html
│           └── lecciones/
│               ├── <modulo>/
│               │   └── L###.html
│               └── ...
```

**Mapeo facultad → slug de directorio:**
- `MAT` → `matematicas`
- `SWE` → `ingenieria-de-software`
- `CSC` → `ciencias-de-la-computacion`
- `IAI` → `inteligencia-artificial`
- etc.

Este mapeo ya está implementado en las rutas `rutaConfig` del catálogo JS.

---

## 5. Verificación: No generar en ubicaciones antiguas

Después de la adaptación, los generadores deben:

| Verificación | Método |
|-------------|--------|
| No escribir en `cursos-l0/` | Revisar que `DEST_BASE` no contenga `cursos-l0` |
| No escribir en `cursos-l1-l4/` | Revisar que `DEST_BASE` no contenga `cursos-l1-l4` |
| Escribir solo en `content/facultades/` | Verificar que `DEST_BASE` comienza con `content/facultades/` |
| Rutas relativas a assets correctas | `ASSETS_REL_FROM_LESSON` debe actualizarse para la nueva profundidad de directorio |

**Nota sobre `ASSETS_REL_FROM_LESSON`:**
- Actual: `../../../../assets` (desde `cursos-l0/<curso>/lecciones/<mod>/`)
- Nuevo: depende de la profundidad en `content/facultades/<fac>/cursos/<ID>/lecciones/<mod>/`
- Desde `content/facultades/<fac>/cursos/<ID>/lecciones/<mod>/` hasta `assets/`: `../../../../../assets`

---

## 6. Compatibilidad con formatos anteriores

| Aspecto | Formato anterior | Formato nuevo | ¿Requiere migración? |
|---------|-----------------|---------------|---------------------|
| Directorio de destino | `cursos-l0/<curso>/` o `cursos-l1-l4/<curso>/` | `content/facultades/<fac>/cursos/<ID>/` | Sí, para nuevas generaciones |
| Nombre de directorio | slug (minúscula: `mat-ari-001`) | cursoId (MAYÚSCULA: `MAT-ARI-001`) | Sí |
| `config.js` | Generado por script | Generado por script (mismo formato) | No |
| `index.html` | Generado por script | Generado por script (mismo formato) | No |
| Lecciones HTML | 13 bloques COURSE_STANDARD | 13 bloques COURSE_STANDARD | No |
| `course.json` | No generado | Debe agregarse al generador | Sí (nuevo archivo) |

**Compatibilidad hacia atrás:** Los cursos ya generados en `cursos-l0/` y `cursos-l1-l4/` siguen siendo válidos. Los generadores adaptados solo afectan a cursos nuevos generados después del cambio.

---

## 7. Plan de adaptación

### Paso 1: Adaptar `generar-lecciones-l0.js`
- Cambiar `DEST_BASE` de `cursos-l0` a `content/facultades`
- Actualizar lógica para construir ruta por facultad + cursoId
- Actualizar `ASSETS_REL_FROM_LESSON` para la nueva profundidad
- Agregar generación de `course.json` en el destino

### Paso 2: Adaptar `generar-lecciones-l1-l4.js`
- Cambiar `DEST_BASE` de `cursos-l1-l4` a `content/facultades`
- Actualizar lógica para construir ruta por facultad + cursoId
- Actualizar `ASSETS_REL_FROM_LESSON` para la nueva profundidad
- Agregar generación de `course.json` en el destino

### Paso 3: Adaptar `generar-lecciones-mat-ari.js`
- Misma adaptación que `generar-lecciones-l0.js`

### Paso 4: Verificar no-generación en ubicaciones antiguas
- Revisar que ningún script de generación escriba en `cursos-l0/` o `cursos-l1-l4/`
- Ejecutar generador en entorno temporal y verificar destino

---

## 8. Restricciones respetadas

- ✅ No se eliminan herramientas históricas
- ✅ No se cambian funciones de generadores sin justificación
- ✅ No se modifican IDs ni slugs
- ✅ No se modifican contenidos académicos
- ✅ No se implementa backend ni autenticación
- ✅ Compatibilidad con formatos anteriores documentada

---

## 9. Conclusión

Los dos generadores principales de lecciones (`generar-lecciones-l0.js` y `generar-lecciones-l1-l4.js`) tienen `DEST_BASE` hardcodeado a ubicaciones antiguas. Requieren adaptación para generar en `content/facultades/`. Los scripts de definición de datos y de documentación no requieren cambios de rutas.

**Próximo paso:** Tarea 7 — Compatibilidad y regresiones.
