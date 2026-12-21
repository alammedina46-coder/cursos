# Open Knowledge — Mapa de Relaciones entre Cursos y Rutas

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se mapean las relaciones entre cursos, fichas académicas, módulos, lecciones y rutas de archivos en los 767 registros. Se identifican dos orígenes de datos con estructuras de ruta diferentes y una inconsistencia: las fichas `.md` de `docs/` no están referenciadas desde el catálogo JS.

---

## 2. Estructura de rutas por origen de datos

### 2.1. Cursos en `programacion/` (5 cursos)

| Campo | Ejemplo de valor |
|-------|------------------|
| `rutaConfig` | `content/facultades/ingenieria-de-software/cursos/SWE-BAC-001/config.js` |
| `rutaIndex` | `content/facultades/ingenieria-de-software/cursos/SWE-BAC-001/index.html` |
| `fichaAcademica` | `content/facultades/ingenieria-de-software/cursos/SWE-BAC-001/course.json` |

**Patrón:** `content/facultades/<facultad-nombre>/cursos/<CURSO_ID>/`

### 2.2. Cursos en `cursos-l0/` (136 cursos)

| Campo | Ejemplo de valor |
|-------|------------------|
| `rutaConfig` | `content/facultades/matematicas/cursos/MAT-ARI-001/config.js` |
| `rutaIndex` | `content/facultades/matematicas/cursos/MAT-ARI-001/index.html` |
| `fichaAcademica` | `content/facultades/matematicas/cursos/MAT-ARI-001/course.json` |

**Patrón:** `content/facultades/<facultad-nombre>/cursos/<CURSO_ID>/`

### 2.3. Cursos en `cursos-l1-l4/` (626 cursos)

| Campo | Ejemplo de valor |
|-------|------------------|
| `rutaConfig` | `content/facultades/ingenieria-de-software/cursos/SWE-FRO-003/config.js` |
| `rutaIndex` | `content/facultades/ingenieria-de-software/cursos/SWE-FRO-003/index.html` |
| `fichaAcademica` | `content/facultades/ingenieria-de-software/cursos/SWE-FRO-003/course.json` |

**Patrón:** `content/facultades/<facultad-nombre>/cursos/<CURSO_ID>/`

---

## 3. Relación curso → módulo → lección

720 de 767 cursos (93.9%) tienen `modulosAcademicos` con estructura anidada:

```
Curso (cursoId)
  └── Módulo (id, titulo, orden)
        └── Lección (id, titulo, archivo, orden)
```

| Métrica | Valor |
|---------|-------|
| Cursos con módulos académicos | 720 |
| Total de módulos | 3,112 |
| Total de lecciones | 11,478 |
| Módulos sin lecciones | 0 |
| Cursos sin módulos | 47 |

### Ejemplo de jerarquía (SWE-FRO-003)

```
SWE-FRO-003 (JavaScript Moderno para la Web)
  ├── M01: JavaScript ES6+
  │   ├── L001: let y const (L001.html)
  │   ├── L002: Arrow functions (L002.html)
  │   └── L003: Desestructuración (L003.html)
  └── M02: ...
```

---

## 4. Relación curso → ficha académica

| Tipo de ficha | Cantidad | Ruta de ejemplo |
|---------------|----------|-----------------|
| `.json` (referenciada desde JS) | 767 | `content/facultades/.../course.json` |
| `.md` (en docs/, no referenciada) | 773 | `docs/COURSE_MAT_ALG_001.md` |

**Inconsistencia:** Las 767 `fichaAcademica` en el catálogo JS apuntan a archivos `.json` dentro de `content/facultades/...`. Las 773 fichas `.md` en `docs/` (incluyendo `COURSE_STANDARD.md`) no están referenciadas desde el catálogo JS.

---

## 5. Relación curso → prerrequisito

| Origen | Cursos con prerreferencias | Total relaciones |
|--------|---------------------------|------------------|
| Catálogo JS | 0 | 0 |
| Fichas MD | 9 | 11 |

**Inconsistencia:** Los prerreferencias existen solo en las fichas MD, no en el catálogo JS. Ver `docs/fase1/AUDITORIA_PRERREQUISITOS.md` para detalle.

---

## 6. Mapa de facultades → departamentos → cursos

| Facultad | Departamentos | Cursos |
|----------|---------------|--------|
| BUS | BUS-GEN | 28 |
| CSC | CSC-ALG, CSC-DAT, CSC-GEN | 27 |
| IAI | IAI-GEN, IAI-NLP | 27 |
| SWE | SWE-ARC, SWE-GEN, SWE-PAT | 27 |
| MAT | MAT-GEN | 23 |
| SEC | SEC-GEN | 23 |
| DAT | DAT-GEN, DAT-ML | 20 |
| DES | DES-GEN | 19 |
| PHY | PHY-GEN | 19 |
| HLT | HLT-GEN | 16 |
| HUM | HUM-GEN | 16 |
| HSS | HSS-GEN | 15 |
| LRN | LRN-GEN, LRN-PRO | 7 |
| CHM | CHM-GEN | 7 |
| BIO | BIO-GEN | 7 |
| LNG | LNG-GEN, LNG-ORA, LNG-RED | 6 |
| (48 facultades más) | 1 departamento cada una | 10 c/u (aprox.) |

**Total:** 64 facultades, 73 departamentos, 767 cursos.

---

## 7. Rutas de archivos físicos vs catálogo

| Archivo físico | Referenciado desde catálogo JS | Estado |
|----------------|-------------------------------|--------|
| `data/catalog/cursos-l0.js` | Sí (window.CURSOS_L0) | ✅ |
| `data/catalog/cursos-l1-l4.js` | Sí (window.CURSOS_L1_L4) | ✅ |
| `data/catalog/courses.js` | Sí (window.CURSOS) | ✅ |
| `content/facultades/*/config.js` | Sí (campo `rutaConfig`) | ✅ (cuando existe) |
| `content/facultades/*/index.html` | Sí (campo `rutaIndex`) | ✅ (cuando existe) |
| `content/facultades/*/course.json` | Sí (campo `fichaAcademica`) | ✅ |
| `docs/COURSE_*.md` (773 archivos) | No | ❌ No referenciados |
| `open_knowledge_schema.sql` | No (referencia solo) | ⚠️ No conectado |

---

## 8. Recomendaciones

1. **Unificar fichas académicas:** Decidir si `course.json` (en `content/facultades/`) o `COURSE_*.md` (en `docs/`) es la fuente autoritativa de fichas académicas.
2. **Referenciar fichas MD desde JS:** O bien agregar los prerreferencias y metadatos de las fichas MD al catálogo JS, o bien dejar de usar las fichas MD como fuente de datos.
3. **Mantener patrón de rutas:** El patrón `content/facultades/<nombre>/cursos/<ID>/` es consistente en los 3 orígenes. Mantenerlo para futuras migraciones.
4. **No modificar rutas existentes:** Sin evaluar impacto en enlaces y reproductor de lecciones.
