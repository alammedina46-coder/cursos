# Open Knowledge — Análisis de Cobertura Curricular por Facultad

**Proyecto:** Open Knowledge  
**Fase:** 1.5 — Validación Final y Cierre Arquitectónico  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Entregable actualizado (datos verificados contra archivos reales)

---

## 1. Resumen ejecutivo

Se analiza la cobertura curricular de las 64 facultades existentes en el catálogo JS. Los datos se extraen directamente de los archivos `cursos-l0.js`, `cursos-l1-l4.js` y `courses.js` sin aproximaciones.

**Datos clave:**
- Total de facultades: **64**
- Total de cursos: **767**
- Cursos `published`: **287** (37.4%)
- Cursos `draft`: **480** (62.6%)
- Facultades con cursos `published`: **16** (todas las que tienen cursos)
- Facultades con cursos `draft`: **48** (las 48 con 10 cursos cada una)
- 0 cursos sin facultad, 0 IDs duplicados, 0 slugs duplicados

---

## 2. Cobertura por facultad (tabla completa con datos reales)

| Facultad | Código | Cursos | % Total | Estados (pub/draft) | Niveles |
|----------|--------|--------|---------|---------------------|---------|
| Negocios y Economía | BUS | 28 | 3.7% | 28 / 0 | L0-L1, L1, L1-L2, L2, L2-L3, L3 |
| Ciencias de la Computación | CSC | 27 | 3.5% | 27 / 0 | L0-L1, L1, L1-L2, L2, L2-L3 |
| Inteligencia Artificial | IAI | 27 | 3.5% | 27 / 0 | L0-L1, L1-L2, L2-L4, L2-L3, L3, L3-L4, L4 |
| Ingeniería de Software | SWE | 27 | 3.5% | 27 / 0 | L0-L1, L1-L2, L1, L2, L3, L2-L3 |
| Matemáticas | MAT | 23 | 3.0% | 23 / 0 | L0, L0-L1, L1-L2, L1-L3, L2-L3, L3-L4 |
| Ciberseguridad | SEC | 23 | 3.0% | 23 / 0 | L1-L2, L1, L2, L2-L3, L3 |
| Ciencia e Ingeniería de Datos | DAT | 20 | 2.6% | 20 / 0 | L1, L1-L2, L2, L2-L3, L3 |
| Diseño y Creatividad | DES | 19 | 2.5% | 19 / 0 | L0-L1, L1-L2, L2, L1, L3 |
| Física e Ingeniería | PHY | 19 | 2.5% | 19 / 0 | L0-L1, L1-L2, L1, L2, L3, L3-L4 |
| Salud y Rendimiento | HLT | 16 | 2.1% | 16 / 0 | L0-L1, L1, L2, L3 |
| Humanidades | HUM | 16 | 2.1% | 16 / 0 | L0-L1, L1, L2, L2-L3, L1-L2 |
| Humanidades y Ciencias Sociales | HSS | 15 | 2.0% | 15 / 0 | L0-L1, L1-L2, L2, L1 |
| Aprendizaje y Desarrollo | LRN | 7 | 0.9% | 7 / 0 | L0, L0-L1, L1 |
| Química | CHM | 7 | 0.9% | 7 / 0 | L0-L1, L1-L2, L2, L3 |
| Biología | BIO | 7 | 0.9% | 7 / 0 | L0-L1, L1-L2, L2, L2-L3 |
| Idiomas y Comunicación | LNG | 6 | 0.8% | 6 / 0 | L0-L1, L1 |
| (48 facultades adicionales) | — | 480 | 62.6% | 0 / 480 | Varía (todas en draft) |
| **TOTAL** | **64** | **767** | **100%** | **287 / 480** | — |

---

## 3. Distribución por rangos de tamaño

| Rango | Facultades | Cursos | % del total | Estados |
|-------|------------|--------|-------------|---------|
| Top 6 (≥20 cursos) | 6 | 155 | 20.2% | Todos published |
| Nivel intermedio (15-20 cursos) | 6 | 105 | 13.7% | Todos published |
| 10 cursos cada una | 48 | 480 | 62.6% | Todos draft |
| Menos de 10 cursos | 4 | 27 | 3.5% | Todos published |
| **Total** | **64** | **767** | **100%** | **287 pub / 480 draft** |

---

## 4. Concentración de cursos (datos corregidos)

| Grupo | Facultades | Códigos | Cursos | % del total |
|-------|------------|---------|--------|-------------|
| Top 4 | 4 | BUS, CSC, IAI, SWE | 109 | 14.2% |
| Top 6 | 6 | + MAT, SEC | 155 | 20.2% |
| Top 10 | 10 | + DAT, DES, PHY, HLT | 229 | 29.9% |
| Top 16 | 16 | + HUM, HSS, LRN, CHM, BIO, LNG | 287 | 37.4% |
| Resto | 48 | Las 48 adicionales | 480 | 62.6% |
| **Total** | **64** | — | **767** | **100%** |

**Observación:** El 62.6% de los cursos están en 48 facultades con 10 cursos cada una, todas en estado `draft`.

---

## 5. Cobertura por nivel académico

