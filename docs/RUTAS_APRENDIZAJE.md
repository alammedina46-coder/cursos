# RUTAS_APRENDIZAJE.md
**Rutas de aprendizaje de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Definir todos los itinerarios formativos (rutas) de Open Knowledge. Una ruta es un secuenciado de cursos existentes que lleva a un estudiante desde cero hasta un objetivo profesional o académico concreto.

**Regla fundamental:** las rutas no duplican cursos. Referencian cursos existentes por su ID.

---

## 2. Formato de una ruta

| Campo | Descripción |
|-------|-------------|
| ID | Identificador permanente (`PATH-XXXX-NNN`) |
| Nombre | Título oficial de la ruta |
| Facultad responsable | Facultad que coordina la ruta |
| Nivel académico | Rango de niveles (ej: L0-L2) |
| Duración estimada | Semanas de estudio orientativo |
| Público | A quién está dirigida |
| Bloques | Secuencia de cursos agrupados por bloque temático |
| Reglas de progreso | Condiciones para avanzar de un bloque al siguiente |

---

## 3. Catálogo de rutas

### Ruta 1 — Fundamentos Matemáticos desde Cero

| Campo | Valor |
|-------|-------|
| ID | PATH-MAT-001 |
| Nombre | Fundamentos Matemáticos desde Cero |
| Facultad | MAT |
| Nivel | L0-L1 |
| Duración | 16-20 semanas |
| Público | Personas sin conocimientos matemáticos previos |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | MAT-ARI-001 | Aritmética desde cero | Obligatorio |
| 2 | MAT-ALG-001 | Álgebra elemental | Obligatorio |
| 3 | MAT-ALG-002 | Ecuaciones y desigualdades | Obligatorio |
| 4 | MAT-GEO-001 | Geometría plana y espacial | Obligatorio |
| 5 | MAT-GEO-002 | Trigonometría | Obligatorio |
| 6 | MAT-DIS-002 | Lógica matemática | Recomendado |

**Reglas de progreso:** Para avanzar al siguiente bloque, el estudiante debe tener estado `Dominado` en todas las lecciones del bloque actual o aprobar la evaluación diagnóstica equivalente.

---

### Ruta 2 — Fundamentos de Programación desde Cero

| Campo | Valor |
|-------|-------|
| ID | PATH-CSC-001 |
| Nombre | Fundamentos de Programación desde Cero |
| Facultad | CSC |
| Nivel | L0-L1 |
| Duración | 20-24 semanas |
| Público | Personas sin experiencia en programación |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | CSC-FOU-001 | Introducción a la computación | Obligatorio |
| 2 | CSC-FOU-002 | Pensamiento computacional | Obligatorio |
| 3 | CSC-PRO-001 | Fundamentos de programación | Obligatorio |
| 4 | CSC-PRO-002 | Programación en C | Obligatorio |
| 5 | CSC-PRO-003 | Programación con Python | Obligatorio |
| 6 | CSC-DBS-001 | Bases de datos | Recomendado |

**Reglas de progreso:** CSC-PRO-001 requiere CSC-FOU-001 (recomendado). CSC-PRO-002 y CSC-PRO-003 requieren CSC-PRO-001 (obligatorio).

---

### Ruta 3 — Ciencia de Datos Completa

| Campo | Valor |
|-------|-------|
| ID | PATH-DAT-001 |
| Nombre | Ciencia de Datos Completa |
| Facultad | DAT |
| Nivel | L1-L3 |
| Duración | 40-48 semanas |
| Público | Personas con base en matemáticas y programación |

**Bloques:**

