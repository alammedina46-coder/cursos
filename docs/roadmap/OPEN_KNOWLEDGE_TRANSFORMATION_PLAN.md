# Open Knowledge — Plan de Transformación Integral

**Proyecto:** Open Knowledge — Universidad Digital Multidisciplinaria L0-L4  
**Repositorio:** `C:\Users\Maria Arreyes Taddei\OneDrive\Desktop\cursos`  
**Versión:** 1.0 (Fase 0 — Auditoría y documentación)  
**Fecha:** 15 de diciembre de 2026  
**Estado:** Pendiente de aprobación antes de modificaciones masivas  

---

## A. Diagnóstico del estado actual

### A.1. Estructura real de carpetas

Inspeccionado el 15 de diciembre de 2026. El repositorio es un Git local en `C:\Users\Maria Arreyes Taddei\OneDrive\Desktop\cursos`.

**Raíz del proyecto:**
- `.git/` — Repositorio Git confirmado
- `admin/` — Decap CMS (config.yml, index.html)
- `assets/` — CSS y JS del portal
  - `css/style.css` — Estilos (un solo archivo)
  - `js/components/` — 11 componentes (app.js, course-card.js, course-data.js, course-detail.js, course-filters.js, course-grid.js, lesson-player.js, lesson-sidebar.js, progress-ui.js, publication-workflow.js, storage.js)
  - `js/app.js` — Reproductor de lección (legacy)
  - `js/lesson.js` — Script de lección (legacy)
- `cursos-l0/` — 136 cursos con lecciones HTML (nivel L0)
- `cursos-l1-l4/` — Cientos de cursos con lecciones HTML (niveles L1-L4)
- `programacion/` — 5 cursos originales migrados (backend, ciberseguridad, ciencia-datos, frontend, seguridad-web)
- `docs/` — ~457 entradas incluyendo ~450 fichas COURSE_*.md y especificaciones
- ~30 archivos JS sueltos en raíz (courses.js, cursos-l0.js, cursos-l1-l4.js, definicion-cursos-*.js, generar-docs-*.js, generar-lecciones-*.js, validar-integridad.js, test_publicacion.js, etc.)
- `index.html` — Portal principal
- `iniciar.bat` — Lanzador servidor local
- `README.md` — Guía de usuario (desactualizada)
- Documentos varios: DESPLIEGUE_PASO_A_PASO.md, GUIA_ADMIN_AGREGAR_CURSO.md, GUIA_AGREGAR_CURSO_PROMPT.md, MENSAJES_USUARIO.md, MENSAJES_USUARIO_OPTIMIZADO.md, PASOS_DESPLIEGUE.md, SEGURIDAD.md
- `open_knowledge_schema.sql` — Esquema PostgreSQL 20+ tablas
- `open_knowledge_inserts.sql` — Inserts de ejemplo
- `test_publicacion.js` — 18 tests de workflow de publicación

### A.2. Tecnologías utilizadas

| Capa | Tecnología | Versión | Notas |
|------|-----------|---------|-------|
| Lenguaje | JavaScript | ES5-compatible | var, function, sin build step |
| Estilos | CSS3 | Variables CSS, media queries | Un solo archivo |
| HTML | HTML5 | Semántico | Estructura básica |
| Almacenamiento | localStorage | Web API | Progreso local, sin servidor |
| Servidor dev | Python http.server / Node serve | 8080 | Opcional |
| Documentación | Markdown | — | Fácil de versionar |
| Base de datos | PostgreSQL | Referencia solo | Esquema definido, no conectado |

### A.3. Dependencias

No hay dependencias de npm ni package.json. El proyecto funciona con tecnologías nativas del navegador.

### A.4. Puntos de entrada

- `index.html` — Portal principal (único punto de entrada)
- `iniciar.bat` — Servidor local (puerto 8080)

### A.5. Funcionamiento general del portal

