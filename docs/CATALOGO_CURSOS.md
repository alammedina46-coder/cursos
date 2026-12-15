# CATALOGO_CURSOS.md
**Catálogo maestro de cursos de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Formato de identificadores

Cada curso sigue el formato: `FACULTAD-DEPARTAMENTO-NÚMERO`

Ejemplo: `MAT-ALG-001` = Facultad de Matemáticas → Departamento de Álgebra → Curso 001.

**Columnas de la tabla:**
| ID | Identificador permanente del curso. |
| Curso | Título oficial. |
| Departamento | Código del departamento académico. |
| Nivel | Profundidad académica (L0–L4). |
| Prerrequisitos | IDs de cursos requeridos (obligatorios) o recomendados. |
| Estado | `Existente` = curso actual del ZIP (pendiente de revalidación). `Nuevo` = curso propuesto para desarrollar. |

---

## 2. Facultad 1 — Matemáticas (MAT)

**Fundamento transversal para ciencias, ingeniería, computación, economía e investigación.**  
**Prioridad máxima.**

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| MAT-ALG-001 | Álgebra elemental | MAT-ALG | L0-L1 | Ninguno | Nuevo |
| MAT-ALG-002 | Ecuaciones y desigualdades | MAT-ALG | L0-L1 | MAT-ALG-001 | Nuevo |
| MAT-ALG-003 | Álgebra lineal | MAT-LIN | L1-L3 | MAT-ALG-002 | Nuevo |
| MAT-ALG-004 | Teoría de números | MAT-NUM | L2-L3 | MAT-ALG-002 | Nuevo |
| MAT-ALG-005 | Teoría de grafos | MAT-DIS | L2-L3 | MAT-ALG-002 | Nuevo |
| MAT-CAL-001 | Cálculo diferencial | MAT-CAL | L1-L2 | MAT-ALG-002 | Nuevo |
| MAT-CAL-002 | Cálculo integral | MAT-CAL | L1-L2 | MAT-CAL-001 | Nuevo |
| MAT-CAL-003 | Cálculo multivariable | MAT-CAL | L2-L3 | MAT-CAL-002 | Nuevo |
| MAT-CAL-004 | Análisis matemático avanzado | MAT-ANA | L3-L4 | MAT-CAL-003 | Nuevo |
| MAT-CAL-005 | Ecuaciones diferenciales | MAT-ECU | L2-L3 | MAT-CAL-002 | Nuevo |
| MAT-GEO-001 | Geometría plana y espacial | MAT-GEO | L0-L1 | MAT-ALG-001 | Nuevo |
| MAT-GEO-002 | Trigonometría | MAT-GEO | L0-L1 | MAT-ALG-001 | Nuevo |
| MAT-GEO-003 | Geometría analítica | MAT-GEO | L1-L2 | MAT-GEO-001, MAT-ALG-002 | Nuevo |
| MAT-STA-001 | Estadística descriptiva | MAT-STA | L1-L2 | MAT-ALG-002 | Nuevo |
| MAT-STA-002 | Estadística inferencial | MAT-STA | L2-L3 | MAT-STA-001, MAT-PRO-001 | Nuevo |
| MAT-PRO-001 | Probabilidad | MAT-PRO | L1-L2 | MAT-ALG-002 | Nuevo |
| MAT-PRO-002 | Procesos estocásticos | MAT-PRO | L3-L4 | MAT-PRO-001, MAT-STA-002 | Nuevo |
| MAT-DIS-001 | Matemática discreta | MAT-DIS | L1-L2 | MAT-ALG-001 | Nuevo |
| MAT-DIS-002 | Lógica matemática | MAT-DIS | L0-L1 | Ninguno | Nuevo |
| MAT-OPT-001 | Optimización matemática | MAT-OPT | L2-L3 | MAT-CAL-001, MAT-LIN-003 | Nuevo |
| MAT-OPT-002 | Métodos numéricos | MAT-OPT | L2-L3 | MAT-CAL-001, CSC-PRO-003 | Nuevo |
| MAT-OPT-003 | Matemática financiera | MAT-FIN | L1-L2 | MAT-ALG-002 | Nuevo |

> Nota: `MAT-001 Aritmética desde cero` se agregará como curso previo a `MAT-ALG-001` para cubrir el nivel L0 puro. Se numerará `MAT-ARI-001` en el departamento MAT-ARI.

---

## 3. Facultad 2 — Ciencias de la Computación (CSC)