| Bloque | Orden | ID Curso | Curso | Tipo |
|--------|-------|----------|-------|------|
| 1. Fundamentos | 1 | MAT-ALG-001 | Álgebra elemental | Obligatorio |
| | 2 | MAT-CAL-001 | Cálculo diferencial | Obligatorio |
| | 3 | MAT-PRO-001 | Probabilidad | Obligatorio |
| | 4 | MAT-STA-001 | Estadística descriptiva | Obligatorio |
| | 5 | CSC-PRO-003 | Programación con Python | Obligatorio |
| 2. Análisis de datos | 6 | DAT-DS-002 | Python para análisis de datos | Obligatorio |
| | 7 | DAT-DS-003 | NumPy | Obligatorio |
| | 8 | DAT-DS-004 | Pandas | Obligatorio |
| | 9 | DAT-DS-005 | Visualización de datos | Obligatorio |
| | 10 | DAT-DS-006 | Análisis exploratorio | Obligatorio |
| | 11 | DAT-DS-007 | Estadística aplicada | Obligatorio |
| | 12 | DAT-DS-008 | SQL para análisis | Obligatorio |
| 3. Ingeniería de datos | 13 | DAT-DE-001 | Ingeniería de datos | Obligatorio |
| | 14 | DAT-DE-002 | ETL y ELT | Obligatorio |
| | 15 | DAT-DE-003 | Data Warehousing | Obligatorio |
| | 16 | DAT-DE-005 | Apache Spark | Recomendado |
| 4. Inteligencia de negocio | 17 | DAT-BI-001 | Data Governance | Obligatorio |
| | 18 | DAT-BI-002 | Business Intelligence | Obligatorio |
| | 19 | DAT-BI-003 | Storytelling con datos | Obligatorio |

**Reglas de progreso:** DAT-DS-001 (Fundamentos de ciencia de datos) requiere CSC-PRO-003 y MAT-STA-001 como obligatorios.

---

### Ruta 4 — Inteligencia Artificial desde Cero

| Campo | Valor |
|-------|-------|
| ID | PATH-IAI-001 |
| Nombre | Inteligencia Artificial desde Cero |
| Facultad | IAI |
| Nivel | L0-L4 |
| Duración | 52-60 semanas |
| Público | Personas que quieren especializarse en IA |

**Bloques:**

| Bloque | Orden | ID Curso | Curso | Tipo |
|--------|-------|----------|-------|------|
| 1. Matemáticas base | 1 | MAT-ALG-001 | Álgebra elemental | Obligatorio |
| | 2 | MAT-CAL-001 | Cálculo diferencial | Obligatorio |
| | 3 | MAT-LIN-003 | Álgebra lineal | Obligatorio |
| | 4 | MAT-PRO-001 | Probabilidad | Obligatorio |
| | 5 | MAT-STA-001 | Estadística descriptiva | Obligatorio |
| | 6 | MAT-OPT-001 | Optimización matemática | Recomendado |
| 2. Programación base | 7 | CSC-PRO-001 | Fundamentos de programación | Obligatorio |
| | 8 | CSC-PRO-003 | Programación con Python | Obligatorio |
| | 9 | CSC-DBS-001 | Bases de datos | Recomendado |
| 3. Fundamentos de IA | 10 | IAI-FOU-001 | Introducción a la IA | Obligatorio |
| | 11 | IAI-FOU-002 | Historia y evolución de la IA | Recomendado |
| 4. Machine Learning | 12 | DAT-DS-001 | Fundamentos de ciencia de datos | Obligatorio |
| | 13 | IAI-ML-001 | Machine Learning | Obligatorio |
| | 14 | IAI-ML-002 | Aprendizaje supervisado | Obligatorio |
| | 15 | IAI-ML-003 | Aprendizaje no supervisado | Obligatorio |
| | 16 | IAI-ML-004 | Aprendizaje por refuerzo | Recomendado |
| 5. Deep Learning | 17 | IAI-DL-001 | Deep Learning | Obligatorio |
| | 18 | IAI-DL-002 | Redes neuronales desde cero | Obligatorio |
| 6. Especialización | 19 | IAI-NLP-001 | Procesamiento del lenguaje natural | Recomendado |
| | 20 | IAI-CV-001 | Computer Vision | Recomendado |
| | 21 | IAI-GEN-001 | Modelos fundacionales y LLM | Recomendado |
| | 22 | IAI-GEN-002 | IA generativa | Recomendado |
| | 23 | IAI-AGT-001 | Agentes inteligentes | Recomendado |
| | 24 | IAI-RES-002 | Evaluación de modelos de IA | Obligatorio |
| | 25 | IAI-RES-003 | MLOps | Recomendado |
| | 26 | IAI-RES-008 | Investigación en IA | Recomendado (solo L4) |

**Reglas de progreso:** IAI-ML-001 requiere DAT-DS-001, MAT-LIN-003, MAT-CAL-001 y MAT-PRO-001 como obligatorios.

---

### Ruta 5 — Desarrollo Backend

