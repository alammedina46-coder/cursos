-- ============================================================================
-- Open Knowledge - Esquema de base de datos (PostgreSQL)
-- Generado a partir de docs/DATABASE_SCHEMA.md (versión 1.0.0)
-- Fecha: 6 de diciembre de 2026
-- ============================================================================

-- Habilitar extensión UUID si es necesario
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 3. Tablas maestras (configuración académica)
-- ============================================================================

-- 3.1 faculties
CREATE TABLE faculties (
    id           TEXT      NOT NULL,
    name         TEXT      NOT NULL,
    description  TEXT,
    priority     INTEGER,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_faculties PRIMARY KEY (id)
);

-- 3.2 departments
CREATE TABLE departments (
    id           TEXT      NOT NULL,
    faculty_id   TEXT      NOT NULL,
    name         TEXT      NOT NULL,
    description  TEXT,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_departments PRIMARY KEY (id),
    CONSTRAINT fk_departments_faculty FOREIGN KEY (faculty_id) REFERENCES faculties(id)
);

CREATE INDEX idx_departments_faculty ON departments(faculty_id);

-- ============================================================================
-- 4. Tablas de cursos
-- ============================================================================

-- 4.1 courses
CREATE TABLE courses (
    id               TEXT       NOT NULL,
    slug             TEXT       NOT NULL,
    title            TEXT       NOT NULL,
    faculty_id       TEXT       NOT NULL,
    department_id    TEXT       NOT NULL,
    description      TEXT       NOT NULL,
    academic_level   TEXT       NOT NULL,
    depth_levels     TEXT[]     NOT NULL DEFAULT '{}',
    estimated_duration TEXT,
    final_project_id TEXT,
    version          TEXT       NOT NULL DEFAULT '1.0.0',
    status           TEXT       NOT NULL DEFAULT 'draft',
    last_reviewed    TIMESTAMPTZ,
    reviewer         TEXT,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_courses PRIMARY KEY (id),
    CONSTRAINT fk_courses_faculty FOREIGN KEY (faculty_id) REFERENCES faculties(id),
    CONSTRAINT fk_courses_department FOREIGN KEY (department_id) REFERENCES departments(id),
    CONSTRAINT fk_courses_final_project FOREIGN KEY (final_project_id) REFERENCES projects(id),
    CONSTRAINT chk_courses_academic_level CHECK (academic_level IN ('L0','L1','L2','L3','L4')),
    CONSTRAINT chk_courses_status CHECK (status IN ('draft','review','published','archived')),
    CONSTRAINT uq_courses_slug UNIQUE (slug)
);

CREATE INDEX idx_courses_faculty ON courses(faculty_id);
CREATE INDEX idx_courses_department ON courses(department_id);
CREATE INDEX idx_courses_status ON courses(status);
CREATE INDEX idx_courses_slug ON courses(slug);