**Comprender cómo funcionan las computadoras y cómo se construye el software.**

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| CSC-FOU-001 | Introducción a la computación | CSC-FOU | L0-L1 | Ninguno | Nuevo |
| CSC-FOU-002 | Pensamiento computacional | CSC-FOU | L0-L1 | CSC-FOU-001 | Nuevo |
| CSC-PRO-001 | Fundamentos de programación | CSC-PRO | L1 | CSC-FOU-001 (rec) | Nuevo |
| CSC-PRO-002 | Programación en C | CSC-PRO | L1-L2 | CSC-PRO-001 | Nuevo |
| CSC-PRO-003 | Programación con Python | CSC-PRO | L1-L2 | CSC-PRO-001 | Nuevo |
| CSC-PRO-004 | Programación en C++ | CSC-PRO | L1-L2 | CSC-PRO-002 | Nuevo |
| CSC-PRO-005 | Programación en Java | CSC-PRO | L1-L2 | CSC-PRO-001 | Nuevo |
| CSC-PRO-006 | Programación en JavaScript | CSC-PRO | L1-L2 | CSC-PRO-001 | Nuevo |
| CSC-PRO-007 | TypeScript | CSC-PRO | L1-L2 | CSC-PRO-006 | Nuevo |
| CSC-PRO-008 | Programación orientada a objetos | CSC-PRO | L2 | CSC-PRO-003 | Nuevo |
| CSC-PRO-009 | Programación funcional | CSC-PRO | L2 | CSC-PRO-003 | Nuevo |
| CSC-PRO-010 | Paradigmas de programación | CSC-PRO | L2-L3 | CSC-PRO-008, CSC-PRO-009 | Nuevo |
| CSC-DBS-001 | Bases de datos | CSC-DBS | L1-L2 | CSC-PRO-003 | Nuevo |
| CSC-DBS-002 | SQL para análisis | CSC-DBS | L1 | CSC-DBS-001 | Nuevo |
| CSC-NET-001 | Redes informáticas | CSC-NET | L1 | CSC-FOU-001 (rec) | Nuevo |
| CSC-NET-002 | Sistemas distribuidos | CSC-NET | L2-L3 | CSC-NET-001, CSC-OPS-001 | Nuevo |
| CSC-OPS-001 | Sistemas operativos | CSC-OPS | L1-L2 | CSC-FOU-001 | Nuevo |
| CSC-OPS-002 | Concurrencia y paralelismo | CSC-OPS | L2-L3 | CSC-OPS-001, CSC-PRO-003 | Nuevo |
| CSC-ARC-001 | Arquitectura de computadoras | CSC-ARC | L1-L2 | CSC-FOU-001 | Nuevo |
| CSC-ARC-002 | Compiladores e intérpretes | CSC-ARC | L2-L3 | CSC-PRO-002, CSC-ARC-001 | Nuevo |
| CSC-SWE-001 | Ingeniería de software | CSC-SWE | L2 | CSC-PRO-003 | Nuevo |
| CSC-SWE-002 | Patrones de diseño | CSC-SWE | L2 | CSC-PRO-008 | Nuevo |
| CSC-TST-001 | Teoría de la computación | CSC-TST | L2-L3 | MAT-DIS-001, CSC-PRO-001 | Nuevo |
| CSC-EMB-001 | Sistemas embebidos | CSC-EMB | L2 | CSC-PRO-002, CSC-OPS-001 | Nuevo |
| CSC-MOB-001 | Desarrollo móvil | CSC-MOB | L2 | CSC-PRO-006 | Nuevo |

---

## 4. Facultad 3 — Inteligencia Artificial (IAI)

**Desde los fundamentos matemáticos hasta el desarrollo e investigación de sistemas inteligentes.**  
**Prioridad máxima.**

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| IAI-FOU-001 | Introducción a la inteligencia artificial | IAI-FOU | L0-L1 | CSC-PRO-001 (rec) | Nuevo |
| IAI-FOU-002 | Historia y evolución de la IA | IAI-FOU | L0-L1 | Ninguno | Nuevo |
| IAI-ML-001 | Machine Learning | IAI-ML | L2-L4 | DAT-DS-001, MAT-LIN-003, MAT-CAL-001, MAT-PRO-001 | Nuevo |
| IAI-ML-002 | Aprendizaje supervisado | IAI-ML | L2-L3 | IAI-ML-001 | Nuevo |
| IAI-ML-003 | Aprendizaje no supervisado | IAI-ML | L2-L3 | IAI-ML-001 | Nuevo |
| IAI-ML-004 | Aprendizaje por refuerzo | IAI-ML | L3 | IAI-ML-001, MAT-OPT-001 | Nuevo |
| IAI-DL-001 | Deep Learning | IAI-DL | L3-L4 | IAI-ML-001, MAT-LIN-003 | Nuevo |
| IAI-DL-002 | Redes neuronales desde cero | IAI-DL | L2-L3 | MAT-LIN-003, CSC-PRO-003 | Nuevo |
| IAI-NLP-001 | Procesamiento del lenguaje natural | IAI-NLP | L3 | IAI-DL-001 | Nuevo |
| IAI-NLP-002 | Transformers | IAI-NLP | L3-L4 | IAI-DL-001, IAI-NLP-001 | Nuevo |
| IAI-CV-001 | Computer Vision | IAI-CV | L3 | IAI-DL-001 | Nuevo |
| IAI-GEN-001 | Modelos fundacionales y LLM | IAI-GEN | L3-L4 | IAI-DL-001, IAI-NLP-001 | Nuevo |
| IAI-GEN-002 | IA generativa | IAI-GEN | L3-L4 | IAI-GEN-001 | Nuevo |
| IAI-GEN-003 | Ingeniería de prompts | IAI-GEN | L1-L2 | IAI-FOU-001 | Nuevo |
| IAI-GEN-004 | RAG y recuperación de información | IAI-GEN | L2-L3 | IAI-GEN-001, CSC-DBS-001 | Nuevo |
| IAI-AGT-001 | Agentes inteligentes | IAI-AGT | L3 | IAI-ML-001, IAI-GEN-001 | Nuevo |
| IAI-AGT-002 | Agentes autónomos | IAI-AGT | L3-L4 | IAI-AGT-001 | Nuevo |
| IAI-AGT-003 | Sistemas multiagente | IAI-AGT | L3-L4 | IAI-AGT-002 | Nuevo |
| IAI-RES-001 | Fine-tuning de modelos | IAI-RES | L3 | IAI-GEN-001 | Nuevo |
| IAI-RES-002 | Evaluación de modelos de IA | IAI-RES | L3 | IAI-ML-001, MAT-STA-002 | Nuevo |
| IAI-RES-003 | MLOps | IAI-RES | L3 | IAI-ML-001, SWE-DEV-001 | Nuevo |
| IAI-RES-004 | IA multimodal | IAI-RES | L3-L4 | IAI-DL-001, IAI-NLP-001, IAI-CV-001 | Nuevo |
| IAI-RES-005 | Robótica inteligente | IAI-RES | L3 | IAI-DL-001, ENG-ROB-001 | Nuevo |
| IAI-RES-006 | IA explicable | IAI-RES | L3 | IAI-ML-001 | Nuevo |
| IAI-RES-007 | Seguridad y alineamiento de IA | IAI-RES | L3-L4 | IAI-FOU-001, SEC-GEN-001 | Nuevo |
| IAI-RES-008 | Investigación en inteligencia artificial | IAI-RES | L4 | IAI-RES-002, IAI-RES-003 | Nuevo |

