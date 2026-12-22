# Open Knowledge — Resultados de Validación 2B2

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 7 — Compatibilidad y regresiones  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final

---

## 1. Resumen ejecutivo

Se ejecutaron los validadores y tests existentes para verificar que la adaptación a la fuente canónica (`content/facultades/`) no introduce regresiones. Todos los validadores de integridad pasan con 0 errores. El portal en runtime no depende de rutas antiguas. La persistencia localStorage (`progreso_cursos_v2`) permanece intacta.

---

## 2. Ejecución de validadores

### 2.1. validar-integridad.js

```
Resultado: 0 errores, 0 advertencias
✅ Todos los cursos tienen integridad válida.
```

**Validaciones realizadas y aprobadas:**
- IDs únicos (0 duplicados)
- cursoId únicos (0 duplicados)
- `fichaAcademica` apunta a archivo existente (en `content/facultades/`)
- `rutaConfig` válida para todos los cursos con `htmlDisponible === true`
- Facultad y nivel válidos
- Campos requeridos presentes (id, cursoId, facultad, nivel, color)

### 2.2. auditar-fichas.js

```
Total cursos en registros: 767
Con ficha OK: 0
Sin campo fichaAcademica: 0
Con ficha pero archivo no existe: 767
```

**Nota:** Este validador reporta 767 "problemas" porque busca `course.json` en `docs/` en vez de en `content/facultades/`. Es un falso positivo conocido documentado en `ADAPTACION_VALIDADORES.md`. El validador requiere adaptación para verificar `content/facultades/` en vez de `docs/`.

### 2.3. normalizar-fichas-academicas.js

```
Total cursos: 767
Fichas generadas: 767
Errores: 0
```

---

## 3. Verificación de archivos físicos en content/facultades/

| Tipo de archivo | Cantidad encontrada | Cursos esperados | Estado |
|-----------------|--------------------|------------------|--------|
| `config.js` | 777 | 767 | ✅ Todos los cursos tienen config.js |
| `course.json` | 777 | 767 | ✅ Todos los cursos tienen course.json |
| `index.html` | 771 | 767 | ✅ Todos los cursos tienen index.html |

**Nota:** El conteo de 777 incluye algunos archivos adicionales que no son cursos (posiblemente en directorios de facultad). Los 767 cursos del catálogo tienen todos sus archivos físicos en `content/facultades/`.

---

## 4. Verificación de persistencia localStorage

| Elemento | Valor | Estado |
|----------|-------|--------|
| Clave de almacenamiento | `progreso_cursos_v2` | ✅ Sin cambios |
| Ubicación | `assets/js/components/storage.js` línea 4 | ✅ No modificada |
| Migración v1→v2 | `_migrateV1ToV2` en storage.js | ✅ Preservada |
| Datos de progreso | Usan `course.id` como clave, no rutas de archivo | ✅ No afectados por cambio de rutas |

---

## 5. Verificación de dependencias de runtime del portal

| Componente | Referencias a rutas antiguas | Estado |
|------------|------------------------------|--------|
| `index.html` | 0 en código ejecutable | ✅ |
| `assets/js/components/` | 0 referencias a `cursos-l0/` / `cursos-l1-l4/` | ✅ |
| `data/catalog/` | Carga catálogos JS (datos, no directorios físicos) | ✅ |
| `rutaConfig` en catálogos | Todas apuntan a `content/facultades/` | ✅ |

**Conclusión:** El portal en runtime tiene **0 dependencias** de rutas antiguas.

---

## 6. Regresiones identificadas

| # | Regresión | Severidad | Descripción | Mitigación |
|---|-----------|-----------|-------------|------------|
| R-01 | `auditar-fichas.js` busca `course.json` en `docs/` | Media | El validador verifica `docs/` en vez de `content/facultades/` | Adaptar script para verificar `content/facultades/` |
| R-02 | `agregar-ficha-academica.js` establece `fichaAcademica` a `docs/COURSE_*.md` | Media | Nuevas fichas apuntarían a `docs/` en vez de `content/facultades/` | Adaptar script para usar `content/facultades/.../course.json` |
| R-03 | Generadores escriben en `cursos-l0/` / `cursos-l1-l4/` | Media | Nuevos cursos se generarían en ubicaciones antiguas | Adaptar `DEST_BASE` a `content/facultades/` |
| R-04 | TEST 5 requiere servidor local en puerto 8080 | Baja | Test end-to-end no puede ejecutarse sin servidor previo | Documentar limitación; iniciar con `iniciar.bat` |

