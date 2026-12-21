# Open Knowledge — Matriz de Calidad y Completitud de Fichas

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se evalúa la calidad y completitud de las fichas académicas. Hay dos tipos de fichas:

1. **`course.json`** (767 archivos, referenciados desde el catálogo JS en `content/facultades/.../course.json`).
2. **`COURSE_*.md`** (773 archivos en `docs/`, no referenciados desde el catálogo JS).

La existencia de una ficha no garantiza la calidad de su contenido pedagógico.

---

## 2. Tipos de ficha y cobertura

| Tipo | Cantidad | Referenciada desde JS | Estado |
|------|----------|----------------------|--------|
| `course.json` | 767 | Sí (100% de cursos) | ✅ Referenciada |
| `COURSE_*.md` | 773 | No | ❌ No referenciada |
| `COURSE_STANDARD.md` | 1 | No (documento normativo) | ⚠️ Estándar |

**Total de fichas en docs/:** 773 (incluyendo `COURSE_STANDARD.md`).

---

## 3. Matriz de completitud de metadatos (catálogo JS)

Todos los 767 registros tienen los campos requeridos completos:

| Campo | Cursos con campo | % |
|-------|-----------------|---|
| `titulo` | 767 | 100% |
| `cursoId` | 767 | 100% |
| `facultad` | 767 | 100% |
| `departamento` | 767 | 100% |
| `nivel` | 767 | 100% |
| `slug` | 767 | 100% |
| `color` | 767 | 100% |
| `estadoEditorial` | 767 | 100% |
| `version` | 767 | 100% |
| `fichaAcademica` | 767 | 100% |
| `objectives` | 767 | 100% |
| `competencies` | 767 | 100% |
| `prerequisites` | 767 | 100% (pero vacío en todos) |
| `modulosAcademicos` | 720 | 93.9% |
| `rutaConfig` | Variable | — |
| `rutaIndex` | Variable | — |

**Resultado:** 0 campos requeridos vacíos en los 767 registros.

---

## 4. Calidad de fichas MD (docs/)

Se inspeccionaron 9 fichas representativas (las que antes se reportaban como "huérfanas"). Todas tienen:

| Elemento | Presente en las 9 inspeccionadas |
|----------|----------------------------------|
| ID del curso | ✅ Sí |
| Facultad | ✅ Sí |
| Departamento | ✅ Sí |
| Descripción | ✅ Sí |
| Nivel | ✅ Sí |
| Versión | ✅ Sí (1.0.0) |
| Estado editorial | ✅ Sí (draft) |
| Duración | ✅ Sí |
| Prerrequisitos | ✅ Sí |
| Objetivos de aprendizaje | ✅ Sí |
| Competencias | ✅ Sí |
| Audiencia | ✅ Sí |
| Módulos y lecciones | ✅ Sí |
| Proyecto final | ✅ Sí |
| Bibliografía | ✅ Sí |
| Checklist de publicación (13 ítems) | ✅ Sí |
| 5 tipos de evaluación | ✅ Sí |
| Control de versiones | ✅ Sí |

**Observación:** Las 9 fichas inspeccionadas tienen estructura completa de 17 campos académicos. Sin embargo, esto no se verificó para las 773 fichas MD completas.

---

## 5. Inconsistencias entre ficha MD y catálogo JS

| Inconsistencia | Descripción | Severidad |
|----------------|-------------|-----------|
| Prerreferencias vacías en JS | `prerequisites: []` en todos los 767 cursos JS, pero 9 fichas MD definen 11 prerreferencias | Alta |
| Fichas MD no referenciadas | 773 fichas `.md` en `docs/` no están en el catálogo JS | Media |
| Fichas JSON vs MD | Las `fichaAcademica` apuntan a `.json`, no a `.md` | Media |
| Checklist "13 bloques" | Algunas fichas MD mencionan "13 bloques COURSE_STANDARD" pero LESSON_STANDARD.md define 15 elementos | Baja (documentada) |

---

## 6. Clasificación de calidad académica (sistema propuesto)

| Nivel | Criterios | Cantidad estimada |
|-------|-----------|-------------------|
| **Nivel 1 - Planificado** | Tiene metadatos básicos (id, título, facultad, nivel) pero sin contenido desarrollado | 480 (draft) |
| **Nivel 2 - En desarrollo** | Tiene módulos y lecciones estructurados, pero contenido HTML incompleto | ~300 |
| **Nivel 3 - Desarrollado** | Tiene módulos, lecciones y contenido HTML completo | ~200 |
| **Nivel 4 - Publicado** | Estado `published` con todo el contenido listo | 287 |

**Nota:** Esta clasificación es estimativa basada en `estadoEditorial` y existencia de módulos. Requiere verificación individual de cada curso.

---

## 7. Limitaciones de la evaluación

1. **Existencia ≠ calidad:** Tener una ficha académica completa no significa que el contenido pedagógico sea completo o correcto.
2. **Contenido HTML no verificado:** Las 11,478 lecciones no se inspeccionaron individualmente para verificar calidad, accesibilidad o corrección.
3. **Fichas MD no validadas masivamente:** Solo se inspeccionaron 9 de 773 fichas MD.
4. **Prerreferencias inconsistentes:** Las prerreferencias están definidas en MD pero no en JS.

---

## 8. Recomendaciones

1. **No confundir existencia de ficha con calidad de contenido:** Una ficha completa no garantiza un curso completo.
2. **Verificar contenido HTML individualmente:** Las lecciones HTML requieren revisión caso por caso.
3. **Sincronizar fichas MD y JS:** Unificar la fuente de verdad de las fichas académicas.
4. **Completar prerreferencias:** Llevar las 11 prerreferencias de las fichas MD al catálogo JS.