---

## 5. Facultad 4 — Ciencia e Ingeniería de Datos (DAT)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| DAT-DS-001 | Fundamentos de ciencia de datos | DAT-DS | L1-L2 | CSC-PRO-003, MAT-STA-001 | Existente (ZIP) |
| DAT-DS-002 | Python para análisis de datos | DAT-DS | L1 | CSC-PRO-003 | Nuevo |
| DAT-DS-003 | NumPy | DAT-DS | L1 | CSC-PRO-003, MAT-LIN-003 (rec) | Nuevo |
| DAT-DS-004 | Pandas | DAT-DS | L1 | DAT-DS-002, DAT-DS-003 | Nuevo |
| DAT-DS-005 | Visualización de datos | DAT-DS | L1-L2 | DAT-DS-004 | Nuevo |
| DAT-DS-006 | Análisis exploratorio | DAT-DS | L2 | DAT-DS-005, MAT-STA-001 | Nuevo |
| DAT-DS-007 | Estadística aplicada | DAT-DS | L2 | MAT-STA-002 | Nuevo |
| DAT-DS-008 | SQL para análisis | DAT-DS | L1 | CSC-DBS-002 | Nuevo |
| DAT-DS-009 | Data Mining | DAT-DS | L2-L3 | DAT-DS-001, IAI-ML-001 (rec) | Nuevo |
| DAT-DE-001 | Ingeniería de datos | DAT-DE | L2 | CSC-DBS-001, CSC-PRO-003 | Nuevo |
| DAT-DE-002 | ETL y ELT | DAT-DE | L2 | DAT-DE-001 | Nuevo |
| DAT-DE-003 | Data Warehousing | DAT-DE | L2 | DAT-DE-001 | Nuevo |
| DAT-DE-004 | Big Data | DAT-DE | L3 | DAT-DE-002, CSC-NET-002 | Nuevo |
| DAT-DE-005 | Apache Spark | DAT-DE | L3 | DAT-DE-001, CSC-PRO-003 | Nuevo |
| DAT-DE-006 | Series temporales | DAT-DE | L3 | MAT-STA-002, DAT-DS-005 | Nuevo |
| DAT-BI-001 | Data Governance | DAT-BI | L2 | DAT-DE-001 | Nuevo |
| DAT-BI-002 | Business Intelligence | DAT-BI | L2 | DAT-DS-005, DAT-DS-006 | Nuevo |
| DAT-BI-003 | Storytelling con datos | DAT-BI | L1-L2 | DAT-DS-005 | Nuevo |
| DAT-BI-004 | Experimentación y análisis causal | DAT-BI | L3 | MAT-STA-002, DAT-DS-007 | Nuevo |

---

## 6. Facultad 5 — Ingeniería de Software (SWE)

**Esta facultad conserva los cursos de Frontend y Backend actuales.**

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| SWE-FRO-001 | Frontend | SWE-FRO | L2 | CSC-PRO-006 | Existente (ZIP) |
| SWE-FRO-002 | HTML y CSS | SWE-FRO | L0-L1 | Ninguno | Nuevo |
| SWE-FRO-003 | JavaScript moderno | SWE-FRO | L1 | CSC-PRO-006 | Nuevo |
| SWE-FRO-004 | React | SWE-FRO | L2 | SWE-FRO-003 | Nuevo |
| SWE-FRO-005 | Next.js | SWE-FRO | L2 | SWE-FRO-004 | Nuevo |
| SWE-FRO-006 | Desarrollo frontend avanzado | SWE-FRO | L3 | SWE-FRO-004 | Nuevo |
| SWE-BAC-001 | Backend | SWE-BAC | L2 | CSC-PRO-003 | Existente (ZIP) |
| SWE-BAC-002 | Node.js | SWE-BAC | L1-L2 | CSC-PRO-006 | Nuevo |
| SWE-BAC-003 | FastAPI | SWE-BAC | L1-L2 | CSC-PRO-003 | Nuevo |
| SWE-BAC-004 | APIs REST | SWE-BAC | L2 | SWE-BAC-002 o SWE-BAC-003 | Nuevo |
| SWE-BAC-005 | Desarrollo backend avanzado | SWE-BAC | L3 | SWE-BAC-004 | Nuevo |
| SWE-BAC-006 | GraphQL | SWE-BAC | L2 | SWE-BAC-004 | Nuevo |
| SWE-FUL-001 | Microservicios | SWE-FUL | L3 | SWE-BAC-004, SWE-FRO-004 | Nuevo |
| SWE-FUL-002 | Desarrollo full-stack | SWE-FUL | L3 | SWE-FRO-004, SWE-BAC-004 | Nuevo |
| SWE-FUL-003 | Arquitectura de software | SWE-ARC | L3 | SWE-FUL-001 | Nuevo |
| SWE-FUL-004 | Diseño de sistemas | SWE-ARC | L3 | SWE-FUL-002 | Nuevo |
| SWE-TST-001 | Testing de software | SWE-TST | L2 | CSC-PRO-003 | Nuevo |
| SWE-TST-002 | Git y GitHub | SWE-TST | L0-L1 | Ninguno | Nuevo |
| SWE-DEV-001 | Docker y contenedores | SWE-DEV | L2 | CSC-OPS-001 (rec) | Nuevo |
| SWE-DEV-002 | CI/CD | SWE-DEV | L2 | SWE-DEV-001, SWE-TST-001 | Nuevo |
| SWE-DEV-003 | Cloud Computing | SWE-DEV | L2-L3 | SWE-DEV-001, CSC-NET-001 | Nuevo |
| SWE-DEV-004 | DevOps | SWE-DEV | L3 | SWE-DEV-002, SWE-DEV-003 | Nuevo |
| SWE-DEV-005 | Observabilidad y monitoreo | SWE-DEV | L3 | SWE-DEV-004 | Nuevo |
| SWE-MOB-001 | Desarrollo de aplicaciones móviles | SWE-MOB | L2 | SWE-FRO-004, CSC-MOB-001 | Nuevo |
| SWE-GAM-001 | Desarrollo de videojuegos | SWE-GAM | L2 | CSC-PRO-003 | Nuevo |

