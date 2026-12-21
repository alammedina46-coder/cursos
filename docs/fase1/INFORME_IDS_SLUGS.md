# Open Knowledge — Informe de IDs, Slugs y Duplicaciones

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se auditan los identificadores (`id`, `cursoId`) y los `slugs` de los 767 registros. Resultado: **0 IDs duplicados, 0 cursoIds duplicados, 0 slugs duplicados**. Se identifican 14 pares de cursos con títulos repetidos pero IDs diferentes (posibles contenidos superpuestos, no duplicados de ID).

---

## 2. Unicidad de IDs

| Campo | Registros | Únicos | Duplicados |
|-------|-----------|--------|------------|
| `id` | 767 | 767 | 0 |
| `cursoId` | 767 | 767 | 0 |
| `slug` | 767 | 767 | 0 |

**Resultado:** Todos los identificadores son únicos globalmente entre los 3 catálogos (`cursos-l0.js`, `cursos-l1-l4.js`, `courses.js`).

---

## 3. Formato de IDs

El formato estándar de `cursoId` es `<FACULTAD>-<DEPARTAMENTO>-<NUMERO>` (ej: `MAT-ALG-001`, `SWE-BAC-001`).

Los registros de `programacion/` usan `cursoId` como `SWE-BAC-001`, `SWE-FRO-001`, `DAT-DS-001`, `SEC-APP-001`, `SEC-GEN-001`, que siguen el mismo formato.

---

## 4. Formato de slugs

Los `slugs` siguen el formato minúsculo con guiones (ej: `mat-ari-001`, `swe-bac-001`). Todos son únicos.

---

## 5. Títulos repetidos (posibles duplicados de contenido)

Se encontraron **14 pares de cursos con el mismo título pero `cursoId` y facultad diferentes**. Estos no son duplicados de ID (los IDs son distintos), pero pueden indicar contenidos superpuestos que requieren revisión manual.

| # | Título | Curso A | Facultad A | Curso B | Facultad B |
|---|--------|---------|------------|---------|------------|
| 1 | Aprender a aprender | LRN-001 | LRN | EDU-001 | EDU |
| 2 | SQL para análisis | CSC-DBS-002 | CSC | DAT-DS-008 | DAT |
| 3 | Machine learning | IAI-ML-001 | IAI | DAT-ML-001 | DAT |
| 4 | Diseño de sistemas | SWE-FUL-004 | SWE | DES-013 | DES |
| 5 | Finanzas corporativas | BUS-FIN-003 | BUS | FIN-002 | FIN |
| 6 | Análisis de inversiones | BUS-FIN-004 | BUS | FIN-004 | FIN |
| 7 | Gestión de operaciones | BUS-OPS-001 | BUS | IND-005 | IND |
| 8 | Gestión de operaciones | BUS-OPS-001 | BUS | NEG-003 | NEG |
| 9 | Edición de video | DES-017 | DES | DIG-002 | DIG |
| 10 | Relaciones internacionales | HSS-POL-002 | HSS | GOV-006 | GOV |
| 11 | Historia del arte | HUM-013 | HUM | ART-002 | ART |
| 12 | Evaluación de impacto ambiental | ENV-009 | ENV | ELD-005 | ELD |
| 13 | Finanzas conductuales | ECO-002 | ECO | FIN-009 | FIN |
| 14 | Proyecto de economía conductual integrador | ECO-008 | ECO | ECO-009 | ECO |

**Nota:** El par #14 (ECO-008 y ECO-009) está dentro de la misma facultad (ECO) y ambos son nivel L3-L4, lo que aumenta la probabilidad de contenido superpuesto.

---

## 6. Patrones de ID por facultad

| Facultad | Patrón de cursoId | Ejemplos |
|----------|-------------------|----------|
| MAT | MAT-<DEP>-<NNN> | MAT-ARI-001, MAT-ALG-001 |
| CSC | CSC-<DEP>-<NNN> | CSC-ALG-001, CSC-DAT-001 |
| SWE | SWE-<DEP>-<NNN> | SWE-BAC-001, SWE-FRO-001 |
| DAT | DAT-<DEP>-<NNN> | DAT-DS-001, DAT-ML-001 |
| SEC | SEC-<DEP>-<NNN> | SEC-APP-001, SEC-GEN-001 |
| (64 facultades) | <FAC>-<DEP>-<NNN> | Varía por facultad |

---

## 7. Recomendaciones

1. **Mantener unicidad de IDs:** No introducir nuevos cursos con `cursoId` o `id` que dupliquen existentes.
2. **Revisar títulos repetidos:** Los 14 pares con títulos repetidos deben revisarse manualmente para determinar si son contenidos duplicados o cursos legítimamente similares en distintas facultades.
3. **Estandarizar formato:** Todos los `cursoId` ya siguen el formato `<FACULTAD>-<DEPARTAMENTO>-<NUMERO>`. Mantener este estándar para nuevos cursos.
4. **No modificar IDs existentes:** Sin evaluar impacto en rutas de archivos, prerreferencias y enlaces.
