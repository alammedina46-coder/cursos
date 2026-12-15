# DATABASE_SCHEMA.md
**Esquema de base de datos de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Este documento pasa del modelo lógico de `CONTENT_SCHEMA.md` a un esquema de base de datos concreto, listo para implementar. Define tablas, columnas, tipos de datos, claves primarias, claves foráneas, restricciones e índices.

Se asume una base de datos relacional (PostgreSQL recomendado) con soporte opcional para JSONB en campos de contenido flexible.

---

## 2. Convenciones de nomenclatura

- Tablas: `snake_case`, plural (ej: `courses`, `lessons`).
- Claves primarias: `id` (tipo `UUID` o `BIGSERIAL`).
- Claves foráneas: `{tabla_singular}_id` (ej: `course_id`, `faculty_id`).
- IDs de contenido: `TEXT` con formato `FAC-DEP-NNN` (ej: `MAT-ARI-001`).
- Fechas: `TIMESTAMP WITH TIME ZONE`.
- Booleanos: `BOOLEAN`.
- Estados: `TEXT` con valores controlados (check constraint).

---

## 3. Tablas maestras (configuración académica)

### 3.1 `faculties`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | Código de la facultad (ej: `MAT`, `CSC`, `IAI`). PK. |
| name | TEXT | NO | Nombre oficial. |
| description | TEXT | SÍ | Descripción de la facultad. |
| priority | INTEGER | SÍ | Prioridad de desarrollo (1=máxima). |
| created_at | TIMESTAMPTZ | NO | Fecha de creación. |
| updated_at | TIMESTAMPTZ | NO | Fecha de última modificación. |

### 3.2 `departments`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | Código del departamento (ej: `MAT-ARI`, `CSC-PRO`). PK. |
| faculty_id | TEXT | NO | FK → `faculties(id)`. |
| name | TEXT | NO | Nombre del departamento. |
| description | TEXT | SÍ | Descripción del departamento. |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

Restricción: `FOREIGN KEY (faculty_id) REFERENCES faculties(id)`  
Índice: `idx_departments_faculty ON departments(faculty_id)`

---

## 4. Tablas de cursos

### 4.1 `courses`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID del curso (ej: `MAT-ARI-001`). PK. |
| slug | TEXT | NO | Slug para URLs (único). |
| title | TEXT | NO | Título oficial. |
| faculty_id | TEXT | NO | FK → `faculties(id)`. |
| department_id | TEXT | NO | FK → `departments(id)`. |
| description | TEXT | NO | Descripción del curso. |
| academic_level | TEXT | NO | Nivel (L0, L1, L2, L3, L4). |
| depth_levels | TEXT[] | NO | Arreglo de niveles (ej: `{L0, L1}`). |
| estimated_duration | TEXT | SÍ | Duración estimada (ej: "6-8 semanas"). |
| final_project_id | TEXT | SÍ | FK opcional → `projects(id)`. |
| version | TEXT | NO | Versión semver (ej: `1.0.0`). |
| status | TEXT | NO | `draft`, `review`, `published`, `archived`. |
| last_reviewed | TIMESTAMPTZ | SÍ | Fecha de última revisión. |
| reviewer | TEXT | SÍ | Responsable de la revisión. |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

Restricciones:
- `FOREIGN KEY (faculty_id) REFERENCES faculties(id)`
- `FOREIGN KEY (department_id) REFERENCES departments(id)`
- `FOREIGN KEY (final_project_id) REFERENCES projects(id)`
- `CHECK (academic_level IN ('L0','L1','L2','L3','L4'))`
- `CHECK (status IN ('draft','review','published','archived'))`
- `UNIQUE (slug)`

Índices:
- `idx_courses_faculty ON courses(faculty_id)`
- `idx_courses_department ON courses(department_id)`
- `idx_courses_status ON courses(status)`
- `idx_courses_slug ON courses(slug)`

### 4.2 `course_prerequisites`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| course_id | TEXT | NO | FK → `courses(id)`. Curso que requiere el prerrequisito. |
| prerequisite_course_id | TEXT | NO | FK → `courses(id)`. Curso prerrequisito. |
| type | TEXT | NO | `required`, `recommended`, `complementary`. |
| reason | TEXT | SÍ | Justificación del prerrequisito. |
| created_at | TIMESTAMPTZ | NO | |

