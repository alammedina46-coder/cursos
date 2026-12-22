# Open Knowledge — Mapa de Dependencias

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2A — Preparación de migración y reorganización  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador para revisión  

---

## 1. Resumen ejecutivo

Este documento mapea todas las dependencias entre archivos del repositorio para determinar qué archivos pueden moverse sin romper dependencias y cuáles requieren cambios coordinados. **No se modifica ningún archivo en esta etapa.**

---

## 2. Carga de scripts en index.html

El archivo `index.html` es el punto de entrada y carga los scripts en el siguiente orden:

```
1. data/catalog/courses.js           -> window.CURSOS (5 cursos programacion/)
2. data/catalog/cursos-l0.js         -> window.CURSOS_L0 (136 cursos L0)
3. data/catalog/cursos-l1-l4.js      -> window.CURSOS_L1_L4 (626 cursos L1-L4)
4. assets/js/components/storage.js   -> window.OK.Storage (localStorage)
5. assets/js/components/course-data.js -> window.OK.CourseData (utilidades)
6. assets/js/components/publication-workflow.js
7. assets/js/components/course-card.js
8. assets/js/components/course-detail.js
9. assets/js/components/course-filters.js
10. assets/js/components/course-grid.js
11. assets/js/components/lesson-player.js
12. assets/js/components/lesson-sidebar.js
13. assets/js/components/progress-ui.js
14. assets/js/components/lesson-player.js
15. assets/js/components/course-filters.js
16. assets/js/components/course-detail.js
17. assets/js/components/evaluation-ui.js
18. assets/js/components/project-ui.js
19. assets/js/components/review-ui.js
20. assets/js/components/app.js      -> window.OK.App (orquestador)
```

**Dependencias críticas de carga:**
- `courses.js`, `cursos-l0.js`, `cursos-l1-l4.js` deben cargar antes de `app.js` (app.js lee `window.CURSOS`, `window.CURSOS_L0`, `window.CURSOS_L1_L4`)
- `storage.js` debe cargar antes de `app.js` y `course-data.js` (ambos usan `window.OK.Storage`)
- `course-data.js` debe cargar antes de `app.js` (app.js usa `window.OK.CourseData.flatLessons()`, `courseStats()`, etc.)
- Todos los componentes asignan a `window.OK.*` por lo que el orden relativo entre ellos no es crítico excepto `app.js` que los usa todos

---

## 3. Carga dinámica de configuraciones de curso

En `app.js` (función `init()`), cada curso carga su `config.js` dinámicamente:

```javascript
var s = document.createElement("script");
s.src = course.rutaConfig;  // Ruta relativa desde index.html
s.onload = function () {
  course.config = window.CURSO_CONFIG;  // Variable global sobrescrita por cada config.js
};
document.head.appendChild(s);
```

**Dependencias y riesgos:**

| Archivo | Dependencia | Tipo | Riesgo al mover |
|---------|-------------|------|-----------------|
| `cursos-l0/*/config.js` | Define `window.CURSO_CONFIG` (global) | Dinámica | Alta — si se mueve, `rutaConfig` en catálogo JS debe actualizarse |
| `cursos-l1-l4/*/config.js` | Define `window.CURSO_CONFIG` (global) | Dinámica | Alta — mismo riesgo |
| `programacion/*/config.js` | Define `window.CURSO_CONFIG` (global) | Dinámica | Alta — mismo riesgo |
| `content/facultades/*/cursos/*/config.js` | Define `window.CURSO_CONFIG` (global) | Dinámica | Media — ya usadas por algunos cursos en catálogo JS |

**Problema conocido:** `window.CURSO_CONFIG` es una variable global sobrescrita secuencialmente. Solo el último config.js cargado persiste. Esto funciona porque las cargas son asíncronas y cada curso lee su config en el callback `onload`. Mover archivos no afecta este mecanismo siempre que `rutaConfig` se actualice correctamente.

---

## 4. Carga de lecciones en iframe

En `lesson-player.js` (usado por `app.js.loadLesson()`):

```javascript
var cfgDir = window.OK.CourseData.configDir(course.rutaConfig);  // Directorio del config.js
var lessonPath = cfgDir + "/" + lessons[this.state.lessonIndex].leccion.archivo;
var relCfg = window.OK.CourseData.relativeCfg(lessonPath, cfgDir);
window.OK.LessonPlayer.load(course, this.state.lessonIndex, "lessonFrame", ...);
```

**Dependencias:**
- `course.rutaConfig` apunta al `config.js` del curso
- `configDir()` extrae el directorio padre del config.js
- Las lecciones están en subcarpetas `lecciones/<modulo>/L001.html` relativas al config.js
- `relativeCfg()` calcula la ruta relativa para cargar recursos desde el iframe

**Riesgo al mover config.js o lecciones:** Si se mueve `config.js` sin mover las lecciones, o viceversa, las rutas se rompen. Ambas deben moverse juntas o `rutaConfig` y las rutas de archivo en config.js deben actualizarse.

---

## 5. Dependencias de localStorage

| Clave | Usado en | Propósito | Riesgo al mover |
|-------|----------|-----------|-----------------|
| `progreso_cursos_v2` | `storage.js` | Progreso del estudiante (estados de dominio, evaluaciones, proyectos) | Ninguno (clave de navegador, no de archivo) |
| `ok_preferences` | `app.js` | Preferencias de usuario (tema, favoritos) | Ninguno |
| `ok_welcome_shown` | `app.js` | Si se mostró el mensaje de bienvenida | Ninguno |

