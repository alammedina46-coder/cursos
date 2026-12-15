# ZIP_REVALIDATION_CHECKLIST.md
**Lista de verificación para revalidación de cursos.zip**

Versión: 1.0.0  
Estado: Pendiente de ejecución  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Esta lista se usará cuando puedas volver a abrir `cursos.zip` para verificar la estructura real de los 5 cursos actuales y confirmar que no hay conflictos con los IDs, departamentos y prerrequisitos propuestos en el catálogo maestro.

**No inventes detalles sobre el ZIP.** Solo marca lo que puedas verificar efectivamente.

---

## 2. Verificación estructural general

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 1 | El ZIP se abre sin errores | Los archivos son legibles, no corruptos | Pendiente | |
| 2 | Hay exactamente 5 cursos | Backend, Frontend, Ciencia de datos, Ciberseguridad, Seguridad web | Pendiente | |
| 3 | Cada curso tiene carpeta/directorio propia | Estructura separada por curso | Pendiente | |
| 4 | Los nombres de archivo siguen un patrón consistente | Ej: `curso-modulo-leccion.html` o similar | Pendiente | |
| 5 | Existe un archivo de configuración o manifiesto | `config.json`, `manifest.json`, `cursos.json` o similar | Pendiente | |
| 6 | Hay metadatos a nivel de curso | Título, descripción, nivel, autor, fecha | Pendiente | |
| 7 | Hay metadatos a nivel de módulo | Título, objetivos, orden | Pendiente | |
| 8 | Hay metadatos a nivel de lección | Título, tipo, orden, contenido | Pendiente | |

---

## 3. Verificación por curso

### Curso 1 — Backend

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 1.1 | Número de módulos | Confirmar cuántos módulos tiene | Pendiente | |
| 1.2 | Número de lecciones | Confirmar total de lecciones | Pendiente | |
| 1.3 | Temas tratados | HTTP, APIs, Node.js, FastAPI, BD, autenticación, testing, Docker, Redis, arquitectura | Pendiente | |
| 1.4 | Proyectos | Cuántos proyectos incluye | Pendiente | |
| 1.5 | ID interno existente | ¿El curso ya tiene un identificador interno? | Pendiente | |
| 1.6 | Dependencias entre módulos | ¿Los módulos referencian otros módulos? | Pendiente | |
| 1.7 | Bibliografía | ¿Tiene enlaces externos o referencias bibliográficas? | Pendiente | |

### Curso 2 — Frontend

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 2.1 | Número de módulos | Confirmar cuántos módulos tiene | Pendiente | |
| 2.2 | Número de lecciones | Confirmar total de lecciones | Pendiente | |
| 2.3 | Temas tratados | HTML, CSS, JavaScript, React, TypeScript, testing, rendimiento, despliegue | Pendiente | |
| 2.4 | Proyectos | Cuántos proyectos incluye | Pendiente | |
| 2.5 | ID interno existente | ¿El curso ya tiene un identificador interno? | Pendiente | |
| 2.6 | Bibliografía | ¿Tiene enlaces externos o referencias bibliográficas? | Pendiente | |

### Curso 3 — Ciencia de datos

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 3.1 | Número de módulos | Confirmar cuántos módulos tiene | Pendiente | |
| 3.2 | Número de lecciones | Confirmar total de lecciones | Pendiente | |
| 3.3 | Temas tratados | Python, NumPy, pandas, visualización, estadística, SQL, ML | Pendiente | |
| 3.4 | Proyectos | Cuántos proyectos incluye | Pendiente | |
| 3.5 | ID interno existente | ¿El curso ya tiene un identificador interno? | Pendiente | |
| 3.6 | Bibliografía | ¿Tiene enlaces externos o referencias bibliográficas? | Pendiente | |

### Curso 4 — Ciberseguridad

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 4.1 | Número de módulos | Confirmar cuántos módulos tiene | Pendiente | |
| 4.2 | Número de lecciones | Confirmar total de lecciones | Pendiente | |
| 4.3 | Temas tratados | Redes, criptografía, Linux, malware, SOC, respuesta a incidentes, GRC | Pendiente | |
| 4.4 | Proyectos | Cuántos proyectos incluye | Pendiente | |
| 4.5 | ID interno existente | ¿El curso ya tiene un identificador interno? | Pendiente | |
| 4.6 | Bibliografía | ¿Tiene enlaces externos o referencias bibliográficas? | Pendiente | |
| 4.7 | Prácticas ofensivas | ¿Menciona laboratorios autorizados o entornos de prueba? | Pendiente | |

