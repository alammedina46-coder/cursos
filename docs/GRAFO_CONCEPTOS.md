# GRAFO_CONCEPTOS.md
**Grafo de conceptos de Open Knowledge**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Propósito

Definir el grafo de conocimientos separado de los prerrequisitos de curso. Permite búsquedas conceptuales, generación automática de rutas y recomendaciones de repaso.

**Tipos de relación entre conceptos:**
- `prerequisite`: Concepto A es necesario para entender concepto B.
- `application`: Concepto A se aplica en el dominio/concepto B.
- `related`: Conceptos afines o dependientes.
- `advanced`: Concepto B es una profundización avanzada de A.

---

## 2. Conceptos por área

### 2.1 Matemáticas

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Número natural | prerequisite | Entero | prerequisite |
| Entero | prerequisite | Número racional | prerequisite |
| Número racional | prerequisite | Número real | prerequisite |
| Suma | prerequisite | Multiplicación | prerequisite |
| Resta | prerequisite | División | prerequisite |
| Multiplicación | prerequisite | Potenciación | prerequisite |
| División | prerequisite | Fracción | prerequisite |
| Fracción | prerequisite | Decimal | prerequisite |
| Fracción | prerequisite | Porcentaje | prerequisite |
| Decimal | prerequisite | Porcentaje | prerequisite |
| Ecuación | prerequisite | Sistema de ecuaciones | prerequisite |
| Función | prerequisite | Límites | prerequisite |
| Límites | prerequisite | Derivada | prerequisite |
| Derivada | prerequisite | Integral | prerequisite |
| Derivada | prerequisite | Gradiente | prerequisite |
| Integral | prerequisite | Ecuación diferencial | prerequisite |
| Matriz | prerequisite | Determinante | prerequisite |
| Matriz | prerequisite | Espacio vectorial | prerequisite |
| Vector | prerequisite | Espacio vectorial | prerequisite |
| Espacio vectorial | prerequisite | Transformación lineal | prerequisite |
| Transformación lineal | prerequisite | Autovalor y autovector | prerequisite |
| Autovalor | prerequisite | Diagonalización | prerequisite |
| Probabilidad | prerequisite | Estadística descriptiva | prerequisite |
| Estadística descriptiva | prerequisite | Estadística inferencial | prerequisite |
| Derivada | prerequisite | Optimización | prerequisite |
| Álgebra lineal | prerequisite | Machine Learning | application |
| Cálculo | prerequisite | Machine Learning | application |
| Estadística | prerequisite | Machine Learning | application |
| Programación | prerequisite | Machine Learning | application |
| Gradiente | prerequisite | Gradiente descendente | prerequisite |
| Gradiente descendente | prerequisite | Redes neuronales | prerequisite |
| Redes neuronales | prerequisite | Deep Learning | prerequisite |
| Función de activación | prerequisite | Redes neuronales | prerequisite |
| Retropropagación | prerequisite | Entrenamiento de redes | prerequisite |
| Función de pérdida | prerequisite | Entrenamiento de redes | prerequisite |
| Optimizador | prerequisite | Entrenamiento de redes | prerequisite |
| Conjunto | prerequisite | Relación | prerequisite |
| Relación | prerequisite | Función | prerequisite |
| Lógica proposicional | prerequisite | Lógica de predicados | prerequisite |
| Lógica de predicados | prerequisite | Demonstración matemática | prerequisite |
| Grafo | prerequisite | Árbol | prerequisite |
| Árbol | prerequisite | Árbol binario de búsqueda | prerequisite |
| Complejidad computacional | prerequisite | Análisis de algoritmos | prerequisite |