| Nivel | Cursos | % | Facultades con este nivel |
|-------|--------|---|--------------------------|
| L0 (exacto) | 3 | 0.4% | MAT (1), LRN (2) |
| L0-L1 | 84 | 10.9% | Múltiples facultades |
| L1 | 79 | 10.3% | Múltiples facultades |
| L1-L2 | 98 | 12.8% | Múltiples facultades |
| L1-L3 | 1 | 0.1% | MAT |
| L2 | 157 | 20.5% | Múltiples facultades |
| L2-L3 | 83 | 10.8% | Múltiples facultades |
| L2-L4 | 1 | 0.1% | IAI |
| L3-L4 | 75 | 9.8% | Múltiples facultades |
| L3 | 118 | 15.4% | Múltiples facultades |
| L4 | 68 | 8.9% | Múltiples facultades |
| **Total** | **767** | **100%** | — |

### 5.1. Indicador L0 (corregido)

| Métrica | Cantidad | Detalle |
|---------|----------|---------|
| Cursos con nivel exacto `L0` | 3 | MAT-ARI-001 (published), LRN-STU-001 (published), LRN-001 (published) |
| Cursos con nivel `L0-L1` | 84 | Incluyen L0 como nivel inicial |
| Total cursos que incluyen L0 | 87 | 3 exactos + 84 L0-L1 |
| Cursos L0 publicados | 3 | Los 3 cursos exactos L0 están published |
| Cursos L0 en draft | 0 | Ninguno de los 3 exactos L0 está en draft |
| Total registros en `cursos-l0.js` | 136 | Incluye cursos de nivel L0, L0-L1 y otros niveles |

**Nota importante:** El indicador anterior ("L0 tiene solo 3 cursos") es técnicamente correcto si se mide solo el nivel exacto `L0`, pero incompleto si se considera que 84 cursos más tienen nivel `L0-L1` (que incluye L0). Los 3 cursos L0 exactos están todos en estado `published`, no `draft` como se reportó anteriormente.

---

## 6. Cobertura por estado editorial

| Estado | Cursos | % | Facultades |
|--------|--------|---|------------|
| `published` | 287 | 37.4% | 16 facultades (BUS, CSC, IAI, SWE, MAT, SEC, DAT, DES, PHY, HLT, HUM, HSS, LRN, CHM, BIO, LNG) |
| `draft` | 480 | 62.6% | 48 facultades (las 48 adicionales con 10 cursos c/u) |

**Observación:** La mayoría de los cursos (62.6%) están en estado `draft`. Todas las 48 facultades adicionales tienen todos sus cursos en `draft`. Las 16 facultades originales tienen todos sus cursos en `published`.

---

## 7. Facultades por nivel de cobertura

| Tipo | Criterio | Facultades | Cursos | % |
|------|----------|------------|--------|---|
| Alta cobertura | ≥20 cursos | 6 | 155 | 20.2% |
| Cobertura media | 15-19 cursos | 6 | 105 | 13.7% |
| Baja cobertura | 10 cursos | 48 | 480 | 62.6% |
| Muy baja cobertura | <10 cursos | 4 | 27 | 3.5% |

---

## 8. Errores corregidos del informe anterior

| Campo | Valor incorrecto (informe anterior) | Valor correcto (verificado) |
|-------|-------------------------------------|------------------------------|
| Top 4 cursos | 109 | 109 ✅ (correcto) |
| Top 7 cursos | 172 | 155 (Top 6 es 155; Top 7 no es un grupo relevante) |
| Top 10 cursos | 226 | 229 |
| Resto cursos | 541 | 480 |
| Facultades baja cobertura | 52 | 48 (con 10 cursos) + 4 (con <10) = 52 total, pero 480 cursos en las 48 de 10 |
| L0 cursos | 3 (todos draft) | 3 (todos published) + 84 nivel L0-L1 |
| L0 facultades | LRN | MAT (1), LRN (2) |

---

## 9. Recomendaciones de cobertura curricular

1. **Revisar los 480 cursos en draft:** Todas las 48 facultades adicionales tienen todos sus cursos en `draft`. Requieren revisión para pasar a `published`.
2. **Reforzar nivel L0:** Solo 3 cursos tienen nivel exacto `L0`. Considerar agregar más cursos fundacionales.
3. **Equilibrar distribución:** Las 48 facultades con 10 cursos cada una podrían beneficiarse de mayor profundidad curricular.
4. **No confundir existencia de ficha con calidad:** Tener metadatos completos no implica que el contenido pedagógico esté completo.
5. **Verificar los 287 cursos published individualmente:** No hay evidencia de que todos cumplan el checklist de 13 ítems de COURSE_STANDARD.md.

---

## 10. Metodología y limitaciones

**Método:** Script de Node.js que carga los 3 catálogos JS y cuenta cursos por facultad, nivel y estado editorial.

**Archivos analizados:**
- `data/catalog/cursos-l0.js` (136 cursos)
- `data/catalog/cursos-l1-l4.js` (626 cursos)
- `data/catalog/courses.js` (5 cursos)

**Limitaciones:**
- No se verifica calidad pedagógica ni contenido académico.
- Los niveles `L0-L1`, `L2-L3`, etc. se cuentan como niveles compuestos, no como L0 o L1 individuales.
- No se distingue entre ubicación física (carpeta `cursos-l0/`) y nivel académico (campo `nivel` en JS).
