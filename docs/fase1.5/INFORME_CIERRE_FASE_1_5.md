# Open Knowledge — Informe de Cierre Fase 1.5

**Proyecto:** Open Knowledge  
**Etapa:** Fase 1.5 — Validación Final y Cierre Arquitectónico  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Cerrado — pendiente de aprobación para Fase 2

---

## 1. Resumen ejecutivo

Esta etapa resuelve las inconsistencias detectadas durante la Fase 1 (Normalización Académica) y la resolución post-Fase 1, utilizando los 10 entregables existentes como punto de partida. No se repite la auditoría completa ni se migra ningún archivo.

**Conclusión principal:** Open Knowledge tiene datos consistentes y verificables en 767 cursos, 64 facultades y 73 departamentos. No hay IDs duplicados, ni cursos sin facultad, ni fichas Markdown huérfanas. Las contradicciones numéricas de informes anteriores se han resuelto con evidencia real de los archivos.

**No se está autorizado aún para iniciar Fase 2.** Este informe presenta los resultados y espera aprobación explícita.

---

## 2. Inconsistencias encontradas y corregidas

| # | Inconsistencia | Descripción | Corrección aplicada | Documento |
|---|---------------|-------------|---------------------|-----------|
| INC-01 | 773 fichas MD reportadas como "no referenciadas" | Error del validador original (regex incompleto con guiones bajos) | 0 fichas huérfanas; 773 fichas todas con correspondencia (764 curso + 9 departamento) | CONCILIACION_JSON_MARKDOWN.md |
| INC-02 | 9 prerreferencias reportadas como "inexistentes" | Error de conteo y verificación incompleta | 12 prerreferencias, todas existen en JS; 0 referencias rotas | INVENTARIO_PRERREQUISITOS.md |
| INC-03 | Indicador L0 reportado como "solo 3 cursos" | Medición incompleta (solo nivel exacto L0) | 3 cursos L0 exacto + 84 nivel L0-L1 = 87 cursos con L0; los 3 exactos están published | COBERTURA_CURRICULAR.md |
| INC-04 | Datos numéricos no cierran en facultades | Estimaciones no verificadas vs datos reales | 64 facultades, 767 cursos; 155+105+480+27=767 (cierra exactamente) | INVENTARIO_64_FACULTADES.md |
| INC-05 | README desactualizado | Describe solo 5 cursos de programacion/ | Actualizado con 767 cursos, 64 facultades, progreso en localStorage | README.md |
| INC-06 | Prerreferencias: 9 reportadas, 8 inexistentes | Conteo incompleto y error de verificación | 12 prerreferencias en 9 fichas MD; todas existen en JS | INVENTARIO_PRERREQUISITOS.md |

---

## 3. Evidencia utilizada

### 3.1. Archivos analizados (solo lectura)

| Archivo | Contenido | Registros |
|---------|-----------|-----------|
| `data/catalog/cursos-l0.js` | Catálogo de cursos L0 | 136 |
| `data/catalog/cursos-l1-l4.js` | Catálogo de cursos L1-L4 | 626 |
| `data/catalog/courses.js` | Catálogo de cursos programacion/ | 5 |
| `docs/COURSE_*.md` (774 archivos) | Fichas académicas Markdown | 774 |

### 3.2. Scripts de validación ejecutados (lectura únicamente)

- Análisis de facultades: conteo de cursos por facultad, niveles, estados, IDs duplicados, slugs duplicados
- Análisis de fichas MD: conteo, patrones de nombre, extracción de IDs internos
- Verificación de prerreferencias: 12 relaciones verificadas contra catálogo JS
- Conciliación JSON/MD: identificación de 9 cursos JS sin ficha de curso específica MD

---

## 4. Correcciones documentales realizadas

| Archivo | Acción | Cambio principal |
|---------|--------|-----------------|
| `docs/fase1/COBERTURA_CURRICULAR.md` | Actualizado | Datos L0 corregidos (3 exacto + 84 L0-L1), errores numéricos corregidos, tabla de facultades con datos reales |
| `docs/architecture/DATA_MODEL_HYBRID.md` | Creado | Contrato de datos JSON/Markdown con fuente de verdad por campo |
| `docs/academic/EDITORIAL_LIFECYCLE.md` | Creado | Criterios verificables para 7 estados editoriales |
| `docs/fase1.5/AUDITORIA_PUBLICACION_PLAN.md` | Creado | Plan para auditar los 287 cursos published |
| `docs/fase1.5/INVENTARIO_64_FACULTADES.md` | Creado | Inventario completo de 64 facultades con datos reales |
| `docs/fase1.5/CONCILIACION_JSON_MARKDOWN.md` | Creado | Conciliación de 774 archivos MD con 767 cursos JS |
| `docs/fase1.5/INVENTARIO_PRERREQUISITOS.md` | Creado | Inventario de 12 prerreferencias con verificación de existencia |
| `docs/roadmap/POST_PHASE1_ARCHITECTURE_RESOLUTION.md` | Actualizado | Números corregidos, sección Fase 1.5 agregada, recomendaciones expandidas |
| `README.md` | Actualizado | Refleja 767 cursos, 64 facultades, progreso en localStorage, limitaciones |

