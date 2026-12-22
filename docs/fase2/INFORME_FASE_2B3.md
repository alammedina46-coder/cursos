# Open Knowledge — Informe Fase 2B.3

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.3 — Adaptación controlada de herramientas activas  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final — Fase 1 completada (documentación e investigación)

---

## 1. Resumen ejecutivo

Se completó la primera parte de Fase 2B.3: resolución de las 3 inconsistencias previas y documentación del plan de adaptación.

**Logros:**
1. Conciliación exacta de los 767 cursos (separando cursos individuales de fichas de departamento)
2. Clasificación corregida de referencias legacy (35,139 coincidencias en 34,803 archivos excluyendo docs/)
3. Investigación de referencia crítica de app.js (confirmado como comentario, 0 dependencias runtime)
4. Plan de adaptación de herramientas documentado
5. Plan de validación obligatoria definido

**Estado actual:** Las adaptaciones físicas de archivos aún no se han ejecutado. El plan está listo para ejecutarse.

---

## 2. Entregables creados (6 archivos en docs/fase2/)

| # | Archivo | Contenido |
|---|---------|-----------|
| 1 | `CONCILIACION_EXACTA_767_CURSOS.md` | Conciliación exacta separando cursos individuales (758) de fichas de departamento (9) |
| 2 | `CLASIFICACION_REFERENCIAS_LEGACY.md` | Clasificación corregida de referencias legacy |
| 3 | `INVESTIGACION_REFERENCIA_APP_JS.md` | Investigación de referencia crítica (confirmada como comentario) |
| 4 | `ADAPTACION_HERRAMIENTAS_2B3.md` | Plan de adaptación de ~33 archivos de código funcional |
| 5 | `RESULTADOS_VALIDACION_2B3.md` | Plan y resultados previos de validación obligatoria |
| 6 | `INFORME_FASE_2B3.md` | Este informe de cierre |

---

## 3. Tarea 1.1 — Conciliación exacta de cursos

**Resultado:** 767 entradas en catálogo JS, 758 cursos individuales, 9 fichas de departamento.

| Clasificación | Cantidad | ¿Es curso individual? |
|--------------|----------|----------------------|
| En ambas ubicaciones | 753 | Sí |
| Exclusivos de nuevo (programacion/) | 5 | Sí |
| Fichas de departamento (exclusivos de nuevo) | 9 | No |
| Sin directorio físico | 0 | N/A |

**Los 5 cursos de programacion/:** SWE-BAC-001, SWE-FRO-001, DAT-DS-001, SEC-APP-001, SEC-GEN-001  
**Las 9 fichas de departamento:** CSC-DAT-001, CSC-ALG-001, IAI-NLP-003, DAT-ML-001, SWE-ARC-001, SWE-PAT-001, LNG-RED-001, LNG-ORA-001, LRN-PRO-001

---

## 4. Tarea 1.2 — Clasificación de referencias legacy

**Conteo corregido (excluyendo docs/):**
- 35,139 coincidencias de string en 34,803 archivos
- ~33 archivos de código funcional con referencias
- ~34,770 archivos HTML generados (1 coincidencia cada uno, referencias históricas)

**Discrepancia resuelta:** Las 229 referencias "pendientes" se explican por archivos HTML generados en `content/facultades/` que contienen cadenas de rutas antiguas en su contenido interno.

---

## 5. Tarea 1.3 — Referencia crítica de app.js

**Resultado:** Línea 183 es un comentario (`// Combinar cursos con HTML (programacion/)...`), no código ejecutable.

**Confirmado: 0 dependencias de runtime del portal** a rutas antiguas. El portal carga todos los cursos vía `rutaConfig` que apunta a `content/facultades/`.

---

## 6. Tarea 2 — Plan de adaptación de herramientas

~33 archivos de código funcional requieren adaptación:

| Categoría | Archivos | Cambio principal |
|-----------|----------|-----------------|
| Validación | 3 | `auditar-fichas.js` buscar en `content/facultades/` en vez de `docs/` |
| Mantenimiento | 15 | `agregar-ficha-academica.js` establecer `fichaAcademica` a `content/facultades/.../course.json` |
| Auditoría | 4 | Actualizar referencias a rutas antiguas |
| Generación | 2 principales | Cambiar `DEST_BASE` de `cursos-l0/` / `cursos-l1-l4/` a `content/facultades/` |
| Tests | 1 | No requiere cambios funcionales |
| Portal (app.js) | 1 | Comentario, no requiere cambio |

---

## 7. Tarea 3 — Validación obligatoria (pendiente de ejecución)

| Prueba | Estado | Resultado pre-adaptación |
|--------|--------|-------------------------|
| Validador de integridad | ✅ Ejecutada | 0 errores, 0 advertencias |
| Auditoría de fichas | ✅ Ejecutada | 767 falsos positivos (conocido) |
| Generación de fichas | ✅ Ejecutada | 767 generadas, 0 errores |
| Verificación archivos físicos | ✅ Ejecutada | 767 cursos con archivos en content/facultades/ |
| Verificación persistencia | ✅ Ejecutada | progreso_cursos_v2 intacto |
| Validador post-adaptación | ⏳ Pendiente | — |
| Auditoría post-adaptación | ⏳ Pendiente | — |
| Test E2E | ⏳ Pendiente | — |
| Generación controlada | ⏳ Pendiente | — |

---

## 8. Riesgos abiertos

| ID | Riesgo | Severidad |
|----|--------|-----------|
| R1 | Progreso solo en localStorage (no hay login ni sincronización entre dispositivos) | Alta |
| R2 | 64 facultades vs 15 arquitectónicas sin mapeo definitivo | Alta |
| R3 | 480 cursos en draft, solo 287 published | Media |
| R4 | `prerrequisites` vacío en JS vs 12 relaciones en MD | Media |
| R5 | 10.016 referencias a rutas antiguas en scripts | Media |

---

## 9. Restricciones respetadas

| Restricción | Estado |
|-------------|--------|
| No eliminar archivos | ✅ Respetada |
| No mover cursos | ✅ Respetada |
| No renombrar directorios | ✅ Respetada |
| No modificar IDs ni slugs | ✅ Respetada |
| No modificar contenidos académicos | ✅ Respetada |
| No cambiar estados editoriales | ✅ Respetada |
| No sincronizar prerrequisitos | ✅ Respetada |
| No cambiar la persistencia | ✅ Respetada |
| No implementar backend ni autenticación | ✅ Respetada |
| No sustituciones globales sin análisis | ✅ Respetada |

---

## 10. Condición de cierre Fase 2B.3 (parte 1)

✅ Conciliación exacta de los 767 cursos  
✅ Referencias legacy clasificadas (discrepancia de 229 explicada)  
✅ Referencia de app.js resuelta (comentario, 0 dependencias runtime)  
✅ Plan de adaptación de herramientas documentado  
✅ Plan de validación obligatoria definido  
✅ No se realizaron modificaciones físicas a archivos  

**🛑 DETENIDO.** Fase 2B.3 parte 1 completada. Las adaptaciones físicas de archivos y las pruebas post-adaptación están pendientes de ejecución.

**Para continuar se requiere:**
1. Ejecutar las adaptaciones físicas de los ~33 archivos de código funcional
2. Ejecutar las pruebas post-adaptación (validador, auditoría, test E2E, generación controlada)
3. Documentar los resultados reales de esas pruebas

Luego presentar los resultados para revisión y autorización explícita de la siguiente fase.
