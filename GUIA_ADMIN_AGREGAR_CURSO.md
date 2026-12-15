# 🛠️ Open Knowledge — Guía técnica para el administrador/desarrollador

Esta guía está escrita para **tú** (el responsable técnico del proyecto). Explica la arquitectura completa, cómo funciona cada pieza, qué archivos tocar al agregar un curso, y todos los detalles de implementación.

---

## 🏗️ Arquitectura general del portal

Open Knowledge es una plataforma universitaria digital L0-L4 con 16 facultades y 278 cursos. Es un sitio estático (HTML/JS/CSS) que se ejecuta en el navegador del usuario, sin backend propio.

### Estructura de directorios

```
cursos/                              # Directorio raíz del proyecto
├── index.html                       # Portal principal (home + vistas de curso)
├── courses.js                       # 5 cursos existentes (programacion/) con rutaConfig
├── cursos-l0.js                     # 88 cursos L0 (sin HTML, solo ficha académica)
├── cursos-l1-l4.js                  # 185 cursos L1-L4 (con HTML generado)
├── validar-integridad.js            # Script de validación de integridad (0 errores)
├── iniciar.bat                      # Script para iniciar servidor local (Windows)
├── README.md                        # README del proyecto
├── open_knowledge_schema.sql        # Esquema PostgreSQL (20+ tablas)
├── open_knowledge_inserts.sql       # Inserts de ejemplo para BD
├── test_publicacion.js              # Tests del workflow de publicación (18/18 PASARON)
├── assets/
│   ├── css/
│   │   └── style.css                # Estilos principales (modo oscuro, filtros, modal, etc.)
│   └── js/
│       ├── app.js                   # App original (monolítico, legado)
│       ├── lesson.js                # Script de lección individual
│       └── components/              # 11 componentes descompuestos
│           ├── app.js               # Orquestador principal (inicio, filtros, paginación, tema)
│           ├── storage.js           # Gestión de localStorage (progreso del usuario)
│           ├── course-data.js       # Utilidades de estructura de cursos
│           ├── course-card.js       # Tarjeta de curso en el catálogo
│           ├── course-grid.js       # Grilla de cursos con paginación
│           ├── lesson-sidebar.js    # Barra lateral de lecciones en vista de curso
│           ├── progress-ui.js       # Barra de progreso del curso
│           ├── lesson-player.js     # Reproductor de lección (iframe + marcar completada)
│           ├── course-filters.js    # Filtros de búsqueda, facultad, nivel, estado, orden
│           ├── course-detail.js     # Modal de detalle con ficha académica y workflow publicación
│           └── publication-workflow.js # Estados draft→review→published→archived + checklist 13 ítems
├── cursos/                          # Definiciones y generadores de cursos
│   ├── definicion-cursos-<facu>.js  # Definición de cursos por facultad (JS)
│   ├── generar-docs-<facu>.js       # Generador de fichas académicas MD
│   ├── generar-lecciones-l0.js      # Generador de lecciones HTML L0
│   ├── generar-lecciones-l1-l4.js   # Generador de lecciones HTML L1-L4
│   └── generar-lecciones-mat-ari.js # Generador específico MAT-ARI-001
├── cursos-l0/                       # Cursos L0 con HTML generado (90 carpetas)
├── cursos-l1-l4/                    # Cursos L1-L4 con HTML generado (185 carpetas)
├── programacion/                    # 5 cursos HTML existentes (migrados del ZIP)
├── docs/                            # Fichas académicas COURSE_*.md (~305 archivos)
│   ├── COURSE_*.md                  # Una ficha por curso (17 campos académicos)
│   ├── COURSE_STANDARD.md           # Estándar de curso (17 campos, 13 bloques, 5 eval, checklist 13)
│   ├── ACADEMIC_ARCHITECTURE.md     # Arquitectura académica (15 facultades, departamentos, niveles)
│   ├── CONTENT_SCHEMA.md            # Esquema de contenido (ID format, JSON, knowledge graph)
│   ├── DATABASE_SCHEMA.md           # Especificación del esquema BD
│   ├── ESPECIFICACIONES_CURSOS_RESTANTES.md # Especificaciones de los 324 cursos nuevos
│   ├── PILOT_PATH.md                # Ruta de piloto Data Science & AI
│   ├── PREREQUISITE_GRAPH.md        # Grafo de prerrequisitos (17 cursos)
│   ├── RUTAS_APRENDIZAJE.md         # 16 rutas de aprendizaje
│   ├── GRAFO_CONCEPTOS.md           # Knowledge graph por área con esquema SQL
│   ├── CATALOGO_CURSOS.md           # Catálogo completo (329 cursos)
│   └── COURSE_MAT_ARI_001.md        # Piloto: Aritmética desde cero
├── admin/                           # Panel de administrador (Decap CMS)
│   ├── index.html                   # Entry point del CMS
│   └── config.yml                   # Configuración de colecciones Decap CMS
└── DESPLIEGUE_PASO_A_PASO.md        # Guía de despliegue gratuito (GitHub + Netlify + Firebase)
```

