# Open Knowledge — Plan Detallado para Fase 2

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica (entregable)  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Plan propuesto para Fase 2 (pendiente de aprobación)  

---

## 1. Objetivo de Fase 2

Migrar físicamente el contenido y organizar la estructura de carpetas para separar código, datos, contenido y documentación, sin perder información ni romper enlaces existentes.

**No incluye:** implementación de backend, autenticación, sincronización de progreso, o cambios en arquitectura de persistencia.

---

## 2. Tareas de Fase 2

| # | Tarea | Descripción | Prioridad | Dependencias |
|---|-------|-------------|-----------|--------------|
| T2-1 | Migrar `cursos-l0/` a `content/facultades/...` | Mover los 136 cursos L0 siguiendo el patrón `content/facultades/<nombre>/cursos/<ID>/` | P1 | Fase 1 completada |
| T2-2 | Migrar `cursos-l1-l4/` a `content/facultades/...` | Mover los 626 cursos L1-L4 siguiendo el mismo patrón | P1 | T2-1 |
| T2-3 | Unificar `programacion/` con nueva estructura | Integrar los 5 cursos originales en `content/facultades/...` | P1 | T2-2 |
| T2-4 | Consolidar scripts de mantenimiento | Unificar `eliminar-duplicados-*.js`, `corregir-integridad-*.js` en `scripts/maintenance/` | P2 | Ninguna |
| T2-5 | Actualizar rutas en catálogos JS | Actualizar `rutaConfig`, `rutaIndex`, `fichaAcademica` tras la migración | P1 | T2-1, T2-2, T2-3 |
| T2-6 | Crear `data/faculties/`, `data/departments/`, `data/courses/` | Mover metadatos de catálogos JS a archivos JSON separados por entidad | P2 | T2-5 |
| T2-7 | Unificar fichas académicas (JSON vs MD) | Decidir formato canónico y migrar las 773 fichas MD o los 767 JSON | P2 | T2-6 |
| T2-8 | Sincronizar prerreferencias | Llevar las 11 prerreferencias de fichas MD al catálogo JS | P2 | T2-5 |
| T2-9 | Actualizar documentación de rutas | Actualizar PROJECT_STRUCTURE.md y guías tras la migración | P3 | T2-5 |

---

## 3. Criterios de aceptación para Fase 2

- [ ] Todos los cursos accesibles desde `content/facultades/...`
- [ ] Rutas `rutaConfig`, `rutaIndex`, `fichaAcademica` actualizadas y válidas
- [ ] 0 enlaces rotos en el portal tras la migración
- [ ] 0 archivos duplicados después de la consolidación
- [ ] Portal sigue funcionando (doble clic en `index.html` o `iniciar.bat`)
- [ ] 0 cursos, fichas, módulos o lecciones eliminados
- [ ] 0 IDs modificados masivamente

---

## 4. Riesgos de Fase 2

| Riesgo | Descripción | Mitigación |
|--------|-------------|------------|
| Enlaces rotos | Al mover archivos, las rutas en catálogos JS pueden quedar desactualizadas | Actualizar todas las rutas antes de eliminar archivos originales |
| Pérdida de contenido | Migración incorrecta puede perder lecciones o proyectos | Verificar conteo de lecciones (11,478) antes y después |
| Duplicación | Mover sin borrar originales crea duplicados | Verificar que no existan archivos en dos lugares al final |
| Regresión de funcionalidad | El reproductor de lecciones (`iframe`) puede dejar de cargar | Probar carga de lecciones tras la migración |

---

## 5. Pruebas de validación para Fase 2

1. Ejecutar `validar-integridad.js` tras la migración: debe reportar 0 errores y 0 advertencias.
2. Verificar que todos los 767 cursos sigan accesibles en el portal.
3. Verificar que las 11,478 lecciones sigan cargando en el reproductor.
4. Verificar que 0 IDs hayan cambiado.
5. Verificar que 0 cursos, fichas, módulos o lecciones hayan sido eliminados.

---

## 6. Cronograma estimado (referencial)

| Semana | Actividad |
|--------|-----------|
| 1 | Migrar `cursos-l0/` y actualizar rutas |
| 2 | Migrar `cursos-l1-l4/` y actualizar rutas |
| 3 | Unificar `programacion/` y consolidar scripts |
| 4 | Unificar fichas académicas y sincronizar prerreferencias |
| 5 | Pruebas de validación y corrección de enlaces rotos |
| 6 | Actualizar documentación y cierre de Fase 2 |

**Nota:** Este cronograma es estimativo y requiere confirmación de disponibilidad de recursos.

---

## 7. Decisiones que requieren aprobación antes de Fase 2

1. **¿Confirmar el patrón de destino `content/facultades/<nombre>/cursos/<ID>/`?**
2. **¿Decidir formato canónico de ficha académica (JSON o MD)?**
3. **¿Autorizar la migración física de archivos (sin eliminar originales hasta verificar)?**
4. **¿Confirmar que no se implementará backend ni autenticación en Fase 2?**

---

## 8. Entregables de Fase 2

1. Contenido migrado a `content/facultades/...`
2. Rutas actualizadas en catálogos JS
3. Scripts consolidados en `scripts/maintenance/`
4. `data/faculties/`, `data/departments/`, `data/courses/` creados
5. Fichas académicas unificadas (formato canónico definido)
6. Prerreferencias sincronizadas en catálogo JS
7. Documentación actualizada (PROJECT_STRUCTURE.md, guías)
8. Informe de validación post-migración (0 errores, 0 advertencias)

---

## 9. Condiciones de ejecución

- No eliminar cursos, fichas, módulos ni lecciones durante la migración.
- No modificar masivamente IDs existentes.
- No implementar login, autenticación ni backend en Fase 2.
- No conectar bases de datos.
- Mantener el portal funcional en todo momento.
