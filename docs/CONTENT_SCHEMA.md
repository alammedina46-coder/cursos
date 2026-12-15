# CONTENT_SCHEMA.md
**Especificación maestra: Modelo de datos, identificadores y relaciones de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Este documento define el modelo de datos lógico inicial, el formato de identificadores y el sistema de relaciones de contenidos. Es una especificación conceptual, no un esquema definitivo de base de datos. Sirve de referencia para la implementación técnica.

---

## 2. Identificadores definitivos

Todos los contenidos usan el formato jerárquico:

```
FACULTAD-DEPARTAMENTO-NÚMERO
```

### Cursos

| ID | Curso |
|----|-------|
| MAT-ALG-001 | Álgebra elemental |
| MAT-LIN-001 | Álgebra lineal |
| MAT-CAL-001 | Cálculo diferencial |
| CSC-PRO-001 | Fundamentos de programación |
| CSC-PRO-002 | Programación en C |
| CSC-PRO-003 | Programación con Python |
| IAI-ML-001 | Machine Learning |
| IAI-DL-001 | Deep Learning |
| SWE-FRO-001 | Frontend |
| SWE-BAC-001 | Backend |
| SEC-GEN-001 | Ciberseguridad (seguridad general) |
| SEC-APP-001 | Seguridad de aplicaciones (AppSec) |

**Regla:** Los IDs nunca cambian, aunque se modifique el título de un curso o lección.

### Contenidos internos

| Tipo | Formato | Ejemplo |
|------|---------|---------|
| Curso | `FAC-DEP-000` | `CSC-PRO-003` |
| Módulo | `FAC-DEP-000-MXX` | `CSC-PRO-003-M01` |
| Lección | `FAC-DEP-000-MXX-LYYY` | `CSC-PRO-003-M01-L001` |
| Evaluación | `FAC-DEP-000-MXX-EZZ` | `CSC-PRO-003-M01-E01` |
| Proyecto | `FAC-DEP-000-PNN` | `CSC-PRO-003-P01` |

Donde:
- `XX` = número de módulo (01, 02, ...)
- `YYY` = número de lección dentro del módulo (001, 002, ...)
- `ZZ` = número de evaluación (01, 02, ...)
- `NN` = número de proyecto (01, 02, ...)

---

## 3. Modelo de datos lógico

### Entidad: Curso

```json
{
  "id": "CSC-PRO-003",
  "slug": "python",
  "title": "Programación con Python",
  "faculty_id": "CSC",
  "department_id": "CSC-PRO",
  "description": "Curso integral de Python desde cero hasta nivel intermedio.",
  "academic_level": "beginner",
  "depth_levels": ["L0", "L1", "L2"],
  "audience": ["beginners", "intermediate"],
  "prerequisites": [
    {
      "course_id": "CSC-FOU-001",
      "type": "recommended"
    }
  ],
  "objectives": [],
  "competencies": [],
  "estimated_duration": "8-10 semanas",
  "modules": [
    {
      "id": "CSC-PRO-003-M01",
      "title": "Introducción a Python",
      "learning_objectives": [],
      "lessons": [
        {
          "id": "CSC-PRO-003-M01-L001",
          "title": "¿Qué es Python?",
          "type": "theory",
          "content": {
            "sections": []
          },
          "exercises": [],
          "assessment_ids": [],
          "references": [],
          "related_lessons": []
        }
      ]
    }
  ],
  "final_project": null,
  "version": "1.0.0",
  "status": "draft",
  "last_reviewed": null,
  "reviewer": null
}
```

### Entidad: Módulo
Contiene: `id`, `title`, `learning_objectives`, `lessons` (lista de lecciones).

### Entidad: Lección
Contiene:
- `id`: identificador único.
- `title`: título.
- `type`: `theory`, `practice`, `laboratory`, `project`, `research`, `review`, `assessment`.
- `content`: estructura de secciones (texto, código, multimedia).
- `objectives`: objetivos específicos.
- `prerequisites_knowledge`: conocimientos previos requeridos dentro de la lección.
- `exercises`: lista de ejercicios.
- `assessment_ids`: IDs de evaluaciones asociadas.
- `references`: lista de fuentes bibliográficas.
- `related_lessons`: lista de lecciones relacionadas (ver sección 5).