### 2.2 Computación y Programación

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Variable | prerequisite | Tipo de dato | prerequisite |
| Tipo de dato | prerequisite | Operador | prerequisite |
| Operador | prerequisite | Expresión | prerequisite |
| Expresión | prerequisite | Sentencia | prerequisite |
| Sentencia | prerequisite | Estructura de control | prerequisite |
| Estructura de control | prerequisite | Condicional | prerequisite |
| Estructura de control | prerequisite | Bucle | prerequisite |
| Función | prerequisite | Parámetro | prerequisite |
| Función | prerequisite | Retorno | prerequisite |
| Función | prerequisite | Ámbito | prerequisite |
| Recursividad | prerequisite | Función | prerequisite |
| Lista | prerequisite | Colección | prerequisite |
| Tupla | prerequisite | Colección | prerequisite |
| Diccionario | prerequisite | Colección | prerequisite |
| Conjunto | prerequisite | Colección | prerequisite |
| Clase | prerequisite | Objeto | prerequisite |
| Objeto | prerequisite | Herencia | prerequisite |
| Herencia | prerequisite | Polimorfismo | prerequisite |
| Polimorfismo | prerequisite | Encapsulamiento | prerequisite |
| Archivo | prerequisite | Excepción | prerequisite |
| Puntero | prerequisite | Memoria | prerequisite |
| Memoria | prerequisite | Variable | prerequisite |
| Proceso | prerequisite | Hilo | prerequisite |
| Hilo | prerequisite | Sincronización | prerequisite |
| Sincronización | prerequisite | Semáforo | prerequisite |
| Semáforo | prerequisite | Deadlock | prerequisite |
| Algoritmo | prerequisite | Complejidad | prerequisite |
| Complejidad | prerequisite | Big O | prerequisite |
| Ordenación | prerequisite | Búsqueda | prerequisite |
| Grafo | prerequisite | Algoritmo de camino más corto | prerequisite |
| Árbol | prerequisite | Recorrido de árbol | prerequisite |
| Tabla hash | prerequisite | Índice de base de datos | prerequisite |
| Base de datos | prerequisite | Tabla | prerequisite |
| Tabla | prerequisite | Registro | prerequisite |
| Registro | prerequisite | Campo | prerequisite |
| SQL | prerequisite | Consulta | prerequisite |
| Consulta | prerequisite | JOIN | prerequisite |
| Transacción | prerequisite | ACID | prerequisite |
| Índice | prerequisite | Rendimiento de consulta | prerequisite |
| Protocolo | prerequisite | Red | prerequisite |
| TCP/IP | prerequisite | HTTP | prerequisite |
| DNS | prerequisite | Navegación web | prerequisite |
| DHCP | prerequisite | Configuración de red | prerequisite |
| Enrutamiento | prerequisite | Conmutación | prerequisite |
| Kernel | prerequisite | Llamada al sistema | prerequisite |
| Llamada al sistema | prerequisite | Proceso | prerequisite |
| Memoria virtual | prerequisite | Paginación | prerequisite |
| Memoria virtual | prerequisite | Segmento | prerequisite |
| Dispositivo | prerequisite | Controlador | prerequisite |
| Analizador léxico | prerequisite | Compilador | prerequisite |
| Analizador sintáctico | prerequisite | Compilador | prerequisite |
| Tabla de símbolos | prerequisite | Compilador | prerequisite |
| Código intermedio | prerequisite | Optimización de compilador | prerequisite |