---

## 7. Facultad 6 — Ciberseguridad (SEC)

**Ciberseguridad: seguridad de redes, sistemas, infraestructura, operaciones defensivas, incidentes y gestión de riesgos.**  
**Seguridad de aplicaciones (AppSec): vulnerabilidades de software, secure coding, APIs, auditoría.**

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| SEC-GEN-001 | Fundamentos de ciberseguridad | SEC-GEN | L1 | CSC-FOU-001 | Existente (ZIP) |
| SEC-GEN-002 | Redes para ciberseguridad | SEC-NET | L1-L2 | CSC-NET-001 | Nuevo |
| SEC-GEN-003 | Linux para seguridad | SEC-SYS | L1 | CSC-OPS-001 (rec) | Nuevo |
| SEC-GEN-004 | Criptografía | SEC-CRI | L2 | MAT-ALG-002, MAT-NUM-001 (rec) | Nuevo |
| SEC-GEN-005 | Seguridad de sistemas operativos | SEC-SYS | L2 | SEC-GEN-003, CSC-OPS-001 | Nuevo |
| SEC-GEN-006 | Seguridad de redes | SEC-NET | L2 | SEC-GEN-002 | Nuevo |
| SEC-GEN-007 | Ethical Hacking | SEC-OPS | L2-L3 | SEC-GEN-006 | Nuevo |
| SEC-GEN-008 | Pentesting | SEC-OPS | L3 | SEC-GEN-007 | Nuevo |
| SEC-GEN-009 | Análisis de malware | SEC-OPS | L3 | SEC-GEN-003, CSC-PRO-002 | Nuevo |
| SEC-GEN-010 | Forense digital | SEC-OPS | L3 | SEC-GEN-003 | Nuevo |
| SEC-GEN-011 | SOC y Blue Team | SEC-OPS | L2-L3 | SEC-GEN-006, SEC-GEN-010 | Nuevo |
| SEC-GEN-012 | Red Team | SEC-OPS | L3 | SEC-GEN-008 | Nuevo |
| SEC-GEN-013 | Respuesta a incidentes | SEC-OPS | L2-L3 | SEC-GEN-011 | Nuevo |
| SEC-GEN-014 | Cloud Security | SEC-CLD | L2-L3 | SWE-DEV-003, SEC-GEN-006 | Nuevo |
| SEC-GEN-015 | DevSecOps | SEC-DEV | L3 | SWE-DEV-004, SEC-GEN-009 | Nuevo |
| SEC-GEN-016 | Gestión de riesgos | SEC-GRC | L2 | SEC-GEN-001 | Nuevo |
| SEC-GEN-017 | Gobierno y cumplimiento | SEC-GRC | L2 | SEC-GEN-016 | Nuevo |
| SEC-APP-001 | Seguridad de aplicaciones web | SEC-APP | L2 | SWE-FRO-002, SWE-BAC-004 | Existente (ZIP) |
| SEC-APP-002 | OWASP y vulnerabilidades | SEC-APP | L2 | SEC-APP-001 | Nuevo |
| SEC-APP-003 | Seguridad de APIs | SEC-APP | L2 | SWE-BAC-004, SEC-APP-001 | Nuevo |
| SEC-APP-004 | Secure coding | SEC-APP | L2 | CSC-PRO-003 | Nuevo |
| SEC-APP-005 | Auditoría de aplicaciones | SEC-APP | L3 | SEC-APP-002, SEC-APP-003 | Nuevo |
| SEC-AI-001 | Seguridad de sistemas de IA | SEC-AI | L3 | IAI-ML-001, SEC-GEN-001 | Nuevo |

---

## 8. Facultad 7 — Física e Ingeniería (PHY / ENG)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| PHY-001 | Física desde cero | PHY | L0-L1 | MAT-ALG-001 (rec) | Nuevo |
| PHY-002 | Mecánica clásica | PHY | L1-L2 | PHY-001, MAT-CAL-001 | Nuevo |
| PHY-003 | Cinemática y dinámica | PHY | L1 | PHY-002 | Nuevo |
| PHY-004 | Trabajo y energía | PHY | L1 | PHY-002 | Nuevo |
| PHY-005 | Termodinámica | PHY | L2 | PHY-002, MAT-CAL-002 | Nuevo |
| PHY-006 | Electromagnetismo | PHY | L2 | PHY-002, MAT-CAL-002 | Nuevo |
| PHY-007 | Óptica | PHY | L2 | PHY-006 | Nuevo |
| PHY-008 | Ondas y acústica | PHY | L2 | PHY-002 | Nuevo |
| PHY-009 | Física moderna | PHY | L3 | PHY-005, PHY-006 | Nuevo |
| PHY-010 | Mecánica cuántica | PHY | L3-L4 | PHY-009, MAT-LIN-003 | Nuevo |
| ENG-001 | Ingeniería de materiales | ENG | L2 | PHY-002, CHM-001 | Nuevo |
| ENG-002 | Circuitos eléctricos | ENG | L1-L2 | PHY-006 | Nuevo |
| ENG-003 | Electrónica | ENG | L2 | ENG-002 | Nuevo |
| ENG-004 | Señales y sistemas | ENG | L2 | MAT-CAL-002, PHY-006 | Nuevo |
| ENG-005 | Control automático | ENG | L3 | ENG-004, MAT-OPT-001 | Nuevo |
| ENG-ROB-001 | Robótica | ENG-ROB | L3 | ENG-003, CSC-PRO-003, ENG-005 | Nuevo |
| ENG-006 | Automatización industrial | ENG | L3 | ENG-002, ENG-003 | Nuevo |
| ENG-007 | Internet de las cosas | ENG | L2 | CSC-NET-001, ENG-003 | Nuevo |
| ENG-008 | Sistemas de energía | ENG | L2 | PHY-005, ENG-002 | Nuevo |

