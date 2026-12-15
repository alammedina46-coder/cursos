# Portal de Cursos

Biblioteca personal de cursos con progreso guardado automáticamente en el navegador.

## Cómo iniciar el proyecto

Hay dos formas de ver los cursos:

### Opción 1 · Doble clic (la más rápida)

Abre directamente `index.html` con doble clic. El portal funciona sin instalar nada y el progreso se guarda en tu navegador.

### Opción 2 · Servidor local (la más compatible)

Doble clic en **`iniciar.bat`**. Este script:

1. Abre el portal en tu navegador en `http://localhost:8080`.
2. Levanta un servidor local usando Python (`python -m http.server 8080`) o, si no tienes Python, Node (`npx serve -l 8080`).
3. Cierra la ventana del script para detener el servidor.

Con el servidor local el portal se ve y funciona igual, pero evita cualquier restricción del navegador al abrir archivos locales directamente.

## Estructura de la carpeta

```
cursos/
├── index.html            # Portal principal (el que abres)
├── iniciar.bat           # Lanzador del servidor local
├── courses.js            # Registro de cursos (agrega cursos nuevos aquí)
├── assets/               # CSS y JavaScript compartidos del portal
└── programacion/
    ├── backend/
    │   ├── config.js     # Estructura del curso (módulos y lecciones)
    │   ├── lecciones/    # Lecciones por módulo
    │   └── proyectos/    # Proyectos de portafolio
    └── frontend/
        ├── config.js     # Estructura del curso de frontend
        ├── lecciones/    # Lecciones por módulo
        └── proyectos/    # Proyectos de portafolio (algunos usan el backend)
    └── ciencia-datos/
        ├── config.js     # Estructura del curso de ciencia de datos
        ├── lecciones/    # Lecciones por módulo
        └── proyectos/    # Proyectos de portafolio con Python
    └── seguridad-web/
        ├── config.js     # Estructura del curso de seguridad web
        ├── lecciones/    # Lecciones por módulo
        └── proyectos/    # Proyectos de portafolio de auditoría
    └── ciberseguridad/
        ├── config.js     # Estructura del curso de ciberseguridad
        ├── lecciones/    # Lecciones por módulo
        └── proyectos/    # Proyectos de portafolio de defensa
```

## Cómo se guarda el progreso

- El progreso se guarda en el **localStorage de tu navegador** (clave `progreso_cursos_v1`).
- Al volver a entrar, cada curso te deja en la última lección que estabas leyendo.
- Puedes marcar lecciones como completadas desde el portal o desde la misma lección.
- El progreso es local a este navegador: si usas otro navegador o limpias los datos del sitio, se reinicia.

## Cómo agregar un curso nuevo (para el futuro)

1. Crea la carpeta del curso (p. ej. `programacion/frontend/`).
2. Crea su `config.js` siguiendo el mismo formato de `programacion/backend/config.js` (con `window.CURSO_CONFIG = { "modulos": [...] }`).
3. Registra el curso en `courses.js` agregando un objeto con: `id`, `titulo`, `subtitulo`, `descripcion`, `rutaConfig` (apuntando a tu `config.js`) y `color`.
4. Abre o recarga el portal y el curso aparecerá en la grilla.

## Nota

Este proyecto es solo para uso personal y funciona 100% local, sin internet ni servidores.
