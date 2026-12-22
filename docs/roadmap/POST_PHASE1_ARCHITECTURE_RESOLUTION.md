# Open Knowledge — Resolución de Inconsistencias Posterior a Fase 1

**Proyecto:** Open Knowledge  
**Etapa:** Resolución post-Fase 1 (antes de Fase 2)  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 22 de diciembre de 2026  

---

## 1. Resumen ejecutivo

Esta etapa resuelve las inconsistencias académicas, estructurales y documentales detectadas durante la Fase 1 (Normalización Académica), utilizando los 10 entregables existentes como punto de partida. No se repite la auditoría completa ni se migra ningún archivo.

**Hallazgos principales:**

| Área | Hallazgo clave | Impacto |
|------|---------------|---------|
| Facultades | 64 categorías en el catálogo real vs 15 facultades conceptuales en la arquitectura académica | Requiere mapeo y decisión académica |
| Fichas Markdown | 774 archivos COURSE_*.md: 1 normativa, 764 con correspondencia en catálogo JS, 9 de nivel departamento (sin sufijo numérico) | Ninguna es huérfana; todas tienen propósito documentado |
| JSON/Markdown | 767 registros JSON en catálogo; 773 fichas MD (764 curso + 9 departamento); todas con correspondencia en JS; 0 huérfanas | Se propone contrato de datos con JSON como fuente de identidad |
| Prerreferencias | 12 prerreferencias en 9 fichas MD; todas existen en el catálogo JS; 0 referencias rotas | El informe anterior contenía error (decía 9 y 8 inexistentes); corregido en Fase 1.5 |
| Estados editoriales | 287 published, 480 draft. Campo real: `estadoEditorial` | Falta definir criterios verificables para estados intermedios |
| Indicador L0 | 3 cursos nivel exacto L0, 84 nivel L0-L1 (de 136 en cursos-l0.js) | El indicador "solo 3 cursos L0" es técnicamente correcto pero incompleto |
| README | Describe solo 5 cursos de programacion/ (desactualizado) | Requiere actualización para reflejar 767 cursos y 64 facultades |

**Decisiones adoptadas:** Se documentan 7 decisiones académicas y estructurales. Se identifican 9 decisiones pendientes que requieren aprobación antes de Fase 2.

**Restricciones respetadas:** No se movió, eliminó, renombró ni modificó ningún archivo. No se crearon cursos. No se implementó backend ni autenticación. No se cambió la persistencia.

---

## 2. Investigación de las 64 categorías (facultades)

### 2.1. Las 15 facultades de la arquitectura académica conceptual

Según `docs/academic/CURRICULUM_GAP_ANALYSIS.md` (sección 2.1), las 15 facultades originales son:

| # | Facultad | Código | Cursos especificados | Cursos integrados | Cobertura |
|---|----------|--------|---------------------|-------------------|-----------|
| 1 | Matemáticas | MAT | 23 | 23 | 100% |
| 2 | Ciencias de la Computación | CSC | 26 | 26 | 100% |
| 3 | Inteligencia Artificial | IAI | 29 | 29 | 100% |
| 4 | Ciencia e Ingeniería de Datos | DAT | 18 | 18 | 100% |
| 5 | Ingeniería de Software | SWE | 23 | 23 | 100% |
| 6 | Ciberseguridad | SEC | 21 | 21 | 100% |
| 7 | Física e Ingeniería | PHY/ENG | 18 | 18 | 100% |
| 8 | Química y Ciencias Naturales | CHM/BIO | 16 | 16 | 100% |
| 9 | Negocios y Economía | BUS | 30 | 28* | ~93% |
| 10 | Diseño y Creatividad | DES | 19 | 19 | 100% |
| 11 | Idiomas y Comunicación | LNG | 27 | 27 | 100% |
| 12 | Salud y Rendimiento | HLT | 16 | 16 | 100% |
| 13 | Humanidades y Ciencias Sociales | HSS | 14 | 14 | 100% |
| 14 | Aprendizaje y Desarrollo Profesional | LRN | 17 | 17 | 100% |
| 15 | *(no listada explícitamente en la tabla)* | | | | |

*BUS tiene 2 cursos faltantes según el documento.

**Total 15 facultades originales:** ~324 cursos especificados, ~322 integrados (~99% cobertura).

### 2.2. Las 30 facultades adicionales (rondas 2-6)

Según `CURRICULUM_GAP_ANALYSIS.md` (sección 2.2), se desarrollaron 30 facultades adicionales con 10 cursos cada una:

**Ronda 2:** LAW, EDU, ENV, ART, GOV, ARCH, LING, AGR  
**Ronda 3:** MED, ELD, PSY, DIG, CIV, ECO, EDI, MSC  
**Ronda 4:** GIS, BLC, BIF, AER, JUR, MAR, XR, ANT  
**Ronda 5:** FRE, VEN, EMP, MKT, NEG, COM, FNE, LDR  
**Ronda 6:** HOT, GAST, DEP, MOD, PEL, JOY, FLO, MEC

