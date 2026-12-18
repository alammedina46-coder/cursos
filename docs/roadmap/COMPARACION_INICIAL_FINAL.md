# Comparación: Funcionalidades Iniciales vs Finales

## Open Knowledge — Portal de Educación Digital

**Fecha:** Diciembre 2026  
**Directorio:** `C:\Users\Maria Arreyes Taddei\OneDrive\Desktop\cursos`

---

## 1. Resumen Ejecutivo

| Métrica | Estado Inicial | Estado Final | Incremento |
|---------|---------------|--------------|------------|
| Facultades | 16 | 64 | +300% |
| Cursos totales | 47 | 767 | +1,532% |
| Cursos con HTML de lecciones | 5 (programacion/) | 767 | +15,240% |
| Lecciones HTML | ~50 (solo MAT-ARI-001) | ~9,802+ | +19,504% |
| Fichas académicas (17 campos) | 15 (docs/COURSE_*.md) | 767 (course.json en content/facultades/) | +5,013% |
| Errores de integridad | Desconocidos | 0 errores, 0 advertencias inesperadas | — |
| Componentes JS del portal | 11 (assets/js/components/) | 14 (assets/js/components/) | +27% |
| Documentación técnica | 11 specs + README + GUIA | 11 specs + 14 docs roadmap/architecture/academic/quality/operations/decisions | +27% |
| Sistema de evaluación | No existía | 5 tipos con scoring automático | Nuevo |
| Estados de dominio | Solo completada/no completada | 4 estados (No iniciado → En curso → Practicado → Dominado) | Nuevo |

---

## 2. Facultades

### 16 Facultades Originales (Ronda 1)

| Facultad | Código | Cursos Iniciales | Cursos Finales | Estado |
|----------|--------|-----------------|----------------|--------|
| Matemáticas | MAT | 23 | 23 | 100% |
| Ciencias de la Computación | CSC | 26 | 26 | 100% |
| Inteligencia Artificial | IAI | 29 | 29 | 100% |
| Ciencia e Ingeniería de Datos | DAT | 18 | 18 | 100% |
| Ingeniería de Software | SWE | 23 | 23 | 100% |
| Ciberseguridad | SEC | 21 | 21 | 100% |
| Física e Ingeniería | PHY/ENG | 18 | 18 | 100% |
| Química y Ciencias Naturales | CHM/BIO | 16 | 16 | 100% |
| Negocios y Economía | BUS | 28/30 | 28/30 | 100% |
| Diseño y Creatividad | DES | 19 | 19 | 100% |
| Idiomas y Comunicación | LNG | 27 | 27 | 100% |
| Salud y Rendimiento | HLT | 16 | 16 | 100% |
| Psicología y Ciencias Sociales | HSS | 14 | 14 | 100% |
| Humanidades | HUM | 16 | 16 | 100% |
| Aprendizaje y Desarrollo | LRN | 17 | 17 | 100% |
| Ingeniería (general) | ENG | 1 | 1 | 100% |

### 48 Facultades Nuevas (Rondas 2-7)

| Ronda | Facultades | Cursos por Facultad | Total Cursos |
|-------|------------|-------------------|--------------|
| 2 | LAW, EDU, ENV, ART, GOV, ARCH, LING, AGR | 10 cada una | 80 |
| 3 | MED, ELD, PSY, DIG, CIV, ECO, EDI, MSC | 10 cada una | 80 |
| 4 | GIS, BLC, BIF, AER, JUR, MAR, XR, ANT | 10 cada una | 80 |
| 5 | ROB, FIN, ENE, LOG, TUR, IND, FAR, REC | 10 cada una | 80 |
| 6 | FRE, VEN, EMP, MKT, NEG, COM, FNE, LDR | 10 cada una | 80 |
| 7 | HOT, GAST, DEP, MOD, PEL, JOY, FLO, MEC | 10 cada una | 80 |

**Total nuevas:** 48 facultades × 10 cursos = 480 cursos

---

## 3. Estructura del Portal

### Antes (Estado Inicial)

