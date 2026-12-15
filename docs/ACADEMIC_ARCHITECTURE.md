# ACADEMIC_ARCHITECTURE.md
**Especificación maestra: Arquitectura académica de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Identidad de la plataforma

**Nombre:** Open Knowledge  
**Lema:** Aprender. Comprender. Crear.  
**Definición:** Universidad digital de formación integral, desde fundamentos hasta especialización e investigación.

### Misión
Ofrecer formación estructurada, rigurosa, accesible y progresiva en todas las grandes áreas del conocimiento, mediante cursos originales desarrollados para la plataforma.

### Principios rectores
1. **No exigir conocimientos que el estudiante todavía no adquirió.**
2. **Explicar los fundamentos, no enseñar solamente procedimientos.**
3. **Combinar teoría, práctica e investigación.**
4. **Enseñar a pensar y resolver problemas independientemente.**
5. **Conectar los conocimientos de distintas disciplinas.**
6. **Mantener el contenido actualizado y verificable.**

### Aclaración conceptual
Ninguna plataforma puede contener literalmente todo el conocimiento humano. Open Knowledge construye un catálogo extensible que cubre las principales disciplinas y permite incorporar nuevas especializaciones sin perder coherencia.

---

## 2. Jerarquía académica

Open Knowledge se organiza en seis niveles de abstracción:

| Nivel | Nombre | Descripción |
|-------|--------|-------------|
| 1 | **Universidad** | Plataforma educativa general: Open Knowledge. |
| 2 | **Facultad** | Grandes áreas del conocimiento (15 definidas). |
| 3 | **Departamento** | Especialidades dentro de cada facultad. |
| 4 | **Programa / Ruta** | Itinerario formativo que secuencia varios cursos. Un curso puede pertenecer a múltiples rutas sin duplicarse. |
| 5 | **Curso** | Unidad de aprendizaje independiente con ficha académica propia. |
| 6 | **Módulo y Lección** | Contenido, práctica y evaluación dentro de un curso. |

### Distinción importante: Cursos vs Rutas
Un curso de Python pertenece al departamento de programación, pero también puede formar parte de una ruta de Ciencia de Datos, otra de Inteligencia Artificial y otra de Automatización. **No se duplica el curso para cada ruta.** La ruta es un itinerario que referencia cursos existentes.

---

## 3. Facultades definitivas

Estas son las 15 facultades permanentes con sus códigos académicos:

| Código | Facultad | Enfoque |
|--------|----------|---------|
| MAT | Matemáticas | Fundamento transversal para ciencias, ingeniería, computación, economía e investigación. |
| CSC | Ciencias de la Computación | Cómo funcionan las computadoras y cómo se construye el software. |
| IAI | Inteligencia Artificial | Desde fundamentos matemáticos hasta desarrollo e investigación de sistemas inteligentes. |
| DAT | Ciencia e Ingeniería de Datos | Análisis, ingeniería, gobernanza y business intelligence de datos. |
| SWE | Ingeniería de Software | Desarrollo frontend, backend, full-stack, arquitectura y DevOps. |
| SEC | Ciberseguridad | Seguridad de redes, sistemas, infraestructura, operaciones defensivas y gestión de riesgos. |
| PHY | Física e Ingeniería | Física teórica y aplicada, ingeniería de materiales, electrónica, robótica. |
| CHM | Química y Ciencias Naturales | Química general, orgánica, inorgánica, analítica, bioquímica, etc. |
| BIO | Biología y Ciencias de la Vida | Biología celular, genética, biología molecular, microbiología, ecología, neurociencia. |
| BUS | Negocios y Economía | Administración, economía, contabilidad, finanzas, marketing, emprendimiento. |
| DES | Diseño y Creatividad | Diseño gráfico, UI/UX, diseño de sistemas, fotografía, video, modelado 3D. |
| LNG | Idiomas y Comunicación | Idiomas (inglés A1-C2, portugués, francés, alemán, italiano, chino), oratoria, escritura. |
| HLT | Salud y Rendimiento | Anatomía, fisiología, nutrición, entrenamiento, recuperación, psicología deportiva. |
| HSS | Humanidades y Ciencias Sociales | Filosofía, historia, psicología, sociología, ciencia política, educación. |
| LRN | Aprendizaje y Desarrollo Profesional | Aprender a aprender, técnicas de estudio, investigación científica, productividad. |

> Nota: Las facultades son una clasificación académica propia de Open Knowledge, no necesariamente una reproducción de la organización de una universidad tradicional.

---

## 4. Departamentos

Los departamentos evitan que las facultades queden como categorías demasiado grandes. Se crean cuando hay suficiente contenido para justificar una especialidad.

### Ejemplos de departamentos por facultad

**MAT — Matemáticas**
| Código | Departamento |
|--------|--------------|
| MAT-ALG | Álgebra |
| MAT-CAL | Cálculo |
| MAT-LIN | Álgebra lineal |
| MAT-STA | Estadística |
| MAT-PRO | Probabilidad |
| MAT-DIS | Matemática discreta |
| MAT-OPT | Optimización |

