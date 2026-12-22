# Open Knowledge — Ciclo de Vida Editorial

**Proyecto:** Open Knowledge  
**Etapa:** Fase 1.5 — Validación Final y Cierre Arquitectónico  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Propuesta de criterios (no cambia estados de cursos existentes)

---

## 1. Resumen ejecutivo

Este documento define criterios verificables para los estados editoriales de los cursos en Open Knowledge. Diferencia claramente entre completitud de metadatos, desarrollo de contenido, calidad pedagógica, revisión académica y publicación. No cambia los estados de los 767 cursos existentes.

**Estado actual del catálogo JS:**
- published: 287 (37.4%)
- draft: 480 (62.6%)
- review: 0, in_progress: 0, in_review: 0, approved: 0, planned: 0, archived: 0

---

## 2. Estados editoriales definidos

| Estado | Descripción breve |
|--------|------------------|
| planned | Curso identificado en planificación; no tiene fichas ni contenido |
| draft | Ficha académica completa; módulos y lecciones identificados |
| in_progress | Al menos un módulo con lecciones desarrolladas |
| in_review | Contenido completo; checklist de publicación iniciado |
| approved | Checklist completo; revisión académica aprobada |
| published | Curso disponible en el portal; progreso de estudiante habilitado |
| archived | Curso retirado del catálogo activo; contenido preservado |

---

## 3. Criterios verificables por estado

### planned

**Condiciones de entrada:**
- Curso identificado en planificación académica
- Código de curso asignado (provisional)

**Condiciones de salida (para pasar a draft):**
- Ficha académica completa (17 campos de COURSE_STANDARD.md)
- Facultad y departamento asignados
- Nivel académico definido

**Validaciones necesarias:**
- Código de curso único
- Facultad válida

**Quién puede realizar la transición:** Comité académico o autor del curso

---

### draft

**Condiciones de entrada:**
- Ficha académica completa (17 campos)

**Condiciones de salida (para pasar a in_progress):**
- Al menos un módulo identificado con título y descripción
- Objetivos de aprendizaje definidos para el módulo inicial

**Validaciones necesarias:**
- 17 campos de ficha académica completados
- Al menos 1 módulo con título

**Quién puede realizar la transición:** Autor del curso

---

### in_progress

**Condiciones de entrada:**
- Al menos un módulo identificado

**Condiciones de salida (para pasar a in_review):**
- Todos los módulos y lecciones desarrollados (contenido en HTML/Markdown)
- Objetivos de aprendizaje definidos para todas las lecciones
- Evaluaciones de comprensión definidas para cada módulo

**Validaciones necesarias:**
- Contenido completo (100% de módulos y lecciones)
- Checklist de publicación iniciado (al menos 5/13 ítems)

**Quién puede realizar la transición:** Autor del curso

---

### in_review

**Condiciones de entrada:**
- Contenido completo (todos los módulos y lecciones)

**Condiciones de salida (para pasar a approved):**
- Checklist de publicación completo (13/13 ítems)
- Revisor asignado y fecha de revisión registrada
- Revisión académica aprobada

**Validaciones necesarias:**
- Revisor asignado
- Fecha de última revisión
- Checklist de 13 ítems completado

**Quién puede realizar la transición:** Revisor asignado

---

### approved

**Condiciones de entrada:**
- Checklist de publicación completo
- Revisión académica aprobada

**Condiciones de salida (para pasar a published):**
- Curso cargado en el portal (config.js, index.html, lecciones HTML)
- Progreso de estudiante habilitado

**Validaciones necesarias:**
- Curso accesible en el portal
- Configuración de ruta válida

**Quién puede realizar la transición:** Comité académico + administrador del portal

---

### published

**Condiciones de entrada:**
- Curso disponible en el portal
- Progreso de estudiante habilitado

**Condiciones de salida (para pasar a archived):**
- Decisión de retiro del catálogo activo

**Validaciones necesarias:**
- Curso accesible para estudiantes
- Progreso de estudiante funcional

**Quién puede realizar la transición:** Administrador del portal

---

### archived

**Condiciones de entrada:**
- Curso retirado del catálogo activo

**Condiciones de salida:**
- Ninguna (estado terminal; puede reactivarse como draft si es necesario)

**Validaciones necesarias:**
- Contenido preservado (no eliminado)
- Registro de motivo de archivo

**Quién puede realizar la transición:** Administrador del portal

---

## 4. Matriz de criterios por dimensión

| Dimensión | planned | draft | in_progress | in_review | approved | published | archived |
|-----------|---------|-------|-------------|-----------|----------|-----------|----------|
| Completitud de metadatos | Parcial | Completa (17 campos) | Completa | Completa | Completa | Completa | N/A |
| Desarrollo de contenido | Ninguno | Identificado | Parcial | Completo | Completo | Completo | Preservado |
| Calidad pedagógica | No evaluada | No evaluada | En proceso | En revisión | Verificada | Verificada | N/A |
| Revisión académica | No | No | No | En curso | Aprobada | Aprobada | N/A |
| Publicación en portal | No | No | No | No | No | Sí | No |
| Progreso de estudiante | No | No | No | No | No | Sí | No |

---

## 5. Diferencia entre dimensiones clave

| Dimensión | Qué mide | Cuándo se verifica |
|-----------|----------|-------------------|
| Completitud de metadatos | Que todos los campos de la ficha académica estén llenos | Al crear el curso (draft) |
| Desarrollo de contenido | Que los módulos y lecciones tengan contenido implementado | Al completar el curso (in_review) |
| Calidad pedagógica | Que el contenido cumpla estándares educativos | Durante la revisión (in_review → approved) |
| Revisión académica | Que un revisor válido haya aprobado el curso | Antes de publicar (approved) |
| Publicación | Que el curso esté accesible en el portal | Al publicar (published) |

---

## 6. ¿Los 287 cursos publicados cumplen los requisitos mínimos?

**No se puede afirmar sin verificación individual.** El catálogo JS indica `estadoEditorial: published` para 287 cursos, pero:

- El campo `prerrequisitos` está vacío (`[]`) en todos los 767 cursos, incluidos los publicados.
- No hay evidencia de que los 287 publicados hayan completado el checklist de 13 ítems de COURSE_STANDARD.md.
- No hay registro de revisor ni fecha de última revisión para la mayoría.

**Acción recomendada:** Crear una matriz de validación para cada curso publicado, verificando individualmente cada uno de los criterios de esta tabla.

**No cambiar estados automáticamente.**

---

## 7. Transiciones permitidas

```
planned → draft → in_progress → in_review → approved → published → archived
```

**Reglas:**
- Solo se puede avanzar un estado a la vez (no saltar estados).
- No se puede retroceder sin justificación documentada.
- archived es estado terminal (requiere acción explícita para reactivar).

---

## 8. Archivos relacionados

- `docs/academic/COURSE_STANDARD.md` — Estándar académico (17 campos de ficha, checklist de 13 ítems)
- `docs/fase1.5/AUDITORIA_PUBLICACION_PLAN.md` — Plan de auditoría para cursos published
- `docs/fase1.5/INVENTARIO_64_FACULTADES.md` — Inventario de facultades y estados

---

## 9. Restricciones respetadas

- No se cambian estados de cursos existentes.
- No se implementa backend ni autenticación.
- No se cambia la persistencia (localStorage se mantiene).
- Solo documentación y definición de criterios.