---

## 📊 Flujo de datos del portal

```
Usuario abre index.html
    ↓
window.OK.App.init() carga:
  ├── courses.js (5 cursos programacion/)
  ├── cursos-l0.js (88 cursos L0)
  └── cursos-l1-l4.js (185 cursos L1-L4)
    ↓
Para cada curso, se carga su rutaConfig (config.js) vía <script>
    ↓
window.OK.CourseFilters.render() muestra filtros (texto, facultad, nivel, estado, orden)
    ↓
window.OK.CourseGrid.render() muestra tarjetas paginadas (12 por página)
    ↓
Usuario hace clic en una tarjeta → window.OK.CourseDetail.open(course)
    ↓
Modal muestra: ficha académica, módulos/lecciones (si tiene config), checklist publicación,
               botones de transición de estado (draft→review→published→archived)
    ↓
Usuario hace clic en "Entrar al curso" → window.OK.App.openCourse(course)
    ↓
Vista de curso: sidebar con lecciones, iframe con contenido, marcador de completado
```

---

## 🎨 Colores por facultad

| Facultad | Código | Color hex | Uso en |
|----------|--------|-----------|--------|
| Matemáticas | MAT | #2dd4bf | cursos-l0.js, cursos-l1-l4.js, definicion-cursos-mat.js |
| Computación | CSC | #818cf8 | definicion-cursos-csc.js |
| IA | IAI | #a855f7 | definicion-cursos-iai.js |
| Datos | DAT | #f59e0b | definicion-cursos-dat.js |
| Software | SWE | #14b8a6 | definicion-cursos-swe.js |
| Ciberseguridad | SEC | #ef4444 | definicion-cursos-sec.js |
| Física/Ingeniería | PHY/ENG | #2dd4bf | definicion-cursos-phy.js |
| Química/Biología | CHM/BIO | #2dd4bf | definicion-cursos-chm.js |
| Negocios | BUS | #14b8a6 | definicion-cursos-bus.js |
| Diseño | DES | #ec4899 | definicion-cursos-des.js |
| Salud | HLT | #2dd4bf | definicion-cursos-hlt.js |
| Sociales | HSS | #2dd4bf | definicion-cursos-hss.js |
| Humanidades | HUM | #2dd4bf | definicion-cursos-hum.js |
| Idiomas | LNG | #2dd4bf | (L0) |
| Aprendizaje | LRN | #2dd4bf | (L0) |

---

## 📄 Formato de ficha académica (docs/COURSE_*.md)