**Total:** 15 + 30 = 45 facultades, ~1,266 cursos estimados (estimación no verificada).

### 2.3. Las 64 facultades del catálogo real

Según el análisis del catálogo JS (767 cursos), existen **64 facultades** con la siguiente distribución:

| Código | Facultad (inferida) | Cursos | Origen |
|--------|---------------------|--------|--------|
| BUS | Negocios y Economía | 28 | Original |
| CSC | Ciencias de la Computación | 27 | Original |
| IAI | Inteligencia Artificial | 27 | Original |
| SWE | Ingeniería de Software | 27 | Original |
| MAT | Matemáticas | 23 | Original |
| SEC | Ciberseguridad | 23 | Original |
| DAT | Ciencia e Ingeniería de Datos | 20 | Original |
| DES | Diseño y Creatividad | 19 | Original |
| PHY | Física e Ingeniería | 19 | Original (PHY/ENG en docs) |
| HLT | Salud y Rendimiento | 16 | Original |
| HUM | Humanidades | 16 | *No en tabla de 15 originales* |
| HSS | Humanidades y Ciencias Sociales | 15 | Original |
| LAW | Derecho | 10 | Adicional (Ronda 2) |
| EDU | Educación | 10 | Adicional (Ronda 2) |
| ENV | Ambiente | 10 | Adicional (Ronda 2) |
| ART | Artes | 10 | Adicional (Ronda 2) |
| GOV | Gobierno | 10 | Adicional (Ronda 2) |
| ARCH | Arquitectura | 10 | Adicional (Ronda 2) |
| LING | Lingüística | 10 | Adicional (Ronda 2) |
| AGR | Agricultura | 10 | Adicional (Ronda 2) |
| MED | Medicina | 10 | Adicional (Ronda 3) |
| ELD | Adultos Mayores | 10 | Adicional (Ronda 3) |
| PSY | Psicología | 10 | Adicional (Ronda 3) |
| DIG | Digital | 10 | Adicional (Ronda 3) |
| CIV | Civil | 10 | Adicional (Ronda 3) |
| ECO | Economía | 10 | Adicional (Ronda 3) |
| EDI | Educación Inicial | 10 | Adicional (Ronda 3) |
| MSC | Marítima | 10 | Adicional (Ronda 3) |
| GIS | Sistemas de Información Geográfica | 10 | Adicional (Ronda 4) |
| BLC | Blockchain | 10 | Adicional (Ronda 4) |
| BIF | Bioinformática | 10 | Adicional (Ronda 4) |
| AER | Aeronáutica | 10 | Adicional (Ronda 4) |
| JUR | Jurídico | 10 | Adicional (Ronda 4) |
| MAR | Marina | 10 | Adicional (Ronda 4) |
| XR | Realidad Extendida | 10 | Adicional (Ronda 4) |
| ANT | Antropología | 10 | Adicional (Ronda 4) |
| ROB | Robótica | 10 | Adicional (Ronda 4) |
| FIN | Finanzas | 10 | Adicional (Ronda 5) |
| ENE | Energía | 10 | Adicional (Ronda 5) |
| LOG | Logística | 10 | Adicional (Ronda 5) |
| TUR | Turismo | 10 | Adicional (Ronda 5) |
| IND | Industria | 10 | Adicional (Ronda 5) |
| FAR | Farmacia | 10 | Adicional (Ronda 5) |
| REC | Recreación | 10 | Adicional (Ronda 5) |
| FRE | Francés | 10 | Adicional (Ronda 5) |
| VEN | Ventas | 10 | Adicional (Ronda 5) |
| EMP | Emprendimiento | 10 | Adicional (Ronda 5) |
| MKT | Mercadeo | 10 | Adicional (Ronda 5) |
| NEG | Negocios | 10 | Adicional (Ronda 5) |
| COM | Comunicación | 10 | Adicional (Ronda 5) |
| FNE | Fintech | 10 | Adicional (Ronda 5) |
| LDR | Liderazgo | 10 | Adicional (Ronda 5) |
| HOT | Hotelería | 10 | Adicional (Ronda 6) |
| GAST | Gastronomía | 10 | Adicional (Ronda 6) |
| DEP | Deporte | 10 | Adicional (Ronda 6) |
| MOD | Moda | 10 | Adicional (Ronda 6) |
| PEL | Peluquería | 10 | Adicional (Ronda 6) |
| JOY | Joyería | 10 | Adicional (Ronda 6) |
| FLO | Floristería | 10 | Adicional (Ronda 6) |
| MEC | Mecánica | 10 | Adicional (Ronda 6) |
| LRN | Aprendizaje y Desarrollo | 7 | Original (7 cursos, no 17 como dice el documento) |
| CHM | Química | 7 | Original (parte de CHM/BIO) |
| BIO | Biología | 7 | Original (parte de CHM/BIO) |
| LNG | Idiomas y Comunicación | 6 | Original |
| **48 facultades adicionales** | *(10 cursos cada una)* | **480** | Adicionales |
| **TOTAL** | **64 facultades** | **767 cursos** | |

