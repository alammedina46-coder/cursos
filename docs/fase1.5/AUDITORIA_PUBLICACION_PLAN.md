# Open Knowledge — Plan de Auditoría de Publicación

**Proyecto:** Open Knowledge  
**Etapa:** Fase 1.5 — Validación Final y Cierre Arquitectónico  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Plan de auditoría (no ejecuta cambios automáticos)

---

## 1. Resumen ejecutivo

Este documento diseña una auditoría de los 287 cursos con estado `published` en el catálogo JS. Define criterios automáticos de validación y distingue entre metadatos completos, contenido implementado, suficiencia pedagógica, evaluaciones funcionales, revisión académica y preparación real para publicación. No cambia estados automáticamente.

**Contexto:** Hay 287 cursos published y 480 draft en el catálogo JS. No se puede afirmar que los 287 publicados cumplen requisitos mínimos sin verificación individual.

---

## 2. Criterios automáticos de validación

### 2.1. Metadatos completos (verificables automáticamente)

| Criterio | Campo JS | Condición de aprobación |
|----------|----------|------------------------|
| cursoId único | `cursoId` | No vacío, único en el catálogo |
| Slug válido | `slug` | No vacío, único globalmente |
| Facultad asignada | `facultad` | No vacío |
| Departamento asignado | `departamento` | No vacío |
| Nivel académico válido | `nivel`, `nivelAcademico` | Uno de: L0, L1, L2, L3, L4 o combinados |
| Estado editorial | `estadoEditorial` | Debe ser "published" |
| Versión definida | `version` | No vacío |
| Color definido | `color` | No vacío, formato hex |
| Ficha académica referenciada | `fichaAcademica` | No vacío, ruta válida |

### 2.2. Contenido implementado (verificables automáticamente)

| Criterio | Campo JS | Condición de aprobación |
|----------|----------|------------------------|
| Al menos 1 módulo | `modulos` | Mayor que 0 |
| Al menos 1 lección | `leccionesTotales` | Mayor que 0 |
| Ruta de configuración | `rutaConfig` | Archivo existe en sistema de archivos |
| HTML disponible | `htmlDisponible` | Debe ser true |
| Ruta de índice | `rutaIndex` | Archivo existe |

### 2.3. Contenido pedagógicamente suficiente (requiere revisión manual)

| Criterio | Método de verificación |
|----------|----------------------|
| Objetivos de aprendizaje medibles | Revisar `objectives` en JS; verificar que no estén vacíos |
| Competencias definidas | Revisar `competencies` en JS; verificar que no estén vacíos |
| Evaluaciones funcionales | Revisar `evaluaciones` en JS; verificar que tengan preguntas |
| Proyecto final (si corresponde) | Revisar `proyectoFinal` en JS |
| Bibliografía verificable | Revisar `bibliografia` en JS; verificar que tenga autor, título, año |

### 2.4. Evaluaciones funcionales (requiere revisión manual)

| Criterio | Método de verificación |
|----------|----------------------|
| Al menos 1 tipo de evaluación | Revisar `evaluaciones` en JS |
| Preguntas con respuesta correcta | Verificar que cada evaluación tenga preguntas con `respuesta_correcta` |
| Criterio de aprobación definido | Verificar `criterio_aprobacion` |

### 2.5. Revisión académica (requiere revisión manual)

| Criterio | Método de verificación |
|----------|----------------------|
| Revisor asignado | Verificar `reviewer` no sea null |
| Fecha de última revisión | Verificar `ultimaRevision` no sea null |
| Checklist de publicación | Verificar contra fichas MD (13 ítems de COURSE_STANDARD.md) |

### 2.6. Preparación real para publicación (verificables automáticamente)

| Criterio | Campo JS | Condición de aprobación |
|----------|----------|------------------------|
| Curso accesible en portal | `rutaIndex` | Archivo HTML existe |
| Progreso de estudiante habilitado | `htmlDisponible` | true |
| Prerreferencias definidas | `prerequisites` | **Actualmente vacío en todos los cursos** |

---

## 3. Matriz de auditoría por curso (plantilla)

Para cada uno de los 287 cursos published, se debe completar:

| Curso ID | Metadatos completos | Contenido implementado | Suficiencia pedagógica | Evaluaciones funcionales | Revisión académica | Preparación real | ¿Cumple mínimo? |
|----------|--------------------|----------------------|------------------------|--------------------------|--------------------|------------------|-----------------|
| [cursoId] | ✅/❌ | ✅/❌ | ✅/❌/pendiente | ✅/❌/pendiente | ✅/❌/pendiente | ✅/❌ | ✅/❌/pendiente |

---

## 4. Cursos con problemas conocidos (sin cambiar estados)

| Problema | Cantidad de cursos affected | Detalle |
|----------|---------------------------|---------|
| `prerequisites` vacío | 287 (todos los published) | El campo está vacío en todos los cursos JS |
| Sin `reviewer` | Por determinar | Requiere revisión individual |
| Sin `ultimaRevision` | Por determinar | Requiere revisión individual |
| Sin checklist de publicación | Por determinar | Requiere verificación contra fichas MD |

---

## 5. Script de auditoría propuesto (lectura únicamente)

El siguiente script puede ejecutarse para generar una matriz de auditoría sin modificar ningún archivo:

```javascript
// Cargar catálogos JS
// Para cada curso con estadoEditorial === 'published':
//   1. Verificar campos requeridos no vacíos
//   2. Verificar archivos de configuración existen
//   3. Verificar prerreferencias en fichas MD correspondientes
//   4. Generar matriz de resultados (solo lectura)
```

**No se implementa este script en esta etapa.** Se documenta como recomendación para Fase 2.

---

## 6. ¿Qué NO hace esta auditoría?

- No cambia estados de cursos existentes.
- No elimina cursos published.
- No marca cursos como draft automáticamente.
- No implementa backend ni autenticación.
- No migra contenido.

---

## 7. Próximos pasos recomendados (requieren aprobación)

1. Ejecutar el script de auditoría sobre los 287 cursos published.
2. Para cada curso que no cumpla criterios mínimos, decidir si mantener como published o cambiar a draft/in_review.
3. Definir quién es el responsable de cada transición de estado.
4. Sincronizar las 12 prerreferencias de Markdown al catálogo JS (decisión P-05).

---

## 8. Archivos relacionados

- `docs/academic/EDITORIAL_LIFECYCLE.md` — Criterios por estado editorial
- `docs/fase1.5/INVENTARIO_PRERREQUISITOS.md` — Inventario de prerreferencias
- `docs/fase1.5/CONCILIACION_JSON_MARKDOWN.md` — Conciliación JSON/MD

---

## 9. Restricciones respetadas

- No se cambian estados de cursos existentes.
- No se implementa backend ni autenticación.
- No se cambia la persistencia (localStorage se mantiene).
- Solo documentación y plan de auditoría.