Cada ficha tiene **17 campos académicos** (definidos en `docs/COURSE_STANDARD.md §2`):

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| Facultad | Código y nombre | SEC — Ciberseguridad |
| Departamento | Código de departamento | SEC-GEN |
| Nivel | L0-L4 + nombre legible | L2 (Intermedio) |
| Versión | Semver | 1.0.0 |
| Estado | draft, review, published, archived | draft |
| Duración | Tiempo estimado | 4-6 semanas |
| URL | Ruta al curso | cursos-l1-l4/sec-gen-002/ |
| Ficha académica | Ruta al propio .md | docs/COURSE_SEC_GEN-002.md |
| Fecha creación | YYYY-MM-DD | 2026-12-07 |
| Descripción | Texto del curso | ... |
| Prerrequisitos | Lista de cursos | SEC-GEN-001 (obligatorio) |
| Objetivos | Lista de objetivos | Entender X, Aplicar Y |
| Competencias | Lista de competencias | Clasificar Z, Predecir W |
| Audiencia | Quién debe tomarlo | Estudiantes de L2 |
| Módulos+lecciones | Estructura completa | 6 módulos, 20 lecciones |
| Proyecto final | Descripción del proyecto | ... |
| Bibliografía | Lista de referencias | Autor (Año) "Título" |
| Checklist publicación | 13 ítems | ⏳ Pendiente / ✅ Cumplido |
| 5 tipos evaluación | Diagnóstica, Formativa, Sumativa, Autoevaluación, Coevaluación | ... |
| Control versiones | Tabla versión/fecha/cambios/revisor | 1.0.0, fecha, inicial, — |

---

## 🔄 Workflow de publicación (publication-workflow.js)

### Estados válidos:
- `draft` → Borrador
- `review` → En revisión
- `published` → Publicado
- `archived` → Archivado

### Transiciones permitidas:
```
draft  → review  → published → archived
  ↑         ↓         ↑
  └─────────┴─────────┘
```

### Reglas adicionales:
- **draft → review:** Requiere checklist completo (13/13 ítems cumplidos)
- **review → published:** Requiere `version` y `reviewer` definidos; establece `last_reviewed`
- **published → review:** Permitido (re-revisión)
- **published → archived:** Permitido
- **archived → draft:** Permitido (reactivación)

### Checklist de publicación (13 ítems, COURSE_STANDARD.md §9):
1. Objetivos de aprendizaje medibles
2. Prerrequisitos correctamente definidos
3. Secuencia pedagógica coherente
4. No presupone conocimientos no enseñados
5. Explicaciones completas y correctas
6. Ejemplos verificados
7. Ejercicios con soluciones o criterios de corrección
8. Evaluaciones miden los objetivos del curso
9. Proyecto o aplicación integradora cuando corresponde
10. Fuentes bibliográficas verificables
11. Revisión de actualidad cuando corresponde
12. Revisión de accesibilidad y legibilidad
13. Versión y responsable de revisión

---

## 🧩 Formato de definición de cursos (definicion-cursos-*.js)

Archivo: `cursos/definicion-cursos-<facu>.js`

```javascript
module.exports = [
  {
    "id": "<id-unico-minusculas-guiones>",      // ej: sec-gen-002
    "cursoId": "<FAC-COD-NUM>",                  // ej: SEC-GEN-002
    "titulo": "<Título del curso>",
    "descripcion": "<Descripción corta>",
    "facultad": "<CODIGO>",                      // ej: SEC
    "nivel": "<L0/L1/L2/L3/L4>",
    "color": "<hex-color>",                      // ej: #ef4444
    "modulos": [
      {
        "titulo": "<Título módulo>",
        "lecciones": [
          { "titulo": "<Título lección>", "archivo": "L001.html" },
          { "titulo": "<Título lección>", "archivo": "L002.html" }
        ]
      }
    ]
  }
];
```

---

## 📝 Registro en cursos-l0.js vs cursos-l1-l4.js

### cursos-l0.js (cursos L0, sin HTML generado aún)
Estructura:
```javascript
{
  "id": "<id>",
  "titulo": "<título>",
  "subtitulo": "<subtítulo>",
  "descripcion": "<descripción>",
  "facultad": "<código>",
  "nivel": "<L0/L0-L1/L1-L2>",
  "cursoId": "<FAC-COD-NUM>",
  "status": "draft",
  "version": "1.0.0",
  "reviewer": null,
  "last_reviewed": null,
  "color": "<hex>",
  // Sin rutaConfig (no hay HTML)
  "htmlDisponible": false,
  "modulos": <n>,
  "leccionesTotales": <n>,
  "proyectos": 1,
  "fichaAcademica": "docs/COURSE_*.md"
}
```

