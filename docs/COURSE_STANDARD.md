# COURSE_STANDARD.md
**Especificación maestra: Estándar de construcción de cursos de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Este estándar define cómo debe construirse **cada curso**, **cada módulo** y **cada lección** en Open Knowledge. Es obligatorio para todos los cursos nuevos y, progresivamente, para los actuales.

El objetivo es garantizar que ningún curso sea un simple conjunto de lecciones sueltas, sino una unidad de aprendizaje pedagógicamente coherente, verificable y evaluable.

---

## 2. Ficha académica de cada curso

Todos los cursos deben contar con una ficha que incluya los siguientes campos:

| Campo | Tipo | Descripción | Obligatorio |
|-------|------|-------------|-------------|
| `id` | Texto | Identificador permanente (`FACULTAD-DEPARTAMENTO-NÚMERO`). | Sí |
| `slug` | Texto | Identificador amigable para URLs. | Sí |
| `title` | Texto | Título oficial del curso. | Sí |
| `faculty_id` | Texto | Código de la facultad (ej: `MAT`, `CSC`, `IAI`). | Sí |
| `department_id` | Texto | Código del departamento (ej: `MAT-ALG`, `CSC-PRO`). | Sí |
| `description` | Texto | De qué trata el curso, en 2-4 oraciones. | Sí |
| `academic_level` | Texto | Nivel de profundidad (L0-L4). | Sí |
| `depth_levels` | Lista | Rango de niveles que abarca (ej: `["L0", "L1", "L2"]`). | Sí |
| `audience` | Lista | A quién está dirigido (ej: `["beginners", "professionals"]`). | Sí |
| `prerequisites` | Lista | Conocimientos necesarios (ver sección 3). | Sí |
| `objectives` | Lista | Qué aprenderá el estudiante (medibles). | Sí |
| `competencies` | Lista | Qué podrá hacer al terminar. | Sí |
| `estimated_duration` | Texto | Tiempo de estudio orientativo (ej: "8-10 semanas"). | Sí |
| `modules` | Lista | Organización temática en módulos (ver sección 4). | Sí |
| `evaluations` | Lista | Cómo se comprueba el aprendizaje (ver sección 7). | Sí |
| `final_project` | Objeto/null | Proyecto integrador cuando corresponde. | No (opcional) |
| `bibliography` | Lista | Fuentes verificables (ver sección 8). | Sí |
| `version` | Texto | Versión del contenido (semver). | Sí |
| `status` | Texto | `draft`, `review`, `published`, `archived`. | Sí |
| `last_reviewed` | Fecha | Fecha de última revisión. | Sí |
| `reviewer` | Texto | Responsable de la revisión. | Sí |

---

## 3. Prerrequisitos

Cada curso define prerrequisitos en tres categorías:

| Categoría | Nombre | Requisito |
|-----------|--------|-----------|
| `required` | Obligatorio | Sin este conocimiento, el estudiante no podrá comprender el curso. |
| `recommended` | Recomendado | Facilita el aprendizaje, pero no es indispensable. |
| `complementary` | Complementario | Material relacionado para ampliar conocimientos. |

Ejemplo de entrada:
```json
{
  "course_id": "MAT-CAL-001",
  "type": "required",
  "reason": "Se requiere dominio de funciones y gráficos para entender derivadas."
}
```

Además, cada curso puede incluir una **evaluación diagnóstica** al inicio para validar si el estudiante cumple los prerrequisitos obligatorios.

---

## 4. Estructura de módulos

Cada módulo debe representar una **unidad conceptual**, no un relleno arbitrario de lecciones.

### Reglas
- Un módulo tiene un tema central claro.
- Las lecciones dentro de un módulo deben avanzar de lo simple a lo complejo.
- La cantidad de módulos y lecciones es la necesaria para enseñar bien el tema, no una meta numérica.

### Ejemplo: CSC-PRO-003 — Programación con Python

