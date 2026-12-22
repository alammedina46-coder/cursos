# Open Knowledge

Portal de cursos de **Open Knowledge** — una universidad digital multidisciplinaria en desarrollo.

## Visión

Open Knowledge es un proyecto de biblioteca académica abierta que busca organizar cursos, módulos y lecciones por facultad y nivel, con progreso del estudiante y rutas de aprendizaje estructuradas. Actualmente funciona como un portal estático de consulta local.

---

## Qué contiene el proyecto actualmente

| Métrica | Valor |
|---------|-------|
| Cursos totales | 767 |
| Facultades en el catálogo | 64 |
| Departamentos | 73 |
| Cursos publicados | 287 |
| Cursos en borrador (draft) | 480 |
| Módulos totales | 3,112 |
| Lecciones totales | 11,478 |
| IDs duplicados | 0 |
| Prerreferencias en catálogo JS | 0 (vacías en todos los cursos) |

### Origen de los cursos

| Fuente | Cantidad | Niveles |
|--------|----------|---------|
| `programacion/` | 5 | Backend, Frontend, Ciencia de Datos, Seguridad Web, Ciberseguridad |
| `cursos-l0/` | 136 | L0 y L0-L1 |
| `cursos-l1-l4/` | 626 | L1 a L4 |

### Facultades con más cursos

BUS (28), CSC (27), IAI (27), SWE (27), MAT (23), SEC (23), DAT (20), DES (19), PHY (19), HLT (16), HUM (16), HSS (15), y 52 facultades adicionales con 10 cursos cada una (o menos en casos como LRN=7, CHM=7, BIO=7, LNG=6).

---

## Cómo está organizado el catálogo

```
cursos/
├── index.html                  # Portal principal
├── iniciar.bat                 # Servidor local (puerto 8080)
├── data/
│   └── catalog/
│       ├── courses.js          # 5 cursos de programacion/
│       ├── cursos-l0.js        # 136 cursos L0
│       └── cursos-l1-l4.js     # 626 cursos L1-L4
├── programacion/               # 5 cursos originales con config.js y lecciones
├── cursos-l0/                  # 136 cursos con lecciones HTML
├── cursos-l1-l4/               # 626 cursos con lecciones HTML
├── assets/
│   ├── css/style.css
│   └── js/components/          # Componentes del portal (storage, grid, sidebar, etc.)
├── docs/
│   ├── COURSE_*.md             # 773 fichas académicas (774 con COURSE_STANDARD.md)
│   ├── COURSE_STANDARD.md      # Estándar de construcción de cursos
│   ├── academic/               # Estándares académicos (LESSON_STANDARD, etc.)
│   ├── architecture/           # Documentos de arquitectura (DATA_MODEL, PROJECT_STRUCTURE, etc.)
│   ├── roadmap/                # Planes de transformación
│   └── fase1/                  # Entregables de Fase 1 (Normalización Académica)
├── scripts/                    # Scripts de validación y mantenimiento
├── tests/                      # Pruebas de validación
└── content/
    └── facultades/             # Migración parcial de contenido por facultad
```

Cada registro de curso en el catálogo JS incluye: `cursoId`, `slug`, `titulo`, `facultad`, `departamento`, `nivel`, `estadoEditorial`, `fichaAcademica` (ruta al archivo `.md` en `docs/`), `rutaConfig` (ruta al `config.js`), y metadatos adicionales.

---

## Cómo ejecutar el proyecto

### Opción 1 · Doble clic (más rápido)

Abre `index.html` con doble clic. El portal funciona sin instalar nada. El progreso se guarda en tu navegador.

### Opción 2 · Servidor local (más compatible)

Doble clic en **`iniciar.bat`**. Este script:

1. Abre el portal en tu navegador en `http://localhost:8080`.
2. Levanta un servidor local usando Python (`python -m http.server 8080`) o, si no tienes Python, Node (`npx serve -l 8080`).
3. Cierra la ventana del script para detener el servidor.

Con el servidor local evitas restricciones del navegador al abrir archivos locales directamente (por ejemplo, problemas con `iframe` o CORS).

---

## Cómo se guarda el progreso

**El progreso se guarda únicamente en el localStorage de tu navegador** (clave `progreso_cursos_v1`).

- Al volver a entrar, cada curso te deja en la última lección que estabas leyendo.
- Puedes marcar lecciones como completadas desde el portal.
- **El progreso es local a este navegador y dispositivo.** Si usas otro navegador, otro dispositivo o limpias los datos del sitio, el progreso se reinicia.
- **No hay inicio de sesión (login) ni cuenta de usuario.** No es posible sincronizar el progreso entre el celular y la computadora todavía.

Para que el progreso quede en una cuenta y se sincronice entre dispositivos, se requiere desarrollar un backend con base de datos y autenticación de usuarios. Esta funcionalidad **no está implementada** y no se activa solo con hacer deploy.

---

## Estado real de desarrollo

| Área | Estado |
|------|--------|
| Portal estático (HTML/CSS/JS) | ✅ Funcional |
| Catálogo de 767 cursos | ✅ Cargado |
| Visualización de lecciones en iframe | ✅ Funcional |
| Progreso en localStorage | ✅ Funcional (solo local) |
| Login / autenticación de usuarios | ❌ No implementado |
| Sincronización entre dispositivos | ❌ No implementado |
| Backend con base de datos | ❌ No implementado (open_knowledge_schema.sql existe pero no conectado) |
| Migración física de contenido | ❌ Pendiente (Fase 2) |

---

## Limitaciones actuales

1. **No hay cuentas de usuario.** Cada estudiante tiene su propio progreso en localStorage, vinculado a su navegador y dispositivo.
2. **No hay sincronización.** No se puede continuar un curso en el celular que se empezó en la computadora.
3. **480 de 767 cursos están en estado `draft`.** Solo 287 están publicados.
4. **Los prerreferencias están vacías en el catálogo JS** (`prerequisites: []` en todos los 767 cursos). Las relaciones de prerrequisito existen solo en algunas fichas Markdown.
5. **No hay backend ni base de datos conectada.** El archivo `open_knowledge_schema.sql` es una referencia para futura integración.

---

## Cómo contribuir

Este proyecto acepta contribuciones de auditoría, documentación y validación que **no modifiquen el contenido original**:

1. **Reportar inconsistencias** entre fichas Markdown y el catálogo JS.
2. **Validar integridad** ejecutando `scripts/validation/validar-integridad.js`.
3. **Mejorar la documentación** en `docs/` sin eliminar ni mover archivos existentes.
4. **Proponer criterios de publicación** para estados editoriales (draft, review, published, archived).

**No se aceptan todavía:** cambios masivos de IDs, migración de carpetas, eliminación de cursos, implementación de backend, o cambios en la persistencia.

---

## Licencia y uso

Este proyecto es de uso educativo y de desarrollo interno. Algunos contenidos pueden estar en estado de borrador y no deben considerarse finalizados ni validados académicamente hasta completar el proceso de revisión definido en `docs/COURSE_STANDARD.md`.