### cursos-l1-l4.js (cursos L1-L4, con HTML generado)
Estructura:
```javascript
{
  "id": "<id>",
  "titulo": "<título>",
  "subtitulo": "<subtítulo>",
  "descripcion": "<descripción>",
  "rutaConfig": "cursos-l1-l4/<id>/config.js",
  "color": "<hex>",
  "facultad": "<código>",
  "nivel": "<L1/L2/L3/L4>",
  "cursoId": "<FAC-COD-NUM>",
  "status": "draft",
  "version": "1.0.0",
  "reviewer": null,
  "last_reviewed": null,
  "htmlDisponible": true,
  "modulos": <n>,
  "leccionesTotales": <n>,
  "proyectos": 1,
  "fichaAcademica": "docs/COURSE_*.md"
}
```

---

## ⚙️ Generadores de lecciones HTML

### generar-lecciones-l0.js
- `DEST_BASE = path.join(__dirname, 'cursos-l0')`
- `ASSETS_REL_FROM_LESSON = '../../../../assets'`
- Genera: `config.js`, `index.html`, y un HTML por lección (13 bloques cada uno)
- **NO** actualiza `cursos-l0.js` automáticamente (se debe hacer manualmente)

### generar-lecciones-l1-l4.js
- `DEST_BASE = path.join(__dirname, 'cursos-l1-l4')`
- `ASSETS_REL_FROM_LESSON = '../../../../assets'`
- Mismo resultado que L0 pero en carpeta `cursos-l1-l4`
- Filtra cursos por facultad/nivel según sea necesario

### Estructura de cada lección HTML (13 bloques COURSE_STANDARD.md §5):
1. Título de la lección
2. Objetivos de aprendizaje
3. Conocimientos previos
4. Introducción
5. Explicación conceptual
6. Desarrollo
7. Ejemplos
8. Errores comunes
9. Aplicaciones prácticas
10. Resumen
11. Ejercicios
12. Evaluación
13. Fuentes

Cada lección incluye:
- Navegación prev/next
- Botón "Marcar como completada"
- Script `lesson.js` para progreso
- Rutas CSS/JS relativas: `../../../../assets/css/style.css` y `../../../../assets/js/lesson.js`

---

## 🗄️ Base de datos (open_knowledge_schema.sql)

**PostgreSQL, 20+ tablas:**

| Tabla | Descripción |
|-------|-------------|
| faculties | Facultades (16) |
| departments | Departamentos por facultad |
| courses | Cursos con todos los campos académicos |
| course_prerequisites | Prerrequisitos entre cursos |
| course_objectives | Objetivos de aprendizaje |
| course_competencies | Competencias del curso |
| course_audiences | Audiencia objetivo |
| course_bibliography | Referencias bibliográficas |
| modules | Módulos de cada curso |
| lessons | Lecciones de cada módulo |
| lesson_references | Referencias de lección |
| lesson_relations | Relaciones entre lecciones |
| exercises | Ejercicios |
| exercise_options | Opciones de respuesta (múltiple) |
| evaluations | Evaluaciones |
| evaluation_questions | Preguntas de evaluación |
| projects | Proyectos finales |
| concepts | Conceptos del knowledge graph |
| concept_relations | Relaciones entre conceptos |
| concept_courses | Conceptos por curso |
| concept_lessons | Conceptos por lección |
| students | Estudiantes |
| student_enrollments | Inscripciones |
| student_lesson_progress | Progreso por lección |
| student_evaluation_attempts | Intentos de evaluación |
| learning_paths | Rutas de aprendizaje |
| path_courses | Cursos por ruta |
| content_versions | Versiones de contenido |