**IAI — Inteligencia Artificial**
| Código | Departamento |
|--------|--------------|
| IAI-FOU | Fundamentos |
| IAI-ML | Machine Learning |
| IAI-DL | Deep Learning |
| IAI-NLP | Procesamiento del lenguaje natural |
| IAI-CV | Visión artificial |
| IAI-GEN | IA generativa |
| IAI-AGT | Agentes inteligentes |
| IAI-RES | Investigación |

**SWE — Ingeniería de Software**
| Código | Departamento |
|--------|--------------|
| SWE-FRO | Frontend |
| SWE-BAC | Backend |
| SWE-FUL | Full-stack |
| SWE-ARC | Arquitectura |
| SWE-TST | Testing |
| SWE-DEV | DevOps |
| SWE-MOB | Desarrollo móvil |

Los departamentos no necesitan tener todos la misma cantidad de cursos.

---

## 5. Niveles académicos

Se separan dos conceptos:
- **Nivel de conocimientos del estudiante** (lo que ya sabe).
- **Profundidad académica del curso** (hasta dónde llega el contenido).

### Escala de profundidad L0 a L4

| Nivel | Denominación | Resultado esperado |
|-------|--------------|-------------------|
| L0 | Fundamentos | Comprender conceptos básicos y vocabulario. No se presupone conocimiento previo. |
| L1 | Inicial | Aplicar conocimientos en situaciones sencillas y guiadas. |
| L2 | Intermedio | Resolver problemas y combinar conceptos. |
| L3 | Avanzado | Diseñar soluciones complejas y justificar decisiones. |
| L4 | Investigación | Investigar, evaluar evidencia científica, formular hipótesis y producir conocimiento. |

### Ejemplos de alcance por curso
- Matemáticas desde cero: L0-L1
- Álgebra lineal: L1-L3
- Machine Learning: L2-L4
- Investigación en IA: L3-L4
- Introducción a Figma: L0-L1

No todos los cursos necesitan abarcar los cinco niveles. Evitar inflar cursos innecesariamente.

---

## 6. Requisitos de ingreso (prerrequisitos)

Cada curso define tres categorías de prerrequisitos:

| Categoría | Nombre | Descripción |
|-----------|--------|-------------|
| **Obligatorio** | Prerrequisito necesario | Sin este conocimiento, el estudiante probablemente no podrá comprender correctamente el contenido. |
| **Recomendado** | Conocimiento conveniente | Facilita el aprendizaje, pero el curso puede comenzar sin él. |
| **Complementario** | Profundización | Material relacionado que permite ampliar el conocimiento. |

### Evaluación diagnóstica
Cada curso puede incluir una evaluación diagnóstica al inicio. Así, una persona que ya sabe programar no tiene que repetir necesariamente todo un curso introductorio.

---

## 7. Programas y Rutas de aprendizaje

Una **ruta** es un itinerario formativo que secuencia cursos existentes para lograr un objetivo profesional o académico.

- Un curso puede aparecer en múltiples rutas.
- Las rutas no duplican cursos; solo ordenan y seleccionan.
- Ejemplo: La ruta "Ciencia de Datos desde cero" puede incluir MAT-ALG-001, CSC-PRO-003, DAT-DS-001, IAI-ML-001, etc.

---

## 8. Los cinco cursos actuales (ubicación provisional)

Estos cursos se conservan como punto de partida. Su ubicación definitiva queda sujeta a revalidación del contenido del ZIP.

| Curso actual | Facultad | Departamento | ID propuesto |
|--------------|----------|--------------|--------------|
| Backend | SWE | Backend | SWE-BAC-001 |
| Frontend | SWE | Frontend | SWE-FRO-001 |
| Ciencia de datos | DAT | Ciencia de datos | DAT-DS-001 |
| Ciberseguridad | SEC | Seguridad informática | SEC-GEN-001 |
| Seguridad web | SEC | Seguridad de aplicaciones | SEC-APP-001 |

> La distinción académica entre los dos cursos de seguridad debe quedar reflejada en los objetivos y las lecciones, no solamente en sus nombres:
> - **SEC-GEN-001 (Ciberseguridad):** seguridad de redes, sistemas, infraestructura, operaciones defensivas, incidentes y gestión de riesgos.
> - **SEC-APP-001 (Seguridad de aplicaciones / AppSec):** vulnerabilidades de software, seguridad de APIs, secure coding y auditoría de aplicaciones.

---

## 9. Referencias cruzadas con otros documentos

Este documento debe leerse junto con:
- `COURSE_STANDARD.md`: cómo se construye cada curso, módulo y lección.
- `CONTENT_SCHEMA.md`: modelo de datos, identificadores y relaciones.

---

## 10. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial de la arquitectura académica | Open Knowledge |