| Módulo | Título | Contenido clave |
|--------|--------|-----------------|
| M01 | Introducción a Python | Historia, instalación, primer programa, ejecución e interpretación. |
| M02 | Variables y tipos de datos | Variables, enteros, flotantes, cadenas, booleanos, conversión de tipos. |
| M03 | Operadores | Aritméticos, relacionales, lógicos, asignación. |
| M04 | Control de flujo | Condicionales, bucles, control de iteraciones. |
| M05 | Funciones | Declaración, parámetros, retorno, ámbito, recursividad. |
| M06 | Colecciones | Listas, tuplas, diccionarios, conjuntos. |
| M07 | Estructuras avanzadas | Comprensiones, iteradores, generadores, decoradores. |
| M08 | Programación orientada a objetos | Clases, objetos, herencia, polimorfismo, encapsulamiento. |
| M09 | Archivos y excepciones | Lectura/escritura, manejo de errores. |
| M10 | Bibliotecas y entornos | Pip, entornos virtuales, bibliotecas estándar. |
| M11 | Testing y calidad | Pruebas unitarias, calidad de código. |
| M12 | Proyecto integrador | Construcción de una aplicación completa. |

---

## 5. Estándar de lecciones

Cada lección debe incluir, como mínimo, los siguientes bloques:

| # | Bloque | Descripción |
|---|--------|-------------|
| 1 | Título | Nombre claro y específico de la lección. |
| 2 | Objetivos específicos | Qué sabrá hacer el estudiante al terminar la lección. |
| 3 | Conocimientos previos | Qué se asume que el estudiante ya sabe. |
| 4 | Introducción y contexto | Por qué importa este tema y dónde se aplica. |
| 5 | Explicación conceptual | Desarrollo teórico del tema. |
| 6 | Desarrollo detallado | Paso a paso, fórmulas, sintaxis o procedimientos. |
| 7 | Ejemplos | Casos resueltos y explicados. |
| 8 | Errores frecuentes | Equívocos comunes y cómo evitarlos. |
| 9 | Aplicaciones reales | Uso práctico en contextos profesionales. |
| 10 | Resumen | Síntesis de los puntos clave. |
| 11 | Ejercicios | Actividades de dificultad progresiva. |
| 12 | Evaluación | Preguntas o problemas para comprobar el dominio. |
| 13 | Fuentes | Bibliografía y enlaces verificables. |

### Adaptación por tipo de contenido
No todas las lecciones usan todos los bloques por igual. La estructura se adapta al tipo de lección.

| Tipo de lección | Contenido principal | Bloques prioritarios |
|-----------------|---------------------|----------------------|
| Teórica | Conceptos, principios y fundamentos. | 1, 2, 3, 4, 5, 6, 7, 10, 13 |
| Práctica | Ejercicios y procedimientos. | 1, 2, 3, 6, 7, 11, 12 |
| Laboratorio | Experimentación guiada. | 1, 2, 6, 7, 11, 12 |
| Proyecto | Construcción de una solución. | 1, 2, 6, 7, 9, 11 |
| Investigación | Lectura, análisis y experimentación científica. | 1, 2, 4, 5, 9, 11, 13 |
| Repaso | Recuperación de conocimientos anteriores. | 1, 2, 7, 10, 11, 12 |
| Evaluación | Medición de competencias. | 1, 12 |

> Una lección teórica de filosofía no necesita un bloque de código, así como una práctica de programación no debería limitarse a preguntas conceptuales.

---

## 6. Metodología por disciplina

La metodología debe adaptarse a la disciplina, no obligar a todas las materias a parecerse a un curso de programación.

### Matemáticas
- Intuición antes de formalización cuando corresponda.
- Definiciones rigurosas.
- Fórmulas explicadas (qué se hace, por qué, qué propiedad se usa, qué se obtiene).
- Procedimientos completos paso a paso.
- Ejercicios progresivos.
- Justificación de propiedades.
- Defensa oral de los procedimientos.

### Programación
- Conceptos y sintaxis.
- Código explicado línea por línea.
- Ejecución y trazado.
- Debugging.
- Desafíos de código.
- Proyectos prácticos.

### Inteligencia Artificial
- Fundamentos matemáticos.
- Fundamentos algorítmicos.
- Intuición del modelo.
- Formalización.
- Implementación.
- Experimentación.
- Evaluación de resultados.
- Limitaciones y riesgos.

### Ciencias naturales
- Fundamentos teóricos.
- Modelos explicativos.
- Experimentos.
- Observaciones.
- Interpretación de datos.
- Evidencia científica.

### Negocios
- Conceptos y modelos.
- Casos empresariales.
- Análisis de decisiones.
- Simulaciones.
- Aplicación en negocios reales.

### Humanidades
- Contexto histórico.
- Conceptos y autores.
- Argumentación.
- Lectura crítica.
- Debate y ensayos.

### Salud y rendimiento
- Contenido educativo con bibliografía científica.
- Límites claros respecto del diagnóstico y tratamiento profesional (no reemplaza al profesional de salud).

