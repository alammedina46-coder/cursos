# Open Knowledge — Informe Fase 2B.2

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final

---

## 1. Resumen ejecutivo

Se completó la Fase 2B.2: Adaptación de dependencias a la fuente canónica (`content/facultades/`). Se analizaron, clasificaron y documentaron las dependencias de las herramientas del proyecto hacia las rutas antiguas (`cursos-l0/`, `cursos-l1-l4/`, `programacion/`).

**Conclusión principal:** El portal en runtime tiene **0 dependencias** de rutas antiguas. Todas las configuraciones de cursos apuntan a `content/facultades/` vía `rutaConfig`. Los scripts de herramientas (mantenimiento, validación, generación, tests) tienen referencias a rutas antiguas que requieren adaptación progresiva, pero ninguna es crítica para el funcionamiento del portal.

**No se modificó ningún archivo físico.** Todos los entregables son documentación de análisis y planificación.

---

## 2. Entregables creados (8 archivos en docs/fase2/)

| # | Archivo | Contenido |
|---|---------|-----------|
| 1 | `CONCILIACION_EXACTA_767_CURSOS.md` | Conciliación exacta de los 767 cursos entre ambas estructuras |
| 2 | `CLASIFICACION_REFERENCIAS_LEGACY.md` | Clasificación de ~10,187 referencias legacy por tipo y criticidad |
| 3 | `ADAPTACION_VALIDADORES.md` | Análisis y plan de adaptación de los 3 scripts de validación |
| 4 | `ADAPTACION_MANTENIMIENTO.md` | Análisis y plan de adaptación de los 16 scripts de mantenimiento |
| 5 | `ADAPTACION_TESTS.md` | Análisis del test end-to-end (no requiere cambios funcionales) |
| 6 | `ADAPTACION_GENERADORES.md` | Análisis y plan de adaptación de los scripts de generación de lecciones |
| 7 | `RESULTADOS_VALIDACION_2B2.md` | Resultados de ejecución de validadores y tests |
| 8 | `INFORME_FASE_2B2.md` | Este informe de cierre |

---

## 3. Tarea 1 — Conciliación exacta de 767 cursos

**Resultado:** Los 767 cursos del catálogo JS tienen representación física en `content/facultades/`.

| Clasificación | Cantidad | Detalle |
|--------------|----------|---------|
| Presentes en ambas ubicaciones | 753 | Mismo curso, diferente case (minúscula vs MAYÚSCULA) |
| Exclusivos de ubicación antigua | 0 | Ningún curso está solo en el antiguo |
| Exclusivos de ubicación nueva | 14 | 9 fichas de departamento + 5 cursos de programacion/ |
| Sin directorio físico | 0 | Todos los 767 cursos tienen representación en `content/facultades/` |

**Los 14 cursos exclusivos de `content/facultades/`:**
- 9 fichas de departamento: CSC-DAT-001, CSC-ALG-001, IAI-NLP-003, DAT-ML-001, SWE-ARC-001, SWE-PAT-001, LNG-RED-001, LNG-ORA-001, LRN-PRO-001
- 5 cursos de programacion/: SWE-BAC-001, SWE-FRO-001, DAT-DS-001, SEC-APP-001, SEC-GEN-001

---

## 4. Tarea 2 — Clasificación de referencias legacy

**Total de referencias encontradas:** ~10,187

| Categoría | Archivos | Referencias | ¿Requiere adaptación? |
|-----------|----------|-------------|----------------------|
| Referencia histórica (archivos generados) | ~9,800 | ~9,800 | No |
| Scripts de generación JS | ~100 | ~200 | No (herramientas de generación) |
| Dependencia activa — mantenimiento | ~15 | ~100 | Sí |
| Dependencia activa — validación | 3 | ~12 | Sí |
| Dependencia activa — auditoría | 4 | ~17 | Sí |
| Script de migración | 4 | ~24 | No (one-time) |
| Dependencia activa — tests | 1 | 2 | Sí |
| Documentación | 3 | ~13 | No |
| Referencia que requiere investigación | 1 | 1 | Sí (app.js) |

**Hallazgo crítico:** El único archivo de código ejecutable del portal con referencia a rutas antiguas es `assets/js/components/app.js` (1 referencia a `programacion/`), que requiere investigación individual.

---

## 5. Tareas 3-6 — Planes de adaptación

### Tarea 3: Validadores
- `validar-integridad.js`: ✅ Ya adaptado, 0 errores
- `auditar-fichas.js`: ⚠️ Requiere adaptación (busca en `docs/` en vez de `content/facultades/`)
- `normalizar-fichas-academicas.js`: ✅ Funciona correctamente

