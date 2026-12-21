# Open Knowledge — Lista de Inconsistencias Resueltas y Pendientes

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Inconsistencias resueltas (Fase 0 → Fase 1)

| ID | Inconsistencia | Descripción | Resolución | Estado |
|----|---------------|-------------|------------|--------|
| INC-01 | `objetivos_mesados` en DATA_MODEL.md | Nombre no seguía convención snake_case sin tildes | Renombrado a `objetivos_evaluados` | ✅ Resuelto |
| INC-02 | `ruberica` en DATA_MODEL.md | Error de escritura + tilde inconsistente con código | Renombrado a `rubrica` | ✅ Resuelto |
| INC-03 | LESSON_STANDARD.md: "13 bloques" | Mencionaba erróneamente 13 bloques COURSE_STANDARD | Nota aclaratoria: son 15 elementos generales | ✅ Resuelto |
| INC-04 | PROJECT_STRUCTURE.md v1.0 | No reflejaba estructura física ejecutada | Reescrito v1.1 con estructura real | ✅ Resuelto |
| INC-05 | Plan con estimaciones no verificadas | ~1,266 cursos y 65 fichas faltantes no verificadas | Reemplazado por cifras reales (767 cursos, 0 faltantes) | ✅ Resuelto |
| INC-06 | Validador de fichas: falsos positivos | 9 advertencias de fichas "huérfanas" que no lo eran | Validador corregido: extrae ID completo, busca por prefijo, excluye COURSE_STANDARD.md | ✅ Resuelto |

---

## 2. Inconsistencias pendientes (Fase 1)

| ID | Inconsistencia | Descripción | Severidad | Recomendación |
|----|---------------|-------------|-----------|---------------|
| INC-P1 | `prerequisites` vacío en JS | Todos los 767 cursos tienen `prerequisites: []` en JS, pero 9 fichas MD definen 11 prerreferencias | Alta | Sincronizar prerreferencias entre MD y JS |
| INC-P2 | 8 prerreferencias a cursos inexistentes | 8 de 11 prerreferencias en fichas MD apuntan a cursos que no existen en el catálogo JS | Alta | Verificar o corregir las 8 prerreferencias inexistentes |
| INC-P3 | `rúbrica` (con tilde) en código vs `rubrica` en DATA_MODEL.md | `storage.js` y `project-ui.js` usan `rúbrica` con tilde; DATA_MODEL.md usa `rubrica` sin tilde | Media | No cambiar código sin evaluar impacto; documentar inconsistencia |
| INC-P4 | Fichas MD no referenciadas | 773 fichas `.md` en `docs/` no están referenciadas desde el catálogo JS | Media | Unificar fuente de verdad (JSON vs MD) |
| INC-P5 | `fichaAcademica` apunta a `.json`, no a `.md` | Las 767 `fichaAcademica` en JS apuntan a `course.json`, no a las fichas `.md` de `docs/` | Media | Decidir formato canónico de ficha académica |
| INC-P6 | README.md desactualizado | Describe solo 5 cursos de `programacion/` | Baja | Actualizar README con los 767 cursos reales |
| INC-P7 | SOFTWARE_ARCHITECTURE.md no existía | Referenciado en plan A.11 pero no existía físicamente | Media | ✅ Creado en Fase 1 (este documento cubre la necesidad) |
| INC-P8 | Títulos repetidos (14 pares) | Cursos con mismo título pero ID y facultad diferentes | Baja | Revisar manualmente si son contenidos superpuestos |
| INC-P9 | Checklist "13 bloques" en fichas MD | Algunas fichas MD mencionan "13 bloques COURSE_STANDARD" | Baja | Ya documentado en LESSON_STANDARD.md (15 elementos) |
| INC-P10 | 64 facultades vs 15 estimadas | El plan original decía 15 facultades; la realidad es 64 | Baja | Actualizar plan de transformación |

---

## 3. Criterios de prioridad

| Prioridad | Significado |
|-----------|-------------|
| Alta | Afecta la integridad de datos o la funcionalidad del portal |
| Media | Afecta la consistencia o mantenibilidad, pero no bloquea el funcionamiento |
| Baja | Problema de documentación o cosmetico |

---

## 4. Acciones que NO se deben hacer (según condiciones de Fase 1)

- No migrar físicamente carpetas ni archivos.
- No eliminar cursos, fichas, módulos ni lecciones.
- No modificar masivamente IDs existentes.
- No implementar login, autenticación ni backend.
- No conectar bases de datos.
- No introducir dependencias nuevas sin justificación.
- No confundir la existencia de una ficha con la calidad de su contenido.
- No considerar publicado o validado un curso únicamente porque tenga metadatos completos.
