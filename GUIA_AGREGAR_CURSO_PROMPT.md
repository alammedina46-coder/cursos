# 📝 Prompt: Cómo agregar un curso a Open Knowledge

Este archivo es un **prompt listo para copiar y pegar** en una IA (o seguir tú mismo paso a paso). Te guía para agregar un curso nuevo a la plataforma Open Knowledge, tanto en formato `.md` (ficha académica) como en la página web (registro en JS + generador de lecciones HTML).

---

## 🎯 Objetivo

Agregar un curso nuevo completo a Open Knowledge, incluyendo:
1. La ficha académica en `docs/COURSE_*.md` (17 campos)
2. La definición del curso en `definicion-cursos-<facu>.js`
3. El registro en `cursos-l0.js` o `cursos-l1-l4.js`
4. Las lecciones HTML generadas (13 bloques cada una)

---

## 📋 PASO A PASO (para hacer tú mismo)

### Paso 1: Elegir la facultad y el ID del curso

Cada facultad tiene un código y un color. Elige la que corresponda:

| Facultad | Código | Color | Carpeta destino |
|----------|--------|-------|-----------------|
| Matemáticas | MAT | #2dd4bf | cursos-l0/ o cursos-l1-l4/ |
| Computación | CSC | #818cf8 | cursos-l0/ o cursos-l1-l4/ |
| IA | IAI | #a855f7 | cursos-l0/ o cursos-l1-l4/ |
| Datos | DAT | #f59e0b | cursos-l0/ o cursos-l1-l4/ |
| Software | SWE | #14b8a6 | cursos-l0/ o cursos-l1-l4/ |
| Ciberseguridad | SEC | #ef4444 | cursos-l1-l4/ |
| Física/Ing. | PHY/ENG | #2dd4bf | cursos-l1-l4/ |
| Química/Bio | CHM/BIO | #2dd4bf | cursos-l1-l4/ |
| Negocios | BUS | #14b8a6 | cursos-l1-l4/ |
| Diseño | DES | #ec4899 | cursos-l1-l4/ |
| Salud | HLT | #2dd4bf | cursos-l1-l4/ |
| Sociales | HSS | #2dd4bf | cursos-l1-l4/ |
| Humanidades | HUM | #2dd4bf | cursos-l1-l4/ |
| Idiomas | LNG | #2dd4bf | cursos-l0/ |
| Aprendizaje | LRN | #2dd4bf | cursos-l0/ |

**ID del curso:** Usa el formato `FACULTAD-CODIGO-NUMERO` (ej: `SEC-GEN-002`, `BUS-ADM-001`, `HUM-002`)

**Nivel:** L0 (Fundamentos), L1 (Básico), L2 (Intermedio), L3 (Avanzado), L4 (Investigación)

---

### Paso 2: Crear la ficha académica (docs/COURSE_*.md)

Crea un archivo en `docs/` con el nombre `COURSE_<FACULTAD>_<CODIGO>-<NUMERO>.md`

Ejemplo: `docs/COURSE_SEC_GEN-002.md`

La ficha debe tener estos **17 campos académicos**:

