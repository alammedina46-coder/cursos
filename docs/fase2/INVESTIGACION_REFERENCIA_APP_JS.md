# Open Knowledge — Investigación de Referencia en app.js

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.3 — Adaptación controlada de herramientas activas  
**Tarea:** 1.3 — Referencia crítica de app.js  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Final

---

## 1. Resumen ejecutivo

Se investigó individualmente la referencia a `programacion/` en `assets/js/components/app.js`.

**Conclusión:** La referencia es un **comentario en una sola línea** (línea 183), no código ejecutable. No afecta la navegación, carga ni renderizado de cursos. No requiere adaptación funcional.

---

## 2. Contexto de la referencia

### Ubicación exacta

Archivo: `assets/js/components/app.js`  
Línea: 183  
Contenido: `// Combinar cursos con HTML (programacion/), cursos L0 y cursos L1-L4 (con HTML generado).`

### Contexto circundante (líneas 173-199)

```javascript
init: function () {
  if (!window.CURSOS || !window.CURSOS.length) {
    document.getElementById("coursesGrid").innerHTML =
      '<div class="empty-state">No se encontró courses.js.</div>';
    return;
  }

  // Cargar preferencias (tema, favoritos).
  this.loadPreferences();

  // Combinar cursos con HTML (programacion/), cursos L0 y cursos L1-L4 (con HTML generado).
  var l0 = window.CURSOS_L0 || [];
  var l1l4 = window.CURSOS_L1_L4 || [];
  this.state.courses = window.CURSOS.concat(l0).concat(l1l4);
  var self = this;
  var pending = this.state.courses.length;

  this.state.courses.forEach(function (course) {
    var s = document.createElement("script");
    s.src = course.rutaConfig;
    s.onload = function () {
      course.config = window.CURSO_CONFIG;
      if (--pending <= 0) self.renderHome();
    };
    s.onerror = function () {
      course.config = null;
      if (--pending <= 0) self.renderHome();
    };
```

---

## 3. Análisis de la referencia

| Pregunta | Respuesta |
|----------|-----------|
| ¿Qué función contiene la referencia? | Ninguna función. Es un comentario de una sola línea dentro de `init()`. |
| ¿Se ejecuta durante el funcionamiento normal del portal? | No. Es un comentario, ignorado por el motor de JavaScript. |
| ¿Afecta la navegación, carga o renderizado de cursos? | No. No tiene ningún efecto en el runtime. |
| ¿Puede eliminarse o adaptarse sin romper funcionalidades? | Sí. Es solo documentación interna del código. |

---

## 4. Código real que carga cursos

La línea que realmente importa es la 192:

```javascript
s.src = course.rutaConfig;
```

Esta línea carga la configuración de cada curso usando `course.rutaConfig`, que en todos los 767 cursos del catálogo apunta a `content/facultades/<facultad>/cursos/<CURSO-ID>/config.js`.

**No hay ninguna referencia a `cursos-l0/`, `cursos-l1-l4/` o `programacion/` como ruta ejecutable en el código del portal.**

---

## 5. Recomendación

La referencia en la línea 183 es un comentario descriptivo que menciona `programacion/` como parte de una explicación de qué cursos se combinan. No requiere adaptación porque:

1. No es código ejecutable
2. No afecta ninguna funcionalidad
3. El comentario describe con precisión lo que hace el código (combina cursos de tres orígenes: programacion/, L0, L1-L4)

**Opcional:** El comentario podría actualizarse para reflejar que todos los cursos ahora cargan desde `content/facultades/`, pero esto es puramente cosmético y no afecta el funcionamiento.

---

## 6. Confirmación de dependencias runtime

**CERO dependencias de runtime** a rutas antiguas en `assets/js/components/`.

El portal carga todos los cursos vía `rutaConfig` desde los catálogos JS, y todas las rutas apuntan a `content/facultades/`.

---

## 7. Condición de cierre Tarea 1.3

✅ Referencia en app.js investigada individualmente  
✅ Confirmado que es un comentario (línea 183), no código ejecutable  
✅ Confirmado que no afecta navegación, carga ni renderizado  
✅ Confirmado 0 dependencias de runtime del portal a rutas antiguas  
✅ No se requiere adaptación de app.js

**Siguiente:** Tarea 2 — Adaptar herramientas activas.
