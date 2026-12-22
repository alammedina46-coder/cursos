# Open Knowledge — Conciliación Exacta de 767 Cursos

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 1 — Conciliación exacta de cursos  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se conciliaron exactamente los 767 cursos del catálogo JS contra las estructuras físicas en `cursos-l0/`, `cursos-l1-l4/` y `content/facultades/`.

**Resultado:** Los 767 cursos del catálogo tienen representación física en `content/facultades/`. 753 cursos existen en ambas ubicaciones (con diferencia de case en nombres de directorio). 14 cursos existen solo en `content/facultades/` (9 fichas de departamento + 5 cursos de programacion/). 0 cursos están exclusivamente en ubicación antigua. 0 cursos carecen de directorio físico.

---

## 2. Métricas de conciliación

| Métrica | Valor |
|---------|-------|
| Total cursos en catálogo JS | 767 |
| Cursos en `cursos-l0/` | 136 |
| Cursos en `cursos-l1-l4/` | 619 |
| Total directorios antiguos | 753 |
| Cursos en `content/facultades/` | 767 |
| En ambas ubicaciones (por ID, ignorando case) | 753 |
| Exclusivo de ubicación antigua | 0 |
| Exclusivo de ubicación nueva | 14 |
| Sin directorio físico en ninguna ubicación | 0 |
| Directorios antiguos no en catálogo | 0 |
| Directorios nuevos no en catálogo | 0 |

**Verificación:** 753 + 0 + 14 + 0 = 767 ✅

---

## 3. Clasificacion detallada

### 3.1. Presentes en ambas ubicaciones (753 cursos)

Estos 753 cursos tienen directorio físico en `cursos-l0/` o `cursos-l1-l4/` (nombres en minúscula) y en `content/facultades/` (nombres en MAYÚSCULA). La diferencia de case es sistemática: antiguo usa `slug` en minúscula, nuevo usa `cursoId` en MAYÚSCULA.

Ejemplos:
- `cursos-l0/mat-ari-001/` ↔ `content/facultades/matematicas/cursos/MAT-ARI-001/`
- `cursos-l1-l4/csc-fou-001/` ↔ `content/facultades/ingenieria-de-software/cursos/CSC-FOU-001/`
- `cursos-l0/agr-001/` ↔ `content/facultades/agricultura-y-ciencias-alimentarias/cursos/AGR-001/`

### 3.2. Exclusivos de ubicación nueva (14 cursos)

Estos 14 cursos tienen directorio físico solo en `content/facultades/`. No tienen equivalente en `cursos-l0/` ni `cursos-l1-l4/`.

#### 3.2.1. Fichas de departamento (9 cursos)

| cursoId | Facultad | Observación |
|---------|----------|-------------|
| CSC-DAT-001 | ingenieria-de-computacion | Ficha de departamento CSC-DAT |
| CSC-ALG-001 | ingenieria-de-computacion | Ficha de departamento CSC-ALG |
| IAI-NLP-003 | inteligencia-artificial | Ficha de departamento IAI-NLP |
| DAT-ML-001 | ciencia-e-ingenieria-de-datos | Ficha de departamento DAT-ML |
| SWE-ARC-001 | ingenieria-de-software | Ficha de departamento SWE-ARC |
| SWE-PAT-001 | ingenieria-de-software | Ficha de departamento SWE-PAT |
| LNG-RED-001 | linguistica | Ficha de departamento LNG-RED |
| LNG-ORA-001 | linguistica | Ficha de departamento LNG-ORA |
| LRN-PRO-001 | aprendizaje | Ficha de departamento LRN-PRO |

Estos 9 cursos pertenecen al catálogo `cursos-l1-l4.js` pero nunca tuvieron directorio físico en la ubicación antigua. Existen únicamente en `content/facultades/`.

#### 3.2.2. Cursos de programacion/ (5 cursos)

| cursoId | Facultad | Observación |
|---------|----------|-------------|
| SWE-BAC-001 | ingenieria-de-software | Backend |
| SWE-FRO-001 | ingenieria-de-software | Frontend |
| DAT-DS-001 | ciencia-e-ingenieria-de-datos | Ciencia de datos |
| SEC-APP-001 | ciberseguridad | Seguridad aplicada |
| SEC-GEN-001 | ciberseguridad | Seguridad general |