Restricciones:
- `FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE`
- `FOREIGN KEY (prerequisite_course_id) REFERENCES courses(id) ON DELETE CASCADE`
- `CHECK (type IN ('required','recommended','complementary'))`
- `UNIQUE (course_id, prerequisite_course_id)`

Índices:
- `idx_course_prerequisites_course ON course_prerequisites(course_id)`
- `idx_course_prerequisites_prereq ON course_prerequisites(prerequisite_course_id)`

### 4.3 `course_objectives`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| objective | TEXT | NO | Objetivo de aprendizaje medible. |
| order_index | INTEGER | NO | Orden de presentación. |

Índices:
- `idx_course_objectives_course ON course_objectives(course_id)`

### 4.4 `course_competencies`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| competency | TEXT | NO | Competencia que el estudiante adquiere. |
| order_index | INTEGER | NO | |

Índices:
- `idx_course_competencies_course ON course_competencies(course_id)`

### 4.5 `course_audiences`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| audience | TEXT | NO | Segmento de público (ej: `beginners`). |

Índices:
- `idx_course_audiences_course ON course_audiences(course_id)`

### 4.6 `course_bibliography`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| title | TEXT | NO | Título de la fuente. |
| author | TEXT | SÍ | Autor/es. |
| year | INTEGER | SÍ | Año de publicación. |
| type | TEXT | NO | `book`, `paper`, `documentation`, `standard`, `website`. |
| url | TEXT | SÍ | Enlace verificable. |
| accessed_date | DATE | SÍ | Fecha de acceso (para web). |

Índices:
- `idx_course_bibliography_course ON course_bibliography(course_id)`

---

## 5. Tablas de módulos y lecciones

### 5.1 `modules`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID del módulo (ej: `MAT-ARI-001-M01`). PK. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| title | TEXT | NO | Título del módulo. |
| description | TEXT | SÍ | Descripción de la unidad conceptual. |
| order_index | INTEGER | NO | Orden dentro del curso. |
| learning_objectives | TEXT[] | SÍ | Objetivos de aprendizaje del módulo. |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

Restricciones:
- `FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE`

Índices:
- `idx_modules_course ON modules(course_id)`
- `idx_modules_course_order ON modules(course_id, order_index)`

### 5.2 `lessons`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID de la lección (ej: `MAT-ARI-001-M01-L001`). PK. |
| module_id | TEXT | NO | FK → `modules(id)`. |
| title | TEXT | NO | Título de la lección. |
| type | TEXT | NO | `theory`, `practice`, `laboratory`, `project`, `research`, `review`, `assessment`. |
| content | JSONB | NO | Estructura de secciones (título, texto, código, multimedia). |
| objectives | TEXT[] | SÍ | Objetivos específicos de la lección. |
| prerequisites_knowledge | TEXT[] | SÍ | Conocimientos previos requeridos dentro de la lección. |
| order_index | INTEGER | NO | Orden dentro del módulo. |
| estimated_minutes | INTEGER | SÍ | Tiempo estimado de estudio. |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

Restricciones:
- `FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE`
- `CHECK (type IN ('theory','practice','laboratory','project','research','review','assessment'))`

Índices:
- `idx_lessons_module ON lessons(module_id)`
- `idx_lessons_module_order ON lessons(module_id, order_index)`
- `idx_lessons_type ON lessons(type)`

### 5.3 `lesson_references`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| lesson_id | TEXT | NO | FK → `lessons(id)`. |
| title | TEXT | NO | Título de la fuente. |
| author | TEXT | SÍ | Autor/es. |
| year | INTEGER | SÍ | Año. |
| type | TEXT | NO | `book`, `paper`, `documentation`, `standard`, `website`. |
| url | TEXT | SÍ | Enlace verificable. |

Índices:
- `idx_lesson_references_lesson ON lesson_references(lesson_id)`

### 5.4 `lesson_relations`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| lesson_id | TEXT | NO | FK → `lessons(id)`. Origen de la relación. |
| related_lesson_id | TEXT | NO | FK → `lessons(id)`. Destino de la relación. |
| relation_type | TEXT | NO | `prerequisite`, `recommended`, `complementary`, `application`, `advanced`. |
| description | TEXT | SÍ | Descripción de la relación. |

