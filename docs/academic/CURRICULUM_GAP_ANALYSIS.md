# Open Knowledge — Análisis de Vacíos Curriculares

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Este documento analiza la cobertura curricular de las facultades de Open Knowledge, identifica vacíos, cursos duplicados, y propone cursos nuevos priorizados por necesidad académica.

---

## 2. Facultades y cobertura actual

Basado en la inspección del repositorio (15 de diciembre de 2026):

### 2.1. Las 15 facultades originales (todas al 100% en especificaciones)

| Facultad | Código | Cursos especificados | Cursos integrados | Cobertura |
|----------|--------|---------------------|-------------------|-----------|
| Matemáticas | MAT | 23 | 23 | 100% |
| Ciencias de la Computación | CSC | 26 | 26 | 100% |
| Inteligencia Artificial | IAI | 29 | 29 | 100% |
| Ciencia e Ingeniería de Datos | DAT | 18 | 18 | 100% |
| Ingeniería de Software | SWE | 23 | 23 | 100% |
| Ciberseguridad | SEC | 21 | 21 | 100% |
| Física e Ingeniería | PHY/ENG | 18 | 18 | 100% |
| Química y Ciencias Naturales | CHM/BIO | 16 | 16 | 100% |
| Negocios y Economía | BUS | 30 | 28* | ~93% |
| Diseño y Creatividad | DES | 19 | 19 | 100% |
| Idiomas y Comunicación | LNG | 27 | 27 | 100% |
| Salud y Rendimiento | HLT | 16 | 16 | 100% |
| Humanidades y Ciencias Sociales | HSS | 14 | 14 | 100% |
| Aprendizaje y Desarrollo Profesional | LRN | 17 | 17 | 100% |
| **TOTAL** | — | **324** | **322** | **~99%** |

\* BUS tiene 28 cursos integrados; las especificaciones mencionan 30. 2 pueden no haberse capturado.

### 2.2. Facultades adicionales desarrolladas (rondas 2-6)

Se desarrollaron 30 facultades adicionales con 10 cursos cada una:

**Ronda 2:** LAW, EDU, ENV, ART, GOV, ARCH, LING, AGR  
**Ronda 3:** MED, ELD, PSY, DIG, CIV, ECO, EDI, MSC  
**Ronda 4:** GIS, BLC, BIF, AER, JUR, MAR, XR, ANT  
**Ronda 5:** FRE, VEN, EMP, MKT, NEG, COM, FNE, LDR  
**Ronda 6:** HOT, GAST, DEP, MOD, PEL, JOY, FLO, MEC

Total: 15 + 30 = 45 facultades, ~1,266 cursos, ~12,290+ lecciones HTML.

---

## 3. Problemas identificados en el catálogo

| Problema | Evidencia | Impacto | Prioridad |
|----------|-----------|---------|-----------|
| IDs duplicados entre cursos-l0.js y cursos-l1-l4.js | swe-fro-002, swe-tst-002, swe-bac-002, dat-ds-002, swe-fro-003 aparecen en ambos registros | Confusión en catálogo, posible renderizado duplicado | P0 |
| Faltan fichas docs/COURSE_*.md para cursos L1-L4 de BUS, HLT, HSS, HUM | 65 cursos sin ficha académica correspondiente | Los cursos no tienen metadatos académicos completos | P0 |
| Rutas fichaAcademica con guion bajo vs guion | COURSE_SEC_GEN_003.md vs COURSE_SEC_GEN-003.md | Enlaces rotos en el modal de detalle | P1 |
| BUS tiene 2 cursos faltantes (especificados 30, integrados 28) | Lectura truncada de ESPECIFICACIONES_CURSOS_RESTANTES.md después de BUS-OPS-004 | Cobertura incompleta de la facultad | P2 |
| README desactualizado | Describe solo 5 cursos de programacion/ | Nueva información no documentada | P3 |

---

## 4. Cursos duplicados o similares

| Cursos similares | Facultad | Acción propuesta |
|------------------|----------|------------------|
| SWE-FRO-002 (en L0 y L1-L4) | SWE | Unificar, mantener una sola entrada |
| SWE-TST-002 (en L0 y L1-L4) | SWE | Unificar |
| SWE-BAC-002 (en L0 y L1-L4) | SWE | Unificar |
| DAT-DS-002 (en L0 y L1-L4) | DAT | Unificar |
| SWE-FRO-003 (en L0 y L1-L4) | SWE | Unificar |

---

## 5. Vacíos curriculares detectados

### 5.1. Por facultad (originales)

