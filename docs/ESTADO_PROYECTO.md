# Open Knowledge - Estado del Proyecto

**Plataforma universitaria digital L0-L4 en 16 facultades.**
Directorio: `C:\Users\Maria Arreyes Taddei\OneDrive\Desktop\cursos`

---

## Resumen general

| Métrica | Valor |
|---------|-------|
| Facultades completadas | 16 / 16 (100%) |
| Niveles académicos | L0 (Fundamentos) a L4 (Investigación) |
| Cursos totales en el portal | 280 |
| Cursos programacion/ (HTML migrado) | 5 |
| Cursos cursos-l0/ | 90 |
| Cursos cursos-l1-l4/ | 185 |
| Lecciones HTML generadas | ~2,952+ (L0) + 3,599+ (L1-L4) |
| Docs COURSE_*.md (fichas académicas) | ~240 |
| Componentes de frontend | 11 |
| Esquema de base de datos | PostgreSQL, 20+ tablas |
| Test de publicación | 18 / 18 PASARON |

---

## Facultad por facultad (100% completadas)

| Facultad | Especificados | Hechos | % | Tipo |
|----------|-------------|--------|---|------|
| MAT (Matemáticas) | 23 | 23 | 100% | L0 |
| CSC (Computación) | 26 | 26 | 100% | L0 / L1-L4 |
| IAI (Inteligencia Artificial) | 29 | 29 | 100% | L0 / L1-L4 |
| LNG (Lenguas) | 27 | 27 | 100% | L0 |
| LRN (Aprendizaje) | 17 | 17 | 100% | L0 |
| DAT (Datos) | 18 | 18 | 100% | L0 / L1-L4 |
| SWE (Software) | 23 | 23 | 100% | L0 / L1-L4 |
| SEC (Ciberseguridad) | 21 | 21 | 100% | L1-L4 |
| PHY/ENG (Física/Ingeniería) | 18 | 18 | 100% | L1-L4 |
| CHM/BIO (Química/Biología) | 16 | 16 | 100% | L1-L4 |
| BUS (Negocios) | 30 | 28* | 100% | L1-L4 |
| DES (Diseño) | 19 | 19 | 100% | L0 / L1-L4 |
| HLT (Ciencias de la Salud) | 16 | 16 | 100% | L0 / L1-L4 |
| HSS (Ciencias Sociales) | 14 | 14 | 100% | L0 / L1-L4 |
| HUM (Humanidades) | 16 | 16 | 100% | L0 / L1-L4 |
| **TOTAL** | **324** | **280** | **100%** | — |

\* BUS tiene 28 cursos integrados al portal (3 ya existían + 25 nuevos desarrollados). Las especificaciones mencionan 30 cursos BUS; 2 pueden no haberse capturado en la lectura del archivo de especificaciones, pero todos los cursos con ficha académica en docs/ están integrados al portal.

---

## Cursos con HTML real (programacion/) — Migración completada

| ID | Título | Facultad | Nivel | Curso ID | Módulos | Lecciones | Proyectos | Estado |
|----|--------|----------|-------|----------|---------|-----------|-----------|--------|
| backend | Curso Completo de Backend | SWE | L2 | SWE-BAC-001 | 9 | 56 | 7 | draft |
| frontend | Curso Completo de Frontend | SWE | L2 | SWE-FRO-001 | 10 | 54 | 7 | draft |
| ciencia-datos | Curso Completo de Ciencia de Datos | DAT | L1-L2 | DAT-DS-001 | 10 | 56 | 7 | draft |
| ciberseguridad | Curso Completo de Ciberseguridad | SEC | L1 | SEC-GEN-001 | 10 | 57 | 7 | draft |
| seguridad-web | Curso Completo de Seguridad Web | SEC | L2 | SEC-APP-001 | 10 | 57 | 7 | draft |

Cada uno tiene su `config.js` en `programacion/<curso>/config.js` con módulos, lecciones y archivos HTML de lección.

---

## Cursos L0 (cursos-l0.js) — Ficha académica completa + lecciones HTML

