# Open Knowledge — Inventario de Estructura Actual

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2A — Preparación de migración y reorganización  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador para revisión  

---

## 1. Resumen ejecutivo

Este documento presenta el inventario físico real del repositorio Open Knowledge al cierre de las fases 0, 1 y 1.5. **No se asume que la estructura documentada coincide con la estructura física.** Se ha inspeccionado directamente el sistema de archivos.

**Datos clave:**
- 767 cursos totales en el catálogo JS
- 0 cursos JS sin ficha Markdown correspondiente (todos tienen al menos una ficha MD)
- 9 cursos con solo ficha de departamento MD (sin ficha de curso específica)
- 0 IDs duplicados, 0 cursoIds duplicados, 0 slugs duplicados
- 64 facultades, 73 departamentos

---

## 2. Estructura de directorios raíz

```
cursos/                              # Directorio raíz del repositorio Git
├── .git/                            # Repositorio Git
├── admin/                           # Decap CMS (configuración y interfaz admin)
│   ├── config.yml
│   └── index.html
├── assets/                          # Recursos estáticos de la aplicación
│   ├── css/
│   │   └── style.css                # Hoja de estilos única
│   └── js/
│       ├── app.js                   # Reproductor de lección (legacy)
│       ├── lesson.js                # Script de lección (legacy)
│       └── components/              # 14 componentes del portal
│           ├── app.js               # Orquestador principal (vistas, paginación, filtros)
│           ├── course-card.js       # Tarjetas de curso en grid
│           ├── course-data.js       # Utilidades de estructura de cursos (flatLessons, courseStats, etc.)
│           ├── course-detail.js     # Modal de detalle de curso
│           ├── course-filters.js    # Filtros de búsqueda y navegación
│           ├── course-grid.js       # Renderizado del grid de cursos
│           ├── lesson-player.js     # Carga de lecciones en iframe
│           ├── lesson-sidebar.js    # Barra lateral de módulos y lecciones
│           ├── progress-ui.js       # Barra de progreso y tarjeta de maestría
│           ├── publication-workflow.js # Workflow de publicación
│           ├── review-ui.js         # Interfaz de repaso
│           ├── storage.js           # Persistencia en localStorage (clave: progreso_cursos_v2)
│           ├── evaluation-ui.js     # Interfaz de evaluación
│           ├── project-ui.js        # Interfaz de proyecto integrador
│           └── (app.js en raíz es legacy, duplicado con components/app.js)
├── cursos-l0/                       # 136 cursos nivel L0 (carpetas por código de curso)
│   ├── <codigo-curso>/
│   │   ├── config.js                # Configuración del curso (window.CURSO_CONFIG)
│   │   ├── index.html               # Página del curso
│   │   └── lecciones/               # Subcarpetas por módulo con HTML de lecciones
│   │       ├── <modulo>/
│   │       │   └── L001.html ... L0NN.html
│   └── ... (136 carpetas de curso)
├── cursos-l1-l4/                    # 626 cursos niveles L1-L4 (carpetas por código de curso)
│   ├── <codigo-curso>/
│   │   ├── config.js
│   │   ├── index.html
│   │   └── lecciones/
│   └── ... (626 carpetas de curso)
├── programacion/                    # 5 cursos originales (migración parcial)
│   ├── backend/
│   ├── ciberseguridad/
│   ├── ciencia-datos/
│   ├── frontend/
│   └── seguridad-web/
├── data/                            # Catálogos de datos
│   └── catalog/
│       ├── courses.js               # 5 cursos de programacion/ (window.CURSOS)
│       ├── cursos-l0.js             # 136 cursos L0 (window.CURSOS_L0)
│       └── cursos-l1-l4.js          # 626 cursos L1-L4 (window.CURSOS_L1_L4)
├── content/                         # Contenido migrado parcialmente por facultad
│   └── facultades/                  # 64 carpetas de facultad
│       ├── <facultad>/              # Ej: ingenieria-de-software/, matematicas/, etc.
│       │   └── cursos/              # Cursos de esa facultad
│       │       ├── <CURSO-ID>/      # Ej: SWE-BAC-001/
│       │       │   ├── config.js
│       │       │   ├── course.json  # Ficha académica en JSON
│       │       │   └── index.html
│       └── ... (64 facultades)
├── docs/                            # Documentación y fichas académicas
│   ├── COURSE_*.md                  # 773 fichas académicas Markdown + 1 normativa
│   ├── COURSE_STANDARD.md           # Estándar de construcción de cursos (normativo)
│   ├── academic/                    # Estándares académicos
│   │   ├── LESSON_STANDARD.md
│   │   ├── CURRICULUM_GAP_ANALYSIS.md
│   │   ├── ASSESSMENT_STANDARD.md
│   │   └── EDITORIAL_LIFECYCLE.md
│   ├── architecture/                # Documentos de arquitectura
│   │   ├── DATA_MODEL.md
│   │   ├── DATA_MODEL_HYBRID.md
│   │   ├── PROJECT_STRUCTURE.md
│   │   └── SOFTWARE_ARCHITECTURE.md
│   ├── roadmap/                     # Planes de transformación
│   │   ├── OPEN_KNOWLEDGE_TRANSFORMATION_PLAN.md
│   │   ├── POST_PHASE1_ARCHITECTURE_RESOLUTION.md
│   │   ├── INFORME_FINAL_TRANSFORMACION.md
│   │   ├── DEUDA_TECNICA.md
│   │   └── COMPARACION_INICIAL_FINAL.md
│   ├── fase1/                       # Entregables Fase 1 (Normalización Académica)
│   ├── fase1.5/                     # Entregables Fase 1.5 (Cierre Arquitectónico)
│   └── fase2/                       # Entregables Fase 2A (este documento y los siguientes)
├── scripts/                         # Scripts de validación, generación, mantenimiento, migración
│   ├── validation/
│   │   ├── validar-integridad.js
│   │   ├── validar-fichas-academicas.js
│   │   ├── normalizar-fichas-academicas.js
│   │   └── auditar-fichas.js
│   ├── migration/
│   │   ├── migrar-todas.js
│   │   ├── migrar-faltantes.js
│   │   ├── migrar-cursos-vacios.js
│   │   ├── migrar-agr.js
│   │   └── actualizar-rutas-registro.js
│   ├── audit/
│   │   ├── test-conteo.js
│   │   ├── generar-reporte-fase5.js
│   │   ├── auditar-lecciones.js
│   │   ├── auditar-curricular3.js
│   │   ├── auditar-curricular2.js
│   │   └── auditar-curricular.js
│   ├── maintenance/
│   │   ├── _comparar_cursos.js
│   │   ├── insertar-entradas-l1l4.js
│   │   ├── generar-fichas-basicas.js
│   │   ├── eliminar-duplicados.js
│   │   ├── eliminar-duplicados-l0.js
│   │   ├── eliminar-duplicados-2.js
│   │   ├── eliminar-duplicados-3.js
│   │   ├── crear-fichas-y-actualizar.js
│   │   ├── corregir-integridad.js
│   │   ├── corregir-integridad-v2.js
│   │   ├── corregir-final.js
│   │   ├── arreglar-array.js
│   │   ├── agregar-ficha-academica.js
│   │   └── ...
│   └── generation/
│       ├── definicion-cursos-*.js   # ~30 scripts de definición por facultad
│       ├── generar-lecciones-*.js   # Scripts de generación de lecciones
│       └── generar-docs-*.js        # Scripts de generación de documentación
├── tests/                           # Pruebas de validación
│   ├── validation/
│   │   └── test_publicacion.js
│   └── end-to-end/
│       └── validacion-portal.js
├── index.html                       # Portal principal (punto de entrada)
├── iniciar.bat                      # Lanzador de servidor local (puerto 8080)
├── cursos.zip                       # Archivo ZIP de respaldo
├── README.md                        # Guía de usuario (actualizado)
├── DESPLIEGUE_PASO_A_PASO.md
├── GUIA_ADMIN_AGREGAR_CURSO.md
├── GUIA_AGREGAR_CURSO_PROMPT.md
├── MENSAJES_USUARIO.md
├── MENSAJES_USUARIO_OPTIMIZADO.md
├── PASOS_DESPLIEGUE.md
├── SEGURIDAD.md
├── open_knowledge_schema.sql        # Esquema PostgreSQL (20+ tablas, referencia no conectada)
└── open_knowledge_inserts.sql       # Inserts de ejemplo
```