1. Carga `index.html`.
2. Carga 3 archivos de registro de cursos (`courses.js`, `cursos-l0.js`, `cursos-l1-l4.js`) que definen `window.CURSOS`, `window.CURSOS_L0`, `window.CURSOS_L1_L4`.
3. Carga 11 componentes JS en orden.
4. `app.js` combina todos los cursos, renderiza grilla, aplica filtros, paginación, tema, favoritos.
5. Al hacer clic en un curso, carga su `config.js` vía fetch y muestra reproductor de lección.
6. Progreso guardado en `localStorage` (clave `progreso_cursos_v1`).

### A.6. Mecanismos de carga de cursos

- Cursos programacion/: `config.js` en `programacion/<curso>/config.js`
- Cursos L0: `config.js` en `cursos-l0/<id>/config.js`
- Cursos L1-L4: `config.js` en `cursos-l1-l4/<id>/config.js`
- Cada config define `window.CURSO_CONFIG` con módulos y lecciones.

### A.7. Sistema de navegación

- Grilla de cursos con filtros por facultad, nivel, estado de publicación.
- Búsqueda por texto.
- Paginación (12 cursos por página).
- Vista en cuadrícula o lista.
- Favoritos con estrella.
- Modal de detalle con ficha académica.
- Reproductor de lección con sidebar de módulos/lecciones.
- Navegación prev/next entre lecciones.

### A.8. Sistema de filtros y búsqueda

- Filtro por facultad (select con contador de cursos).
- Filtro por nivel (L0, L1-L4, etc.).
- Filtro por estado de publicación (draft, review, published, archived).
- Búsqueda por texto en título y descripción.
- Ordenamiento por título, facultad o nivel.
- Botón "Limpiar filtros".

### A.9. Gestión del progreso

- Almacenamiento en `localStorage` (clave `progreso_cursos_v1`).
- Clave por curso y lección.
- Estados: no iniciado, en curso, completado.
- Barra de progreso global del portal.
- Persistencia local al navegador (se pierde al borrar caché).

### A.10. Almacenamiento

- `localStorage` para progreso y preferencias.
- Archivos estáticos para contenido (HTML, JS, MD).
- No hay backend ni base de datos conectada.

### A.11. Componentes reutilizables

11 componentes en `assets/js/components/` con responsabilidades separadas (ver SOFTWARE_ARCHITECTURE.md).

### A.12. Documentación existente

| Documento | Ubicación | Estado |
|-----------|-----------|--------|
| ACADEMIC_ARCHITECTURE.md | docs/ | Completo, v1.0.0 |
| COURSE_STANDARD.md | docs/ | Completo, v1.0.0 |
| CONTENT_SCHEMA.md | docs/ | Existe |
| DATABASE_SCHEMA.md | docs/ | Existe |
| ESPECIFICACIONES_CURSOS_RESTANTES.md | docs/ | Existe |
| ESTADO_PROYECTO.md | docs/ | Requiere actualización |
| GRAFO_CONCEPTOS.md | docs/ | Existe |
| GUIA_USUARIO_PORTAL.md | docs/ | Existe |
| PILOT_PATH.md | docs/ | Existe |
| PREREQUISITE_GRAPH.md | docs/ | Existe |
| RUTAS_APRENDIZAJE.md | docs/ | Existe |
| ZIP_REVALIDATION_CHECKLIST.md | docs/ | Existe |
| COURSE_MAT_ARI_001.md | docs/ | Piloto, existe |

### A.13. Scripts auxiliares

| Script | Propósito | Estado |
|--------|-----------|--------|
| `validar-integridad.js` | Validar rutas, IDs, duplicados | Funcional |
| `test_publicacion.js` | 18 tests de workflow de publicación | 18/18 PASARON |
| `generar-lecciones-l0.js` | Generar lecciones HTML L0 | Funcional |
| `generar-lecciones-l1-l4.js` | Generar lecciones HTML L1-L4 | Funcional |
| `generar-docs-*.js` | Generar fichas académicas | Múltiples, uno por facultad |
| `definicion-cursos-*.js` | Definiciones de cursos por facultad | Múltiples, uno por facultad |
| Varios scripts de corrección | Corregir typos, duplicados, integridad | En raíz |