```
# <Título del curso>

**Facultad:** <CODIGO> — <Nombre Facultad>
**Departamento:** <Código Departamento>
**Nivel:** <L0/L1/L2/L3/L4> (<nombre legible>)
**Versión:** 1.0.0
**Estado:** draft
**Duración:** <ej: 4-6 semanas>
**URL:** cursos-l1-l4/<id-del-curso>/
**Ficha académica:** docs/COURSE_<archivo>.md
**Fecha creación:** <YYYY-MM-DD>

## Descripción

<Descripción del curso en 2-4 oraciones>

## Prerrequisitos

<Ninguno o lista de cursos requeridos>

## Objetivos de aprendizaje

- <Objetivo 1>
- <Objetivo 2>
- <Objetivo 3>

## Competencias

- <Competencia 1>
- <Competencia 2>

## Audiencia

<Quién debe tomar este curso>

## Módulos y lecciones

<Descripción de los módulos y cantidad de lecciones>

## Proyecto final

<Descripción del proyecto integrador>

## Bibliografía

- <Referencia 1>
- <Referencia 2>

## Checklist de publicación (13 ítems)

| Ítem | Estado |
|------|--------|
| Objetivos de aprendizaje medibles | ⏳ Pendiente |
| Prerrequisitos correctamente definidos | ⏳ Pendiente |
| Secuencia pedagógica coherente | ⏳ Pendiente |
| No presupone conocimientos no enseñados | ⏳ Pendiente |
| Explicaciones completas y correctas | ⏳ Pendiente |
| Ejemplos verificados | ⏳ Pendiente |
| Ejercicios con soluciones o criterios | ⏳ Pendiente |
| Evaluaciones miden los objetivos | ⏳ Pendiente |
| Proyecto o aplicación integradora | ⏳ Pendiente |
| Fuentes bibliográficas verificables | ⏳ Pendiente |
| Revisión de actualidad | ⏳ Pendiente |
| Revisión de accesibilidad y legibilidad | ⏳ Pendiente |
| Versión y responsable de revisión | ⏳ Pendiente |

## 5 tipos de evaluación

1. Diagnóstica
2. Formativa
3. Sumativa
4. Autoevaluación
5. Coevaluación

## Control de versiones

| Versión | Fecha | Cambios | Revisor |
|---------|-------|---------|---------|
| 1.0.0 | <YYYY-MM-DD> | Versión inicial | — |
```

---

### Paso 3: Crear la definición del curso (definicion-cursos-<facu>.js)

Crea o edita el archivo `cursos/definicion-cursos-<facu>.js` (ej: `definicion-cursos-sec.js`).

Formato del archivo:

```javascript
// ============================================================================
// Open Knowledge - Definición de cursos <FACULTAD> (<N cantidad> cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  {
    "id": "<id-del-curso-en-minusculas>",
    "cursoId": "<FAC-COD-NUM>",
    "titulo": "<Título del curso>",
    "descripcion": "<Descripción corta del curso>",
    "facultad": "<CODIGO-FACULTAD>",
    "nivel": "<L0/L1/L2/L3/L4>",
    "color": "<color-hex-de-la-facultad>",
    "modulos": [
      {
        "titulo": "<Título del módulo 1>",
        "lecciones": [
          { "titulo": "<Título lección 1>", "archivo": "L001.html" },
          { "titulo": "<Título lección 2>", "archivo": "L002.html" },
          { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
        ]
      },
      {
        "titulo": "<Título del módulo 2>",
        "lecciones": [
          { "titulo": "<Título lección 4>", "archivo": "L004.html" },
          { "titulo": "<Título lección 5>", "archivo": "L005.html" },
          { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
        ]
      }
    ]
  }
];
```

**Reglas importantes:**
- `id` debe ser único en todo el portal (usa minúsculas y guiones: `sec-gen-002`)
- `cursoId` debe coincidir con el ID de la ficha académica (ej: `SEC-GEN-002`)
- `archivo` de las lecciones usa formato `L001.html`, `L002.html`, etc.
- Cada módulo debe tener al menos 3 lecciones (incluyendo una de evaluación)
- El color debe coincidir con el de su facultad (ver tabla del Paso 1)

---

### Paso 4: Registrar el curso en cursos-l0.js o cursos-l1-l4.js

Edita `cursos/cursos-l0.js` (para cursos L0 sin HTML) o `cursos/cursos-l1-l4.js` (para cursos con HTML generado).

Agrega un objeto al array con esta estructura:

