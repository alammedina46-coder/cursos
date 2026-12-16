// ============================================================================
// Open Knowledge - Definición de cursos HLT faltantes (15 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ CIENCIAS DE LA SALUD — 15 cursos ============

  {
    "id": "hlt-002",
    "cursoId": "HLT-002",
    "titulo": "Fisiología humana",
    "subtitulo": "Funciones del cuerpo humano, homeostasis y sistemas fisiológicos",
    "descripcion": "Funciones del cuerpo humano, homeostasis, sistemas fisiológicos, regulación de funciones, integración de sistemas, fisiología del ejercicio básica.",
    "facultad": "HLT",
    "nivel": "L1",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Funciones corporales", "lecciones": [
        { "titulo": "Células y tejidos", "archivo": "L001.html" },
        { "titulo": "Sistemas de órganos", "archivo": "L002.html" },
        { "titulo": "Homeostasis", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistemas fisiológicos", "lecciones": [
        { "titulo": "Sistema nervioso", "archivo": "L005.html" },
        { "titulo": "Sistema endocrino", "archivo": "L006.html" },
        { "titulo": "Sistema circulatorio", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Regulación e integración", "lecciones": [
        { "titulo": "Mecanismos de regulación", "archivo": "L009.html" },
        { "titulo": "Integración de sistemas", "archivo": "L010.html" },
        { "titulo": "Retroalimentación negativa", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Fisiología del ejercicio básica", "lecciones": [
        { "titulo": "Respuesta aguda al ejercicio", "archivo": "L013.html" },
        { "titulo": "Respuesta cardiorrespiratoria", "archivo": "L014.html" },
        { "titulo": "Respuesta musculoesquelética", "archivo": "L015.html" },
        { "titulo": "Proyecto: Informe de fisiología de un sistema corporal", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-003",
    "cursoId": "HLT-003",
    "titulo": "Biomecánica",
    "subtitulo": "Aplicación de la mecánica al cuerpo humano y análisis del movimiento",
    "descripcion": "Aplicación de la mecánica al cuerpo humano, movimiento articular, fuerzas en el cuerpo, análisis del movimiento, ergonomía, prevención de lesiones biomecánicas.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Mecánica del cuerpo humano", "lecciones": [
        { "titulo": "Leyes de Newton aplicadas", "archivo": "L001.html" },
        { "titulo": "Fuerzas en el cuerpo", "archivo": "L002.html" },
        { "titulo": "Palancas articulares", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Movimiento articular", "lecciones": [
        { "titulo": "Tipos de articulaciones", "archivo": "L005.html" },
        { "titulo": "Rangos de movimiento", "archivo": "L006.html" },
        { "titulo": "Planos y ejes del movimiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis del movimiento", "lecciones": [
        { "titulo": "Cinetica y cinemática", "archivo": "L009.html" },
        { "titulo": "Centro de gravedad", "archivo": "L010.html" },
        { "titulo": "Estabilidad corporal", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ergonomía y prevención", "lecciones": [
        { "titulo": "Principios ergonómicos", "archivo": "L013.html" },
        { "titulo": "Postura y ergonomía", "archivo": "L014.html" },
        { "titulo": "Prevención de lesiones biomecánicas", "archivo": "L015.html" },
        { "titulo": "Proyecto: Análisis biomecánico de un gesto deportivo", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-004",
    "cursoId": "HLT-004",
    "titulo": "Fisiología del ejercicio",
    "subtitulo": "Respuesta del cuerpo al ejercicio y sistemas energéticos",
    "descripcion": "Respuesta del cuerpo al ejercicio, sistemas energéticos, adaptación al entrenamiento, fatiga, recuperación, límites del rendimiento humano.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Respuesta al ejercicio", "lecciones": [
        { "titulo": "Respuesta cardíaca", "archivo": "L001.html" },
        { "titulo": "Respuesta respiratoria", "archivo": "L002.html" },
        { "titulo": "Respuesta metabólica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistemas energéticos", "lecciones": [
        { "titulo": "Sistema fosfágeno", "archivo": "L005.html" },
        { "titulo": "Glucólisis", "archivo": "L006.html" },
        { "titulo": "Sistema aeróbico", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Adaptación al entrenamiento", "lecciones": [
        { "titulo": "Adaptaciones cardíacas", "archivo": "L009.html" },
        { "titulo": "Adaptaciones musculares", "archivo": "L010.html" },
        { "titulo": "Adaptaciones respiratorias", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Fatiga, recuperación y límites", "lecciones": [
        { "titulo": "Fatiga central y periférica", "archivo": "L013.html" },
        { "titulo": "Recuperación fisiológica", "archivo": "L014.html" },
        { "titulo": "Límites del rendimiento humano", "archivo": "L015.html" },
        { "titulo": "Proyecto: Análisis de respuesta fisiológica al ejercicio", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-005",
    "cursoId": "HLT-005",
    "titulo": "Nutrición humana",
    "subtitulo": "Nutrientes esenciales, digestión y dietas equilibradas",
    "descripcion": "Nutrientes esenciales, macronutrientes y micronutrientes, digestión y absorción, requerimientos nutricionales, etiquetado de alimentos, dietas equilibradas.",
    "facultad": "HLT",
    "nivel": "L1",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Nutrientes esenciales", "lecciones": [
        { "titulo": "Macronutrientes", "archivo": "L001.html" },
        { "titulo": "Micronutrientes", "archivo": "L002.html" },
        { "titulo": "Agua y fibra", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Digestión y absorción", "lecciones": [
        { "titulo": "Proceso digestivo", "archivo": "L005.html" },
        { "titulo": "Absorción de nutrientes", "archivo": "L006.html" },
        { "titulo": "Sistema gastrointestinal", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Requerimientos y etiquetado", "lecciones": [
        { "titulo": "Requerimientos nutricionales", "archivo": "L009.html" },
        { "titulo": "Etiquetado de alimentos", "archivo": "L010.html" },
        { "titulo": "Guías alimentarias", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Dietas equilibradas", "lecciones": [
        { "titulo": "Planificación de dietas", "archivo": "L013.html" },
        { "titulo": "Dietas especiales", "archivo": "L014.html" },
        { "titulo": "Nutrición en el ciclo vital", "archivo": "L015.html" },
        { "titulo": "Proyecto: Plan de alimentación equilibrada", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-006",
    "cursoId": "HLT-006",
    "titulo": "Bioquímica humana",
    "subtitulo": "Procesos bioquímicos, metabolismo y bioenergética del cuerpo humano",
    "descripcion": "Procesos bioquímicos en el cuerpo humano, metabolismo de carbohidratos, lípidos y proteínas, bioenergética, enzimas humanas, vitaminas y cofactores.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Metabolismo de carbohidratos", "lecciones": [
        { "titulo": "Glucólisis", "archivo": "L001.html" },
        { "titulo": "Ciclo de Krebs", "archivo": "L002.html" },
        { "titulo": "Cadena respiratoria", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Metabolismo de lípidos y proteínas", "lecciones": [
        { "titulo": "Beta-oxidación", "archivo": "L005.html" },
        { "titulo": "Síntesis de ácidos grasos", "archivo": "L006.html" },
        { "titulo": "Metabolismo de aminoácidos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Bioenergética y enzimas", "lecciones": [
        { "titulo": "ATP y bioenergética", "archivo": "L009.html" },
        { "titulo": "Enzimas humanas", "archivo": "L010.html" },
        { "titulo": "Regulación enzimática", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Vitaminas y cofactores", "lecciones": [
        { "titulo": "Vitaminas hidrosolubles", "archivo": "L013.html" },
        { "titulo": "Vitaminas liposolubles", "archivo": "L014.html" },
        { "titulo": "Cofactores y coenzimas", "archivo": "L015.html" },
        { "titulo": "Proyecto: Análisis de una ruta metabólica humana", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-007",
    "cursoId": "HLT-007",
    "titulo": "Ciencias del entrenamiento",
    "subtitulo": "Principios del entrenamiento, periodización y diseño de programas",
    "descripcion": "Principios del entrenamiento, periodización, tipos de entrenamiento (fuerza, resistencia, flexibilidad), evaluación de condición física, diseño de programas de entrenamiento.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Principios del entrenamiento", "lecciones": [
        { "titulo": "Sobrecarga progresiva", "archivo": "L001.html" },
        { "titulo": "Especificidad", "archivo": "L002.html" },
        { "titulo": "Individualización", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Periodización", "lecciones": [
        { "titulo": "Ciclos de entrenamiento", "archivo": "L005.html" },
        { "titulo": "Periodización lineal", "archivo": "L006.html" },
        { "titulo": "Periodización ondulante", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Tipos de entrenamiento", "lecciones": [
        { "titulo": "Entrenamiento de fuerza", "archivo": "L009.html" },
        { "titulo": "Entrenamiento de resistencia", "archivo": "L010.html" },
        { "titulo": "Entrenamiento de flexibilidad", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Evaluación y diseño de programas", "lecciones": [
        { "titulo": "Evaluación de condición física", "archivo": "L013.html" },
        { "titulo": "Diseño de programas", "archivo": "L014.html" },
        { "titulo": "Monitoreo del progreso", "archivo": "L015.html" },
        { "titulo": "Proyecto: Programa de entrenamiento personalizado", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-008",
    "cursoId": "HLT-008",
    "titulo": "Hipertrofia muscular",
    "subtitulo": "Mecanismos de hipertrofia y entrenamiento de fuerza para ganancia muscular",
    "descripcion": "Mecanismos de hipertrofia, entrenamiento de fuerza para hipertrofia, volumen e intensidad, progresión, nutrición para hipertrofia, suplementación básica.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Mecanismos de hipertrofia", "lecciones": [
        { "titulo": "Tensión mecánica", "archivo": "L001.html" },
        { "titulo": "Estrés metabólico", "archivo": "L002.html" },
        { "titulo": "Daño muscular", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Entrenamiento de fuerza para hipertrofia", "lecciones": [
        { "titulo": "Rangos de repeticiones", "archivo": "L005.html" },
        { "titulo": "Ejercicios compuestos", "archivo": "L006.html" },
        { "titulo": "Ejercicios de aislamiento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Volumen, intensidad y progresión", "lecciones": [
        { "titulo": "Volumen de entrenamiento", "archivo": "L009.html" },
        { "titulo": "Intensidad y RIR", "archivo": "L010.html" },
        { "titulo": "Progresión de carga", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Nutrición y suplementación", "lecciones": [
        { "titulo": "Nutrición para hipertrofia", "archivo": "L013.html" },
        { "titulo": "Suplementación básica", "archivo": "L014.html" },
        { "titulo": "Timing de nutrientes", "archivo": "L015.html" },
        { "titulo": "Proyecto: Programa de hipertrofia de 8 semanas", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-009",
    "cursoId": "HLT-009",
    "titulo": "Fuerza y potencia",
    "subtitulo": "Entrenamiento de fuerza máxima, potencia explosiva y pliometría",
    "descripcion": "Entrenamiento de fuerza máxima, potencia explosiva, pliometría, levantamiento olímpico (intro), prueba de fuerza (1RM), programación de fuerza y potencia.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Fuerza máxima", "lecciones": [
        { "titulo": "Principios de fuerza máxima", "archivo": "L001.html" },
        { "titulo": "Adaptaciones neurales", "archivo": "L002.html" },
        { "titulo": "Ejercicios de fuerza máxima", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Potencia explosiva y pliometría", "lecciones": [
        { "titulo": "Fuerza-velocidad", "archivo": "L005.html" },
        { "titulo": "Pliometría", "archivo": "L006.html" },
        { "titulo": "Ejercicios pliométricos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Levantamiento olímpico y pruebas", "lecciones": [
        { "titulo": "Levantamiento olímpico intro", "archivo": "L009.html" },
        { "titulo": "Prueba de fuerza 1RM", "archivo": "L010.html" },
        { "titulo": "Programación de fuerza", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Programación de fuerza y potencia", "lecciones": [
        { "titulo": "Diseño de programas de fuerza", "archivo": "L013.html" },
        { "titulo": "Diseño de programas de potencia", "archivo": "L014.html" },
        { "titulo": "Periodización para atletas", "archivo": "L015.html" },
        { "titulo": "Proyecto: Programa de fuerza y potencia para un atleta", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-010",
    "cursoId": "HLT-010",
    "titulo": "Resistencia cardiovascular",
    "subtitulo": "Entrenamiento de resistencia aeróbica y zonas de frecuencia cardíaca",
    "descripcion": "Entrenamiento de resistencia aeróbica, zonas de frecuencia cardíaca, entrenamiento continuo vs intervalos, prueba de VO2 máx (intro), programación de resistencia, monitoreo del esfuerzo.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Entrenamiento de resistencia aeróbica", "lecciones": [
        { "titulo": "Base aeróbica", "archivo": "L001.html" },
        { "titulo": "Entrenamiento continuo", "archivo": "L002.html" },
        { "titulo": "Entrenamiento por intervalos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Zonas de frecuencia cardíaca", "lecciones": [
        { "titulo": "Frecuencia cardíaca máxima", "archivo": "L005.html" },
        { "titulo": "Zonas de entrenamiento", "archivo": "L006.html" },
        { "titulo": "Monitoreo del esfuerzo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "VO2 máx y capacidad aeróbica", "lecciones": [
        { "titulo": "VO2 máx", "archivo": "L009.html" },
        { "titulo": "Umbral de lactato", "archivo": "L010.html" },
        { "titulo": "Economía de movimiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Programación de resistencia", "lecciones": [
        { "titulo": "Programación para 10K", "archivo": "L013.html" },
        { "titulo": "Periodización de resistencia", "archivo": "L014.html" },
        { "titulo": "Monitoreo y ajustes", "archivo": "L015.html" },
        { "titulo": "Proyecto: Programa de resistencia para una carrera de 10K", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-011",
    "cursoId": "HLT-011",
    "titulo": "Movilidad y flexibilidad",
    "subtitulo": "Movilidad articular, flexibilidad muscular y rutinas de movilidad",
    "descripcion": "Movilidad articular, flexibilidad muscular, estiramientos estáticos y dinámicos, rango de movimiento, prevención de lesiones por falta de movilidad, rutinas de movilidad.",
    "facultad": "HLT",
    "nivel": "L1",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Movilidad articular", "lecciones": [
        { "titulo": "Tipos de movilidad", "archivo": "L001.html" },
        { "titulo": "Movilidad de cadera", "archivo": "L002.html" },
        { "titulo": "Movilidad de hombro", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Flexibilidad muscular", "lecciones": [
        { "titulo": "Tipos de flexibilidad", "archivo": "L005.html" },
        { "titulo": "Reflejo miotático", "archivo": "L006.html" },
        { "titulo": "Longitud muscular", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Estiramientos", "lecciones": [
        { "titulo": "Estiramientos estáticos", "archivo": "L009.html" },
        { "titulo": "Estiramientos dinámicos", "archivo": "L010.html" },
        { "titulo": "Estiramientos PNF", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Prevención y rutinas", "lecciones": [
        { "titulo": "Prevención de lesiones", "archivo": "L013.html" },
        { "titulo": "Rutinas de movilidad", "archivo": "L014.html" },
        { "titulo": "Evaluación de rango de movimiento", "archivo": "L015.html" },
        { "titulo": "Proyecto: Rutina de movilidad personalizada", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-012",
    "cursoId": "HLT-012",
    "titulo": "Recuperación",
    "subtitulo": "Recuperación post-entrenamiento, sueño y técnicas de recuperación",
    "descripcion": "Recuperación post-entrenamiento, sueño, descanso activo, técnicas de recuperación (masaje, crioterapia, compresión), señalamiento de fatiga sobreentrenamiento, equilibrio entrenamiento-recuperación.",
    "facultad": "HLT",
    "nivel": "L1",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Recuperación post-entrenamiento", "lecciones": [
        { "titulo": "Fisiología de la recuperación", "archivo": "L001.html" },
        { "titulo": "Fases de recuperación", "archivo": "L002.html" },
        { "titulo": "Factores de recuperación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sueño y descanso activo", "lecciones": [
        { "titulo": "Sueño y rendimiento", "archivo": "L005.html" },
        { "titulo": "Descanso activo", "archivo": "L006.html" },
        { "titulo": "Higiene del sueño", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Técnicas de recuperación", "lecciones": [
        { "titulo": "Masaje y liberación miofascial", "archivo": "L009.html" },
        { "titulo": "Crioterapia y compresión", "archivo": "L010.html" },
        { "titulo": "Contraste de temperatura", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Fatiga y sobreentrenamiento", "lecciones": [
        { "titulo": "Señalamiento de fatiga", "archivo": "L013.html" },
        { "titulo": "Sobreentrenamiento", "archivo": "L014.html" },
        { "titulo": "Equilibrio entrenamiento-recuperación", "archivo": "L015.html" },
        { "titulo": "Proyecto: Plan de recuperación para un atleta", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-013",
    "cursoId": "HLT-013",
    "titulo": "Sueño",
    "subtitulo": "Fisiología del sueño, ciclos del sueño e higiene del sueño",
    "descripcion": "Fisiología del sueño, ciclos del sueño, higiene del sueño, trastornos del sueño (intro), relación sueño-rendimiento, estrategias para mejorar el sueño.",
    "facultad": "HLT",
    "nivel": "L1",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Fisiología del sueño", "lecciones": [
        { "titulo": "Arquitectura del sueño", "archivo": "L001.html" },
        { "titulo": "Ciclos del sueño", "archivo": "L002.html" },
        { "titulo": "Etapas del sueño", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Higiene del sueño", "lecciones": [
        { "titulo": "Principios de higiene del sueño", "archivo": "L005.html" },
        { "titulo": "Ambiente para dormir", "archivo": "L006.html" },
        { "titulo": "Rutinas antes de dormir", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Trastornos y rendimiento", "lecciones": [
        { "titulo": "Trastornos del sueño intro", "archivo": "L009.html" },
        { "titulo": "Sueño y rendimiento físico", "archivo": "L010.html" },
        { "titulo": "Sueño y rendimiento cognitivo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Estrategias para mejorar el sueño", "lecciones": [
        { "titulo": "Estrategias de mejora", "archivo": "L013.html" },
        { "titulo": "Diario de sueño", "archivo": "L014.html" },
        { "titulo": "Análisis de patrones", "archivo": "L015.html" },
        { "titulo": "Proyecto: Diario de sueño y plan de mejora", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-014",
    "cursoId": "HLT-014",
    "titulo": "Psicología deportiva",
    "subtitulo": "Aspectos psicológicos del deporte, motivación y resiliencia",
    "descripcion": "Aspectos psicológicos del deporte, motivación, concentración, ansiedad competitiva, visualización, establecimiento de metas, resiliencia deportiva.",
    "facultad": "HLT",
    "nivel": "L2",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Motivación deportiva", "lecciones": [
        { "titulo": "Tipos de motivación", "archivo": "L001.html" },
        { "titulo": "Teorías de motivación", "archivo": "L002.html" },
        { "titulo": "Motivación intrínseca y extrínseca", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Concentración y ansiedad", "lecciones": [
        { "titulo": "Concentración en el deporte", "archivo": "L005.html" },
        { "titulo": "Ansiedad competitiva", "archivo": "L006.html" },
        { "titulo": "Gestión de la ansiedad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Visualización y metas", "lecciones": [
        { "titulo": "Visualización y imagery", "archivo": "L009.html" },
        { "titulo": "Establecimiento de metas", "archivo": "L010.html" },
        { "titulo": "Metas SMART en el deporte", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Resiliencia deportiva", "lecciones": [
        { "titulo": "Resiliencia y afrontamiento", "archivo": "L013.html" },
        { "titulo": "Mente de crecimiento", "archivo": "L014.html" },
        { "titulo": "Habilidades mentales", "archivo": "L015.html" },
        { "titulo": "Proyecto: Plan de habilidades mentales para un atleta", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-015",
    "cursoId": "HLT-015",
    "titulo": "Medicina basada en evidencia",
    "subtitulo": "Principios de medicina basada en evidencia y evaluación de estudios clínicos",
    "descripcion": "Principios de medicina basada en evidencia, búsqueda de evidencia científica, evaluación de estudios clínicos, jerarquía de evidencia, aplicación clínica, limitaciones de la evidencia.",
    "facultad": "HLT",
    "nivel": "L3",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Medicina basada en evidencia", "lecciones": [
        { "titulo": "Principios de MBE", "archivo": "L001.html" },
        { "titulo": "Historia de la MBE", "archivo": "L002.html" },
        { "titulo": "Aplicación clínica", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Búsqueda de evidencia", "lecciones": [
        { "titulo": "Bases de datos médicas", "archivo": "L005.html" },
        { "titulo": "Estrategias de búsqueda", "archivo": "L006.html" },
        { "titulo": "PICO y preguntas clínicas", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Evaluación de estudios clínicos", "lecciones": [
        { "titulo": "Tipos de estudios", "archivo": "L009.html" },
        { "titulo": "Validez interna y externa", "archivo": "L010.html" },
        { "titulo": "Sesgo y confusión", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Jerarquía y aplicación de la evidencia", "lecciones": [
        { "titulo": "Jerarquía de evidencia", "archivo": "L013.html" },
        { "titulo": "Revisiones sistemáticas y meta-análisis", "archivo": "L014.html" },
        { "titulo": "Limitaciones de la evidencia", "archivo": "L015.html" },
        { "titulo": "Proyecto: Revisión de evidencia sobre una intervención de salud", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "hlt-016",
    "cursoId": "HLT-016",
    "titulo": "Neurofisiología",
    "subtitulo": "Funcionamiento del sistema nervioso, potenciales de acción y transmisión sináptica",
    "descripcion": "Funcionamiento del sistema nervioso, potenciales de acción, transmisión sináptica, sistemas sensoriales y motores, reflejos, sistema nervioso autónomo, fisiología de trastornos neurológicos.",
    "facultad": "HLT",
    "nivel": "L3",
    "color": "#fb923c",
    "modulos": [
      { "titulo": "Funcionamiento del sistema nervioso", "lecciones": [
        { "titulo": "Neuronas y glía", "archivo": "L001.html" },
        { "titulo": "Organización del SNC y SNP", "archivo": "L002.html" },
        { "titulo": "Potencial de membrana", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Potenciales de acción y sinapsis", "lecciones": [
        { "titulo": "Potenciales de acción", "archivo": "L005.html" },
        { "titulo": "Transmisión sináptica", "archivo": "L006.html" },
        { "titulo": "Neurotransmisores", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistemas sensoriales y motores", "lecciones": [
        { "titulo": "Sistemas sensoriales", "archivo": "L009.html" },
        { "titulo": "Sistemas motores", "archivo": "L010.html" },
        { "titulo": "Reflejos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistema nervioso autónomo y trastornos", "lecciones": [
        { "titulo": "Sistema nervioso autónomo", "archivo": "L013.html" },
        { "titulo": "Fisiología de trastornos neurológicos", "archivo": "L014.html" },
        { "titulo": "Plasticidad neuronal", "archivo": "L015.html" },
        { "titulo": "Proyecto: Análisis de una función neurológica", "archivo": "L016.html" }
      ]}
    ]
  }
];