---

## 9. Facultad 8 — Química y Ciencias Naturales (CHM / BIO)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| CHM-001 | Química general | CHM-GEN | L0-L1 | MAT-ALG-001 | Nuevo |
| CHM-002 | Química orgánica | CHM-ORG | L1-L2 | CHM-001 | Nuevo |
| CHM-003 | Química inorgánica | CHM-ORG | L1-L2 | CHM-001 | Nuevo |
| CHM-004 | Química analítica | CHM-ANA | L2 | CHM-001 | Nuevo |
| CHM-005 | Fisicoquímica | CHM-ANA | L3 | CHM-001, MAT-CAL-002, PHY-005 | Nuevo |
| CHM-006 | Bioquímica | CHM-BIO | L2 | CHM-002, BIO-002 | Nuevo |
| BIO-001 | Biología celular | BIO-CEL | L0-L1 | CHM-001 (rec) | Nuevo |
| BIO-002 | Genética | BIO-CEL | L1-L2 | BIO-001 | Nuevo |
| BIO-003 | Biología molecular | BIO-MOL | L2 | BIO-002, CHM-006 | Nuevo |
| BIO-004 | Microbiología | BIO-MIC | L2 | BIO-001 | Nuevo |
| BIO-005 | Ecología | BIO-ECO | L1-L2 | BIO-001 | Nuevo |
| BIO-006 | Evolución | BIO-ECO | L1-L2 | BIO-002 | Nuevo |
| BIO-007 | Neurociencia | BIO-NEU | L2-L3 | BIO-001, PHY-001 | Nuevo |
| CHM-007 | Ciencias ambientales | CHM-BIO | L1-L2 | CHM-001, BIO-005 | Nuevo |

---

## 10. Facultad 9 — Negocios y Economía (BUS)

**Conocimientos para crear, gestionar y escalar organizaciones.**

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| BUS-ADM-001 | Administración de empresas | BUS-ADM | L1 | Ninguno | Nuevo |
| BUS-ECO-001 | Fundamentos de economía | BUS-ECO | L0-L1 | Ninguno | Nuevo |
| BUS-ECO-002 | Microeconomía | BUS-ECO | L1-L2 | BUS-ECO-001 | Nuevo |
| BUS-ECO-003 | Macroeconomía | BUS-ECO | L1-L2 | BUS-ECO-001 | Nuevo |
| BUS-ACC-001 | Contabilidad desde cero | BUS-ACC | L0-L1 | Ninguno | Nuevo |
| BUS-ACC-002 | Contabilidad financiera | BUS-ACC | L1-L2 | BUS-ACC-001 | Nuevo |
| BUS-ACC-003 | Contabilidad de costos | BUS-ACC | L2 | BUS-ACC-002 | Nuevo |
| BUS-FIN-001 | Finanzas personales | BUS-FIN | L0-L1 | BUS-ACC-001 (rec) | Nuevo |
| BUS-FIN-002 | Finanzas empresariales | BUS-FIN | L1-L2 | BUS-ACC-002 | Nuevo |
| BUS-FIN-003 | Finanzas corporativas | BUS-FIN | L2-L3 | BUS-FIN-002 | Nuevo |
| BUS-FIN-004 | Análisis de inversiones | BUS-FIN | L3 | BUS-FIN-002, MAT-STA-001 | Nuevo |
| BUS-MKT-001 | Marketing | BUS-MKT | L1 | Ninguno | Nuevo |
| BUS-MKT-002 | Marketing digital | BUS-MKT | L2 | BUS-MKT-001 | Nuevo |
| BUS-SAL-001 | Ventas profesionales | BUS-SAL | L1 | Ninguno | Nuevo |
| BUS-SAL-002 | Negociación | BUS-SAL | L1 | Ninguno | Nuevo |
| BUS-SAL-003 | Copywriting | BUS-SAL | L1 | Ninguno | Nuevo |
| BUS-SAL-004 | Investigación de mercado | BUS-SAL | L2 | BUS-MKT-001, MAT-STA-001 | Nuevo |
| BUS-PRO-001 | Emprendimiento | BUS-PRO | L1-L2 | Ninguno | Nuevo |
| BUS-PRO-002 | Modelos de negocio | BUS-PRO | L1 | BUS-PRO-001 (rec) | Nuevo |
| BUS-PRO-003 | Lean Startup | BUS-PRO | L2 | BUS-PRO-001 | Nuevo |
| BUS-PRO-004 | Gestión de productos | BUS-PRO | L2 | BUS-PRO-001 | Nuevo |
| BUS-PRO-005 | Product Management | BUS-PRO | L2 | BUS-PRO-004 | Nuevo |
| BUS-PRO-006 | SaaS y negocios digitales | BUS-PRO | L2 | BUS-PRO-005 | Nuevo |
| BUS-PRO-007 | Estrategia empresarial | BUS-PRO | L3 | BUS-FIN-002, BUS-MKT-001 | Nuevo |
| BUS-OPS-001 | Gestión de operaciones | BUS-OPS | L2 | BUS-ADM-001 | Nuevo |
| BUS-OPS-002 | Recursos humanos | BUS-OPS | L1-L2 | BUS-ADM-001 | Nuevo |
| BUS-OPS-003 | Gestión de proyectos | BUS-OPS | L2 | BUS-ADM-001 | Nuevo |
| BUS-OPS-004 | Business Analytics | BUS-OPS | L3 | MAT-STA-002, DAT-DS-005 | Nuevo |