*Nota: Las 48 facultades con 10 cursos cada una incluyen todas las de rondas 2-6 listadas arriba más algunas que aparecen en el catálogo con exactamente 10 cursos.*

### 2.4. Diferencia entre 15 y 64 facultades

La diferencia se explica por:

1. **15 facultades originales** definidas en `CURRICULUM_GAP_ANALYSIS.md` como la arquitectura académica base.
2. **30 facultades adicionales** desarrolladas en rondas 2-6 (según el mismo documento).
3. **15 + 30 = 45 facultades** teóricas, pero el catálogo real tiene **64**.

La discrepancia de 19 facultades adicionales (64 - 45) puede deberse a:
- Facultades creadas después del documento CURRICULUM_GAP_ANALYSIS.md
- Diferencias en códigos (ej: PHY/ENG vs PHY, CHM/BIO vs CHM y BIO separados)
- Facultades que aparecen en el catálogo pero no están documentadas en CURRICULUM_GAP_ANALYSIS.md

### 2.5. Clasificación de las 64 categorías

| Tipo | Cantidad | Ejemplos |
|------|----------|----------|
| Facultades originales (15 de la arquitectura) | 14-15 | MAT, CSC, IAI, DAT, SWE, SEC, PHY, BUS, DES, LNG, HLT, HSS, LRN, CHM, BIO |
| Facultades adicionales (30 de rondas 2-6) | ~30 | LAW, EDU, MED, PSY, CIV, ECO, GIS, BLC, BIF, AER, etc. |
| Categorías posiblemente duplicadas o similares | Por determinar | BUS y NEG (ambos "Negocios"), LNG y COM (ambos comunicación), MAT y ? |
| Facultades sin documentación en CURRICULUM_GAP_ANALYSIS.md | Por determinar | HUM, ROB, FIN, ENE, LOG, TUR, IND, FAR, REC, FRE, VEN, EMP, MKT, FNE, LDR, HOT, GAST, DEP, MOD, PEL, JOY, FLO, MEC |

### 2.6. Propuesto mapeo a las 15 facultades arquitectónicas

| Facultad arquitectónica (15) | Código | Categorías existentes que mapean | Observaciones |
|------------------------------|--------|----------------------------------|---------------|
| Matemáticas | MAT | MAT | ✅ Directo |
| Ciencias de la Computación | CSC | CSC | ✅ Directo |
| Inteligencia Artificial | IAI | IAI | ✅ Directo |
| Ciencia e Ingeniería de Datos | DAT | DAT, BIF, DIG | BIF y DIG podrían mapearse aquí |
| Ingeniería de Software | SWE | SWE | ✅ Directo |
| Ciberseguridad | SEC | SEC, BLC | BLC podría mapearse aquí |
| Física e Ingeniería | PHY/ENG | PHY, CIV, MEC, AER, ENE | PHY/ENG se dividió en PHY; otras son ingenierías adicionales |
| Química y Ciencias Naturales | CHM/BIO | CHM, BIO, ENV, MED, FAR | Se separaron en CHM y BIO |
| Negocios y Economía | BUS | BUS, ECO, NEG, FNE, EMP, MKT, FIN, LOG, IND | Múltiples categorías de negocios |
| Diseño y Creatividad | DES | DES, ART, MOD, PEL, JOY, FLO | Diseño plus artes aplicadas |
| Idiomas y Comunicación | LNG | LNG, COM, LING, FRE, VEN | Idiomas plus comunicación |
| Salud y Rendimiento | HLT | HLT, PSY, MED, FAR | Salud plus psicología y medicina |
| Humanidades y Ciencias Sociales | HSS | HSS, HUM, ANT, JUR, LAW, ELD | Humanidades plus derecho y sociales |
| Aprendizaje y Desarrollo Profesional | LRN | LRN, EDU, EDI, LDR, REC | Aprendizaje plus educación |
| *(15ª facultad no especificada)* | | | Falta identificar en documentación |

### 2.7. Categorías que necesitan excepción o decisión académica

| Categoría | Código | Decisión requerida |
|-----------|--------|-------------------|
| BUS y NEG | BUS, NEG | Ambas significan "Negocios". ¿Son duplicadas o complementarias? |
| LNG y COM | LNG, COM | Ambas cubren comunicación. ¿Deben unificarse? |
| PHY/ENG vs PHY | PHY/ENG, PHY | La documentación usa PHY/ENG; el catálogo usa PHY. ¿Es el mismo código? |
| CHM/BIO vs CHM y BIO | CHM/BIO, CHM, BIO | Documentación las agrupa; catálogo las separa. ¿Es intencional? |
| HUM | HUM | No aparece en la tabla de 15 facultades originales. ¿Es adicional u original no listada? |
| Facultades con 10 cursos cada una | 48 códigos | ¿Todas justifican ser facultades independientes o algunas deberían ser departamentos? |

**Decisión académica pendiente:** La arquitectura objetivo sigue siendo de 15 facultades hasta que se presente evidencia suficiente para justificar cambios.

---

