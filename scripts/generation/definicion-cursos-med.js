// ============================================================================
// Open Knowledge - Definición de cursos MED (10 cursos)
// Facultad: Medicina y Ciencias Biomédicas | Color: #dc2626
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ MEDICINA Y CIENCIAS BIOMÉDICAS — 10 cursos ============

  // ---------- L0-L1 (va en cursos-l0) ----------

  {
    "id": "med-001",
    "cursoId": "MED-001",
    "titulo": "Anatomía y Fisiología Humana",
    "descripcion": "Estudio de la estructura y función del cuerpo humano: sistemas orgánicos, homeostasis, procesos fisiológicos y bases de la salud y enfermedad.",
    "facultad": "MED",
    "nivel": "L0-L1",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Introducción a la Anatomía", "lecciones": [
        { "titulo": "¿Qué es la anatomía y fisiología?", "archivo": "L001.html" },
        { "titulo": "Niveles de organización del cuerpo", "archivo": "L002.html" },
        { "titulo": "Tejidos del cuerpo humano", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistema Óseo y Muscular", "lecciones": [
        { "titulo": "Huesos y esqueleto humano", "archivo": "L005.html" },
        { "titulo": "Articulaciones y movimiento", "archivo": "L006.html" },
        { "titulo": "Sistema muscular", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistemas Vitales", "lecciones": [
        { "titulo": "Sistema circulatorio y cardiovascular", "archivo": "L009.html" },
        { "titulo": "Sistema respiratorio", "archivo": "L010.html" },
        { "titulo": "Sistema digestivo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistema Nervioso y Endocrino", "lecciones": [
        { "titulo": "Sistema nervioso central y periférico", "archivo": "L013.html" },
        { "titulo": "Sistema endocrino y hormonas", "archivo": "L014.html" }
      ]}
    ]
  },

  // ---------- L1-L4 (van en cursos-l1-l4) ----------

  {
    "id": "med-002",
    "cursoId": "MED-002",
    "titulo": "Farmacología Básica",
    "descripcion": "Estudio de los fármacos: mecanismos de acción, farmacocinética, farmacodinamia, interacciones y uso terapéutico racional.",
    "facultad": "MED",
    "nivel": "L1",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Principios de Farmacología", "lecciones": [
        { "titulo": "¿Qué es un fármaco?", "archivo": "L001.html" },
        { "titulo": "Vías de administración", "archivo": "L002.html" },
        { "titulo": "Absorción, distribución y eliminación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Farmacodinamia y Mecanismos", "lecciones": [
        { "titulo": "Receptores y señalización celular", "archivo": "L005.html" },
        { "titulo": "Agonistas y antagonistas", "archivo": "L006.html" },
        { "titulo": "Relación dosis-respuesta", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Clases Terapéuticas", "lecciones": [
        { "titulo": "Analgésicos y antiinflamatorios", "archivo": "L009.html" },
        { "titulo": "Antibióticos y antimicrobianos", "archivo": "L010.html" },
        { "titulo": "Cardiovasculares y respiratorios", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Uso Racional y Seguridad", "lecciones": [
        { "titulo": "Interacciones medicamentosas", "archivo": "L013.html" },
        { "titulo": "Reacciones adversas y farmacovigilancia", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-003",
    "cursoId": "MED-003",
    "titulo": "Patología General",
    "descripcion": "Estudio de las enfermedades: causas, mecanismos patogénicos, alteraciones morfológicas y correlación clínica.",
    "facultad": "MED",
    "nivel": "L1-L2",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Conceptos de Patología", "lecciones": [
        { "titulo": "¿Qué es la patología?", "archivo": "L001.html" },
        { "titulo": "Causas de enfermedad (etiología)", "archivo": "L002.html" },
        { "titulo": "Adaptaciones celulares y tejidales", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Inflamación y Reparación", "lecciones": [
        { "titulo": "Proceso inflamatorio agudo y crónico", "archivo": "L005.html" },
        { "titulo": "Mediadores de la inflamación", "archivo": "L006.html" },
        { "titulo": "Cicatrización y reparación de tejidos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Trastornos del Crecimiento y Neoplasias", "lecciones": [
        { "titulo": "Hiperplasia, displasia y metaplasia", "archivo": "L009.html" },
        { "titulo": "Neoplasias benignas y malignas", "archivo": "L010.html" },
        { "titulo": "Características del cáncer", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Enfermedades Sistémicas", "lecciones": [
        { "titulo": "Trastornos circulatorios", "archivo": "L013.html" },
        { "titulo": "Patología inmunológica", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-004",
    "cursoId": "MED-004",
    "titulo": "Microbiología e Inmunología",
    "descripcion": "Estudio de microorganismos patógenos, el sistema inmunitario, infecciones y respuesta inmune del huésped.",
    "facultad": "MED",
    "nivel": "L2",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Microorganismos Patógenos", "lecciones": [
        { "titulo": "Bacterias patógenas", "archivo": "L001.html" },
        { "titulo": "Virus y enfermedades virales", "archivo": "L002.html" },
        { "titulo": "Hongos y parásitos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistema Inmunitario", "lecciones": [
        { "titulo": "Inmunidad innata y adaptativa", "archivo": "L005.html" },
        { "titulo": "Células y órganos linfoides", "archivo": "L006.html" },
        { "titulo": "Anticuerpos y respuesta humoral", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Infecciones y Vacunas", "lecciones": [
        { "titulo": "Cadena de infección y transmisión", "archivo": "L009.html" },
        { "titulo": "Vacunación e inmunización", "archivo": "L010.html" },
        { "titulo": "Resistencia antimicrobiana", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Diagnóstico Microbiológico", "lecciones": [
        { "titulo": "Técnicas de cultivo y identificación", "archivo": "L013.html" },
        { "titulo": "Serología y diagnóstico molecular", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-005",
    "cursoId": "MED-005",
    "titulo": "Semiología Clínica",
    "descripcion": "Técnicas de exploración física, entrevista clínica, anamnesis y reconocimiento de signos y síntomas de enfermedad.",
    "facultad": "MED",
    "nivel": "L2-L3",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Entrevista Clínica", "lecciones": [
        { "titulo": "Anamnesis y historia clínica", "archivo": "L001.html" },
        { "titulo": "Técnicas de comunicación clínica", "archivo": "L002.html" },
        { "titulo": "Registro de datos del paciente", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Exploración Física", "lecciones": [
        { "titulo": "Inspección, palpación, percusión y auscultación", "archivo": "L005.html" },
        { "titulo": "Examen del sistema cardiovascular", "archivo": "L006.html" },
        { "titulo": "Examen del sistema respiratorio", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Examen de Sistemas", "lecciones": [
        { "titulo": "Examen neurológico y del estado mental", "archivo": "L009.html" },
        { "titulo": "Examen abdominal y genitourinario", "archivo": "L010.html" },
        { "titulo": "Examen del aparato locomotor", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Síntomas y Signos Clave", "lecciones": [
        { "titulo": "Fiebre, dolor y alteraciones del estado general", "archivo": "L013.html" },
        { "titulo": "Síntomas de alerta y urgencia", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-006",
    "cursoId": "MED-006",
    "titulo": "Fisiopatología",
    "descripcion": "Estudio de las alteraciones funcionales del organismo en las principales enfermedades: mecanismos, compensación y descompensación.",
    "facultad": "MED",
    "nivel": "L3",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Mecanismos de Enfermedad", "lecciones": [
        { "titulo": "Homeostasis y su alteración", "archivo": "L001.html" },
        { "titulo": "Shock y trastornos de la perfusión", "archivo": "L002.html" },
        { "titulo": "Trastornos hidroelectrolíticos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sistemas Cardiorrespiratorios", "lecciones": [
        { "titulo": "Insuficiencia cardíaca", "archivo": "L005.html" },
        { "titulo": "Insuficiencia respiratoria", "archivo": "L006.html" },
        { "titulo": "Hipertensión e hipotensión", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Sistema Renal y Metabólico", "lecciones": [
        { "titulo": "Insuficiencia renal", "archivo": "L009.html" },
        { "titulo": "Trastornos metabólicos y diabetes", "archivo": "L010.html" },
        { "titulo": "Acidobase y equilibrio", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Respuesta Sistémica", "lecciones": [
        { "titulo": "Respuesta al estrés y trauma", "archivo": "L013.html" },
        { "titulo": "Multiorgano y sepsis", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-007",
    "cursoId": "MED-007",
    "titulo": "Medicina Preventiva y Salud Pública",
    "descripcion": "Estrategias de prevención de enfermedades, promoción de la salud, epidemiología básica y políticas de salud poblacional.",
    "facultad": "MED",
    "nivel": "L3",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Fundamentos de Salud Pública", "lecciones": [
        { "titulo": "¿Qué es la salud pública?", "archivo": "L001.html" },
        { "titulo": "Determinantes de la salud", "archivo": "L002.html" },
        { "titulo": "Epidemiología descriptiva", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Prevención de Enfermedades", "lecciones": [
        { "titulo": "Niveles de prevención (primaria, secundaria, terciaria)", "archivo": "L005.html" },
        { "titulo": "Vacunación poblacional", "archivo": "L006.html" },
        { "titulo": "Cribado y detección precoz", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Promoción de la Salud", "lecciones": [
        { "titulo": "Estilos de vida saludables", "archivo": "L009.html" },
        { "titulo": "Educación para la salud", "archivo": "L010.html" },
        { "titulo": "Prevención de enfermedades crónicas", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Sistemas de Salud", "lecciones": [
        { "titulo": "Organización de los servicios de salud", "archivo": "L013.html" },
        { "titulo": "Cobertura universal y equidad", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-008",
    "cursoId": "MED-008",
    "titulo": "Genética Médica",
    "descripcion": "Bases genéticas de enfermedades humanas, herencia, diagnóstico genético, asesoramiento genético y terapia génica.",
    "facultad": "MED",
    "nivel": "L3-L4",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Genética Humana", "lecciones": [
        { "titulo": "Cromosomas y herencia mendeliana", "archivo": "L001.html" },
        { "titulo": "Patrones de herencia no mendeliana", "archivo": "L002.html" },
        { "titulo": "Mutaciones y variación genética", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Enfermedades Genéticas", "lecciones": [
        { "titulo": "Enfermedades monogénicas", "archivo": "L005.html" },
        { "titulo": "Enfermedades cromosómicas", "archivo": "L006.html" },
        { "titulo": "Enfermedades multifactoriales", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Diagnóstico y Asesoramiento", "lecciones": [
        { "titulo": "Técnicas de diagnóstico genético", "archivo": "L009.html" },
        { "titulo": "Asesoramiento genético", "archivo": "L010.html" },
        { "titulo": "Terapia génica y edición genómica", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Aplicaciones Clínicas", "lecciones": [
        { "titulo": "Farmacogenética", "archivo": "L013.html" },
        { "titulo": "Genética del cáncer hereditario", "archivo": "L014.html" }
      ]}
    ]
  },
  {
    "id": "med-009",
    "cursoId": "MED-009",
    "titulo": "Proyecto Clínico Integrador",
    "descripcion": "Desarrollo de un caso clínico completo: anamnesis, exploración, diagnóstico diferencial, plan de manejo y seguimiento.",
    "facultad": "MED",
    "nivel": "L3-L4",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Análisis del Caso", "lecciones": [
        { "titulo": "Selección y presentación del caso", "archivo": "L001.html" },
        { "titulo": "Recopilación de datos clínicos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Diagnóstico y Planificación", "lecciones": [
        { "titulo": "Diagnóstico diferencial", "archivo": "L004.html" },
        { "titulo": "Pruebas complementarias", "archivo": "L005.html" },
        { "titulo": "Plan de tratamiento", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Ejecución y Seguimiento", "lecciones": [
        { "titulo": "Implementación del plan", "archivo": "L008.html" },
        { "titulo": "Monitorización de respuesta", "archivo": "L009.html" },
        { "titulo": "Ajustes terapéuticos", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Presentación del Proyecto", "lecciones": [
        { "titulo": "Informe clínico final", "archivo": "L012.html" },
        { "titulo": "Defensa del caso clínico", "archivo": "L013.html" }
      ]}
    ]
  },
  {
    "id": "med-010",
    "cursoId": "MED-010",
    "titulo": "Tesis de Ciencias Médicas",
    "descripcion": "Trabajo de investigación de nivel superior en ciencias médicas: diseño, recolección de datos, análisis y defensa ante jurado.",
    "facultad": "MED",
    "nivel": "L4",
    "color": "#dc2626",
    "modulos": [
      { "titulo": "Propuesta de Investigación", "lecciones": [
        { "titulo": "Problema de investigación médica", "archivo": "L001.html" },
        { "titulo": "Objetivos y preguntas de investigación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Marco Teórico y Metodología", "lecciones": [
        { "titulo": "Revisión bibliográfica médica", "archivo": "L004.html" },
        { "titulo": "Metodología de investigación clínica", "archivo": "L005.html" },
        { "titulo": "Recopilación y análisis de datos", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Resultados y Documentación", "lecciones": [
        { "titulo": "Análisis de datos médicos", "archivo": "L008.html" },
        { "titulo": "Memoria escrita de tesis", "archivo": "L009.html" },
        { "titulo": "Resultados y conclusiones", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Defensa de Tesis", "lecciones": [
        { "titulo": "Preparación de la defensa", "archivo": "L012.html" },
        { "titulo": "Defensa de tesis médica", "archivo": "L013.html" }
      ]}
    ]
  }
];