**Conclusión:** Mover archivos no afecta localStorage. Las claves son del navegador, no del sistema de archivos.

---

## 6. Dependencias entre scripts de validación y utilidades

| Script | Carga | Referencias | Puede moverse sin cambios |
|--------|-------|-------------|--------------------------|
| `scripts/validation/validar-integridad.js` | `require("../../data/catalog/cursos-l0.js")` etc. | Rutas relativas a scripts/validation/ | No — rutas relativas romperían |
| `scripts/validation/validar-fichas-academicas.js` | `require("fs")`, `path.join(__dirname, "..", "..", "docs")` | Ruta a docs/ | No — `__dirname` depende de ubicación |
| `scripts/audit/auditar-curricular.js` | Rutas relativas a datos | Varía por script | No verificado individualmente |
| `scripts/generation/generar-docs-*.js` | Genera archivos en docs/ | Rutas absolutas o relativas | No verificado individualmente |

**Regla general:** Los scripts en `scripts/` usan `require()` con rutas relativas (`../../data/catalog/`, etc.) o `__dirname`. Moverlos rompería las rutas a menos que se actualicen.

---

## 7. Referencias desde HTML

| Archivo HTML | Referencia | Tipo |
|--------------|------------|------|
| `index.html` | `assets/css/style.css` | CSS (estático) |
| `index.html` | `data/catalog/*.js` | Catálogos JS (estático) |
| `index.html` | `assets/js/components/*.js` | Componentes JS (estático) |
| `cursos-l0/*/index.html` | Referencias locales a CSS/JS del curso | Relativas al curso |
| `cursos-l1-l4/*/index.html` | Referencias locales a CSS/JS del curso | Relativas al curso |
| `programacion/*/index.html` | Referencias locales | Relativas al curso |
| `content/facultades/*/cursos/*/index.html` | Referencias locales | Relativas al curso |

**Riesgo:** Los archivos index.html dentro de carpetas de curso pueden tener referencias relativas a recursos del propio curso. Mover la carpeta completa no afecta, pero mover archivos individuales sí.

---

## 8. Matriz de movilidad de archivos

| Archivo/Carpeta | Puede moverse | Requiere actualizar referencias | Comentario |
|-----------------|---------------|---------------------------------|------------|
| `index.html` | No | N/A | Punto de entrada; rutas a data/ y assets/ |
| `assets/css/style.css` | Sí | index.html | Solo se referencia desde index.html |
| `assets/js/components/*.js` | Sí | index.html | Solo se referencia desde index.html |
| `data/catalog/courses.js` | Sí | index.html | Ruta estática en script src |
| `data/catalog/cursos-l0.js` | Sí | index.html | Ruta estática en script src |
| `data/catalog/cursos-l1-l4.js` | Sí | index.html | Ruta estática en script src |
| `cursos-l0/*/` (carpeta completa) | Sí | rutaConfig en cursos-l0.js | config.js + index.html + lecciones/ deben moverse juntos |
| `cursos-l1-l4/*/` (carpeta completa) | Sí | rutaConfig en cursos-l1-l4.js | Mismo requisito |
| `programacion/*/` (carpeta completa) | Sí | rutaConfig en courses.js | Mismo requisito |
| `content/facultades/*/cursos/*/` (carpeta completa) | Sí | rutaConfig en catálogo JS | Algunas rutas ya apuntan aquí |
| `docs/COURSE_*.md` | Sí | fichaAcademica en catálogo JS | Solo actualizar fichaAcademica |
| `docs/COURSE_STANDARD.md` | Sí | Ninguna (documento normativo) | No referenciado por código |
| `scripts/validation/*.js` | No | Rutas require() internas | Rutas relativas a scripts/validation/ |
| `scripts/migration/*.js` | No | Rutas require() internas | Mismo |
| `scripts/audit/*.js` | No | Rutas require() internas | Mismo |
| `scripts/maintenance/*.js` | No | Rutas require() internas | Mismo |
| `scripts/generation/*.js` | No | Rutas require() internas | Mismo |
| `tests/validation/test_publicacion.js` | No | Rutas internas | No verificado |
| `tests/end-to-end/validacion-portal.js` | No | Rutas internas | No verificado |
| `open_knowledge_schema.sql` | Sí | Ninguna (referencia) | No usado por código |
| `open_knowledge_inserts.sql` | Sí | Ninguna (referencia) | No usado por código |
| `iniciar.bat` | Sí | Ninguna | Apunta a puerto 8080, no a archivos |
| `_temp_*.js` | Sí | Ninguna | Archivos temporales |

---

## 9. Conclusiones del mapa de dependencias

1. **index.html es el ancla:** Todos los paths estáticos (data/catalog/, assets/) se resuelven desde index.html. Mover estos requiere actualizar index.html.
2. **Las carpetas de curso son unidades atómicas:** config.js + index.html + lecciones/ deben moverse juntas. La referencia `rutaConfig` en el catálogo JS debe actualizarse.
3. **Los scripts en scripts/ tienen rutas relativas internas:** Mover scripts individuales requiere actualizar sus `require()`.
4. **localStorage no se ve afectado por movimientos de archivos.**
5. **La unidad mínima de migración es una carpeta de curso completa**, no archivos sueltos.