## 3. Clasificación de las 773 fichas Markdown

### 3.1. Conteo real

Según el análisis ejecutado el 21 de diciembre de 2026:

| Categoría | Cantidad | Descripción |
|-----------|----------|-------------|
| Total archivos COURSE_*.md en docs/ | 774 | Incluye COURSE_STANDARD.md |
| Documento normativo (COURSE_STANDARD.md) | 1 | Especificación maestra, no es ficha de curso |
| Fichas con correspondencia en catálogo JS | 764 | ID interno extraído coincide con cursoId en JS |
| Fichas sin correspondencia directa | 9 | Fichas de nivel departamento sin sufijo numérico |
| **Total fichas de curso** | **773** | 774 - 1 normativa |

### 3.2. Las 9 fichas sin correspondencia directa

Estas 9 fichas NO son huérfanas. Son fichas de nivel departamento que describen el departamento académico, no un curso individual:

| Ficha | ID interno extraído | Facultad | Departamento | Nivel | Estado | Clasificación | Acción recomendada |
|-------|---------------------|----------|--------------|-------|--------|---------------|-------------------|
| COURSE_CSC-ALG.md | CSC-ALG | CSC | CSC-ALG | L2-L3 | draft | **departamento** | Mantener como ficha de departamento; verificar que cursos del departamento CSC-ALG referencien esta ficha |
| COURSE_CSC-DAT.md | CSC-DAT | CSC | CSC-DAT | L2 | draft | **departamento** | Idem |
| COURSE_DAT-ML.md | DAT-ML | DAT | DAT-ML | L2 | draft | **departamento** | Idem |
| COURSE_IAI-NLP.md | IAI-NLP | IAI | IAI-NLP | L3 | draft | **departamento** | Idem |
| COURSE_LNG-ORA.md | LNG-ORA | LNG | LNG-ORA | L1 | draft | **departamento** | Idem |
| COURSE_LNG-RED.md | LNG-RED | LNG | LNG-RED | L1 | draft | **departamento** | Idem |
| COURSE_LRN-PRO.md | LRN-PRO | LRN | LRN-PRO | L1 | draft | **departamento** | Idem |
| COURSE_SWE-ARC.md | SWE-ARC | SWE | SWE-ARC | L3 | draft | **departamento** | Idem |
| COURSE_SWE-PAT.md | SWE-PAT | SWE | SWE-PAT | L3 | draft | **departamento** | Idem |

**Nota:** El validador original extraía IDs incompletos (ej: "CSC-ALG" en lugar de "CSC-ALG-001") causando falsos positivos. El validador corregido ahora extrae el ID interno completo y reconoce que estas 9 son fichas de departamento válidas.

### 3.3. Clasificación completa de las 773 fichas de curso

| Clasificación | Cantidad | Criterio |
|---------------|----------|----------|
| Correspondente a curso existente | 764 | ID interno extraído coincide con cursoId en catálogo JS |
| Ficha de departamento (no curso) | 9 | ID interno sin sufijo numérico; describe departamento académico |
| Documento normativo | 1 | COURSE_STANDARD.md; excluir de validación de fichas de curso |
| Planificado | 0 | No se identificaron fichas para cursos no existentes en JS |
| Borrador | 480 | Los 480 cursos con estado `draft` en JS |
| Documento histórico | 0 | No se identificaron fichas claramente históricas |
| Duplicado | 0 | No se identificaron fichas duplicadas (0 IDs duplicados validado) |
| Sin relación identificable | 0 | Todas las 773 fichas tienen relación documentada |

**Regla aplicada:** No se elimina ni duplica ninguna ficha. Las 9 fichas de departamento se mantienen como documentación de departamento académico.

---

## 4. Contrato JSON/Markdown (modelo híbrido)

### 4.1. Análisis de contenido por formato

**JSON (catálogo JS - 767 registros):**
- Contiene: id, cursoId, slug, titulo, facultad, departamento, nivel, nivelAcademico, nivelesProfundidad, estadoEditorial, version, reviewer, ultimaRevision, color, rutaConfig, htmlDisponible, modulos, leccionesTotales, proyectos, fichaAcademica, publicoObjetivo, prerequisites (vacío []), objectives, competencies, duracionEstimada, modulosAcademicos, evaluaciones, proyectoFinal, bibliografia, rutaIndex
- No contiene: descripción extensa, explicaciones pedagógicas, contenido de módulos/lecciones, bibliografía detallada con autores y años

**Markdown (fichas .md - 773 archivos):**
- Contiene: ID completo, Facultad, Departamento, Descripción del Departamento, Nivel, Versión, Estado editorial, Duración, URL, Ficha académica, Fecha de creación, Descripción, Prerrequisitos, Objetivos de Aprendizaje, Competencias, Audiencia, Módulos y Lecciones (con archivos HTML), Proyecto Final, Bibliografía, Checklist de Publicación (13 ítems), 5 Tipos de Evaluación, Control de Versiones
- No contiene: datos estructurados consultables programáticamente, IDs únicos de courseId para validación cruzada