Estos 5 cursos pertenecen al catálogo `courses.js` (programacion/) y existen únicamente en `content/facultades/`.

### 3.3. Exclusivos de ubicación antigua (0 cursos)

Ningún curso tiene directorio físico solo en `cursos-l0/` o `cursos-l1-l4/`. Todos los directorios antiguos tienen correspondencia en `content/facultades/`.

### 3.4. Sin directorio físico (0 cursos)

Todos los 767 cursos del catálogo JS tienen representación física en `content/facultades/`.

### 3.5. Cursos de programacion/

Los 5 cursos de `courses.js` (programacion/) están todos en `content/facultades/` y ninguno en la ubicación antigua:

| cursoId | slug | en antiguo | en nuevo |
|---------|------|------------|----------|
| SWE-BAC-001 | backend | No | Sí |
| SWE-FRO-001 | frontend | No | Sí |
| DAT-DS-001 | ciencia-datos | No | Sí |
| SEC-APP-001 | seguridad-web | No | Sí |
| SEC-GEN-001 | ciberseguridad | No | Sí |

---

## 4. Diferencia de case en nombres de directorio

Todos los 753 cursos presentes en ambas ubicaciones tienen nombres de directorio que difieren en case:

| Ubicación | Formato | Ejemplo |
|-----------|---------|---------|
| `cursos-l0/` / `cursos-l1-l4/` | minúscula (slug) | `mat-ari-001`, `csc-fou-001` |
| `content/facultades/` | MAYÚSCULA (cursoId) | `MAT-ARI-001`, `CSC-FOU-001` |

Esta diferencia es sistemática y no representa inconsistencia: el catálogo JS almacena ambos valores (`id` en minúscula, `cursoId` en MAYÚSCULA) y `rutaConfig` apunta siempre a `content/facultades/` con el cursoId en MAYÚSCULA.

---

## 5. Cursos L1-L4 sin directorio antiguo (9 cursos)

De los 626 cursos L1-L4 en el catálogo, 9 no tienen directorio físico en `cursos-l1-l4/`. Todos existen en `content/facultades/`:

| cursoId | en `content/facultades/` |
|---------|--------------------------|
| CSC-DAT-001 | Sí |
| CSC-ALG-001 | Sí |
| IAI-NLP-003 | Sí |
| DAT-ML-001 | Sí |
| SWE-ARC-001 | Sí |
| SWE-PAT-001 | Sí |
| LNG-RED-001 | Sí |
| LNG-ORA-001 | Sí |
| LRN-PRO-001 | Sí |

Estos son los mismos 9 cursos de fichas de departamento listados en la sección 3.2.1.

---

## 6. Conclusión de la conciliación

1. **`content/facultades/` contiene todos los 767 cursos** del catálogo JS. Es la única ubicación física completa.
2. **Las ubicaciones antiguas contienen 753 de los 767 cursos** (faltan los 14 cursos exclusivos de nuevo).
3. **No hay cursos sin representación física** en `content/facultades/`.
4. **No hay directorios huérfanos** (sin correspondencia en el catálogo) en ninguna ubicación.
5. **La diferencia de case (minúscula vs MAYÚSCULA)** es sistemática y documentada.
6. **La fuente canónica es `content/facultades/`** — contiene todos los cursos, incluye `course.json` en cada uno, y es referenciada por `rutaConfig` en el catálogo JS.

---

## 7. Archivo de soporte

El detalle completo de los 767 cursos con su clasificación está en el reporte JSON generado durante el análisis (archivo temporal, ya eliminado).

---

## 8. Condición de cierre Tarea 1

✅ Conciliación exacta de los 767 cursos completada.  
✅ Clasificados en: presentes en ambas (753), exclusivos de nuevo (14), exclusivos de antiguo (0), sin directorio (0).  
✅ Identificados individualmente los 14 cursos exclusivos de `content/facultades/`.  
✅ No se realizaron eliminaciones ni cambios de contenido.

**Siguiente:** Tarea 2 — Clasificar las 10.016 referencias legacy.
