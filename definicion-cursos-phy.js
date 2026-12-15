// ============================================================================
// Open Knowledge - Definición de cursos PHY/ENG faltantes (17 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ FÍSICA E INGENIERÍA — 17 cursos ============

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "phy-002",
    "cursoId": "PHY-002",
    "titulo": "Mecánica clásica",
    "descripcion": "Leyes de Newton, dinámica, sistemas de partículas, conservación de energía y momento, movimiento circular, oscilaciones, gravitación.",
    "facultad": "PHY",
    "nivel": "L1-L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Leyes de Newton", "lecciones": [
        { "titulo": "Primera ley de Newton: inercia", "archivo": "L001.html" },
        { "titulo": "Segunda ley de Newton: F=ma", "archivo": "L002.html" },
        { "titulo": "Tercera ley de Newton: acción y reacción", "archivo": "L003.html" },
        { "titulo": "Diagramas de cuerpo libre", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Dinámica", "lecciones": [
        { "titulo": "Fuerzas de contacto y normales", "archivo": "L006.html" },
        { "titulo": "Fricción estática y cinética", "archivo": "L007.html" },
        { "titulo": "Problemas de dinámica en planos inclinados", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Sistemas de partículas", "lecciones": [
        { "titulo": "Centro de masa", "archivo": "L010.html" },
        { "titulo": "Momento lineal", "archivo": "L011.html" },
        { "titulo": "Colisiones elásticas e inelásticas", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Conservación de energía y momento", "lecciones": [
        { "titulo": "Energía cinética y trabajo", "archivo": "L014.html" },
        { "titulo": "Energía potencial gravitatoria", "archivo": "L015.html" },
        { "titulo": "Ley de conservación de la energía", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Movimiento circular", "lecciones": [
        { "titulo": "Movimiento circular uniforme", "archivo": "L018.html" },
        { "titulo": "Fuerza centrípeta", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Oscilaciones", "lecciones": [
        { "titulo": "Movimiento armónico simple", "archivo": "L021.html" },
        { "titulo": "Péndulo simple", "archivo": "L022.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L023.html" }
      ]},
      { "titulo": "Gravitación", "lecciones": [
        { "titulo": "Ley de gravitación universal", "archivo": "L024.html" },
        { "titulo": "Campos gravitatorios", "archivo": "L025.html" },
        { "titulo": "Proyecto: Análisis de un péndulo real", "archivo": "L026.html" }
      ]}
    ]
  },
  {
    "id": "phy-003",
    "cursoId": "PHY-003",
    "titulo": "Cinemática y dinámica",
    "descripcion": "Cinemática en una y dos dimensiones, velocidad, aceleración, movimiento de proyectiles, leyes de Newton aplicadas, fricción, fuerzas de contacto.",
    "facultad": "PHY",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Cinemática 1D", "lecciones": [
        { "titulo": "Posición, desplazamiento y tiempo", "archivo": "L001.html" },
        { "titulo": "Velocidad y rapidez", "archivo": "L002.html" },
        { "titulo": "Aceleración", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cinemática 2D", "lecciones": [
        { "titulo": "Vectores en el plano", "archivo": "L005.html" },
        { "titulo": "Movimiento en dos dimensiones", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Movimiento de proyectiles", "lecciones": [
        { "titulo": "Lanzamiento horizontal", "archivo": "L008.html" },
        { "titulo": "Lanzamiento angular", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Leyes de Newton en contacto", "lecciones": [
        { "titulo": "Fuerzas de acción y reacción", "archivo": "L011.html" },
        { "titulo": "Fuerza normal", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Fricción", "lecciones": [
        { "titulo": "Coeficiente de fricción", "archivo": "L014.html" },
        { "titulo": "Problemas con fricción", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Fuerzas de contacto", "lecciones": [
        { "titulo": "Cuerdas y poleas", "archivo": "L017.html" },
        { "titulo": "Proyecto: Lanzamiento de proyectiles", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "phy-004",
    "cursoId": "PHY-004",
    "titulo": "Trabajo y energía",
    "descripcion": "Trabajo realizado por fuerzas, energía cinética y potencial, conservación de energía, potencia, máquinas simples, eficiencia energética.",
    "facultad": "PHY",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Trabajo realizado", "lecciones": [
        { "titulo": "Trabajo de una fuerza constante", "archivo": "L001.html" },
        { "titulo": "Trabajo de una fuerza variable", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Energía cinética y potencial", "lecciones": [
        { "titulo": "Energía cinética", "archivo": "L004.html" },
        { "titulo": "Energía potencial gravitatoria", "archivo": "L005.html" },
        { "titulo": "Energía potencial elástica", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Conservación de energía", "lecciones": [
        { "titulo": "Principio de conservación", "archivo": "L008.html" },
        { "titulo": "Sistemas conservativos", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Potencia", "lecciones": [
        { "titulo": "Potencia instantánea y media", "archivo": "L011.html" },
        { "titulo": "Unidades de potencia", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Máquinas simples", "lecciones": [
        { "titulo": "Palancas y poleas", "archivo": "L014.html" },
        { "titulo": "Planos inclinados y cuñas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Eficiencia energética", "lecciones": [
        { "titulo": "Rendimiento de máquinas", "archivo": "L017.html" },
        { "titulo": "Proyecto: Análisis de eficiencia de una polea", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "phy-005",
    "cursoId": "PHY-005",
    "titulo": "Termodinámica",
    "descripcion": "Temperatura y calor, leyes de la termodinámica, transferencia de calor, motores térmicos, entropia, ciclos termodinámicos.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Temperatura y calor", "lecciones": [
        { "titulo": "Temperatura y escalas térmicas", "archivo": "L001.html" },
        { "titulo": "Calor y capacidad calorífica", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Leyes de la termodinámica", "lecciones": [
        { "titulo": "Primera ley de la termodinámica", "archivo": "L004.html" },
        { "titulo": "Segunda ley de la termodinámica", "archivo": "L005.html" },
        { "titulo": "Tercera ley de la termodinámica", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Transferencia de calor", "lecciones": [
        { "titulo": "Conducción", "archivo": "L008.html" },
        { "titulo": "Convección", "archivo": "L009.html" },
        { "titulo": "Radiación", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Motores térmicos", "lecciones": [
        { "titulo": "Ciclo de Carnot", "archivo": "L012.html" },
        { "titulo": "Eficiencia de motores térmicos", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Entropia", "lecciones": [
        { "titulo": "Concepto de entropia", "archivo": "L015.html" },
        { "titulo": "Cambio de entropia", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L017.html" }
      ]},
      { "titulo": "Ciclos termodinámicos", "lecciones": [
        { "titulo": "Ciclos de potencia y refrigeración", "archivo": "L018.html" },
        { "titulo": "Proyecto: Análisis de un motor térmico", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "phy-006",
    "cursoId": "PHY-006",
    "titulo": "Electromagnetismo",
    "descripcion": "Carga eléctrica, campo eléctrico, ley de Gauss, potencial eléctrico, capacitores, corriente eléctrica, circuitos DC, ley de Ohm, campo magnético, inducción electromagnética.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Carga y campo eléctrico", "lecciones": [
        { "titulo": "Carga eléctrica y ley de Coulomb", "archivo": "L001.html" },
        { "titulo": "Campo eléctrico", "archivo": "L002.html" },
        { "titulo": "Líneas de campo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Ley de Gauss", "lecciones": [
        { "titulo": "Fluxo eléctrico", "archivo": "L005.html" },
        { "titulo": "Aplicaciones de la ley de Gauss", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Potencial eléctrico", "lecciones": [
        { "titulo": "Diferencia de potencial", "archivo": "L008.html" },
        { "titulo": "Energía potencial eléctrica", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Capacitores", "lecciones": [
        { "titulo": "Capacitancia", "archivo": "L011.html" },
        { "titulo": "Capacitores en serie y paralelo", "archivo": "L012.html" },
        { "titulo": "Energía almacenada", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Corriente y circuitos DC", "lecciones": [
        { "titulo": "Corriente eléctrica", "archivo": "L015.html" },
        { "titulo": "Resistencia y ley de Ohm", "archivo": "L016.html" },
        { "titulo": "Circuitos en serie y paralelo", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Campo magnético", "lecciones": [
        { "titulo": "Campo magnético", "archivo": "L019.html" },
        { "titulo": "Fuerza sobre cargas en movimiento", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L021.html" }
      ]},
      { "titulo": "Inducción electromagnética", "lecciones": [
        { "titulo": "Ley de Faraday", "archivo": "L022.html" },
        { "titulo": "Ley de Lenz", "archivo": "L023.html" },
        { "titulo": "Proyecto: Diseño de un circuito DC", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "phy-007",
    "cursoId": "PHY-007",
    "titulo": "Óptica",
    "descripcion": "Naturaleza de la luz, reflexión y refracción, lentes y espejos, instrumentos ópticos, interferencia, difracción, polarización.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Naturaleza de la luz", "lecciones": [
        { "titulo": "Luz como onda y partícula", "archivo": "L001.html" },
        { "titulo": "Velocidad de la luz", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Reflexión y refracción", "lecciones": [
        { "titulo": "Ley de reflexión", "archivo": "L004.html" },
        { "titulo": "Ley de Snell", "archivo": "L005.html" },
        { "titulo": "Refracción total interna", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Lentes y espejos", "lecciones": [
        { "titulo": "Espejos planos y esféricos", "archivo": "L008.html" },
        { "titulo": "Lentes delgadas", "archivo": "L009.html" },
        { "titulo": "Fórmulas de imagen", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Instrumentos ópticos", "lecciones": [
        { "titulo": "Ojo humano y corrección de visión", "archivo": "L012.html" },
        { "titulo": "Lupas y microscopios", "archivo": "L013.html" },
        { "titulo": "Telescopios", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L015.html" }
      ]},
      { "titulo": "Interferencia", "lecciones": [
        { "titulo": "Principio de superposición", "archivo": "L016.html" },
        { "titulo": "Experimento de la doble rendija", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L018.html" }
      ]},
      { "titulo": "Difracción", "lecciones": [
        { "titulo": "Difracción de una rendija", "archivo": "L019.html" },
        { "titulo": "Red de difracción", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L021.html" }
      ]},
      { "titulo": "Polarización", "lecciones": [
        { "titulo": "Luz polarizada", "archivo": "L022.html" },
        { "titulo": "Proyecto: Construcción de un telescopio simple", "archivo": "L023.html" }
      ]}
    ]
  },
  {
    "id": "phy-008",
    "cursoId": "PHY-008",
    "titulo": "Ondas y acústica",
    "descripcion": "Ondas mecánicas, ecuación de onda, sonido, acústica de espacios, interferencia de ondas, efecto Doppler, ondas estacionarias.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Ondas mecánicas", "lecciones": [
        { "titulo": "Tipos de ondas mecánicas", "archivo": "L001.html" },
        { "titulo": "Propiedades de las ondas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ecuación de onda", "lecciones": [
        { "titulo": "Ecuación de onda en una dimensión", "archivo": "L004.html" },
        { "titulo": "Velocidad de onda", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Sonido", "lecciones": [
        { "titulo": "Ondas sonoras", "archivo": "L007.html" },
        { "titulo": "Intensidad y nivel de sonido", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Acústica de espacios", "lecciones": [
        { "titulo": "Reflexión y absorción del sonido", "archivo": "L010.html" },
        { "titulo": "Reverberación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Interferencia de ondas", "lecciones": [
        { "titulo": "Interferencia constructiva y destructiva", "archivo": "L013.html" },
        { "titulo": "Ondas estacionarias en cuerdas", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Efecto Doppler", "lecciones": [
        { "titulo": "Efecto Doppler en sonido", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L017.html" }
      ]},
      { "titulo": "Ondas estacionarias", "lecciones": [
        { "titulo": "Ondas estacionarias en aire", "archivo": "L018.html" },
        { "titulo": "Proyecto: Análisis acústico de una habitación", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "phy-009",
    "cursoId": "PHY-009",
    "titulo": "Física moderna",
    "descripcion": "Relatividad especial, dualidad onda-partícula, efecto fotoeléctrico, modelo atómico de Bohr, física nuclear básica, partículas elementales.",
    "facultad": "PHY",
    "nivel": "L3",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Relatividad especial", "lecciones": [
        { "titulo": "Postulados de la relatividad especial", "archivo": "L001.html" },
        { "titulo": "Dilatación del tiempo", "archivo": "L002.html" },
        { "titulo": "Contracción de la longitud", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Dualidad onda-partícula", "lecciones": [
        { "titulo": "Luz como partícula (fotones)", "archivo": "L005.html" },
        { "titulo": "Materia como onda (de Broglie)", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Efecto fotoeléctrico", "lecciones": [
        { "titulo": "Fenómeno fotoeléctrico", "archivo": "L008.html" },
        { "titulo": "Ecuación de Einstein", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Modelo atómico de Bohr", "lecciones": [
        { "titulo": "Modelo de Bohr del átomo", "archivo": "L011.html" },
        { "titulo": "Niveles de energía", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Física nuclear básica", "lecciones": [
        { "titulo": "Núcleo atómico", "archivo": "L014.html" },
        { "titulo": "Radiactividad", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Partículas elementales", "lecciones": [
        { "titulo": "Modelo estándar", "archivo": "L017.html" },
        { "titulo": "Proyecto: Análisis del efecto fotoeléctrico", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "phy-010",
    "cursoId": "PHY-010",
    "titulo": "Mecánica cuántica",
    "descripcion": "Formalismo cuántico, ecuación de Schrödinger, estados propios, operadores, túnel cuántico, espín, átomo de hidrógeno, perturbación (intro).",
    "facultad": "PHY",
    "nivel": "L3-L4",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Formalismo cuántico", "lecciones": [
        { "titulo": "Función de onda", "archivo": "L001.html" },
        { "titulo": "Interpretación de Born", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ecuación de Schrödinger", "lecciones": [
        { "titulo": "Ecuación de Schrödinger dependiente del tiempo", "archivo": "L004.html" },
        { "titulo": "Ecuación de Schrödinger independiente del tiempo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Estados propios y operadores", "lecciones": [
        { "titulo": "Operadores cuánticos", "archivo": "L007.html" },
        { "titulo": "Valores esperados", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Túnel cuántico", "lecciones": [
        { "titulo": "Barrera de potencial", "archivo": "L010.html" },
        { "titulo": "Túnel cuántico", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Espín", "lecciones": [
        { "titulo": "Espín del electrón", "archivo": "L013.html" },
        { "titulo": "Principio de exclusión de Pauli", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Átomo de hidrógeno", "lecciones": [
        { "titulo": "Solución para el átomo de hidrógeno", "archivo": "L016.html" },
        { "titulo": "Números cuánticos", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Perturbación (intro)", "lecciones": [
        { "titulo": "Teoría de perturbaciones", "archivo": "L019.html" },
        { "titulo": "Proyecto: Simulación de un pozo de potencial cuántico", "archivo": "L020.html" }
      ]}
    ]
  },
  {
    "id": "eng-001",
    "cursoId": "ENG-001",
    "titulo": "Ingeniería de materiales",
    "descripcion": "Propiedades de materiales, metales, polímeros, cerámicas, compuestos, selección de materiales, pruebas mecánicas, tratamiento térmico, corrosión.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Propiedades de materiales", "lecciones": [
        { "titulo": "Propiedades mecánicas", "archivo": "L001.html" },
        { "titulo": "Propiedades físicas y químicas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Metales", "lecciones": [
        { "titulo": "Estructura cristalina de metales", "archivo": "L004.html" },
        { "titulo": "Aleaciones", "archivo": "L005.html" },
        { "titulo": "Diagramas de fases", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Polímeros", "lecciones": [
        { "titulo": "Estructura de polímeros", "archivo": "L008.html" },
        { "titulo": "Propiedades de polímeros", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Cerámicas", "lecciones": [
        { "titulo": "Estructura de cerámicas", "archivo": "L011.html" },
        { "titulo": "Propiedades de cerámicas", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Compuestos", "lecciones": [
        { "titulo": "Materiales compuestos", "archivo": "L014.html" },
        { "titulo": "Tipos de compuestos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Selección de materiales", "lecciones": [
        { "titulo": "Criterios de selección", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Pruebas mecánicas", "lecciones": [
        { "titulo": "Ensayos de tracción", "archivo": "L019.html" },
        { "titulo": "Ensayos de dureza", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 7", "archivo": "L021.html" }
      ]},
      { "titulo": "Tratamiento térmico y corrosión", "lecciones": [
        { "titulo": "Tratamientos térmicos", "archivo": "L022.html" },
        { "titulo": "Corrosión y prevención", "archivo": "L023.html" },
        { "titulo": "Proyecto: Selección de materiales para un componente mecánico", "archivo": "L024.html" }
      ]}
    ]
  },
  {
    "id": "eng-002",
    "cursoId": "ENG-002",
    "titulo": "Circuitos eléctricos",
    "descripcion": "Circuitos DC, ley de Ohm, leyes de Kirchhoff, análisis de nodos y mallas, teoremas (Thevenin, Norton), capacitores e inductores en DC, respuesta transitoria simple.",
    "facultad": "PHY",
    "nivel": "L1-L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Circuitos DC", "lecciones": [
        { "titulo": "Componentes de circuitos DC", "archivo": "L001.html" },
        { "titulo": "Símbolos de circuitos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Ley de Ohm", "lecciones": [
        { "titulo": "Voltaje, corriente y resistencia", "archivo": "L004.html" },
        { "titulo": "Aplicaciones de la ley de Ohm", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Leyes de Kirchhoff", "lecciones": [
        { "titulo": "Ley de corrientes de Kirchhoff", "archivo": "L007.html" },
        { "titulo": "Ley de voltajes de Kirchhoff", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Análisis de nodos y mallas", "lecciones": [
        { "titulo": "Análisis por nodos", "archivo": "L010.html" },
        { "titulo": "Análisis por mallas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Teoremas de Thevenin y Norton", "lecciones": [
        { "titulo": "Teorema de Thevenin", "archivo": "L013.html" },
        { "titulo": "Teorema de Norton", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Capacitores e inductores", "lecciones": [
        { "titulo": "Capacitores en DC", "archivo": "L016.html" },
        { "titulo": "Inductores en DC", "archivo": "L017.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L018.html" }
      ]},
      { "titulo": "Respuesta transitoria simple", "lecciones": [
        { "titulo": "Circuitos RC", "archivo": "L019.html" },
        { "titulo": "Circuitos RL", "archivo": "L020.html" },
        { "titulo": "Proyecto: Diseño de un circuito de alimentación", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "eng-003",
    "cursoId": "ENG-003",
    "titulo": "Electrónica",
    "descripcion": "Diodos, transistores (BJT, MOSFET), amplificadores, puertas lógicas, circuitos integrados, fuentes de alimentación, osciladores simples.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Diodos", "lecciones": [
        { "titulo": "Diodo PN", "archivo": "L001.html" },
        { "titulo": "Diodos especiales", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Transistores BJT y MOSFET", "lecciones": [
        { "titulo": "Transistores bipolar (BJT)", "archivo": "L004.html" },
        { "titulo": "Transistores de efecto de campo (MOSFET)", "archivo": "L005.html" },
        { "titulo": "Configuraciones de transistor", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Amplificadores", "lecciones": [
        { "titulo": "Amplificadores de emisor común", "archivo": "L008.html" },
        { "titulo": "Amplificadores operacionales", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Puertas lógicas", "lecciones": [
        { "titulo": "Puertas básicas (AND, OR, NOT)", "archivo": "L011.html" },
        { "titulo": "Puertas universales (NAND, NOR)", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Circuitos integrados", "lecciones": [
        { "titulo": "Tipos de circuitos integrados", "archivo": "L014.html" },
        { "titulo": "Familias lógicas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Fuentes de alimentación", "lecciones": [
        { "titulo": "Fuentes lineales", "archivo": "L017.html" },
        { "titulo": "Fuentes conmutadas", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L019.html" }
      ]},
      { "titulo": "Osciladores simples", "lecciones": [
        { "titulo": "Osciladores RC", "archivo": "L020.html" },
        { "titulo": "Osciladores LC", "archivo": "L021.html" },
        { "titulo": "Proyecto: Amplificador de audio simple", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "eng-004",
    "cursoId": "ENG-004",
    "titulo": "Señales y sistemas",
    "descripcion": "Señales continuas y discretas, sistemas LTI, convolución, serie de Fourier, transformada de Fourier, transformada Z, respuesta en frecuencia.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Señales continuas y discretas", "lecciones": [
        { "titulo": "Señales continuas", "archivo": "L001.html" },
        { "titulo": "Señales discretas", "archivo": "L002.html" },
        { "titulo": "Operaciones sobre señales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistemas LTI", "lecciones": [
        { "titulo": "Sistemas lineales e invariantes en el tiempo", "archivo": "L005.html" },
        { "titulo": "Respuesta al impulso", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Convolución", "lecciones": [
        { "titulo": "Convolución continua", "archivo": "L008.html" },
        { "titulo": "Convolución discreta", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Serie de Fourier", "lecciones": [
        { "titulo": "Serie de Fourier trigonométrica", "archivo": "L011.html" },
        { "titulo": "Serie de Fourier exponencial", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Transformada de Fourier", "lecciones": [
        { "titulo": "Transformada de Fourier continua", "archivo": "L014.html" },
        { "titulo": "Transformada de Fourier discreta (DFT)", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Transformada Z", "lecciones": [
        { "titulo": "Transformada Z", "archivo": "L017.html" },
        { "titulo": "Región de convergencia", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L019.html" }
      ]},
      { "titulo": "Respuesta en frecuencia", "lecciones": [
        { "titulo": "Función de transferencia", "archivo": "L020.html" },
        { "titulo": "Diagramas de Bode", "archivo": "L021.html" },
        { "titulo": "Proyecto: Análisis de frecuencia de una señal de audio", "archivo": "L022.html" }
      ]}
    ]
  },
  {
    "id": "eng-005",
    "cursoId": "ENG-005",
    "titulo": "Control automático",
    "descripcion": "Sistemas de control, lazo abierto vs cerrado, función de transferencia, diagrama de bloques, estabilidad (criterio de Routh-Hurwitz, lugar de las raíces), control PID, diseño de controladores.",
    "facultad": "PHY",
    "nivel": "L3",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Sistemas de control", "lecciones": [
        { "titulo": "Lazo abierto vs lazo cerrado", "archivo": "L001.html" },
        { "titulo": "Componentes de un sistema de control", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Función de transferencia", "lecciones": [
        { "titulo": "Definición y propiedades", "archivo": "L004.html" },
        { "titulo": "Polos y ceros", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Diagrama de bloques", "lecciones": [
        { "titulo": "Reducción de diagramas de bloques", "archivo": "L007.html" },
        { "titulo": "Diagramas de flujo de señales", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Estabilidad", "lecciones": [
        { "titulo": "Criterio de Routh-Hurwitz", "archivo": "L010.html" },
        { "titulo": "Lugar de las raíces", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Lugar de las raíces", "lecciones": [
        { "titulo": "Construcción del lugar de las raíces", "archivo": "L013.html" },
        { "titulo": "Análisis de estabilidad con RL", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Control PID", "lecciones": [
        { "titulo": "Control proporcional (P)", "archivo": "L016.html" },
        { "titulo": "Control PI y PD", "archivo": "L017.html" },
        { "titulo": "Control PID", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L019.html" }
      ]},
      { "titulo": "Diseño de controladores", "lecciones": [
        { "titulo": "Diseño en el dominio del tiempo", "archivo": "L020.html" },
        { "titulo": "Proyecto: Control de temperatura con PID", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "eng-rob-001",
    "cursoId": "ENG-ROB-001",
    "titulo": "Robótica",
    "descripcion": "Cinemática directa e inversa, dinámica de robots, sensores robóticos, actuadores, planificación de trayectorias, control de brazos robóticos, introducción a ROS.",
    "facultad": "PHY",
    "nivel": "L3",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Cinemática de robots", "lecciones": [
        { "titulo": "Cinemática directa", "archivo": "L001.html" },
        { "titulo": "Cinemática inversa", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Dinámica robótica", "lecciones": [
        { "titulo": "Ecuaciones de movimiento de robots", "archivo": "L004.html" },
        { "titulo": "Dinámica de brazos robóticos", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Sensores y actuadores", "lecciones": [
        { "titulo": "Sensores robóticos", "archivo": "L007.html" },
        { "titulo": "Actuadores (motores, servos)", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Planificación de trayectorias", "lecciones": [
        { "titulo": "Trayectorias en el espacio articulado", "archivo": "L010.html" },
        { "titulo": "Trayectorias en el espacio cartesiano", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Control de brazos robóticos", "lecciones": [
        { "titulo": "Control de posición", "archivo": "L013.html" },
        { "titulo": "Control de fuerza", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Introducción a ROS", "lecciones": [
        { "titulo": "Robot Operating System", "archivo": "L016.html" },
        { "titulo": "Nodos y tópicos en ROS", "archivo": "L017.html" },
        { "titulo": "Proyecto: Brazo robótico controlado", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "eng-006",
    "cursoId": "ENG-006",
    "titulo": "Automatización industrial",
    "descripcion": "Automatización de procesos industriales, PLC (Controladores Lógicos Programables), programación en lenguaje de escalera, SCADA, sensores industriales, actuadores industriales, HMI.",
    "facultad": "PHY",
    "nivel": "L3",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Automatización industrial", "lecciones": [
        { "titulo": "Sistemas de automatización", "archivo": "L001.html" },
        { "titulo": "Ventajas de la automatización", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "PLC y lenguaje de escalera", "lecciones": [
        { "titulo": "Arquitectura de PLC", "archivo": "L004.html" },
        { "titulo": "Lenguaje de escalera", "archivo": "L005.html" },
        { "titulo": "Programación en escalera", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "SCADA", "lecciones": [
        { "titulo": "Sistemas SCADA", "archivo": "L008.html" },
        { "titulo": "Monitoreo y control SCADA", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Sensores industriales", "lecciones": [
        { "titulo": "Sensores de proximidad", "archivo": "L011.html" },
        { "titulo": "Sensores de presión y temperatura", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Actuadores industriales", "lecciones": [
        { "titulo": "Válvulas y actuadores neumáticos", "archivo": "L014.html" },
        { "titulo": "Actuadores hidráulicos y eléctricos", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "HMI", "lecciones": [
        { "titulo": "Interfaces hombre-máquina", "archivo": "L017.html" },
        { "titulo": "Diseño de pantallas HMI", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L019.html" }
      ]},
      { "titulo": "Integración de sistemas", "lecciones": [
        { "titulo": "Integración de PLC, SCADA y sensores", "archivo": "L020.html" },
        { "titulo": "Proyecto: Sistema de automatización de línea de producción", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "eng-007",
    "cursoId": "ENG-007",
    "titulo": "Internet de las cosas",
    "descripcion": "Arquitectura de IoT, dispositivos IoT, protocolos (MQTT, CoAP, LoRaWAN), conectividad, plataformas IoT, seguridad de IoT, prototipado con microcontroladores.",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Arquitectura de IoT", "lecciones": [
        { "titulo": "Capas de arquitectura IoT", "archivo": "L001.html" },
        { "titulo": "Dispositivos finales y gateways", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Dispositivos IoT", "lecciones": [
        { "titulo": "Microcontroladores para IoT", "archivo": "L004.html" },
        { "titulo": "Sensores para IoT", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Protocolos de IoT", "lecciones": [
        { "titulo": "MQTT", "archivo": "L007.html" },
        { "titulo": "CoAP", "archivo": "L008.html" },
        { "titulo": "LoRaWAN", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Conectividad", "lecciones": [
        { "titulo": "Conectividad inalámbrica", "archivo": "L011.html" },
        { "titulo": "Redes de área amplia (LPWAN)", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Plataformas IoT", "lecciones": [
        { "titulo": "Plataformas en la nube para IoT", "archivo": "L014.html" },
        { "titulo": "Gestión de dispositivos IoT", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Seguridad de IoT", "lecciones": [
        { "titulo": "Amenazas en IoT", "archivo": "L017.html" },
        { "titulo": "Cifrado y autenticación en IoT", "archivo": "L018.html" },
        { "titulo": "Evaluación módulo 6", "archivo": "L019.html" }
      ]},
      { "titulo": "Prototipado con microcontroladores", "lecciones": [
        { "titulo": "Arduino y ESP32", "archivo": "L020.html" },
        { "titulo": "Proyecto: Estación meteorológica IoT", "archivo": "L021.html" }
      ]}
    ]
  },
  {
    "id": "eng-008",
    "cursoId": "ENG-008",
    "titulo": "Sistemas de energía",
    "descripcion": "Generación de energía eléctrica, transmisión y distribución, sistemas de potencia, energía renovable (solar, eólica), almacenamiento de energía, redes inteligentes (smart grids).",
    "facultad": "PHY",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Generación de energía", "lecciones": [
        { "titulo": "Centrales de generación", "archivo": "L001.html" },
        { "titulo": "Generadores eléctricos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Transmisión y distribución", "lecciones": [
        { "titulo": "Líneas de transmisión", "archivo": "L004.html" },
        { "titulo": "Subestaciones", "archivo": "L005.html" },
        { "titulo": "Redes de distribución", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Sistemas de potencia", "lecciones": [
        { "titulo": "Análisis de sistemas de potencia", "archivo": "L008.html" },
        { "titulo": "Flujos de potencia", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Energía renovable (solar, eólica)", "lecciones": [
        { "titulo": "Energía solar fotovoltaica", "archivo": "L011.html" },
        { "titulo": "Energía eólica", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Almacenamiento de energía", "lecciones": [
        { "titulo": "Baterías y almacenamiento", "archivo": "L014.html" },
        { "titulo": "Otras tecnologías de almacenamiento", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Redes inteligentes (smart grids)", "lecciones": [
        { "titulo": "Conceptos de redes inteligentes", "archivo": "L017.html" },
        { "titulo": "Medición avanzada y automatización", "archivo": "L018.html" },
        { "titulo": "Proyecto: Diseño de un sistema solar residencial", "archivo": "L019.html" }
      ]}
    ]
  }
];
