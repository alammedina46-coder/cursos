# Open Knowledge — Estrategia de Validación

**Proyecto:** Open Knowledge  
**Etapa:** Fase 2A — Preparación de migración y reorganización  
**Versión:** 1.0.0  
**Fecha:** 22 de diciembre de 2026  
**Estado:** Propuesta para revisión  

---

## 1. Resumen ejecutivo

Este documento define la estrategia de pruebas para verificar la integridad del sistema antes, durante y después de la migración gradual de contenido. Se diferencia entre pruebas existentes (ya creadas) y pruebas que todavía habría que crear.

**No se ejecutan pruebas de migración en Fase 2A.** Este documento prepara la estrategia para Fase 2B.

---

## 2. Pruebas existentes

### 2.1. Scripts de validación en `scripts/validation/`

| Script | Propósito | Estado | Última ejecución conocida |
|--------|-----------|--------|---------------------------|
| `validar-integridad.js` | Verifica IDs únicos, fichaAcademica existente, rutaConfig válida, campos requeridos | ✅ Existe | Fase 0: 0 errores, 10 advertencias (9 falsos positivos) |
| `validar-fichas-academicas.js` | Valida 17 campos obligatorios de fichas MD, estados editoriales, niveles válidos | ✅ Existe | Fase 1.5: ejecutado, 0 errores para fichas verificadas |
| `normalizar-fichas-academicas.js` | Normalización de fichas académicas | ✅ Existe | No ejecutado en esta fase |
| `auditar-fichas.js` | Auditoría de fichas académicas | ✅ Existe | No ejecutado en esta fase |

### 2.2. Pruebas en `tests/`

| Archivo | Propósito | Estado |
|---------|-----------|--------|
| `tests/validation/test_publicacion.js` | 18 tests de workflow de publicación | ✅ Existe |
| `tests/end-to-end/validacion-portal.js` | Validación end-to-end del portal | ✅ Existe |

### 2.3. Pruebas manuales documentadas

| Prueba | Cómo ejecutar | Qué verifica |
|--------|---------------|--------------|
| Abrir `index.html` directamente | Doble clic en index.html | Portal carga sin servidor |
| Abrir con `iniciar.bat` | Doble clic en iniciar.bat | Servidor local en puerto 8080, portal carga |
| Navegar entre cursos | Click en tarjetas de curso | Vistas home/curso funcionan |
| Cargar lección | Click en lección del sidebar | Iframe carga HTML de la lección |
| Marcar progreso | Botón "Marcar como completada" | Progreso se guarda en localStorage |
| Favoritos | Estrella ☆ en tarjeta | Favorito se persiste en localStorage |
| Búsqueda | Buscador en página de inicio | Cursos filtrados correctamente |
| Filtros de facultad | Dropdown de facultad | Solo cursos de esa facultad se muestran |

---

## 3. Pruebas que todavía habría que crear

### 3.1. Pruebas de integridad de migración

| Prueba | Descripción | Script a crear |
|--------|-------------|----------------|
| Validar rutas `rutaConfig` después de migración | Verificar que cada `rutaConfig` en catálogo JS apunte a un archivo existente | `scripts/validation/validar-rutas-config.js` |
| Validar rutas `fichaAcademica` después de migración | Verificar que cada `fichaAcademica` apunte a un archivo MD existente | `scripts/validation/validar-rutas-ficha.js` |
| Validar correspondencia curso ↔ carpeta de contenido | Verificar que cada curso JS tenga carpeta correspondiente en `content/facultades/` | `scripts/validation/validar-carpetas-contenido.js` |
| Validar que no haya cursos duplicados después de migración | Verificar 0 IDs duplicados después de mover carpetas | Extender `validar-integridad.js` |

### 3.2. Pruebas de funcionalidad del portal

| Prueba | Descripción | Script a crear |
|--------|-------------|----------------|
| Carga de curso desde nueva ubicación | Abrir curso migrado y verificar que config.js carga | `tests/end-to-end/validar-curso-migrado.js` |
| Carga de lección desde nueva ubicación | Navegar a lección y verificar iframe | `tests/end-to-end/validar-leccion-migrada.js` |
| Persistencia de progreso después de migración | Marcar progreso, refrescar, verificar que se mantiene | `tests/end-to-end/validar-persistencia.js` |
| Búsqueda y filtros después de migración | Verificar que cursos migrados aparecen en búsquedas | `tests/end-to-end/validar-busqueda.js` |