También incluye: `open_knowledge_inserts.sql` con inserts de ejemplo para el piloto MAT-ARI-001.

---

## 🔍 Validación de integridad (validar-integridad.js)

Verifica:
- `fichaAcademica` apunta a archivo existente en `docs/`
- `rutaConfig` existe cuando `htmlDisponible === true`
- IDs únicos (no duplicados entre cursos-l0.js y cursos-l1-l4.js)
- `cursoId` único
- Campos requeridos: id, cursoId, facultad, nivel, color
- Todas las fichas `docs/COURSE_*.md` tienen curso correspondiente en el portal

**Resultado esperado:** `0 errores, 1 advertencia` (COURSE_STANDARD.md sin curso, es normal)

---

## 📋 Flujo completo para agregar un curso nuevo

### Fase 1: Definición
1. Elegir facultad, código, nivel, ID único
2. Crear `docs/COURSE_<FAC>_<COD>-<NUM>.md` con 17 campos
3. Crear/editar `cursos/definicion-cursos-<facu>.js` con módulos y lecciones

### Fase 2: Registro
4. Agregar entrada en `cursos/cursos-l0.js` o `cursos/cursos-l1-l4.js`
5. Incluir `fichaAcademica` apuntando al .md creado
6. Si tiene HTML: incluir `rutaConfig` y `htmlDisponible: true`

### Fase 3: Generación HTML (si aplica)
7. Ejecutar `node generar-lecciones-l0.js` o `generar-lecciones-l1-l4.js`
8. Verificar que se generaron config.js, index.html y HTML de lecciones

### Fase 4: Verificación
9. `node --check` en todos los archivos JS modificados
10. `node validar-integridad.js` → debe ser 0 errores
11. Servidor local: `python -m http.server 8080` → verificar HTTP 200 OK
12. Abrir `http://localhost:8080/index.html` → verificar que el curso aparece en el catálogo

---

## 🚨 Comandos de verificación

```bash
# Sintaxis de archivos JS
node --check cursos/definicion-cursos-<facu>.js
node --check cursos/cursos-l0.js
node --check cursos/cursos-l1-l4.js
node --check assets/js/components/*.js

# Validación de integridad completa
node validar-integridad.js

# Servidor local para probar
python -m http.server 8080
# Luego abrir: http://localhost:8080/index.html

# Tests de publicación
node test_publicacion.js  # Debe mostrar 18/18 PASARON
```

---

## 📈 Estado actual del proyecto (al 07/12/2026)

| Métrica | Valor |
|---------|-------|
| Facultades | 16/16 al 100% |
| Cursos totales | 278 únicos |
| Cursos programacion/ | 5 |
| Cursos cursos-l0/ | 88 |
| Cursos cursos-l1-l4/ | 185 |
| Lecciones HTML | ~6,551 (~2,952 L0 + ~3,599 L1-L4) |
| Docs COURSE_*.md | ~305 |
| validar-integridad.js | 0 errores, 1 advertencia (esperada) |
| test_publicacion.js | 18/18 PASARON |
| ZIP cursos.zip | NO EXISTE (diferido al final) |

---

## ⚠️ Puntos de atención

1. **IDs duplicados:** Verificar que no haya el mismo `id` en cursos-l0.js y cursos-l1-l4.js simultáneamente.
2. **fichaAcademica rota:** Siempre verificar que el archivo `.md` referenciado exista en `docs/`.
3. **Colores:** Usar siempre el color asignado a la facultad, no inventar colores nuevos.
4. **Nomenclatura de archivos MD:** Algunos usan guion bajo (`COURSE_SEC_GEN_002.md`) y otros guion (`COURSE_SEC_GEN-002.md`). Ser consistente.
5. **Generador no actualiza JS:** `generar-lecciones-l0.js` y `l1-l4.js` NO actualizan automáticamente `cursos-l0.js` ni `cursos-l1-l4.js`. Hay que editar esos archivos manualmente.

---
