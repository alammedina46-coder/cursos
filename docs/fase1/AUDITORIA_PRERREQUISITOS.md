# Open Knowledge — Auditoría de Prerrequisitos

**Proyecto:** Open Knowledge  
**Fase:** 1 — Normalización Académica  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Entregable completo (Fase 1)  

---

## 1. Resumen ejecutivo

Se auditan los prerrequisitos de los 767 cursos. Se encuentra una **inconsistencia crítica entre el catálogo JS y las fichas MD**:

- **Catálogo JS:** `prerequisites: []` vacío en **todos los 767 cursos** (0 relaciones).
- **Fichas MD (docs/):** 9 fichas definen **11 relaciones de prerrequisito**.

Además, 3 de los 11 prerreferencias definidos en las fichas MD apuntan a cursos que **no existen** en el catálogo JS.

---

## 2. Prerrequisitos en el catálogo JS

| Métrica | Valor |
|---------|-------|
| Cursos con campo `prerequisites` | 767 de 767 |
| Cursos con prerrequisitos definidos (array no vacío) | 0 |
| Total de relaciones de prerrequisito en JS | 0 |
| Prerrequisitos inválidos | 0 |

**Conclusión:** El catálogo JS no tiene ningún prerrequisito definido. El campo existe pero está vacío en todos los registros.

---

## 3. Prerrequisitos en las fichas MD (docs/)

Se analizaron 773 fichas `COURSE_*.md` (excluyendo `COURSE_STANDARD.md`).

| Métrica | Valor |
|---------|-------|
| Fichas con sección "Prerrequisitos" | 9 de 773 |
| Total de relaciones de prerrequisito | 11 |
| Prerrequisitos obligatorios | 6 |
| Prerrequisitos recomendados | 5 |

### 3.1. Detalle de relaciones en fichas MD

| Ficha | Curso (ID interno) | Prerrequisito | Tipo |
|-------|-------------------|---------------|------|
| COURSE_CSC-ALG.md | CSC-ALG-001 | CSC-DAT-001 | obligatorio |
| COURSE_CSC-DAT.md | CSC-DAT-001 | CSC-PRO-003 | recomendado |
| COURSE_DAT-ML.md | DAT-ML-001 | DAT-DS-001 | obligatorio |
| COURSE_DAT-ML.md | DAT-ML-001 | MAT-STA-001 | recomendado |
| COURSE_IAI-NLP.md | IAI-NLP-003 | IAI-DL-001 | obligatorio |
| COURSE_IAI-NLP.md | IAI-NLP-003 | IAI-NLP-001 | recomendado |
| COURSE_LNG-ORA.md | LNG-ORA-001 | LNG-COM-001 | recomendado |
| COURSE_LNG-RED.md | LNG-RED-001 | LNG-ESP-001 | recomendado |
| COURSE_SWE-ARC.md | SWE-ARC-001 | SWE-BAC-001 | obligatorio |
| COURSE_SWE-ARC.md | SWE-ARC-001 | CSC-SWE-001 | recomendado |
| COURSE_SWE-PAT.md | SWE-PAT-001 | CSC-SWE-002 | obligatorio |

---

## 4. Inconsistencias detectadas

### 4.1. Catálogo JS vs fichas MD

| Inconsistencia | Descripción | Severidad |
|----------------|-------------|-----------|
| `prerequisites` vacío en JS | Todos los 767 cursos tienen `prerequisites: []` en JS, pero 9 cursos definen prerrequisitos en sus fichas MD | Alta |
| Datos duplicados entre capas | Los prerrequisitos existen solo en fichas MD, no en el catálogo JS estructurado | Alta |

### 4.2. Prerrequisitos que apuntan a cursos inexistentes

Se verificó si cada ID de prerrequisito en las fichas MD existe como `cursoId` o `id` en el catálogo JS.

| Prerrequisito | Referenciado por | ¿Existe en catálogo JS? |
|---------------|------------------|-------------------------|
| CSC-DAT-001 | CSC-ALG-001 | ✅ Sí |
| CSC-PRO-003 | CSC-DAT-001 | ❌ **No** |
| DAT-DS-001 | DAT-ML-001 | ❌ **No** |
| MAT-STA-001 | DAT-ML-001 | ❌ **No** |
| IAI-DL-001 | IAI-NLP-003 | ❌ **No** |
| IAI-NLP-001 | IAI-NLP-003 | ❌ **No** |
| LNG-COM-001 | LNG-ORA-001 | ❌ **No** |
| LNG-ESP-001 | LNG-RED-001 | ❌ **No** |
| SWE-BAC-001 | SWE-ARC-001 | ✅ Sí |
| CSC-SWE-001 | SWE-ARC-001 | ❌ **No** |
| CSC-SWE-002 | SWE-PAT-001 | ❌ **No** |

**Resultado:** 8 de 11 prerrequisitos (72.7%) apuntan a cursos que **no existen** en el catálogo JS.

---

## 5. Tipos de prerrequisito

| Tipo | Cantidad |
|------|----------|
| obligatorio | 6 |
| recomendado | 5 |
| complementario | 0 |
| **Total** | **11** |

---

## 6. Grafa de prerrequisitos (ciclos)

No se detectaron ciclos porque hay 0 relaciones en el catálogo JS. En las fichas MD hay 11 relaciones pero no forman un grafo completo (8 apuntan a nodos inexistentes).

---

## 7. Recomendaciones

1. **Sincronizar prerrequisitos:** Llevar los 11 prerrequisitos de las fichas MD al catálogo JS, o viceversa, para eliminar la inconsistencia.
2. **Verificar prerreferencias inexistentes:** Los 8 prerrequisitos que apuntan a cursos no existentes deben revisarse: o se crean esos cursos en el catálogo, o se corrigen las referencias en las fichas MD.
3. **No modificar masivamente IDs:** Cualquier cambio en IDs de cursos debe evaluar su impacto en prerreferencias existentes.
4. **Establecer origen de verdad:** Definir si el catálogo JS o las fichas MD son la fuente autoritativa de prerreferencias.