### Entidad: Ejercicio
Contiene: `id`, `title`, `statement`, `solution`, `difficulty`, `type` (multiple_choice, code, short_answer, project).

### Entidad: Evaluación
Contiene: `id`, `title`, `type` (diagnostic, formative, practice, integrative, final), `questions`, `passing_score`.

### Entidad: Proyecto
Contiene: `id`, `title`, `description`, `requirements`, `rubric`, `deliverables`.

### Entidad: Fuente / Referencia
Contiene: `id`, `title`, `author`, `year`, `type` (book, paper, documentation, standard, website), `url`, `accessed_date`.

---

## 4. Sistema de relaciones (grafo de conocimientos)

Open Knowledge mantiene un **grafo de conocimientos** separado de los prerrequisitos de curso.

### Nodos del grafo
Cada nodo representa un **concepto** (no necesariamente una lección completa).

Ejemplo de concepto: **Derivada**

| Relación | Conceptos conectados | Descripción |
|----------|---------------------|-------------|
| Se aprende en | Cálculo diferencial, Análisis matemático | Cursos donde se enseña el concepto. |
| Se utiliza en | Optimización, Física, Machine Learning, Deep Learning | Dominios que aplican el concepto. |
| Se relaciona con | Límites, Continuidad, Funciones, Gradientes, Tasas de cambio | Conceptos afines o dependientes. |

### Tipos de relación entre lecciones
Dentro de las lecciones, el campo `related_lessons` puede usar estos tipos:

| Tipo | Significado |
|------|-------------|
| `prerequisite` | Esta lección requiere entender la lección relacionada primero. |
| `recommended` | Se recomienda ver la lección relacionada antes, pero no es obligatorio. |
| `complementary` | Material relacionado que amplía el conocimiento. |
| `application` | La lección relacionada aplica este concepto en un contexto distinto. |
| `advanced` | Profundización avanzada de este concepto. |

Este grafo permite:
- Generar **rutas de aprendizaje automáticamente**.
- Hacer **búsquedas conceptuales** (buscar "derivada" y encontrar todos los cursos que la enseñan o usan).
- Recomendar **repaso** de conceptos previos cuando el estudiante falla una evaluación.

---

## 5. Versionado y control de cambios

### Versión de cursos
Formato semver: `MAJOR.MINOR.PATCH`
- `MAJOR`: Cambios estructurales (se añaden/eliminan módulos, se cambian objetivos).
- `MINOR`: Se añaden lecciones, ejercicios o recursos sin cambiar la estructura.
- `PATCH`: Correcciones de errores, actualización de enlaces, mejoras de redacción.

### Campos de control
| Campo | Descripción |
|-------|-------------|
| `version` | Versión actual del curso. |
| `status` | `draft`, `review`, `published`, `archived`. |
| `last_reviewed` | Fecha de última revisión académica. |
| `reviewer` | Persona o IA responsable de la revisión. |

### Regla de publicación
Un curso no puede pasar a `published` sin cumplir el checklist de 13 ítems de `COURSE_STANDARD.md`.

---

## 6. Especificación técnica para implementación

### Separación de entidades
En la implementación real (base de datos o archivos), se recomienda separar las siguientes entidades:

1. `courses`
2. `modules`
3. `lessons`
4. `exercises`
5. `evaluations`
6. `projects`
7. `references`
8. `course_prerequisites` (relación curso → curso)
9. `lesson_relations` (grafo lección → lección)
10. `concepts` (nodos del grafo de conocimientos)
11. `concept_relations` (aristas del grafo)
12. `student_progress` (estado de cada lección por estudiante)

### Almacenamiento inicial
Para las etapas iniciales, el contenido puede viver en archivos JSON o Markdown siguiendo este esquema. Posteriormente se migrará a una base de datos relacional o de grafos.

---

## 7. Control de versiones del documento

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del modelo de datos | Open Knowledge |