### 2.3 Inteligencia Artificial

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Agente | prerequisite | Entorno | prerequisite |
| Entorno | prerequisite | Percepción | prerequisite |
| Percepción | prerequisite | Acción | prerequisite |
| Estado | prerequisite | Política | prerequisite |
| Política | prerequisite | Valor | prerequisite |
| Q-learning | prerequisite | Aprendizaje por refuerzo | prerequisite |
| Gradiente | prerequisite | Gradiente descendente | prerequisite |
| Retropropagación | prerequisite | Red neuronal | prerequisite |
| Pérdida | prerequisite | Entrenamiento | prerequisite |
| Optimizador | prerequisite | Entrenamiento | prerequisite |
| Época | prerequisite | Entrenamiento | prerequisite |
| Lote | prerequisite | Entrenamiento | prerequisite |
| Tasa de aprendizaje | prerequisite | Entrenamiento | prerequisite |
| Sobreajuste | prerequisite | Validación cruzada | prerequisite |
| Subajuste | prerequisite | Validación cruzada | prerequisite |
| Matriz de confusión | prerequisite | Precisión | prerequisite |
| Matriz de confusión | prerequisite | Recuento | prerequisite |
| Matriz de confusión | prerequisite | F1 | prerequisite |
| Perceptrón | prerequisite | Capa | prerequisite |
| Capa | prerequisite | Neurona | prerequisite |
| Neurona | prerequisite | Activación | prerequisite |
| Sigmoide | prerequisite | Activación | prerequisite |
| ReLU | prerequisite | Activación | prerequisite |
| Softmax | prerequisite | Activación | prerequisite |
| LSTM | prerequisite | Red neurálica recurrente | prerequisite |
| GRU | prerequisite | Red neurálica recurrente | prerequisite |
| Transformer | prerequisite | Atención | prerequisite |
| Atención | prerequisite | Autoatención | prerequisite |
| Embeddings | prerequisite | Tokenización | prerequisite |
| Tokenización | prerequisite | Modelo de lenguaje | prerequisite |
| Modelo de lenguaje | prerequisite | Fine-tuning | prerequisite |
| Fine-tuning | prerequisite | RAG | prerequisite |
| RAG | prerequisite | Base de datos vectorial | prerequisite |
| Agente autónomo | prerequisite | Multiagente | prerequisite |
| Seguridad de IA | prerequisite | Alineamiento de IA | prerequisite |
| Ética de IA | prerequisite | Seguridad de IA | related |

### 2.4 Ciencia de Datos

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Dato | prerequisite | Información | prerequisite |
| Información | prerequisite | Conocimiento | prerequisite |
| Conocimiento | prerequisite | Decisión | prerequisite |
| Análisis exploratorio | prerequisite | Visualización | prerequisite |
| Visualización | prerequisite | Storytelling con datos | prerequisite |
| Limpieza de datos | prerequisite | Análisis exploratorio | prerequisite |
| ETL | prerequisite | Data Warehousing | prerequisite |
| ELT | prerequisite | Data Warehousing | prerequisite |
| Data Warehousing | prerequisite | Business Intelligence | prerequisite |
| Data Governance | prerequisite | Calidad de datos | prerequisite |
| Calidad de datos | prerequisite | Data Governance | related |
| Serie temporal | prerequisite | Pronóstico | prerequisite |
| Experimento | prerequisite | Análisis causal | prerequisite |
| Minería de datos | prerequisite | Patrón | prerequisite |
| Patrón | prerequisite | Regla de asociación | prerequisite |

### 2.5 Ciberseguridad

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Confidencialidad | prerequisite | Integridad | related |
| Integridad | prerequisite | Disponibilidad | related |
| Autenticación | prerequisite | Autorización | prerequisite |
| Autorización | prerequisite | Control de acceso | prerequisite |
| Cifrado | prerequisite | Desencriptado | prerequisite |
| Clave simétrica | prerequisite | Cifrado | prerequisite |
| Clave asimétrica | prerequisite | Cifrado | prerequisite |
| Hash | prerequisite | Firma digital | prerequisite |
| Certificado digital | prerequisite | PKI | prerequisite |
| Firewall | prerequisite | Red | prerequisite |
| IDS | prerequisite | Monitoreo | prerequisite |
| IPS | prerequisite | Prevención | prerequisite |
| Malware | prerequisite | Análisis de malware | prerequisite |
| Vulnerabilidad | prerequisite | Exploit | prerequisite |
| Exploit | prerequisite | Pentesting | prerequisite |
| Pentesting | prerequisite | Ethical Hacking | prerequisite |
| SOC | prerequisite | Blue Team | prerequisite |
| Blue Team | prerequisite | Respuesta a incidentes | prerequisite |
| Red Team | prerequisite | Ethical Hacking | prerequisite |
| Forense digital | prerequisite | Respuesta a incidentes | related |
| Hardening | prerequisite | Seguridad de sistemas | prerequisite |
| Cloud Security | prerequisite | Seguridad de redes | related |
| DevSecOps | prerequisite | CI/CD | prerequisite |
| DevSecOps | prerequisite | Seguridad de aplicaciones | application |