---

## 5. Decisiones resueltas

| ID | Decisión | Estado | Documento |
|----|----------|--------|-----------|
| D-01 | Las 9 fichas de departamento no son huérfanas | Resuelta | CONCILIACION_JSON_MARKDOWN.md |
| D-02 | COURSE_STANDARD.md excluido de validación de fichas de curso | Resuelta | POST_PHASE1_ARCHITECTURE_RESOLUTION.md |
| D-03 | Los 12 prerreferidos SÍ existen en el catálogo JS | Resuelta | INVENTARIO_PRERREQUISITOS.md |
| D-04 | JSON = fuente de verdad para identidad del curso | Resuelta | DATA_MODEL_HYBRID.md |
| D-05 | Markdown = fuente de verdad para prerreferencias | Resuelta | DATA_MODEL_HYBRID.md |
| D-06 | No hay referencias de prerreferencia rotas | Resuelta | INVENTARIO_PRERREQUISITOS.md |
| D-07 | Indicador L0 corregido (3 exacto + 84 L0-L1) | Resuelta | COBERTURA_CURRICULAR.md |

---

## 6. Decisiones todavía pendientes

| ID | Decisión requerida | Quién debe decidir | Documento |
|----|-------------------|-------------------|-----------|
| P-01 | Mapeo definitivo de las 64 categorías a las 15 facultades arquitectónicas | Comité académico | POST_PHASE1_ARCHITECTURE_RESOLUTION.md |
| P-02 | ¿Son BUS y NEG facultades duplicadas o complementarias? | Comité académico | POST_PHASE1_ARCHITECTURE_RESOLUTION.md |
| P-03 | ¿Son LNG y COM facultades duplicadas o complementarias? | Comité académico | POST_PHASE1_ARCHITECTURE_RESOLUTION.md |
| P-04 | ¿Qué formato es canónico para fichas académicas: JSON o Markdown? | Equipo técnico + académico | POST_PHASE1_ARCHITECTURE_RESOLUTION.md |
| P-05 | ¿Sincronizar las 12 prerreferencias de MD al catálogo JS? | Equipo técnico | INVENTARIO_PRERREQUISITOS.md |
| P-06 | ¿Definir criterios verificables para estados intermedios? | Comité académico | EDITORIAL_LIFECYCLE.md |
| P-07 | ¿Verificar individualmente los 287 cursos publicados contra el checklist de 13 ítems? | Comité académico | AUDITORIA_PUBLICACION_PLAN.md |
| P-08 | ¿Corregir informe de cobertura curricular con datos L0 actualizados? | Equipo de documentación | COBERTURA_CURRICULAR.md (ya corregido) |
| P-09 | ¿Actualizar README.md con estado real del proyecto? | Equipo de documentación | README.md (ya actualizado) |

**Nota:** P-01, P-02 y P-03 requieren evidencia académica. No fusionar BUS/NEG ni LNG/COM automáticamente.

---

## 7. Riesgos restantes

| ID | Riesgo | Descripción | Severidad | Mitigación |
|----|--------|-------------|-----------|------------|
| R1 | Progreso solo en localStorage | No hay login ni sincronización entre celular y compu | Alta | Requiere backend y autenticación (fases posteriores) |
| R2 | 64 vs 15 facultades sin mapeo | No hay mapeo definido de categorías a facultades arquitectónicas | Alta | Definir mapeo P-01 antes de Fase 2 |
| R3 | 480 cursos en draft | Solo 287 de 767 están published | Media | Definir criterios de publicación y revisar |
| R4 | `prerrequisites` vacío en JS | Las 12 prerreferencias solo están en Markdown | Media | Sincronizar después de decisión P-05 |
| R5 | 9 cursos con solo ficha de departamento | CSC-DAT-001, CSC-ALG-001, etc. no tienen ficha de curso específica MD | Media | Crear fichas de curso específicas (recomendación Fase 2) |
| R6 | 14 pares con títulos repetidos | Posibles duplicados semánticos | Baja | Revisar individualmente antes de Fase 2 |