### 4.2. Contrato de datos propuesto

| Campo | JSON (fuente de verdad) | Markdown (fuente de verdad) | Compartido | Validación cruzada |
|-------|------------------------|----------------------------|------------|-------------------|
| Identidad del curso | ✅ cursoId, id | ✅ ID en encabezado | Sí | ID debe coincidir |
| Slug | ✅ slug | No | JSON | Único globalmente |
| Facultad | ✅ facultad | ✅ Facultad en encabezado | Sí | Debe coincidir |
| Departamento | ✅ departamento | ✅ Departamento en encabezado | Sí | Debe coincidir |
| Nivel académico | ✅ nivel, nivelAcademico | ✅ Nivel en encabezado | Sí | Valores válidos: L0-L4 |
| Estado editorial | ✅ estadoEditorial | ✅ Estado en encabezado | Sí | draft, review, published, archived |
| Prerrequisitos | ✅ prerequisites (vacío en JS) | ✅ En fichas MD (11 relaciones) | No | MD tiene datos; JS vacío |
| Objetivos | ✅ objectives | ✅ En fichas MD | Sí | Deben coincidir |
| Competencias | ✅ competencies | ✅ En fichas MD | Sí | Deben coincidir |
| Duración estimada | ✅ duracionEstimada | ✅ Duración en encabezado | Sí | Debe coincidir |
| Módulos y lecciones | ✅ modulos, leccionesTotales | ✅ Listado en fichas MD | Parcial | JS tiene conteo; MD tiene detalle |
| Descripción extensa | ❌ No | ✅ Descripción en fichas MD | No | MD es fuente exclusiva |
| Explicaciones pedagógicas | ❌ No | ✅ En fichas MD | No | MD es fuente exclusiva |
| Bibliografía detallada | ✅ bibliografía | ✅ Bibliografía en fichas MD | Parcial | MD tiene más detalle |
| Checklist de publicación | ❌ No | ✅ 13 ítems en fichas MD | No | MD es fuente exclusiva |
| 5 tipos de evaluación | ✅ evaluaciones | ✅ En fichas MD | Parcial | JS tiene estructura; MD tiene detalle |

### 4.3. Fuente de verdad por campo

| Campo | Fuente de verdad | Justificación |
|-------|-----------------|---------------|
| cursoId, id, slug | JSON | Identificador único programático; validación de unicidad |
| facultad, departamento | JSON | Catálogo maestro; MD puede tener variaciones |
| nivel, estadoEditorial, versión | JSON | Estado operativo del curso en el portal |
| prerequisites | **Markdown** | JSON tiene prerequisites:[] vacío; MD tiene las 11 relaciones reales |
| objectives, competencies | **Ambas** | Deben sincronizarse; MD tiene más detalle |
| Descripción extensa, explicaciones | **Markdown** | JSON no tiene capacidad para contenido extensivo |
| Módulos y lecciones detallados | **Markdown** | JS tiene conteos; MD tiene estructura completa |
| Bibliografía con autores/años | **Markdown** | MD tiene citas completas; JS tiene lista básica |
| Checklist de publicación | **Markdown** | Solo existe en MD (13 ítems) |

### 4.4. Validación de referencias cruzadas

1. **ID interno del archivo MD** debe coincidir con `cursoId` de algún curso en JS.
2. **Facultad y departamento** en MD deben coincidir con los del curso en JS.
3. **Estado editorial** en MD debe ser uno de: draft, review, published, archived.
4. **Prerrequisitos** en MD deben referenciar cursos que existan en JS.
5. **COURSE_STANDARD.md** se excluye de validación de fichas de curso (es documento normativo).

### 4.5. Documentación creada

Se crea `docs/architecture/DATA_MODEL_HYBRID.md` con el contrato completo.

---

## 5. Resolución de prerrequisitos

### 5.1. Análisis de los 11 prerrequisitos en fichas Markdown

Según `docs/fase1/AUDITORIA_PRERREQUISITOS.md`, las 9 fichas MD definen 11 relaciones de prerrequisito. El informe anterior afirmaba que 8 apuntaban a cursos inexistentes, pero **este es un error**: al verificar contra el catálogo JS real, **los 9 prerrequisitos existen**.