### A.14. Problemas confirmados (evidencia observada, actualizado al cierre de Fase 0)

| ID | Problema | Evidencia | Impacto | Prioridad | Estado |
|----|----------|-----------|---------|-----------|--------|
| P0-01 | IDs duplicados entre cursos-l0.js y cursos-l1-l4.js | `validar-integridad.js` reporta 0 duplicados en 767 cursos | Ninguno (ya corregido) | P0 | ✅ Resuelto |
| P0-02 | Faltan fichas docs/COURSE_*.md para cursos L1-L4 | `validar-integridad.js` reporta 0 cursos sin fichaAcademica | Ninguno (ya corregido) | P0 | ✅ Resuelto |
| P0-03 | Rutas fichaAcademica con guion bajo vs guion | COURSE_SEC_GEN_003.md vs COURSE_SEC_GEN-003.md | Enlaces rotos en modal de detalle | P1 | Pendiente |
| P1-01 | BUS tiene 28 cursos integrados, especificaciones mencionan 30 | Lectura truncada de ESPECIFICACIONES_CURSOS_RESTANTES.md | Cobertura incompleta de facultad BUS | P2 | Pendiente |
| P1-02 | Scripts sueltos en raíz (~30 archivos JS) | Inspección de directorio | Difícil mantenimiento | P2 | ✅ Parcial (movidos a scripts/) |
| P1-03 | Estructura inconsistente: cursos-l0/, cursos-l1-l4/, programacion/ | Inspección de directorios | Sin criterio unificado | P1 | Pendiente |
| P2-01 | README.md desactualizado | Describe solo 5 cursos de programacion/ | Falta documentación real | P3 | Pendiente |
| P2-02 | docs/ sin subcategorías | Todos los documentos planos | Difícil navegación | P2 | ✅ Parcial (carpetas existen, docs planos) |
| P2-03 | Sin carpeta tests/ | Pruebas sueltas en raíz | Sin estándar de pruebas | P2 | ✅ Hecho (tests/ existe) |
| P2-04 | Sin carpeta scripts/ | Scripts de generación no organizados | Sin estándar de herramientas | P2 | ✅ Hecho (scripts/ existe) |

**Método de validación (ejecutado el 21 de diciembre de 2026):**
- Comando: `node scripts/validation/validar-integridad.js`
- Archivos analizados: `data/catalog/cursos-l0.js`, `data/catalog/cursos-l1-l4.js`, `data/catalog/courses.js` + directorio `docs/`
- Criterios verificados por curso: `id`, `cursoId`, `facultad`, `nivel`, `color`, `fichaAcademica` (existencia de archivo), `rutaConfig` (existencia cuando htmlDisponible=true)
- Criterios globales: IDs únicos, cursoIds únicos, fichas huérfanas en docs/
- Resultado: **0 errores, 10 advertencias** (9 son falsos positivos del validador; ver sección A.15)

**Limitaciones del validador (falsos positivos conocidos):**
- El validador extrae el cursoId del nombre de archivo `COURSE_<X>.md` usando un regex que espera formato `COURSE_<FACULTAD>_<DEPARTAMENTO>-<NUMERO>.md` y extrae solo `<FACULTAD>-<DEPARTAMENTO>` (sin el sufijo numérico). Los archivos reales siguen el estándar `COURSE_<FACULTAD>-<DEPARTAMENTO>-<NUMERO>.md`, por lo que la extracción produce IDs incompletos (ej: "CSC-ALG" en lugar de "CSC-ALG-001") que no coinciden con ningún `cursoId` del catálogo.
- Las 9 advertencias de "ficha sin curso correspondiente" son **falsos positivos**: los 9 cursos existen en el catálogo (CSC-ALG-001, CSC-DAT-001, DAT-ML-001, IAI-NLP-003, LNG-ORA-001, LNG-RED-001, LRN-PRO-001, SWE-ARC-001, SWE-PAT-001). Solo `COURSE_STANDARD.md` no es una ficha de curso (es el documento estándar) y su advertencia es correcta.
- El validador no verifica calidad pedagógica, completitud de lecciones HTML, ni consistencia entre fichas académicas y contenido real.