| Campo | Valor |
|-------|-------|
| ID | PATH-SWE-001 |
| Nombre | Desarrollo Backend |
| Facultad | SWE |
| Nivel | L1-L3 |
| Duración | 32-40 semanas |
| Público | Personas que quieren desarrollar APIs y servicios backend |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | CSC-PRO-001 | Fundamentos de programación | Obligatorio |
| 2 | CSC-PRO-003 | Programación con Python | Obligatorio |
| 3 | CSC-DBS-001 | Bases de datos | Obligatorio |
| 4 | SWE-BAC-002 | Node.js | Obligatorio |
| 5 | SWE-BAC-003 | FastAPI | Obligatorio |
| 6 | SWE-BAC-004 | APIs REST | Obligatorio |
| 7 | SWE-BAC-006 | GraphQL | Recomendado |
| 8 | SWE-TST-001 | Testing de software | Obligatorio |
| 9 | SWE-DEV-001 | Docker y contenedores | Obligatorio |
| 10 | SWE-DEV-002 | CI/CD | Obligatorio |
| 11 | SWE-DEV-003 | Cloud Computing | Recomendado |
| 12 | SWE-BAC-005 | Desarrollo backend avanzado | Obligatorio |

**Nota:** SWE-BAC-001 (Backend del ZIP actual) se mantiene como curso de referencia, pero se recomienda completar los cursos SWE-BAC-002 a SWE-BAC-005 para una formación estructurada bajo el nuevo estándar.

---

### Ruta 6 — Desarrollo Frontend

| Campo | Valor |
|-------|-------|
| ID | PATH-SWE-002 |
| Nombre | Desarrollo Frontend |
| Facultad | SWE |
| Nivel | L1-L3 |
| Duración | 28-36 semanas |
| Público | Personas que quieren desarrollar interfaces web |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | CSC-PRO-006 | Programación en JavaScript | Obligatorio |
| 2 | SWE-FRO-002 | HTML y CSS | Obligatorio |
| 3 | SWE-FRO-003 | JavaScript moderno | Obligatorio |
| 4 | SWE-FRO-004 | React | Obligatorio |
| 5 | SWE-FRO-005 | Next.js | Obligatorio |
| 6 | SWE-FRO-006 | Desarrollo frontend avanzado | Obligatorio |
| 7 | DES-007 | Diseño web | Recomendado |
| 8 | DES-008 | UI/UX | Recomendado |
| 9 | SWE-TST-001 | Testing de software | Obligatorio |
| 10 | SWE-DEV-001 | Docker y contenedores | Recomendado |

**Nota:** SWE-FRO-001 (Frontend del ZIP actual) se mantiene como curso de referencia.

---

### Ruta 7 — Desarrollo Full-Stack

| Campo | Valor |
|-------|-------|
| ID | PATH-SWE-003 |
| Nombre | Desarrollo Full-Stack |
| Facultad | SWE |
| Nivel | L2-L3 |
| Duración | 48-56 semanas |
| Público | Personas que quieren desarrollar aplicaciones web completas |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | PATH-SWE-001 | (todos los cursos de Backend) | Obligatorio |
| 2 | PATH-SWE-002 | (todos los cursos de Frontend) | Obligatorio |
| 3 | SWE-FUL-001 | Microservicios | Obligatorio |
| 4 | SWE-FUL-002 | Desarrollo full-stack | Obligatorio |
| 5 | SWE-FUL-003 | Arquitectura de software | Obligatorio |
| 6 | SWE-FUL-004 | Diseño de sistemas | Recomendado |
| 7 | SWE-DEV-004 | DevOps | Obligatorio |

**Reglas de progreso:** Se requiere completar las rutas de Backend y Frontend antes de iniciar los cursos full-stack.

---

### Ruta 8 — Ciberseguridad General

| Campo | Valor |
|-------|-------|
| ID | PATH-SEC-001 |
| Nombre | Ciberseguridad General |
| Facultad | SEC |
| Nivel | L1-L3 |
| Duración | 36-44 semanas |
| Público | Personas interesadas en seguridad de redes, sistemas e infraestructura |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | CSC-FOU-001 | Introducción a la computación | Obligatorio |
| 2 | CSC-NET-001 | Redes informáticas | Obligatorio |
| 3 | CSC-OPS-001 | Sistemas operativos | Obligatorio |
| 4 | SEC-GEN-001 | Fundamentos de ciberseguridad | Obligatorio |
| 5 | SEC-GEN-002 | Redes para ciberseguridad | Obligatorio |
| 6 | SEC-GEN-003 | Linux para seguridad | Obligatorio |
| 7 | SEC-GEN-004 | Criptografía | Obligatorio |
| 8 | SEC-GEN-005 | Seguridad de sistemas operativos | Obligatorio |
| 9 | SEC-GEN-006 | Seguridad de redes | Obligatorio |
| 10 | SEC-GEN-016 | Gestión de riesgos | Obligatorio |
| 11 | SEC-GEN-017 | Gobierno y cumplimiento | Obligatorio |
| 12 | SEC-GEN-011 | SOC y Blue Team | Obligatorio |
| 13 | SEC-GEN-013 | Respuesta a incidentes | Obligatorio |
| 14 | SEC-GEN-014 | Cloud Security | Recomendado |
| 15 | SEC-GEN-015 | DevSecOps | Recomendado |