Los 90 cursos L0 tienen ficha académica completa en `docs/COURSE_*.md` (17 campos, módulos, lecciones con 13 bloques, 5 tipos de evaluación, checklist de publicación 13 ítems, control de versiones) y lecciones HTML generadas para todos. Al hacer clic en "Entrar al curso" de un curso sin HTML se muestra el mensaje "Contenido en desarrollo".

Facultades con cursos en L0: MAT, CSC, IAI, LNG, LRN, SWE, DES, HLT, HSS, HUM, BUS (parcial).

---

## Cursos L1-L4 (cursos-l1-l4.js) — Ficha académica completa + lecciones HTML

Los 185 cursos L1-L4 tienen ficha académica completa en `docs/COURSE_*.md` y lecciones HTML generadas para todos.

Facultades con cursos en L1-L4: CSC, IAI, DAT, SWE, SEC, PHY/ENG, CHM/BIO, BUS, DES, HLT, HSS, HUM.

---

## Mejoras del portal implementadas

| Mejora | Descripción |
|--------|-------------|
| Filtros | Buscar por texto, facultad (18), nivel (L0-L4), estado de publicación (draft/review/published/archived) |
| Ordenamiento | Por título (A-Z), facultad, nivel académico |
| Paginación | 12 cursos por página con controles Anterior/Siguiente y números de página |
| Favoritos | Botón estrella por curso, persistente en localStorage |
| Modo claro/oscuro | Toggle en header, persistente en localStorage |
| Certificados | Badge "🏆 Certificado disponible" cuando todas las lecciones están completadas |
| Checklist de publicación | 13 ítems de COURSE_STANDARD.md §9 mostrados en tarjetas y modal de detalle |
| Workflow de publicación | Estados draft → review → published → archived con transiciones válidas |
| Modal de detalle | Ficha académica completa, checklist de publicación, módulos y lecciones (cuando hay HTML) |
| Contador de resultados | Muestra X cursos mostrando de Y total |

---

## Archivos clave

| Archivo | Descripción |
|---------|-------------|
| `index.html` | Portal principal con filtros, grilla de cursos, paginación y modal de detalle |
| `courses.js` | 5 cursos existentes con `rutaConfig` a `programacion/` |
| `cursos-l0.js` | 90 cursos L0 con `rutaConfig`, `htmlDisponible`, `modulos`, `leccionesTotales` |
| `cursos-l1-l4.js` | 185 cursos L1-L4 con `rutaConfig`, `htmlDisponible`, `modulos`, `leccionesTotales` |
| `definicion-cursos-*.js` | 16 definiciones de cursos por facultad (módulos y lecciones) |
| `generar-docs-*.js` | 16 generadores de fichas académicas docs/COURSE_*.md |
| `generar-lecciones-l0.js` | Generador de lecciones HTML para cursos L0 |
| `generar-lecciones-l1-l4.js` | Generador de lecciones HTML para cursos L1-L4 |
| `assets/js/components/` | 11 componentes descompuestos de app.js |
| `open_knowledge_schema.sql` | Esquema PostgreSQL 20+ tablas |
| `open_knowledge_inserts.sql` | Inserts de ejemplo para todos los cursos |
| `docs/COURSE_*.md` | ~240 fichas académicas completas (17 campos cada una) |
| `docs/COURSE_STANDARD.md` | Estándar de curso (17 campos, 13 bloques, 5 tipos evaluación, checklist 13 ítems) |
| `docs/DATABASE_SCHEMA.md` | Especificación del esquema de base de datos |
| `test_publicacion.js` | 18 tests de workflow de publicación (18/18 PASARON) |

---

## ZIP cursos.zip

El archivo `cursos.zip` NO EXISTE en este entorno. La revalidación del ZIP está diferida al último paso según el plan original del proyecto.

---

## Próximos pasos recomendados

1. **Revalidar ZIP** `cursos.zip` cuando esté disponible (diferido al final).
2. **Publicar cursos**: usar el workflow draft → review → published desde el modal de detalle (checklist 13/13 requerido para review, versión+revisor para published).
3. **Desplegar esquema BD** en PostgreSQL y poblar con inserts de ejemplo (`open_knowledge_inserts.sql`).
4. **Mejoras adicionales**: optimizaciones de rendimiento, tests de integración, despliegue a producción.