**Estimaciones originales (reemplazadas por datos reales):**
- El plan original estimaba ~1,266 cursos y 65 fichas faltantes. Estas cifras eran estimaciones no verificadas.
- Datos reales verificados: **767 cursos totales** (5 programacion + 136 L0 + 626 L1-L4), **0 IDs duplicados**, **0 cursos sin ficha académica**, **0 rutas de ficha inexistentes**.
- Los 767 registros representan cursos únicos (verificados por `cursoId` único). No se contaron duplicados entre registros porque el validador confirma unicidad.

### A.14b. Fichas huérfanas revisadas (9 advertencias del validador)

| Ficha | ID interno | Estado en catálogo | Clasificación recomendada |
|-------|-----------|-------------------|--------------------------|
| COURSE_CSC-ALG.md | CSC-ALG-001 | Existe en catálogo (CSC, L2-L3) | ready_to_link |
| COURSE_CSC-DAT.md | CSC-DAT-001 | Existe en catálogo (CSC, L2) | ready_to_link |
| COURSE_DAT-ML.md | DAT-ML-001 | Existe en catálogo (DAT, L2) | ready_to_link |
| COURSE_IAI-NLP.md | IAI-NLP-003 | Existe en catálogo (IAI, L3) | ready_to_link |
| COURSE_LNG-ORA.md | LNG-ORA-001 | Existe en catálogo (LNG, L1) | ready_to_link |
| COURSE_LNG-RED.md | LNG-RED-001 | Existe en catálogo (LNG, L1) | ready_to_link |
| COURSE_LRN-PRO.md | LRN-PRO-001 | Existe en catálogo (LRN, L1) | ready_to_link |
| COURSE_SWE-ARC.md | SWE-ARC-001 | Existe en catálogo (SWE, L3) | ready_to_link |
| COURSE_SWE-PAT.md | SWE-PAT-001 | Existe en catálogo (SWE, L3) | ready_to_link |
| COURSE_STANDARD.md | N/A | Es el documento estándar de cursos | archived (no es ficha de curso) |

Todas las fichas tienen estado `draft`, versión 1.0.0, checklist de publicación (13 ítems) y módulos/lecciones estructurados. Ninguna se elimina.

### A.15. Riesgos potenciales

- El progreso del usuario se pierde al borrar caché del navegador (localStorage).
- No hay autenticación ni cuentas de usuario.
- Carga de todos los cursos al inicio puede afectar rendimiento en dispositivos con poca memoria.
- ZIP `cursos.zip` no existe en el entorno (diferido al final del plan original).

### A.16. Hipótesis pendientes de pruebas

- ¿Cuántos cursos únicos hay realmente en el portal? (Se reportan ~1,266 pero necesita verificación exacta).
- ¿Todas las lecciones HTML generadas son accesibles (HTTP 200)?
- ¿Hay más IDs duplicados no detectados por validar-integridad.js?

---

## B. Auditoría del catálogo académico

### B.1. Inventario de facultades

**15 facultades originales (todas al 100% en especificaciones):**

| Facultad | Código | Cursos especificados | Cursos integrados | Cobertura | Niveles |
|----------|--------|---------------------|-------------------|-----------|---------|
| Matemáticas | MAT | 23 | 23 | 100% | L0 |
| Ciencias de la Computación | CSC | 26 | 26 | 100% | L0 / L1-L4 |
| Inteligencia Artificial | IAI | 29 | 29 | 100% | L0 / L1-L4 |
| Ciencia e Ingeniería de Datos | DAT | 18 | 18 | 100% | L0 / L1-L4 |
| Ingeniería de Software | SWE | 23 | 23 | 100% | L0 / L1-L4 |
| Ciberseguridad | SEC | 21 | 21 | 100% | L1-L4 |
| Física e Ingeniería | PHY/ENG | 18 | 18 | 100% | L1-L4 |
| Química y Ciencias Naturales | CHM/BIO | 16 | 16 | 100% | L1-L4 |
| Negocios y Economía | BUS | 30 | 28* | ~93% | L1-L4 |
| Diseño y Creatividad | DES | 19 | 19 | 100% | L0 / L1-L4 |
| Idiomas y Comunicación | LNG | 27 | 27 | 100% | L0 |
| Salud y Rendimiento | HLT | 16 | 16 | 100% | L0 / L1-L4 |
| Humanidades y Ciencias Sociales | HSS | 14 | 14 | 100% | L0 / L1-L4 |
| Aprendizaje y Desarrollo Profesional | LRN | 17 | 17 | 100% | L0 |
| **TOTAL** | — | **324** | **322** | **~99%** | — |