Restricciones:
- `FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE`
- `FOREIGN KEY (related_lesson_id) REFERENCES lessons(id) ON DELETE CASCADE`
- `CHECK (relation_type IN ('prerequisite','recommended','complementary','application','advanced'))`
- `UNIQUE (lesson_id, related_lesson_id, relation_type)`

Índices:
- `idx_lesson_relations_lesson ON lesson_relations(lesson_id)`
- `idx_lesson_relations_related ON lesson_relations(related_lesson_id)`

---

## 6. Tablas de ejercicios y evaluaciones

### 6.1 `exercises`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| lesson_id | TEXT | NO | FK → `lessons(id)`. |
| title | TEXT | NO | Título del ejercicio. |
| statement | TEXT | NO | Enunciado del ejercicio. |
| solution | TEXT | SÍ | Solución o criterio de corrección. |
| difficulty | TEXT | NO | `easy`, `medium`, `hard`. |
| type | TEXT | NO | `multiple_choice`, `code`, `short_answer`, `project`. |
| order_index | INTEGER | NO | Orden dentro de la lección. |

Restricciones:
- `FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE`
- `CHECK (difficulty IN ('easy','medium','hard'))`
- `CHECK (type IN ('multiple_choice','code','short_answer','project'))`

Índices:
- `idx_exercises_lesson ON exercises(lesson_id)`

### 6.2 `exercise_options` (para múltiple choice)

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| exercise_id | UUID | NO | FK → `exercises(id)`. |
| option_text | TEXT | NO | Texto de la opción. |
| is_correct | BOOLEAN | NO | Si es la respuesta correcta. |
| order_index | INTEGER | NO | |

Índices:
- `idx_exercise_options_exercise ON exercise_options(exercise_id)`

### 6.3 `evaluations`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID de evaluación (ej: `MAT-ARI-001-M01-E01`). PK. |
| lesson_id | TEXT | SÍ | FK → `lessons(id)`. Puede ser nula si es evaluación de curso. |
| course_id | TEXT | SÍ | FK → `courses(id)`. Puede ser nula si es de lección. |
| title | TEXT | NO | Título de la evaluación. |
| type | TEXT | NO | `diagnostic`, `formative`, `practice`, `integrative`, `final`. |
| passing_score | INTEGER | NO | Puntaje mínimo para aprobar (0-100). |
| max_score | INTEGER | NO | Puntaje máximo posible. |
| instructions | TEXT | SÍ | Instrucciones para el estudiante. |
| created_at | TIMESTAMPTZ | NO | |

Restricciones:
- `FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE`
- `FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE`
- `CHECK (type IN ('diagnostic','formative','practice','integrative','final'))`
- `CHECK (passing_score >= 0 AND passing_score <= 100)`
- `CHECK (max_score > 0)`

Índices:
- `idx_evaluations_lesson ON evaluations(lesson_id)`
- `idx_evaluations_course ON evaluations(course_id)`
- `idx_evaluations_type ON evaluations(type)`

### 6.4 `evaluation_questions`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| evaluation_id | TEXT | NO | FK → `evaluations(id)`. |
| question_text | TEXT | NO | Texto de la pregunta. |
| question_type | TEXT | NO | `multiple_choice`, `short_answer`, `code`, `essay`. |
| points | INTEGER | NO | Puntaje de la pregunta. |
| order_index | INTEGER | NO | |

Restricciones:
- `FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE`

Índices:
- `idx_evaluation_questions_eval ON evaluation_questions(evaluation_id)`

---

## 7. Tablas de proyectos

### 7.1 `projects`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID del proyecto (ej: `MAT-ARI-001-P01`). PK. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| title | TEXT | NO | Título del proyecto. |
| description | TEXT | NO | Descripción del proyecto. |
| requirements | TEXT[] | SÍ | Requisitos del proyecto. |
| rubric | JSONB | SÍ | Rúbrica de evaluación estructurada. |
| deliverables | TEXT[] | SÍ | Entregables esperados. |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

Restricciones:
- `FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE`

Índices:
- `idx_projects_course ON projects(course_id)`

---

## 8. Tablas de grafo de conocimientos (conceptos)

### 8.1 `concepts`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID del concepto (ej: `derivada`, `vector`). PK. |
| name | TEXT | NO | Nombre del concepto. |
| description | TEXT | SÍ | Definición breve. |
| created_at | TIMESTAMPTZ | NO | |

