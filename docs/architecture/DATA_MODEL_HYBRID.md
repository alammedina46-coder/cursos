# Open Knowledge — Contrato de Datos Híbrido JSON/Markdown

**Proyecto:** Open Knowledge  
**Etapa:** Fase 1.5 — Validación Final y Cierre Arquitectónico  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Propuesta de contrato de datos (no autoriza implementación sin aprobación)

---

## 1. Resumen ejecutivo

Este documento define el contrato de datos entre JSON (catálogo JS) y Markdown (fichas académicas .md) para Open Knowledge. Establece una fuente de verdad por campo, reglas de validación cruzada y cómo evitar contradicciones. No autoriza migración ni modificación de archivos existentes.

---

## 2. Qué existe realmente

### 2.1. JSON (catálogo JS - 767 registros)

**Archivos:** `data/catalog/cursos-l0.js`, `data/catalog/cursos-l1-l4.js`, `data/catalog/courses.js`

Campos presentes en los registros JS:
- `id`, `cursoId`, `slug`, `titulo`, `subtitulo`, `descripcion`
- `facultad`, `departamento`, `nivel`, `nivelAcademico`, `nivelesProfundidad`
- `estadoEditorial`, `version`, `reviewer`, `ultimaRevision`, `color`
- `rutaConfig`, `htmlDisponible`, `modulos`, `leccionesTotales`, `proyectos`
- `fichaAcademica`, `publicoObjetivo`, `prerequisites` (vacío `[]` en todos)
- `objectives`, `competencies`, `duracionEstimada`
- `modulosAcademicos`, `evaluaciones`, `proyectoFinal`, `bibliografia`, `rutaIndex`

**Limitaciones del JSON:**
- `prerequisites` está vacío (`[]`) en todos los 767 cursos
- No contiene descripción extensa ni explicaciones pedagógicas
- No contiene bibliografía detallada con autores y años

### 2.2. Markdown (fichas .md - 773 archivos de curso/departamento)

**Ubicación:** `docs/COURSE_*.md`

Campos presentes en las fichas MD:
- ID completo en encabezado
- Facultad, Departamento, Descripción del Departamento
- Nivel, Versión, Estado editorial, Duración
- URL, Ficha académica, Fecha de creación
- Descripción, Prerrequisitos, Objetivos de Aprendizaje
- Competencias, Audiencia, Módulos y Lecciones (con archivos HTML)
- Proyecto Final, Bibliografía, Checklist de Publicación (13 ítems)
- 5 Tipos de Evaluación, Control de Versiones

**Limitaciones del Markdown:**
- No tiene IDs únicos de courseId para validación cruzada programática
- Los datos no son consultables programáticamente sin parsear
- Formato de nombre de archivo inconsistente (guion bajo vs guion)

### 2.3. HTML (implementación actual)

**Ubicación:** `cursos-l0/<id>/lecciones/`, `cursos-l1-l4/<id>/lecciones/`

Contiene la implementación real de módulos y lecciones.

---

## 3. Qué consume la aplicación

La aplicación estática (`index.html` + `assets/js/components/`) consume:

| Dato | Origen | Formato |
|------|--------|---------|
| Catálogo de cursos | `cursos-l0.js`, `cursos-l1-l4.js`, `courses.js` | JavaScript (`window.CURSOS_*`) |
| Configuración de curso | `config.js` por curso | JavaScript (`window.CURSO_CONFIG`) |
| Lecciones | Archivos HTML por módulo | HTML estático |
| Progreso del estudiante | `localStorage` (clave `progreso_cursos_v1`) | JSON |
| Preferencias | `localStorage` (clave `ok_preferences`) | JSON |

**La aplicación NO lee directamente los archivos Markdown de `docs/`.** Los MD son documentación académica, no datos de consumo en tiempo de ejecución.

---

## 4. Campos que se repiten (JSON y Markdown)

| Campo | JSON | Markdown | ¿Coinciden? |
|-------|------|----------|-------------|
| cursoId / ID | ✅ | ✅ (encabezado) | Debe validarse |
| facultad | ✅ | ✅ (encabezado) | Debe validarse |
| departamento | ✅ | ✅ (encabezado) | Debe validarse |
| nivel / nivelAcademico | ✅ | ✅ (encabezado) | Debe validarse |
| estadoEditorial / Estado | ✅ | ✅ (encabezado) | Debe validarse |
| versión | ✅ | ✅ (encabezado) | Debe validarse |
| Duración estimada | ✅ | ✅ (encabezado) | Debe validarse |
| Objetivos | ✅ (objectives) | ✅ (Objetivos de Aprendizaje) | Deben validarse |
| Competencias | ✅ (competencies) | ✅ (Competencias) | Deben validarse |
| Descripción | ✅ (descripcion) | ✅ (Descripción) | Pueden diferir en detalle |
| Bibliografía | ✅ (bibliografia) | ✅ (Bibliografía) | MD tiene más detalle |
| Prerreferencias | ❌ (vacío []) | ✅ (sección Prerrequisitos) | JSON no tiene datos |
| Módulos y lecciones | ✅ (conteo) | ✅ (detalle con archivos HTML) | Parcial |

