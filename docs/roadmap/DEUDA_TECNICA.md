# Documentación de Deuda Técnica — Open Knowledge

**Fecha:** Diciembre 2026  
**Directorio:** `C:\Users\Maria Arreyes Taddei\OneDrive\Desktop\cursos`  
**Fase:** Fase 8 — Validación Final

---

## 1. Resumen de Deuda Técnica

| Ítem | Severidad | Cantidad | Estado |
|------|-----------|----------|--------|
| Cursos sin course.json en disco | Alta | 9 | Pendiente |
| Fichas COURSE_*.md con ruta rota (docs/) | Media | 0 (corregido) | Resuelto |
| Rutas fichaAcademica apuntando a docs/ | Media | 758 (corregido) | Resuelto |
| Tests end-to-end | Baja | 0 tests | Pendiente |
| Despliegue en producción | Baja | No implementado | Documentado |
| Firebase Auth + Firestore | Baja | No implementado | Documentado |

---

## 2. Deuda Técnica Crítica (Pendiente)

### 2.1 — 9 Cursos Fase 6 Sin course.json en Disco

Los siguientes 9 cursos están registrados en `data/catalog/cursos-l1-l4.js` y tienen `config.js` + lecciones HTML en `content/facultades/`, pero **no tienen archivo `course.json`**:

| # | Curso | Facultad | Nivel | Módulos | Lecciones | Ruta Config | Ruta Esperada course.json |
|---|-------|----------|-------|---------|-----------|-------------|--------------------------|
| 1 | CSC-DAT-001 | Estructuras de Datos | CSC | L2 | 6 | 23 | content/facultades/ciencias-de-la-computacion/cursos/CSC-DAT-001/config.js | content/facultades/ciencias-de-la-computacion/cursos/CSC-DAT-001/course.json |
| 2 | CSC-ALG-001 | Algoritmos | CSC | L2-L3 | 6 | 23 | content/facultades/ciencias-de-la-computacion/cursos/CSC-ALG-001/config.js | content/facultades/ciencias-de-la-computacion/cursos/CSC-ALG-001/course.json |
| 3 | IAI-NLP-003 | PLN Avanzado | IAI | L3 | 6 | 21 | content/facultades/inteligencia-artificial/cursos/IAI-NLP-003/config.js | content/facultades/inteligencia-artificial/cursos/IAI-NLP-003/course.json |
| 4 | DAT-ML-001 | Machine Learning | DAT | L2 | 6 | 23 | content/facultades/ciencia-e-ingenieria-de-datos/cursos/DAT-ML-001/config.js | content/facultades/ciencia-e-ingenieria-de-datos/cursos/DAT-ML-001/course.json |
| 5 | SWE-ARC-001 | Ing. Software Avanzada | SWE | L3 | 6 | 22 | content/facultades/ingenieria-de-software/cursos/SWE-ARC-001/config.js | content/facultades/ingenieria-de-software/cursos/SWE-ARC-001/course.json |
| 6 | SWE-PAT-001 | Patrones Diseño Avanzados | SWE | L3 | 6 | 22 | content/facultades/ingenieria-de-software/cursos/SWE-PAT-001/config.js | content/facultades/ingenieria-de-software/cursos/SWE-PAT-001/course.json |
| 7 | LNG-RED-001 | Redacción Académica | LNG | L1 | 6 | 22 | content/facultades/idiomas-y-comunicacion/cursos/LNG-RED-001/config.js | content/facultades/idiomas-y-comunicacion/cursos/LNG-RED-001/course.json |
| 8 | LNG-ORA-001 | Oratoria | LNG | L1 | 6 | 22 | content/facultades/idiomas-y-comunicacion/cursos/LNG-ORA-001/config.js | content/facultades/idiomas-y-comunicacion/cursos/LNG-ORA-001/course.json |
| 9 | LRN-PRO-001 | Productividad Personal | LRN | L1 | 6 | 22 | content/facultades/aprendizaje-y-desarrollo-profesional/cursos/LRN-PRO-001/config.js | content/facultades/aprendizaje-y-desarrollo-profesional/cursos/LRN-PRO-001/course.json |

**Impacto:**
- `validar-integridad.js` reporta 9 advertencias (una por curso): `fichaAcademica` apunta a `docs/COURSE_*.md` que no existe en disco
- El cross-check muestra 768 course.json en disco pero solo 758 en ambos (catálogo + disco)
- Estos 9 cursos no aparecen en la validación de fichas académicas unificadas

**Acción requerida:** Crear `course.json` para cada uno de los 9 cursos y actualizar `fichaAcademica` en `cursos-l1-l4.js` para apuntar al nuevo `course.json`.

---

## 3. Deuda Técnica Resuelta (Fase 8)

### 3.1 — Rutas fichaAcademica Corregidas

- **Problema:** 758 cursos tenían `fichaAcademica` apuntando a `docs/COURSE_*.md` (archivos que no existen en `docs/`)
- **Solución:** Script `scripts/fix-ficha-academica.js` corrigió las 758 rutas para apuntar a `content/facultades/<facu>/cursos/<ID>/course.json`
- **Ejemplo:** `docs/COURSE_MAT_ARI_001.md` → `content/facultades/matematicas/cursos/MAT-ARI-001/course.json`
- **Estado:** ✅ Resuelto