### 8.2 `concept_relations`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| concept_id | TEXT | NO | FK → `concepts(id)`. Origen. |
| related_concept_id | TEXT | NO | FK → `concepts(id)`. Destino. |
| relation_type | TEXT | NO | `prerequisite`, `application`, `related`, `advanced`. |
| description | TEXT | SÍ | |

Restricciones:
- `FOREIGN KEY (concept_id) REFERENCES concepts(id) ON DELETE CASCADE`
- `FOREIGN KEY (related_concept_id) REFERENCES concepts(id) ON DELETE CASCADE`
- `CHECK (relation_type IN ('prerequisite','application','related','advanced'))`

Índices:
- `idx_concept_relations_concept ON concept_relations(concept_id)`
- `idx_concept_relations_related ON concept_relations(related_concept_id)`

### 8.3 `concept_courses` (concepto se enseña en qué cursos)

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| concept_id | TEXT | NO | FK → `concepts(id)`. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| relation_type | TEXT | NO | `teaches`, `uses`. |

Índices:
- `idx_concept_courses_concept ON concept_courses(concept_id)`
- `idx_concept_courses_course ON concept_courses(course_id)`

### 8.4 `concept_lessons` (concepto aparece en qué lecciones)

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| concept_id | TEXT | NO | FK → `concepts(id)`. |
| lesson_id | TEXT | NO | FK → `lessons(id)`. |
| relation_type | TEXT | NO | `teaches`, `uses`, `reviews`. |

Índices:
- `idx_concept_lessons_concept ON concept_lessons(concept_id)`
- `idx_concept_lessons_lesson ON concept_lessons(lesson_id)`

---

## 9. Tablas de progreso del estudiante

### 9.1 `students`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| email | TEXT | NO | Único. |
| name | TEXT | NO | |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

Índices:
- `idx_students_email ON students(email)` (UNIQUE)

### 9.2 `student_enrollments`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| student_id | UUID | NO | FK → `students(id)`. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| enrolled_at | TIMESTAMPTZ | NO | |
| completed_at | TIMESTAMPTZ | SÍ | |

Restricciones:
- `FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE`
- `FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE`
- `UNIQUE (student_id, course_id)`

Índices:
- `idx_student_enrollments_student ON student_enrollments(student_id)`
- `idx_student_enrollments_course ON student_enrollments(course_id)`

### 9.3 `student_lesson_progress`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| student_id | UUID | NO | FK → `students(id)`. |
| lesson_id | TEXT | NO | FK → `lessons(id)`. |
| status | TEXT | NO | `not_started`, `in_progress`, `practiced`, `mastered`. |
| started_at | TIMESTAMPTZ | SÍ | |
| completed_at | TIMESTAMPTZ | SÍ | |
| time_spent_minutes | INTEGER | SÍ | Tiempo total invertido. |
| attempts | INTEGER | NO DEFAULT 0 | Número de intentos de evaluación. |

Restricciones:
- `FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE`
- `FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE`
- `CHECK (status IN ('not_started','in_progress','practiced','mastered'))`
- `UNIQUE (student_id, lesson_id)`

Índices:
- `idx_student_lesson_progress_student ON student_lesson_progress(student_id)`
- `idx_student_lesson_progress_lesson ON student_lesson_progress(lesson_id)`
- `idx_student_lesson_progress_status ON student_lesson_progress(status)`

### 9.4 `student_evaluation_attempts`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| student_id | UUID | NO | FK → `students(id)`. |
| evaluation_id | TEXT | NO | FK → `evaluations(id)`. |
| score | INTEGER | NO | Puntaje obtenido (0-max_score). |
| max_score | INTEGER | NO | Puntaje máximo. |
| passed | BOOLEAN | NO | Si aprobó (score >= passing_score). |
| attempted_at | TIMESTAMPTZ | NO | |
| answers | JSONB | SÍ | Respuestas del estudiante (estructura flexible). |

Restricciones:
- `FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE`
- `FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE`

Índices:
- `idx_student_evaluation_attempts_student ON student_evaluation_attempts(student_id)`
- `idx_student_evaluation_attempts_eval ON student_evaluation_attempts(evaluation_id)`

---

## 10. Tablas de rutas de aprendizaje

