// ============================================================================
// Open Knowledge - Definición de cursos REC (Recursos Humanos)
// Facultad: REC - Color: #1e3a8a
// 10 cursos: rec-001 (L0-L1 → cursos-l0), rec-002 a rec-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // REC-001: Introducción a los Recursos Humanos (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "rec-001",
    cursoId: "REC-001",
    titulo: "Introducción a los Recursos Humanos",
    descripcion: "Fundamentos de gestión del talento humano: reclutamiento, selección, capacitación, evaluación de desempeño, compensación, relaciones laborales y cultura organizacional. Curso de nivel L0 para personas sin conocimientos previos de RRHH.",
    facultad: "REC",
    nivel: "L0-L1",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Fundamentos de RRHH", lecciones: [
        { titulo: "¿Qué son los Recursos Humanos?", archivo: "L001.html" },
        { titulo: "Evolución de la gestión del talento", archivo: "L002.html" },
        { titulo: "Funciones del departamento de RRHH", archivo: "L003.html" },
        { titulo: "RRHH como socio estratégico", archivo: "L004.html" },
        { titulo: "Cultura organizacional", archivo: "L005.html" }
      ]},
      { titulo: "Reclutamiento y selección", lecciones: [
        { titulo: "Planeación de recursos humanos", archivo: "L006.html" },
        { titulo: "Reclutamiento interno y externo", archivo: "L007.html" },
        { titulo: "Proceso de selección", archivo: "L008.html" },
        { titulo: "Entrevistas y pruebas", archivo: "L009.html" },
        { titulo: "Onboarding e integración", archivo: "L010.html" }
      ]},
      { titulo: "Capacitación y desarrollo", lecciones: [
        { titulo: "Identificación de necesidades de capacitación", archivo: "L011.html" },
        { titulo: "Diseño de programas de capacitación", archivo: "L012.html" },
        { titulo: "Desarrollo del talento", archivo: "L013.html" },
        { titulo: "Gestión del desempeño", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-002: Reclutamiento y Selección (L1-L2)
  // ------------------------------------------------------------
  {
    id: "rec-002",
    cursoId: "REC-002",
    titulo: "Reclutamiento y Selección de Personal",
    descripcion: "Técnicas de reclutamiento, descripción de puestos, entrevistas competenciales, pruebas psicométricas, evaluación de candidatos, employer branding y retención de talento. Nivel L1-L2.",
    facultad: "REC",
    nivel: "L1-L2",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Reclutamiento", lecciones: [
        { titulo: "Descripción y especificación de puestos", archivo: "L001.html" },
        { titulo: "Fuentes de reclutamiento", archivo: "L002.html" },
        { titulo: "Reclutamiento digital y redes sociales", archivo: "L003.html" },
        { titulo: "Employer branding", archivo: "L004.html" },
        { titulo: "Métricas de reclutamiento", archivo: "L005.html" }
      ]},
      { titulo: "Selección", lecciones: [
        { titulo: "Revisión de currículums y screening", archivo: "L006.html" },
        { titulo: "Entrevista competencial", archivo: "L007.html" },
        { titulo: "Pruebas psicométricas", archivo: "L008.html" },
        { titulo: "Evaluación de candidatos", archivo: "L009.html" },
        { titulo: "Toma de decisión y oferta", archivo: "L010.html" }
      ]},
      { titulo: "Retención y onboarding", lecciones: [
        { titulo: "Programas de onboarding", archivo: "L011.html" },
        { titulo: "Retención de talento", archivo: "L012.html" },
        { titulo: "Tasa de rotación", archivo: "L013.html" },
        { titulo: "Entrevista de salida", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-003: Capacitación y Desarrollo (L1-L2)
  // ------------------------------------------------------------
  {
    id: "rec-003",
    cursoId: "REC-003",
    titulo: "Capacitación y Desarrollo del Talento",
    descripcion: "Diseño de programas de capacitación, metodologías de entrenamiento, evaluación de aprendizaje, desarrollo de liderazgo, planes de sucesión y desarrollo profesional. Nivel L1-L2.",
    facultad: "REC",
    nivel: "L1-L2",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Diseño de capacitación", lecciones: [
        { titulo: "Análisis de necesidades de capacitación", archivo: "L001.html" },
        { titulo: "Objetivos de aprendizaje", archivo: "L002.html" },
        { titulo: "Diseño instruccional", archivo: "L003.html" },
        { titulo: "Materiales y recursos didácticos", archivo: "L004.html" },
        { titulo: "Metodologías de capacitación", archivo: "L005.html" }
      ]},
      { titulo: "Entrenamiento y desarrollo", lecciones: [
        { titulo: "Entrenamiento en el puesto de trabajo", archivo: "L006.html" },
        { titulo: "E-learning y capacitación virtual", archivo: "L007.html" },
        { titulo: "Coaching y mentoring", archivo: "L008.html" },
        { titulo: "Desarrollo de liderazgo", archivo: "L009.html" },
        { titulo: "Planes de sucesión", archivo: "L010.html" }
      ]},
      { titulo: "Evaluación del aprendizaje", lecciones: [
        { titulo: "Evaluación de capacitación (modelo Kirkpatrick)", archivo: "L011.html" },
        { titulo: "Medición de retorno de inversión (ROI)", archivo: "L012.html" },
        { titulo: "Desarrollo profesional", archivo: "L013.html" },
        { titulo: "Tendencias en desarrollo del talento", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-004: Evaluación de Desempeño (L2)
  // ------------------------------------------------------------
  {
    id: "rec-004",
    cursoId: "REC-004",
    titulo: "Evaluación de Desempeño",
    descripcion: "Sistemas de evaluación de desempeño, indicadores KPI, feedback, 360 grados, balance scorecard, planes de mejora y gestión del desempeño. Nivel L2.",
    facultad: "REC",
    nivel: "L2",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Sistemas de evaluación", lecciones: [
        { titulo: "Importancia de la evaluación de desempeño", archivo: "L001.html" },
        { titulo: "Métodos de evaluación", archivo: "L002.html" },
        { titulo: "Escala de calificación", archivo: "L003.html" },
        { titulo: "Evaluación por objetivos", archivo: "L004.html" },
        { titulo: "OKRs y gestión por objetivos", archivo: "L005.html" }
      ]},
      { titulo: "Feedback y desarrollo", lecciones: [
        { titulo: "Entrevista de retroalimentación", archivo: "L006.html" },
        { titulo: "Feedback constructivo", archivo: "L007.html" },
        { evaluación: "Evaluación 360 grados", archivo: "L008.html" },
        { titulo: "Balance scorecard individual", archivo: "L009.html" },
        { titulo: "Planes de mejora de desempeño", archivo: "L010.html" }
      ]},
      { titulo: "Gestión del desempeño", lecciones: [
        { titulo: "Ciclo de gestión del desempeño", archivo: "L011.html" },
        { titulo: "Calibración de evaluaciones", archivo: "L012.html" },
        { titulo: "Reconocimiento y recompensas", archivo: "L013.html" },
        { titulo: "Tecnología para evaluación de desempeño", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-005: Compensación y Beneficios (L2)
  // ------------------------------------------------------------
  {
    id: "rec-005",
    cursoId: "REC-005",
    titulo: "Compensación y Beneficios",
    descripcion: "Estructuras salariales, análisis de puestos, evaluación de puestos, beneficios, incentivos, nómina, equidad salarial y administración de compensación. Nivel L2.",
    facultad: "REC",
    nivel: "L2",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Estructuras salariales", lecciones: [
        { titulo: "Análisis y descripción de puestos", archivo: "L001.html" },
        { titulo: "Evaluación de puestos de trabajo", archivo: "L002.html" },
        { titulo: "Encuestas salariales", archivo: "L003.html" },
        { titulo: "Estructuras salariales y bandas", archivo: "L004.html" },
        { titulo: "Equidad salarial interna", archivo: "L005.html" }
      ]},
      { titulo: "Beneficios e incentivos", lecciones: [
        { titulo: "Tipos de beneficios", archivo: "L006.html" },
        { titulo: "Seguros y prestaciones", archivo: "L007.html" },
        { titulo: "Programas de incentivos", archivo: "L008.html" },
        { titulo: "Bonos y comisiones", archivo: "L009.html" },
        { titulo: "Flexible benefits", archivo: "L010.html" }
      ]},
      { titulo: "Nómina y administración", lecciones: [
        { titulo: "Administración de nómina", archivo: "L011.html" },
        { titulo: "Cumplimiento legal en compensación", archivo: "L012.html" },
        { titulo: "Equidad y transparencia salarial", archivo: "L013.html" },
        { titulo: "Tecnología de compensación", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-006: Relaciones Laborales y Normativa (L1-L2)
  // ------------------------------------------------------------
  {
    id: "rec-006",
    cursoId: "REC-006",
    titulo: "Relaciones Laborales y Normativa",
    descripcion: "Legislación laboral, contratos, sindicatos, negociación colectiva, resolución de conflictos, seguridad social y cumplimiento normativo. Nivel L1-L2.",
    facultad: "REC",
    nivel: "L1-L2",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Legislación laboral", lecciones: [
        { titulo: "Derecho laboral básico", archivo: "L001.html" },
        { titulo: "Contratos de trabajo", archivo: "L002.html" },
        { titulo: "Jornada laboral y descansos", archivo: "L003.html" },
        { titulo: "Salarios y prestaciones legales", archivo: "L004.html" },
        { titulo: "Terminación de contratos", archivo: "L005.html" }
      ]},
      { titulo: "Sindicatos y negociación", lecciones: [
        { titulo: "Libertad sindical", archivo: "L006.html" },
        { titulo: "Negociación colectiva", archivo: "L007.html" },
        { titulo: "Contratos colectivos", archivo: "L008.html" },
        { titulo: "Conflictos laborales", archivo: "L009.html" },
        { titulo: "Resolución de disputas", archivo: "L010.html" }
      ]},
      { titulo: "Seguridad social y cumplimiento", lecciones: [
        { titulo: "Sistema de seguridad social", archivo: "L011.html" },
        { titulo: "Auditorías laborales", archivo: "L012.html" },
        { titulo: "Cumplimiento normativo", archivo: "L013.html" },
        { titulo: "Relaciones laborales modernas", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-007: Cultura Organizacional y Clima (L2-L3)
  // ------------------------------------------------------------
  {
    id: "rec-007",
    cursoId: "REC-007",
    titulo: "Cultura Organizacional y Clima Laboral",
    descripcion: "Definición y medición de cultura, clima laboral, compromiso de empleados, employer experience, diversidad e inclusión, valores organizacionales y transformación cultural. Nivel L2-L3.",
    facultad: "REC",
    nivel: "L2-L3",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Cultura organizacional", lecciones: [
        { titulo: "¿Qué es la cultura organizacional?", archivo: "L001.html" },
        { titulo: "Tipos de cultura organizacional", archivo: "L002.html" },
        { titulo: "Valores y misión de la empresa", archivo: "L003.html" },
        { titulo: "Transmisión de la cultura", archivo: "L004.html" },
        { titulo: "Cambio cultural", archivo: "L005.html" }
      ]},
      { titulo: "Clima laboral y compromiso", lecciones: [
        { titulo: "Clima laboral vs cultura", archivo: "L006.html" },
        { titulo: "Medición del clima laboral", archivo: "L007.html" },
        { titulo: "Compromiso de empleados (engagement)", archivo: "L008.html" },
        { titulo: "Employer experience", archivo: "L009.html" },
        { titulo: "Bienestar en el trabajo", archivo: "L010.html" }
      ]},
      { titulo: "Diversidad e inclusión", lecciones: [
        { titulo: "Diversidad, equidad e inclusión (DEI)", archivo: "L011.html" },
        { titulo: "Políticas de inclusión", archivo: "L012.html" },
        { titulo: "Gestión de la diversidad", archivo: "L013.html" },
        { titulo: "Futuro de la cultura organizacional", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-008: Gestión del Cambio y Desarrollo Organizacional (L3)
  // ------------------------------------------------------------
  {
    id: "rec-008",
    cursoId: "REC-008",
    titulo: "Gestión del Cambio y Desarrollo Organizacional",
    descripcion: "Modelos de cambio, desarrollo organizacional, intervención organizacional, aprendizaje organizacional, resiliencia y transformación de organizaciones. Nivel L3.",
    facultad: "REC",
    nivel: "L3",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Gestión del cambio", lecciones: [
        { titulo: "Modelos de cambio organizacional", archivo: "L001.html" },
        { titulo: "Liderazgo del cambio", archivo: "L002.html" },
        { titulo: "Resistencia al cambio", archivo: "L003.html" },
        { titulo: "Comunicación del cambio", archivo: "L004.html" },
        { titulo: "Implementación de cambios", archivo: "L005.html" }
      ]},
      { titulo: "Desarrollo organizacional", lecciones: [
        { titulo: "Intervenciones de desarrollo organizacional", archivo: "L006.html" },
        { titulo: "Aprendizaje organizacional", archivo: "L007.html" },
        { titulo: "Resiliencia organizacional", archivo: "L008.html" },
        { titulo: "Diseño organizacional", archivo: "L009.html" },
        { titulo: "Estructuras organizacionales", archivo: "L010.html" }
      ]},
      { titulo: "Transformación de organizaciones", lecciones: [
        { titulo: "Transformación digital y cultural", archivo: "L011.html" },
        { titulo: "Agilidad organizacional", archivo: "L012.html" },
        { titulo: "Futuro del trabajo", archivo: "L013.html" },
        { titulo: "Casos de éxito en desarrollo organizacional", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-009: Diversidad, Equidad e Inclusión (L3)
  // ------------------------------------------------------------
  {
    id: "rec-009",
    cursoId: "REC-009",
    titulo: "Diversidad, Equidad e Inclusión (DEI)",
    descripcion: "Programas DEI, sesgos inconscientes, inclusión de grupos subrepresentados, accesibilidad, equidad de género, multiculturalidad y políticas de inclusión. Nivel L3.",
    facultad: "REC",
    nivel: "L3",
    color: "#1e3a8a",
    modulos: [
      { titulo: "Fundamentos DEI", lecciones: [
        { titulo: "Conceptos de diversidad, equidad e inclusión", archivo: "L001.html" },
        { titulo: "Sesgos inconscientes", archivo: "L002.html" },
        { titulo: "Microagresiones y discriminación", archivo: "L003.html" },
        { titulo: "Privilegio y poder", archivo: "L004.html" },
        { titulo: "Interseccionalidad", archivo: "L005.html" }
      ]},
      { titulo: "Grupos subrepresentados", lecciones: [
        { titulo: "Equidad de género", archivo: "L006.html" },
        { titulo: "Inclusión de personas con discapacidad", archivo: "L007.html" },
        { titulo: "Inclusión LGBTIQ+", archivo: "L008.html" },
        { titulo: "Diversidad étnica y racial", archivo: "L009.html" },
        { titulo: "Diversidad generacional", archivo: "L010.html" }
      ]},
      { titulo: "Políticas y programas DEI", lecciones: [
        { titulo: "Diseño de programas DEI", archivo: "L011.html" },
        { titulo: "Medición de DEI", archivo: "L012.html" },
        { titulo: "Accesibilidad en el lugar de trabajo", archivo: "L013.html" },
        { titulo: "Futuro de DEI en las organizaciones", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // REC-010: People Analytics y Estrategia de Talento (L3-L4)
  // ------------------------------------------------------------
  {
    id: "rec-010",
    cursoId: "REC-010",
    titulo: "People Analytics y Estrategia de Talento",
    descripcion: "Análisis de datos de personas, métricas de RRHH, people analytics, planeación estratégica de talento, HR technology, futuro del trabajo y estrategia de recursos humanos. Nivel L3-L4.",
    facultad: "REC",
    nivel: "L3-L4",
    color: "#1e3a8a",
    modulos: [
      { titulo: "People Analytics", lecciones: [
        { titulo: "Introducción a People Analytics", archivo: "L001.html" },
        { titulo: "Métricas y KPIs de RRHH", archivo: "L002.html" },
        { titulo: "Recolección y análisis de datos de personas", archivo: "L003.html" },
        { titulo: "Visualización de datos de RRHH", archivo: "L004.html" },
        { titulo: "Toma de decisiones basada en datos", archivo: "L005.html" }
      ]},
      { titulo: "Estrategia de talento", lecciones: [
        { titulo: "Planeación estratégica de recursos humanos", archivo: "L006.html" },
        { titulo: "Alignement de RRHH con estrategia de negocio", archivo: "L007.html" },
        { titulo: "Planeación de la fuerza laboral", archivo: "L008.html" },
        { titulo: "HR technology y herramientas", archivo: "L009.html" },
        { titulo: "Futuro del trabajo y RRHH", archivo: "L010.html" }
      ]},
      { titulo: "Transformación y estrategia", lecciones: [
        { titulo: "Transformación digital de RRHH", archivo: "L011.html" },
        { titulo: "Experiencia del empleado digital", archivo: "L012.html" },
        { titulo: "Estrategia de talento a largo plazo", archivo: "L013.html" },
        { titulo: "Liderazgo estratégico de personas", archivo: "L014.html" }
      ]}
    ]
  }
];