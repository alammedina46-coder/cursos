# PREREQUISITE_GRAPH.md
**Grafo de prerrequisitos y relaciones de conocimientos para cursos fundamentales**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Este documento define el grafo de prerrequisitos para los primeros cursos fundamentales de Open Knowledge (Fases 2 y 3 del roadmap). Permite generar rutas automáticas, evaluaciones diagnósticas y recomendaciones de repaso.

---

## 2. Nodos (cursos fundamentales)

| ID | Curso | Facultad | Departamento | Nivel |
|----|-------|----------|--------------|-------|
| MAT-ALG-001 | Álgebra elemental | MAT | MAT-ALG | L0-L1 |
| MAT-CAL-001 | Cálculo diferencial | MAT | MAT-CAL | L1-L2 |
| MAT-LIN-001 | Álgebra lineal | MAT | MAT-LIN | L1-L3 |
| MAT-PRO-001 | Probabilidad | MAT | MAT-PRO | L1-L2 |
| MAT-STA-001 | Estadística descriptiva | MAT | MAT-STA | L1-L2 |
| MAT-DIS-001 | Lógica matemática | MAT | MAT-DIS | L0-L1 |
| CSC-FOU-001 | Introducción a la computación | CSC | CSC-FOU | L0-L1 |
| CSC-PRO-001 | Fundamentos de programación | CSC | CSC-PRO | L1 |
| CSC-PRO-002 | Programación en C | CSC | CSC-PRO | L1-L2 |
| CSC-PRO-003 | Programación con Python | CSC | CSC-PRO | L1-L2 |
| CSC-DBS-001 | Bases de datos | CSC | CSC-DBS | L1-L2 |
| CSC-NET-001 | Redes informáticas | CSC | CSC-NET | L1 |
| CSC-OPS-001 | Sistemas operativos | CSC | CSC-OPS | L1-L2 |
| DAT-DS-001 | Fundamentos de ciencia de datos | DAT | DAT-DS | L1-L2 |
| IAI-ML-001 | Machine Learning | IAI | IAI-ML | L2-L4 |
| LNG-ENG-001 | Inglés inicial (A1-A2) | LNG | LNG-ENG | L0 |
| LRN-STU-001 | Técnicas de estudio y aprendizaje | LRN | LRN-STU | L0 |

---

## 3. Aristas de prerrequisito (curso → curso)

Cada arista tiene un tipo: `required` (obligatorio) o `recommended` (recomendado).

### Matemáticas

| Origen | Destino | Tipo | Razón |
|--------|---------|------|-------|
| MAT-ALG-001 | MAT-CAL-001 | required | Se necesita álgebra para manipular funciones y expresiones en cálculo. |
| MAT-ALG-001 | MAT-LIN-001 | required | Álgebra lineal requiere manejo de ecuaciones y variables. |
| MAT-ALG-001 | MAT-PRO-001 | required | Probabilidad usa operaciones algebraicas básicas. |
| MAT-CAL-001 | MAT-LIN-001 | recommended | El cálculo ayuda a entender transformaciones y espacios vectoriales. |
| MAT-PRO-001 | MAT-STA-001 | required | La estadística descriptiva se basa en conceptos de probabilidad. |

### Computación y programación

| Origen | Destino | Tipo | Razón |
|--------|---------|------|-------|
| CSC-FOU-001 | CSC-PRO-001 | recommended | Entender cómo funciona una computadora facilita aprender a programar. |
| CSC-PRO-001 | CSC-PRO-002 | required | Fundamentos de programación es base para cualquier lenguaje específico. |
| CSC-PRO-001 | CSC-PRO-003 | required | Lo mismo para Python. |
| CSC-PRO-002 | CSC-DBS-001 | recommended | Conocer C ayuda a entender cómo se almacenan los datos en bajo nivel. |
| CSC-PRO-003 | CSC-DBS-001 | required | Se necesita programación para consultar y manipular bases de datos. |
| CSC-PRO-003 | CSC-OPS-001 | recommended | Python se usa frecuentemente para automatizar tareas del SO. |
| CSC-FOU-001 | CSC-NET-001 | recommended | Fundamentos de computación incluye conceptos básicos de redes. |

### Ciencia de datos e IA