**Nota:** SEC-GEN-001 (Ciberseguridad del ZIP actual) se mantiene como curso de referencia.

---

### Ruta 9 — Seguridad de Aplicaciones (AppSec)

| Campo | Valor |
|-------|-------|
| ID | PATH-SEC-002 |
| Nombre | Seguridad de Aplicaciones (AppSec) |
| Facultad | SEC |
| Nivel | L2-L3 |
| Duración | 28-36 semanas |
| Público | Desarrolladores y especialistas en seguridad de software |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | CSC-PRO-003 | Programación con Python | Obligatorio |
| 2 | SWE-FRO-002 | HTML y CSS | Obligatorio |
| 3 | SWE-FRO-003 | JavaScript moderno | Obligatorio |
| 4 | SWE-BAC-004 | APIs REST | Obligatorio |
| 5 | SEC-APP-001 | Seguridad de aplicaciones web | Obligatorio |
| 6 | SEC-APP-002 | OWASP y vulnerabilidades | Obligatorio |
| 7 | SEC-APP-003 | Seguridad de APIs | Obligatorio |
| 8 | SEC-APP-004 | Secure coding | Obligatorio |
| 9 | SEC-APP-005 | Auditoría de aplicaciones | Obligatorio |
| 10 | SWE-TST-001 | Testing de software | Recomendado |

**Nota:** SEC-APP-001 (Seguridad web del ZIP actual) se mantiene como curso de referencia.

**Diferenciación clave:** Esta ruta se enfoca en vulnerabilidades de software, AppSec, secure coding y auditoría de aplicaciones. La Ruta 8 (Ciberseguridad General) se enfoca en redes, sistemas, infraestructura, operaciones defensivas y gestión de riesgos.

---

### Ruta 10 — Física e Ingeniería

| Campo | Valor |
|-------|-------|
| ID | PATH-PHY-001 |
| Nombre | Física e Ingeniería |
| Facultad | PHY / ENG |
| Nivel | L0-L3 |
| Duración | 44-52 semanas |
| Público | Personas interesadas en física aplicada e ingeniería |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | MAT-ALG-001 | Álgebra elemental | Obligatorio |
| 2 | MAT-CAL-001 | Cálculo diferencial | Obligatorio |
| 3 | MAT-CAL-002 | Cálculo integral | Obligatorio |
| 4 | PHY-001 | Física desde cero | Obligatorio |
| 5 | PHY-002 | Mecánica clásica | Obligatorio |
| 6 | PHY-003 | Cinemática y dinámica | Obligatorio |
| 7 | PHY-005 | Termodinámica | Obligatorio |
| 8 | PHY-006 | Electromagnetismo | Obligatorio |
| 9 | ENG-002 | Circuitos eléctricos | Obligatorio |
| 10 | ENG-003 | Electrónica | Obligatorio |
| 11 | ENG-004 | Señales y sistemas | Recomendado |
| 12 | ENG-ROB-001 | Robótica | Recomendado |

---

### Ruta 11 — Negocios y Emprendimiento