### 2.6 Negocios

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Oferta | prerequisite | Demanda | related |
| Demanda | prerequisite | Precio | related |
| Precio | prerequisite | Mercado | prerequisite |
| Ingreso | prerequisite | Gasto | related |
| Gasto | prerequisite | Ganancia | prerequisite |
| Ganancia | prerequisite | Rentabilidad | prerequisite |
| Contabilidad | prerequisite | Estado financiero | prerequisite |
| Estado financiero | prerequisite | Balance general | prerequisite |
| Estado financiero | prerequisite | Estado de resultados | prerequisite |
| Flujo de caja | prerequisite | Liquidez | prerequisite |
| Inversión | prerequisite | Riesgo | prerequisite |
| Riesgo | prerequisite | Retorno | related |
| Marketing | prerequisite | Segmentación | prerequisite |
| Segmentación | prerequisite | Posicionamiento | prerequisite |
| Posicionamiento | prerequisite | Marca | prerequisite |
| Emprendimiento | prerequisite | Modelo de negocio | prerequisite |
| Modelo de negocio | prerequisite | Propuesta de valor | prerequisite |
| Lean Startup | prerequisite | MVP | prerequisite |
| MVP | prerequisite | Validación | prerequisite |
| Gestión de proyectos | prerequisite | Ágil | prerequisite |
| Ágil | prerequisite | Scrum | prerequisite |
| Scrum | prerequisite | Sprint | prerequisite |

### 2.7 Diseño

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Color | prerequisite | Teoría del color | prerequisite |
| Tipografía | prerequisite | Jerarquía visual | prerequisite |
| Jerarquía visual | prerequisite | Composición | prerequisite |
| Composición | prerequisite | Diseño gráfico | prerequisite |
| Diseño gráfico | prerequisite | Identidad visual | prerequisite |
| Identidad visual | prerequisite | Marca | prerequisite |
| Marca | prerequisite | Logotipo | prerequisite |
| Usuario | prerequisite | Experiencia de usuario | prerequisite |
| Experiencia de usuario | prerequisite | Interfaz de usuario | prerequisite |
| Interfaz de usuario | prerequisite | Wireframe | prerequisite |
| Wireframe | prerequisite | Prototipo | prerequisite |
| Prototipo | prerequisite | Prueba de usabilidad | prerequisite |
| Prueba de usabilidad | prerequisite | Iteración de diseño | prerequisite |
| Sistema de diseño | prerequisite | Biblioteca de componentes | prerequisite |
| Accesibilidad | prerequisite | Diseño inclusivo | prerequisite |

### 2.8 Salud

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Célula | prerequisite | Tejido | prerequisite |
| Tejido | prerequisite | Órgano | prerequisite |
| Órgano | prerequisite | Sistema | prerequisite |
| Sistema | prerequisite | Aparato | prerequisite |
| Anatomía | prerequisite | Fisiología | prerequisite |
| Fisiología | prerequisite | Homeostasis | prerequisite |
| Ejercicio | prerequisite | Hipertrofia | prerequisite |
| Hipertrofia | prerequisite | Fuerza | prerequisite |
| Fuerza | prerequisite | Potencia | prerequisite |
| Resistencia | prerequisite | Cardiovascular | prerequisite |
| Nutrición | prerequisite | Macronutriente | prerequisite |
| Macronutriente | prerequisite | Micronutriente | prerequisite |
| Sueño | prerequisite | Recuperación | prerequisite |
| Recuperación | prerequisite | Entrenamiento | prerequisite |

