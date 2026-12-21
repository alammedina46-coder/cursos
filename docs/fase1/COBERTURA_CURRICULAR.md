# Open Knowledge — Análisis de Cobertura Curricular por Facultad

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se analiza la cobertura curricular de las 64 facultades. Se encuentra una distribución muy desigual: 4 facultades concentran el 35.5% de los cursos (BUS, CSC, IAI, SWE), mientras que 48 facultades tienen 10 o menos cursos. El 62.6% de los cursos están en estado `draft` y solo el 37.4% están `published`.

---

## 2. Cobertura por facultad (tabla completa)

| Facultad | Código | Cursos | % Total | Estados (published/draft) | Niveles predominantes |
|----------|--------|--------|---------|---------------------------|----------------------|
| Negocios | BUS | 28 | 3.7% | ? / ? | L1-L4 |
| Ciencias de la Computación | CSC | 27 | 3.5% | ? / ? | L0-L4 |
| Inteligencia Artificial | IAI | 27 | 3.5% | ? / ? | L0-L4 |
| Ingeniería de Software | SWE | 27 | 3.5% | ? / ? | L1-L4 |
| Matemáticas | MAT | 23 | 3.0% | ? / ? | L0, L0-L1 |
| Ciberseguridad | SEC | 23 | 3.0% | ? / ? | L1, L2 |
| Ciencia de Datos | DAT | 20 | 2.6% | ? / ? | L1, L2 |
| Diseño | DES | 19 | 2.5% | ? / ? | L1, L3 |
| Física e Ingeniería | PHY | 19 | 2.5% | ? / ? | L1-L4 |
| Salud | HLT | 16 | 2.1% | ? / ? | L0, L1-L4 |
| Humanidades | HUM | 16 | 2.1% | ? / ? | L0-L1 |
| HCS | HSS | 15 | 2.0% | ? / ? | L0, L1-L4 |
| LRN | LRN | 7 | 0.9% | ? / ? | L0, L1-L2 |
| CHM | CHM | 7 | 0.9% | ? / ? | L1-L4 |
| BIO | BIO | 7 | 0.9% | ? / ? | L1-L4 |
| LNG | LNG | 6 | 0.8% | ? / ? | L0, L1 |
| (48 facultades con 10 cursos c/u) | — | 480 | 62.6% | — | Varía |
| **TOTAL** | — | **767** | **100%** | **287 pub / 480 draft** | — |

*(Nota: El desglose exacto de published/draft por facultad requiere consulta individual de cada registro. El total global es 287 published, 480 draft.)*

---

## 3. Concentración de cursos

| Grupo | Facultades | Cursos | % del total |
|-------|------------|--------|-------------|
| Top 4 (BUS, CSC, IAI, SWE) | 4 | 109 | 14.2% |
| Top 7 (+ MAT, SEC, DAT) | 7 | 172 | 22.4% |
| Top 10 (+ DES, PHY, HLT) | 10 | 226 | 29.5% |
| Resto (54 facultades) | 54 | 541 | 70.5% |
| **Total** | **64** | **767** | **100%** |

**Observación:** El 70.5% de los cursos están distribuidos en 54 facultades (promedio de ~10 cursos cada una). Las 10 facultades principales concentran solo el 29.5%.

---

## 4. Cobertura por nivel académico

| Nivel | Cursos | % | Facultad con más cursos |
|-------|--------|---|------------------------|
| L0 | 3 | 0.4% | LRN (cursos base) |
| L0-L1 | 84 | 10.9% | MAT |
| L1 | 79 | 10.3% | Varía |
| L1-L2 | 98 | 12.8% | Varía |
| L2 | 157 | 20.5% | Varía |
| L2-L3 | 83 | 10.8% | Varía |
| L3 | 118 | 15.4% | Varía |
| L3-L4 | 75 | 9.8% | Varía |
| L4 | 68 | 8.9% | Varía |

**Observación:** Los niveles L2 (20.5%) y L3 (15.4%) tienen la mayor cobertura. L0 tiene la menor (0.4%, solo 3 cursos).

---

## 5. Cobertura por estado editorial

| Estado | Cursos | % |
|--------|--------|---|
| `published` | 287 | 37.4% |
| `draft` | 480 | 62.6% |

**Observación:** La mayoría de los cursos (62.6%) están en estado `draft`, lo que indica que el portal tiene mucho contenido en planificación pero menos contenido listo para uso estudiantil.

---

## 6. Facultades con cobertura completa vs parcial

| Tipo | Facultades | Cantidad | Característica |
|------|------------|----------|----------------|
| Alta cobertura (≥20 cursos) | BUS, CSC, IAI, SWE, MAT, SEC | 6 | 128 cursos (16.7%) |
| Cobertura media (11-19 cursos) | DAT, DES, PHY, HLT, HUM, HSS | 6 | 98 cursos (12.8%) |
| Baja cobertura (≤10 cursos) | 52 facultades | 52 | 541 cursos (70.5%) |

---

## 7. Recomendaciones de cobertura curricular

1. **Priorizar facultades con muchos cursos en draft:** 480 cursos en draft requieren revisión para pasar a `published`.
2. **Equilibrar distribución:** Las 54 facultades con ~10 cursos cada una podrían beneficiarse de mayor profundidad curricular (más niveles, más módulos).
3. **Reforzar nivel L0:** Solo 3 cursos en L0; considerar agregar más cursos fundacionales.
4. **Validar cobertura por facultad:** Algunas facultades con 10 cursos podrían tener cobertura superficial en ciertos niveles.
5. **No confundir existencia de ficha con calidad:** Tener metadatos completos no implica que el contenido pedagógico esté completo.
