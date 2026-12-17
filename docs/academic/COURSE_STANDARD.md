# Estándar Unificado de Cursos — Open Knowledge

## 1. Esquema de 17 Campos Académicos

Cada curso debe disponer de una ficha académica con los siguientes 17 campos, en este orden:

| # | Campo | Tipo | Obligatorio | Descripción |
|---|-------|------|-------------|-------------|
| 1 | `id` | string | Sí | Identificador único del curso (ej: `MAT-ALG-001`) |
| 2 | `slug` | string | Sí | Identificador amigable para URLs (ej: `algebra-elemental`) |
| 3 | `title` | string | Sí | Título del curso |
| 4 | `faculty_id` | string | Sí | Código de la facultad (ej: `MAT`) |
| 5 | `department_id` | string | Sí | Código del departamento (ej: `MAT-ALG`) |
| 6 | `description` | string | Sí | Descripción del curso |
| 7 | `academic_level` | string | Sí | Nivel académico (L0, L1, L2, L3, L4 o combinación) |
| 8 | `depth_levels` | array[string] | Sí | Niveles de profundidad cubiertos (ej: `["L0", "L1"]`) |
| 9 | `audience` | array[string] | Sí | Público objetivo (ej: `["beginners", "estudiantes_secundaria"]`) |
| 10 | `estimated_duration` | string | Sí | Duración estimada (ej: `6-8 semanas`) |
| 11 | `version` | string | Sí | Versión del curso (semver, ej: `1.0.0`) |
| 12 | `status` | string | Sí | Estado editorial (`draft`, `review`, `published`, `archived`) |
| 13 | `last_reviewed` | string\|null | Sí | Fecha de última revisión (ISO 8601 o null) |
| 14 | `reviewer` | string\|null | Sí | Revisor asignado (nombre o null) |
| 15 | `prerequisites` | array | Sí | Lista de prerrequisitos con tipo y razón |
| 16 | `objectives` | array[string] | Sí | Objetivos de aprendizaje |
| 17 | `competencies` | array[string] | Sí | Competencias desarrolladas |

### Campos adicionales recomendados (no parte de los 17 obligatorios)

- `modules`: Lista de módulos con ID, título, lecciones
- `evaluations`: 5 tipos de evaluación (diagnóstica, formativa, sumativa, autoevaluación, proyecto)
- `project`: Proyecto final
- `bibliography`: Referencias bibliográficas
- `created_date`: Fecha de creación

## 2. Formato de Archivo

Las fichas académicas se almacenan en `docs/COURSE_<FACULTAD>-<DEPARTAMENTO>-<NUMERO>.md` usando el formato de tabla Markdown:

```markdown
# COURSE_MAT-ALG-001.md

**Ficha académica y contenido del curso: Álgebra elemental**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | MAT-ALG-001 |
| **slug** | algebra-elemental |
| **title** | Álgebra elemental |
| **faculty_id** | MAT |
| **department_id** | MAT-ALG |
| **description** | ... |
| **academic_level** | L0-L1 |
| **depth_levels** | ["L0", "L1"] |
| **audience** | ["beginners", ...] |
| **estimated_duration** | 6-8 semanas |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |
```

## 3. Estados Editoriales

Los estados válidos y sus transiciones:

| Estado | Descripción | Transiciones permitidas |
|--------|-------------|------------------------|
| `draft` | Borrador en creación | → `review` |
| `review` | En revisión académica | → `published`, → `draft` |
| `published` | Publicado y disponible | → `archived` |
| `archived` | Archivado, no disponible | → `draft` |

### Criterios para transición a `review`
- 17 campos académicos completos
- Prerrequisitos definidos (o "Ninguno")
- Objetivos de aprendizaje (mínimo 3)
- Competencias identificadas (mínimo 3)
- Módulos con lecciones estructuradas

### Criterios para transición a `published`
- Todos los criterios de `review`
- Versión asignada (semver válido)
- Revisor asignado (no null)
- Última revisión documentada (fecha)

## 4. Nomenclatura de Archivos

Estándar: `COURSE_<FACULTAD>-<DEPARTAMENTO>-<NUMERO>.md`

Ejemplos:
- `COURSE_MAT-ALG-001.md` (Matemáticas, Álgebra, curso 001)
- `COURSE_GIS-FUND-001.md` (GIS, Fundamentos, curso 001)
- `COURSE_SWE-BAC-001.md` (Ing. Software, Backend, curso 001)

**Reglas:**
- Facultad: código en mayúsculas (3-5 letras)
- Departamento: código en mayúsculas con guiones internos si es compuesto
- Número: 3 dígitos con ceros a la izquierda
- Separador entre facultad-departamento-numero: guión (`-`)
- Separador dentro del departamento: guión (`-`)

## 5. Identificadores Estables

| Elemento | Formato | Ejemplo |
|----------|---------|---------|
| Curso | `<FACULTAD>-<DEPARTAMENTO>-<NUMERO>` | `MAT-ALG-001` |
| Módulo | `<CURSO-ID>-M<NUMERO>` | `MAT-ALG-001-M01` |
| Lección | `<CURSO-ID>-M<MODULO>-L<LECCION>` | `MAT-ALG-001-M01-L001` |
| Evaluación | `<CURSO-ID>-E<TIPO><NUMERO>` | `MAT-ALG-001-E01` |
| Proyecto | `<CURSO-ID>-P<NUMERO>` | `MAT-ALG-001-P01` |

Los IDs no deben cambiar cuando se modifica el nombre del curso.

## 6. Niveles de Profundidad

| Nivel | Descripción |
|-------|-------------|
| L0 | Fundamentos absolutos (desde cero) |
| L1 | Inicial |
| L2 | Intermedio |
| L3 | Avanzado / Profesional |
| L4 | Investigación |

Un curso puede abarcar múltiples niveles (ej: `L0-L1`, `L2-L3`).

## 7. Tipos de Prerrequisito

| Tipo | Descripción |
|------|-------------|
| `required` | Obligatorio para iniciar el curso |
| `recommended` | Recomendado pero no obligatorio |
| `complementary` | Complementario, enriquece el aprendizaje |
| `deepening` | Para profundizar en temas avanzados |
| `application` | Para aplicar conocimientos en la práctica |