---

## 11. Facultad 10 — Diseño y Creatividad (DES)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| DES-001 | Fundamentos del diseño | DES-GRA | L0-L1 | Ninguno | Nuevo |
| DES-002 | Teoría del color | DES-GRA | L0-L1 | DES-001 | Nuevo |
| DES-003 | Tipografía | DES-GRA | L0-L1 | DES-001 | Nuevo |
| DES-004 | Diseño gráfico | DES-GRA | L1-L2 | DES-002, DES-003 | Nuevo |
| DES-005 | Diseño editorial | DES-GRA | L2 | DES-004 | Nuevo |
| DES-006 | Diseño de identidad visual | DES-GRA | L2 | DES-004 | Nuevo |
| DES-007 | Diseño web | DES-UI | L1-L2 | SWE-FRO-002 | Nuevo |
| DES-008 | UI/UX | DES-UI | L2 | DES-007, LRN-STU-001 (rec) | Nuevo |
| DES-009 | Diseño de interfaces | DES-UI | L2 | DES-008 | Nuevo |
| DES-010 | Figma | DES-UI | L1 | DES-008 | Nuevo |
| DES-011 | Investigación de usuarios | DES-PRD | L2 | DES-008 | Nuevo |
| DES-012 | Diseño de productos | DES-PRD | L2 | DES-011 | Nuevo |
| DES-013 | Diseño de sistemas | DES-PRD | L3 | DES-009, DES-012 | Nuevo |
| DES-014 | Diseño accesible | DES-ACC | L1-L2 | DES-008 | Nuevo |
| DES-015 | Fotografía | DES-FOT | L0-L1 | Ninguno | Nuevo |
| DES-016 | Ilustración | DES-FOT | L1 | DES-001 | Nuevo |
| DES-017 | Edición de video | DES-VID | L1 | Ninguno | Nuevo |
| DES-018 | Animación | DES-ANI | L1-L2 | DES-017 | Nuevo |
| DES-019 | Modelado 3D | DES-3D | L2 | DES-001 | Nuevo |

---

## 12. Facultad 11 — Idiomas y Comunicación (LNG)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| LNG-ESP-001 | Español: escritura y gramática | LNG-ESP | L0-L1 | Ninguno | Nuevo |
| LNG-ENG-001 | Inglés A1 | LNG-ENG | L0 | Ninguno | Nuevo |
| LNG-ENG-002 | Inglés A2 | LNG-ENG | L0-L1 | LNG-ENG-001 | Nuevo |
| LNG-ENG-003 | Inglés B1 | LNG-ENG | L1 | LNG-ENG-002 | Nuevo |
| LNG-ENG-004 | Inglés B2 | LNG-ENG | L1-L2 | LNG-ENG-003 | Nuevo |
| LNG-ENG-005 | Inglés C1 | LNG-ENG | L2 | LNG-ENG-004 | Nuevo |
| LNG-ENG-006 | Inglés C2 | LNG-ENG | L2-L3 | LNG-ENG-005 | Nuevo |
| LNG-ENG-007 | Inglés técnico | LNG-ENG | L1-L2 | LNG-ENG-003 | Nuevo |
| LNG-ENG-008 | Inglés académico | LNG-ENG | L2 | LNG-ENG-004 | Nuevo |
| LNG-ENG-009 | Inglés profesional | LNG-ENG | L2 | LNG-ENG-004 | Nuevo |
| LNG-POR-001 | Portugués | LNG-POR | L0-L1 | Ninguno | Nuevo |
| LNG-FRA-001 | Francés | LNG-FRA | L0-L1 | Ninguno | Nuevo |
| LNG-GER-001 | Alemán | LNG-GER | L0-L1 | Ninguno | Nuevo |
| LNG-ITA-001 | Italiano | LNG-ITA | L0-L1 | Ninguno | Nuevo |
| LNG-CHI-001 | Chino mandarín | LNG-CHI | L0-L1 | Ninguno | Nuevo |
| LNG-COM-001 | Comunicación oral | LNG-COM | L0-L1 | Ninguno | Nuevo |
| LNG-COM-002 | Oratoria | LNG-COM | L1 | LNG-COM-001 | Nuevo |
| LNG-COM-003 | Escritura académica | LNG-COM | L1-L2 | LNG-ESP-001 | Nuevo |
| LNG-COM-004 | Escritura profesional | LNG-COM | L1-L2 | LNG-ESP-001 | Nuevo |
| LNG-COM-005 | Argumentación | LNG-COM | L1 | LNG-COM-001 | Nuevo |
| LNG-COM-006 | Debate | LNG-COM | L2 | LNG-COM-005 | Nuevo |
| LNG-COM-007 | Negociación interpersonal | LNG-COM | L2 | LNG-COM-001, BUS-SAL-002 (rec) | Nuevo |

---

## 13. Facultad 12 — Salud y Rendimiento (HLT)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| HLT-001 | Anatomía humana | HLT-ANA | L0-L1 | BIO-001 (rec) | Nuevo |
| HLT-002 | Fisiología humana | HLT-FIS | L1 | HLT-001 | Nuevo |
| HLT-003 | Biomecánica | HLT-FIS | L2 | HLT-002, PHY-002 | Nuevo |
| HLT-004 | Fisiología del ejercicio | HLT-FIS | L2 | HLT-002 | Nuevo |
| HLT-005 | Nutrición humana | HLT-NUT | L1 | CHM-001 (rec) | Nuevo |
| HLT-006 | Bioquímica humana | HLT-NUT | L2 | HLT-005, CHM-006 | Nuevo |
| HLT-007 | Ciencias del entrenamiento | HLT-ENT | L2 | HLT-002, HLT-004 | Nuevo |
| HLT-008 | Hipertrofia muscular | HLT-ENT | L2 | HLT-007 | Nuevo |
| HLT-009 | Fuerza y potencia | HLT-ENT | L2 | HLT-007 | Nuevo |
| HLT-010 | Resistencia cardiovascular | HLT-ENT | L2 | HLT-007 | Nuevo |
| HLT-011 | Movilidad y flexibilidad | HLT-ENT | L1 | HLT-002 | Nuevo |
| HLT-012 | Recuperación | HLT-REC | L1 | HLT-007 | Nuevo |
| HLT-013 | Sueño | HLT-REC | L1 | HLT-002 | Nuevo |
| HLT-014 | Psicología deportiva | HLT-PSY | L2 | HLT-007 | Nuevo |
| HLT-015 | Medicina basada en evidencia | HLT-REC | L3 | MAT-STA-002, BIO-001 | Nuevo |
| HLT-016 | Neurofisiología | HLT-FIS | L3 | HLT-002, BIO-007 | Nuevo |

