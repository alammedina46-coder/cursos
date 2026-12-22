# Open Knowledge — Inventario de Prerreferencias

**Proyecto:** Open Knowledge  
**Etapa:** Fase 1.5 — Validación Final y Cierre Arquitectónico  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Documento de evidencia (lectura únicamente, sin modificaciones de archivos)

---

## 1. Resumen ejecutivo

Este documento presenta el inventario estructurado de las 12 prerreferencias encontradas en las fichas Markdown de Open Knowledge. Se verifica directamente contra el catálogo JS que todos los cursos de destino existen. No se sincronizan las relaciones al catálogo JS en esta etapa.

**Datos clave:**
- Total de relaciones documentadas en Markdown: **12**
- Fichas Markdown con sección de prerreferencias: **9**
- Cursos de destino que existen en JS: **12/12** (100%)
- Cursos de destino que NO existen en JS: **0**
- Autorreferencias: **0**
- Ciclos detectados: **0**

---

## 2. Inventario completo de prerreferencias

| # | Curso de origen | Facultad origen | Curso de destino | Facultad destino | ID usado | Tipo | Existe en JS | Ficha MD |
|---|-----------------|-----------------|------------------|------------------|----------|------|--------------|----------|
| 1 | CSC-DAT-001 | CSC | CSC-PRO-003 | CSC | CSC-PRO-003 | Recomendada | ✅ Sí | COURSE_CSC-DAT.md |
| 2 | DAT-ML-001 | DAT | DAT-DS-001 | DAT | DAT-DS-001 | Obligatoria | ✅ Sí | COURSE_DAT-ML.md |
| 3 | DAT-ML-001 | DAT | MAT-STA-001 | MAT | MAT-STA-001 | Recomendada | ✅ Sí | COURSE_DAT-ML.md |
| 4 | CSC-ALG-001 | CSC | CSC-DAT-001 | CSC | CSC-DAT-001 | Obligatoria | ✅ Sí | COURSE_CSC-ALG.md |
| 5 | SWE-PAT-001 | SWE | CSC-SWE-002 | CSC | CSC-SWE-002 | Obligatoria | ✅ Sí | COURSE_SWE-PAT.md |
| 6 | SWE-ARC-001 | SWE | SWE-BAC-001 | SWE | SWE-BAC-001 | Obligatoria | ✅ Sí | COURSE_SWE-ARC.md |
| 7 | SWE-ARC-001 | SWE | CSC-SWE-001 | CSC | CSC-SWE-001 | Recomendada | ✅ Sí | COURSE_SWE-ARC.md |
| 8 | IAI-NLP-003 | IAI | IAI-DL-001 | IAI | IAI-DL-001 | Obligatoria | ✅ Sí | COURSE_IAI-NLP.md |
| 9 | IAI-NLP-003 | IAI | IAI-NLP-001 | IAI | IAI-NLP-001 | Recomendada | ✅ Sí | COURSE_IAI-NLP.md |
| 10 | LRN-PRO-001 | LRN | LRN-001 | LRN | LRN-001 | Recomendada | ✅ Sí | COURSE_LRN-PRO.md |
| 11 | LNG-RED-001 | LNG | LNG-ESP-001 | LNG | LNG-ESP-001 | Recomendada | ✅ Sí | COURSE_LNG-RED.md |
| 12 | LNG-ORA-001 | LNG | LNG-COM-001 | LNG | LNG-COM-001 | Recomendada | ✅ Sí | COURSE_LNG-ORA.md |

---

## 3. Verificación de existencia

### 3.1. Cursos de destino

Todos los 12 cursos de destino existen en el catálogo JS. No hay referencias rotas.

| Curso de destino | Existe en JS | Facultad | Nivel | Estado |
|------------------|--------------|----------|-------|--------|
| CSC-PRO-003 | ✅ Sí | CSC | L2-L3 | published |
| DAT-DS-001 | ✅ Sí | DAT | L2 | published |
| MAT-STA-001 | ✅ Sí | MAT | L2-L3 | published |
| CSC-DAT-001 | ✅ Sí | CSC | L2 | published |
| CSC-SWE-002 | ✅ Sí | CSC | L3 | published |
| SWE-BAC-001 | ✅ Sí | SWE | L2-L3 | published |
| CSC-SWE-001 | ✅ Sí | CSC | L3 | published |
| IAI-DL-001 | ✅ Sí | IAI | L2-L3 | published |
| IAI-NLP-001 | ✅ Sí | IAI | L2 | published |
| LRN-001 | ✅ Sí | LRN | L0 | published |
| LNG-ESP-001 | ✅ Sí | LNG | L1 | published |
| LNG-COM-001 | ✅ Sí | LNG | L1 | published |

### 3.2. Cursos de origen

Todos los 9 cursos de origen existen en el catálogo JS.

