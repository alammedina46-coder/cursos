# Open Knowledge — Dependencias de Ubicaciones Antiguas

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.1 — Reconciliación de duplicados físicos  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen de referencias a rutas antiguas

Se encontraron **10.016 referencias** a `cursos-l0/`, `cursos-l1-l4/` o `programacion/` en el repositorio. La gran mayoría son en scripts de generación que contienen rutas de archivos HTML generados.

## 2. Clasificacion por tipo de archivo

### 2.1. Scripts de generación (`scripts/generation/`) — ~9,900 referencias

Estos archivos contienen rutas físicas a lecciones HTML generadas (ej: `scripts/generation/cursos-l1-l4/aer-002/lecciones/.../L013.html`). **No son referencias de runtime del portal.** Son archivos de código generador que se ejecutan una vez para crear contenido.

| Archivo | Referencias | Tipo de referencia |
|---------|-------------|-------------------|
| `definicion-cursos-*.js` (54 archivos) | ~108 | Rutas de destino para generación de cursos |
| `generar-docs-*.js` (50+ archivos) | ~100+ | Rutas de generación de documentación |
| `generar-lecciones-*.js` (3 archivos) | ~3 | Rutas de generación de lecciones |
| `generation/cursos-l1-l4/` (varios cientos de archivos HTML) | ~9,600 | Rutas de archivos HTML de lecciones generadas |

**Impacto de eliminar ubicaciones antiguas:** Bajo. Estos scripts se ejecutan durante la generación de contenido, no durante el uso del portal. Si se eliminan los directorios antiguos, estos scripts fallarían al intentar leer/escribir en rutas que ya no existen.

### 2.2. Scripts de mantenimiento (`scripts/maintenance/`) — ~30 referencias

| Archivo | Referencias a rutas antiguas |
|---------|------------------------------|
| `eliminar-duplicados.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `eliminar-duplicados-l0.js` | `cursos-l0/` |
| `eliminar-duplicados-2.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `eliminar-duplicados-3.js` | `cursos-l1-l4/` |
| `corregir-integridad.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `corregir-integridad-v2.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `corregir-final.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `migrar-agr.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `migrar-faltantes.js` | `cursos-l0/`, `cursos-l1-l4/`, `programacion/` |
| `migrar-cursos-vacios.js` | `cursos-l1-l4/` |
| `actualizar-rutas-registro.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `insertar-entradas-l1l4.js` | `cursos-l1-l4/` |
| `generar-fichas-basicas.js` | `cursos-l1-l4/` |
| `agregar-ficha-academica.js` | `cursos-l1-l4/` |
| `arreglar-array.js` | `cursos-l1-l4/` |
| `crear-fichas-y-actualizar.js` | `cursos-l1-l4/` |
| `_comparar_cursos.js` | `cursos-l0/`, `cursos-l1-l4/` |

**Impacto:** Medio. Estos scripts de mantenimiento leerían de rutas antiguas y fallarían si los directorios no existen.

### 2.3. Scripts de validación (`scripts/validation/`) — ~6 referencias

| Archivo | Referencias |
|---------|-------------|
| `validar-integridad.js` | `cursos-l0/`, `cursos-l1-l4/`, `programacion/` |
| `auditar-fichas.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `normalizar-fichas-academicas.js` | `cursos-l0/`, `cursos-l1-l4/` |

**Impacto:** Medio. Los validadores verifican existencia de archivos en rutas antiguas.

### 2.4. Scripts de auditoría (`scripts/audit/`) — ~4 referencias

| Archivo | Referencias |
|---------|-------------|
| `auditar-curricular.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `auditar-lecciones.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `generar-reporte-fase5.js` | `programacion/` |

**Impacto:** Bajo/Medio.

### 2.5. Scripts de migración (`scripts/migration/`) — ~5 referencias

| Archivo | Referencias |
|---------|-------------|
| `migrar-agr.js` | `cursos-l0/`, `cursos-l1-l4/` |
| `migrar-faltantes.js` | `cursos-l0/`, `cursos-l1-l4/`, `programacion/` |
| `migrar-cursos-vacios.js` | `cursos-l1-l4/` |
| `actualizar-rutas-registro.js` | `cursos-l0/`, `cursos-l1-l4/` |