| Facultad | Vacío detectado | Justificación | Prioridad |
|----------|----------------|---------------|-----------|
| MAT | Cálculo vectorial avanzado | Faltante entre Cálculo multivariable y Análisis matemático | P3 |
| CSC | Computación cuántica | Relacionado con física, área emergente | P3 |
| IAI | Gobernanza de IA | Relacionado con ética y regulación | P3 |
| DAT | DataOps | Relacionado con MLOps pero enfocado en datos | P3 |
| SWE | Testing automatizado avanzado | Ya existe TST-001, podría ampliarse | P4 |
| SEC | Seguridad en IoT | Relacionado con ciberseguridad y dispositivos | P3 |
| PHY | Astrofísica | Área no cubierta en física | P4 |
| CHM | Química computacional | Intersección química-computación | P4 |
| BIO | Bioinformática | Ya existe BIF como facultad adicional | P2 |
| BUS | Gestión de proyectos ágil | Ya existe BUS-OPS-003, podría ampliarse | P4 |
| DES | Diseño de experiencia de cliente | Relacionado con UX pero orientado a servicio | P4 |
| LNG | Traducción e interpretación | Área no cubierta en idiomas | P4 |
| HLT | Salud mental comunitaria | Relacionado con psicología, enfoque comunitario | P3 |
| HSS | Antropología aplicada | Ya existe ANT como facultad adicional | P2 |
| HUM | Literatura comparada | Ya existe Literatura en HUM | P4 |
| LRN | Diseño instruccional | Relacionado con educación, enfoque en diseño de cursos | P3 |

### 5.2. Facultades adicionales con mayor cobertura

Las 30 facultades adicionales (rondas 2-6) tienen cobertura básica de 10 cursos cada una. Se recomienda:

- **Prioridad alta:** Facultades con aplicación directa en el mercado laboral (MED, CIV, MEC, HOT, GAST, DEP).
- **Prioridad media:** Facultades especializadas (BLC, BIF, GIS, XR, JUR, MAR).
- **Prioridad baja:** Facultades temáticas de desarrollo personal (FRE, VEN, EMP, MKT, NEG, COM, FNE, LDR, TUR, MOD, PEL, JOY, FLO, LAW, EDU, ENV, ART, GOV, ARCH, LING, AGR, ELD, PSY, DIG, ECO, EDI, MSC).

---

## 6. Cursos nuevos propuestos (priorizados)

| # | Curso propuesto | Facultad | Nivel | Justificación | Prerrequisitos |
|---|----------------|----------|-------|---------------|----------------|
| 1 | Bioinformática introductoria | BIO / BIF | L1 | Vacío entre biología y computación | BIO-001, CSC-PRO-003 |
| 2 | Gestión de proyectos ágil | BUS | L2 | Ampliar BUS-OPS-003 | BUS-OPS-003 |
| 3 | Seguridad en IoT | SEC | L2 | Dispositivos conectados | SEC-GEN-001, CSC-NET-001 |
| 4 | Gobernanza y ética de IA | IAI | L3 | Regulación y responsabilidad | IAI-FOU-001 |
| 5 | Salud mental comunitaria | HLT | L2 | Enfoque comunitario | HLT-001 |
| 6 | Diseño instruccional | LRN | L2 | Diseño de cursos educativos | LRN-001 |

---

## 7. Matriz de cobertura por área temática

| Área temática | Facultades que la cubren | Cobertura | Vacío principal |
|---------------|-------------------------|-----------|-----------------|
| Matemáticas puras | MAT | Alta | Cálculo vectorial |
| Computación | CSC, SWE, IAI, DAT | Alta | Computación cuántica |
| Datos | DAT, IAI | Media | DataOps, ingeniería de datos avanzada |
| Seguridad | SEC | Alta | Seguridad IoT, blockchain |
| Ingeniería | PHY/ENG, CIV, MEC, AER | Media | Robótica avanzada |
| Ciencias naturales | CHM, BIO, ENV | Media | Química computacional |
| Salud | HLT, PSY, MED | Media | Salud mental comunitaria |
| Negocios | BUS, ECO, NEG, FNE | Media | Gestión ágil, fintech avanzado |
| Diseño | DES, ART, DIG, MOD | Alta | Diseño de servicio |
| Comunicación | LNG, COM | Media | Traducción e interpretación |
| Educación | LRN, EDU, EDI | Media | Diseño instruccional |
| Humanidades | HSS, HUM, ANT, LING | Alta | Antropología aplicada (cubierta por ANT) |
| Derecho | LAW, ELD, JUR | Media | Jurimetría avanzada (cubierta por JUR) |
| Artes | ART, MOD, PEL, JOY, FLO | Media | Artes escénicas |
| Hospitalidad | HOT, GAST, TUR | Media | Gestión hotelera avanzada |
| Tecnología emergente | GIS, BLC, BIF, XR, AER | Media | Computación cuántica aplicada |

---

## 8. Recomendaciones

1. **Corregir IDs duplicados** entre cursos-l0.js y cursos-l1-l4.js antes de cualquier expansión.
2. **Crear fichas docs/COURSE_*.md** para los 65 cursos L1-L4 de BUS, HLT, HSS, HUM que les faltan.
3. **Normalizar rutas fichaAcademica** (guion en lugar de guion bajo).
4. **Actualizar README.md** para reflejar el estado real del catálogo (~1,266 cursos, 45 facultades).
5. **Priorizar cursos nuevos** que cubran vacíos académicos verificados, no por cantidad.
6. **No inventar bibliografía** para cursos propuestos; verificar fuentes antes de publicar.

@1687@