| Campo | Valor |
|-------|-------|
| ID | PATH-BUS-001 |
| Nombre | Negocios y Emprendimiento |
| Facultad | BUS |
| Nivel | L1-L3 |
| Duración | 36-44 semanas |
| Público | Personas que quieren crear o gestionar empresas |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | BUS-ECO-001 | Fundamentos de economía | Obligatorio |
| 2 | BUS-ACC-001 | Contabilidad desde cero | Obligatorio |
| 3 | BUS-ACC-002 | Contabilidad financiera | Obligatorio |
| 4 | BUS-ADM-001 | Administración de empresas | Obligatorio |
| 5 | BUS-FIN-001 | Finanzas personales | Obligatorio |
| 6 | BUS-FIN-002 | Finanzas empresariales | Obligatorio |
| 7 | BUS-MKT-001 | Marketing | Obligatorio |
| 8 | BUS-MKT-002 | Marketing digital | Obligatorio |
| 9 | BUS-SAL-001 | Ventas profesionales | Obligatorio |
| 10 | BUS-SAL-002 | Negociación | Obligatorio |
| 11 | BUS-PRO-001 | Emprendimiento | Obligatorio |
| 12 | BUS-PRO-002 | Modelos de negocio | Obligatorio |
| 13 | BUS-PRO-003 | Lean Startup | Obligatorio |
| 14 | BUS-PRO-004 | Gestión de productos | Recomendado |
| 15 | BUS-OPS-003 | Gestión de proyectos | Recomendado |

---

### Ruta 12 — Diseño y Creatividad

| Campo | Valor |
|-------|-------|
| ID | PATH-DES-001 |
| Nombre | Diseño y Creatividad |
| Facultad | DES |
| Nivel | L0-L2 |
| Duración | 32-40 semanas |
| Público | Personas interesadas en diseño gráfico, UI/UX y producto |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | DES-001 | Fundamentos del diseño | Obligatorio |
| 2 | DES-002 | Teoría del color | Obligatorio |
| 3 | DES-003 | Tipografía | Obligatorio |
| 4 | DES-004 | Diseño gráfico | Obligatorio |
| 5 | DES-006 | Diseño de identidad visual | Obligatorio |
| 6 | DES-007 | Diseño web | Obligatorio |
| 7 | DES-008 | UI/UX | Obligatorio |
| 8 | DES-009 | Diseño de interfaces | Obligatorio |
| 9 | DES-010 | Figma | Obligatorio |
| 10 | DES-011 | Investigación de usuarios | Obligatorio |
| 11 | DES-012 | Diseño de productos | Obligatorio |
| 12 | DES-013 | Diseño de sistemas | Recomendado |
| 13 | DES-014 | Diseño accesible | Recomendado |

---

### Ruta 13 — Idiomas y Comunicación

| Campo | Valor |
|-------|-------|
| ID | PATH-LNG-001 |
| Nombre | Idiomas y Comunicación |
| Facultad | LNG |
| Nivel | L0-L3 |
| Duración | 40-60 semanas (por idioma) |
| Público | Personas que quieren aprender idiomas y comunicación |

**Bloques (Inglés como ejemplo):**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | LNG-ENG-001 | Inglés A1 | Obligatorio |
| 2 | LNG-ENG-002 | Inglés A2 | Obligatorio |
| 3 | LNG-ENG-003 | Inglés B1 | Obligatorio |
| 4 | LNG-ENG-004 | Inglés B2 | Obligatorio |
| 5 | LNG-ENG-005 | Inglés C1 | Obligatorio |
| 6 | LNG-ENG-006 | Inglés C2 | Obligatorio |
| 7 | LNG-ENG-007 | Inglés técnico | Recomendado |
| 8 | LNG-COM-001 | Comunicación oral | Obligatorio |
| 9 | LNG-COM-002 | Oratoria | Obligatorio |
| 10 | LNG-COM-005 | Argumentación | Obligatorio |
| 11 | LNG-COM-006 | Debate | Recomendado |

**Nota:** Se puede replicar esta estructura para portugués, francés, alemán, italiano y chino mandarín.

---

### Ruta 14 — Salud y Rendimiento

| Campo | Valor |
|-------|-------|
| ID | PATH-HLT-001 |
| Nombre | Salud y Rendimiento |
| Facultad | HLT |
| Nivel | L1-L3 |
| Duración | 36-44 semanas |
| Público | Personas interesadas en anatomía, fisiología, nutrición y entrenamiento |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | BIO-001 | Biología celular | Recomendado |
| 2 | HLT-001 | Anatomía humana | Obligatorio |
| 3 | HLT-002 | Fisiología humana | Obligatorio |
| 4 | HLT-003 | Biomecánica | Obligatorio |
| 5 | HLT-004 | Fisiología del ejercicio | Obligatorio |
| 6 | HLT-005 | Nutrición humana | Obligatorio |
| 7 | HLT-007 | Ciencias del entrenamiento | Obligatorio |
| 8 | HLT-008 | Hipertrofia muscular | Obligatorio |
| 9 | HLT-009 | Fuerza y potencia | Obligatorio |
| 10 | HLT-010 | Resistencia cardiovascular | Obligatorio |
| 11 | HLT-011 | Movilidad y flexibilidad | Obligatorio |
| 12 | HLT-012 | Recuperación | Obligatorio |
| 13 | HLT-013 | Sueño | Obligatorio |
| 14 | HLT-014 | Psicología deportiva | Recomendado |