### 10.1 `learning_paths`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | TEXT | NO | ID de la ruta (ej: `PATH-DSIA-001`). PK. |
| name | TEXT | NO | Nombre de la ruta. |
| description | TEXT | SÍ | Descripción del itinerario. |
| faculty_id | TEXT | SÍ | FK → `faculties(id)`. |
| estimated_weeks | INTEGER | SÍ | Duración estimada en semanas. |
| created_at | TIMESTAMPTZ | NO | |
| updated_at | TIMESTAMPTZ | NO | |

### 10.2 `path_courses`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| path_id | TEXT | NO | FK → `learning_paths(id)`. |
| course_id | TEXT | NO | FK → `courses(id)`. |
| order_index | INTEGER | NO | Orden dentro de la ruta. |
| block | TEXT | SÍ | Bloque al que pertenece (ej: "Bloque 1"). |
| is_required | BOOLEAN | NO DEFAULT true | Si es obligatorio dentro de la ruta. |

Restricciones:
- `FOREIGN KEY (path_id) REFERENCES learning_paths(id) ON DELETE CASCADE`
- `FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE`
- `UNIQUE (path_id, course_id)`

Índices:
- `idx_path_courses_path ON path_courses(path_id)`
- `idx_path_courses_path_order ON path_courses(path_id, order_index)`

---

## 11. Control de versiones y metadatos

### 11.1 `content_versions`

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| id | UUID | NO | PK. |
| entity_type | TEXT | NO | `course`, `module`, `lesson`, `evaluation`, `project`. |
| entity_id | TEXT | NO | ID de la entidad versionada. |
| version | TEXT | NO | Versión semver (ej: `1.0.0`). |
| changelog | TEXT | SÍ | Descripción de cambios. |
| created_at | TIMESTAMPTZ | NO | |
| created_by | TEXT | SÍ | Responsable del cambio. |

Índices:
- `idx_content_versions_entity ON content_versions(entity_type, entity_id)`

---

## 12. Índices recomendados para consultas frecuentes

```sql
-- Buscar cursos publicados por facultad
CREATE INDEX idx_courses_faculty_status ON courses(faculty_id, status);

-- Buscar lecciones de un módulo ordenadas
CREATE INDEX idx_lessons_module_order ON lessons(module_id, order_index);

-- Buscar progreso de un estudiante por curso
CREATE INDEX idx_student_progress_student_lesson ON student_lesson_progress(student_id, lesson_id);

-- Buscar prerrequisitos de un curso
CREATE INDEX idx_course_prerequisites_course_type ON course_prerequisites(course_id, type);

-- Búsqueda de conceptos por nombre
CREATE INDEX idx_concepts_name ON concepts(name);
```

---

## 13. Script de ejemplo: insertar el curso piloto MAT-ARI-001

```sql
-- Facultad
INSERT INTO faculties (id, name, description, priority) VALUES
('MAT', 'Matemáticas', 'Fundamento transversal para ciencias, ingeniería, computación, economía e investigación.', 1);

-- Departamento
INSERT INTO departments (id, faculty_id, name, description) VALUES
('MAT-ARI', 'MAT', 'Aritmética', 'Números naturales, operaciones básicas, fracciones, decimales, porcentajes.');

-- Curso
INSERT INTO courses (id, slug, title, faculty_id, department_id, description, academic_level, depth_levels, estimated_duration, version, status) VALUES
('MAT-ARI-001', 'aritmetica-desde-cero', 'Aritmética desde cero', 'MAT', 'MAT-ARI',
 'Curso introductorio de aritmética para personas sin conocimientos previos de matemáticas.',
 'L0', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft');

-- Módulo
INSERT INTO modules (id, course_id, title, description, order_index) VALUES
('MAT-ARI-001-M01', 'MAT-ARI-001', 'Los números naturales', 'Conteo, lectura y escritura de números', 1);

-- Lección
INSERT INTO lessons (id, module_id, title, type, content, objectives, order_index) VALUES
('MAT-ARI-001-M01-L001', 'MAT-ARI-001-M01', '¿Qué son los números naturales?', 'theory',
 '{"sections": [{"title": "Introducción", "content": "Los números naturales son los primeros números que aprendemos..."}]}',
 ARRAY['Identificar qué es un número natural', 'Usar números naturales para contar objetos'], 1);
```

---

## 14. Control de versiones del documento

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del esquema de base de datos | Open Knowledge |