### Curso 5 — Seguridad web

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 5.1 | Número de módulos | Confirmar cuántos módulos tiene | Pendiente | |
| 5.2 | Número de lecciones | Confirmar total de lecciones | Pendiente | |
| 5.3 | Temas tratados | OWASP, autenticación, seguridad de APIs, hardening, cloud, DevSecOps | Pendiente | |
| 5.4 | Proyectos | Cuántos proyectos incluye | Pendiente | |
| 5.5 | ID interno existente | ¿El curso ya tiene un identificador interno? | Pendiente | |
| 5.6 | Bibliografía | ¿Tiene enlaces externos o referencias bibliográficas? | Pendiente | |
| 5.7 | Solapamiento con ciberseguridad | ¿Hay temas que aparecen en ambos cursos? | Pendiente | |

---

## 4. Verificación de solapamientos y conflictos

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 6.1 | Ciberseguridad vs Seguridad web | Temas compartidos: OWASP, autenticación, APIs, hardening, cloud, DevSecOps | Pendiente | |
| 6.2 | Backend vs Seguridad web | ¿Comparten seguridad de APIs, autenticación? | Pendiente | |
| 6.3 | Ciencia de datos vs Backend | ¿Comparten bases de datos, SQL? | Pendiente | |
| 6.4 | IDs duplicados | ¿Algún curso del ZIP usa el mismo ID interno que un curso nuevo del catálogo? | Pendiente | |

---

## 5. Verificación de contenido a nivel de lección (muestra)

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 7.1 | Seleccionar 3 lecciones al azar | Revisar si tienen objetivos, contenido, ejercicios, evaluación, fuentes | Pendiente | |
| 7.2 | Verificar enlaces externos | ¿Los enlaces funcionan o están rotos? | Pendiente | |
| 7.3 | Verificar código de ejemplo | ¿El código es ejecutable y correcto? | Pendiente | |
| 7.4 | Verificar ejercicios | ¿Tienen solución o criterio de corrección? | Pendiente | |

---

## 6. Verificación de progreso y estado técnico

| # | Ítem | Qué verificar | Estado | Observaciones |
|---|------|---------------|--------|---------------|
| 8.1 | ¿Guarda progreso en localStorage? | Buscar referencias a `localStorage` en el código | Pendiente | |
| 8.2 | ¿Hay sincronización entre dispositivos? | Buscar APIs, backend, base de datos | Pendiente | |
| 8.3 | ¿Hay buscador global? | Buscar funcionalidad de búsqueda | Pendiente | |
| 8.4 | ¿Hay glosario? | Buscar archivo o sección de glosario | Pendiente | |
| 8.5 | ¿Hay registro de versiones? | Buscar archivo `CHANGELOG`, `versions.json` o similar | Pendiente | |

---

## 7. Decisiones a tomar tras la revalidación

Después de completar esta lista, se debe decidir:

| # | Decisión | Opciones |
|---|----------|----------|
| A | Confirmar IDs propuestos | Mantener `SWE-BAC-001`, `SWE-FRO-001`, `DAT-DS-001`, `SEC-GEN-001`, `SEC-APP-001` o ajustar si hay IDs internos conflictivos |
| B | Confirmar departamentos | Asignar cada curso al departamento correcto según su contenido real |
| C | Confirmar niveles | Asignar L0-L4 según la profundidad real de cada curso |
| D | Separar seguridad | Confirmar si Ciberseguridad (SEC-GEN) y Seguridad web (SEC-APP) están bien diferenciados en contenido |
| E | Agregar prerrequisitos | Definir qué cursos nuevos deben ir antes de cada curso existente |

---

## 8. Formato de reporte

Al completar la revalidación, generar un reporte con:

```
## Reporte de revalidación ZIP - [Fecha]

### Cursos verificados
- Backend: [X] módulos, [Y] lecciones, [Z] proyectos. ID interno: [si existe]
- Frontend: ...
- Ciencia de datos: ...
- Ciberseguridad: ...
- Seguridad web: ...

### Conflictos encontrados
- [Lista de IDs duplicados, solapamientos, etc.]

### Decisiones tomadas
- [Lista de decisiones A-E]

### Próximos pasos
- [Qué se debe corregir o agregar antes de publicar]
```

---

## 9. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del checklist | Open Knowledge |