**Nota:** Los cursos de salud son educativos, con bibliografía científica y límites claros respecto del diagnóstico y tratamiento profesional.

---

### Ruta 15 — Humanidades y Ciencias Sociales

| Campo | Valor |
|-------|-------|
| ID | PATH-HSS-001 |
| Nombre | Humanidades y Ciencias Sociales |
| Facultad | HSS / HUM |
| Nivel | L0-L3 |
| Duración | 40-48 semanas |
| Público | Personas interesadas en filosofía, historia, psicología y sociedad |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | HUM-001 | Introducción a la filosofía | Obligatorio |
| 2 | HUM-002 | Historia de la filosofía | Obligatorio |
| 3 | HUM-004 | Epistemología | Obligatorio |
| 4 | HUM-005 | Ética | Obligatorio |
| 5 | HUM-007 | Lógica formal | Obligatorio |
| 6 | HUM-008 | Pensamiento crítico | Obligatorio |
| 7 | HUM-009 | Historia universal | Obligatorio |
| 8 | HSS-PSY-001 | Introducción a la psicología | Obligatorio |
| 9 | HSS-PSY-002 | Psicología cognitiva | Obligatorio |
| 10 | HSS-PSY-005 | Psicología social | Obligatorio |
| 11 | HSS-SOC-001 | Sociología | Obligatorio |
| 12 | HSS-POL-001 | Ciencia política | Recomendado |
| 13 | HUM-010 | Historia de la ciencia | Recomendado |
| 14 | HUM-006 | Ética aplicada a IA | Recomendado |

---

### Ruta 16 — Aprendizaje y Desarrollo Profesional

| Campo | Valor |
|-------|-------|
| ID | PATH-LRN-001 |
| Nombre | Aprendizaje y Desarrollo Profesional |
| Facultad | LRN |
| Nivel | L0-L2 |
| Duración | 24-30 semanas |
| Público | Cualquier persona que quiera aprender a aprender |

**Bloques:**

| Orden | ID Curso | Curso | Tipo |
|-------|----------|-------|------|
| 1 | LRN-001 | Aprender a aprender | Obligatorio |
| 2 | LRN-002 | Memoria y aprendizaje | Obligatorio |
| 3 | LRN-003 | Técnicas de estudio | Obligatorio |
| 4 | LRN-004 | Metacognición | Obligatorio |
| 5 | LRN-009 | Gestión del tiempo | Obligatorio |
| 6 | LRN-010 | Organización personal | Obligatorio |
| 7 | LRN-005 | Investigación científica | Obligatorio |
| 8 | LRN-006 | Lectura académica | Obligatorio |
| 9 | LRN-007 | Gestión del conocimiento | Obligatorio |
| 10 | LRN-008 | Escritura de investigaciones | Obligatorio |
| 11 | LRN-011 | Pensamiento sistémico | Recomendado |
| 12 | LRN-012 | Resolución de problemas | Recomendado |
| 13 | LRN-013 | Toma de decisiones | Recomendado |
| 14 | LRN-014 | Liderazgo | Recomendado |
| 15 | LRN-016 | Desarrollo profesional | Obligatorio |
| 16 | LRN-017 | Construcción de portafolio | Obligatorio |

---

## 4. Reglas generales de rutas

1. **Un curso puede estar en múltiples rutas.** No se duplica.
2. **Los bloques son secuenciales.** Se recomienda completar un bloque antes de iniciar el siguiente.
3. **Evaluación diagnóstica opcional.** Al inicio de cada bloque, el estudiante puede rendir una evaluación para saltarse cursos que ya domina.
4. **Estado de dominio.** Para avanzar, se requiere estado `Dominado` en las lecciones obligatorias del bloque actual.
5. **Rutas personalizadas.** El estudiante puede crear su propia ruta seleccionando cursos de diferentes facultades.

---

## 5. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial de rutas de aprendizaje | Open Knowledge |
