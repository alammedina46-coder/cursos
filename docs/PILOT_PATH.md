# PILOT_PATH.md
**Ruta de aprendizaje piloto: Fundamentos para Ciencia de Datos e Inteligencia Artificial**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Esta ruta piloto demuestra cómo se construye un itinerario formativo en Open Knowledge usando cursos existentes y cursos nuevos de la Fase 2 y Fase 3 del roadmap.

El objetivo es mostrar a un estudiante que parte de cero cómo llegar a tener bases sólidas en Ciencia de Datos e IA, sin saltarse conocimientos importantes.

---

## 2. Identidad de la ruta

| Campo | Valor |
|-------|-------|
| ID | `PATH-DSIA-001` |
| Nombre | Fundamentos para Ciencia de Datos e IA |
| Facultad responsable | MAT (con contribución de CSC, IAI, DAT) |
| Nivel académico | L0 a L2 |
| Duración estimada | 36-48 semanas |
| Público | Personas sin experiencia previa en programación o matemáticas avanzadas. |
| Resultado esperado | Capacidad de entender y aplicar algoritmos de Machine Learning básicos con fundamentos matemáticos y de programación. |

---

## 3. Secuencia de cursos

La ruta se divide en **4 bloques**. Cada bloque debe completarse antes de pasar al siguiente.

### Bloque 1. Fundamentos universales (Fase 2)

| Orden | ID | Curso | Facultad | Departamento | Nivel | Prerrequisito |
|-------|----|-------|----------|--------------|-------|---------------|
| 1 | MAT-ALG-001 | Álgebra elemental | MAT | MAT-ALG | L0-L1 | Ninguno |
| 2 | MAT-DIS-001 | Lógica matemática | MAT | MAT-DIS | L0-L1 | MAT-ALG-001 (recomendado) |
| 3 | CSC-FOU-001 | Introducción a la computación | CSC | CSC-FOU | L0-L1 | Ninguno |
| 4 | CSC-PRO-001 | Fundamentos de programación | CSC | CSC-PRO | L1 | CSC-FOU-001 (recomendado) |
| 5 | LNG-ENG-001 | Inglés inicial (A1-A2) | LNG | LNG-ENG | L0 | Ninguno |
| 6 | LRN-STU-001 | Técnicas de estudio y aprendizaje | LRN | LRN-STU | L0 | Ninguno |

### Bloque 2. Formación tecnológica base (Fase 3)

| Orden | ID | Curso | Facultad | Departamento | Nivel | Prerrequisito |
|-------|----|-------|----------|--------------|-------|---------------|
| 7 | CSC-PRO-003 | Programación con Python | CSC | CSC-PRO | L1-L2 | CSC-PRO-001 (obligatorio) |
| 8 | CSC-DBS-001 | Bases de datos | CSC | CSC-DBS | L1-L2 | CSC-PRO-003 (recomendado) |
| 9 | CSC-NET-001 | Redes informáticas | CSC | CSC-NET | L1 | CSC-FOU-001 (recomendado) |

### Bloque 3. Formación científica y matemática (Fase 4)

| Orden | ID | Curso | Facultad | Departamento | Nivel | Prerrequisito |
|-------|----|-------|----------|--------------|-------|---------------|
| 10 | MAT-CAL-001 | Cálculo diferencial | MAT | MAT-CAL | L1-L2 | MAT-ALG-001 (obligatorio) |
| 11 | MAT-LIN-001 | Álgebra lineal | MAT | MAT-LIN | L1-L3 | MAT-CAL-001 (recomendado) |
| 12 | MAT-PRO-001 | Probabilidad | MAT | MAT-PRO | L1-L2 | MAT-ALG-001 (obligatorio) |
| 13 | MAT-STA-001 | Estadística descriptiva | MAT | MAT-STA | L1-L2 | MAT-PRO-001 (recomendado) |

### Bloque 4. Especialización inicial en Ciencia de Datos e IA (Fase 4-5)

| Orden | ID | Curso | Facultad | Departamento | Nivel | Prerrequisito |
|-------|----|-------|----------|--------------|-------|---------------|
| 14 | DAT-DS-001 | Fundamentos de ciencia de datos | DAT | DAT-DS | L1-L2 | CSC-PRO-003, MAT-STA-001 (obligatorios) |
| 15 | IAI-ML-001 | Machine Learning | IAI | IAI-ML | L2-L4 | DAT-DS-001, MAT-LIN-001, MAT-CAL-001 (obligatorios) |

---

## 4. Reglas de progreso

1. **Bloque obligatorio:** El estudiante no puede inscribirse en un curso del Bloque 2 sin haber aprobado las evaluaciones finales del Bloque 1 (o haber aprobado la evaluación diagnóstica equivalente).
2. **Evaluación diagnóstica:** Al inicio de cada bloque, el estudiante puede rendir una evaluación diagnóstica para saltarse cursos que ya domina.
3. **Estado de dominio:** Cada lección debe alcanzar el estado "Dominado" (no solo "vista") antes de avanzar al siguiente curso.

---

## 5. Mapa visual simplificado

```
[Álgebra elemental] ──► [Lógica matemática] ──► [Intro a computación]
       │                         │                      │
       ▼                         ▼                      ▼
[Fundamentos de programación] ──► [Python] ──► [Bases de datos]
       │                         │                      │
       ▼                         ▼                      ▼
[Cálculo diferencial] ──► [Álgebra lineal] ──► [Probabilidad] ──► [Estadística]
       │                         │                      │           │
       └─────────────────────────┴──────────────────────┴───────────┘
                                                  │
                                                  ▼
                                         [Ciencia de datos] ──► [Machine Learning]
```

---

## 6. ¿Por qué esta ruta como piloto?

- Comienza desde cero (no asume conocimientos previos).
- Conecta matemáticas, programación y datos (evita que ML sea una isla).
- Usa los 5 cursos actuales como referencia (DAT-DS-001 corresponde al curso actual de Ciencia de datos).
- Deja claro cuándo un curso es prerrequisito obligatorio vs recomendado.
- Es extensible: después se pueden agregar rutas de Backend, Frontend, Ciberseguridad, etc.

---

## 7. Próximos pasos para implementar esta ruta

1. Validar que los IDs de los cursos existan o se creen según `CONTENT_SCHEMA.md`.
2. Crear las fichas académicas de cada curso según `COURSE_STANDARD.md`.
3. Definir las evaluaciones diagnósticas de cada bloque.
4. Implementar el grafo de prerrequisitos (ver `PREREQUISITE_GRAPH.md`).

---

## 8. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial de la ruta piloto | Open Knowledge |