\* BUS: 2 cursos pueden faltar por lectura truncada del archivo de especificaciones.

**30 facultades adicionales (rondas 2-6):** 10 cursos cada una, ~300 cursos adicionales.

**Total estimado:** ~45 facultades, ~1,266 cursos, ~12,290+ lecciones HTML.

### B.2. Cursos con HTML real (programacion/)

| ID | Título | Facultad | Nivel | Curso ID | Módulos | Lecciones | Proyectos | Estado |
|----|--------|----------|-------|----------|---------|-----------|-----------|--------|
| backend | Curso Completo de Backend | SWE | L2 | SWE-BAC-001 | 9 | 56 | 7 | draft |
| frontend | Curso Completo de Frontend | SWE | L2 | SWE-FRO-001 | 10 | 54 | 7 | draft |
| ciencia-datos | Curso Completo de Ciencia de Datos | DAT | L1-L2 | DAT-DS-001 | 10 | 56 | 7 | draft |
| ciberseguridad | Curso Completo de Ciberseguridad | SEC | L1 | SEC-GEN-001 | 10 | 57 | 7 | draft |
| seguridad-web | Curso Completo de Seguridad Web | SEC | L2 | SEC-APP-001 | 10 | 57 | 7 | draft |

### B.3. Distinción entre curso definido, contenido existente y contenido validado

| Categoría | Definición | Ejemplo |
|-----------|------------|---------|
| Curso definido | Tiene ficha académica y registro en JS | Todos los cursos del catálogo |
| Contenido existente | Tiene lecciones HTML generadas | ~12,290+ lecciones HTML |
| Contenido completo | Tiene ficha + lecciones + proyecto + evaluaciones | Cursos programacion/ (5) + algunos L0 |
| Contenido validado | Pasó validar-integridad.js y servidor HTTP 200 | Cursos probados en servidor local |

**Regla:** No dar por completo un curso solo porque tenga título y config.

---

## C. Matriz de problemas y mejoras

Véase sección A.14 para la matriz completa con identificadores, categorías, descripciones, evidencias, impactos, prioridades y soluciones propuestas.

**Resumen por prioridad:**

| Prioridad | Cantidad | Problemas principales |
|-----------|----------|----------------------|
| P0 (crítico) | 2 | IDs duplicados, faltan fichas académicas para 65 cursos L1-L4 |
| P1 (muy alto) | 3 | Rutas fichaAcademica (guion vs guion bajo), BUS cursos faltantes, estructura inconsistente |
| P2 (alto) | 4 | Scripts en raíz, README desactualizado, docs/ sin subcategorías, sin tests/ ni scripts/ |
| P3 (medio) | 1 | README desactualizado |
| P4 (bajo) | 0 | — |

---

## D. Arquitectura futura propuesta

Ver `docs/architecture/SOFTWARE_ARCHITECTURE.md` y `docs/architecture/PROJECT_STRUCTURE.md`.

**Resumen:** Estructura modular simple (sin monorepo) con separación entre `assets/` (código), `data/` (datos estructurados), `content/` (contenido académico), `docs/` (documentación), `scripts/` (herramientas), `tests/` (pruebas).

---

## E. Modelo de datos futuro

Ver `docs/architecture/DATA_MODEL.md`.

**Entidades principales:** Facultad, Departamento, Curso, Módulo, Lección, Evaluación, Proyecto, Progreso del estudiante.