```javascript
{
  "id": "<id-del-curso>",
  "titulo": "<Título del curso>",
  "subtitulo": "<Subtítulo descriptivo>",
  "descripcion": "<Descripción del curso>",
  "rutaConfig": "cursos-l1-l4/<id>/config.js",  // Solo si tiene HTML
  "color": "<color-hex>",
  "facultad": "<CODIGO>",
  "nivel": "<L0/L1/L2/L3/L4>",
  "cursoId": "<FAC-COD-NUM>",
  "status": "draft",
  "version": "1.0.0",
  "reviewer": null,
  "last_reviewed": null,
  "htmlDisponible": true,  // false si no hay lecciones HTML
  "modulos": <numero>,
  "leccionesTotales": <numero>,
  "proyectos": 1,
  "fichaAcademica": "docs/COURSE_<ARCHIVO>.md"
}
```

**Reglas:**
- Si el curso tiene lecciones HTML generadas: `rutaConfig` apunta a su `config.js`, `htmlDisponible: true`
- Si el curso es L0 sin HTML: no pongas `rutaConfig`, `htmlDisponible: false`
- `fichaAcademica` debe apuntar al archivo `.md` que creaste en el Paso 2

---

### Paso 5: Generar las lecciones HTML

Si el curso tiene HTML (`htmlDisponible: true`), ejecuta el generador correspondiente:

**Para cursos L0-L1:**
```bash
node generar-lecciones-l0.js
```

**Para cursos L1-L4:**
```bash
node generar-lecciones-l1-l4.js
```

Esto creará:
- `cursos-l1-l4/<id>/config.js`
- `cursos-l1-l4/<id>/index.html`
- `cursos-l1-l4/<id>/lecciones/<modulo>/L001.html` (una por lección)

Cada lección HTML tiene **13 bloques** del estándar COURSE_STANDARD.md §5:
1. Título de la lección
2. Objetivos de aprendizaje
3. Conocimientos previos
4. Introducción
5. Explicación conceptual
6. Desarrollo
7. Ejemplos
8. Errores comunes
9. Aplicaciones prácticas
10. Resumen
11. Ejercicios
12. Evaluación
13. Fuentes

---

### Paso 6: Verificar que todo funciona

1. **Sintaxis JS:**
   ```bash
   node --check cursos/definicion-cursos-<facu>.js
   node --check cursos/cursos-l0.js
   node --check cursos/cursos-l1-l4.js
   ```

2. **Integridad completa:**
   ```bash
   node validar-integridad.js
   ```
   Debe mostrar: `0 errores, 1 advertencias` (la advertencia es COURSE_STANDARD.md, es normal)

3. **Servidor local:**
   ```bash
   python -m http.server 8080
   ```
   Luego abre `http://localhost:8080/index.html` y verifica que el curso aparezca en el catálogo.

---

## 🔗 Qué se debe tocar o conectar (resumen)

| Archivo | Qué se toca | Para qué |
|---------|-------------|----------|
| `docs/COURSE_*.md` | Crear nuevo | Ficha académica con 17 campos |
| `definicion-cursos-<facu>.js` | Agregar curso | Definición de módulos y lecciones |
| `cursos-l0.js` o `cursos-l1-l4.js` | Agregar registro | Visibilidad en el portal |
| `generar-lecciones-l0.js` o `l1-l4.js` | Ejecutar | Generar HTML de lecciones |
| `validar-integridad.js` | Ejecutar | Verificar que no hay errores |
| `index.html` | No tocar | Ya carga todos los cursos automáticamente |

---

## ⚠️ Errores comunes a evitar

1. **ID duplicado:** No uses un `id` que ya exista en otro curso.
2. **cursoId duplicado:** El `cursoId` (ej: `SEC-GEN-002`) debe ser único.
3. **fichaAcademica inexistente:** La ruta en `fichaAcademica` debe apuntar a un archivo `.md` que realmente exista en `docs/`.
4. **Color incorrecto:** Usa el color asignado a tu facultad (ver tabla Paso 1).
5. **Nivel inconsistente:** Si el curso es L0, no le pongas `rutaConfig` (todavía no tiene HTML).

---
