# Open Knowledge — Estándar de Evaluaciones

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Este estándar define cómo se construyen las evaluaciones en Open Knowledge. Una evaluación no es solo un examen final; es un sistema continuo que verifica que el estudiante ha comprendido y puede aplicar lo aprendido.

---

## 2. Tipos de evaluación

| Tipo | Propósito | Cuándo se aplica |
|------|-----------|------------------|
| **Diagnóstica** | Validar prerrequisitos antes de iniciar | Al inicio del curso |
| **Formativa** | Verificar comprensión durante el aprendizaje | Al final de cada lección |
| **Práctica** | Aplicar conocimientos en ejercicios | Durante el curso |
| **Integradora** | Combinar varios conceptos en una tarea | Al final de un módulo |
| **Final** | Certificar dominio del curso completo | Al final del curso |

---

## 3. Criterios de dominio del aprendizaje

El progreso del estudiante contempla los siguientes estados:

| Estado | Significado | Criterio |
|--------|-------------|----------|
| **No iniciado** | El estudiante no ha abierto la lección | No hay registro de acceso |
| **En curso** | El estudiante está estudiando la lección | Ha accedido pero no completado |
| **Practicado** | Ha realizado ejercicios y actividades | Ejercicios entregados o resueltos |
| **Dominado** | Ha demostrado comprensión verificable | Evaluación aprobada con criterio definido |

**Regla fundamental:** Ver una lección no significa automáticamente dominarla. El dominio requiere evidencia de aprendizaje.

---

## 4. Estructura de una evaluación

Cada evaluación debe incluir:

| Campo | Descripción | Obligatorio |
|-------|-------------|-------------|
| `id` | Identificador único (ej: `MAT-ALG-001-E01`) | Sí |
| `tipo` | Diagnóstica, formativa, práctica, integradora, final | Sí |
| `objetivos_mesados` | Lista de objetivos de aprendizaje que esta evaluación verifica | Sí |
| `preguntas` | Lista de preguntas o tareas | Sí |
| `criterio_aprobacion` | Puntuación mínima o condiciones para aprobar | Sí |
| `intentos_permitidos` | Número máximo de intentos | No (default: 3) |
| `retroalimentacion` | Explicación de respuestas correctas e incorrectas | Sí |
| `tiempo_estimado` | Tiempo estimado para completar | No |

---

## 5. Proyectos integradores

Cuando un curso incluye un proyecto final, este debe:

- Integrar múltiples conceptos del curso.
- Tener un enunciado claro y entregables definidos.
- Incluir rúbrica de evaluación.
- Ser revisable por un evaluador (humano o automatizado).
- Vincularse con competencias específicas del curso.

---

## 6. Estados editoriales de evaluaciones

| Estado | Significado |
|--------|-------------|
| `draft` | Borrador, no disponible para estudiantes |
| `review` | En revisión académica |
| `approved` | Aprobado para uso |
| `published` | Disponible para estudiantes |
| `archived` | Retirado, no disponible para nuevos estudiantes |

---

## 7. Seguimiento del progreso

Cuando se implemente seguimiento, el modelo debe contemplar:

- Lecciones completadas.
- Ejercicios resueltos.
- Intentos y resultados de evaluaciones.
- Evaluaciones aprobadas.
- Proyectos entregados.
- Revisiones pendientes.
- Repasos recomendados (repetición espaciada futura).

No afirmar que una persona domina un contenido solamente por haber permanecido cierto tiempo en una página.

---

## 8. Relación con otros estándares

- **COURSE_STANDARD.md**: Las evaluaciones de un curso se listan en su ficha académica.
- **LESSON_STANDARD.md**: Cada lección incluye su propia evaluación de comprensión.
- **CURRICULUM_GAP_ANALYSIS.md**: Identifica qué evaluaciones faltan en el catálogo actual.

@1686@