# Open Knowledge — Estrategia de Pruebas

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Definir las pruebas necesarias para garantizar la integridad, calidad y funcionalidad de Open Knowledge antes de cualquier cambio masivo o migración.

---

## 2. Pruebas estructurales

### 2.1. Integridad del árbol de archivos

**Objetivo:** Verificar que todos los archivos esperados existen y las rutas son válidas.

**Script:** `validar-integridad.js`

**Qué verifica:**
- `fichaAcademica` apunta a archivo `docs/COURSE_*.md` existente.
- `rutaConfig` existe cuando `htmlDisponible === true`.
- IDs únicos en todo el catálogo (sin duplicados).
- `cursoId` único.
- Campos requeridos presentes (`id`, `cursoId`, `facultad`, `nivel`, `color`).

**Criterio de aceptación:** 0 errores, advertencias esperadas documentadas.

### 2.2. Pruebas de rutas rotas

**Objetivo:** Verificar que no hay enlaces rotos entre cursos, módulos y lecciones.

**Qué verificar:**
- Cada `config.js` referenciado existe.
- Cada archivo de lección HTML referenciado en `config.js` existe.
- Cada `fichaAcademica` referenciada existe en `docs/`.

**Criterio de aceptación:** 0 rutas rotas.

---

## 3. Pruebas académicas

### 3.1. Validación de IDs

**Objetivo:** Garantizar que no haya IDs duplicados ni conflictos.

**Script:** `validar-integridad.js` (sección de duplicados)

**Qué verifica:**
- `id` único entre `courses.js`, `cursos-l0.js`, `cursos-l1-l4.js`.
- `cursoId` único entre todos los registros.

**Criterio de aceptación:** 0 IDs duplicados.

### 3.2. Validación de prerrequisitos

**Objetivo:** Verificar que no hay ciclos ni referencias a cursos inexistentes.

**Qué verifica:**
- Cada prerrequisito referencia un `cursoId` existente en el catálogo.
- No hay ciclos en el grafo de prerrequisitos.

**Criterio de aceptación:** 0 ciclos, 0 referencias rotas.

### 3.3. Validación de metadatos

**Objetivo:** Verificar que todos los cursos tengan metadatos completos.

**Qué verifica:**
- `objetivos` no vacío.
- `competencias` no vacío.
- `bibliografia` presente (puede estar vacía para cursos teóricos).
- `version` definida.
- `estado_editorial` válido.

**Criterio de aceptación:** 100% de cursos publicados cumplen estos criterios.

---

## 4. Pruebas técnicas

### 4.1. Carga del catálogo

**Objetivo:** Verificar que el portal carga todos los cursos sin errores.

**Cómo probar:**
1. Abrir `index.html` en servidor local.
2. Verificar que la grilla muestra todos los cursos.
3. Verificar que los filtros funcionan.
4. Verificar que la paginación funciona.

**Criterio de aceptación:** HTTP 200 en `index.html`, sin errores de consola JS.

### 4.2. Renderizado de cursos

**Objetivo:** Verificar que cada curso se puede abrir y navegar.

**Cómo probar:**
1. Hacer clic en un curso con HTML disponible.
2. Verificar que carga el `config.js`.
3. Verificar que la sidebar muestra módulos y lecciones.
4. Verificar que se puede entrar a una lección.
5. Verificar navegación prev/next.

**Criterio de aceptación:** Muestra de cursos al azar (10%) pasando todas las verificaciones.

### 4.3. Reproductor de lección

**Objetivo:** Verificar que las lecciones se cargan correctamente.

**Cómo probar:**
1. Abrir una lección HTML directamente.
2. Verificar que los 13 bloques están presentes.
3. Verificar navegación prev/next.
4. Verificar botón "marcar como completada".
5. Verificar persistencia de progreso en localStorage.

**Criterio de aceptación:** 100% de lecciones de muestra pasando.

### 4.4. Progreso y persistencia

**Objetivo:** Verificar que el progreso se guarda y recupera.

**Cómo probar:**
1. Marcar una lección como completada.
2. Recargar la página.
3. Verificar que la lección sigue marcada como completada.

**Criterio de aceptación:** Progreso persistente tras recarga.

### 4.5. Filtros y búsqueda

**Objetivo:** Verificar que los filtros de facultad, nivel y estado funcionan.

**Cómo probar:**
1. Filtrar por cada facultad.
2. Filtrar por nivel (L0, L1-L4, etc.).
3. Filtrar por estado editorial (draft, review, published, archived).
4. Buscar por texto.

**Criterio de aceptación:** Resultados correctos para cada filtro.

### 4.6. Manejo de errores

**Objetivo:** Verificar que el portal maneja errores graciosamente.

**Cómo probar:**
1. Intentar entrar a un curso sin lecciones HTML (debe mostrar mensaje amigable).
2. Intentar cargar una lección inexistente (debe mostrar error manejado).
3. Abrir sin conexión a internet (debe funcionar localmente).

**Criterio de aceptación:** Sin errores de consola no manejados.

---

## 5. Pruebas de calidad

### 5.1. Accesibilidad

**Qué verificar:**
- Navegación por teclado (Tab, Enter, ESC).
- Contraste de colores mínimo.
- Etiquetas semánticas HTML.
- Lectores de pantalla (estructura de encabezados).

**Criterio de aceptación:** Navegación completa solo con teclado.

### 5.2. Rendimiento

**Qué verificar:**
- Tiempo de carga inicial del portal.
- Tamaño total de archivos JS y CSS.
- Número de solicitudes de red.

**Criterio de aceptación:** Carga inicial < 2 segundos en servidor local.

### 5.3. Seguridad

**Qué verificar:**
- No hay credenciales en el repositorio.
- No hay datos sensibles en localStorage.
- Sanitización de contenido HTML cuando se inyecta dinámicamente.

**Criterio de aceptación:** Sin credenciales expuestas, sin XSS reflejado.

---

## 6. Scripts de prueba existentes

| Script | Propósito | Estado |
|--------|-----------|--------|
| `test_publicacion.js` | 18 tests de workflow de publicación (estados, checklist, transiciones) | 18/18 PASARON |
| `validar-integridad.js` | Validación de integridad de cursos (rutas, IDs, duplicados) | En desarrollo |

---

## 7. Criterios de aceptación por fase

| Fase | Pruebas requeridas | Criterio de aceptación |
|------|-------------------|----------------------|
| Fase 0 (Auditoría) | `validar-integridad.js`, revisión manual | 0 errores críticos, documento de plan aprobado |
| Fase 1 (Normalización) | `validar-integridad.js`, verificación de IDs únicos | 0 IDs duplicados |
| Fase 2 (Refactorización de carpetas) | Pruebas de rutas, HTTP 200 en servidor local | 0 rutas rotas |
| Fase 3 (Refactorización técnica) | Pruebas de carga, reproductor, progreso | Sin errores de consola |
| Fase 4-8 | Todas las pruebas anteriores + pruebas de calidad | Todas pasando |

---

## 8. Limitaciones

- No hay backend ni base de datos conectada; las pruebas de persistencia se limitan a localStorage.
- No hay pruebas automatizadas de navegador (Selenium, Playwright, etc.); las pruebas son manuales o scripts Node.js.
- El volumen de cursos (~1,266) hace inviable probar cada uno manualmente; se usa muestreo.

@1690@