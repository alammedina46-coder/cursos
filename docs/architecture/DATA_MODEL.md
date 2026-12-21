# Open Knowledge — Modelo de Datos

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Este documento define el modelo de datos unificado de Open Knowledge. Describe las entidades, relaciones, campos, identificadores y validaciones para cursos, módulos, lecciones, evaluaciones, proyectos, prerrequisitos y progreso del estudiante.

El modelo es independiente de la tecnología de almacenamiento. Actualmente se usa localStorage y archivos JSON/HTML estáticos; el esquema PostgreSQL existente (`open_knowledge_schema.sql`) es una referencia para futura integración con backend.

---

## 2. Entidades principales

### 2.1. Facultad

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Código único de la facultad | `MAT` |
| `nombre` | Texto | Nombre completo | `Matemáticas` |
| `descripcion` | Texto | Enfoque de la facultad | `Fundamento transversal...` |
| `color` | Texto | Color hex para UI | `#2dd4bf` |
| `nivel_defecto` | Texto | Nivel académico por defecto | `L0` |

### 2.2. Departamento

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Código único del departamento | `MAT-ALG` |
| `facultad_id` | Texto | Referencia a Facultad | `MAT` |
| `nombre` | Texto | Nombre del departamento | `Álgebra` |
| `descripcion` | Texto | Alcance del departamento | `Ecuaciones, expresiones...` |

### 2.3. Curso

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Identificador permanente (`FAC-DEP-NNN`) | `MAT-ALG-001` |
| `slug` | Texto | Identificador para URLs | `mat-algebra-elemental` |
| `titulo` | Texto | Título oficial | `Álgebra elemental` |
| `facultad_id` | Texto | Referencia a Facultad | `MAT` |
| `departamento_id` | Texto | Referencia a Departamento | `MAT-ALG` |
| `descripcion` | Texto | Descripción breve (2-4 oraciones) | `Números enteros, operaciones...` |
| `nivel_academico` | Texto | L0, L1, L2, L3 o L4 | `L0-L1` |
| `niveles_profundidad` | Lista | Rango de niveles | `["L0", "L1"]` |
| `audiencia` | Lista | Público objetivo | `["beginners"]` |
| `prerrequisitos` | Lista | Referencias a otros cursos | `[{curso_id: "MAT-ARI-001", tipo: "required"}]` |
| `objetivos` | Lista | Objetivos de aprendizaje medibles | `["Resolver ecuaciones lineales"]` |
| `competencias` | Lista | Qué podrá hacer el estudiante | `["Plantear y resolver ecuaciones"]` |
| `duracion_estimada` | Texto | Tiempo orientativo | `8-10 semanas` |
| `version` | Texto | Versión semver | `1.0.0` |
| `estado_editorial` | Texto | `draft`, `review`, `published`, `archived` | `draft` |
| `ultima_revision` | Fecha | Fecha de última revisión | `2026-12-15` |
| `revisor` | Texto | Responsable de revisión | `null` |
| `ficha_academica` | Texto | Ruta al archivo de ficha | `docs/COURSE_MAT_ALG_001.md` |
| `modulos` | Lista | Módulos del curso | Ver entidad Módulo |
| `evaluaciones` | Lista | Evaluaciones del curso | Ver entidad Evaluación |
| `proyecto_final` | Objeto/null | Proyecto integrador | Ver entidad Proyecto |
| `bibliografia` | Lista | Fuentes verificables | `[{autor, titulo, año, url}]` |

### 2.4. Módulo

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Identificador dentro del curso | `M01` |
| `curso_id` | Texto | Referencia al curso | `MAT-ALG-001` |
| `titulo` | Texto | Título del módulo | `Números enteros` |
| `orden` | Entero | Orden secuencial | `1` |
| `lecciones` | Lista | Lecciones del módulo | Ver entidad Lección |

### 2.5. Lección

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Identificador completo | `MAT-ALG-001-M01-L001` |
| `modulo_id` | Texto | Referencia al módulo | `M01` |
| `titulo` | Texto | Título de la lección | `Suma de enteros` |
| `archivo` | Texto | Ruta al archivo HTML/Markdown | `lecciones/modulo-1/L001.html` |
| `objetivos` | Lista | Objetivos de la lección | `["Sumar dos enteros"]` |
| `previos` | Texto | Conocimientos previos necesarios | `Suma de números naturales` |
| `duracion_estimada` | Texto | Tiempo orientativo | `30 minutos` |