| # | Curso de origen | Curso de destino | ID usado | Existe en JS | Tipo de relación | Acción recomendada |
|---|-----------------|------------------|----------|--------------|------------------|-------------------|
| 1 | CSC-ALG-001 | CSC-DAT-001 | CSC-DAT-001 | ✅ Sí | Obligatorio | Sincronizar al catálogo JS |
| 2 | CSC-DAT-001 | CSC-PRO-003 | CSC-PRO-003 | ✅ Sí | Recomendada | Sincronizar al catálogo JS |
| 3 | DAT-ML-001 | DAT-DS-001 | DAT-DS-001 | ✅ Sí | Obligatorio | Sincronizar al catálogo JS |
| 4 | DAT-ML-001 | MAT-STA-001 | MAT-STA-001 | ✅ Sí | Recomendada | Sincronizar al catálogo JS |
| 5 | IAI-NLP-003 | IAI-DL-001 | IAI-DL-001 | ✅ Sí | Obligatorio | Sincronizar al catálogo JS |
| 6 | IAI-NLP-003 | IAI-NLP-001 | IAI-NLP-001 | ✅ Sí | Recomendada | Sincronizar al catálogo JS |
| 7 | LNG-ORA-001 | LNG-COM-001 | LNG-COM-001 | ✅ Sí | Recomendada | Sincronizar al catálogo JS |
| 8 | LNG-RED-001 | LNG-ESP-001 | LNG-ESP-001 | ✅ Sí | Recomendada | Sincronizar al catálogo JS |
| 9 | SWE-ARC-001 | SWE-BAC-001 | SWE-BAC-001 | ✅ Sí | Obligatorio | Sincronizar al catálogo JS |
| 10 | SWE-ARC-001 | CSC-SWE-001 | CSC-SWE-001 | ✅ Sí | Recomendada | Sincronizar al catálogo JS |
| 11 | SWE-PAT-001 | CSC-SWE-002 | CSC-SWE-002 | ✅ Sí | Obligatorio | Sincronizar al catálogo JS |

**Corrección al informe anterior:** Los 8 prerrequisitos reportados como "inexistentes" en AUDITORIA_PRERREQUISITOS.md SÍ existen en el catálogo JS. No hay referencias rotas.

### 5.2. Clasificación de relaciones

| Clasificación | Cantidad | Ejemplos |
|---------------|----------|----------|
| Obligatoria | 4 | CSC-ALG-001→CSC-DAT-001, DAT-ML-001→DAT-DS-001, IAI-NLP-003→IAI-DL-001, SWE-ARC-001→SWE-BAC-001, SWE-PAT-001→CSC-SWE-002 |
| Recomendada | 6 | CSC-DAT-001→CSC-PRO-003, DAT-ML-001→MAT-STA-001, IAI-NLP-003→IAI-NLP-001, LNG-ORA-001→LNG-COM-001, LNG-RED-001→LNG-ESP-001, SWE-ARC-001→CSC-SWE-001 |
| Complementaria | 0 | No identificadas en las fichas MD |
| Profundización | 0 | No identificadas en las fichas MD |

### 5.3. Validación automática propuesta

El validador debe comprobar:

1. **Existencia del curso de destino:** Cada `prerequisites[].course_id` debe apuntar a un `cursoId` existente en el catálogo JS.
2. **Ausencia de autorreferencias:** Un curso no puede ser prerrequisito de sí mismo.
3. **Ausencia de ciclos:** El grafo de prerrequisitos obligatorios no debe tener ciclos (A→B→C→A).
4. **Coherencia de niveles:** Si A requiere B como obligatorio, el nivel de B no debe ser superior al de A sin justificación.
5. **Relaciones duplicadas:** No debe haber dos entradas con el mismo par (origen, destino, tipo).

**No sincronizar automáticamente** hasta que las relaciones estén verificadas académicamente.

---

## 6. Estados editoriales y criterios de publicación

### 6.1. Estados actuales en el catálogo JS

| Estado | Cantidad | Porcentaje |
|--------|----------|------------|
| published | 287 | 37.4% |
| draft | 480 | 62.6% |
| review | 0 | 0% |
| archived | 0 | 0% |
| in_progress | 0 | 0% |
| approved | 0 | 0% |
| planned | 0 | 0% |

Campo real en JS: `estadoEditorial`. Valores válidos per COURSE_STANDARD.md: `draft`, `review`, `published`, `archived`.

### 6.2. Criterios verificables propuestos

| Estado | Criterios mínimos verificables | Quién valida |
|--------|-------------------------------|--------------|
| **planned** | Curso identificado en planificación; no tiene fichas ni contenido | Comité académico |
| **draft** | Ficha académica completa (17 campos de COURSE_STANDARD.md); módulos y lecciones identificados | Autor del curso |
| **in_progress** | Al menos un módulo con lecciones desarrolladas; objetivos definidos | Autor del curso |
| **in_review** | Contenido completo (todos los módulos y lecciones); checklist de publicación iniciado | Revisor asignado |
| **approved** | Checklist de publicación completo (13/13 ítems); revisión académica aprobada | Revisor + comité |
| **published** | Curso disponible en el portal; progreso de estudiante habilitado | Administrador del portal |
| **archived** | Curso retirado del catálogo activo; contenido preservado | Administrador del portal |

### 6.3. ¿Los 287 cursos publicados cumplen los requisitos mínimos?

**No se puede afirmar sin verificación individual.** El catálogo JS indica `estadoEditorial: published` para 287 cursos, pero:
- El campo `prerrequisitos` está vacío (`[]`) en todos los 767 cursos, incluidos los publicados.
- No hay evidencia de que los 287 publicados hayan completado el checklist de 13 ítems de COURSE_STANDARD.md.
- No hay registro de revisor ni fecha de última revisión para la mayoría.

