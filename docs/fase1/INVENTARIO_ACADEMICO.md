# Open Knowledge — Inventario Académico Completo

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se inventarían los 767 registros del catálogo académico. Se distribuyen entre 64 facultades y 3 orígenes de datos (`programacion/`, `cursos-l0/`, `cursos-l1-l4/`). Todos los registros tienen campos requeridos completos, versión 1.0.0, y 0 IDs duplicados.

---

## 2. Distribución por origen de datos

| Origen | Cantidad | Niveles | Descripción |
|--------|----------|---------|-------------|
| `programacion/` | 5 | L1, L2 | Cursos originales (backend, frontend, ciencia de datos, seguridad web, ciberseguridad) |
| `cursos-l0/` | 136 | L0, L0-L1 | Cursos de nivel base/fundacional |
| `cursos-l1-l4/` | 626 | L1, L1-L2, L2, L2-L3, L2-L4, L3, L3-L4, L4 | Cursos de nivel intermedio y avanzado |
| **Total** | **767** | — | — |

---

## 3. Distribución por nivel académico

| Nivel | Cantidad | Porcentaje |
|-------|----------|------------|
| L0 | 3 | 0.4% |
| L0-L1 | 84 | 10.9% |
| L1 | 79 | 10.3% |
| L1-L2 | 98 | 12.8% |
| L1-L3 | 1 | 0.1% |
| L2 | 157 | 20.5% |
| L2-L3 | 83 | 10.8% |
| L2-L4 | 1 | 0.1% |
| L3 | 118 | 15.4% |
| L3-L4 | 75 | 9.8% |
| L4 | 68 | 8.9% |
| **Total** | **767** | **100%** |

---

## 4. Distribución por estado editorial

| Estado | Cantidad | Porcentaje |
|--------|----------|------------|
| `draft` | 480 | 62.6% |
| `published` | 287 | 37.4% |
| **Total** | **767** | **100%** |

---

## 5. Distribución por versión

| Versión | Cantidad |
|---------|----------|
| `1.0.0` | 767 |
| **Total** | **767** |

Todos los cursos tienen la misma versión (1.0.0).

---

## 6. Módulos y lecciones

| Métrica | Valor |
|---------|-------|
| Cursos con `modulosAcademicos` | 720 de 767 (93.9%) |
| Cursos sin módulos | 47 de 767 (6.1%) |
| Total de módulos | 3,112 |
| Total de lecciones | 11,478 |
| Módulos sin lecciones | 0 |
| Promedio de módulos por curso (con módulos) | ~4.3 |
| Promedio de lecciones por curso | ~15.0 |

---

## 7. Fichas académicas

| Métrica | Valor |
|---------|-------|
| Cursos con `fichaAcademica` | 767 de 767 (100%) |
| Cursos sin `fichaAcademica` | 0 |
| Tipo de archivo de ficha | 100% `.json` (rutas tipo `content/facultades/.../course.json`) |
| Fichas `.md` en `docs/` no referenciadas | 773 (incluyendo `COURSE_STANDARD.md`) |

**Observación:** Todas las `fichaAcademica` en el catálogo JS apuntan a archivos `.json` dentro de `content/facultades/...`, no a las fichas `.md` de `docs/`. Las fichas `.md` de `docs/` (773 archivos) no están referenciadas desde el catálogo JS.

---

## 8. Campos requeridos (verificación)

Todos los 767 registros tienen los siguientes campos requeridos completos:

`titulo`, `cursoId`, `facultad`, `nivel`, `slug`, `departamento`, `color`, `estadoEditorial`

**Resultado:** 0 campos requeridos vacíos.

---

## 9. IDs y unicidad

| Verificación | Resultado |
|--------------|-----------|
| `id` únicos | 767 de 767 ✅ |
| `cursoId` únicos | 767 de 767 ✅ |
| IDs duplicados | 0 |
| cursoIds duplicados | 0 |
| Slugs duplicados | 0 |

---

## 10. Títulos repetidos (posibles duplicados de contenido)

Se encontraron **14 pares de cursos con el mismo título pero ID y facultad diferentes**:

| Título | Curso 1 | Curso 2 | Facultad 1 | Facultad 2 |
|--------|---------|---------|------------|------------|
| Aprender a aprender | LRN-001 | EDU-001 | LRN | EDU |
| SQL para análisis | CSC-DBS-002 | DAT-DS-008 | CSC | DAT |
| Machine learning | IAI-ML-001 | DAT-ML-001 | IAI | DAT |
| Diseño de sistemas | SWE-FUL-004 | DES-013 | SWE | DES |
| Finanzas corporativas | BUS-FIN-003 | FIN-002 | BUS | FIN |
| Análisis de inversiones | BUS-FIN-004 | FIN-004 | BUS | FIN |
| Gestión de operaciones | BUS-OPS-001 | IND-005 | BUS | IND |
| Gestión de operaciones | BUS-OPS-001 | NEG-003 | BUS | NEG |
| Edición de video | DES-017 | DIG-002 | DES | DIG |
| Relaciones internacionales | HSS-POL-002 | GOV-006 | HSS | GOV |
| Historia del arte | HUM-013 | ART-002 | HUM | ART |
| Evaluación de impacto ambiental | ENV-009 | ELD-005 | ENV | ELD |
| Finanzas conductuales | ECO-002 | FIN-009 | ECO | FIN |
| Proyecto de economía conductual integrador | ECO-008 | ECO-009 | ECO | ECO |
| Gestión de riesgos financieros | FIN-006 | FNE-007 | FIN | FNE |

**Nota:** Estos son títulos similares en distintas facultades, no necesariamente duplicados exactos. Requieren revisión manual para determinar si son contenidos superpuestos.

---

## 11. Cursos por facultad (top 10)

| Facultad | Cursos | % del total |
|----------|--------|-------------|
| BUS | 28 | 3.7% |
| CSC | 27 | 3.5% |
| IAI | 27 | 3.5% |
| SWE | 27 | 3.5% |
| MAT | 23 | 3.0% |
| SEC | 23 | 3.0% |
| DAT | 20 | 2.6% |
| DES | 19 | 2.5% |
| PHY | 19 | 2.5% |
| HLT | 16 | 2.1% |
| (54 facultades con 10 o menos cursos) | — | — |

48 de 64 facultades tienen 10 o menos cursos.