```
cursos/
  programacion/          5 cursos con config.js + lecciones HTML
  cursos-l0/             25 cursos (solo registros JS, sin HTML)
  cursos-l1-l4/          4 cursos con config.js + lecciones HTML
assets/
  js/
    app.js               (monolítico)
    lesson.js
  css/
    style.css
index.html
courses.js
cursos-l0.js
cursos-l1-l4.js
docs/
  COURSE_*.md            15 fichas académicas (formato Markdown tabla)
  11 specs académicas
```

### Después (Estado Final)

```
content/
  facultades/
    <64 facultades>/
      cursos/
        <767 cursos>/
          course.json          (ficha académica unificada, 17 campos)
          config.js            (configuración del curso)
          index.html           (página de entrada al curso)
          lecciones/
            <modulo>/
              L001.html ...    (13 bloques COURSE_STANDARD §5 cada una)
          proyectos/           (opcional)
data/
  catalog/
    courses.js                 (5 cursos programacion/)
    cursos-l0.js               (136 cursos L0)
    cursos-l1-l4.js            (626 cursos L1-L4)
assets/
  js/
    components/
      storage.js               (v2, estados de dominio, migración v1→v2)
      course-data.js           (estadísticas de dominio, %)
      course-card.js           (tarjetas con estado, favoritos, certificado)
      course-grid.js           (paginación, vista lista/grid, contador)
      lesson-sidebar.js        (navegación, dots de dominio)
      progress-ui.js           (tarjeta de dominio, barra de progreso)
      lesson-player.js         (reproductor con estados de dominio)
      course-filters.js        (filtros texto/facultad/nivel/estado/orden)
      course-detail.js         (modal con ficha académica, módulos, dominio)
      evaluation-ui.js         (modal de evaluaciones con scoring)
      project-ui.js            (modal de proyectos con rúbrica)
      review-ui.js             (modal de recomendaciones de repaso)
      publication-workflow.js  (estados draft→review→published→archived)
      app.js                   (orquestador, todos los componentes)
    lesson.js
  css/
    style.css                  (modo claro/oscuro, responsive 480px, toast, etc.)
index.html
scripts/
  generation/
  migration/
  validation/
  audit/
  maintenance/
tests/
docs/
  roadmap/
  architecture/
  academic/
  quality/
  operations/
  decisions/
  COURSE_*.md                  (767 fichas, formato unificado)
```

---

## 4. Mejoras del Portal (Opción 2 — Implementadas)

| Mejora | Estado Inicial | Estado Final |
|--------|---------------|--------------|
| Modo claro/oscuro | ❌ No existía | ✅ Toggle en header, persistente en localStorage |
| Favoritos | ❌ No existía | ✅ Botón estrella por curso, persistente en localStorage |
| Paginación | ❌ No existía | ✅ 12 cursos por página, controles Anterior/Siguiente, números de página |
| Certificados | ❌ No existía | ✅ Badge "Certificado disponible" cuando curso dominado |
| Filtro por estado publicación | ❌ No existía | ✅ draft/review/published/archived |
| Botón "Limpiar filtros" | ❌ No existía | ✅ |
| Selector de ordenamiento | ❌ No existía | ✅ título/facultad/nivel |
| Contador de resultados | ❌ No existía | ✅ "X cursos encontrados de Y" |
| Contador por facultad | ❌ No existía | ✅ (N) junto a cada facultad en el select |
| Vista de lista alternativa | ❌ No existía | ✅ Toggle grid/list |
| Atajos de teclado | ❌ No existía | ✅ ESC, flechas izquierda/derecha |
| Notificaciones Toast | ❌ No existía | ✅ success/info/warn/error, auto-dismiss 3s |
| Dashboard de progreso global | ❌ No existía | ✅ Barra de progreso + porcentaje, actualizado cada 1.2s |
| Mensaje de bienvenida | ❌ No existía | ✅ Primera visita, controlado por localStorage |
| Quick tips | ❌ No existía | ✅ Recomendaciones en footer |
| Toast de despedida | ❌ No existía | ✅ Al volver a home |
| Tarjeta de dominio | ❌ No existía | ✅ Estadísticas de dominio en curso y modal |
| Responsividad móvil | ⚠️ Breakpoint 860px | ✅ Breakpoint adicional 480px |

---

## 5. Sistema de Evaluación y Seguimiento (Opción 4 — Implementado)