| Curso de origen | Existe en JS | Facultad | Nivel | Estado |
|-----------------|--------------|----------|-------|--------|
| CSC-DAT-001 | ✅ Sí | CSC | L2 | published |
| DAT-ML-001 | ✅ Sí | DAT | L2 | published |
| CSC-ALG-001 | ✅ Sí | CSC | L2-L3 | published |
| SWE-PAT-001 | ✅ Sí | SWE | L3 | published |
| SWE-ARC-001 | ✅ Sí | SWE | L3 | published |
| IAI-NLP-003 | ✅ Sí | IAI | L3 | published |
| LRN-PRO-001 | ✅ Sí | LRN | L1 | published |
| LNG-RED-001 | ✅ Sí | LNG | L1 | published |
| LNG-ORA-001 | ✅ Sí | LNG | L1 | published |

---

## 4. Clasificación por tipo de relación

| Clasificación | Cantidad | Ejemplos |
|---------------|----------|----------|
| Obligatoria | 5 | CSC-ALG-001→CSC-DAT-001, DAT-ML-001→DAT-DS-001, SWE-PAT-001→CSC-SWE-002, SWE-ARC-001→SWE-BAC-001, IAI-NLP-003→IAI-DL-001 |
| Recomendada | 7 | CSC-DAT-001→CSC-PRO-003, DAT-ML-001→MAT-STA-001, SWE-ARC-001→CSC-SWE-001, IAI-NLP-003→IAI-NLP-001, LRN-PRO-001→LRN-001, LNG-RED-001→LNG-ESP-001, LNG-ORA-001→LNG-COM-001 |
| Complementaria | 0 | No identificadas |
| Profundización | 0 | No identificadas |

---

## 5. Validaciones realizadas

### 5.1. Existencia del curso de destino
✅ Todos los 12 cursos de destino existen en el catálogo JS.

### 5.2. Ausencia de autorreferencias
✅ Ningún curso es prerrequisito de sí mismo.

### 5.3. Ausencia de ciclos
✅ No se detectaron ciclos en el grafo de prerreferencias.

### 5.4. Coherencia de niveles
Se verifica que el nivel del curso de destino no sea superior al del origen sin justificación:

| Relación | Nivel origen | Nivel destino | ¿Coherente? |
|----------|-------------|---------------|-------------|
| CSC-ALG-001 → CSC-DAT-001 | L2-L3 | L2 | ✅ Sí |
| DAT-ML-001 → DAT-DS-001 | L2 | L2 | ✅ Sí |
| DAT-ML-001 → MAT-STA-001 | L2 | L2-L3 | ⚠️ Destino tiene nivel superior |
| CSC-DAT-001 → CSC-PRO-003 | L2 | L2-L3 | ⚠️ Destino tiene nivel superior |
| SWE-PAT-001 → CSC-SWE-002 | L3 | L3 | ✅ Sí |
| SWE-ARC-001 → SWE-BAC-001 | L3 | L2-L3 | ✅ Sí |
| SWE-ARC-001 → CSC-SWE-001 | L3 | L3 | ✅ Sí |
| IAI-NLP-003 → IAI-DL-001 | L3 | L2-L3 | ✅ Sí |
| IAI-NLP-003 → IAI-NLP-001 | L3 | L2 | ✅ Sí |
| LRN-PRO-001 → LRN-001 | L1 | L0 | ✅ Sí |
| LNG-RED-001 → LNG-ESP-001 | L1 | L1 | ✅ Sí |
| LNG-ORA-001 → LNG-COM-001 | L1 | L1 | ✅ Sí |

**Nota:** 2 relaciones tienen destino con nivel superior al origen. Requieren revisión académica.

---

## 6. Corrección al informe anterior

El informe `AUDITORIA_PRERREQUISITOS.md` afirmaba que 8 prerrequisitos apuntaban a cursos inexistentes. **Este es un error.** Al verificar directamente contra el catálogo JS, los 12 prerreferidos existen. No hay referencias rotas.

Además, el informe anterior contaba 9 prerreferencias; el conteo real es **12** (se pasó por alto LRN-PRO-001 → LRN-001 en el conteo anterior).

---

## 7. Ubicación de la declaración actual

Todas las 12 relaciones están declaradas exclusivamente en las fichas Markdown (sección "Prerrequisitos" de cada COURSE_*.md). El catálogo JS tiene `prerequisites: []` vacío en todos los 767 cursos.

| Ubicación | Cantidad de relaciones | Formato |
|-----------|----------------------|---------|
| Fichas Markdown (docs/COURSE_*.md) | 12 | Texto en sección Prerrequisitos |
| Catálogo JS (cursos-l0.js, cursos-l1-l4.js, courses.js) | 0 | `prerequisites: []` vacío |

---

## 8. Decisiones pendientes

| # | Decisión | Quién debe decidir |
|---|----------|-------------------|
| P-05 | ¿Sincronizar las 12 prerreferencias de Markdown al catálogo JS? | Equipo técnico + académico |
| — | ¿Revisar las 2 relaciones con destino de nivel superior? | Comité académico |

---

## 9. Restricciones respetadas

- No se sincronizan prerreferencias al catálogo JS en esta etapa.
- No se modifican archivos existentes.
- No se crean cursos ni relaciones nuevas.
- Solo lectura y validación de archivos existentes.