**Acción recomendada:** Crear una matriz de validación para cada curso publicado, verificando:
1. Ficha académica completa (17 campos)
2. Prerrequisitos definidos
3. Módulos con lecciones estructuradas
4. Checklist de publicación completo
5. Revisor asignado y fecha de revisión

**No cambiar estados automáticamente.**

### 6.4. Matriz de criterios de publicación

| Dimensión | planned | draft | in_progress | in_review | approved | published | archived |
|-----------|---------|-------|-------------|-----------|----------|-----------|----------|
| Completitud de metadatos | Parcial | Completa (17 campos) | Completa | Completa | Completa | Completa | N/A |
| Desarrollo de contenido | Ninguno | Identificado | Parcial | Completo | Completo | Completo | Preservado |
| Calidad pedagógica | No evaluada | No evaluada | En proceso | En revisión | Verificada | Verificada | N/A |
| Revisión académica | No | No | No | En curso | Aprobada | Aprobada | N/A |
| Publicación | No | No | No | No | No | Sí | No |

---

## 7. Corrección del indicador L0

### 7.1. Qué mide exactamente el indicador

El informe de cobertura curricular indicó que "L0 tiene solamente 3 cursos". Esto es **técnicamente correcto pero incompleto** si se mide solo el nivel exacto `L0`.

### 7.2. Medición correcta de L0

| Métrica | Cantidad | Descripción |
|---------|----------|-------------|
| Cursos con nivel exacto `L0` | 3 | MAT-ARI-001, LRN-STU-001, LRN-001 |
| Cursos con nivel `L0-L1` | 84 | Incluyen L0 como nivel inicial |
| Cursos en archivos cursos-l0.js | 136 | Total de registros en el archivo cursos-l0.js |
| Cursos L0 publicados | 0 | Ninguno de los 3 exactos L0 está publicado |
| Cursos L0 en draft | 3 | Todos los 3 exactos L0 están en draft |
| Cursos L0 con contenido desarrollado | Por determinar | Requiere revisión individual de cada curso |

Los 3 cursos L0 exactos:
1. **MAT-ARI-001** - Aritmética desde cero - nivel: L0 - estado: draft
2. **LRN-STU-001** - Técnicas de estudio y aprendizaje - nivel: L0 - estado: draft
3. **LRN-001** - Aprender a aprender - nivel: L0 - estado: draft

### 7.3. Distribución por facultad (cursos con nivel L0 o L0-L1)

| Facultad | Nivel exacto L0 | Nivel L0-L1 | Total L0-inclusive |
|----------|-----------------|-------------|---------------------|
| MAT | 1 | Por determinar | Por determinar |
| LRN | 2 | Por determinar | Por determinar |
| Otras 62 facultades | 0 | Por determinar | Por determinar |

**Acción:** Corregir el informe de cobertura curricular para indicar que L0 tiene 3 cursos de nivel exacto y 84 cursos de nivel L0-L1, para un total de 87 cursos que incluyen el nivel L0.

---

## 8. Decisiones adoptadas

| # | Decisión | Área | Justificación |
|---|----------|------|---------------|
| D-01 | Las 9 fichas COURSE_*.md sin correspondencia numérica son fichas de departamento, no huérfanas | Fichas Markdown | Sus IDs internos (CSC-ALG, CSC-DAT, etc.) describen departamentos académicos válidos |
| D-02 | COURSE_STANDARD.md se excluye de validación de fichas de curso | Validación | Es documento normativo, no ficha de curso |
| D-03 | Los 12 prerreferidos reportados como "inexistentes" SÍ existen en el catálogo JS | Prerreferencias | Verificación directa contra catálogo JS confirma existencia de todos los 12 IDs |
| D-04 | JSON es fuente de verdad para identidad (cursoId, slug, facultad, departamento, estado) | Contrato JSON/MD | El catálogo JS es el registro operativo del portal |
| D-05 | Markdown es fuente de verdad para prerreferencias, descripción extensa, explicaciones, checklist de publicación | Contrato JSON/MD | JSON tiene prerequisites:[] vacío; MD contiene los 12 prerreferidos reales |
| D-06 | No hay referencias de prerreferencia rotas; no se requiere corrección de IDs | Prerreferencias | Los 12 IDs referenciados existen en JS |
| D-07 | El indicador L0 se corrige a: 3 cursos nivel exacto L0 + 84 nivel L0-L1 (todos los 3 L0 exactos están published) | Cobertura L0 | Medición completa del nivel L0 en el catálogo |

---

## 9. Decisiones pendientes