### 2.6. Evaluación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Identificador | `MAT-ALG-001-E01` |
| `curso_id` | Texto | Referencia al curso | `MAT-ALG-001` |
| `tipo` | Texto | `diagnostica`, `formativa`, `practica`, `integradora`, `final` | `formativa` |
| `objetivos_evaluados` | Lista | Objetivos verificados | `["Resolver ecuaciones lineales"]` |
| `criterio_aprobacion` | Texto | Condición para aprobar | `>= 70%` |
| `preguntas` | Lista | Preguntas o tareas | `[{texto, tipo, respuesta_correcta}]` |

### 2.7. Proyecto

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Identificador | `MAT-ALG-001-P01` |
| `curso_id` | Texto | Referencia al curso | `MAT-ALG-001` |
| `titulo` | Texto | Título del proyecto | `Sistema de gestión de inventarios` |
| `descripcion` | Texto | Qué se debe entregar | `Programa que gestione productos...` |
| `entregables` | Lista | Archivos o trabajos requeridos | `["codigo.py", "documentacion.md"]` |
| `rubrica` | Objeto | Criterios de evaluación | `{criterios: [...], puntaje_maximo: 100}` |

### 2.8. Progreso del estudiante

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `estudiante_id` | Texto | Identificador del estudiante | `local` (sin autenticación) |
| `curso_id` | Texto | Referencia al curso | `MAT-ALG-001` |
| `leccion_id` | Texto | Referencia a la lección | `MAT-ALG-001-M01-L001` |
| `estado` | Texto | `no_iniciado`, `en_curso`, `practicado`, `dominado` | `dominado` |
| `completada_en` | Fecha | Fecha de completado | `2026-12-15T10:30:00` |
| `intentos` | Entero | Número de intentos | `1` |
| `resultado` | Decimal | Puntuación obtenida | `85.5` |

---

## 3. Relaciones

```
Facultad 1:N Departamento
Departamento 1:N Curso
Curso 1:N Módulo
Módulo 1:N Lección
Curso 1:N Evaluación
Curso 1:N Proyecto (0..1)
Curso 1:N Prerrequisito (autoreferencial)
Estudiante 1:N Progreso
Progreso N:1 Lección
```

---

## 4. Validaciones

| Validación | Descripción |
|------------|-------------|
| IDs únicos | Cada `id` de curso, módulo, lección debe ser único globalmente |
| Prerrequisitos existen | Cada referencia a otro curso debe apuntar a un curso existente |
| Sin ciclos | El grafo de prerrequisitos no debe tener ciclos |
| Módulos vinculados | Cada módulo debe pertenecer a un curso existente |
| Lecciones vinculadas | Cada lección debe pertenecer a un módulo existente |
| Estados válidos | `estado_editorial` debe ser uno de: `draft`, `review`, `published`, `archived` |
| Niveles válidos | `nivel_academico` debe ser uno de: `L0`, `L1`, `L2`, `L3`, `L4` |
| Bibliografía verificable | Cada entrada debe tener autor, título y año como mínimo |

---

## 5. Esquema PostgreSQL existente

El archivo `open_knowledge_schema.sql` define 20+ tablas incluyendo:

- `faculties`, `departments`, `courses`, `course_prerequisites`
- `course_objectives`, `course_competencies`, `course_audiences`, `course_bibliography`
- `modules`, `lessons`, `lesson_references`, `lesson_relations`
- `exercises`, `exercise_options`, `evaluations`, `evaluation_questions`
- `projects`, `concepts`, `concept_relations`, `concept_courses`, `concept_lessons`
- `students`, `student_enrollments`, `student_lesson_progress`, `student_evaluation_attempts`
- `learning_paths`, `path_courses`, `content_versions`

Este esquema es una referencia para futura integración con backend. Actualmente no está conectado al portal estático.

---

## 6. Almacenamiento actual

| Dato | Ubicación | Formato |
|------|-----------|---------|
| Catálogo de cursos | `courses.js`, `cursos-l0.js`, `cursos-l1-l4.js` | JavaScript (`window.CURSOS_*`) |
| Configuración de curso | `cursos-l0/<id>/config.js`, `cursos-l1-l4/<id>/config.js` | JavaScript (`window.CURSO_CONFIG`) |
| Lecciones | `cursos-l0/<id>/lecciones/<modulo>/L001.html` | HTML estático |
| Fichas académicas | `docs/COURSE_*.md` | Markdown |
| Progreso del estudiante | `localStorage` (clave `progreso_cursos_v1`) | JSON |
| Preferencias | `localStorage` (clave `ok_preferences`) | JSON |
| Esquema BD | `open_knowledge_schema.sql` | SQL (referencia) |

@1688@