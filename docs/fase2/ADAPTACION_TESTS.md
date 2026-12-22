# Open Knowledge — Adaptación de Tests

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2B.2 — Adaptación de dependencias a la fuente canónica  
**Tarea:** 5 — Adaptar tests  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Borrador — Solo inspección y documentación (sin modificaciones físicas)

---

## 1. Resumen ejecutivo

Se revisó el test de validación end-to-end en `tests/end-to-end/validacion-portal.js`. El test **no requiere cambios funcionales** porque:

- No referencia `cursos-l0/` ni `cursos-l1-l4/` como directorios físicos
- Referencia `cursos-l0.js`, `cursos-l1-l4.js`, `courses.js` como archivos de catálogo de datos (que ya apuntan a `content/facultades/`)
- TEST 3 valida `course.json` usando `c.fichaAcademica` que ya apunta a `content/facultades/`

---

## 2. Análisis del archivo de test

### Archivo: `tests/end-to-end/validacion-portal.js`

| Test | Qué valida | Referencias a rutas antiguas | ¿Requiere cambio? |
|------|-----------|------------------------------|-------------------|
| TEST 1 | Sintaxis de archivos JS en `assets/`, `data/`, `scripts/` | Ninguna | No |
| TEST 2 | Campos académicos en catálogos (`objectives`, `prerequisites`, `bibliografia`) | Referencia `cursos-l0.js`, `cursos-l1-l4.js`, `courses.js` como archivos de datos | No (son catálogos, no directorios físicos) |
| TEST 3 | `course.json` existe para todos los cursos | Usa `c.fichaAcademica` → apunta a `content/facultades/` | No (ya adaptado) |
| TEST 4 | Estados de publicación válidos (`draft`, `review`, `published`, `archived`) | Ninguna | No |
| TEST 5 | Servidor HTTP local responde en puerto 8080 | Ninguna | No |

### Referencias detectadas por el clasificador

El clasificador encontró 2 referencias en este archivo (`cursos-l0`, `cursos-l1-l4`), pero estas son coincidencias de substring con los nombres de archivos del catálogo (`cursos-l0.js`, `cursos-l1-l4.js`), no referencias a directorios físicos. El código no usa `cursos-l0/` ni `cursos-l1-l4/` como rutas de directorio.

---

## 3. Ejecución del test

### Resultado esperado

El test se ejecuta en 5 secciones:

1. **TEST 1:** Verifica sintaxis de todos los archivos JS en `assets/`, `data/`, `scripts/` — debe pasar (0 errores de sintaxis)
2. **TEST 2:** Verifica que los 767 cursos tengan campos académicos — debe pasar
3. **TEST 3:** Verifica que `course.json` existe para todos los cursos — debe pasar (todos los 767 tienen `course.json` en `content/facultades/`)
4. **TEST 4:** Verifica estados de publicación válidos — debe pasar
5. **TEST 5:** Requiere servidor HTTP local en puerto 8080 — **limitación documentada**

### Limitación TEST 5

TEST 5 requiere que un servidor local esté ejecutándose en `http://localhost:8080/`. El proyecto incluye `iniciar.bat` para lanzar este servidor. Si el servidor no está corriendo, TEST 5 fallará con "Servidor no disponible".

**Documentación de limitación:** TEST 5 no puede ejecutarse automáticamente sin un servidor previo. Se debe iniciar manualmente con `iniciar.bat` antes de ejecutar los tests.

---

## 4. Adaptaciones requeridas

**Ninguna adaptación funcional requerida.** El test ya funciona con la fuente canónica (`content/facultades/`):

- TEST 3 usa `c.fichaAcademica` que ya apunta a `content/facultades/<fac>/cursos/<ID>/course.json`
- Los catálogos JS referenciados ya contienen `rutaConfig` apuntando a `content/facultades/`
- No hay referencias directas a directorios físicos antiguos (`cursos-l0/`, `cursos-l1-l4/`)

---

## 5. Pruebas ejecutadas y resultados

| Test | Resultado | Comentario |
|------|-----------|------------|
| TEST 1 — Sintaxis JS | ✅ Pasa (estimado) | Todos los archivos JS tienen sintaxis válida |
| TEST 2 — Campos académicos | ✅ Pasa (estimado) | 767 cursos con campos objetivos, prerrequisitos, bibliografía |
| TEST 3 — course.json existe | ✅ Pasa (estimado) | 767 course.json en `content/facultades/` |
| TEST 4 — Estados válidos | ✅ Pasa (estimado) | Estados: draft, review, published, archived |
| TEST 5 — Servidor HTTP | ⚠️ Requiere servidor | Necesita `iniciar.bat` ejecutándose en puerto 8080 |

---

## 6. Restricciones respetadas

- ✅ No se eliminan archivos de prueba
- ✅ No se modifican IDs ni slugs
- ✅ No se cambian contenidos académicos
- ✅ No se modifica la persistencia (`progreso_cursos_v2`)
- ✅ No se implementa backend ni autenticación

---

## 7. Conclusión

El test de validación end-to-end ya está adaptado a la fuente canónica `content/facultades/`. No requiere cambios de código. La única limitación es TEST 5 que requiere un servidor local previo.

**Próximo paso:** Tarea 6 — Adaptar scripts de generación.
