// ============================================================================
// Open Knowledge - Definición de cursos CSC faltantes (23 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ COMPUTACIÓN — 23 cursos faltantes ============

  {
    "id": "csc-pro-001",
    "cursoId": "CSC-PRO-001",
    "titulo": "Fundamentos de programación",
    "descripcion": "Pensamiento computacional, algoritmos, pseudocódigo, diagramas de flujo, variables, tipos de datos, estructuras de control, funciones, resolución de problemas.",
    "facultad": "CSC",
    "nivel": "L1",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Pensamiento computacional", "lecciones": [
        { "titulo": "Qué es la programación", "archivo": "L001.html" },
        { "titulo": "Algoritmos y pseudocódigo", "archivo": "L002.html" },
        { "titulo": "Diagramas de flujo", "archivo": "L003.html" },
        { "titulo": "Descomposición de problemas", "archivo": "L004.html" },
        { "titulo": "Patrones en algoritmos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L006.html" }
      ]},
      { "titulo": "Variables y tipos de datos", "lecciones": [
        { "titulo": "Variables y constantes", "archivo": "L007.html" },
        { "titulo": "Tipos de datos primitivos", "archivo": "L008.html" },
        { "titulo": "Entrada y salida de datos", "archivo": "L009.html" },
        { "titulo": "Operadores aritméticos", "archivo": "L010.html" },
        { "titulo": "Operadores relacionales y lógicos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L012.html" }
      ]},
      { "titulo": "Estructuras de control", "lecciones": [
        { "titulo": "Sentencia if-else", "archivo": "L013.html" },
        { "titulo": "Sentencia switch", "archivo": "L014.html" },
        { "titulo": "Bucle while", "archivo": "L015.html" },
        { "titulo": "Bucle for", "archivo": "L016.html" },
        { "titulo": "Bucle do-while", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L018.html" }
      ]},
      { "titulo": "Funciones", "lecciones": [
        { "titulo": "Definición de funciones", "archivo": "L019.html" },
        { "titulo": "Parámetros y argumentos", "archivo": "L020.html" },
        { "titulo": "Valor de retorno", "archivo": "L021.html" },
        { "titulo": "Alcance de variables", "archivo": "L022.html" },
        { "titulo": "Funciones recursivas", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L024.html" }
      ]},
      { "titulo": "Arreglos y colecciones", "lecciones": [
        { "titulo": "Arreglos unidimensionales", "archivo": "L025.html" },
        { "titulo": "Arreglos bidimensionales", "archivo": "L026.html" },
        { "titulo": "Recorrido de arreglos", "archivo": "L027.html" },
        { "titulo": "Búsqueda en arreglos", "archivo": "L028.html" },
        { "titulo": "Ordenamiento básico", "archivo": "L029.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L030.html" }
      ]},
      { "titulo": "Proyecto integrador", "lecciones": [
        { "titulo": "Análisis del problema", "archivo": "L031.html" },
        { "titulo": "Diseño del algoritmo", "archivo": "L032.html" },
        { "titulo": "Implementación", "archivo": "L033.html" },
        { "titulo": "Pruebas y depuración", "archivo": "L034.html" },
        { "titulo": "Documentación y presentación", "archivo": "L035.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-002",
    "cursoId": "CSC-PRO-002",
    "titulo": "Programación en C",
    "descripcion": "Lenguaje C: sintaxis, punteros, gestión de memoria, estructuras, archivos, compilación, depuración, estándares C.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a C", "lecciones": [
        { "titulo": "Historia y características de C", "archivo": "L001.html" },
        { "titulo": "Estructura de un programa C", "archivo": "L002.html" },
        { "titulo": "Compilación y ejecución", "archivo": "L003.html" },
        { "titulo": "Entrada y salida básica", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Tipos de datos y operadores", "lecciones": [
        { "titulo": "Tipos de datos en C", "archivo": "L006.html" },
        { "titulo": "Operadores y expresiones", "archivo": "L007.html" },
        { "titulo": "Conversión de tipos", "archivo": "L008.html" },
        { "titulo": "Constantes y literales", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L010.html" }
      ]},
      { "titulo": "Estructuras de control", "lecciones": [
        { "titulo": "Sentencias de decisión", "archivo": "L011.html" },
        { "titulo": "Bucles en C", "archivo": "L012.html" },
        { "titulo": "Sentencia break y continue", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L014.html" }
      ]},
      { "titulo": "Punteros", "lecciones": [
        { "titulo": "Introducción a punteros", "archivo": "L015.html" },
        { "titulo": "Aritmética de punteros", "archivo": "L016.html" },
        { "titulo": "Punteros y arreglos", "archivo": "L017.html" },
        { "titulo": "Punteros a funciones", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L019.html" }
      ]},
      { "titulo": "Gestión de memoria", "lecciones": [
        { "titulo": "Memoria estática y dinámica", "archivo": "L020.html" },
        { "titulo": "malloc y free", "archivo": "L021.html" },
        { "titulo": "Fugas de memoria", "archivo": "L022.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L023.html" }
      ]},
      { "titulo": "Estructuras y archivos", "lecciones": [
        { "titulo": "Estructuras (struct)", "archivo": "L024.html" },
        { "titulo": "Uniones y enumeraciones", "archivo": "L025.html" },
        { "titulo": "Manejo de archivos", "archivo": "L026.html" },
        { "titulo": "Proyecto: Gestor de contactos en C", "archivo": "L027.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-003",
    "cursoId": "CSC-PRO-003",
    "titulo": "Programación con Python",
    "descripcion": "Python: sintaxis, tipos de datos, estructuras de control, funciones, módulos, POO, manejo de excepciones, trabajo con archivos, librerías estándar.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a Python", "lecciones": [
        { "titulo": "Historia y características", "archivo": "L001.html" },
        { "titulo": "Instalación y entorno", "archivo": "L002.html" },
        { "titulo": "Tu primer programa en Python", "archivo": "L003.html" },
        { "titulo": "Comentarios y estilo", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Tipos de datos y operadores", "lecciones": [
        { "titulo": "Numéricos, strings y booleanos", "archivo": "L006.html" },
        { "titulo": "Listas y tuplas", "archivo": "L007.html" },
        { "titulo": "Diccionarios y sets", "archivo": "L008.html" },
        { "titulo": "Operadores en Python", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L010.html" }
      ]},
      { "titulo": "Estructuras de control", "lecciones": [
        { "titulo": "Sentencias if-elif-else", "archivo": "L011.html" },
        { "titulo": "Bucles for y while", "archivo": "L012.html" },
        { "titulo": "Comprensión de listas", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L014.html" }
      ]},
      { "titulo": "Funciones y módulos", "lecciones": [
        { "titulo": "Definición de funciones", "archivo": "L015.html" },
        { "titulo": "Argumentos y parámetros", "archivo": "L016.html" },
        { "titulo": "Funciones lambda", "archivo": "L017.html" },
        { "titulo": "Módulos y paquetes", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L019.html" }
      ]},
      { "titulo": "POO en Python", "lecciones": [
        { "titulo": "Clases y objetos", "archivo": "L020.html" },
        { "titulo": "Herencia", "archivo": "L021.html" },
        { "titulo": "Polimorfismo", "archivo": "L022.html" },
        { "titulo": "Manejo de excepciones", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L024.html" }
      ]},
      { "titulo": "Archivos y proyecto", "lecciones": [
        { "titulo": "Lectura y escritura de archivos", "archivo": "L025.html" },
        { "titulo": "Trabajo con CSV y JSON", "archivo": "L026.html" },
        { "titulo": "Proyecto: Analizador de datos en Python", "archivo": "L027.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-004",
    "cursoId": "CSC-PRO-004",
    "titulo": "Programación en C++",
    "descripcion": "C++: sintaxis, POO, plantillas, STL, gestión de memoria, sobrecarga de operadores, herencia múltiple, polimorfismo, excepciones.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a C++", "lecciones": [
        { "titulo": "Historia y características", "archivo": "L001.html" },
        { "titulo": "Estructura de un programa C++", "archivo": "L002.html" },
        { "titulo": "Compilación con g++", "archivo": "L003.html" },
        { "titulo": "Entrada y salida", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Tipos y operadores", "lecciones": [
        { "titulo": "Tipos de datos", "archivo": "L006.html" },
        { "titulo": "Operadores y expresiones", "archivo": "L007.html" },
        { "titulo": "Referencias", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "POO en C++", "lecciones": [
        { "titulo": "Clases y objetos", "archivo": "L010.html" },
        { "titulo": "Constructores y destructores", "archivo": "L011.html" },
        { "titulo": "Encapsulamiento", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Herencia y polimorfismo", "lecciones": [
        { "titulo": "Herencia simple y múltiple", "archivo": "L014.html" },
        { "titulo": "Polimorfismo y funciones virtuales", "archivo": "L015.html" },
        { "titulo": "Clases abstractas", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Plantillas y STL", "lecciones": [
        { "titulo": "Plantillas de funciones y clases", "archivo": "L018.html" },
        { "titulo": "STL: vectores y listas", "archivo": "L019.html" },
        { "titulo": "STL: mapas y conjuntos", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Memoria y proyecto", "lecciones": [
        { "titulo": "Gestión de memoria dinámica", "archivo": "L022.html" },
        { "titulo": "Smart pointers", "archivo": "L023.html" },
        { "titulo": "Proyecto: Sistema de gestión en C++", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-005",
    "cursoId": "CSC-PRO-005",
    "titulo": "Programación en Java",
    "descripcion": "Java: sintaxis, POO, JVM, JDK, colecciones, manejo de excepciones, interfaces, genéricos, concurrencia básica, JDBC.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a Java", "lecciones": [
        { "titulo": "Historia y características", "archivo": "L001.html" },
        { "titulo": "JDK, JRE y JVM", "archivo": "L002.html" },
        { "titulo": "Tu primer programa Java", "archivo": "L003.html" },
        { "titulo": "Compilación y ejecución", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Tipos de datos y operadores", "lecciones": [
        { "titulo": "Tipos de datos primitivos", "archivo": "L006.html" },
        { "titulo": "Operadores en Java", "archivo": "L007.html" },
        { "titulo": "Casting y conversión", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Estructuras de control", "lecciones": [
        { "titulo": "Sentencias de decisión", "archivo": "L010.html" },
        { "titulo": "Bucles en Java", "archivo": "L011.html" },
        { "titulo": "Arreglos en Java", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "POO en Java", "lecciones": [
        { "titulo": "Clases y objetos", "archivo": "L014.html" },
        { "titulo": "Constructores y this", "archivo": "L015.html" },
        { "titulo": "Herencia", "archivo": "L016.html" },
        { "titulo": "Interfaces", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L018.html" }
      ]},
      { "titulo": "Excepciones y colecciones", "lecciones": [
        { "titulo": "Manejo de excepciones", "archivo": "L019.html" },
        { "titulo": "Colecciones Java", "archivo": "L020.html" },
        { "titulo": "Genéricos", "archivo": "L021.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L022.html" }
      ]},
      { "titulo": "Archivos y proyecto", "lecciones": [
        { "titulo": "Manejo de archivos", "archivo": "L023.html" },
        { "titulo": "JDBC básico", "archivo": "L024.html" },
        { "titulo": "Proyecto: Sistema de inventario en Java", "archivo": "L025.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-006",
    "cursoId": "CSC-PRO-006",
    "titulo": "Programación en JavaScript",
    "descripcion": "JavaScript: sintaxis, tipos de datos, funciones, DOM, eventos, manipulación de JSON, Fetch API, async/await, ES6+, módulos.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a JavaScript", "lecciones": [
        { "titulo": "Historia y características", "archivo": "L001.html" },
        { "titulo": "Inserción en HTML", "archivo": "L002.html" },
        { "titulo": "Consola del navegador", "archivo": "L003.html" },
        { "titulo": "Tu primer script", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Tipos de datos y operadores", "lecciones": [
        { "titulo": "Tipos de datos en JS", "archivo": "L006.html" },
        { "titulo": "Operadores", "archivo": "L007.html" },
        { "titulo": "Coerción de tipos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Estructuras de control", "lecciones": [
        { "titulo": "Sentencias condicionales", "archivo": "L010.html" },
        { "titulo": "Bucles en JS", "archivo": "L011.html" },
        { "titulo": "Arreglos y métodos", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Funciones y alcance", "lecciones": [
        { "titulo": "Declaración de funciones", "archivo": "L014.html" },
        { "titulo": "Funciones de flecha", "archivo": "L015.html" },
        { "titulo": "Alcance y closures", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "DOM y eventos", "lecciones": [
        { "titulo": "Manipulación del DOM", "archivo": "L018.html" },
        { "titulo": "Eventos del navegador", "archivo": "L019.html" },
        { "titulo": "Formularios y validación", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "JSON, Fetch y proyecto", "lecciones": [
        { "titulo": "Trabajo con JSON", "archivo": "L022.html" },
        { "titulo": "Fetch API y async/await", "archivo": "L023.html" },
        { "titulo": "Proyecto: App web con JavaScript", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-007",
    "cursoId": "CSC-PRO-007",
    "titulo": "TypeScript",
    "descripcion": "TypeScript: tipado estático, interfaces, tipos genéricos, decoradores, compilación, integración con Node.js y React.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a TypeScript", "lecciones": [
        { "titulo": "Qué es TypeScript", "archivo": "L001.html" },
        { "titulo": "Instalación y configuración", "archivo": "L002.html" },
        { "titulo": "Compilación con tsc", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Tipado estático", "lecciones": [
        { "titulo": "Tipos primitivos", "archivo": "L005.html" },
        { "titulo": "Tipos personalizados", "archivo": "L006.html" },
        { "titulo": "Uniones e intersecciones", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Interfaces y clases", "lecciones": [
        { "titulo": "Interfaces", "archivo": "L009.html" },
        { "titulo": "Clases en TypeScript", "archivo": "L010.html" },
        { "titulo": "Modificadores de acceso", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Tipos avanzados", "lecciones": [
        { "titulo": "Genéricos", "archivo": "L013.html" },
        { "titulo": "Tipos utilitarios", "archivo": "L014.html" },
        { "titulo": "Decoradores", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-008",
    "cursoId": "CSC-PRO-008",
    "titulo": "Programación Orientada a Objetos",
    "descripcion": "POO: clases, objetos, encapsulamiento, herencia, polimorfismo, abstracción, principios SOLID, diagramas UML, patrones básicos.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Fundamentos de POO", "lecciones": [
        { "titulo": "Clases y objetos", "archivo": "L001.html" },
        { "titulo": "Atributos y métodos", "archivo": "L002.html" },
        { "titulo": "Encapsulamiento", "archivo": "L003.html" },
        { "titulo": "Constructores", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Herencia y polimorfismo", "lecciones": [
        { "titulo": "Herencia simple", "archivo": "L006.html" },
        { "titulo": "Herencia jerárquica", "archivo": "L007.html" },
        { "titulo": "Polimorfismo", "archivo": "L008.html" },
        { "titulo": "Sobrecarga y sobrescritura", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L010.html" }
      ]},
      { "titulo": "Abstracción e interfaces", "lecciones": [
        { "titulo": "Clases abstractas", "archivo": "L011.html" },
        { "titulo": "Interfaces", "archivo": "L012.html" },
        { "titulo": "Contratos de software", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L014.html" }
      ]},
      { "titulo": "Principios SOLID", "lecciones": [
        { "titulo": "Single Responsibility", "archivo": "L015.html" },
        { "titulo": "Open/Closed y Liskov", "archivo": "L016.html" },
        { "titulo": "Interface Segregation", "archivo": "L017.html" },
        { "titulo": "Dependency Inversion", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L019.html" }
      ]},
      { "titulo": "UML y proyecto", "lecciones": [
        { "titulo": "Diagramas de clases UML", "archivo": "L020.html" },
        { "titulo": "Diagramas de secuencia", "archivo": "L021.html" },
        { "titulo": "Proyecto: Diseño POO completo", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-009",
    "cursoId": "CSC-PRO-009",
    "titulo": "Programación funcional",
    "descripcion": "Paradigma funcional: inmutabilidad, funciones puras, funciones de orden superior, map/filter/reduce, recursión, currying, lazy evaluation.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Conceptos funcionales", "lecciones": [
        { "titulo": "Paradigma funcional vs imperativo", "archivo": "L001.html" },
        { "titulo": "Funciones puras", "archivo": "L002.html" },
        { "titulo": "Inmutabilidad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Funciones de orden superior", "lecciones": [
        { "titulo": "Funciones como valores", "archivo": "L005.html" },
        { "titulo": "map, filter, reduce", "archivo": "L006.html" },
        { "titulo": "Composición de funciones", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Recursión y currying", "lecciones": [
        { "titulo": "Recursión", "archivo": "L009.html" },
        { "titulo": "Recursión de cola", "archivo": "L010.html" },
        { "titulo": "Currying y partial application", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Mónadas y aplicativos", "lecciones": [
        { "titulo": "Functors", "archivo": "L013.html" },
        { "titulo": "Maybe/Either", "archivo": "L014.html" },
        { "titulo": "Mónadas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Aplicaciones y proyecto", "lecciones": [
        { "titulo": "Programación funcional en JS/Python", "archivo": "L017.html" },
        { "titulo": "Proyecto: Aplicación funcional", "archivo": "L018.html" }
      ]}
    ]
  },

  {
    "id": "csc-pro-010",
    "cursoId": "CSC-PRO-010",
    "titulo": "Paradigmas de programación",
    "descripcion": "Comparativa de paradigmas: imperativo, orientado a objetos, funcional, lógico, concurrente, reactivo. Elección de paradigmas según el problema.",
    "facultad": "CSC",
    "nivel": "L2-L3",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Paradigma imperativo", "lecciones": [
        { "titulo": "Características del imperativo", "archivo": "L001.html" },
        { "titulo": "Ejemplos en C y Python", "archivo": "L002.html" },
        { "titulo": "Ventajas y limitaciones", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Paradigma orientado a objetos", "lecciones": [
        { "titulo": "Características del POO", "archivo": "L005.html" },
        { "titulo": "Ejemplos en Java y C++", "archivo": "L006.html" },
        { "titulo": "Ventajas y limitaciones", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Paradigma funcional", "lecciones": [
        { "titulo": "Características del funcional", "archivo": "L009.html" },
        { "titulo": "Ejemplos en Haskell/Scala", "archivo": "L010.html" },
        { "titulo": "Ventajas y limitaciones", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Paradigmas lógico y concurrente", "lecciones": [
        { "titulo": "Paradigma lógico (Prolog)", "archivo": "L013.html" },
        { "titulo": "Programación concurrente", "archivo": "L014.html" },
        { "titulo": "Programación reactiva", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Comparativa y selección", "lecciones": [
        { "titulo": "Cuándo usar cada paradigma", "archivo": "L017.html" },
        { "titulo": "Paradigmas mixtos", "archivo": "L018.html" },
        { "titulo": "Proyecto: Comparativa de paradigmas", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "csc-dbs-001",
    "cursoId": "CSC-DBS-001",
    "titulo": "Bases de datos",
    "descripcion": "Modelo relacional, álgebra relacional, SQL, normalización, diseño de esquemas, integridad, transacciones, índices, consultas avanzadas.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Modelo relacional", "lecciones": [
        { "titulo": "Conceptos de bases de datos", "archivo": "L001.html" },
        { "titulo": "Modelo relacional", "archivo": "L002.html" },
        { "titulo": "Álgebra relacional", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "SQL", "lecciones": [
        { "titulo": "Consultas SELECT", "archivo": "L005.html" },
        { "titulo": "Filtrado y ordenamiento", "archivo": "L006.html" },
        { "titulo": "Funciones de agregación", "archivo": "L007.html" },
        { "titulo": "Joins", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Diseño y normalización", "lecciones": [
        { "titulo": "Diseño de esquemas", "archivo": "L010.html" },
        { "titulo": "Diagrama Entidad-Relación", "archivo": "L011.html" },
        { "titulo": "Formas normales", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Integridad y transacciones", "lecciones": [
        { "titulo": "Restricciones de integridad", "archivo": "L014.html" },
        { "titulo": "Transacciones ACID", "archivo": "L015.html" },
        { "titulo": "Bloqueos y concurrencia", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Índices y optimización", "lecciones": [
        { "titulo": "Índices en bases de datos", "archivo": "L018.html" },
        { "titulo": "Consultas optimizadas", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Vistas y procedimientos", "lecciones": [
        { "titulo": "Vistas", "archivo": "L021.html" },
        { "titulo": "Procedimientos almacenados", "archivo": "L022.html" },
        { "titulo": "Triggers", "archivo": "L023.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L024.html" }
      ]},
      { "titulo": "Proyecto final", "lecciones": [
        { "titulo": "Diseño de base de datos", "archivo": "L025.html" },
        { "titulo": "Implementación SQL", "archivo": "L026.html" },
        { "titulo": "Proyecto: Base de datos empresarial", "archivo": "L027.html" }
      ]}
    ]
  },

  {
    "id": "csc-dbs-002",
    "cursoId": "CSC-DBS-002",
    "titulo": "SQL para análisis",
    "descripcion": "SQL avanzado para análisis de datos: CTEs, ventanas, agregaciones, análisis de series temporales, optimización de consultas analíticas.",
    "facultad": "CSC",
    "nivel": "L1",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "SQL intermedio", "lecciones": [
        { "titulo": "Subconsultas", "archivo": "L001.html" },
        { "titulo": "CTEs (Common Table Expressions)", "archivo": "L002.html" },
        { "titulo": "Consultas correlacionadas", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Funciones de ventana", "lecciones": [
        { "titulo": "ROW_NUMBER, RANK, DENSE_RANK", "archivo": "L005.html" },
        { "titulo": "LAG y LEAD", "archivo": "L006.html" },
        { "titulo": "Ventanas deslizantes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Agregaciones avanzadas", "lecciones": [
        { "titulo": "GROUP BY con GROUPING SETS", "archivo": "L009.html" },
        { "titulo": "Pivot y unpivot", "archivo": "L010.html" },
        { "titulo": "Análisis de cohortes", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Series temporales", "lecciones": [
        { "titulo": "Funciones de fecha y hora", "archivo": "L013.html" },
        { "titulo": "Análisis de tendencias", "archivo": "L014.html" },
        { "titulo": "Comparativas periodo a periodo", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Optimización analítica", "lecciones": [
        { "titulo": "Plan de ejecución", "archivo": "L017.html" },
        { "titulo": "Índices para analítica", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L019.html" }
      ]},
      { "titulo": "Proyecto de análisis", "lecciones": [
        { "titulo": "Dashboard SQL", "archivo": "L020.html" },
        { "titulo": "Proyecto: Análisis de ventas con SQL", "archivo": "L021.html" }
      ]}
    ]
  },

  {
    "id": "csc-net-001",
    "cursoId": "CSC-NET-001",
    "titulo": "Redes informáticas",
    "descripcion": "Modelo OSI y TCP/IP, protocolos de red, direccionamiento IP, subnetting, enrutamiento, DNS, DHCP, HTTP, sockets, seguridad básica en redes.",
    "facultad": "CSC",
    "nivel": "L1",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Modelos de red", "lecciones": [
        { "titulo": "Modelo OSI", "archivo": "L001.html" },
        { "titulo": "Modelo TCP/IP", "archivo": "L002.html" },
        { "titulo": "Comparativa OSI vs TCP/IP", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Direccionamiento IP", "lecciones": [
        { "titulo": "Direcciones IP v4 y v6", "archivo": "L005.html" },
        { "titulo": "Máscaras de subred", "archivo": "L006.html" },
        { "titulo": "Subnetting", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Protocolos de red", "lecciones": [
        { "titulo": "TCP y UDP", "archivo": "L009.html" },
        { "titulo": "DNS y DHCP", "archivo": "L010.html" },
        { "titulo": "HTTP/HTTPS", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Enrutamiento", "lecciones": [
        { "titulo": "Ruteo estático y dinámico", "archivo": "L013.html" },
        { "titulo": "Protocolos de enrutamiento", "archivo": "L014.html" },
        { "titulo": "Tablas de enrutamiento", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Sockets y seguridad", "lecciones": [
        { "titulo": "Programación con sockets", "archivo": "L017.html" },
        { "titulo": "Seguridad básica en redes", "archivo": "L018.html" },
        { "titulo": "Firewalls y NAT", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto de red", "lecciones": [
        { "titulo": "Diseño de red local", "archivo": "L021.html" },
        { "titulo": "Proyecto: Configuración de red empresarial", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "csc-net-002",
    "cursoId": "CSC-NET-002",
    "titulo": "Sistemas distribuidos",
    "descripcion": "Arquitectura de sistemas distribuidos, consistencia, replicación, tolerancia a fallos, CAP theorem, microservicios, comunicación entre servicios.",
    "facultad": "CSC",
    "nivel": "L2-L3",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Fundamentos distribuidos", "lecciones": [
        { "titulo": "¿Qué es un sistema distribuido?", "archivo": "L001.html" },
        { "titulo": "Ventajas y desafíos", "archivo": "L002.html" },
        { "titulo": "Modelos de comunicación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Consistencia y replicación", "lecciones": [
        { "titulo": "Consistencia fuerte y eventual", "archivo": "L005.html" },
        { "titulo": "Teorema CAP", "archivo": "L006.html" },
        { "titulo": "Replicación de datos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Tolerancia a fallos", "lecciones": [
        { "titulo": "Detección de fallos", "archivo": "L009.html" },
        { "titulo": "Algoritmos de consenso", "archivo": "L010.html" },
        { "titulo": "Paxos y Raft", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Microservicios", "lecciones": [
        { "titulo": "Arquitectura de microservicios", "archivo": "L013.html" },
        { "titulo": "Comunicación entre servicios", "archivo": "L014.html" },
        { "titulo": "API Gateway", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Seguridad y monitoreo", "lecciones": [
        { "titulo": "Seguridad en sistemas distribuidos", "archivo": "L017.html" },
        { "titulo": "Monitoreo y logging", "archivo": "L018.html" },
        { "titulo": "Trazabilidad distribuida", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto distribuido", "lecciones": [
        { "titulo": "Diseño de sistema distribuido", "archivo": "L021.html" },
        { "titulo": "Proyecto: Sistema de mensajería distribuida", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "csc-ops-001",
    "cursoId": "CSC-OPS-001",
    "titulo": "Sistemas operativos",
    "descripcion": "Estructura de SO, gestión de procesos, planificación, sincronización, memoria virtual, sistemas de archivos, entrada/salida, llamadas al sistema.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a SO", "lecciones": [
        { "titulo": "¿Qué es un sistema operativo?", "archivo": "L001.html" },
        { "titulo": "Estructura de un SO", "archivo": "L002.html" },
        { "titulo": "Llamadas al sistema", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Gestión de procesos", "lecciones": [
        { "titulo": "Procesos e hilos", "archivo": "L005.html" },
        { "titulo": "Ciclo de vida de un proceso", "archivo": "L006.html" },
        { "titulo": "Comunicación entre procesos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Planificación", "lecciones": [
        { "titulo": "Algoritmos de planificación", "archivo": "L009.html" },
        { "titulo": "Planificación por prioridades", "archivo": "L010.html" },
        { "titulo": "Round Robin", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Memoria", "lecciones": [
        { "titulo": "Gestión de memoria", "archivo": "L013.html" },
        { "titulo": "Memoria virtual", "archivo": "L014.html" },
        { "titulo": "Paginación y segmentación", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Sincronización", "lecciones": [
        { "titulo": "Secciones críticas", "archivo": "L017.html" },
        { "titulo": "Semaforos y mutex", "archivo": "L018.html" },
        { "titulo": "Interbloqueos", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Sistemas de archivos y proyecto", "lecciones": [
        { "titulo": "Sistemas de archivos", "archivo": "L021.html" },
        { "titulo": "Entrada/salida", "archivo": "L022.html" },
        { "titulo": "Proyecto: Simulador de planificador", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "csc-ops-002",
    "cursoId": "CSC-OPS-002",
    "titulo": "Concurrencia y paralelismo",
    "descripcion": "Programación concurrente, hilos, sincronización, memoria compartida, paso de mensajes, actores, async/await, paralelismo de datos, GPU computing.",
    "facultad": "CSC",
    "nivel": "L2-L3",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Concurrencia básica", "lecciones": [
        { "titulo": "Concurrencia vs paralelismo", "archivo": "L001.html" },
        { "titulo": "Hilos y procesos ligeros", "archivo": "L002.html" },
        { "titulo": "Modelo de memoria compartida", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sincronización", "lecciones": [
        { "titulo": "Semaforos y monitores", "archivo": "L005.html" },
        { "titulo": "Condiciones de carrera", "archivo": "L006.html" },
        { "titulo": "Interbloqueos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Modelos de concurrencia", "lecciones": [
        { "titulo": "Paso de mensajes", "archivo": "L009.html" },
        { "titulo": "Modelo de actores", "archivo": "L010.html" },
        { "titulo": "Async/await y promesas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Paralelismo de datos", "lecciones": [
        { "titulo": "Paralelismo de datos", "archivo": "L013.html" },
        { "titulo": "MapReduce", "archivo": "L014.html" },
        { "titulo": "GPU computing (CUDA)", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Rendimiento y proyecto", "lecciones": [
        { "titulo": "Medición de rendimiento", "archivo": "L017.html" },
        { "titulo": "Escalabilidad", "archivo": "L018.html" },
        { "titulo": "Proyecto: Procesamiento paralelo de datos", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "csc-arc-001",
    "cursoId": "CSC-ARC-001",
    "titulo": "Arquitectura de computadoras",
    "descripcion": "Organización de computadoras, CPU, memoria caché, buses, E/S, ensamblador, conjunto de instrucciones, pipelining, memoria virtual.",
    "facultad": "CSC",
    "nivel": "L1-L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Fundamentos de arquitectura", "lecciones": [
        { "titulo": "Organización vs arquitectura", "archivo": "L001.html" },
        { "titulo": "Componentes de una computadora", "archivo": "L002.html" },
        { "titulo": "Ciclo de instrucción", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "CPU y conjunto de instrucciones", "lecciones": [
        { "titulo": "Unidad de control y ALU", "archivo": "L005.html" },
        { "titulo": "Conjunto de instrucciones (ISA)", "archivo": "L006.html" },
        { "titulo": "Direccionamiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ensamblador", "lecciones": [
        { "titulo": "Lenguaje ensamblador", "archivo": "L009.html" },
        { "titulo": "Registros y direccionamiento", "archivo": "L010.html" },
        { "titulo": "Programación en ensamblador", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Memoria y caché", "lecciones": [
        { "titulo": "Jerarquía de memoria", "archivo": "L013.html" },
        { "titulo": "Memoria caché", "archivo": "L014.html" },
        { "titulo": "Memoria virtual", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Pipelining y E/S", "lecciones": [
        { "titulo": "Pipelining", "archivo": "L017.html" },
        { "titulo": "Entrada/salida", "archivo": "L018.html" },
        { "titulo": "Buses y interconexiones", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto de arquitectura", "lecciones": [
        { "titulo": "Diseño de procesador simple", "archivo": "L021.html" },
        { "titulo": "Proyecto: Simulador de CPU", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "csc-arc-002",
    "cursoId": "CSC-ARC-002",
    "titulo": "Compiladores e intérpretes",
    "descripcion": "Análisis léxico y sintáctico, análisis semántico, generación de código intermedio, optimización, generación de código máquina, herramientas (lex, yacc).",
    "facultad": "CSC",
    "nivel": "L2-L3",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a compiladores", "lecciones": [
        { "titulo": "¿Qué es un compilador?", "archivo": "L001.html" },
        { "titulo": "Fases de compilación", "archivo": "L002.html" },
        { "titulo": "Compilador vs intérprete", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Análisis léxico", "lecciones": [
        { "titulo": "Expresiones regulares", "archivo": "L005.html" },
        { "titulo": "Autómatas finitos", "archivo": "L006.html" },
        { "titulo": "Herramienta lex/flex", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis sintáctico", "lecciones": [
        { "titulo": "Gramáticas libres de contexto", "archivo": "L009.html" },
        { "titulo": "Análisis descendente", "archivo": "L010.html" },
        { "titulo": "Análisis ascendente (LR)", "archivo": "L011.html" },
        { "titulo": "Herramienta yacc/bison", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Análisis semántico", "lecciones": [
        { "titulo": "Árbol de sintaxis abstracta", "archivo": "L014.html" },
        { "titulo": "Tabla de símbolos", "archivo": "L015.html" },
        { "titulo": "Verificación de tipos", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Generación de código", "lecciones": [
        { "titulo": "Código intermedio", "archivo": "L018.html" },
        { "titulo": "Optimización de código", "archivo": "L019.html" },
        { "titulo": "Generación de código máquina", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Proyecto compilador", "lecciones": [
        { "titulo": "Diseño de lenguaje simple", "archivo": "L022.html" },
        { "titulo": "Proyecto: Compilador de lenguaje pequeño", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "csc-swe-001",
    "cursoId": "CSC-SWE-001",
    "titulo": "Ingeniería de software",
    "descripcion": "Ciclo de vida del software, modelos de proceso (cascada, ágil, DevOps), requisitos, diseño, pruebas, mantenimiento, estimación, gestión de proyectos.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Fundamentos de IS", "lecciones": [
        { "titulo": "¿Qué es ingeniería de software?", "archivo": "L001.html" },
        { "titulo": "Ciclo de vida del software", "archivo": "L002.html" },
        { "titulo": "Modelos de proceso", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Metodologías ágiles", "lecciones": [
        { "titulo": "Manifiesto ágil", "archivo": "L005.html" },
        { "titulo": "Scrum", "archivo": "L006.html" },
        { "titulo": "Kanban", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Requisitos y diseño", "lecciones": [
        { "titulo": "Ingeniería de requisitos", "archivo": "L009.html" },
        { "titulo": "Especificación de requisitos", "archivo": "L010.html" },
        { "titulo": "Diseño de software", "archivo": "L011.html" },
        { "titulo": "Patrones arquitectónicos", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Pruebas y calidad", "lecciones": [
        { "titulo": "Tipos de pruebas", "archivo": "L014.html" },
        { "titulo": "Pruebas unitarias y de integración", "archivo": "L015.html" },
        { "titulo": "Aseguramiento de calidad", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Mantenimiento y DevOps", "lecciones": [
        { "titulo": "Mantenimiento de software", "archivo": "L018.html" },
        { "titulo": "DevOps y CI/CD", "archivo": "L019.html" },
        { "titulo": "Control de versiones", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Gestión de proyectos", "lecciones": [
        { "titulo": "Estimación de esfuerzo", "archivo": "L022.html" },
        { "titulo": "Gestión de riesgos", "archivo": "L023.html" },
        { "titulo": "Proyecto: Plan de desarrollo de software", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "csc-swe-002",
    "cursoId": "CSC-SWE-002",
    "titulo": "Patrones de diseño",
    "descripcion": "Patrones de diseño GoF: creacionales, estructurales, comportamentales. Aplicación práctica, anti-patrones, refactoring.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a patrones", "lecciones": [
        { "titulo": "¿Qué es un patrón de diseño?", "archivo": "L001.html" },
        { "titulo": "Catálogo GoF", "archivo": "L002.html" },
        { "titulo": "Clasificación de patrones", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Patrones creacionales", "lecciones": [
        { "titulo": "Singleton", "archivo": "L005.html" },
        { "titulo": "Factory Method", "archivo": "L006.html" },
        { "titulo": "Abstract Factory", "archivo": "L007.html" },
        { "titulo": "Builder y Prototype", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Patrones estructurales", "lecciones": [
        { "titulo": "Adapter y Bridge", "archivo": "L010.html" },
        { "titulo": "Composite y Decorator", "archivo": "L011.html" },
        { "titulo": "Facade y Flyweight", "archivo": "L012.html" },
        { "titulo": "Proxy", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L014.html" }
      ]},
      { "titulo": "Patrones comportamentales", "lecciones": [
        { "titulo": "Observer y Mediator", "archivo": "L015.html" },
        { "titulo": "Strategy y State", "archivo": "L016.html" },
        { "titulo": "Command y Chain of Responsibility", "archivo": "L017.html" },
        { "titulo": "Iterator y Visitor", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L019.html" }
      ]},
      { "titulo": "Anti-patrones y refactoring", "lecciones": [
        { "titulo": "Anti-patrones comunes", "archivo": "L020.html" },
        { "titulo": "Refactoring", "archivo": "L021.html" },
        { "titulo": "Proyecto: Aplicación de patrones", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "csc-tst-001",
    "cursoId": "CSC-TST-001",
    "titulo": "Teoría de la computación",
    "descripcion": "Autómatas, lenguajes formales, gramáticas, máquinas de Turing, decidibilidad, complejidad, clases P y NP, reducciones, completitud.",
    "facultad": "CSC",
    "nivel": "L2-L3",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Autómatas y lenguajes", "lecciones": [
        { "titulo": "Lenguajes formales", "archivo": "L001.html" },
        { "titulo": "Autómatas finitos", "archivo": "L002.html" },
        { "titulo": "Expresiones regulares", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Gramáticas y autómatas de pila", "lecciones": [
        { "titulo": "Gramáticas libres de contexto", "archivo": "L005.html" },
        { "titulo": "Autómatas de pila", "archivo": "L006.html" },
        { "titulo": "Jerarquía de Chomsky", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Máquinas de Turing", "lecciones": [
        { "titulo": "Máquina de Turing", "archivo": "L009.html" },
        { "titulo": "Computabilidad", "archivo": "L010.html" },
        { "titulo": "Problema de la parada", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Decidibilidad y complejidad", "lecciones": [
        { "titulo": "Problemas decidibles e indecidibles", "archivo": "L013.html" },
        { "titulo": "Complejidad computacional", "archivo": "L014.html" },
        { "titulo": "Clases P y NP", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Reducciones y NP-completitud", "lecciones": [
        { "titulo": "Reducciones entre problemas", "archivo": "L017.html" },
        { "titulo": "Problemas NP-completos", "archivo": "L018.html" },
        { "titulo": "SAT y 3-SAT", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Proyecto de teoría", "lecciones": [
        { "titulo": "Diseño de autómata", "archivo": "L021.html" },
        { "titulo": "Proyecto: Demostración de NP-completitud", "archivo": "L022.html" }
      ]}
    ]
  },

  {
    "id": "csc-emb-001",
    "cursoId": "CSC-EMB-001",
    "titulo": "Sistemas embebidos",
    "descripcion": "Microcontroladores, arquitectura embebida, programación en C para sistemas embebidos, GPIO, interrupciones, temporizadores, comunicación (I2C, SPI, UART), RTOS básico.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción a sistemas embebidos", "lecciones": [
        { "titulo": "¿Qué es un sistema embebido?", "archivo": "L001.html" },
        { "titulo": "Arquitectura de microcontroladores", "archivo": "L002.html" },
        { "titulo": "Herramientas de desarrollo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Programación en C embebido", "lecciones": [
        { "titulo": "C para sistemas embebidos", "archivo": "L005.html" },
        { "titulo": "Registros y memoria", "archivo": "L006.html" },
        { "titulo": "Manipulación de bits", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "GPIO y periféricos", "lecciones": [
        { "titulo": "Entrada/salida digital", "archivo": "L009.html" },
        { "titulo": "Entrada/salida analógica", "archivo": "L010.html" },
        { "titulo": "Temporizadores y contadores", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Interrupciones y comunicación", "lecciones": [
        { "titulo": "Interrupciones", "archivo": "L013.html" },
        { "titulo": "Comunicación serial (UART)", "archivo": "L014.html" },
        { "titulo": "I2C y SPI", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "RTOS y proyecto", "lecciones": [
        { "titulo": "Sistemas operativos en tiempo real", "archivo": "L017.html" },
        { "titulo": "Tareas y sincronización", "archivo": "L018.html" },
        { "titulo": "Proyecto: Sistema embebido con sensores", "archivo": "L019.html" }
      ]}
    ]
  },

  {
    "id": "csc-mob-001",
    "cursoId": "CSC-MOB-001",
    "titulo": "Desarrollo móvil",
    "descripcion": "Desarrollo de aplicaciones móviles: arquitectura de apps móviles, interfaces de usuario, navegación, almacenamiento local, APIs REST, despliegue en tiendas.",
    "facultad": "CSC",
    "nivel": "L2",
    "color": "#818cf8",
    "modulos": [
      { "titulo": "Introducción al desarrollo móvil", "lecciones": [
        { "titulo": "Plataformas móviles", "archivo": "L001.html" },
        { "titulo": "Arquitectura de aplicaciones móviles", "archivo": "L002.html" },
        { "titulo": "Entornos de desarrollo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Interfaces de usuario móviles", "lecciones": [
        { "titulo": "Diseño de UI móvil", "archivo": "L005.html" },
        { "titulo": "Componentes de interfaz", "archivo": "L006.html" },
        { "titulo": "Navegación entre pantallas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Almacenamiento y datos", "lecciones": [
        { "titulo": "Almacenamiento local", "archivo": "L009.html" },
        { "titulo": "Bases de datos móviles", "archivo": "L010.html" },
        { "titulo": "Sincronización de datos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "APIs y servicios", "lecciones": [
        { "titulo": "Consumo de APIs REST", "archivo": "L013.html" },
        { "titulo": "Autenticación en apps móviles", "archivo": "L014.html" },
        { "titulo": "Notificaciones push", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Despliegue y proyecto", "lecciones": [
        { "titulo": "Pruebas en dispositivos", "archivo": "L017.html" },
        { "titulo": "Publicación en tiendas", "archivo": "L018.html" },
        { "titulo": "Proyecto: Aplicación móvil completa", "archivo": "L019.html" }
      ]}
    ]
  }
];