-- 4.2 course_prerequisites
CREATE TABLE course_prerequisites (
    id                   UUID        NOT NULL DEFAULT uuid_generate_v4(),
    course_id            TEXT        NOT NULL,
    prerequisite_course_id TEXT      NOT NULL,
    type                 TEXT        NOT NULL,
    reason               TEXT,
    created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_course_prerequisites PRIMARY KEY (id),
    CONSTRAINT fk_course_prerequisites_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT fk_course_prerequisites_prereq FOREIGN KEY (prerequisite_course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT chk_course_prerequisites_type CHECK (type IN ('required','recommended','complementary')),
    CONSTRAINT uq_course_prerequisites_pair UNIQUE (course_id, prerequisite_course_id)
);

CREATE INDEX idx_course_prerequisites_course ON course_prerequisites(course_id);
CREATE INDEX idx_course_prerequisites_prereq ON course_prerequisites(prerequisite_course_id);

-- 4.3 course_objectives
CREATE TABLE course_objectives (
    id          UUID        NOT NULL DEFAULT uuid_generate_v4(),
    course_id   TEXT        NOT NULL,
    objective   TEXT        NOT NULL,
    order_index INTEGER     NOT NULL,
    CONSTRAINT pk_course_objectives PRIMARY KEY (id),
    CONSTRAINT fk_course_objectives_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_course_objectives_course ON course_objectives(course_id);

-- 4.4 course_competencies
CREATE TABLE course_competencies (
    id          UUID        NOT NULL DEFAULT uuid_generate_v4(),
    course_id   TEXT        NOT NULL,
    competency  TEXT        NOT NULL,
    order_index INTEGER     NOT NULL,
    CONSTRAINT pk_course_competencies PRIMARY KEY (id),
    CONSTRAINT fk_course_competencies_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_course_competencies_course ON course_competencies(course_id);

-- 4.5 course_audiences
CREATE TABLE course_audiences (
    id         UUID   NOT NULL DEFAULT uuid_generate_v4(),
    course_id  TEXT   NOT NULL,
    audience   TEXT   NOT NULL,
    CONSTRAINT pk_course_audiences PRIMARY KEY (id),
    CONSTRAINT fk_course_audiences_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_course_audiences_course ON course_audiences(course_id);

-- 4.6 course_bibliography
CREATE TABLE course_bibliography (
    id           UUID        NOT NULL DEFAULT uuid_generate_v4(),
    course_id    TEXT        NOT NULL,
    title        TEXT        NOT NULL,
    author       TEXT,
    year         INTEGER,
    type         TEXT        NOT NULL,
    url          TEXT,
    accessed_date DATE,
    CONSTRAINT pk_course_bibliography PRIMARY KEY (id),
    CONSTRAINT fk_course_bibliography_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_course_bibliography_course ON course_bibliography(course_id);

-- ============================================================================
-- 5. Tablas de módulos y lecciones
-- ============================================================================

-- 5.1 modules
CREATE TABLE modules (
    id             TEXT       NOT NULL,
    course_id      TEXT       NOT NULL,
    title          TEXT       NOT NULL,
    description    TEXT,
    order_index    INTEGER    NOT NULL,
    learning_objectives TEXT[],
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_modules PRIMARY KEY (id),
    CONSTRAINT fk_modules_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_modules_course ON modules(course_id);
CREATE INDEX idx_modules_course_order ON modules(course_id, order_index);

-- 5.2 lessons
CREATE TABLE lessons (
    id                  TEXT        NOT NULL,
    module_id           TEXT        NOT NULL,
    title               TEXT        NOT NULL,
    type                TEXT        NOT NULL,
    content             JSONB       NOT NULL,
    objectives          TEXT[],
    prerequisites_knowledge TEXT[],
    order_index         INTEGER     NOT NULL,
    estimated_minutes   INTEGER,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_lessons PRIMARY KEY (id),
    CONSTRAINT fk_lessons_module FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE,
    CONSTRAINT chk_lessons_type CHECK (type IN ('theory','practice','laboratory','project','research','review','assessment'))
);

CREATE INDEX idx_lessons_module ON lessons(module_id);
CREATE INDEX idx_lessons_module_order ON lessons(module_id, order_index);
CREATE INDEX idx_lessons_type ON lessons(type);

-- 5.3 lesson_references
CREATE TABLE lesson_references (
    id     UUID   NOT NULL DEFAULT uuid_generate_v4(),
    lesson_id TEXT NOT NULL,
    title  TEXT   NOT NULL,
    author TEXT,
    year   INTEGER,
    type   TEXT   NOT NULL,
    url    TEXT,
    CONSTRAINT pk_lesson_references PRIMARY KEY (id),
    CONSTRAINT fk_lesson_references_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
);

CREATE INDEX idx_lesson_references_lesson ON lesson_references(lesson_id);

-- 5.4 lesson_relations
CREATE TABLE lesson_relations (
    id                UUID   NOT NULL DEFAULT uuid_generate_v4(),
    lesson_id         TEXT   NOT NULL,
    related_lesson_id TEXT   NOT NULL,
    relation_type     TEXT   NOT NULL,
    description       TEXT,
    CONSTRAINT pk_lesson_relations PRIMARY KEY (id),
    CONSTRAINT fk_lesson_relations_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    CONSTRAINT fk_lesson_relations_related FOREIGN KEY (related_lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    CONSTRAINT chk_lesson_relations_type CHECK (relation_type IN ('prerequisite','recommended','complementary','application','advanced')),
    CONSTRAINT uq_lesson_relations_triplet UNIQUE (lesson_id, related_lesson_id, relation_type)
);

CREATE INDEX idx_lesson_relations_lesson ON lesson_relations(lesson_id);
CREATE INDEX idx_lesson_relations_related ON lesson_relations(related_lesson_id);

-- ============================================================================
-- 6. Tablas de ejercicios y evaluaciones
-- ============================================================================

-- 6.1 exercises
CREATE TABLE exercises (
    id          UUID        NOT NULL DEFAULT uuid_generate_v4(),
    lesson_id   TEXT        NOT NULL,
    title       TEXT        NOT NULL,
    statement   TEXT        NOT NULL,
    solution    TEXT,
    difficulty  TEXT        NOT NULL,
    type        TEXT        NOT NULL,
    order_index INTEGER     NOT NULL,
    CONSTRAINT pk_exercises PRIMARY KEY (id),
    CONSTRAINT fk_exercises_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    CONSTRAINT chk_exercises_difficulty CHECK (difficulty IN ('easy','medium','hard')),
    CONSTRAINT chk_exercises_type CHECK (type IN ('multiple_choice','code','short_answer','project'))
);

CREATE INDEX idx_exercises_lesson ON exercises(lesson_id);

-- 6.2 exercise_options (para múltiple choice)
CREATE TABLE exercise_options (
    id           UUID   NOT NULL DEFAULT uuid_generate_v4(),
    exercise_id  UUID   NOT NULL,
    option_text  TEXT   NOT NULL,
    is_correct   BOOLEAN NOT NULL DEFAULT false,
    order_index  INTEGER NOT NULL,
    CONSTRAINT pk_exercise_options PRIMARY KEY (id),
    CONSTRAINT fk_exercise_options_exercise FOREIGN KEY (exercise_id) REFERENCES exercises(id) ON DELETE CASCADE
);

CREATE INDEX idx_exercise_options_exercise ON exercise_options(exercise_id);

-- 6.3 evaluations
CREATE TABLE evaluations (
    id             TEXT       NOT NULL,
    lesson_id      TEXT,
    course_id      TEXT,
    title          TEXT       NOT NULL,
    type           TEXT       NOT NULL,
    passing_score  INTEGER    NOT NULL,
    max_score      INTEGER    NOT NULL,
    instructions   TEXT,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_evaluations PRIMARY KEY (id),
    CONSTRAINT fk_evaluations_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    CONSTRAINT fk_evaluations_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT chk_evaluations_type CHECK (type IN ('diagnostic','formative','practice','integrative','final')),
    CONSTRAINT chk_evaluations_passing_score CHECK (passing_score >= 0 AND passing_score <= 100),
    CONSTRAINT chk_evaluations_max_score CHECK (max_score > 0)
);

CREATE INDEX idx_evaluations_lesson ON evaluations(lesson_id);
CREATE INDEX idx_evaluations_course ON evaluations(course_id);
CREATE INDEX idx_evaluations_type ON evaluations(type);

-- 6.4 evaluation_questions
CREATE TABLE evaluation_questions (
    id            UUID   NOT NULL DEFAULT uuid_generate_v4(),
    evaluation_id TEXT   NOT NULL,
    question_text TEXT   NOT NULL,
    question_type TEXT   NOT NULL,
    points        INTEGER NOT NULL,
    order_index   INTEGER NOT NULL,
    CONSTRAINT pk_evaluation_questions PRIMARY KEY (id),
    CONSTRAINT fk_evaluation_questions_eval FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE
);

CREATE INDEX idx_evaluation_questions_eval ON evaluation_questions(evaluation_id);

-- ============================================================================
-- 7. Tablas de proyectos
-- ============================================================================

-- 7.1 projects
CREATE TABLE projects (
    id          TEXT       NOT NULL,
    course_id   TEXT       NOT NULL,
    title       TEXT       NOT NULL,
    description TEXT       NOT NULL,
    requirements TEXT[],
    rubric      JSONB,
    deliverables TEXT[],
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_projects PRIMARY KEY (id),
    CONSTRAINT fk_projects_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_projects_course ON projects(course_id);

-- ============================================================================
-- 8. Tablas de grafo de conocimientos (conceptos)
-- ============================================================================

-- 8.1 concepts
CREATE TABLE concepts (
    id          TEXT      NOT NULL,
    name        TEXT      NOT NULL,
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_concepts PRIMARY KEY (id)
);

-- 8.2 concept_relations
CREATE TABLE concept_relations (
    id                 UUID   NOT NULL DEFAULT uuid_generate_v4(),
    concept_id         TEXT   NOT NULL,
    related_concept_id TEXT   NOT NULL,
    relation_type      TEXT   NOT NULL,
    description        TEXT,
    CONSTRAINT pk_concept_relations PRIMARY KEY (id),
    CONSTRAINT fk_concept_relations_concept FOREIGN KEY (concept_id) REFERENCES concepts(id) ON DELETE CASCADE,
    CONSTRAINT fk_concept_relations_related FOREIGN KEY (related_concept_id) REFERENCES concepts(id) ON DELETE CASCADE,
    CONSTRAINT chk_concept_relations_type CHECK (relation_type IN ('prerequisite','application','related','advanced'))
);

CREATE INDEX idx_concept_relations_concept ON concept_relations(concept_id);
CREATE INDEX idx_concept_relations_related ON concept_relations(related_concept_id);

-- 8.3 concept_courses
CREATE TABLE concept_courses (
    id          UUID   NOT NULL DEFAULT uuid_generate_v4(),
    concept_id  TEXT   NOT NULL,
    course_id   TEXT   NOT NULL,
    relation_type TEXT NOT NULL,
    CONSTRAINT pk_concept_courses PRIMARY KEY (id),
    CONSTRAINT fk_concept_courses_concept FOREIGN KEY (concept_id) REFERENCES concepts(id) ON DELETE CASCADE,
    CONSTRAINT fk_concept_courses_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE INDEX idx_concept_courses_concept ON concept_courses(concept_id);
CREATE INDEX idx_concept_courses_course ON concept_courses(course_id);

-- 8.4 concept_lessons
CREATE TABLE concept_lessons (
    id         UUID   NOT NULL DEFAULT uuid_generate_v4(),
    concept_id TEXT   NOT NULL,
    lesson_id  TEXT   NOT NULL,
    relation_type TEXT NOT NULL,
    CONSTRAINT pk_concept_lessons PRIMARY KEY (id),
    CONSTRAINT fk_concept_lessons_concept FOREIGN KEY (concept_id) REFERENCES concepts(id) ON DELETE CASCADE,
    CONSTRAINT fk_concept_lessons_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
);

CREATE INDEX idx_concept_lessons_concept ON concept_lessons(concept_id);
CREATE INDEX idx_concept_lessons_lesson ON concept_lessons(lesson_id);

-- ============================================================================
-- 9. Tablas de progreso del estudiante
-- ============================================================================

-- 9.1 students
CREATE TABLE students (
    id         UUID        NOT NULL DEFAULT uuid_generate_v4(),
    email      TEXT        NOT NULL,
    name       TEXT        NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_students PRIMARY KEY (id),
    CONSTRAINT uq_students_email UNIQUE (email)
);

CREATE INDEX idx_students_email ON students(email);

-- 9.2 student_enrollments
CREATE TABLE student_enrollments (
    id          UUID        NOT NULL DEFAULT uuid_generate_v4(),
    student_id  UUID        NOT NULL,
    course_id   TEXT        NOT NULL,
    enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    completed_at TIMESTAMPTZ,
    CONSTRAINT pk_student_enrollments PRIMARY KEY (id),
    CONSTRAINT fk_student_enrollments_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_student_enrollments_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT uq_student_enrollments_pair UNIQUE (student_id, course_id)
);

CREATE INDEX idx_student_enrollments_student ON student_enrollments(student_id);
CREATE INDEX idx_student_enrollments_course ON student_enrollments(course_id);

-- 9.3 student_lesson_progress
CREATE TABLE student_lesson_progress (
    id                  UUID        NOT NULL DEFAULT uuid_generate_v4(),
    student_id          UUID        NOT NULL,
    lesson_id           TEXT        NOT NULL,
    status              TEXT        NOT NULL DEFAULT 'not_started',
    started_at          TIMESTAMPTZ,
    completed_at        TIMESTAMPTZ,
    time_spent_minutes  INTEGER,
    attempts            INTEGER     NOT NULL DEFAULT 0,
    CONSTRAINT pk_student_lesson_progress PRIMARY KEY (id),
    CONSTRAINT fk_student_lesson_progress_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_student_lesson_progress_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    CONSTRAINT chk_student_lesson_progress_status CHECK (status IN ('not_started','in_progress','practiced','mastered')),
    CONSTRAINT uq_student_lesson_progress_pair UNIQUE (student_id, lesson_id)
);

CREATE INDEX idx_student_lesson_progress_student ON student_lesson_progress(student_id);
CREATE INDEX idx_student_lesson_progress_lesson ON student_lesson_progress(lesson_id);
CREATE INDEX idx_student_lesson_progress_status ON student_lesson_progress(status);

-- 9.4 student_evaluation_attempts
CREATE TABLE student_evaluation_attempts (
    id           UUID        NOT NULL DEFAULT uuid_generate_v4(),
    student_id   UUID        NOT NULL,
    evaluation_id TEXT       NOT NULL,
    score        INTEGER     NOT NULL,
    max_score    INTEGER     NOT NULL,
    passed       BOOLEAN     NOT NULL,
    attempted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    answers      JSONB,
    CONSTRAINT pk_student_evaluation_attempts PRIMARY KEY (id),
    CONSTRAINT fk_student_evaluation_attempts_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_student_evaluation_attempts_eval FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE
);

CREATE INDEX idx_student_evaluation_attempts_student ON student_evaluation_attempts(student_id);
CREATE INDEX idx_student_evaluation_attempts_eval ON student_evaluation_attempts(evaluation_id);

-- ============================================================================
-- 10. Tablas de rutas de aprendizaje
-- ============================================================================

-- 10.1 learning_paths
CREATE TABLE learning_paths (
    id              TEXT       NOT NULL,
    name            TEXT       NOT NULL,
    description     TEXT,
    faculty_id      TEXT,
    estimated_weeks INTEGER,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_learning_paths PRIMARY KEY (id),
    CONSTRAINT fk_learning_paths_faculty FOREIGN KEY (faculty_id) REFERENCES faculties(id)
);

-- 10.2 path_courses
CREATE TABLE path_courses (
    id          UUID   NOT NULL DEFAULT uuid_generate_v4(),
    path_id     TEXT   NOT NULL,
    course_id   TEXT   NOT NULL,
    order_index INTEGER NOT NULL,
    block       TEXT,
    is_required BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT pk_path_courses PRIMARY KEY (id),
    CONSTRAINT fk_path_courses_path FOREIGN KEY (path_id) REFERENCES learning_paths(id) ON DELETE CASCADE,
    CONSTRAINT fk_path_courses_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT uq_path_courses_pair UNIQUE (path_id, course_id)
);

CREATE INDEX idx_path_courses_path ON path_courses(path_id);
CREATE INDEX idx_path_courses_path_order ON path_courses(path_id, order_index);

-- ============================================================================
-- 11. Control de versiones y metadatos
-- ============================================================================

-- 11.1 content_versions
CREATE TABLE content_versions (
    id          UUID        NOT NULL DEFAULT uuid_generate_v4(),
    entity_type TEXT        NOT NULL,
    entity_id   TEXT        NOT NULL,
    version     TEXT        NOT NULL,
    changelog   TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by  TEXT,
    CONSTRAINT pk_content_versions PRIMARY KEY (id)
);

CREATE INDEX idx_content_versions_entity ON content_versions(entity_type, entity_id);

-- ============================================================================
-- 12. Índices recomendados para consultas frecuentes
-- ============================================================================

-- Buscar cursos publicados por facultad
CREATE INDEX idx_courses_faculty_status ON courses(faculty_id, status);

-- Buscar lecciones de un módulo ordenadas
CREATE INDEX idx_lessons_module_order_cover ON lessons(module_id, order_index);

-- Buscar progreso de un estudiante por curso (via lesson -> module -> course)
CREATE INDEX idx_student_progress_student_lesson ON student_lesson_progress(student_id, lesson_id);

-- Buscar prerrequisitos de un curso por tipo
CREATE INDEX idx_course_prerequisites_course_type ON course_prerequisites(course_id, type);

-- Búsqueda de conceptos por nombre
CREATE INDEX idx_concepts_name ON concepts(name);

-- ============================================================================
-- 13. Script de ejemplo: insertar el curso piloto MAT-ARI-001
-- ============================================================================

-- Facultad
INSERT INTO faculties (id, name, description, priority) VALUES
('MAT', 'Matemáticas', 'Fundamento transversal para ciencias, ingeniería, computación, economía e investigación.', 1);

-- Departamento
INSERT INTO departments (id, faculty_id, name, description) VALUES
('MAT-ARI', 'MAT', 'Aritmética', 'Números naturales, operaciones básicas, fracciones, decimales, porcentajes.');

-- Curso piloto
INSERT INTO courses (id, slug, title, faculty_id, department_id, description, academic_level, depth_levels, estimated_duration, version, status) VALUES
('MAT-ARI-001', 'aritmetica-desde-cero', 'Aritmética desde cero', 'MAT', 'MAT-ARI',
 'Curso introductorio de aritmética para personas sin conocimientos previos de matemáticas.',
 'L0', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft');

-- Módulo ejemplo
INSERT INTO modules (id, course_id, title, description, order_index) VALUES
('MAT-ARI-001-M01', 'MAT-ARI-001', 'Los números naturales', 'Conteo, lectura y escritura de números', 1);

-- Lección ejemplo
INSERT INTO lessons (id, module_id, title, type, content, objectives, order_index) VALUES
('MAT-ARI-001-M01-L001', 'MAT-ARI-001-M01', '¿Qué son los números naturales?', 'theory',
 '{"sections": [{"title": "Introducción", "content": "Los números naturales son los primeros números que aprendemos..."}]}',
 ARRAY['Identificar qué es un número natural', 'Usar números naturales para contar objetos'], 1);

-- ============================================================================
-- Fin del esquema
-- ============================================================================