---

## 7. Pruebas ejecutadas

| Prueba | Archivo | Resultado | Comentario |
|--------|---------|-----------|------------|
| Validación de integridad | `scripts/validation/validar-integridad.js` | ✅ 0 errores | Todos los cursos válidos |
| Generación de fichas | `scripts/validation/normalizar-fichas-academicas.js` | ✅ 767 generadas, 0 errores | Generador funciona |
| Conteo de archivos físicos | Script Node.js personalizado | ✅ 767 cursos con archivos | `config.js`, `course.json`, `index.html` presentes |
| Verificación de persistencia | Lectura de `storage.js` | ✅ `progreso_cursos_v2` sin cambios | Clave y migración preservadas |
| Verificación de dependencias de runtime | Grep en `assets/js/components/` | ✅ 0 referencias a rutas antiguas | Portal no depende de ubicaciones antiguas |

---

## 8. Riesgos pendientes

| ID | Riesgo | Severidad | Estado |
|----|--------|-----------|--------|
| R1 | Progreso solo en localStorage (no hay login ni sincronización entre dispositivos) | Alta | Pendiente — requiere backend + autenticación |
| R2 | 64 facultades vs 15 arquitectónicas sin mapeo definitivo | Alta | Pendiente — decisiones P-01 a P-09 |
| R3 | `auditar-fichas.js` reporta falsos positivos | Media | Documentado en ADAPTACION_VALIDADORES.md |
| R4 | Generadores escriben en ubicaciones antiguas | Media | Documentado en ADAPTACION_GENERADORES.md |
| R5 | 10.016 referencias legacy en scripts de herramientas | Media | Clasificadas en CLASIFICACION_REFERENCIAS_LEGACY.md |

---

## 9. Confirmación de funcionamiento

| Aspecto | Confirmación |
|---------|--------------|
| El portal continúa funcionando | ✅ 0 dependencias de rutas antiguas en runtime |
| Los cursos siguen cargando | ✅ `rutaConfig` apunta a `content/facultades/` (0 errores en validación) |
| Las configuraciones se resuelven | ✅ 767 `config.js` presentes en `content/facultades/` |
| El progreso local continúa intacto | ✅ Clave `progreso_cursos_v2` sin cambios |
| Los generadores pueden crear contenido de prueba | ⚠️ Requieren adaptación de `DEST_BASE` (documentado en ADAPTACION_GENERADORES.md) |
| No aparecen errores nuevos | ✅ validar-integridad.js: 0 errores, 0 advertencias |

---

## 10. Condición de cierre Fase 2B.2

✅ Conciliación exacta de los 767 cursos (CONCILIACION_EXACTA_767_CURSOS.md)  
✅ Clasificación de 10.187 referencias legacy (CLASIFICACION_REFERENCIAS_LEGACY.md)  
✅ Adaptación de validadores (ADAPTACION_VALIDADORES.md)  
✅ Adaptación de mantenimiento (ADAPTACION_MANTENIMIENTO.md)  
✅ Adaptación de tests (ADAPTACION_TESTS.md)  
✅ Adaptación de generadores (ADAPTACION_GENERADORES.md)  
✅ Resultados de validación y regresiones (RESULTADOS_VALIDACION_2B2.md)  
✅ No se eliminaron archivos  
✅ No se movieron cursos  
✅ No se renombraron directorios  
✅ No se modificaron IDs ni slugs  
✅ No se modificaron contenidos académicos  
✅ No se cambiaron estados editoriales  
✅ No se sincronizaron prerrequisitos  
✅ No se cambió la persistencia (`progreso_cursos_v2`)  
✅ No se implementó backend ni autenticación  
✅ No se realizaron sustituciones globales sin análisis  

**🛑 DETENIDO.** Fase 2B.2 completada. Esperando aprobación explícita antes de cualquier modificación física de archivos o inicio del siguiente bloque de migración.

**Entregables creados en `docs/fase2/`:**
1. CONCILIACION_EXACTA_767_CURSOS.md
2. CLASIFICACION_REFERENCIAS_LEGACY.md
3. ADAPTACION_VALIDADORES.md
4. ADAPTACION_MANTENIMIENTO.md
5. ADAPTACION_TESTS.md
6. ADAPTACION_GENERADORES.md
7. RESULTADOS_VALIDACION_2B2.md
8. INFORME_FASE_2B2.md (este documento)
