# Open Knowledge — Guía de Migración

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Explicar cómo migrar los archivos actuales a la nueva estructura de carpetas sin perder contenido, IDs, referencias, enlaces, progreso, funcionalidad o compatibilidad.

---

## 2. Principios de migración

| Principio | Descripción |
|-----------|-------------|
| No destrucción | No eliminar archivos sin comprobar que no se utilicen. |
| Compatibilidad | Mantener rutas antiguas funcionando durante la transición (alias o redirecciones). |
| IDs estables | Los identificadores de curso nunca cambian. |
| Migración repetible | Cada paso debe poder repetirse o deshacerse. |
| Validación tras cada fase | Ejecutar `validar-integridad.js` y servidor local después de cada cambio. |

---

## 3. Registro de estado inicial (antes de migrar)

1. Verificar estado de Git: `git status`, `git log --oneline -5`.
2. Crear rama de migración: `git checkout -b migracion-estructura-v1`.
3. Crear inventario de archivos actuales (ver `OPEN_KNOWLEDGE_TRANSFORMATION_PLAN.md`).
4. Registrar rutas originales de todos los cursos.
5. Identificar referencias entre archivos (`rutaConfig`, `fichaAcademica`, `config.js`).
6. Ejecutar `validar-integridad.js` y documentar errores existentes.

---

## 4. Plan de migración por fases

### Fase A: Preparación (no destructiva)

| Paso | Acción | Comando/archivo |
|------|--------|-----------------|
| A1 | Crear carpetas de destino (`docs/architecture/`, `docs/academic/`, etc.) | `mkdir docs/architecture docs/academic ...` |
| A2 | Crear carpetas de scripts (`scripts/validation/`, etc.) | `mkdir scripts/validation scripts/migration ...` |
| A3 | Crear carpeta `tests/` | `mkdir tests/unit tests/integration ...` |
| A4 | Mover documentos existentes a sus nuevas ubicaciones | `mv docs/ACADEMIC_ARCHITECTURE.md docs/academic/` |
| A5 | Mover scripts de validación a `scripts/validation/` | `mv validar-integridad.js scripts/validation/` |
| A6 | Mover script de publicación a `scripts/validation/` | `mv test_publicacion.js scripts/validation/` |

### Fase B: Datos estructurados (no destructiva)

| Paso | Acción | Comando/archivo |
|------|--------|-----------------|
| B1 | Crear `data/faculties/faculties.json` | Extraer de `cursos-l0.js` y `cursos-l1-l4.js` |
| B2 | Crear `data/departments/departments.json` | Extraer de definiciones de cursos |
| B3 | Crear `data/courses/catalog.json` | Combinar todos los registros de cursos |
| B4 | Crear `data/prerequisites/prerequisites.json` | Extraer de fichas académicas |
| B5 | Crear `data/taxonomy/levels.json` | Definir niveles L0-L4 |

### Fase C: Contenido académico (estructural)

| Paso | Acción | Riesgo |
|------|--------|--------|
| C1 | Mover `cursos-l0/<id>/` a `content/facultades/<facu>/departamentos/<dept>/<CURSO-ID>/` | Rutas internas en config.js |
| C2 | Mover `cursos-l1-l4/<id>/` a `content/facultades/<facu>/departamentos/<dept>/<CURSO-ID>/` | Rutas internas en config.js |
| C3 | Actualizar `rutaConfig` en registros de cursos | Apuntar a nuevas ubicaciones |
| C4 | Crear alias de compatibilidad para rutas antiguas | `cursos-l0/` → `content/...` |

### Fase D: Portal y aplicación

| Paso | Acción | Riesgo |
|------|--------|--------|
| D1 | Actualizar `index.html` para cargar catálogo desde `data/courses/catalog.json` | Carga de datos asíncrona |
| D2 | Actualizar componentes JS para usar nuevas rutas de contenido | Referencias a `cursos-l0/` y `cursos-l1-l4/` |
| D3 | Mantener `programacion/` funcionando durante transición | Compatibilidad con cursos originales |

---

## 5. Mapa de migración de IDs

Si es necesario cambiar algún ID, crear un archivo `docs/decisions/ID_MIGRATION_MAP.md`:

| ID anterior | ID nuevo | Motivo | Fecha | Compatibilidad |
|-------------|----------|--------|-------|----------------|
| (ejemplo) | (ejemplo) | | | Mantener alias |

**Regla:** No cambiar IDs sin plan de compatibilidad. Mantener alias para referencias antiguas.

---

## 6. Validación tras cada fase

Después de cada fase de migración:

1. Ejecutar `node --check` en todos los archivos JS modificados.
2. Ejecutar `scripts/validation/validar-integridad.js`.
3. Iniciar servidor local (`python -m http.server 8080` o `iniciar.bat`).
4. Verificar HTTP 200 en `index.html` y en cursos de muestra.
5. Verificar que al menos 10 cursos al azar cargan correctamente.
6. Verificar que el progreso en localStorage no se pierde.

---

## 7. Rollback

Si una fase falla:

1. `git checkout main` (o rama anterior).
2. Documentar el error en `docs/audits/`.
3. No reintentar hasta entender la causa.

---

## 8. Compatibilidad durante la transición

| Elemento | Durante la transición | Después de la migración |
|----------|----------------------|------------------------|
| `cursos-l0/` | Seguir funcionando | Redirección o eliminación |
| `cursos-l1-l4/` | Seguir funcionando | Redirección o eliminación |
| `programacion/` | Seguir funcionando | Mantener por compatibilidad |
| `index.html` | Carga registros JS antiguos | Carga `data/courses/catalog.json` |

---

## 9. Checklist de migración completa

- [ ] Git estado verificado, rama de migración creada.
- [ ] Inventario de archivos actuales documentado.
- [ ] Errores previos documentados (`validar-integridad.js`).
- [ ] Carpetas de destino creadas.
- [ ] Documentos movidos a nuevas ubicaciones.
- [ ] Scripts movidos a `scripts/`.
- [ ] Datos estructurados creados (`data/`).
- [ ] Contenido académico movido a `content/`.
- [ ] Rutas `rutaConfig` actualizadas.
- [ ] `index.html` actualizado para nuevos datos.
- [ ] Componentes JS actualizados.
- [ ] `node --check` pasa en todos los archivos.
- [ ] `validar-integridad.js` reporta 0 errores.
- [ ] Servidor local HTTP 200 OK en `index.html`.
- [ ] Cursos de muestra cargan correctamente.
- [ ] Progreso en localStorage preservado.
- [ ] Documentación actualizada.

@1691@