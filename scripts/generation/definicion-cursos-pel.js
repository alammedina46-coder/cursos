// ============================================================================
// Open Knowledge - Definición de cursos PEL (Peluquería y Estética)
// Facultad: PEL - Color: #a29bfe
// 10 cursos: pel-001 (L0-L1 → cursos-l0), pel-002 a pel-010 (L1-L4 → cursos-l1-l4)
// ============================================================================

module.exports = [
  {
    id: "pel-001",
    cursoId: "PEL-001",
    titulo: "Fundamentos de Peluquería y Estética",
    descripcion: "Introducción a la peluquería y estética: anatomía del cabello y piel, higiene y desinfección, herramientas básicas, corte de cabello sencillo, peinado básico y fundamentos de cuidado personal. Curso de nivel L0 para personas sin experiencia en peluquería.",
    facultad: "PEL",
    nivel: "L0-L1",
    color: "#a29bfe",
    modulos: [
      { titulo: "Introducción a peluquería y estética", lecciones: [
        { titulo: "Historia de la peluquería y la estética", archivo: "L001.html" },
        { titulo: "Anatomía del cabello y el cuero cabelludo", archivo: "L002.html" },
        { titulo: "Anatomía de la piel y tipos de piel", archivo: "L003.html" },
        { titulo: "Higiene y desinfección en el salón", archivo: "L004.html" },
        { titulo: "Herramientas y equipamiento básico", archivo: "L005.html" }
      ]},
      { titulo: "Corte y peinado básico", lecciones: [
        { titulo: "Corte de cabello recto y en capas", archivo: "L006.html" },
        { titulo: "Peinado básico (secado, plancha, rizador)", archivo: "L007.html" },
        { titulo: "Trenzas y recogidos simples", archivo: "L008.html" },
        { titulo: "Corte de barba y bigote", archivo: "L009.html" },
        { titulo: "Proyecto final: look completo básico", archivo: "L010.html" }
      ]},
      { titulo: "Cuidado personal", lecciones: [
        { titulo: "Lavado y acondicionamiento del cabello", archivo: "L011.html" },
        { titulo: "Cuidado de la piel facial", archivo: "L012.html" },
        { titulo: "Cuidado de manos y uñas básico", archivo: "L013.html" },
        { titulo: "Hábitos de belleza y bienestar", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-002",
    cursoId: "PEL-002",
    titulo: "Corte de Cabello Avanzado",
    descripcion: "Técnicas avanzadas de corte: capas, degradados, corte a navaja, corte con máquina, corte asimétrico y estilos modernos para hombres y mujeres. Nivel L1.",
    facultad: "PEL",
    nivel: "L1",
    color: "#a29bfe",
    modulos: [
      { titulo: "Técnicas de corte avanzado", lecciones: [
        { titulo: "Capas y texturizado", archivo: "L001.html" },
        { titulo: "Degradados y faded", archivo: "L002.html" },
        { titulo: "Corte a navaja y punta", archivo: "L003.html" },
        { titulo: "Corte con máquina y clipper", archivo: "L004.html" },
        { titulo: "Corte asimétrico y estilos modernos", archivo: "L005.html" }
      ]},
      { titulo: "Corte para hombres y mujeres", lecciones: [
        { titulo: "Corte masculino clásico y moderno", archivo: "L006.html" },
        { titulo: "Corte femenino largo, medio y corto", archivo: "L007.html" },
        { titulo: "Corte infantil y juvenil", archivo: "L008.html" },
        { titulo: "Corte para tipos de cabello (rizado, lacio, fino, grueso)", archivo: "L009.html" },
        { titulo: "Ajustes y personalización de corte", archivo: "L010.html" }
      ]},
      { titulo: "Estilos y tendencias", lecciones: [
        { titulo: "Estilos icónicos de corte", archivo: "L011.html" },
        { titulo: "Tendencias actuales de corte", archivo: "L012.html" },
        { titulo: "Adaptación de corte a forma de rostro", archivo: "L013.html" },
        { titulo: "Proyecto final: corte creativo completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-003",
    cursoId: "PEL-003",
    titulo: "Coloración y Decoloración",
    descripcion: "Técnicas de coloración: tintes, mechas, balayage, decoloración, corrección de color, teoría del color y aplicación segura de productos químicos. Nivel L1-L2.",
    facultad: "PEL",
    nivel: "L1-L2",
    color: "#a29bfe",
    modulos: [
      { titulo: "Teoría del color y coloración", lecciones: [
        { titulo: "Teoría del color aplicada al cabello", archivo: "L001.html" },
        { titulo: "Tipos de tintes y productos de coloración", archivo: "L002.html" },
        { titulo: "Aplicación de tinte y cobertura de canas", archivo: "L003.html" },
        { titulo: "Mechas, reflejos y luces", archivo: "L004.html" },
        { titulo: "Balayage y ombré", archivo: "L005.html" }
      ]},
      { titulo: "Decoloración y corrección", lecciones: [
        { titulo: "Decoloración segura del cabello", archivo: "L006.html" },
        { titulo: "Corrección de color y matiz", archivo: "L007.html" },
        { titulo: "Tonos pastel y colores de fantasía", archivo: "L008.html" },
        { titulo: "Cuidado del cabello teñido", archivo: "L009.html" },
        { titulo: "Seguridad y alergias en coloración", archivo: "L010.html" }
      ]},
      { titulo: "Técnicas especiales", lecciones: [
        { titulo: "Color creativo y artístico", archivo: "L011.html" },
        { titulo: "Decoloración parcial y efectos", archivo: "L012.html" },
        { titulo: "Mantenimiento de color en el salón", archivo: "L013.html" },
        { titulo: "Proyecto final: look de color completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-004",
    cursoId: "PEL-004",
    titulo: "Peinados y Recogidos para Eventos",
    descripcion: "Peinados para ocasiones especiales: bodas, fiestas, eventos formales, recogidos elaborados, trenzas decorativas, accesorios para el cabello y peinado de novia. Nivel L2.",
    facultad: "PEL",
    nivel: "L2",
    color: "#a29bfe",
    modulos: [
      { titulo: "Peinados para eventos", lecciones: [
        { titulo: "Recogidos elegantes y formales", archivo: "L001.html" },
        { titulo: "Trenzas decorativas y trenzas de raíz", archivo: "L002.html" },
        { titulo: "Moños y chignons", archivo: "L003.html" },
        { titulo: "Peinados sueltos con ondas y rizos", archivo: "L004.html" },
        { titulo: "Peinados con accesorios (tiaras, horquillas, flores)", archivo: "L005.html" }
      ]},
      { titulo: "Peinado de novia y novio", lecciones: [
        { titulo: "Peinados de novia: estilos clásicos y modernos", archivo: "L006.html" },
        { titulo: "Peinados de madrina y damas de honor", archivo: "L007.html" },
        { titulo: "Peinado de novio y groomsmen", archivo: "L008.html" },
        { titulo: "Prueba de peinado y coordinación con el vestido", archivo: "L009.html" },
        { titulo: "Peinado para el día del evento", archivo: "L010.html" }
      ]},
      { titulo: "Estilismo para eventos", lecciones: [
        { titulo: "Coordinación peinado-maquillaje-vestido", archivo: "L011.html" },
        { titulo: "Durabilidad y fijación de peinados", archivo: "L012.html" },
        { titulo: "Gestión de clientes para eventos", archivo: "L013.html" },
        { titulo: "Proyecto final: peinado de evento completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-005",
    cursoId: "PEL-005",
    titulo: "Tratamientos Capilares y Cuero Cabelludo",
    descripcion: "Tratamientos para el cabello: hidratación, nutrición, reconstrucción, tratamientos para caspa y caída, alisados, rizados permanentes y cuidado del cuero cabelludo. Nivel L2-L3.",
    facultad: "PEL",
    nivel: "L2-L3",
    color: "#a29bfe",
    modulos: [
      { titulo: "Tratamientos capilares", lecciones: [
        { titulo: "Diagnóstico de cabello y cuero cabelludo", archivo: "L001.html" },
        { titulo: "Tratamientos de hidratación y nutrición", archivo: "L002.html" },
        { titulo: "Reconstrucción capilar", archivo: "L003.html" },
        { titulo: "Tratamientos para caspa y seborrea", archivo: "L004.html" },
        { titulo: "Tratamientos para caída del cabello", archivo: "L005.html" }
      ]},
      { titulo: "Alisados y rizados", lecciones: [
        { titulo: "Alisado permanente y japonés", archivo: "L006.html" },
        { titulo: "Rizado permanente y ondas", archivo: "L007.html" },
        { titulo: "Alisado orgánico y tratamientos de queratina", archivo: "L008.html" },
        { titulo: "Botox capilar y nanoplastia", archivo: "L009.html" },
        { titulo: "Cuidado post-tratamiento químico", archivo: "L010.html" }
      ]},
      { titulo: "Salud del cuero cabelludo", lecciones: [
        { titulo: "Masajes capilares y estimulación", archivo: "L011.html" },
        { titulo: "Productos y aplicaciones profesionales", archivo: "L012.html" },
        { titulo: "Prevención de problemas capilares", archivo: "L013.html" },
        { titulo: "Proyecto final: tratamiento capilar completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-006",
    cursoId: "PEL-006",
    titulo: "Maquillaje Básico y Avanzado",
    descripcion: "Técnicas de maquillaje: base, corrector, contorneado, iluminado, maquillaje de ojos, labios, cejas, maquillaje para diferentes ocasiones y uso de productos profesionales. Nivel L3.",
    facultad: "PEL",
    nivel: "L3",
    color: "#a29bfe",
    modulos: [
      { titulo: "Maquillaje básico", lecciones: [
        { titulo: "Preparación de la piel para el maquillaje", archivo: "L001.html" },
        { titulo: "Base y corrector: aplicación y tonos", archivo: "L002.html" },
        { titulo: "Polvos, bronceador y colorete", archivo: "L003.html" },
        { titulo: "Contorneado e iluminado", archivo: "L004.html" },
        { titulo: "Ceja: depilación, diseño y relleno", archivo: "L005.html" }
      ]},
      { titulo: "Maquillaje de ojos y labios", lecciones: [
        { titulo: "Sombras de ojos y técnicas de aplicación", archivo: "L006.html" },
        { titulo: "Delineador y máscara de pestañas", archivo: "L007.html" },
        { titulo: "Pestañas postizas", archivo: "L008.html" },
        { titulo: "Labios: contorno, color y acabados", archivo: "L009.html" },
        { titulo: "Maquillaje para diferentes formas de rostro", archivo: "L010.html" }
      ]},
      { titulo: "Maquillaje para ocasiones", lecciones: [
        { titulo: "Maquillaje de día y de noche", archivo: "L011.html" },
        { titulo: "Maquillaje para eventos y bodas", archivo: "L012.html" },
        { titulo: "Maquillaje para fotos y video", archivo: "L013.html" },
        { titulo: "Proyecto final: look de maquillaje completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-007",
    cursoId: "PEL-007",
    titulo: "Depilación y Manicura",
    descripcion: "Técnicas de depilación: cera, hilo, láser básico, manicura y pedicura, esmaltado tradicional y semipermanente, cuidado de uñas y servicios de estética de manos y pies. Nivel L3-L4.",
    facultad: "PEL",
    nivel: "L3-L4",
    color: "#a29bfe",
    modulos: [
      { titulo: "Depilación", lecciones: [
        { titulo: "Depilación con cera caliente y fría", archivo: "L001.html" },
        { titulo: "Depilación con hilo", archivo: "L002.html" },
        { titulo: "Depilación facial y corporal", archivo: "L003.html" },
        { titulo: "Depilación láser y Luz pulsada (intro)", archivo: "L004.html" },
        { titulo: "Cuidado post-depilación", archivo: "L005.html" }
      ]},
      { titulo: "Manicura y pedicura", lecciones: [
        { titulo: "Manicura clásica y francesa", archivo: "L006.html" },
        { titulo: "Pedicura clásica y spa", archivo: "L007.html" },
        { titulo: "Esmaltado tradicional y semipermanente", archivo: "L008.html" },
        { titulo: "Uñas de gel y acrílico", archivo: "L009.html" },
        { titulo: "Decoración de uñas y nail art básico", archivo: "L010.html" }
      ]},
      { titulo: "Cuidado de manos y pies", lecciones: [
        { titulo: "Tratamientos de manos y pies", archivo: "L011.html" },
        { titulo: "Higiene y desinfección de herramientas", archivo: "L012.html" },
        { titulo: "Servicios combinados de estética", archivo: "L013.html" },
        { titulo: "Proyecto final: servicio de estética completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-008",
    cursoId: "PEL-008",
    titulo: "Estética Facial y Cuidado de la Piel",
    descripcion: "Tratamientos faciales: limpieza profunda, exfoliación, mascarillas, masajes faciales, tratamientos para acné y envejecimiento, y uso de equipos estéticos básicos. Nivel L4.",
    facultad: "PEL",
    nivel: "L4",
    color: "#a29bfe",
    modulos: [
      { titulo: "Tratamientos faciales", lecciones: [
        { titulo: "Limpieza facial profunda", archivo: "L001.html" },
        { titulo: "Exfoliación y renovación celular", archivo: "L002.html" },
        { titulo: "Mascarillas y tratamientos específicos", archivo: "L003.html" },
        { titulo: "Masaje facial y drenaje linfático", archivo: "L004.html" },
        { titulo: "Tratamientos para acné y manchas", archivo: "L005.html" }
      ]},
      { titulo: "Cuidado antienvejecimiento", lecciones: [
        { titulo: "Tratamientos antienvejecimiento", archivo: "L006.html" },
        { titulo: "Productos y activos para el cuidado de la piel", archivo: "L007.html" },
        { titulo: "Rutina de cuidado facial personalizada", archivo: "L008.html" },
        { titulo: "Protección solar y cuidado preventivo", archivo: "L009.html" },
        { titulo: "Tratamientos para piel sensible", archivo: "L010.html" }
      ]},
      { titulo: "Equipos estéticos", lecciones: [
        { titulo: "Uso de equipos estéticos básicos", archivo: "L011.html" },
        { titulo: "Vapor ozono y alta frecuencia", archivo: "L012.html" },
        { titulo: "Protocolo de tratamiento facial completo", archivo: "L013.html" },
        { titulo: "Proyecto final: tratamiento facial completo", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-009",
    cursoId: "PEL-009",
    titulo: "Gestión de Salón de Belleza",
    descripcion: "Administración de salones de belleza: operaciones diarias, gestión de citas, atención al cliente, venta de productos, marketing para salones y experiencia del cliente. Nivel L4.",
    facultad: "PEL",
    nivel: "L4",
    color: "#a29bfe",
    modulos: [
      { titulo: "Operaciones de salón", lecciones: [
        { titulo: "Gestión de citas y agenda", archivo: "L001.html" },
        { titulo: "Recepción y atención al cliente", archivo: "L002.html" },
        { titulo: "Operaciones diarias del salón", archivo: "L003.html" },
        { titulo: "Inventarios y productos para la venta", archivo: "L004.html" },
        { titulo: "Higiene y normas de seguridad en el salón", archivo: "L005.html" }
      ]},
      { titulo: "Marketing y experiencia del cliente", lecciones: [
        { titulo: "Marketing para salones de belleza", archivo: "L006.html" },
        { titulo: "Redes sociales y presencia digital", archivo: "L007.html" },
        { titulo: "Programas de fidelidad y retención", archivo: "L008.html" },
        { titulo: "Venta de productos y upselling", archivo: "L009.html" },
        { titulo: "Experiencia del cliente en el salón", archivo: "L010.html" }
      ]},
      { titulo: "Finanzas y estrategia", lecciones: [
        { titulo: "Estado de resultados de un salón", archivo: "L011.html" },
        { titulo: "Precios y paquetes de servicios", archivo: "L012.html" },
        { titulo: "Gestión de personal y equipos", archivo: "L013.html" },
        { titulo: "Proyecto final: plan de negocio de salón", archivo: "L014.html" }
      ]}
    ]
  },
  {
    id: "pel-010",
    cursoId: "PEL-010",
    titulo: "Estética Avanzada y Terapias de Belleza",
    descripcion: "Terapias avanzadas: masajes relajantes, tratamientos corporales, envolturas, exfoliación corporal, aromaterapia y servicios de bienestar integral en centros de estética. Nivel L4.",
    facultad: "PEL",
    nivel: "L4",
    color: "#a29bfe",
    modulos: [
      { titulo: "Terapias corporales", lecciones: [
        { titulo: "Masajes relajantes y terapéuticos", archivo: "L001.html" },
        { titulo: "Masaje drenante y anticelulítico", archivo: "L002.html" },
        { titulo: "Envolturas corporales", archivo: "L003.html" },
        { titulo: "Exfoliación corporal", archivo: "L004.html" },
        { titulo: "Tratamientos para celulitis y flacidez", archivo: "L005.html" }
      ]},
      { titulo: "Bienestar y aromaterapia", lecciones: [
        { titulo: "Aromaterapia y aceites esenciales", archivo: "L006.html" },
        { titulo: "Terapias de relajación y bienestar", archivo: "L007.html" },
        { titulo: "Hidroterapia y tratamientos de agua", archivo: "L008.html" },
        { titulo: "Spa y experiencias de bienestar", archivo: "L009.html" },
        { titulo: "Diseño de menú de servicios de spa", archivo: "L010.html" }
      ]},
      { titulo: "Gestión de servicios avanzados", lecciones: [
        { titulo: "Protocolos de tratamiento corporal", archivo: "L011.html" },
        { titulo: "Combinación de servicios faciales y corporales", archivo: "L012.html" },
        { titulo: "Experiencia de cliente en spa", archivo: "L013.html" },
        { titulo: "Proyecto final: programa de bienestar completo", archivo: "L014.html" }
      ]}
    ]
  }
];