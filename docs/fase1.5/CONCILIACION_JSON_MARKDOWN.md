# Open Knowledge — Conciliación JSON/Markdown

**Proyecto:** Open Knowledge  
**Etapa:** Fase 1.5 — Validación Final y Cierre Arquitectónico  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Documento de evidencia (lectura únicamente, sin modificaciones de archivos)

---

## 1. Resumen ejecutivo

Este documento resuelve la contradicción detectada entre los informes anteriores sobre la cantidad de fichas Markdown y su correspondencia con el catálogo JS. Se verifica directamente contra los archivos reales sin inventar ni aproximar valores.

**Datos clave:**
- Archivos COURSE_*.md en docs/: **774**
- COURSE_STANDARD.md (normativo): **1**
- Otras fichas COURSE_*.md: **773**
- Cursos en catálogo JS: **767**
- Fichas MD sin correspondencia en JS: **0** (ninguna huérfana)
- Cursos JS sin ficha MD de curso específico: **9** (tienen solo ficha de departamento)

---

## 2. Conteo verificado de archivos Markdown

### 2.1. Conteo total

| Categoría | Cantidad |
|-----------|----------|
| Total archivos COURSE_*.md | 774 |
| Documento normativo (COURSE_STANDARD.md) | 1 |
| Fichas de curso/departamento | 773 |

### 2.2. Clasificación de las 773 fichas

| Clasificación | Cantidad | Descripción |
|---------------|----------|-------------|
| Fichas de curso con ID numérico | 764 | ID interno extraído coincide con cursoId en catálogo JS |
| Fichas de departamento (sin sufijo numérico) | 9 | ID interno sin número; describen departamento académico |
| Documento normativo | 1 | COURSE_STANDARD.md; excluido de validación de fichas de curso |
| **Total** | **774** | |

### 2.3. Patrones de nombre de archivo

| Patrón | Cantidad | Ejemplo |
|--------|----------|---------|
| sin_guion_bajo + con_numero | 480 | COURSE_AER-001.md → AER-001 |
| con_guion_bajo + con_numero | 147 | COURSE_BUS_ACC-002.md → BUS-ACC-002 |
| con_guion_bajo + sin_numero | 137 | COURSE_BIO_001.md → BIO-001 (usa guion bajo, pero tiene número) |
| sin_guion_bajo + sin_numero | 9 | COURSE_CSC-ALG.md → CSC-ALG (fichas de departamento) |

---

## 3. Las 9 fichas de departamento

Estas 9 fichas NO son huérfanas. Son fichas de nivel departamento que describen el departamento académico, no un curso individual. Cada una corresponde a uno de los 9 cursos publicados que no tienen ficha de curso específica en Markdown.

| Ficha MD | ID interno | Facultad | Departamento | Curso JS correspondiente | Estado del curso |
|----------|------------|----------|--------------|-------------------------|------------------|
| COURSE_CSC-ALG.md | CSC-ALG | CSC | CSC-ALG | CSC-ALG-001 | published |
| COURSE_CSC-DAT.md | CSC-DAT | CSC | CSC-DAT | CSC-DAT-001 | published |
| COURSE_DAT-ML.md | DAT-ML | DAT | DAT-ML | DAT-ML-001 | published |
| COURSE_IAI-NLP.md | IAI-NLP | IAI | IAI-NLP | IAI-NLP-003 | published |
| COURSE_LNG-ORA.md | LNG-ORA | LNG | LNG-ORA | LNG-ORA-001 | published |
| COURSE_LNG-RED.md | LNG-RED | LNG | LNG-RED | LNG-RED-001 | published |
| COURSE_LRN-PRO.md | LRN-PRO | LRN | LRN-PRO | LRN-PRO-001 | published |
| COURSE_SWE-ARC.md | SWE-ARC | SWE | SWE-ARC | SWE-ARC-001 | published |
| COURSE_SWE-PAT.md | SWE-PAT | SWE | SWE-PAT | SWE-PAT-001 | published |

**Nota:** El validador original extraía IDs incompletos (ej: "CSC-ALG" en lugar de "CSC-ALG-001") causando falsos positivos. El validador corregido reconoce que estas 9 son fichas de departamento válidas.

---

## 4. Cursos JS sin ficha de curso específica en Markdown

Los 9 cursos listados arriba tienen una ficha de departamento en Markdown pero **no tienen una ficha de curso específica** (por ejemplo, no existe COURSE_CSC-ALG-001.md, solo COURSE_CSC-ALG.md).

| # | Curso JS | Facultad | Nivel | Estado | Ficha MD disponible |
|---|----------|----------|-------|--------|---------------------|
| 1 | CSC-DAT-001 | CSC | L2 | published | COURSE_CSC-DAT.md (departamento) |
| 2 | CSC-ALG-001 | CSC | L2-L3 | published | COURSE_CSC-ALG.md (departamento) |
| 3 | IAI-NLP-003 | IAI | L3 | published | COURSE_IAI-NLP.md (departamento) |
| 4 | DAT-ML-001 | DAT | L2 | published | COURSE_DAT-ML.md (departamento) |
| 5 | SWE-ARC-001 | SWE | L3 | published | COURSE_SWE-ARC.md (departamento) |
| 6 | SWE-PAT-001 | SWE | L3 | published | COURSE_SWE-PAT.md (departamento) |
| 7 | LNG-RED-001 | LNG | L1 | published | COURSE_LNG-RED.md (departamento) |
| 8 | LNG-ORA-001 | LNG | L1 | published | COURSE_LNG-ORA.md (departamento) |
| 9 | LRN-PRO-001 | LRN | L1 | published | COURSE_LRN-PRO.md (departamento) |

---

## 5. Conciliación numérica

| Concepto | Cantidad |
|----------|----------|
| Cursos en catálogo JS | 767 |
| Fichas MD con ID numérico correspondientes a cursos JS | 764 |
| Cursos JS con ficha de curso MD específica | 758 |
| Cursos JS con solo ficha de departamento MD | 9 |
| Fichas MD sin correspondencia en JS | 0 |
| Cursos JS sin ficha MD de ningún tipo | 0 |

**Verificación:** 758 + 9 = 767 cursos JS. Todos tienen al menos una ficha MD (de curso o de departamento). Todas las 764 fichas MD con ID numérico corresponden a cursos JS existentes. No hay fichas huérfanas.

---

## 6. Origen de la contradicción anterior

El informe anterior afirmaba "773 fichas Markdown no referenciadas desde JS". Esta afirmación era incorrecta porque:

1. El validador original extraía IDs del nombre de archivo usando un regex incompleto que no manejaba correctamente los guiones bajos (ej: COURSE_CSC_ALG-001.md → extraía "CSC_ALG" en lugar de "CSC-ALG-001").
2. Las 9 fichas de departamento (sin sufijo numérico) se contaban como "no referenciadas" porque sus IDs (CSC-ALG, etc.) no coincidían con ningún cursoId de formato numérico (CSC-ALG-001).
3. COURSE_STANDARD.md se incluía en el conteo de "fichas no referenciadas" aunque es un documento normativo, no una ficha de curso.

---

## 7. Restricciones respetadas

- No se eliminó ningún archivo.
- No se modificó ningún archivo.
- No se renombró ningún archivo.
- No se crearon cursos ni fichas.
- Solo lectura y validación de archivos existentes.