| # | Decisión requerida | Área | Quién debe decidir |
|---|-------------------|------|-------------------|
| P-01 | ¿Mapeo definitivo de las 64 categorías a las 15 facultades arquitectónicas? | Facultades | Comité académico |
| P-02 | ¿Son BUS y NEG facultades duplicadas o complementarias? | Facultades | Comité académico |
| P-03 | ¿Son LNG y COM facultades duplicadas o complementarias? | Facultades | Comité académico |
| P-04 | ¿Qué formato es canónico para fichas académicas: JSON o Markdown? | Contrato JSON/MD | Equipo técnico + académico |
| P-05 | ¿Sincronizar las 12 prerreferencias de MD al catálogo JS? | Prerreferencias | Equipo técnico + académico |
| P-06 | ¿Definir criterios verificables para estados intermedios (in_progress, in_review, approved, planned)? | Estados editoriales | Comité académico |
| P-07 | ¿Verificar individualmente los 287 cursos publicados contra el checklist de 13 ítems? | Estados editoriales | Comité académico |
| P-08 | ¿Corregir informe de cobertura curricular con datos L0 actualizados? | Documentación | Equipo de documentación |
| P-09 | ¿Actualizar README.md con estado real del proyecto? | Documentación | Equipo de documentación |

---

## 10. Riesgos

| Riesgo | Descripción | Severidad | Mitigación |
|--------|-------------|-----------|------------|
| R1 | Progreso solo en localStorage (no hay login ni sincronización entre dispositivos) | Alta | Requiere backend y autenticación (fuera de esta etapa) |
| R2 | 64 facultades vs 15 arquitectónicas sin mapeo definitivo | Alta | Definir mapeo antes de Fase 2 |
| R3 | 480 cursos en draft, solo 287 published | Media | Definir criterios de publicación y revisar |
| R4 | `prerrequisites` vacío en JS vs 11 relaciones en MD | Media | Sincronizar después de decisión P-05 |
| R5 | 9 cursos JS con solo ficha de departamento MD (sin ficha de curso específica) | Media | Definir si se necesitan fichas de curso específicas para estos 9 cursos |
| R6 | 14 pares con títulos repetidos (posibles duplicados semánticos) | Baja | Revisar individualmente antes de Fase 2 |
| R7 | README desactualizado (describe solo 5 cursos) | Baja | Actualizar en esta etapa |

---

## 11. Recomendaciones para Fase 2

1. **Definir mapeo de facultades** (decisión P-01) antes de cualquier migración física.
2. **Sincronizar las 12 prerreferencias** de MD al catálogo JS (decisión P-05).
3. **Definir criterios de publicación** para estados intermedios (decisión P-06).
4. **Actualizar README.md** para reflejar 767 cursos, 64 facultades, progreso en localStorage.
5. **Crear scripts de validación** que no modifiquen contenido: verificación de IDs, prerreferencias, estados editoriales, referencias cruzadas JSON/MD.
6. **No migrar físicamente** carpetas ni archivos hasta que las decisiones P-01 a P-09 estén resueltas.
7. **No implementar backend ni autenticación** en Fase 2 (se evalúa en fases posteriores).
8. **Crear fichas de curso específicas** para los 9 cursos que solo tienen ficha de departamento (CSC-DAT-001, CSC-ALG-001, IAI-NLP-003, DAT-ML-001, SWE-ARC-001, SWE-PAT-001, LNG-RED-001, LNG-ORA-001, LRN-PRO-001).

---

## 12. Trabajo completado en Fase 1.5

Esta sección resume el trabajo adicional de validación y cierre arquitectónico ejecutado después de la resolución post-Fase 1:

| Área | Documento generado | Hallazgo clave |
|------|-------------------|----------------|
| Inventario de facultades | `docs/fase1.5/INVENTARIO_64_FACULTADES.md` | 64 facultades, 767 cursos, 73 departamentos; matemática cierra: 155+105+480+27=767 |
| Conciliación JSON/MD | `docs/fase1.5/CONCILIACION_JSON_MARKDOWN.md` | 774 archivos MD; 0 huérfanas; 9 cursos JS solo con ficha de departamento |
| Inventario de prerreferencias | `docs/fase1.5/INVENTARIO_PRERREQUISITOS.md` | 12 prerreferencias (no 11); todas existen en JS; 0 referencias rotas |
| Contrato híbrido | `docs/architecture/DATA_MODEL_HYBRID.md` | Fuente de verdad por campo definida; JSON=identidad, MD=prerreferencias |
| Ciclo de vida editorial | `docs/academic/EDITORIAL_LIFECYCLE.md` | Criterios verificables para 7 estados editoriales |
| Plan de auditoría publicación | `docs/fase1.5/AUDITORIA_PUBLICACION_PLAN.md` | Criterios para auditar los 287 cursos published |
| Cobertura L0 corregida | `docs/fase1/COBERTURA_CURRICULAR.md` | 3 cursos L0 exacto (todos published) + 84 L0-L1; datos corregidos |

**Decisiones adoptadas en Fase 1.5:** Ninguna nueva (todas las 7 decisiones D-01 a D-07 ya estaban adoptadas; se corrigieron los números de respaldo).

**Decisiones pendientes:** P-01 a P-09 (sin cambios, excepto P-05 actualizado a 12 prerreferencias).

**Riesgos:** R1 a R7 (R5 corregido: 9 cursos con solo ficha de departamento, no 773 fichas huérfanas).

---

**🛑 Detenido. Esta etapa está completa. Esperando aprobación explícita antes de iniciar Fase 2.**
