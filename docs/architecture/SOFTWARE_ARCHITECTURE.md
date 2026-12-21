# Open Knowledge — Documento de Arquitectura de Software

**Proyecto:** Open Knowledge — Universidad Digital Multidisciplinaria L0-L4  
**Versión:** 1.0 (Fase 1 — Normalización Académica)  
**Fecha:** 21 de diciembre de 2026  
**Estado:** Borrador — documento de arquitectura, sin implementar cambios técnicos todavía  
**Autor:** Auditoría Fase 1  

---

## 1. Propósito

Este documento define la arquitectura de software de Open Knowledge. Se crea como parte de la Fase 1 (Normalización Académica) para establecer una referencia técnica antes de cualquier migración física, desarrollo de nuevas funcionalidades o implementación de backend.

Este documento **no implementa cambios técnicos**. Es una especificación de referencia para fases futuras.

---

## 2. Alcance y límites

| Incluido | No incluido (fase futura) |
|----------|---------------------------|
| Arquitectura actual del portal estático | Implementación de backend |
| Modelo de datos actual (localStorage + catálogos JS) | Autenticación de usuarios |
| Estructura de carpetas y documentación | Sincronización de progreso entre dispositivos |
| Esquema de referencia PostgreSQL | Migración física de carpetas |
| Especificación de componentes frontend | Cambios en arquitectura de persistencia |

---

## 3. Arquitectura actual (estado real al 21 de diciembre de 2026)

### 3.1. Visión general

El portal es una aplicación estática de página única (SPA) sin build step, escrita en JavaScript ES5-compatible (`var`, `function`, sin transpilador), con un solo archivo CSS y HTML semántico. Se ejecuta directamente en el navegador (doble clic en `index.html`) o mediante un servidor local (`iniciar.bat` → Python `http.server` o Node `serve` en puerto 8080).

### 3.2. Capas

| Capa | Tecnología | Ubicación | Responsabilidad |
|------|-----------|-----------|-----------------|
| Presentación | HTML5 + CSS3 | `index.html`, `assets/css/style.css` | UI del portal, temas, vistas grid/lista |
| Lógica de aplicación | JavaScript ES5 | `assets/js/components/*.js` | Renderizado, navegación, progreso, filtros |
| Datos de catálogo | JavaScript (`window.CURSOS_*`) | `data/catalog/cursos-l0.js`, `cursos-l1-l4.js`, `courses.js` | Metadatos de 767 cursos |
| Almacenamiento de progreso | localStorage (clave `progreso_cursos_v1`) | Navegador del usuario | Progreso local por curso/lección |
| Esquema BD referencia | PostgreSQL SQL | `open_knowledge_schema.sql` | Referencia no conectada (20+ tablas) |
| Fichas académicas | Markdown | `docs/COURSE_*.md` (773 archivos) | Metadatos académicos de cursos |

### 3.3. Flujo de datos

1. Usuario abre `index.html` (local o servidor local).
2. Se cargan los 3 catálogos JS (`cursos-l0.js`, `cursos-l1-l4.js`, `courses.js`) que poblan `window.CURSOS_L0`, `window.CURSOS_L1_L4`, `window.CURSOS`.
3. `app.js` renderiza la grilla de cursos usando `course-grid.js`, `course-card.js`, `course-filters.js`.
4. Al seleccionar un curso, `course-detail.js` y `lesson-sidebar.js` cargan la vista del curso con barra lateral de lecciones.
5. El progreso se lee/escribe en `localStorage` vía `storage.js` (clave `progreso_cursos_v1`).
6. No hay comunicación con servidor ni backend.

### 3.4. Componentes frontend

| Componente | Archivo | Responsabilidad |
|------------|---------|-----------------|
| App principal | `assets/js/components/app.js` | Orquestación, navegación entre vistas |
| Catálogo de datos | `assets/js/components/course-data.js` | Acceso a datos de cursos |
| Grilla de cursos | `assets/js/components/course-grid.js` | Renderizado de la grilla |
| Tarjeta de curso | `assets/js/components/course-card.js` | Tarjeta individual de curso |
| Detalle de curso | `assets/js/components/course-detail.js` | Vista detallada y modal |
| Filtros | `assets/js/components/course-filters.js` | Búsqueda y filtros por facultad/nivel/estado |
| Barra lateral de lecciones | `assets/js/components/lesson-sidebar.js` | Navegación de lecciones del curso |
| Reproductor | `assets/js/components/lesson-player.js` | Carga de lección en iframe |
| Progreso UI | `assets/js/components/progress-ui.js` | Barra de progreso y estado |
| Almacenamiento | `assets/js/components/storage.js` | Lectura/escritura localStorage |
| Flujo de publicación | `assets/js/components/publication-workflow.js` | Checklist de publicación |
| Evaluación | `assets/js/components/evaluation-ui.js` | Evaluación de lección |
| Proyecto | `assets/js/components/project-ui.js` | Proyecto integrador con rúbrica |
| Repaso | `assets/js/components/review-ui.js` | Repaso de lección |

---

## 4. Modelo de datos actual

### 4.1. Registro de curso (catálogo JS)

Cada registro en los catálogos JS tiene los siguientes campos (verificados en los 767 registros):

