# Open Knowledge — Modelo Híbrido JSON/Markdown

**Proyecto:** Open Knowledge  
**Documento:** Contrato de datos entre JSON (catálogo) y Markdown (fichas académicas)  
**Versión:** 1.0.0  
**Estado:** Propuesta para revisión  
**Fecha:** 21 de diciembre de 2026  

---

## 1. Propósito

Definir un contrato de datos claro entre los dos formatos de información académica que coexisten en Open Knowledge:

- **JSON** (archivos `cursos-l0.js`, `cursos-l1-l4.js`, `courses.js`): Registro operativo del portal, usado por la aplicación para renderizar cursos, módulos y lecciones.
- **Markdown** (archivos `docs/COURSE_*.md`): Fichas académicas con descripción extensa, explicaciones pedagógicas, bibliografía detallada y checklist de publicación.

Este modelo es una **propuesta inicial**. No es una autorización para imponerlo sin analizar el código existente. No se migran archivos todavía.

---

## 2. Estado actual de los formatos

### 2.1. JSON (catálogo JS)

**Archivos:** `data/catalog/cursos-l0.js` (136 registros), `data/catalog/cursos-l1-l4.js` (626 registros), `data/catalog/courses.js` (5 registros)  
**Total:** 767 registros únicos

**Campos principales por registro:**
- `cursoId` — Identificador permanente (`FACULTAD-DEPARTAMENTO-NÚMERO`)
- `id` — Identificador alternativo
- `slug` — Identificador amigable para URLs
- `titulo` — Título del curso
- `facultad` — Código de facultad
- `departamento` — Código de departamento
- `nivel` / `nivelAcademico` — Nivel académico (L0-L4)
- `nivelesProfundidad` / `depth_levels` — Rango de niveles
- `estadoEditorial` / `status` — `draft` o `published` (287 published, 480 draft)
- `version` — Versión semver
- `reviewer` / `revisor` — Responsable de revisión
- `ultimaRevision` / `last_reviewed` — Fecha de última revisión
- `color` — Color hex para UI
- `rutaConfig` — Ruta al config.js del curso
- `htmlDisponible` — Si tiene lecciones HTML
- `modulos` / `modulosCount` — Número de módulos
- `leccionesTotales` / `leccionesTotalesJson` — Número de lecciones
- `proyectos` / `proyectosJson` — Proyectos integradores
- `fichaAcademica` — Ruta al archivo docs/COURSE_*.md
- `publicoObjetivo` / `audience` — Público objetivo
- `prerequisites` / `prerrequisitos` — **Siempre vacío `[]` en todos los 767 registros**
- `objectives` / `objetivos` — Objetivos de aprendizaje
- `competencies` / `competencias` — Competencias
- `duracionEstimada` / `estimated_duration` — Duración orientativa
- `modulosAcademicos` — Estructura de módulos académicos (720/767 cursos, 93.9%)
- `evaluaciones` — Evaluaciones del curso
- `proyectoFinal` — Proyecto integrador
- `bibliografia` / `bibliography` — Fuentes verificables
- `rutaIndex` — Ruta al index.html del curso

### 2.2. Markdown (fichas académicas)

**Archivos:** 774 archivos `COURSE_*.md` en `docs/`  
- 1 documento normativo: `COURSE_STANDARD.md`
- 764 fichas con correspondencia en catálogo JS
- 9 fichas de nivel departamento (sin sufijo numérico: CSC-ALG, CSC-DAT, DAT-ML, IAI-NLP, LNG-ORA, LNG-RED, LRN-PRO, SWE-ARC, SWE-PAT)

**Campos principales por ficha:**
- ID completo en encabezado
- Facultad, Departamento, Descripción del Departamento
- Nivel, Versión, Estado editorial, Duración
- URL, Ficha académica, Fecha de creación
- Descripción (2-4 oraciones)
- Prerrequisitos (11 relaciones en 9 fichas)
- Objetivos de Aprendizaje
- Competencias
- Audiencia
- Módulos y Lecciones (listado con archivos HTML)
- Proyecto Final
- Bibliografía (con autores y años)
- Checklist de Publicación (13 ítems)
- 5 Tipos de Evaluación
- Control de Versiones

---

## 3. Contrato de datos: fuente de verdad por campo

| Campo | JSON (catálogo JS) | Markdown (fichas .md) | Fuente de verdad | Validación cruzada |
|-------|--------------------|----------------------|------------------|-------------------|
| cursoId / id | ✅ Único, programático | ✅ ID en encabezado | **JSON** | ID MD debe coincidir con cursoId JS |
| slug | ✅ Único | ❌ No presente | **JSON** | Único globalmente |
| facultad | ✅ Código | ✅ Facultad en encabezado | **JSON** | Debe coincidir entre ambos |
| departamento | ✅ Código | ✅ Departamento en encabezado | **JSON** | Debe coincidir entre ambos |
| nivel académico | ✅ L0-L4 | ✅ Nivel en encabezado | **JSON** | Valores válidos: L0, L1, L2, L3, L4 |
| estado editorial | ✅ draft/published | ✅ Estado en encabezado | **JSON** | Valores: draft, review, published, archived |
| versión | ✅ Semver | ✅ Versión en encabezado | **JSON** | Debe coincidir |
| prerequisites | ❌ Siempre `[]` en JS | ✅ 11 relaciones en 9 fichas MD | **Markdown** | IDs destino deben existir en JS |
| objectives / objetivos | ✅ Lista | ✅ En fichas MD | **Ambas** | Deben ser consistentes |
| competencies / competencias | ✅ Lista | ✅ En fichas MD | **Ambas** | Deben ser consistentes |
| duracion estimada | ✅ Texto | ✅ Duración en encabezado | **Ambas** | Debe coincidir |
| módulos y lecciones | ✅ Conteos (modulosCount, leccionesTotales) | ✅ Listado detallado con archivos HTML | **Markdown** (detalle) / **JSON** (conteo) | Conteo JSON debe coincidir con listado MD |
| descripción extensa | ❌ No presente | ✅ Descripción en fichas MD | **Markdown** | Exclusivo de MD |
| explicaciones pedagógicas | ❌ No presente | ✅ En fichas MD | **Markdown** | Exclusivo de MD |
| bibliografía detallada | ✅ Lista básica | ✅ Citas con autores y años | **Markdown** | MD tiene más detalle |
| checklist de publicación | ❌ No presente | ✅ 13 ítems | **Markdown** | Exclusivo de MD |
| 5 tipos de evaluación | ✅ Estructura | ✅ Detalle en fichas MD | **Ambas** | JS tiene estructura; MD tiene detalle |

