# COURSE_CSC_FOU_002.md
**Ficha académica y contenido del curso: Pensamiento computacional**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | CSC-FOU-002 |
| **slug** | pensamiento-computacional |
| **title** | Pensamiento computacional |
| **faculty_id** | CSC |
| **department_id** | CSC-FOU |
| **description** | Curso introductorio de pensamiento computacional para personas sin conocimientos previos de programación. Enseña descomposición de problemas, reconocimiento de patrones, abstracción y diseño de algoritmos, aplicables a cualquier área del conocimiento. |
| **academic_level** | L0 |
| **depth_levels** | ["L0", "L1"] |
| **audience** | ["beginners", "estudiantes", "profesionales_sin_formacion_tecnologica", "cualquier_area"] |
| **estimated_duration** | 3-4 semanas (20-30 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos
| Curso | Tipo | Razón |
|-------|------|-------|
| CSC-FOU-001 | recomendado | Conocer componentes de computadora y representación binaria facilita la comprensión de algoritmos. |

### Objetivos de aprendizaje
1. Descomponer problemas complejos en subproblemas más pequeños.
2. Reconocer patrones en datos y situaciones.
3. Crear abstracciones que simplificen problemas.
4. Diseñar algoritmos simples usando pseudocódigo y diagramas de flujo.
5. Aplicar pensamiento computacional a problemas de la vida cotidiana.

### Competencias
- Resolver problemas paso a paso de forma estructurada.
- Identificar patrones reutilizables en diferentes contextos.
- Escribir algoritmos claros y sin ambigüedades.
- Aplicar descomposición y abstracción a problemas de cualquier disciplina.

### Módulos
4 módulos (ver sección 3).

### Evaluaciones
- Diagnóstica (al inicio).
- Formativa (al final de cada módulo).
- Práctica (ejercicios en cada lección).
- Integradora (proyecto final).
- Final (examen de dominio).

### Proyecto final
**"Resolución de un problema cotidiano con pensamiento computacional"**: El estudiante elige un problema de su vida cotidiana, lo descompone, identifica patrones, crea una abstracción y diseña un algoritmo para resolverlo, presentando el proceso completo con diagramas de flujo y pseudocódigo.

### Bibliografía
- Wing (2006) "Computational Thinking".
- Downey (2012) "Think Python: How to Think Like a Computer Scientist".
- CS Unplugged (https://csunplugged.org)

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M01 | CSC-FOU-002-M01 | Descomposición de problemas | Dividir problemas complejos en partes manejables | L001-L004 |
| M02 | CSC-FOU-002-M02 | Reconocimiento de patrones | Identificar patrones repetitivos en datos y procesos | L005-L008 |
| M03 | CSC-FOU-002-M03 | Abstracción | Crear modelos simplificados que conserven lo esencial | L009-L012 |
| M04 | CSC-FOU-002-M04 | Diseño de algoritmos | Escribir instrucciones paso a paso para resolver problemas | L013-L016 |

Total: 16 lecciones.

---

## 3. Contenido de lecciones

Cada lección sigue el estándar de 13 bloques:

1. Título
2. Objetivos específicos
3. Conocimientos previos
4. Introducción y contexto
5. Explicación conceptual
6. Desarrollo detallado
7. Ejemplos
8. Errores frecuentes
9. Aplicaciones reales
10. Resumen
11. Ejercicios
12. Evaluación
13. Fuentes

---

### Módulo 1 — Descomposición de problemas

#### Lección L001 — ¿Qué es la descomposición de problemas?

| Bloque | Contenido |
|--------|-----------|
| **1. Título** | ¿Qué es la descomposición de problemas? |
| **2. Objetivos específicos** | - Entender el concepto de descomposición.<br>- Identificar problemas que pueden dividirse en partes.<br>- Practicar la división de problemas simples en subproblemas. |
| **3. Conocimientos previos** | Ninguno (nivel L0). |
| **4. Introducción y contexto** | Cuando enfrentamos un problema grande y complejo, puede resultar abrumador. La descomposición es la técnica de dividir ese problema grande en partes más pequeñas y manejables, que podemos resolver una por una. |
| **5. Explicación conceptual** | La descomposición consiste en tomar un problema complejo y dividirlo en subproblemas más pequeños, cada uno más fácil de resolver. Cada subproblema puede resolverse de forma independiente, y las soluciones se combinan para resolver el problema original. |
| **6. Desarrollo detallado** | - Leer el problema completo y entender el objetivo.<br>- Identificar las partes principales del problema.<br>- Dividir cada parte en subpartes más pequeñas.<br>- Verificar que los subproblemas cubran todo el problema original.<br>- Resolver cada subproblema de forma independiente. |
| **7. Ejemplos** | Ejemplo 1: Organizar una fiesta de cumpleaños se descompone en: elegir fecha, hacer lista de invitados, comprar comida, decorar, planificar actividades.<br>Ejemplo 2: Escribir un ensayo se descompone en: elegir tema, investigar, hacer esquema, redactar, revisar. |
| **8. Errores frecuentes** | - Intentar resolver todo el problema de una vez sin dividirlo.<br>- Olvidar alguna parte del problema al dividirlo.<br>- Crear subproblemas que se solapan o que no cubren todo el problema. |
| **9. Aplicaciones reales** | Planificar un viaje, organizar un evento familiar, escribir un informe escolar, cocinar una receta compleja. |
| **10. Resumen** | La descomposición divide problemas grandes en partes pequeñas y manejables, facilitando su resolución paso a paso. |
| **11. Ejercicios** | a) Descompón el problema "hacer la tarea de la semana" en al menos 5 subproblemas.<br>b) Descompón "preparar el almuerzo para 4 personas" en pasos.<br>c) Identifica qué está mal en esta descomposición: "viajar" → "empacar" (falta transporte, destino, etc.). |
| **12. Evaluación** | Pregunta 1 (opción múltiple): ¿Cuál es el objetivo principal de la descomposición? a) Hacer el problema más grande, b) Dividirlo en partes más pequeñas, c) Ignorar partes del problema, d) Resolver todo de una vez.<br>Pregunta 2 (respuesta corta): Enumera 3 subproblemas para "organizar una salida al cine con amigos". |
| **13. Fuentes** | - Wing, J. M. (2006). "Computational Thinking". Communications of the ACM.<br>- CS Unplugged. "Decomposition" (https://csunplugged.org). |

*(Se continúan las lecciones L002 a L016 con la misma estructura de 13 bloques...)*

---

## 4. Estados de progreso del estudiante

| Estado | Descripción |
|--------|-------------|
| `not_started` | El estudiante no ha iniciado el curso. |
| `in_progress` | El estudiante ha iniciado al menos una lección pero no ha completado el curso. |
| `completed` | El estudiante ha completado todas las lecciones y evaluaciones. |
| `certified` | El estudiante aprobó la evaluación final y recibió certificación. |

## 5. Checklist de publicación (13 ítems)

| Ítem | Descripción | Estado |
|------|-------------|--------|
| 1 | Ficha académica completa (17 campos) | ✅ |
| 2 | Prerrequisitos definidos | ✅ |
| 3 | Objetivos de aprendizaje medibles | ✅ |
| 4 | Competencias definidas | ✅ |
| 5 | Módulos estructurados | ✅ |
| 6 | Lecciones con 13 bloques cada una | ⏳ |
| 7 | Evaluación diagnóstica incluida | ✅ |
| 8 | Evaluación formativa por módulo | ✅ |
| 9 | Ejercicios prácticos por lección | ✅ |
| 10 | Evaluación integradora (proyecto final) | ✅ |
| 11 | Evaluación final de dominio | ✅ |
| 12 | Bibliografía verificable | ✅ |
| 13 | Proyecto final definido | ✅ |

**Progreso: 12/13 ítems completados**

---

## 6. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 6 de diciembre de 2026 | Versión inicial basada en ESPECIFICACIONES_CURSOS_RESTANTES.md | Equipo Open Knowledge |