### 3.2 — Codificación UTF-16LE

- **Problema:** `cursos-l0.js` tenía codificación UTF-16LE, causando errores de lectura
- **Solución:** Script `scripts/fix-backslashes.js` arregló la codificación
- **Estado:** ✅ Resuelto

### 3.3 — Rutas Relativas en Scripts

- **Problema:** Scripts en `scripts/validation/` y `scripts/maintenance/` usaban rutas relativas incorrectas (resolvían desde `__dirname` en lugar de `process.cwd()`)
- **Solución:** Corregido a `ROOT = process.cwd()` con `path.join(ROOT, "data/catalog/")` y `path.join(ROOT, "docs/")`
- **Estado:** ✅ Resuelto

### 3.4 — Errores de Sintaxis en Generadores Docs

- **Problema:** 61 archivos `generar-docs-*.js` tenían errores de sintaxis (llaves faltantes, dobles llaves, corchetes en lugar de llaves en CHECKLIST_ITEMS/EVALUATION_TYPES, funciones sin cerrar)
- **Solución:** Todos corregidos, `node --check` pasa en 161/161 archivos JS
- **Estado:** ✅ Resuelto

### 3.5 — Cursos Duplicados

- **Problema:** 5 cursos estaban duplicados entre `cursos-l0.js` y `cursos-l1-l4.js` (swe-fro-002, swe-tst-002, swe-bac-002, dat-ds-002, swe-fro-003)
- **Solución:** 3 cursos eliminados de `cursos-l1-l4.js` (swe-fro-003, swe-tst-002, swe-bac-002); 2 mantenidos solo en `cursos-l0.js`
- **Estado:** ✅ Resuelto

### 3.6 — Nomenclatura de Archivos

- **Problema:** Nomenclatura inconsistente: guion (`COURSE_GIS-001.md`) vs guion bajo (`COURSE_MAT_ALG_001.md`)
- **Solución:** Mantenida según archivo existente; no se rompieron referencias `fichaAcademica`
- **Estado:** ✅ Documentado (no crítico)

---

## 4. Deuda Técnica Menor (Pendiente, No Crítica)

### 4.1 — Tests End-to-End

- **Estado:** `tests/end-to-end/` existe pero está vacío
- **Impacto:** No hay pruebas automatizadas de navegación completa del portal
- **Acción:** Crear pruebas que abran cursos, naveguen lecciones, cambien estados de dominio, registren evaluaciones

### 4.2 — Despliegue en Producción

- **Estado:** Documentado en `PASOS_DESPLIEGUE.md` pero no implementado
- **Impacto:** El portal solo funciona en localhost
- **Acción:** Configurar GitHub + Netlify + Firebase Auth + Firestore (opcional, gratuito)

### 4.3 — Firebase Auth + Firestore

- **Estado:** Documentado en `SEGURIDAD.md` pero no implementado
- **Impacto:** El progreso se guarda en `localStorage` (se pierde al borrar caché)
- **Acción:** Implementar persistencia en la nube (opcional)

### 4.4 — Decap CMS

- **Estado:** Documentado con `admin/index.html` + `admin/config.yml` pero no activado
- **Impacto:** No hay panel de administración web para agregar cursos
- **Acción:** Configurar Netlify Identity (opcional)

### 4.5 — ZIP cursos.zip

- **Estado:** NO EXISTE en el entorno
- **Impacto:** No se puede revalidar el ZIP
- **Acción:** Diferido al final (último paso acordado originalmente)

---

## 5. Métricas de Calidad del Código

| Métrica | Valor |
|---------|-------|
| Archivos JS totales | 161 |
| Archivos JS con errores (node --check) | 0 |
| Errores de integridad (validar-integridad.js) | 0 |
| Advertencias inesperadas | 0 |
| Advertencias esperadas (9 cursos Fase 6 + COURSE_STANDARD.md) | 10 |
| Cursos con fichaAcademica válida | 758/767 (9 pendientes) |
| Cursos con rutaConfig válida | 767/767 |
| IDs duplicados | 0 |
| cursoId duplicados | 0 |

---

## 6. Plan de Acción para Resolver Deuda Pendiente

1. **Crear course.json para los 9 cursos Fase 6** (alta prioridad)
2. **Actualizar fichaAcademica en cursos-l1-l4.js** para los 9 cursos (alta prioridad)
3. **Re-ejecutar validar-integridad.js** para confirmar 0 errores, 1 advertencia (COURSE_STANDARD.md)
4. **Crear pruebas end-to-end** (media prioridad)
5. **Documentar pasos de despliegue** (ya documentado, baja prioridad)
6. **ZIP cursos.zip** (diferido al final, baja prioridad)

---

## 7. Notas de Mantenimiento

- No se eliminó contenido existente durante la transformación
- No se cambiaron IDs de cursos (plan de compatibilidad respetado)
- No se duplicaron cursos para resolver rutas
- No se introdujeron dependencias innecesarias
- Se mantuvo la mantenibilidad por sobre la velocidad
- No se generó contenido académico superficial (los 9 cursos Fase 6 tienen 6 módulos y ~22 lecciones cada uno con 13 bloques COURSE_STANDARD §5)
- No se inventó bibliografía (campos por defecto marcados como pendientes de revisión académica)
- No se marcó contenido como revisado si no fue revisado (estado: draft, reviewer: null)