### 2.9 Humanidades

| Concepto | Relación | Concepto relacionado | Tipo |
|----------|----------|---------------------|------|
| Filosofía | prerequisite | Epistemología | prerequisite |
| Epistemología | prerequisite | Conocimiento | prerequisite |
| Ética | prerequisite | Ética aplicada | prerequisite |
| Ética aplicada | prerequisite | Ética de IA | application |
| Lógica | prerequisite | Argumentación | prerequisite |
| Argumentación | prerequisite | Debate | prerequisite |
| Historia | prerequisite | Contextualización | prerequisite |
| Contextualización | prerequisite | Análisis histórico | prerequisite |
| Literatura | prerequisite | Análisis de texto | prerequisite |
| Análisis de texto | prerequisite | Ensayo | prerequisite |

---

## 3. Grafo de conceptos críticos para IA (ejemplo expandido)

**Nodo central: Machine Learning**

| Relaciona con | Tipo | Descripción |
|--------------|------|-------------|
| Álgebra lineal | prerequisite | Vectores, matrices, transformaciones lineales |
| Cálculo | prerequisite | Derivadas, gradientes, optimización |
| Probabilidad | prerequisite | Distribuciones, estimación, inferencia |
| Estadística | prerequisite | Pruebas de hipótesis, intervalos de confianza |
| Programación | prerequisite | Implementación de modelos en Python |
| Optimización | prerequisite | Minimización de función de pérdida |
| Datos | prerequisite | Entrada para entrenamiento |
| Modelo | prerequisite | Estructura que aprende patrones |
| Entrenamiento | prerequisite | Proceso de ajuste de parámetros |
| Validación | prerequisite | Evaluación de desempeño |
| Prueba | prerequisite | Evaluación final de generalización |
| Redes neuronales | application | Arquitectura específica de ML |
| Deep Learning | application | ML con redes neuronales profundas |
| Procesamiento de lenguaje natural | application | ML aplicado a texto |
| Computer Vision | application | ML aplicado a imágenes |
| IA generativa | application | ML que genera contenido nuevo |
| MLOps | application | Despliegue y operación de ML |

---

## 4. Reglas de traversal del grafo

1. **Búsqueda conceptual:** Dado un concepto, el sistema encuentra todos los cursos que lo enseñan (`teaches`) o lo usan (`uses`).
2. **Recomendación de repaso:** Si un estudiante falla en un concepto, el sistema busca sus prerrequisitos y sugiere repasar las lecciones correspondientes.
3. **Generación de ruta:** Dado un curso objetivo, el sistema realiza un recorrido hacia atrás siguiendo aristas `prerequisite` para encontrar la ruta mínima desde conceptos base.
4. **Descubrimiento de aplicaciones:** Dado un concepto matemático, el sistema muestra todas las disciplinas que lo aplican.

---

## 5. Implementación técnica

### Modelo de datos para conceptos

```sql
CREATE TABLE concepts (
    id TEXT PRIMARY KEY,           -- ejemplo: "derivada", "vector", "red_neuronal"
    name TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE concept_relations (
    id UUID PRIMARY KEY,
    concept_id TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
    related_concept_id TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
    relation_type TEXT NOT NULL CHECK (relation_type IN ('prerequisite','application','related','advanced')),
    description TEXT,
    UNIQUE (concept_id, related_concept_id, relation_type)
);

CREATE TABLE concept_courses (
    id UUID PRIMARY KEY,
    concept_id TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    relation_type TEXT NOT NULL CHECK (relation_type IN ('teaches','uses'))
);

CREATE TABLE concept_lessons (
    id UUID PRIMARY KEY,
    concept_id TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    relation_type TEXT NOT NULL CHECK (relation_type IN ('teaches','uses','reviews'))
);
```

---

## 6. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Versión inicial del grafo de conceptos | Open Knowledge |
