# Open Knowledge — Conciliación Exacta de 767 Cursos

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.3 — Adaptación controlada de herramientas activas  
**Tarea:** 1.1 — Conciliación de cursos  
**Versión:** 1.1.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final

---

## 1. Resumen ejecutivo

Se conciliaron exactamente los 767 cursos del catálogo JS contra las estructuras físicas. Se separaron claramente los **cursos reales** de las **fichas de departamento** (que no son cursos individuales).

**Resultado clave:** De los 767 cursos del catálogo, 753 tienen directorio físico en ambas ubicaciones (con diferencia de case). 14 cursos existen solo en `content/facultades/`. De esos 14, 9 son fichas de departamento (no cursos individuales) y 5 son cursos de `programacion/`.

---

## 2. Métricas de conciliación

| Métrica | Valor |
|---------|-------|
| Total cursos en catálogo JS | 767 |
| Cursos en `cursos-l0/` (directorios físicos) | 136 |
| Cursos en `cursos-l1-l4/` (directorios físicos) | 619 |
| Total directorios antiguos | 753 |
| Cursos en `content/facultades/` (directorios físicos) | 767 |
| En ambas ubicaciones (por ID, ignorando case) | 753 |
| Exclusivos de ubicación antigua | 0 |
| Exclusivos de ubicación nueva | 14 |
| Sin directorio físico en ninguna ubicación | 0 |

**Verificación:** 753 + 0 + 14 + 0 = 767 ✅

---

## 3. Desglose de los 14 cursos exclusivos de `content/facultades/`

De los 14 cursos que solo tienen directorio en la ubicación nueva, 9 son **fichas de departamento** (no cursos individuales) y 5 son **cursos de programacion/**.

### 3.1. Fichas de departamento (9 — NO son cursos individuales)

Estos 9 cursos del catálogo representan fichas académicas de departamento, no cursos con lecciones individuales:

| cursoId | Facultad | Tipo | ¿Es curso individual? |
|---------|----------|------|----------------------|
| CSC-DAT-001 | ingenieria-de-computacion | Ficha de departamento | No |
| CSC-ALG-001 | ingenieria-de-computacion | Ficha de departamento | No |
| IAI-NLP-003 | inteligencia-artificial | Ficha de departamento | No |
| DAT-ML-001 | ciencia-e-ingenieria-de-datos | Ficha de departamento | No |
| SWE-ARC-001 | ingenieria-de-software | Ficha de departamento | No |
| SWE-PAT-001 | ingenieria-de-software | Ficha de departamento | No |
| LNG-RED-001 | linguistica | Ficha de departamento | No |
| LNG-ORA-001 | linguistica | Ficha de departamento | No |
| LRN-PRO-001 | aprendizaje | Ficha de departamento | No |

**Total fichas de departamento: 9** (no contabilizarse como cursos individuales)

### 3.2. Cursos de programacion/ (5 — SÍ son cursos individuales)

Estos 5 cursos pertenecen al catálogo `courses.js` (programacion/) y existen únicamente en `content/facultades/`:

| cursoId | slug | Facultad | ¿En antiguo? | ¿En nuevo? | Es curso individual |
|---------|------|----------|--------------|------------|----------------------|
| SWE-BAC-001 | backend | ingenieria-de-software | No | Sí | Sí |
| SWE-FRO-001 | frontend | ingenieria-de-software | No | Sí | Sí |
| DAT-DS-001 | ciencia-datos | ciencia-e-ingenieria-de-datos | No | Sí | Sí |
| SEC-APP-001 | seguridad-web | ciberseguridad | No | Sí | Sí |
| SEC-GEN-001 | ciberseguridad | ciberseguridad | No | Sí | Sí |

**Total cursos de programacion/: 5** (todos son cursos individuales)

---

## 4. Cursos en ambas ubicaciones (753)

Estos 753 cursos tienen directorio físico en `cursos-l0/` o `cursos-l1-l4/` (nombres en minúscula) y en `content/facultades/` (nombres en MAYÚSCULA).

**Diferencia de case sistemática:**
- Ubicación antigua: slug en minúscula (ej: `mat-ari-001`, `csc-fou-001`)
- Ubicación nueva: cursoId en MAYÚSCULA (ej: `MAT-ARI-001`, `CSC-FOU-001`)

Ejemplos:
- `cursos-l0/mat-ari-001/` ↔ `content/facultades/matematicas/cursos/MAT-ARI-001/`
- `cursos-l1-l4/csc-fou-001/` ↔ `content/facultades/ingenieria-de-software/cursos/CSC-FOU-001/`

---

## 5. Resumen por tipo de entidad

| Tipo de entidad | Cantidad | ¿Es curso individual? | Contabilizarse como curso? |
|-----------------|----------|----------------------|---------------------------|
| Cursos en ambas ubicaciones | 753 | Sí | Sí |
| Cursos exclusivos de nuevo (programacion/) | 5 | Sí | Sí |
| Fichas de departamento exclusivas de nuevo | 9 | No | **No** |
| **Total cursos individuales** | **758** | | |
| Total entradas en catálogo JS | 767 | | Sí (incluye fichas de depto) |

**Nota:** El catálogo JS tiene 767 entradas, pero solo 758 son cursos individuales. Las 9 entradas restantes son fichas de departamento que no representan cursos individuales con lecciones.

---

## 6. Conclusión de la conciliación

1. **767 entradas en el catálogo JS** (incluyendo 9 fichas de departamento)
2. **758 cursos individuales** (753 en ambas ubicaciones + 5 exclusivos de nuevo)
3. **9 fichas de departamento** (exclusivas de `content/facultades/`, no son cursos individuales)
4. **0 cursos sin representación física** en `content/facultades/`
5. **0 directorios huérfanos** (sin correspondencia en el catálogo)

---

## 7. Condición de cierre Tarea 1.1

✅ Conciliación exacta de los 767 cursos completada  
✅ Separados cursos individuales (758) de fichas de departamento (9)  
✅ Identificados los 5 cursos de programacion/ con correspondencia exacta  
✅ No se realizaron modificaciones físicas

**Siguiente:** Tarea 1.2 — Clasificar las referencias legacy.