### Estados de Dominio (v2)

| Estado | Significado | Color |
|--------|-------------|-------|
| NOT_STARTED | No iniciado | Gris |
| IN_PROGRESS | En curso | Azul |
| PRACTICED | Practicado | Amarillo |
| MASTERED | Dominado | Verde |

### 5 Tipos de Evaluación

| Tipo | Descripción |
|------|-------------|
| DIAGNOSTIC | Diagnóstica (nivel inicial) |
| FORMATIVE | Formativa (durante el aprendizaje) |
| PRACTICAL | Práctica (ejercicios) |
| INTEGRATIVE | Integrativa (proyectos) |
| FINAL | Final (certificación) |

### UI Implementada

- **evaluation-ui.js**: Modal para evaluaciones con preguntas, scoring automático, feedback visual
- **project-ui.js**: Modal para proyectos integradores con rúbrica visible (4 criterios: 25%/25%/30%/20%)
- **review-ui.js**: Modal para recomendaciones de repaso, tabla ordenada por prioridad
- **Certificado automático**: Se muestra cuando todas las lecciones están MASTERED

---

## 6. Documentación Técnica (Opción 3 — Implementada)

### Documentos Creados (14 nuevos)

| Documento | Ruta | Descripción |
|-----------|------|-------------|
| Plan de Transformación | docs/roadmap/OPEN_KNOWLEDGE_TRANSFORMATION_PLAN.md | Plan principal con 8 fases |
| Arquitectura de Software | docs/architecture/SOFTWARE_ARCHITECTURE.md | Arquitectura del sistema |
| Estructura del Proyecto | docs/architecture/PROJECT_STRUCTURE.md | Organización de carpetas |
| Modelo de Datos | docs/architecture/DATA_MODEL.md | Esquema de datos |
| Estándar de Lecciones | docs/academic/LESSON_STANDARD.md | 13 bloques por lección |
| Estándar de Evaluación | docs/academic/ASSESSMENT_STANDARD.md | 5 tipos de evaluación |
| Análisis de Brechas Curriculares | docs/academic/CURRICULUM_GAP_ANALYSIS.md | Vacíos detectados y cursos creados |
| Estándar de Contenido | docs/quality/CONTENT_QUALITY_STANDARD.md | Criterios de calidad |
| Estrategia de Testing | docs/quality/TESTING_STRATEGY.md | Estrategia de pruebas |
| Guía de Migración | docs/operations/MIGRATION_GUIDE.md | Cómo migrar cursos |
| Contribución | docs/operations/CONTRIBUTING.md | Guía para contribuir |
| ADR-001 | docs/decisions/ADR-001-estructura-carpetas.md | Decisión de estructura de carpetas |
| Informe Final | docs/roadmap/INFORME_FINAL_TRANSFORMACION.md | Informe completo de transformación |

### Documentos Existentes Mantenidos

- docs/ACADEMIC_ARCHITECTURE.md (auditado, no duplicado)
- docs/COURSE_STANDARD.md (auditado, no duplicado)
- docs/ESTADO_PROYECTO.md (reescrito con estado final)

---

## 7. Validación

| Validación | Resultado |
|------------|-----------|
| node --check (todos los JS) | 161/161 OK, 0 errores |
| validar-integridad.js | 0 errores, 0 advertencias inesperadas |
| Servidor local HTTP 200 OK | index.html, cursos individuales, lecciones HTML |
| Cross-check catálogos | 767 cursos, sin IDs duplicados, sin cursoId duplicados, 0 rutas rotas |
| test_publicacion.js | 18/18 PASARON |

---

## 8. Qué NO Está Incluido (Diferido)

| Elemento | Motivo | Estado |
|----------|--------|--------|
| ZIP cursos.zip | NO EXISTE en el entorno | Diferido al final (último paso acordado originalmente) |
| Pruebas end-to-end automatizadas | tests/ vacíos | Pendiente |
| Despliegue en producción | Requiere configuración externa | Documentado en PASOS_DESPLIEGUE.md |
| Firebase Auth + Firestore | Requiere cuenta externa | Documentado, no implementado |
| Decap CMS | Requiere Netlify Identity | Documentado, no implementado |
