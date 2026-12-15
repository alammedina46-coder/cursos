// ============================================================================
// Open Knowledge - Definición de cursos FAR (Farmacia y Biotecnología)
// Facultad: FAR - Color: #86198f
// 10 cursos: far-001 (L0-L1 → cursos-l0), far-002 a far-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  // ------------------------------------------------------------
  // FAR-001: Introducción a la Farmacia (L0-L1) → cursos-l0
  // ------------------------------------------------------------
  {
    id: "far-001",
    cursoId: "FAR-001",
    titulo: "Introducción a la Farmacia",
    descripcion: "Fundamentos de farmacia: historia, desarrollo de fármacos, formas farmacéuticas, administración de medicamentos, laboratorio farmacéutico y práctica farmacéutica. Curso de nivel L0 para personas sin conocimientos previos de farmacia.",
    facultad: "FAR",
    nivel: "L0-L1",
    color: "#86198f",
    modulos: [
      { titulo: "Fundamentos de farmacia", lecciones: [
        { titulo: "Historia de la farmacia", archivo: "L001.html" },
        { titulo: "¿Qué es la farmacia?", archivo: "L002.html" },
        { titulo: "Áreas de la práctica farmacéutica", archivo: "L003.html" },
        { titulo: "Ciclo de vida del medicamento", archivo: "L004.html" },
        { titulo: "Impacto de los fármacos en la salud", archivo: "L005.html" }
      ]},
      { titulo: "Formas farmacéuticas", lecciones: [
        { titulo: "Formas sólidas (comprimidos, cápsulas)", archivo: "L006.html" },
        { titulo: "Formas líquidas (soluciones, suspensiones)", archivo: "L007.html" },
        { titulo: "Formas semisólidas (ungüentos, cremas)", archivo: "L008.html" },
        { titulo: "Formas parenterales (inyectables)", archivo: "L009.html" },
        { titulo: "Formas de liberación modificada", archivo: "L010.html" }
      ]},
      { titulo: "Laboratorio y práctica", lecciones: [
        { titulo: "Técnicas de laboratorio farmacéutico", archivo: "L011.html" },
        { titulo: "Control de calidad de medicamentos", archivo: "L012.html" },
        { titulo: "Dispensación de medicamentos", archivo: "L013.html" },
        { titulo: "Atención farmacéutica", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-002: Farmacología Básica (L1-L2)
  // ------------------------------------------------------------
  {
    id: "far-002",
    cursoId: "FAR-002",
    titulo: "Farmacología Básica",
    descripcion: "Mecanismos de acción de fármacos, farmacocinética, farmacodinamia, interacciones medicamentosas, efectos adversos y clasificación terapéutica. Nivel L1-L2.",
    facultad: "FAR",
    nivel: "L1-L2",
    color: "#86198f",
    modulos: [
      { titulo: "Farmacocinética", lecciones: [
        { titulo: "Absorción de fármacos", archivo: "L001.html" },
        { titulo: "Distribución de fármacos", archivo: "L002.html" },
        { titulo: "Metabolismo de fármacos", archivo: "L003.html" },
        { titulo: "Excreción de fármacos", archivo: "L004.html" },
        { titulo: "Vida media y clearance", archivo: "L005.html" }
      ]},
      { titulo: "Farmacodinamia", lecciones: [
        { titulo: "Receptores y mecanismo de acción", archivo: "L006.html" },
        { titulo: "Relación dosis-respuesta", archivo: "L007.html" },
        { titulo: "Agonistas y antagonistas", archivo: "L008.html" },
        { titulo: "Potencia y eficacia", archivo: "L009.html" },
        { titulo: "Efectos adversos y toxicidad", archivo: "L010.html" }
      ]},
      { titulo: "Clasificación terapéutica", lecciones: [
        { titulo: "Antibióticos y antimicrobianos", archivo: "L011.html" },
        { titulo: "Analgésicos y antiinflamatorios", archivo: "L012.html" },
        { titulo: "Cardiovasculares", archivo: "L013.html" },
        { titulo: "Sistema nervioso central", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-003: Química Farmacéutica (L1-L2)
  // ------------------------------------------------------------
  {
    id: "far-003",
    cursoId: "FAR-003",
    titulo: "Química Farmacéutica",
    descripcion: "Química de fármacos, síntesis orgánica, estructura-actividad, estabilidad de medicamentos, control analítico y desarrollo químico farmacéutico. Nivel L1-L2.",
    facultad: "FAR",
    nivel: "L1-L2",
    color: "#86198f",
    modulos: [
      { titulo: "Química de fármacos", lecciones: [
        { titulo: "Estructura química de medicamentos", archivo: "L001.html" },
        { titulo: "Grupos funcionales y actividad", archivo: "L002.html" },
        { titulo: "Química orgánica aplicada", archivo: "L003.html" },
        { titulo: "Química medicinal", archivo: "L004.html" },
        { titulo: "Relación estructura-actividad (SAR)", archivo: "L005.html" }
      ]},
      { titulo: "Síntesis y estabilidad", lecciones: [
        { titulo: "Síntesis de fármacos", archivo: "L006.html" },
        { titulo: "Estabilidad de medicamentos", archivo: "L007.html" },
        { titulo: "Degradación de fármacos", archivo: "L008.html" },
        { titulo: "Formulaciones químicas", archivo: "L009.html" },
        { titulo: "Control de impurezas", archivo: "L010.html" }
      ]},
      { titulo: "Control analítico", lecciones: [
        { titulo: "Técnicas analíticas farmacéuticas", archivo: "L011.html" },
        { titulo: "Cromatografía", archivo: "L012.html" },
        { titulo: "Espectroscopía", archivo: "L013.html" },
        { titulo: "Control de calidad analítico", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-004: Desarrollo de Fármacos (L2-L3)
  // ------------------------------------------------------------
  {
    id: "far-004",
    cursoId: "FAR-004",
    titulo: "Desarrollo de Fármacos",
    descripcion: "Descubrimiento de fármacos, ensayos clínicos, fases de desarrollo, regulación sanitaria, patentes, farmacovigilancia y lanzamiento de productos. Nivel L2-L3.",
    facultad: "FAR",
    nivel: "L2-L3",
    color: "#86198f",
    modulos: [
      { titulo: "Descubrimiento de fármacos", lecciones: [
        { titulo: "Identificación de dianas terapéuticas", archivo: "L001.html" },
        { titulo: "Cribado de compuestos", archivo: "L002.html" },
        { titulo: "Química medicinal en descubrimiento", archivo: "L003.html" },
        { titulo: "Modelos preclínicos", archivo: "L004.html" },
        { titulo: "Toxicología preclínica", archivo: "L005.html" }
      ]},
      { titulo: "Ensayos clínicos", lecciones: [
        { titulo: "Fases de ensayos clínicos", archivo: "L006.html" },
        { titulo: "Diseño de ensayos clínicos", archivo: "L007.html" },
        { titulo: "Reclutamiento y consentimiento informado", archivo: "L008.html" },
        { titulo: "Buenas prácticas clínicas (GCP)", archivo: "L009.html" },
        { titulo: "Análisis de resultados clínicos", archivo: "L010.html" }
      ]},
      { titulo: "Regulación y lanzamiento", lecciones: [
        { titulo: "Regulación sanitaria (FDA, EMA)", archivo: "L011.html" },
        { titulo: "Patentes y propiedad intelectual", archivo: "L012.html" },
        { titulo: "Farmacovigilancia", archivo: "L013.html" },
        { titulo: "Lanzamiento y comercialización", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-005: Biotecnología Farmacéutica (L2-L3)
  // ------------------------------------------------------------
  {
    id: "far-005",
    cursoId: "FAR-005",
    titulo: "Biotecnología Farmacéutica",
    descripcion: "Fármacos biotecnológicos, anticuerpos monoclonales, vacunas, terapia génica, producción de biológicos, biofármacos y biosimilares. Nivel L2-L3.",
    facultad: "FAR",
    nivel: "L2-L3",
    color: "#86198f",
    modulos: [
      { titulo: "Fármacos biotecnológicos", lecciones: [
        { titulo: "Biológicos vs productos químicos", archivo: "L001.html" },
        { titulo: "Proteínas terapéuticas", archivo: "L002.html" },
        { titulo: "Anticuerpos monoclonales", archivo: "L003.html" },
        { titulo: "Vacunas", archivo: "L004.html" },
        { titulo: "Terapia génica y celular", archivo: "L005.html" }
      ]},
      { titulo: "Producción de biológicos", lecciones: [
        { titulo: "Cultivo de células y microorganismos", archivo: "L006.html" },
        { titulo: "Fermentación y bioreactores", archivo: "L007.html" },
        { titulo: "Purificación de proteínas", archivo: "L008.html" },
        { titulo: "Control de calidad de biológicos", archivo: "L009.html" },
        { titulo: "Estabilidad de productos biotecnológicos", archivo: "L010.html" }
      ]},
      { titulo: "Biosimilares y futuro", lecciones: [
        { titulo: "Biosimilares y bioequivalencia", archivo: "L011.html" },
        { titulo: "Regulación de biológicos", archivo: "L012.html" },
        { titulo: "Nuevas modalidades terapéuticas", archivo: "L013.html" },
        { titulo: "Futuro de la biotecnología farmacéutica", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-006: Galénica y Formulación (L2)
  // ------------------------------------------------------------
  {
    id: "far-006",
    cursoId: "FAR-006",
    titulo: "Galénica y Formulación",
    descripcion: "Diseño de formas farmacéuticas, excipientes, liberación controlada, biodisponibilidad, bioequivalencia, estabilidad y desarrollo de formulaciones. Nivel L2.",
    facultad: "FAR",
    nivel: "L2",
    color: "#86198f",
    modulos: [
      { titulo: "Diseño de formulaciones", lecciones: [
        { titulo: "Principios de galénica", archivo: "L001.html" },
        { titulo: "Excipientes y su función", archivo: "L002.html" },
        { titulo: "Compatibilidad de fármacos y excipientes", archivo: "L003.html" },
        { titulo: "Técnicas de formulación", archivo: "L004.html" },
        { titulo: "Prototipos de formulaciones", archivo: "L005.html" }
      ]},
      { titulo: "Liberación y biodisponibilidad", lecciones: [
        { titulo: "Liberación inmediata y modificada", archivo: "L006.html" },
        { titulo: "Biodisponibilidad y bioequivalencia", archivo: "L007.html" },
        { titulo: "Estudios de biodisponibilidad", archivo: "L008.html" },
        { titulo: "Vías de administración", archivo: "L009.html" },
        { titulo: "Sistemas de liberación controlada", archivo: "L010.html" }
      ]},
      { titulo: "Estabilidad y desarrollo", lecciones: [
        { titulo: "Estabilidad de formulaciones", archivo: "L011.html" },
        { titulo: "Ensayos de estabilidad", archivo: "L012.html" },
        { titulo: "Escalado de producción", archivo: "L013.html" },
        { titulo: "Transferencia de tecnología", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-007: Atención Farmacéutica y Dispensación (L1)
  // ------------------------------------------------------------
  {
    id: "far-007",
    cursoId: "FAR-007",
    titulo: "Atención Farmacéutica y Dispensación",
    descripcion: "Atención farmacéutica, dispensación de medicamentos, interacciones, adherencia terapéutica, consejería al paciente, farmacia comunitaria y atención al cliente. Nivel L1.",
    facultad: "FAR",
    nivel: "L1",
    color: "#86198f",
    modulos: [
      { titulo: "Atención farmacéutica", lecciones: [
        { titulo: "Modelo de atención farmacéutica", archivo: "L001.html" },
        { titulo: "Historia farmacoterapéutica", archivo: "L002.html" },
        { titulo: "Identificación de problemas de medicación", archivo: "L003.html" },
        { titulo: "Plan de atención farmacéutica", archivo: "L004.html" },
        { titulo: "Seguimiento al paciente", archivo: "L005.html" }
      ]},
      { titulo: "Dispensación y consejería", lecciones: [
        { titulo: "Proceso de dispensación", archivo: "L006.html" },
        { titulo: "Interacciones medicamentosas", archivo: "L007.html" },
        { titulo: "Adherencia terapéutica", archivo: "L008.html" },
        { titulo: "Consejería al paciente", archivo: "L009.html" },
        { titulo: "Uso adecuado de medicamentos", archivo: "L010.html" }
      ]},
      { titulo: "Farmacia comunitaria", lecciones: [
        { titulo: "Operación de farmacia comunitaria", archivo: "L011.html" },
        { titulo: "Gestión de inventario de medicamentos", archivo: "L012.html" },
        { titulo: "Servicios farmacéuticos", archivo: "L013.html" },
        { titulo: "Ética farmacéutica", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-008: Farmacovigilancia y Seguridad (L2-L3)
  // ------------------------------------------------------------
  {
    id: "far-008",
    cursoId: "FAR-008",
    titulo: "Farmacovigilancia y Seguridad del Medicamento",
    descripcion: "Detección, evaluación, comprensión y prevención de efectos adversos, notificación de eventos, señalización, gestión de riesgos y seguridad post-comercialización. Nivel L2-L3.",
    facultad: "FAR",
    nivel: "L2-L3",
    color: "#86198f",
    modulos: [
      { titulo: "Fundamentos de farmacovigilancia", lecciones: [
        { titulo: "¿Qué es la farmacovigilancia?", archivo: "L001.html" },
        { titulo: "Reacciones adversas a medicamentos", archivo: "L002.html" },
        { titulo: "Clasificación de efectos adversos", archivo: "L003.html" },
        { titulo: "Notificación de eventos adversos", archivo: "L004.html" },
        { titulo: "Sistemas de farmacovigilancia", archivo: "L005.html" }
      ]},
      { titulo: "Gestión de señales y riesgos", lecciones: [
        { titulo: "Detección de señales", archivo: "L006.html" },
        { titulo: "Evaluación de causalidad", archivo: "L007.html" },
        { titulo: "Plan de gestión de riesgos", archivo: "L008.html" },
        { titulo: "Seguridad post-comercialización", archivo: "L009.html" },
        { titulo: "Retiro de medicamentos", archivo: "L010.html" }
      ]},
      { titulo: "Regulación y comunicación", lecciones: [
        { titulo: "Regulación de farmacovigilancia", archivo: "L011.html" },
        { titulo: "Comunicación de riesgos", archivo: "L012.html" },
        { titulo: "Farmacovigilancia en productos biológicos", archivo: "L013.html" },
        { titulo: "Futuro de la farmacovigilancia", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-009: Cosmetología y Productos de Cuidado Personal (L1-L2)
  // ------------------------------------------------------------
  {
    id: "far-009",
    cursoId: "FAR-009",
    titulo: "Cosmetología y Productos de Cuidado Personal",
    descripcion: "Formulación de cosméticos, ingredientes, seguridad cosmética, normativa, evaluación de productos, mercado cosmético y tendencias. Nivel L1-L2.",
    facultad: "FAR",
    nivel: "L1-L2",
    color: "#86198f",
    modulos: [
      { titulo: "Formulación cosmética", lecciones: [
        { titulo: "Introducción a la cosmetología", archivo: "L001.html" },
        { titulo: "Tipos de productos cosméticos", archivo: "L002.html" },
        { titulo: "Ingredientes cosméticos", archivo: "L003.html" },
        { titulo: "Formulaciones de cuidado de la piel", archivo: "L004.html" },
        { titulo: "Formulaciones de cuidado del cabello", archivo: "L005.html" }
      ]},
      { titulo: "Seguridad y normativa", lecciones: [
        { titulo: "Seguridad de productos cosméticos", archivo: "L006.html" },
        { titulo: "Evaluación de seguridad", archivo: "L007.html" },
        { titulo: "Normativa cosmética", archivo: "L008.html" },
        { titulo: "Etiquetado de productos", archivo: "L009.html" },
        { titulo: "Pruebas en productos cosméticos", archivo: "L010.html" }
      ]},
      { titulo: "Mercado y tendencias", lecciones: [
        { titulo: "Mercado cosmético", archivo: "L011.html" },
        { titulo: "Cosmética natural y orgánica", archivo: "L012.html" },
        { titulo: "Innovación en cosmética", archivo: "L013.html" },
        { titulo: "Tendencias del cuidado personal", archivo: "L014.html" }
      ]}
    ]
  },
  // ------------------------------------------------------------
  // FAR-010: Farmacia Clínica y Terapéutica (L3-L4)
  // ------------------------------------------------------------
  {
    id: "far-010",
    cursoId: "FAR-010",
    titulo: "Farmacia Clínica y Terapéutica",
    descripcion: "Terapia farmacológica en patologías, farmacia clínica, manejo de enfermedades crónicas, atención al paciente crítico, farmacoeconomía y práctica clínica avanzada. Nivel L3-L4.",
    facultad: "FAR",
    nivel: "L3-L4",
    color: "#86198f",
    modulos: [
      { titulo: "Terapia farmacológica", lecciones: [
        { titulo: "Tratamiento de enfermedades cardiovasculares", archivo: "L001.html" },
        { titulo: "Tratamiento de diabetes", archivo: "L002.html" },
        { titulo: "Tratamiento de enfermedades respiratorias", archivo: "L003.html" },
        { titulo: "Tratamiento de enfermedades infecciosas", archivo: "L004.html" },
        { titulo: "Tratamiento de trastornos del SNC", archivo: "L005.html" }
      ]},
      { titulo: "Farmacia clínica", lecciones: [
        { titulo: "Práctica de farmacia clínica", archivo: "L006.html" },
        { titulo: "Manejo del paciente crítico", archivo: "L007.html" },
        { titulo: "Terapia en cuidados intensivos", archivo: "L008.html" },
        { titulo: "Oncología y cuidados paliativos", archivo: "L009.html" },
        { titulo: "Farmacia en hospitales", archivo: "L010.html" }
      ]},
      { titulo: "Farmacoeconomía y práctica avanzada", lecciones: [
        { titulo: "Farmacoeconomía", archivo: "L011.html" },
        { titulo: "Análisis costo-efectividad", archivo: "L012.html" },
        { titulo: "Prescripción racional", archivo: "L013.html" },
        { titulo: "Futuro de la farmacia clínica", archivo: "L014.html" }
      ]}
    ]
  }
];