**Identificadores:** `FAC-DEP-NNN` para cursos, `M01` para módulos, `L001` para lecciones, `E01` para evaluaciones, `P01` para proyectos.

---

## F. Plan de migración

Ver `docs/operations/MIGRATION_GUIDE.md`.

**Fases de migración:**
1. Fase A: Preparación (crear carpetas, mover documentos y scripts)
2. Fase B: Datos estructurados (crear JSON de catálogos)
3. Fase C: Contenido académico (mover cursos a `content/facultades/...`)
4. Fase D: Portal y aplicación (actualizar index.html y componentes JS)

**Reglas:** No destrucción, compatibilidad durante transición, IDs estables, validación tras cada fase.

---

## G. Plan de implementación (8 fases)

| Fase | Nombre | Entregable principal | Prioridad |
|------|--------|---------------------|-----------|
| 0 | Auditoría y documentación | Este documento + docs complementarios | P0 |
| 1 | Normalización académica | Catálogo consistente, IDs únicos, fichas completas | P1 |
| 2 | Refactorización de carpetas | Nueva estructura `content/`, `data/`, `scripts/`, `tests/` | P1 |
| 3 | Refactorización técnica | Portal modular, carga optimizada, accesibilidad | P1 |
| 4 | Estándares académicos | Fichas normalizadas, estados editoriales, controles de calidad | P2 |
| 5 | Auditoría y mejora de contenidos | Inventario de calidad, plan de mejora | P2 |
| 6 | Cobertura curricular | Mapa curricular, cursos nuevos priorizados | P3 |
| 7 | Evaluación y seguimiento | Sistema de dominio, persistencia, proyectos | P3 |
| 8 | Validación final | Pruebas completas, informe final | P0 |

**Regla:** No comenzar modificaciones masivas hasta que la Fase 0 sea aprobada.

---

## H. Riesgos y decisiones pendientes

### H.1. Decisiones que requieren confirmación humana

| Decisión | Alternativas | Recomendación | ¿Requiere aprobación? |
|----------|-------------|---------------|----------------------|
| Migrar `cursos-l0/` y `cursos-l1-l4/` a `content/facultades/...` | Mantener actuales / Migrar | Migrar (Fase 2) | Sí |
| Cambiar IDs duplicados (swe-fro-002, etc.) | Mantener / Cambiar con alias | Cambiar con mapa de migración | Sí |
| Normalizar rutas fichaAcademica (guion vs guion bajo) | Mantener / Estandarizar guion | Estandarizar guion | Sí |
| Crear backend para persistencia de progreso | localStorage / Firebase / Ninguno | Mantener localStorage, diseñar para futuro | Sí |
| Implantar autenticación de usuarios | Sí / No | No por ahora | Sí |
| Qué hacer con los 2 cursos BUS faltantes | Agregar / Ignorar | Agregar tras verificar especificaciones | Sí |

### H.2. Riesgos identificados

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Pérdida de progreso al borrar caché | Alta | Medio | Diseñar para futuro con backend |
| Romper enlaces durante migración | Media | Alto | Alias de compatibilidad, validación tras cada fase |
| Duplicación de cursos tras migración | Media | Medio | validar-integridad.js antes y después |
| Pérdida de contenido académico | Baja | Alto | No eliminar archivos sin verificar uso |
| ZIP `cursos.zip` no encontrado | Alta | Medio | Diferido al final del plan original |

### H.3. ZIP cursos.zip

El archivo `cursos.zip` no existe en el entorno de trabajo (búsqueda recursiva negativa). La revalidación del ZIP está diferida al último paso del plan original, tal como se acordó previamente.

---

## Próximos pasos

1. **Revisar y aprobar este documento** (Fase 0) antes de cualquier modificación masiva.
2. Una vez aprobado, iniciar Fase 1 (Normalización académica).
3. Trabajar por fases pequeñas y verificables.
4. Ejecutar `validar-integridad.js` y servidor local después de cada cambio.
5. Documentar decisiones importantes en `docs/decisions/`.

@1694@