**Impacto:** Medio. Estos scripts migran de rutas antiguas a nuevas.

### 2.6. Tests — 1 referencia

| Archivo | Referencias |
|---------|-------------|
| `tests/end-to-end/validacion-portal.js` | `cursos-l0/`, `cursos-l1-l4/` |

**Impacto:** Medio. Los tests end-to-end verifican carga de cursos desde rutas antiguas.

### 2.7. Archivos raíz — 3 referencias

| Archivo | Referencias | Tipo |
|---------|-------------|------|
| `index.html` | `cursos-l0/`, `cursos-l1-l4/` | Documentación en footer (no código ejecutable) |
| `README.md` | `cursos-l0/`, `cursos-l1-l4/`, `programacion/` | Documentación de estructura (no código ejecutable) |
| `iniciar.bat` | Ninguna | No referencia rutas de cursos |

**Impacto:** Bajo. Solo documentación.

---

## 3. Dependencias de runtime del portal

El portal (`index.html` + componentes JS en `assets/js/components/`) **NO tiene referencias directas a `cursos-l0/` o `cursos-l1-l4/` en su código ejecutable.**

El portal carga:
1. `data/catalog/cursos-l0.js` — Catálogo de cursos L0 (contiene `rutaConfig` apuntando a `content/facultades/`)
2. `data/catalog/cursos-l1-l4.js` — Catálogo de cursos L1-L4 (contiene `rutaConfig` apuntando a `content/facultades/`)
3. `data/catalog/courses.js` — Catálogo de cursos programacion (contiene `rutaConfig` apuntando a `content/facultades/`)

Cada registro de curso tiene `rutaConfig` que apunta a `content/facultades/<facultad>/cursos/<ID>/config.js`. El portal carga dinámicamente estos archivos mediante `document.createElement('script')`.

**Conclusión:** El portal en runtime **no depende** de las ubicaciones antiguas. Todas las rutas de configuración apuntan a `content/facultades/`.

---

## 4. Funcionalidades que dependen de ubicaciones antiguas

| Funcionalidad | Depende de rutas antiguas? | Impacto si se eliminan |
|---------------|---------------------------|------------------------|
| Carga de cursos en portal | No (usa `content/facultades/`) | Ninguno |
| Carga de lecciones en iframe | No (usa rutas desde `config.js` que apuntan a `content/facultades/`) | Ninguno |
| Progreso en localStorage | No (usa `course.id`, no rutas) | Ninguno |
| Scripts de validación | Sí (verifican existencia en rutas antiguas) | Los validadores fallarían |
| Scripts de mantenimiento | Sí (leen/escriben en rutas antiguas) | Los scripts de mantenimiento fallarían |
| Scripts de generación | Sí (contienen rutas de archivos generados) | Los generadores fallarían |
| Tests end-to-end | Sí (verifican rutas antiguas) | Los tests fallarían |

---

## 5. Riesgos de eliminar las copias antiguas

| Riesgo | Descripción | Severidad |
|--------|-------------|-----------|
| Scripts de mantenimiento fallan | Los scripts que leen de `cursos-l0/` o `cursos-l1-l4/` dejarán de funcionar | Media |
| Validadores fallan | `validar-integridad.js` y otros verificarán rutas inexistentes | Media |
| Tests fallan | `tests/end-to-end/validacion-portal.js` fallará | Media |
| Scripts de generación fallan | Los generadores de contenido escribirán a rutas que no existen | Media |
| Pérdida de 7 cursos L1-L4 | 7 cursos existen en JS pero no tienen directorio físico en antiguo | Baja (ya están en nuevo) |
| Pérdida de datos de generación | Los archivos HTML generados en `scripts/generation/` se perderían | Baja (son regenerables) |

---

## 6. Conclusión

- **El portal en runtime no depende de las ubicaciones antiguas.** Todas las rutas de configuración apuntan a `content/facultades/`.
- **Los scripts de mantenimiento, validación, generación y tests SÍ dependen de las ubicaciones antiguas.** Eliminarlas rompería estos scripts.
- **Se recomienda mantener las ubicaciones antiguas** hasta que todos los scripts de mantenimiento y validación sean actualizados para usar `content/facultades/`.
- **La ubicación nueva (`content/facultades/`) es la fuente canónica** para el runtime del portal.
