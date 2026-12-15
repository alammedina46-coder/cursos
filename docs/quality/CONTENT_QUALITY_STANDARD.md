# Open Knowledge — Estándar de Calidad de Contenidos

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Este estándar define los criterios de calidad que debe cumplir cualquier contenido académico antes de publicarse en Open Knowledge. Un curso no debe publicarse por el solo hecho de que sus archivos existan; debe pasar una revisión de calidad.

---

## 2. Criterios de calidad por categoría

### 2.1. Estructura académica

| Criterio | Descripción | Verificación |
|----------|-------------|--------------|
| Ficha académica completa | Todos los 17 campos de COURSE_STANDARD.md están presentes | Revisar ficha docs/COURSE_*.md |
| ID estable y único | Código `FAC-DEP-NNN` no duplicado | `validar-integridad.js` |
| Prerrequisitos definidos | Cada curso tiene lista de prerrequisitos (puede estar vacía) | Revisar ficha académica |
| Objetivos de aprendizaje | Objetivos medibles y específicos | Revisar ficha académica |
| Competencias definidas | Qué podrá hacer el estudiante al terminar | Revisar ficha académica |
| Módulos con lecciones | Cada módulo tiene al menos una lección | Revisar config.js del curso |
| Lecciones con 13 bloques | Cada lección HTML tiene los bloques de COURSE_STANDARD §5 | Revisar archivo HTML |
| Proyecto final (cuando corresponde) | Cursos aplicativos tienen proyecto integrador | Revisar ficha académica |
| Bibliografía verificable | Fuentes con autor, título y año | Revisar ficha académica |

### 2.2. Contenido pedagógico

| Criterio | Descripción | Verificación |
|----------|-------------|--------------|
| No presupone conocimientos no enseñados | Cada concepto se explica antes de usarse | Revisión académica |
| Ejemplos verificados | Los ejemplos de código o cálculos son correctos | Revisión por experto |
| Ejercicios con criterio de corrección | Cada ejercicio tiene solución o rúbrica | Revisión académica |
| Evaluación mide objetivos | Las preguntas alinean con los objetivos declarados | Revisión académica |
| Secuencia pedagógica coherente | De lo simple a lo complejo | Revisión académica |
| Profundidad apropiada al nivel | L0 no asume previos; L4 exige investigación | Revisión académica |

### 2.3. Calidad técnica

| Criterio | Descripción | Verificación |
|----------|-------------|--------------|
| HTML válido | Archivos de lección abren sin errores | Abrir en navegador |
| Enlaces internos válidos | Rutas a config.js y lecciones existen | `validar-integridad.js` |
| CSS/JS cargan | Recursos del portal accesibles | HTTP 200 en servidor local |
| Sin errores de sintaxis JS | `node --check` pasa en todos los archivos | `node --check` |
| Accesibilidad básica | Contraste, etiquetas semánticas, navegación por teclado | Revisión manual |
| Diseño adaptable | Funciona en móvil y escritorio | Revisión en distintos tamaños |

### 2.4. Metadatos editoriales

| Criterio | Descripción | Verificación |
|----------|-------------|--------------|
| Versión definida | Formato semver (ej: 1.0.0) | Revisar ficha |
| Estado editorial válido | `draft`, `review`, `published`, `archived` | Revisar ficha |
| Revisor asignado (para published) | No se publica sin revisor | Revisar ficha |
| Fecha de última revisión | No vacío para cursos publicados | Revisar ficha |

---

## 3. Estados editoriales y criterios de transición

| Estado | Criterios para entrar | Criterios para salir |
|--------|----------------------|---------------------|
| `draft` | Curso creado, estructura básica | Ficha completa, objetivos definidos |
| `review` | Ficha completa, 13/13 ítems checklist, versión definida | Aprobación del revisor |
| `published` | Revisor asignado, versión definida, checklist completo | Archivado por obsolescencia |
| `archived` | Curso retirado | Reactivar como draft |

---

## 4. Checklist de publicación (13 ítems)

De COURSE_STANDARD.md §9:

1. Tiene objetivos de aprendizaje medibles.
2. Tiene prerrequisitos correctamente definidos.
3. La secuencia pedagógica es coherente.
4. No presupone conocimientos no enseñados.
5. Las explicaciones son completas y correctas.
6. Los ejemplos están verificados.
7. Los ejercicios tienen soluciones o criterios de corrección.
8. Las evaluaciones miden los objetivos del curso.
9. Tiene un proyecto o aplicación integradora cuando corresponde.
10. Tiene fuentes bibliográficas verificables.
11. Tiene revisión de actualidad cuando corresponde.
12. Tiene revisión de accesibilidad y legibilidad.
13. Tiene versión y responsable de revisión.

---

## 5. Proceso de revisión

1. **Autor** crea el curso y lo marca como `draft`.
2. **Revisor académico** verifica contenido pedagógico y marcamos como `review`.
3. **Revisor técnico** verifica enlaces, rutas, HTML y marcamos como `review`.
4. **Aprobador** marca como `published` solo si todos los criterios se cumplen.
5. **Mantenedor** revisa periódicamente cursos `published` para actualización.

---

## 6. Prohibiciones

- No inventar bibliografía ni fuentes.
- No marcar como revisado contenido que no fue revisado.
- No publicar sin cumplir los 13 ítems del checklist.
- No generar contenido superficial para aumentar el número de cursos.
- No afirmar que una persona domina un contenido solo por haber visto la lección.

@1689@