### 3.3. Pruebas de reversión

| Prueba | Descripción | Script a crear |
|--------|-------------|----------------|
| Validar reversión de bloque | Verificar que después de revertir, cursos funcionan desde ubicación original | `scripts/migration/validar-reversion.js` |

---

## 4. Matriz de pruebas por bloque de migración

| Bloque | Pruebas obligatorias | Pruebas opcionales | Criterio de aceptación |
|--------|---------------------|-------------------|----------------------|
| 1 (piloto: MAT-ARI-001) | validar-integridad.js, carga curso, carga lección, progreso local | Búsqueda, filtros | 0 errores, curso carga, lección carga, progreso persiste |
| 2 (facultades pequeñas: 27 cursos) | validar-integridad.js, validar-fichas-academicas.js, carga al menos 1 curso por facultad | Todas las lecciones de 1 curso por facultad | 0 errores globales, todos los cursos de bloque cargan |
| 3 (facultades medianas: 105 cursos) | validar-integridad.js, validar-fichas-academicas.js, carga al menos 1 curso por facultad | Carga de lección en 3 cursos por facultad | 0 errores globales |
| 4 (facultades grandes: 155 cursos) | validar-integridad.js, validar-fichas-academicas.js, carga al menos 1 curso por facultad | Carga de lección en 3 cursos por facultad | 0 errores globales |
| 5 (48 facultades adicionales: 480 cursos) | validar-integridad.js, validar-fichas-academicas.js | Carga al menos 1 curso por cada 10 facultades | 0 errores globales |
| 6 (programacion/: 5 cursos) | validar-integridad.js, carga todos los 5 cursos | Carga de lección en cada curso | 0 errores globales |

---

## 5. Diferenciación: pruebas existentes vs por crear

| Categoría | Pruebas existentes | Pruebas por crear |
|-----------|-------------------|-------------------|
| Validación de integridad | `validar-integridad.js`, `validar-fichas-academicas.js` | `validar-rutas-config.js`, `validar-rutas-ficha.js`, `validar-carpetas-contenido.js` |
| Validación de publicación | `test_publicacion.js` | Ninguna adicional |
| End-to-end del portal | `validacion-portal.js` | `validar-curso-migrado.js`, `validar-leccion-migrada.js`, `validar-persistencia.js`, `validar-busqueda.js` |
| Validación de reversión | Ninguna | `validar-reversion.js` |
| Pruebas manuales | 7 pruebas documentadas | Ninguna adicional (las existentes cubren el alcance) |

---

## 6. Criterios de aceptación globales

Antes de considerar completa la migración de cualquier bloque:

1. **Integridad de IDs:** `validar-integridad.js` reporta 0 errores y 0 advertencias nuevas.
2. **Integridad de fichas:** `validar-fichas-academicas.js` reporta 0 errores para las fichas de la facultad migrada.
3. **Carga de curso:** Cada curso del bloque carga en el portal sin errores en consola.
4. **Carga de lección:** Al menos una lección por facultad cargada en el iframe.
5. **Persistencia:** El progreso en localStorage se mantiene después de refrescar la página.
6. **No regressión:** Las pruebas existentes (`test_publicacion.js`, `validacion-portal.js`) siguen pasando.

---

## 7. Entornos de prueba

| Entorno | Propósito | Cómo ejecutar |
|---------|-----------|---------------|
| Desarrollo local | Pruebas de migración y validación | `iniciar.bat` (puerto 8080) o doble clic en `index.html` |
| Validación de scripts | Ejecutar validadores de Node.js | `node scripts/validation/validar-integridad.js` desde raíz |
| Pruebas end-to-end | Validar flujo completo del usuario | `tests/end-to-end/validacion-portal.js` (pendiente de ejecutar en navegador) |

---

## 8. Conclusión

La estrategia de validación combina scripts existentes de Node.js con pruebas manuales documentadas y nuevas pruebas por crear para la migración. Cada bloque de migración tiene criterios de aceptación claros que deben cumplirse antes de continuar al siguiente.