---

## 5. Contrato de datos: fuente de verdad por campo

| Campo | Fuente de verdad | Justificación |
|-------|-----------------|---------------|
| cursoId, id | **JSON** | Identificador único programático; validación de unicidad |
| slug | **JSON** | Identificador para URLs; único globalmente |
| facultad | **JSON** | Catálogo maestro operativo |
| departamento | **JSON** | Catálogo maestro operativo |
| nivel, nivelAcademico | **JSON** | Estado académico del curso en el portal |
| estadoEditorial | **JSON** | Estado operativo del curso |
| versión, reviewer, ultimaRevision | **JSON** | Metadatos operativos |
| prerequisites | **Markdown** | JSON tiene `prerequisites: []` vacío; MD tiene las 12 relaciones reales |
| objectives, competencies | **Ambas** | Deben sincronizarse; MD tiene más detalle pedagógico |
| Duración estimada | **Ambas** | Deben coincidir |
| Descripción extensa, explicaciones | **Markdown** | JSON no tiene capacidad para contenido extensivo |
| Módulos y lecciones detallados | **Markdown** | JS tiene conteos; MD tiene estructura completa con archivos HTML |
| Bibliografía con autores/años | **Markdown** | MD tiene citas completas; JSON tiene lista básica |
| Checklist de publicación (13 ítems) | **Markdown** | Solo existe en MD |
| 5 tipos de evaluación | **Ambas** | JS tiene estructura; MD tiene detalle |

---

## 6. Reglas de validación cruzada

1. **ID interno del archivo MD** debe coincidir con `cursoId` de algún curso en JS (para fichas con ID numérico).
2. **Facultad y departamento** en MD deben coincidir con los del curso en JS.
3. **Nivel académico** en MD debe ser uno de: L0, L1, L2, L3, L4 o combinados (L0-L1, etc.).
4. **Estado editorial** en MD debe ser uno de: draft, review, published, archived.
5. **Prerreferencias** en MD deben referenciar cursos que existan en JS (verificado: los 12 existen).
6. **COURSE_STANDARD.md** se excluye de validación de fichas de curso (es documento normativo).
7. Los 9 cursos JS que solo tienen ficha de departamento MD (no ficha de curso específica) son válidos; la ficha de departamento describe el departamento, no el curso individual.

---

## 7. Cómo detectar contradicciones

| Tipo de contradicción | Método de detección |
|----------------------|---------------------|
| ID en MD no existe en JS | Comparar IDs extraídos de nombres de archivo MD contra cursoIds en JS |
| Facultad/departamento no coinciden | Comparar valores en encabezado MD contra campos en JSON |
| Nivel inválido | Verificar que el nivel en MD esté en el conjunto válido (L0-L4) |
| Estado editorial inválido | Verificar que el estado en MD esté en: draft, review, published, archived |
| Prerreferencia rota | Verificar que cada curso de destino en MD exista en JS |
| Prerreferencia faltante en JS | Verificar que las 12 relaciones de MD estén reflejadas en JSON (actualmente no lo están) |
| Descripción inconsistente | Comparar texto de descripción en MD contra descripcion en JSON (pueden diferir en detalle, no en significado) |

---

## 8. Futura migración sin pérdida de información

Si se decide migrar en el futuro, el enfoque recomendado es:

1. **Mantener JSON como fuente de verdad operativa** (id, slug, facultad, nivel, estado).
2. **Mantener Markdown como fuente de verdad académica** (prerreferencias, descripción extensa, bibliografía detallada, checklist).
3. **Crear scripts de sincronización unidireccional** de MD → JSON para campos que faltan en JSON (prerreferencias, objetivos detallados).
4. **No eliminar archivos MD** durante la migración; conservarlos como documentación académica.
5. **Validar después de cada paso** usando las reglas de la sección 6.

---

## 9. Archivos relacionados

- `docs/fase1.5/INVENTARIO_PRERREQUISITOS.md` — Inventario de las 12 prerreferencias
- `docs/fase1.5/CONCILIACION_JSON_MARKDOWN.md` — Conciliación de conteos JSON/MD
- `docs/fase1.5/INVENTARIO_64_FACULTADES.md` — Inventario de facultades
- `docs/architecture/DATA_MODEL.md` — Modelo de datos (versión anterior)
- `docs/academic/COURSE_STANDARD.md` — Estándar académico de cursos

---

## 10. Restricciones respetadas

- No se migran archivos todavía.
- No se modifican IDs existentes.
- No se crean cursos ni fichas.
- No se implementa backend ni autenticación.
- No se cambia la persistencia (localStorage se mantiene).
- Solo documentación y propuesta de contrato.