| Campo | Tipo | Obligatorio | Ejemplo |
|-------|------|-------------|---------|
| `id` | Texto | Sí | `mat-ari-001` |
| `titulo` | Texto | Sí | `Aritmética desde cero` |
| `cursoId` | Texto | Sí | `MAT-ARI-001` |
| `facultad` | Texto | Sí | `MAT` |
| `departamento` | Texto | Sí | `MAT-GEN` |
| `nivel` / `nivelAcademico` | Texto | Sí | `L0` |
| `slug` | Texto | Sí | `mat-ari-001` |
| `color` | Texto | Sí | `#2dd4bf` |
| `estadoEditorial` / `status` | Texto | Sí | `published` / `draft` |
| `version` | Texto | Sí | `1.0.0` |
| `fichaAcademica` | Texto | Sí | `content/facultades/.../course.json` |
| `rutaConfig` | Texto | No | `content/facultades/.../config.js` |
| `rutaIndex` | Texto | No | `content/facultades/.../index.html` |
| `prerequisites` | Lista | Sí (pero vacío en todos) | `[]` |
| `objectives` | Lista | Sí | `["..."]` |
| `competencies` | Lista | Sí | `["..."]` |
| `modulosAcademicos` | Lista | No (720 de 767 tienen) | `[{id, titulo, orden, lecciones[]}]` |
| `leccionesTotales` | Entero | Sí | `50` |
| `modulos` | Entero | Sí | `11` |
| `proyectos` | Entero | Sí | `1` |
| `htmlDisponible` | Booleano | Sí | `true` |

### 4.2. Estructura de módulo y lección (dentro de `modulosAcademicos`)

```
Módulo: { id: "M01", titulo: "...", orden: 1, lecciones: [ ... ] }
Lección: { id: "L001", titulo: "...", archivo: "L001.html", orden: 1 }
```

### 4.3. Progreso del estudiante (localStorage)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| Clave | `progreso_cursos_v1` | Clave de localStorage |
| Contenido | JSON | Progreso por curso y lección |

---

## 5. Esquema de referencia (no conectado)

El archivo `open_knowledge_schema.sql` define un esquema PostgreSQL con 20+ tablas para futura integración con backend:

- `faculties`, `departments`, `courses`, `course_prerequisites`
- `course_objectives`, `course_competencies`, `course_audiences`, `course_bibliography`
- `modules`, `lessons`, `lesson_references`, `lesson_relations`
- `exercises`, `exercise_options`, `evaluations`, `evaluation_questions`
- `projects`, `concepts`, `concept_relations`, `concept_courses`, `concept_lessons`
- `students`, `student_enrollments`, `student_lesson_progress`, `student_evaluation_attempts`
- `learning_paths`, `path_courses`, `content_versions`

**Estado:** Referencia solamente. No está conectado al portal estático.

---

## 6. Decisiones arquitectónicas pendientes (Fase 2+)

| Decisión | Descripción | Prioridad |
|----------|-------------|-----------|
| Backend y autenticación | Implementar login de usuario y backend para sincronizar progreso entre dispositivos | P1 |
| Persistencia | Conectar `open_knowledge_schema.sql` o migrar a otra solución | P1 |
| Migración física | Mover `cursos-l0/`, `cursos-l1-l4/`, `programacion/` a `content/facultades/...` | P1 |
| API de catálogo | Exponer los catálogos JS como API o migrar a JSON estático | P2 |
| Build step | Introducir transpilador/bundler (actualmente sin build step) | P3 |

---

## 7. Limitaciones conocidas

1. **Sin autenticación:** El progreso se guarda solo en `localStorage` del navegador. No se sincroniza entre dispositivos.
2. **Sin backend:** No hay servidor de aplicación; todo es estático.
3. **Datos duplicados entre capas:** Las fichas `docs/COURSE_*.md` (Markdown) y los catálogos JS contienen metadatos académicos que pueden divergir.
4. **Prerrequisitos vacíos en JS:** El campo `prerequisites` está vacío en todos los 767 registros del catálogo JS, aunque las fichas MD definen prerrequisitos para 9 cursos.
5. **Escalabilidad:** Cargar los 767 cursos al inicio puede afectar dispositivos con poca memoria.

---

## 8. Hoja de ruta técnica (sin implementar todavía)

```
Fase 1 (actual): Normalización académica — SOLO documentación y auditoría
Fase 2: Migración física y organización de contenido
Fase 3: Backend, autenticación y sincronización de progreso
Fase 4: Build step, optimización y despliegue
```

---

## 9. Apéndice: Estructura de carpetas objetivo

```
open-knowledge/
├── index.html
├── iniciar.bat
├── assets/
│   ├── css/style.css
│   └── js/components/
├── data/
│   ├── faculties/      (metadatos de facultades)
│   ├── departments/    (metadatos de departamentos)
│   ├── courses/        (catálogos de cursos)
│   └── prerequisites/  (grafo de prerrequisitos)
├── content/
│   ├── faculties/.../cursos/<CURSO_ID>/
│   │   ├── config.js
│   │   ├── course.json     (ficha académica)
│   │   ├── index.html
│   │   ├── lecciones/
│   │   └── proyectos/
├── docs/
│   ├── architecture/     (este documento, DATA_MODEL.md, PROJECT_STRUCTURE.md)
│   ├── academic/         (LESSON_STANDARD.md, COURSE_STANDARD.md)
│   ├── roadmap/          (OPEN_KNOWLEDGE_TRANSFORMATION_PLAN.md)
│   └── fase1/            (entregables de Fase 1)
├── scripts/
│   ├── validation/
│   ├── migration/
│   └── maintenance/
├── tests/
│   ├── validation/
│   └── end-to-end/
└── open_knowledge_schema.sql  (referencia BD, no conectado)
```