---

## 3. Inventario por categoría

| Categoría | Cantidad | Ubicación | Observaciones |
|-----------|----------|-----------|---------------|
| Cursos totales (JS) | 767 | data/catalog/ | 5 programacion + 136 L0 + 626 L1-L4 |
| Carpetas de curso cursos-l0/ | 136 | cursos-l0/ | Cada una con config.js, index.html, lecciones/ |
| Carpetas de curso cursos-l1-l4/ | 626 | cursos-l1-l4/ | Cada una con config.js, index.html, lecciones/ |
| Carpetas de curso programacion/ | 5 | programacion/ | backend, ciberseguridad, ciencia-datos, frontend, seguridad-web |
| Carpetas de facultad content/ | 64 | content/facultades/ | Migración parcial; algunas vacías o incompletas |
| Carpetas de curso content/ | Variable | content/facultades/*/cursos/ | Solo algunas facultades tienen cursos migrados |
| Archivos HTML de lecciones | ~11,478 | cursos-l0/*, cursos-l1-l4/*, programacion/* | Distribuidos en subcarpetas lecciones/ |
| Archivos config.js | ~767 | cursos-l0/*, cursos-l1-l4/*, programacion/* | Uno por curso; window.CURSO_CONFIG (global) |
| Fichas académicas MD | 774 | docs/ | 773 curso + 1 normativa (COURSE_STANDARD.md) |
| Fichas de departamento MD | 9 | docs/ | CSC-ALG, CSC-DAT, DAT-ML, IAI-NLP, LNG-ORA, LNG-RED, LRN-PRO, SWE-ARC, SWE-PAT |
| Componentes JS | 14 | assets/js/components/ | app.js (legacy en raíz también existe) |
| Scripts de validación | 4 | scripts/validation/ | validar-integridad, validar-fichas-academicas, normalizar-fichas-academicas, auditar-fichas |
| Scripts de migración | 5 | scripts/migration/ | migrar-todas, migrar-faltantes, migrar-cursos-vacios, migrar-agr, actualizar-rutas-registro |
| Scripts de auditoría | 5 | scripts/audit/ | test-conteo, generar-reporte-fase5, auditar-lecciones, auditar-curricular3/2/1 |
| Scripts de mantenimiento | ~20 | scripts/maintenance/ | eliminar-duplicados, corregir-integridad, etc. |
| Scripts de generación | ~50 | scripts/generation/ | definicion-cursos-*, generar-lecciones-*, generar-docs-* |
| Pruebas | 2 | tests/validation/, tests/end-to-end/ | test_publicacion.js, validacion-portal.js |
| Archivos SQL | 2 | raíz | open_knowledge_schema.sql, open_knowledge_inserts.sql |
| Archivos temporales | 5 | raíz | _temp_fac.js, _temp_fichas.js, _temp_pre.js, _temp_pre_verify.js, _temp_conciliacion.js |

---

## 4. Diferencia 767 cursos JS vs 764 fichas MD correspondientes

**Hallazgo clave:** Al ejecutar validación directa contra el sistema de archivos, **0 cursos JS carecen de ficha Markdown correspondiente**. Todos los 767 cursos tienen al menos una ficha MD (ya sea de curso específico o de departamento).

**Desglose real verificado:**

| Tipo de correspondencia | Cantidad | Descripción |
|------------------------|----------|-------------|
| Ficha de curso específica (ID directo) | 758 | El ID del curso (ej: CSC-ALG-001) coincide directamente con nombre de archivo MD |
| Solo ficha de departamento (prefijo) | 9 | El curso coincide solo con el prefijo de departamento (ej: CSC-ALG para CSC-ALG-001) |
| **Total con al menos una ficha** | **767** | **100% de los cursos JS tienen ficha MD** |

**Los 9 cursos con solo ficha de departamento (sin ficha de curso específica):**

| Curso | Facultad | Departamento | Nivel | Estado editorial |
|-------|----------|--------------|-------|------------------|
| CSC-DAT-001 | CSC | CSC-DAT | L2 | published |
| CSC-ALG-001 | CSC | CSC-ALG | L2-L3 | published |
| IAI-NLP-003 | IAI | IAI-NLP | L3 | published |
| DAT-ML-001 | DAT | DAT-ML | L2 | published |
| SWE-ARC-001 | SWE | SWE-ARC | L3 | published |
| SWE-PAT-001 | SWE | SWE-PAT | L3 | published |
| LNG-RED-001 | LNG | LNG-RED | L1 | published |
| LNG-ORA-001 | LNG | LNG-ORA | L1 | published |
| LRN-PRO-001 | LRN | LRN-PRO | L1 | published |

**Nota sobre el número 764:** El valor de 764 fichas con correspondencia reportado en documentación anterior proviene de un método de coincidencia que no incluía prefijos de departamento. Con coincidencia por prefijo (que reconoce que CSC-ALG es válido para CSC-ALG-001), la correspondencia es del 100%.

**No hay "tres cursos restantes" sin ficha.** Todos los 767 cursos JS tienen al menos una ficha Markdown correspondiente.

---

## 5. Problemas estructurales identificados

| Problema | Descripción | Impacto | Prioridad |
|----------|-------------|---------|-----------|
| Estructura duplicada | Cursos existen simultáneamente en `cursos-l0/`, `cursos-l1-l4/` y `content/facultades/*/cursos/` | Confusión sobre ubicación canónica | Alta |
| `window.CURSO_CONFIG` global | Cada config.js sobrescribe la variable global; carga dinámica secuencial en app.js | Riesgo de carrera de condiciones al cargar cursos | Media |
| Scripts en raíz y dispersos | ~30+ scripts sueltos en raíz más scripts en scripts/ | Mantenimiento difícil | Media |
| content/facultades/ incompleto | Solo algunas facultades tienen cursos migrados; estructura inconsistente | Migración incompleta | Alta |
| _temp_*.js en raíz | 5 archivos temporales de análisis no limpiados | Ruido en el repositorio | Baja |
| cursos.zip en raíz | Archivo ZIP de respaldo sin contexto claro | Redundancia | Baja |
| docs/ sin subcategorías claras | Fichas académicas mezcladas con especificaciones | Navegación difícil | Media |

---

## 6. Archivos temporales pendiente de limpieza

Los siguientes archivos se crearon durante las fases de auditoría y no han sido eliminados (pendiente de decisión):

- `_temp_fac.js`
- `_temp_fichas.js`
- `_temp_pre.js`
- `_temp_pre_verify.js`
- `_temp_conciliacion.js`

**Restricción Fase 2A:** No eliminar ni renombrar archivos. Documentar únicamente.

---

## 7. Conclusiones del inventario

1. La estructura física es **mixta**: coexisten `cursos-l0/`, `cursos-l1-l4/`, `programacion/` y `content/facultades/*/cursos/` sin criterio unificado.
2. Todos los cursos JS tienen al menos una ficha MD correspondiente (0 huérfanos).
3. Los 9 cursos con solo ficha de departamento requieren decisión sobre si necesitan ficha de curso específica.
4. Los scripts de generación/mantenimiento están dispersos entre raíz y subcarpetas de scripts/.
5. `content/facultades/` tiene 64 carpetas pero no todas contienen cursos migrados.