> Los cursos de salud son educativos, con bibliografía científica y límites claros respecto del diagnóstico y tratamiento profesional.

---

## 14. Facultad 13 — Psicología y Ciencias Sociales (HSS)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| HSS-PSY-001 | Introducción a la psicología | HSS-PSY | L0-L1 | Ninguno | Nuevo |
| HSS-PSY-002 | Psicología cognitiva | HSS-PSY | L1-L2 | HSS-PSY-001 | Nuevo |
| HSS-PSY-003 | Psicología del aprendizaje | HSS-PSY | L1-L2 | HSS-PSY-001 | Nuevo |
| HSS-PSY-004 | Neuropsicología | HSS-PSY | L2 | HSS-PSY-001, BIO-007 | Nuevo |
| HSS-PSY-005 | Psicología social | HSS-SOC | L1-L2 | HSS-PSY-001 | Nuevo |
| HSS-PSY-006 | Psicología organizacional | HSS-SOC | L2 | HSS-PSY-005 | Nuevo |
| HSS-SOC-001 | Sociología | HSS-SOC | L0-L1 | Ninguno | Nuevo |
| HSS-ANT-001 | Antropología | HSS-SOC | L0-L1 | Ninguno | Nuevo |
| HSS-POL-001 | Ciencia política | HSS-POL | L0-L1 | Ninguno | Nuevo |
| HSS-POL-002 | Relaciones internacionales | HSS-POL | L2 | HSS-POL-001 | Nuevo |
| HSS-COM-001 | Comunicación social | HSS-SOC | L1 | HSS-SOC-001 | Nuevo |
| HSS-EDU-001 | Educación y pedagogía | HSS-EDU | L1 | HSS-PSY-003 | Nuevo |
| HSS-EDU-002 | Investigación social | HSS-EDU | L2 | HSS-EDU-001, MAT-STA-001 | Nuevo |
| HSS-EDU-003 | Métodos cuantitativos y cualitativos | HSS-EDU | L2 | HSS-EDU-002 | Nuevo |

---

## 15. Facultad 14 — Filosofía, Historia y Humanidades (HSS)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| HUM-001 | Introducción a la filosofía | HUM-FIL | L0-L1 | Ninguno | Nuevo |
| HUM-002 | Historia de la filosofía | HUM-FIL | L1 | HUM-001 | Nuevo |
| HUM-003 | Filosofía de la ciencia | HUM-FIL | L2 | HUM-001 | Nuevo |
| HUM-004 | Epistemología | HUM-FIL | L2 | HUM-001 | Nuevo |
| HUM-005 | Ética | HUM-ETI | L1 | HUM-001 | Nuevo |
| HUM-006 | Ética aplicada a IA | HUM-ETI | L2-L3 | HUM-005, IAI-FOU-001 | Nuevo |
| HUM-007 | Lógica formal | HUM-LÓG | L0-L1 | MAT-DIS-002 (rec) | Nuevo |
| HUM-008 | Pensamiento crítico | HUM-LÓG | L1 | HUM-007 | Nuevo |
| HUM-009 | Historia universal | HUM-HIS | L0-L1 | Ninguno | Nuevo |
| HUM-010 | Historia de la ciencia | HUM-HIS | L1-L2 | HUM-009 | Nuevo |
| HUM-011 | Historia de la tecnología | HUM-HIS | L1-L2 | HUM-010 | Nuevo |
| HUM-012 | Historia económica | HUM-HIS | L2 | BUS-ECO-001 | Nuevo |
| HUM-013 | Historia del arte | HUM-ART | L1 | HUM-009 | Nuevo |
| HUM-014 | Literatura | HUM-LIT | L1 | LNG-ESP-001 | Nuevo |
| HUM-015 | Estética | HUM-ART | L2 | HUM-001, HUM-013 | Nuevo |
| HUM-016 | Religión y pensamiento comparado | HUM-FIL | L1-L2 | HUM-001 | Nuevo |

---

## 16. Facultad 15 — Aprendizaje y Desarrollo Profesional (LRN)

