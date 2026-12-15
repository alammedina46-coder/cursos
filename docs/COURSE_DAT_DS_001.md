# COURSE_DAT_DS_001.md
**Ficha académica y contenido del curso: Ciencia de Datos (Migración del curso existente)**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | DAT-DS-001 |
| **slug** | ciencia-datos |
| **title** | Curso Completo de Ciencia de Datos |
| **faculty_id** | DAT |
| **department_id** | DAT-DS |
| **description** | Toda la ciencia de datos: herramientas, fundamentos de Python, NumPy, pandas, visualización, estadística, SQL, machine learning con scikit-learn, producción de modelos y proyectos de portafolio con datos reales. |
| **academic_level** | L1-L2 |
| **depth_levels** | ["L1", "L2"] |
| **audience** | ["beginners", "data-analysts", "data-scientists"] |
| **estimated_duration** | 16-20 semanas (120-160 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| CSC-PRO-003 | required | Se requiere dominio de Python para usar pandas, NumPy y scikit-learn. |
| MAT-STA-001 | required | Se requiere estadística descriptiva para entender inferencia y análisis de datos. |

### Objetivos de aprendizaje

1. Configurar entornos de ciencia de datos (Python, conda, Jupyter, VS Code).
2. Programar en Python moderno (tipos, estructuras, funciones, comprehensions, PEP 8).
3. Manipular datos numéricos con NumPy (arrays, álgebra lineal, broadcasting).
4. Limpiar y transformar datos con pandas (DataFrames, groupby, merge, pipelines).
5. Visualizar datos con Matplotlib, Seaborn y Plotly (EDA, storytelling).
6. Aplicar estadística descriptiva e inferencial (distribuciones, intervalos, p-values).
7. Consultar bases de datos con SQL (joins, agregaciones, ventanas, CTEs).
8. Entrenar modelos de machine learning (regresión, clasificación, clustering, ensembles).
9. Desplegar modelos con FastAPI y Streamlit/Hugging Face.
10. Construir proyectos de portafolio con datos reales.

### Competencias

- Limpiar, transformar y analizar datasets con Python y pandas.
- Realizar análisis exploratorio y storytelling con datos.
- Aplicar técnicas de machine learning supervisado y no supervisado.
- Consultar y modelar datos con SQL y bases de datos.
- Desplegar modelos de ML en producción con APIs.
- Comunicar hallazgos de datos mediante visualizaciones y dashboards.

### Módulos

10 módulos + proyectos para portafolio (ver sección 2).

### Evaluaciones

- Diagnóstica (al inicio del curso).
- Formativa (al final de cada módulo).
- Práctica (ejercicios en cada lección).
- Integradora (proyectos de portafolio con datos reales).
- Final (examen de dominio de ciencia de datos).

### Proyecto final

**"Modelo predictivo en producción"**: El estudiante construye un modelo de machine learning desde la limpieza de datos hasta el despliegue con FastAPI, incluye dashboard interactivo y documentación del modelo.

### Bibliografía

- McKinney, W. (2022). *Python for Data Analysis*. O'Reilly.
- VanderPlas, J. (2016). *Python Data Science Handbook*. O'Reilly.
- Géron, A. (2019). *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*. O'Reilly.
- Wickham, H. & Grolemund, G. (2016). *R for Data Science*. O'Reilly. (referencia de tidy data)
- Scikit-learn documentation. https://scikit-learn.org/stable/

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M00 | DAT-DS-001-M00 | Herramientas esenciales | Python, entornos, terminal, Git, Jupyter, VS Code, Conda, datasets, CLI | L001-L008 |
| M01 | DAT-DS-001-M01 | Fundamentos de Python | Sintaxis, estructuras de datos, flujo, funciones, comprehensions, módulos, PEP 8 | L009-L014 |
| M02 | DAT-DS-001-M02 | NumPy | Arrays, indexado, álgebra lineal, broadcasting, carga/guardado | L015-L019 |
| M03 | DAT-DS-001-M03 | pandas | Series/DataFrames, lectura/escritura, limpieza, transformacion, fechas, tidy data, pipelines | L020-L026 |
| M04 | DAT-DS-001-M04 | Visualización | Matplotlib, tipos de gráficos, Seaborn, EDA, storytelling con Plotly | L027-L031 |
| M05 | DAT-DS-001-M05 | Estadística y probabilidad | Descriptiva, distribuciones, normal/muestreo, inferencia, correlación | L032-L036 |
| M06 | DAT-DS-001-M06 | SQL y bases de datos | Joins, SQL avanzado, pandas-SQL, NoSQL, esquemas warehouse | L037-L041 |
| M07 | DAT-DS-001-M07 | Machine Learning | Fundamentos, regresión, clasificación, métricas, ensembles, feature engineering | L042-L047 |
| M08 | DAT-DS-001-M08 | Técnicas avanzadas | Clustering/PCA, series temporales, NLP, deep learning | L048-L051 |
| M09 | DAT-DS-001-M09 | Producción y trabajo real | Pipelines, FastAPI modelo, deploy, equipo real, entrevistas | L052-L056 |
| MP | DAT-DS-001-MP | Proyectos para tu portafolio | 7 proyectos guiados de portafolio | P1-P7 |

Total: 56 lecciones + 7 proyectos.

### Descripción de módulos y lecciones

**M00 · Herramientas esenciales (L001-L008)**
- L001: Python y entornos virtuales.
- L002: El terminal y los scripts de Python.
- L003: Git y GitHub para proyectos de datos.
- L004: Jupyter Notebooks y JupyterLab.
- L005: VS Code y extensiones para Python.
- L006: Conda, requirements y dependencias.
- L007: Datasets y fuentes de datos.
- L008: Herramientas de línea de comandos para datos.

**M01 · Fundamentos de Python (L009-L014)**
- L009: Sintaxis, tipos y variables.
- L010: Listas, tuplas, diccionarios y sets.
- L011: Control de flujo y funciones.
- L012: Comprehensions, generadores y lambdas.
- L013: Módulos, paquetes y manejo de errores.
- L014: PEP 8, type hints y docstrings.

**M02 · NumPy (L015-L019)**
- L015: Introducción a NumPy: arrays.
- L016: Indexado, slicing y operaciones vectorizadas.
- L017: Álgebra lineal y estadística con NumPy.
- L018: Broadcasting y rendimiento.
- L019: Carga y guardado de archivos con NumPy.

**M03 · pandas (L020-L026)**
- L020: Series y DataFrames.
- L021: Leer y escribir datos.
- L022: Limpieza de datos.
- L023: groupby, merge y pivot.
- L024: Datos con fechas y series temporales.
- L025: Tidy data y reshape.
- L026: Pipelines de limpieza reutilizables.

**M04 · Visualización (L027-L031)**
- L027: Matplotlib: fundamentos.
- L028: Tipos de gráficos.
- L029: Seaborn: gráficos estadísticos.
- L030: Visualización exploratoria (EDA).
- L031: Storytelling con datos y Plotly.

**M05 · Estadística y probabilidad (L032-L036)**
- L032: Estadística descriptiva.
- L033: Probabilidad y distribuciones.
- L034: Distribución normal y muestreo.
- L035: Inferencia: intervalos de confianza y p-values.
- L036: Correlación y análisis exploratorio.

**M06 · SQL y bases de datos (L037-L041)**
- L037: SQL: consultas y joins.
- L038: SQL avanzado: agregaciones, ventanas y CTEs.
- L039: De pandas a SQL y viceversa.
- L040: NoSQL y almacenes de datos.
- L041: Modelado de datos y data warehouse.

**M07 · Machine Learning (L042-L047)**
- L042: Fundamentos de machine learning.
- L043: Regresión lineal y regularización.
- L044: Clasificación: logística, árboles y KNN.
- L045: Métricas y validación cruzada.
- L046: Ensamble: Random Forest y Gradient Boosting.
- L047: Feature engineering y preprocessing.

**M08 · Técnicas avanzadas (L048-L051)**
- L048: Clustering y reducción de dimensionalidad.
- L049: Series temporales y forecasting.
- L050: Procesamiento de texto y NLP.
- L051: Deep learning introductorio.

**M09 · Producción y trabajo real (L052-L056)**
- L052: Pipelines y versionado de modelos.
- L053: Servir un modelo con FastAPI.
- L054: Despliegue: Streamlit, Hugging Face y cloud.
- L055: Cómo se trabaja en un equipo real de datos.
- L056: Entrevistas técnicas y casos de negocio.

**MP · Proyectos para tu portafolio (P1-P7)**
- P1: Análisis exploratorio de un dataset.
- P2: Limpieza de datos.
- P3: Dashboard interactivo.
- P4: Análisis de negocio con SQL y pandas.
- P5: Modelo predictivo.
- P6: Modelo en producción con FastAPI.
- P7: Cómo presentar tu portafolio de datos.

---

## 3. Estados de progreso del estudiante

| Estado | Significado |
|--------|-------------|
| No iniciado | El estudiante no ha accedido a la lección. |
| En curso | El estudiante está estudiando la lección. |
| Practicado | El estudiante completó ejercicios o práctica. |
| Dominado | El estudiante aprobó la evaluación de la lección. |

Regla: completar una lección o marcarla como "vista" no equivale a dominarla. El estado `Dominado` solo se alcanza tras aprobar la evaluación correspondiente.

---

## 4. Checklist de publicación (13 ítems)

| # | Ítem | Estado |
|---|------|--------|
| 1 | Tiene objetivos de aprendizaje medibles. | Pendiente |
| 2 | Tiene prerrequisitos correctamente definidos. | Pendiente |
| 3 | La secuencia pedagógica es coherente. | Pendiente |
| 4 | No presupone conocimientos no enseñados. | Pendiente |
| 5 | Las explicaciones son completas y correctas. | Pendiente |
| 6 | Los ejemplos están verificados. | Pendiente |
| 7 | Los ejercicios tienen soluciones o criterios de corrección. | Pendiente |
| 8 | Las evaluaciones miden los objetivos del curso. | Pendiente |
| 9 | Tiene un proyecto o aplicación integradora cuando corresponde. | Cumplido (7 proyectos) |
| 10 | Tiene fuentes bibliográficas verificables. | Cumplido |
| 11 | Tiene revisión de actualidad cuando corresponde. | Pendiente |
| 12 | Tiene revisión de accesibilidad y legibilidad. | Pendiente |
| 13 | Tiene versión y responsable de revisión. | Pendiente (version 1.0.0, reviewer pendiente) |

**Estado general:** Revisión pendiente (2/13 cumplidos).

---

## 5. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Ficha académica creada por migración del curso existente del ZIP. | Open Knowledge |

---
*Nota: Este curso existe previamente en `programacion/ciencia-datos/` con su `config.js`, lecciones HTML y proyectos. Esta ficha documenta su estructura académica para su registro en el esquema de BD y publicación.*
