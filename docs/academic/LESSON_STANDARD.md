# Open Knowledge — Estándar de Lecciones

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Este estándar define la estructura que debe tener cada lección en Open Knowledge. Una lección es la unidad mínima de contenido que un estudiante estudia en una sesión. El objetivo es garantizar consistencia pedagógica, verificabilidad y reutilización entre cursos y disciplinas.

---

## 2. Elementos generales de cada lección

Cada lección debe incluir, como mínimo, los siguientes **15 elementos generales**:

| # | Elemento | Descripción | Obligatorio |
|---|----------|-------------|-------------|
| 1 | Identificador | Código único (ej: `MAT-ALG-001-M01-L001`) | Sí |
| 2 | Título | Nombre claro y descriptivo de la lección | Sí |
| 3 | Objetivos de aprendizaje | Qué podrá hacer el estudiante al terminar | Sí |
| 4 | Conocimientos previos | Qué se asume que el estudiante ya sabe | Sí |
| 5 | Contextualización | Por qué es importante este tema | Sí |
| 6 | Explicación conceptual | Desarrollo teórico del concepto | Sí |
| 7 | Desarrollo detallado | Procedimiento paso a paso o derivación | Sí |
| 8 | Ejemplos | Casos resueltos verificados | Sí |
| 9 | Aplicaciones | Uso práctico en contextos reales | Sí |
| 10 | Errores frecuentes | Equívocos comunes y cómo evitarlos | Sí |
| 11 | Actividades prácticas | Ejercicios guiados o prácticos | Sí |
| 12 | Ejercicios | Problemas para resolver de forma autónoma | Sí |
| 13 | Resumen | Síntesis de los puntos clave | Sí |
| 14 | Evaluación de comprensión | Preguntas o tareas para verificar el aprendizaje | Sí |
| 15 | Fuentes y referencias | Bibliografía y fuentes verificables | Sí |

> **Nota:** Estos 15 elementos son el estándar base para todas las disciplinas. Cada área puede agregar elementos específicos (ver Sección 3) o adaptar el énfasis de ciertos bloques, pero no se reduce el conjunto base por debajo de estos 15 elementos. Algunas fichas académicas anteriores hacen referencia a "13 bloques COURSE_STANDARD": esa cifra es un error de nomenclatura; el estándar vigente es **15 elementos generales** definidos en este documento (LESSON_STANDARD.md), no en COURSE_STANDARD.md.

---

## 3. Metodologías específicas por disciplina

### 3.1. Matemáticas

| Elemento | Enfoque |
|----------|---------|
| Intuición | Explicación visual o numérica antes de la formalización |
| Definiciones formales | Términos precisos y condiciones de validez |
| Símbolos | Origen y significado de cada notación matemática |
| Fórmulas | Derivación y condiciones de aplicación |
| Desarrollo paso a paso | Cada paso justificado, no saltos lógicos |
| Ejemplos progresivos | De lo simple a lo complejo |
| Ejercicios | Con criterios de corrección claros |
| Justificación | Por qué el procedimiento funciona |

### 3.2. Programación

| Elemento | Enfoque |
|----------|---------|
| Concepto | Qué problema resuelve esta construcción |
| Sintaxis | Cómo se escribe, reglas del lenguaje |
| Código explicado | Comentarios línea por línea en ejemplos |
| Ejecución y trazado | Cómo se ejecuta el programa paso a paso |
| Depuración | Cómo encontrar y corregir errores |
| Errores habituales | Qué errores cometen los principiantes |
| Ejercicios | Con soluciones o criterios de corrección |
| Proyectos | Aplicación integradora cuando corresponde |

### 3.3. Inteligencia Artificial

| Elemento | Enfoque |
|----------|---------|
| Fundamentos matemáticos | Álgebra lineal, probabilidad, optimización |
| Intuición | Analogía antes de formalización |
| Formalización | Ecuaciones y algoritmos precisos |
| Algoritmos | Pseudocódigo y complejidad |
| Implementación | Código funcional reproducible |
| Experimentación | Cómo probar y validar el modelo |
| Evaluación | Métricas y criterios de desempeño |
| Limitaciones | Sesgos, riesgos, fallos conocidos |

### 3.4. Ciencias naturales

| Elemento | Enfoque |
|----------|---------|
| Conceptos | Definiciones y modelos teóricos |
| Observaciones | Datos empíricos y evidencia |
| Experimentos | Procedimiento reproducible |
| Evidencia | Cómo se apoya la teoría con datos |
| Interpretación | Significado de los resultados |
| Aplicaciones | Uso en contextos reales |

### 3.5. Negocios y economía

| Elemento | Enfoque |
|----------|---------|
| Fundamentos | Teorías y modelos base |
| Modelos | Frameworks para analizar situaciones |
| Casos | Ejemplos reales o simulados |
| Decisiones | Cómo tomar decisiones basadas en datos |
| Simulaciones | Escenarios para practicar |
| Aplicación práctica | Implementación en organizaciones |

### 3.6. Humanidades y ciencias sociales

| Elemento | Enfoque |
|----------|---------|
| Contexto histórico | Origen y evolución del tema |
| Autores y corrientes | Pensadores clave y posiciones |
| Lectura crítica | Análisis de fuentes primarias |
| Argumentación | Construcción de posiciones fundamentadas |
| Evidencia | Datos y referencias que respaldan afirmaciones |
| Discusión y reflexión | Preguntas abiertas para el estudiante |

---

## 4. Formato de entrega

Las lecciones pueden entregarse en:

- **HTML**: Para lecciones interactivas con ejercicios integrados.
- **Markdown**: Para contenido teórico que se renderiza en el portal.
- **JSON**: Para metadatos estructurados de la lección (objetivos, prerrequisitos, etc.).

No se exige convertir todo a un solo formato. Se selecciona el formato adecuado para cada tipo de contenido.

---

## 5. Validación de calidad

Una lección se considera completa cuando:

- [ ] Tiene identificador único y estable.
- [ ] Todos los 15 elementos generales están presentes.
- [ ] Los ejemplos están verificados.
- [ ] Los ejercicios tienen soluciones o criterios de corrección.
- [ ] La evaluación de comprensión mide los objetivos declarados.
- [ ] Las fuentes bibliográficas son verificables.
- [ ] El contenido es accesible (contrastes, estructura semántica, navegación por teclado).

---

## 6. Relación con otros estándares

- **COURSE_STANDARD.md**: Define cómo se organizan los módulos y lecciones dentro de un curso.
- **ASSESSMENT_STANDARD.md**: Define cómo se construyen las evaluaciones de comprensión de cada lección.
- **ACADEMIC_ARCHITECTURE.md**: Define la jerarquía Universidad → Facultad → Departamento → Curso → Módulo → Lección.

@1685@