---

## 4. Reglas de validación cruzada

El validador debe comprobar lo siguiente **sin modificar ningún archivo**:

1. **ID interno del archivo MD** extraído del nombre del archivo debe coincidir con `cursoId` de algún curso en el catálogo JS.
   - Patrón: `COURSE_<FACULTAD>-<DEPARTAMENTO>-<NUMERO>.md` → `<FACULTAD>-<DEPARTAMENTO>-<NUMERO>`
   - Patrón alternativo: `COURSE_<FACULTAD>_<DEPARTAMENTO>-<NUMERO>.md` → `<FACULTAD>-<DEPARTAMENTO>-<NUMERO>`
   - COURSE_STANDARD.md se excluye (es documento normativo).

2. **Facultad y departamento** en MD deben coincidir con los del curso correspondiente en JS.

3. **Estado editorial** en MD debe ser uno de: `draft`, `review`, `published`, `archived`.

4. **Prerreferencias** en MD deben referenciar `cursoId` que existan en JS.

5. **Conteo de módulos y lecciones** en JSON debe ser consistente con el listado en MD.

6. **No debe haber IDs duplicados** entre los 767 registros JS (ya validado: 0 duplicados).

---

## 5. Información exclusiva vs compartida

### 5.1. Exclusiva de JSON

- `cursoId` como identificador único programático
- `slug` para URLs
- `color` para UI
- `rutaConfig`, `rutaIndex` para rutas de archivos
- `htmlDisponible` para disponibilidad de lecciones
- `estadoEditorial` como estado operativo del portal

### 5.2. Exclusiva de Markdown

- Descripción extensa del curso (más de 2-4 oraciones)
- Explicaciones pedagógicas detalladas
- Checklist de publicación (13 ítems)
- 5 tipos de evaluación con descripción
- Control de versiones con revisor y fechas
- Bibliografía con autores, títulos y años completos
- Descripción del departamento académico

### 5.3. Compartido (debe ser consistente)

- Identificador del curso (cursoId / ID interno)
- Facultad y departamento
- Nivel académico
- Estado editorial
- Versión
- Objetivos y competencias
- Duración estimada
- Conteo de módulos y lecciones

---

## 6. Información que puede generarse automáticamente

| Información | Desde | Cómo |
|-------------|-------|------|
| Lista de cursos por facultad | JSON | Agrupar por `facultad` |
| Conteo de módulos y lecciones | JSON | Campos `modulosCount`, `leccionesTotales` |
| IDs únicos y duplicados | JSON | Validar unicidad de `cursoId` |
| Cursos sin ficha MD | JSON + filesystem | Verificar existencia de `docs/COURSE_*.md` |
| Fichas MD sin curso JS | filesystem + JSON | Extraer ID interno de nombre archivo, buscar en JS |
| Prerreferencias inexistentes | MD + JSON | Verificar que cada ID destino en MD exista en JS |

---

## 7. Cómo evitar contradicciones

1. **Un solo lugar para cambiar el estado editorial:** JSON (`estadoEditorial`). MD solo refleja, no lidera.
2. **Un solo lugar para cambiar el ID del curso:** JSON (`cursoId`). MD debe derivarse de este.
3. **Prerreferencias se capturan en MD primero**, luego se sincronizan a JSON (no al revés, porque JSON tiene `prerequisites:[]` vacío).
4. **Los conteos de módulos/lecciones en JSON deben actualizarse cuando cambie el listado en MD.**
5. **Cualquier cambio en facultad o departamento debe reflejarse en ambos formatos.**

---

## 8. Documentos relacionados

- `docs/architecture/DATA_MODEL.md` — Modelo de datos unificado (entidades, relaciones, campos)
- `docs/COURSE_STANDARD.md` — Estándar de construcción de cursos (17 campos académicos, estados editoriales, 13 bloques de lección)
- `docs/fase1/MATRIZ_CALIDAD_FICHAS.md` — Matriz de calidad de las 773 fichas Markdown
- `docs/fase1/AUDITORIA_PRERREQUISITOS.md` — Auditoría de prerreferencias (con corrección: los 9 IDs existen en JS)
- `docs/roadmap/POST_PHASE1_ARCHITECTURE_RESOLUTION.md` — Informe principal de resolución post-Fase 1

---

## 9. Próximos pasos (sin ejecutar todavía)

- [ ] Definir formato canónico de ficha académica (JSON o Markdown) — decisión P-04
- [ ] Sincronizar 11 prerreferencias de MD al catálogo JS — decisión P-05
- [ ] Crear scripts de validación cruzada JSON/MD que no modifiquen contenido
- [ ] Referenciar las 773 fichas MD desde el catálogo JS donde falte `fichaAcademica`
- [ ] No migrar archivos todavía

---

**🛑 Este documento es una propuesta. No implementar cambios hasta recibir aprobación.**