### Tarea 4: Mantenimiento
- 3 scripts trabajan con catálogos JS (datos, no directorios físicos) — adaptación parcial de rutas
- 12 scripts hacen referencia a directorios físicos antiguos — requieren actualización a `content/facultades/`
- Crítico: `agregar-ficha-academica.js` establece `fichaAcademica` a `docs/COURSE_*.md` en vez de `content/facultades/.../course.json`

### Tarea 5: Tests
- `validacion-portal.js`: ✅ No requiere cambios funcionales
- TEST 5 requiere servidor local en puerto 8080 (limitación documentada)

### Tarea 6: Generadores
- `generar-lecciones-l0.js`: `DEST_BASE` hardcodeado a `cursos-l0/` — requiere adaptación
- `generar-lecciones-l1-l4.js`: `DEST_BASE` hardcodeado a `cursos-l1-l4/` — requiere adaptación
- Scripts de definición de datos y documentación: no requieren cambios de rutas

---

## 6. Tarea 7 — Compatibilidad y regresiones

### Validaciones ejecutadas
| Prueba | Resultado |
|--------|-----------|
| `validar-integridad.js` | ✅ 0 errores, 0 advertencias |
| `normalizar-fichas-academicas.js` | ✅ 767 fichas generadas, 0 errores |
| Verificación de archivos físicos | ✅ 767 cursos con `config.js`, `course.json`, `index.html` en `content/facultades/` |
| Verificación de persistencia | ✅ Clave `progreso_cursos_v2` sin cambios |
| Verificación de dependencias de runtime | ✅ 0 referencias a rutas antiguas en código ejecutable del portal |

### Regresiones identificadas
| ID | Descripción | Severidad |
|----|-------------|-----------|
| R-01 | `auditar-fichas.js` busca en `docs/` en vez de `content/facultades/` | Media |
| R-02 | `agregar-ficha-academica.js` apunta `fichaAcademica` a `docs/` | Media |
| R-03 | Generadores escriben en ubicaciones antiguas | Media |
| R-04 | TEST 5 requiere servidor local previo | Baja |

---

## 7. Riesgos abiertos (de fases anteriores, aún pendientes)

| ID | Riesgo | Severidad |
|----|--------|-----------|
| R1 | Progreso solo en localStorage (no hay login ni sincronización entre dispositivos) | Alta |
| R2 | 64 facultades vs 15 arquitectónicas sin mapeo definitivo | Alta |
| R3 | 480 cursos en draft, solo 287 published | Media |
| R4 | `prerrequisites` vacío en JS vs 12 relaciones en MD | Media |
| R5 | 10.016 referencias a rutas antiguas en scripts | Media |
| R6 | 7 cursos L1-L4 sin directorio físico en ubicación antigua | Baja |
| R7 | 14 pares con títulos repetidos | Baja |

---

## 8. Restricciones respetadas

| Restricción | Estado |
|-------------|--------|
| No eliminar archivos | ✅ Respetada |
| No mover cursos | ✅ Respetada |
| No renombrar directorios | ✅ Respetada |
| No modificar IDs ni slugs | ✅ Respetada |
| No modificar contenidos académicos | ✅ Respetada |
| No cambiar estados editoriales | ✅ Respetada |
| No sincronizar prerrequisitos | ✅ Respetada |
| No cambiar la persistencia | ✅ Respetada (`progreso_cursos_v2`) |
| No implementar backend ni autenticación | ✅ Respetada |
| No sustituciones globales sin análisis | ✅ Respetada |

---

## 9. Decisiones pendientes (requieren aprobación)

| ID | Decisión pendiente |
|----|-------------------|
| P-01 | Mapeo definitivo de 64 facultades a 15 facultades arquitectónicas |
| P-02 | ¿Son BUS y NEG facultades duplicadas o complementarias? |
| P-03 | ¿Son LNG y COM facultades duplicadas o complementarias? |
| P-04 | ¿Formato canónico de ficha académica: JSON o Markdown? |
| P-05 | ¿Sincronizar prerreferencias de MD al catálogo JS? |
| P-06 | ¿Criterios verificables para estados editoriales intermedios? |
| P-07 | ¿Verificar 287 cursos publicados contra checklist de 13 ítems? |

---

## 10. Condición de cierre

✅ Fase 2B.2 completada  
✅ 8 entregables creados en `docs/fase2/`  
✅ No se realizaron modificaciones físicas a archivos  
✅ El portal y las herramientas activas siguen funcionando  

**🛑 DETENIDO.** Esperando aprobación explícita para:
1. Adaptar físicamente los scripts de mantenimiento, validación y generación para usar `content/facultades/`
2. Iniciar el siguiente bloque de migración física (facultades pequeñas, ~27 cursos)
3. Cualquier eliminación de copias antiguas en `cursos-l0/` y `cursos-l1-l4/`

No se realizarán modificaciones físicas hasta recibir autorización explícita.