| ID | Curso | Departamento | Nivel | Prerrequisitos | Estado |
|----|-------|--------------|-------|----------------|--------|
| LRN-001 | Aprender a aprender | LRN-LRN | L0 | Ninguno | Nuevo |
| LRN-002 | Memoria y aprendizaje | LRN-LRN | L0-L1 | LRN-001 | Nuevo |
| LRN-003 | Técnicas de estudio | LRN-LRN | L0-L1 | LRN-001 | Nuevo |
| LRN-004 | Metacognición | LRN-LRN | L1 | LRN-002 | Nuevo |
| LRN-005 | Investigación científica | LRN-RES | L1-L2 | MAT-STA-001, HUM-004 | Nuevo |
| LRN-006 | Lectura académica | LRN-RES | L0-L1 | LNG-ESP-001 | Nuevo |
| LRN-007 | Gestión del conocimiento | LRN-PRO | L1 | LRN-003 | Nuevo |
| LRN-008 | Escritura de investigaciones | LRN-RES | L1-L2 | LRN-005, LNG-COM-003 | Nuevo |
| LRN-009 | Gestión del tiempo | LRN-PRO | L0-L1 | Ninguno | Nuevo |
| LRN-010 | Organización personal | LRN-PRO | L0-L1 | LRN-009 | Nuevo |
| LRN-011 | Pensamiento sistémico | LRN-PRO | L2 | HUM-008 | Nuevo |
| LRN-012 | Resolución de problemas | LRN-PRO | L1 | HUM-008 | Nuevo |
| LRN-013 | Toma de decisiones | LRN-PRO | L2 | LRN-012, MAT-STA-001 | Nuevo |
| LRN-014 | Liderazgo | LRN-PRO | L2 | BUS-ADM-001 | Nuevo |
| LRN-015 | Gestión de equipos | LRN-PRO | L2 | LRN-014 | Nuevo |
| LRN-016 | Desarrollo profesional | LRN-PRO | L2 | Ninguno | Nuevo |
| LRN-017 | Construcción de portafolio | LRN-PRO | L1 | Ninguno | Nuevo |

---

## 17. Resumen cuantitativo

| Facultad | Códigos | Cursos existentes (ZIP) | Cursos nuevos (propuestos) | Total |
|----------|---------|-------------------------|----------------------------|-------|
| MAT | MAT-ALG, MAT-CAL, MAT-LIN, MAT-STA, MAT-PRO, MAT-DIS, MAT-OPT, MAT-GEO, MAT-ANA, MAT-ECU, MAT-NUM, MAT-FIN, MAT-ARI | 0 | 24 | 24 |
| CSC | CSC-FOU, CSC-PRO, CSC-DBS, CSC-NET, CSC-OPS, CSC-ARC, CSC-SWE, CSC-TST, CSC-EMB, CSC-MOB | 0 | 26 | 26 |
| IAI | IAI-FOU, IAI-ML, IAI-DL, IAI-NLP, IAI-CV, IAI-GEN, IAI-AGT, IAI-RES | 0 | 29 | 29 |
| DAT | DAT-DS, DAT-DE, DAT-BI | 1 | 18 | 19 |
| SWE | SWE-FRO, SWE-BAC, SWE-FUL, SWE-ARC, SWE-TST, SWE-DEV, SWE-MOB, SWE-GAM | 2 | 23 | 25 |
| SEC | SEC-GEN, SEC-NET, SEC-SYS, SEC-CRI, SEC-OPS, SEC-CLD, SEC-DEV, SEC-GRC, SEC-APP, SEC-AI | 2 | 19 | 21 |
| PHY/ENG | PHY, ENG, ENG-ROB | 0 | 18 | 18 |
| CHM/BIO | CHM-GEN, CHM-ORG, CHM-ANA, CHM-BIO, BIO-CEL, BIO-MOL, BIO-MIC, BIO-ECO, BIO-NEU | 0 | 16 | 16 |
| BUS | BUS-ADM, BUS-ECO, BUS-ACC, BUS-FIN, BUS-MKT, BUS-SAL, BUS-PRO, BUS-OPS | 0 | 30 | 30 |
| DES | DES-GRA, DES-UI, DES-PRD, DES-ACC, DES-FOT, DES-VID, DES-ANI, DES-3D | 0 | 19 | 19 |
| LNG | LNG-ESP, LNG-ENG, LNG-POR, LNG-FRA, LNG-GER, LNG-ITA, LNG-CHI, LNG-COM | 0 | 27 | 27 |
| HLT | HLT-ANA, HLT-FIS, HLT-NUT, HLT-ENT, HLT-REC, HLT-PSY | 0 | 16 | 16 |
| HSS/Psico | HSS-PSY, HSS-SOC, HSS-POL, HSS-EDU | 0 | 14 | 14 |
| HSS/Hum | HUM-FIL, HUM-ETI, HUM-LÓG, HUM-HIS, HUM-ART, HUM-LIT | 0 | 16 | 16 |
| LRN | LRN-LRN, LRN-RES, LRN-PRO | 0 | 17 | 17 |
| **TOTAL** | — | **5** | **324** | **329** |

---

## 18. Notas sobre departamentos nuevos

Algunos departamentos no aparecían en `ACADEMIC_ARCHITECTURE.md` pero son necesarios para el catálogo. Se agregan aquí como departamentos válidos:

- MAT-ARI: Aritmética
- MAT-GEO: Geometría
- MAT-ANA: Análisis matemático
- MAT-ECU: Ecuaciones diferenciales
- MAT-NUM: Teoría de números / Métodos numéricos
- MAT-FIN: Matemática financiera
- CSC-ARC: Arquitectura de computadoras
- CSC-SWE: Ingeniería de software
- CSC-TST: Teoría de la computación
- CSC-EMB: Sistemas embebidos
- CSC-MOB: Desarrollo móvil
- SEC-CRI: Criptografía
- SEC-CLD: Cloud Security
- SEC-DEV: DevSecOps
- SEC-GRC: Gobierno, Riesgo y Cumplimiento
- SEC-AI: Seguridad de IA
- ENG-ROB: Robótica
- CHM-BIO: Bioquímica / Ciencias ambientales
- HSS-POL: Ciencia política
- HSS-COM: Comunicación social
- HSS-EDU: Educación
- HUM-FIL: Filosofía
- HUM-ETI: Ética
- HUM-LÓG: Lógica formal
- HUM-HIS: Historia
- HUM-ART: Arte
- HUM-LIT: Literatura
- LRN-LRN: Aprendizaje
- LRN-RES: Investigación
- LRN-PRO: Desarrollo profesional

Estos departamentos deberán incorporarse a `ACADEMIC_ARCHITECTURE.md` en la próxima revisión.

---

## 19. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del catálogo maestro | Open Knowledge |
