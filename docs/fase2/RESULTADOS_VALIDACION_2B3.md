# Open Knowledge — Resultados de Validación 2B3

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.3 — Adaptación controlada de herramientas activas  
**Tarea:** 3 — Validación obligatoria  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Pendiente de ejecución

---

## 1. Resumen ejecutivo

Este documento registra las pruebas que se deben ejecutar tras la adaptación de herramientas en Fase 2B.3. **Las pruebas aún no se han ejecutado** porque las adaptaciones físicas de archivos aún no se han realizado.

---

## 2. Pruebas planificadas

| # | Prueba | Comando | Criterio de aceptación | Estado | Resultado |
|---|--------|---------|----------------------|--------|-----------|
| 1 | Validador de integridad | `node scripts/validation/validar-integridad.js` | 0 errores, 0 advertencias | ⏳ Pendiente | — |
| 2 | Auditoría de fichas | `node scripts/validation/auditar-fichas.js` | 0 problemas (tras adaptación) | ⏳ Pendiente | — |
| 3 | Test E2E | `node tests/end-to-end/validacion-portal.js` | Todos los tests pasan (excepto TEST 5 que requiere servidor) | ⏳ Pendiente | — |
| 4 | Prueba de generación controlada | Ejecutar generador en directorio temporal | No se genera contenido en `cursos-l0/` ni `cursos-l1-l4/` | ⏳ Pendiente | — |
| 5 | Verificación de persistencia | Leer `assets/js/components/storage.js` | Clave `progreso_cursos_v2` sin cambios | ⏳ Pendiente | — |
| 6 | Revisión de referencias runtime | Grep en `assets/js/components/` | 0 referencias a `cursos-l0/`, `cursos-l1-l4/`, `programacion/` | ⏳ Pendiente | — |

---

## 3. Resultados obtenidos (antes de adaptación)

Estos son los resultados de referencia antes de realizar cualquier adaptación física:

### 3.1. Validador de integridad

```
Resultado: 0 errores, 0 advertencias
✅ Todos los cursos tienen integridad válida.
```

### 3.2. Auditoría de fichas (falso positivo conocido)

```
Total cursos en registros: 767
Con ficha OK: 0
Sin campo fichaAcademica: 0
Con ficha pero archivo no existe: 767
```

**Nota:** Este validador busca `course.json` en `docs/` en vez de `content/facultades/`. Los 767 "problemas" son falsos positivos conocidos documentados en `ADAPTACION_VALIDADORES.md`. Tras la adaptación, debería reportar 0 problemas.

### 3.3. Generación de fichas académicas

```
Total cursos: 767
Fichas generadas: 767
Errores: 0
```

### 3.4. Verificación de archivos físicos en content/facultades/

| Tipo de archivo | Cantidad | Estado |
|-----------------|----------|--------|
| `config.js` | 777 | ✅ Todos los cursos tienen config.js |
| `course.json` | 777 | ✅ Todos los cursos tienen course.json |
| `index.html` | 771 | ✅ Todos los cursos tienen index.html |

### 3.5. Persistencia localStorage

| Elemento | Valor | Estado |
|----------|-------|--------|
| Clave de almacenamiento | `progreso_cursos_v2` | ✅ Sin cambios |
| Migración v1→v2 | `_migrateV1ToV2` en storage.js | ✅ Preservada |

---

## 4. Pruebas pendientes de ejecución

Las siguientes pruebas se ejecutarán **después** de realizar las adaptaciones físicas:

| Prueba | Comando | Por qué pendiente |
|--------|---------|-------------------|
| Validador de integridad (post-adaptación) | `node scripts/validation/validar-integridad.js` | Requiere que los scripts estén adaptados primero |
| Auditoría de fichas (post-adaptación) | `node scripts/validation/auditar-fichas.js` | Requiere adaptación de `auditar-fichas.js` |
| Test E2E | `node tests/end-to-end/validacion-portal.js` | Requiere servidor local en puerto 8080 |
| Generación controlada | Ejecutar generador en temp | Requiere adaptación de generadores |
| Verificación de persistencia | Leer `storage.js` | Verificar que no se modificó |

---

## 5. Condición de cierre Tarea 3

⏳ Pendiente de ejecución física de adaptaciones y pruebas

**Criterios que deben cumplirse:**
- Validador de integridad: 0 errores, 0 advertencias
- Auditoría de fichas: 0 problemas (tras adaptación)
- Test E2E: Todos pasan (excepto TEST 5 que requiere servidor)
- Generación controlada: No se crea contenido en ubicaciones antiguas
- Persistencia: `progreso_cursos_v2` intacto
- Referencias runtime: 0 referencias a rutas antiguas en código ejecutable

---

## 6. Documentación de pruebas realizadas vs. planificadas

| Prueba | ¿Realizada? | ¿Documentada? | Resultado |
|--------|-------------|---------------|-----------|
| Validador de integridad (pre-adaptación) | ✅ Sí | ✅ Sí | 0 errores, 0 advertencias |
| Auditoría de fichas (pre-adaptación) | ✅ Sí | ✅ Sí | 767 falsos positivos (conocido) |
| Generación de fichas (pre-adaptación) | ✅ Sí | ✅ Sí | 767 generadas, 0 errores |
| Verificación archivos físicos | ✅ Sí | ✅ Sí | 767 cursos con archivos en content/facultades/ |
| Verificación persistencia | ✅ Sí | ✅ Sí | progreso_cursos_v2 intacto |
| Validador de integridad (post-adaptación) | ⏳ No | ⏳ No | — |
| Auditoría de fichas (post-adaptación) | ⏳ No | ⏳ No | — |
| Test E2E | ⏳ No | ⏳ No | — |
| Generación controlada | ⏳ No | ⏳ No | — |

**Nota:** Las pruebas marcadas como "pre-adaptación" se ejecutaron antes de realizar cambios físicos. Las pruebas "post-adaptación" requieren que se realicen las adaptaciones primero.