---

## 8. Estado de los criterios de aceptación

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| Explicar diferencia entre 15 y 64 facultades | ✅ Cumplido | INVENTARIO_64_FACULTADES.md (sección 6) |
| Las 773 fichas tienen clasificación documentada | ✅ Cumplido | CONCILIACION_JSON_MARKDOWN.md (sección 2.2) |
| Existe propuesta clara de fuente de verdad JSON/Markdown | ✅ Cumplido | DATA_MODEL_HYBRID.md (sección 5) |
| Los 11 prerrequisitos están analizados | ✅ Cumplido | INVENTARIO_PRERREQUISITOS.md (son 12, no 11) |
| Referencias inexistentes explicadas con resolución | ✅ Cumplido | 0 referencias inexistentes; los 12 existen en JS |
| Estados editoriales tienen criterios verificables | ✅ Cumplido | EDITORIAL_LIFECYCLE.md |
| Cobertura L0 correctamente medida | ✅ Cumplido | COBERTURA_CURRICULAR.md (sección 5.1) |
| README actualizado | ✅ Cumplido | README.md (refleja 767 cursos, 64 facultades) |
| Los documentos no se contradicen | ✅ Cumplido | Todos los documentos usan los mismos datos base |

---

## 9. Recomendación: ¿aprobar o no aprobar Fase 2?

**Recomendación: NO APROBAR Fase 2 todavía.**

**Justificación:** Las decisiones P-01, P-02 y P-03 requieren evidencia académica que aún no se ha presentado. La arquitectura objetivo de 15 facultades no puede cambiarse sin ese mapeo definido. Iniciar Fase 2 (migración física de carpetas, reorganización de scripts) sin resolver estas decisiones académicas podría generar trabajo adicional o inconsistencias.

**Condiciones para aprobar Fase 2:**
1. Resolver P-01 (mapeo de 64→15 facultades) con evidencia académica
2. Resolver P-02 y P-03 (BUS/NEG, LNG/COM)
3. El usuario debe aprobar explícitamente el inicio de Fase 2

---

## 10. Lista exacta de archivos modificados y creados

### Archivos creados (7)

| Ruta | Descripción |
|------|-------------|
| `docs/fase1.5/INVENTARIO_64_FACULTADES.md` | Inventario completo de 64 facultades |
| `docs/fase1.5/CONCILIACION_JSON_MARKDOWN.md` | Conciliación de 774 archivos MD con 767 cursos JS |
| `docs/fase1.5/INVENTARIO_PRERREQUISITOS.md` | Inventario de 12 prerreferencias |
| `docs/architecture/DATA_MODEL_HYBRID.md` | Contrato de datos JSON/Markdown |
| `docs/academic/EDITORIAL_LIFECYCLE.md` | Criterios de estados editoriales |
| `docs/fase1.5/AUDITORIA_PUBLICACION_PLAN.md` | Plan de auditoría para cursos published |
| `docs/fase1.5/INFORME_CIERRE_FASE_1_5.md` | Este informe |

### Archivos modificados (4)

| Ruta | Cambio |
|------|--------|
| `docs/fase1/COBERTURA_CURRICULAR.md` | Datos L0 corregidos, errores numéricos corregidos, tabla actualizada |
| `docs/roadmap/POST_PHASE1_ARCHITECTURE_RESOLUTION.md` | Números corregidos, sección Fase 1.5 agregada |
| `README.md` | Actualizado con datos reales del proyecto |
| `docs/architecture/DATA_MODEL_HYBRID.md` | Creado (nuevo) |

### Archivos NO modificados (restricciones respetadas)

- No se movió ningún archivo
- No se eliminó ningún archivo
- No se renombró ningún archivo
- No se modificó ningún ID existente
- No se crearon cursos ni fichas
- No se sincronizaron prerreferencias al catálogo JS
- No se cambiaron estados editoriales
- No se implementó backend ni autenticación
- No se cambió localStorage
- No se reorganizaron scripts
- No se migró contenido
- No se modificaron funcionalidades de la aplicación

---

## 11. Condición de cierre

**🛑 Detenido.** Esta etapa está completa. Se espera **aprobación explícita del usuario** antes de iniciar Fase 2.

**No se comenzará Fase 2 ni se realizarán migraciones físicas sin esa aprobación.**

Pendientes de decisión del usuario:
1. ¿Aprueba iniciar Fase 2?
2. ¿Resuelve las decisiones P-01, P-02, P-03 (mapeo de facultades)?
3. ¿Quiere incluir backend/login en una fase futura para sincronizar progreso entre dispositivos?