| Origen | Destino | Tipo | Razón |
|--------|---------|------|-------|
| CSC-PRO-003 | DAT-DS-001 | required | Ciencia de datos requiere saber programar en Python. |
| MAT-STA-001 | DAT-DS-001 | required | No se puede hacer ciencia de datos sin estadística. |
| MAT-LIN-001 | DAT-DS-001 | recommended | Álgebra lineal es útil pero no estrictamente obligatorio en nivel introductorio. |
| DAT-DS-001 | IAI-ML-001 | required | Machine Learning es una aplicación de ciencia de datos. |
| MAT-LIN-001 | IAI-ML-001 | required | ML usa vectores, matrices y transformaciones lineales. |
| MAT-CAL-001 | IAI-ML-001 | required | ML usa derivadas y gradientes para optimización. |
| MAT-PRO-001 | IAI-ML-001 | required | ML se basa en modelos probabilísticos. |

### Transversales

| Origen | Destino | Tipo | Razón |
|--------|---------|------|-------|
| LRN-STU-001 | Cualquier curso | recommended | Técnicas de estudio facilitan cualquier aprendizaje. |
| LNG-ENG-001 | Cualquier curso técnico | recommended | La documentación técnica más actualizada está en inglés. |

---

## 4. Grafo de conceptos (nivel lección)

Este es un ejemplo de cómo se modelan las relaciones entre **conceptos**, no solo cursos.

### Concepto: Derivada

| Relación | Concepto conectado | Tipo |
|----------|-------------------|------|
| Se aprende en | MAT-CAL-001-M05-L003 (Derivadas) | course |
| Se utiliza en | MAT-LIN-001-M13-L001 (Aplicaciones en ML) | application |
| Se utiliza en | IAI-ML-001-M04-L002 (Gradiente descendente) | application |
| Se relaciona con | Límites | prerequisite |
| Se relaciona con | Continuidad | related |
| Se relaciona con | Gradiente | advanced |

### Concepto: Vector

| Relación | Concepto conectado | Tipo |
|----------|-------------------|------|
| Se aprende en | MAT-LIN-001-M02-L001 (Vectores y operaciones) | course |
| Se utiliza en | IAI-ML-001-M02-L001 (Representación de datos) | application |
| Se relaciona con | Matriz | related |
| Se relaciona con | Espacio vectorial | advanced |

---

## 5. Reglas de traversal del grafo

1. **Para inscribirse en un curso:** El estudiante debe tener el estado `Dominado` en todos los cursos marcados como `required` en las aristas entrantes, o haber aprobado la evaluación diagnóstica de ese curso.
2. **Para recomendar repaso:** Si el estudiante falla una evaluación en un curso, el sistema busca los conceptos relacionados vía arista `prerequisite` y sugiere repasar las lecciones correspondientes.
3. **Para generar rutas:** El sistema realiza un recorrido topológico del grafo desde los cursos sin prerrequisitos hasta el curso objetivo.

---

## 6. Ejemplo de ruta generada automáticamente

**Objetivo:** IAI-ML-001 (Machine Learning)

**Ruta sugerida (orden topológico):**
1. MAT-ALG-001 (base obligatoria)
2. CSC-PRO-001 (base obligatoria)
3. CSC-PRO-003 (obligatorio para ML vía DAT-DS-001)
4. MAT-CAL-001 (obligatorio para ML)
5. MAT-PRO-001 (obligatorio para ML)
6. MAT-LIN-001 (obligatorio para ML)
7. MAT-STA-001 (obligatorio para DAT-DS-001)
8. DAT-DS-001 (obligatorio para ML)
9. IAI-ML-001 (objetivo)

**Cursos opcionales/recomendados en el camino:**
- CSC-FOU-001 (recomendado antes de CSC-PRO-001)
- LRN-STU-001 (recomendado transversalmente)
- LNG-ENG-001 (recomendado para documentación técnica)

---

## 7. Implementación técnica

El grafo se almacena como colección de aristas:

```json
{
  "source_course_id": "MAT-ALG-001",
  "target_course_id": "MAT-CAL-001",
  "type": "required",
  "reason": "Se necesita álgebra para manipular funciones en cálculo."
}
```

Para el grafo de conceptos:

```json
{
  "concept_id": "derivada",
  "concept_name": "Derivada",
  "relations": [
    {
      "target_concept": "limites",
      "type": "prerequisite"
    },
    {
      "target_course_id": "IAI-ML-001-M04-L002",
      "type": "application",
      "description": "Gradiente descendente"
    }
  ]
}
```

---

## 8. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del grafo de prerrequisitos | Open Knowledge |