---

## 7. Evaluación del aprendizaje

Se establecen cinco formas de comprobar el dominio:

| Tipo | Qué comprueba | Cuándo se aplica |
|------|--------------|------------------|
| Diagnóstica | Conocimientos iniciales. | Antes de iniciar el curso. |
| Formativa | Comprensión durante el curso. | Al final de cada módulo o lección clave. |
| Práctica | Capacidad de aplicar conocimientos. | Durante ejercicios y laboratorios. |
| Integradora | Capacidad de combinar contenidos. | Proyectos y evaluaciones parciales. |
| Final | Dominio de los objetivos del curso. | Al finalizar el curso. |

### Estados de progreso del estudiante

| Estado | Significado |
|--------|-------------|
| No iniciado | El estudiante no ha accedido a la lección. |
| En curso | El estudiante está estudiando la lección. |
| Practicado | El estudiante completó ejercicios o práctica. |
| Dominado | El estudiante aprobó la evaluación de la lección. |

> **Regla fundamental:** completar un video o marcar una lección como "vista" no equivale a dominarla. El estado `Dominado` solo se alcanza tras aprobar la evaluación correspondiente.

---

## 8. Bibliografía y fuentes

Cada curso original debe incluir bibliografía externa verificable:
- Documentación oficial.
- Estándares técnicos.
- Libros de texto reconocidos.
- Investigaciones científicas revisadas por pares.

> Un curso original significa que sus explicaciones, ejercicios y proyectos se desarrollan para Open Knowledge; no que debamos inventar conocimientos ni prescindir de fuentes científicas.

Cada lección debe tener al menos una fuente verificable cuando el contenido sea técnico o factual.

---

## 9. Checklist de publicación (control de calidad)

Un curso no se publicará como completo si no cumple todos los ítems:

- [ ] Tiene objetivos de aprendizaje medibles.
- [ ] Tiene prerrequisitos correctamente definidos.
- [ ] La secuencia pedagógica es coherente.
- [ ] No presupone conocimientos no enseñados.
- [ ] Las explicaciones son completas y correctas.
- [ ] Los ejemplos están verificados.
- [ ] Los ejercicios tienen soluciones o criterios de corrección.
- [ ] Las evaluaciones miden los objetivos del curso.
- [ ] Tiene un proyecto o aplicación integradora cuando corresponde.
- [ ] Tiene fuentes bibliográficas verificables.
- [ ] Tiene revisión de actualidad cuando corresponde.
- [ ] Tiene revisión de accesibilidad y legibilidad.
- [ ] Tiene versión y responsable de revisión.

**Estado:** Revisión pendiente (0/13 cumplidos hasta que se verifique cada ítem).

---

## 10. Ejemplo de ficha completa: Álgebra lineal

```json
{
  "id": "MAT-LIN-001",
  "slug": "algebra-lineal",
  "title": "Álgebra lineal",
  "faculty_id": "MAT",
  "department_id": "MAT-LIN",
  "description": "Comprender espacios vectoriales, transformaciones lineales y sus aplicaciones en matemáticas, computación y aprendizaje automático.",
  "academic_level": "L2",
  "depth_levels": ["L1", "L2", "L3"],
  "audience": ["students", "developers", "data-scientists"],
  "prerequisites": [
    {"course_id": "MAT-ALG-001", "type": "required"},
    {"course_id": "MAT-CAL-001", "type": "recommended"}
  ],
  "objectives": [
    "Comprender espacios vectoriales y subspacios.",
    "Operar con matrices y determinantes.",
    "Calcular autovalores y autovectores.",
    "Aplicar álgebra lineal en Machine Learning."
  ],
  "competencies": [
    "Resolver sistemas de ecuaciones lineales.",
    "Diagonalizar matrices.",
    "Implementar operaciones de álgebra lineal en Python."
  ],
  "estimated_duration": "10-12 semanas",
  "modules": 14,
  "final_project": {
    "title": "Proyecto integrador: Reducción de dimensionalidad con PCA",
    "description": "Aplicar descomposición matricial a un dataset real."
  },
  "bibliography": [
    "Strang, G. (2016). Introduction to Linear Algebra. Wellesley-Cambridge Press.",
    "Lay, D. C. (2015). Linear Algebra and Its Applications. Pearson."
  ],
  "version": "1.0.0",
  "status": "draft",
  "last_reviewed": null,
  "reviewer": null
}
```

---

## 11. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del estándar de cursos | Open Knowledge |
