// ============================================================================
// Open Knowledge - Definición de cursos HUM faltantes (13 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ FILOSOFÍA — 6 cursos ============

  {
    "id": "hum-002",
    "cursoId": "HUM-002",
    "titulo": "Historia de la filosofía",
    "descripcion": "Filosofía antigua (griegos), filosofía medieval, filosofía moderna, filosofía contemporánea, movimientos principales, filósofos clave de cada época.",
    "facultad": "HUM",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Filosofía antigua", "lecciones": [
        { "titulo": "Los filósofos presocráticos", "archivo": "L001.html" },
        { "titulo": "Sócrates y el método socrático", "archivo": "L002.html" },
        { "titulo": "Platón y el mundo de las ideas", "archivo": "L003.html" },
        { "titulo": "Aristóteles y la lógica", "archivo": "L004.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L005.html" }
      ]},
      { "titulo": "Filosofía medieval", "lecciones": [
        { "titulo": "Patrística y pensamiento cristiano", "archivo": "L006.html" },
        { "titulo": "Agustín de Hipona", "archivo": "L007.html" },
        { "titulo": "Tomás de Aquino y la escolástica", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Filosofía moderna", "lecciones": [
        { "titulo": "Racionalismo: Descartes y Spinoza", "archivo": "L010.html" },
        { "titulo": "Empirismo: Locke y Hume", "archivo": "L011.html" },
        { "titulo": "Kant y la crítica", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Filosofía contemporánea", "lecciones": [
        { "titulo": "Existencialismo: Sartre y Camus", "archivo": "L014.html" },
        { "titulo": "Filosofía analítica", "archivo": "L015.html" },
        { "titulo": "Fenomenología y posmodernidad", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Movimientos principales", "lecciones": [
        { "titulo": "Ilustración y razón", "archivo": "L018.html" },
        { "titulo": "Romanticismo y emoción", "archivo": "L019.html" },
        { "titulo": "Marxismo y materialismo", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Filósofos clave", "lecciones": [
        { "titulo": "Nietzsche y la voluntad de poder", "archivo": "L022.html" },
        { "titulo": "Wittgenstein y el lenguaje", "archivo": "L023.html" },
        { "titulo": "Foucault y el poder", "archivo": "L024.html" },
        { "titulo": "Proyecto: Comparativa de dos filósofos", "archivo": "L025.html" }
      ]}
    ]
  },

  {
    "id": "hum-003",
    "cursoId": "HUM-003",
    "titulo": "Filosofía de la ciencia",
    "descripcion": "Naturaleza de la ciencia, método científico, demarcación ciencia/pseudociencia, realismo vs instrumentalismo, explicación científica, progreso científico, filosofía de la física y biología.",
    "facultad": "HUM",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Naturaleza de la ciencia", "lecciones": [
        { "titulo": "¿Qué es la ciencia?", "archivo": "L001.html" },
        { "titulo": "Características de la ciencia", "archivo": "L002.html" },
        { "titulo": "Ciencia y conocimiento", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Método científico", "lecciones": [
        { "titulo": "Pasos del método científico", "archivo": "L005.html" },
        { "titulo": "Hipótesis y experimentación", "archivo": "L006.html" },
        { "titulo": "Observación y medición", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Demarcación ciencia/pseudociencia", "lecciones": [
        { "titulo": "Criterio de falsación de Popper", "archivo": "L009.html" },
        { "titulo": "Pseudociencia y creencias", "archivo": "L010.html" },
        { "titulo": "Casos de pseudociencia", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Realismo vs instrumentalismo", "lecciones": [
        { "titulo": "Realismo científico", "archivo": "L013.html" },
        { "titulo": "Instrumentalismo", "archivo": "L014.html" },
        { "titulo": "Debate realismo-instrumentalismo", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Explicación científica", "lecciones": [
        { "titulo": "Tipos de explicación científica", "archivo": "L017.html" },
        { "titulo": "Causa y efecto en ciencia", "archivo": "L018.html" },
        { "titulo": "Modelos explicativos", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Progreso científico", "lecciones": [
        { "titulo": "¿Progreso en la ciencia?", "archivo": "L021.html" },
        { "titulo": "Revoluciones científicas (Kuhn)", "archivo": "L022.html" },
        { "titulo": "Proyecto: Análisis de un debate en filosofía de la ciencia", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-004",
    "cursoId": "HUM-004",
    "titulo": "Epistemología",
    "descripcion": "Teoría del conocimiento, fuentes del conocimiento, escepticismo, justificación, verdad, creencia, teorías de la verdad, conocimiento empírico vs a priori.",
    "facultad": "HUM",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Teoría del conocimiento", "lecciones": [
        { "titulo": "¿Qué es el conocimiento?", "archivo": "L001.html" },
        { "titulo": "Definición clásica del conocimiento", "archivo": "L002.html" },
        { "titulo": "Creencia, verdad y justificación", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Fuentes del conocimiento", "lecciones": [
        { "titulo": "Experiencia sensorial", "archivo": "L005.html" },
        { "titulo": "Razón e intuición", "archivo": "L006.html" },
        { "titulo": "Testimonio y autoridad", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Escepticismo", "lecciones": [
        { "titulo": "Escepticismo radical", "archivo": "L009.html" },
        { "titulo": "El problema del criterio", "archivo": "L010.html" },
        { "titulo": "Respuestas al escepticismo", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Justificación y verdad", "lecciones": [
        { "titulo": "Teorías de la justificación", "archivo": "L013.html" },
        { "titulo": "Fundacionalismo vs coherencialismo", "archivo": "L014.html" },
        { "titulo": "Teorías de la verdad", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Teorías de la verdad", "lecciones": [
        { "titulo": "Teoría de la correspondencia", "archivo": "L017.html" },
        { "titulo": "Teoría de la coherencia", "archivo": "L018.html" },
        { "titulo": "Teoría pragmática de la verdad", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Conocimiento empírico vs a priori", "lecciones": [
        { "titulo": "Conocimiento empírico", "archivo": "L021.html" },
        { "titulo": "Conocimiento a priori", "archivo": "L022.html" },
        { "titulo": "Proyecto: Ensayo epistemológico", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-005",
    "cursoId": "HUM-005",
    "titulo": "Ética",
    "descripcion": "Teorías éticas principales (utilitarismo, deontología, ética de las virtudes), ética aplicada básica, toma de decisiones éticas, relativismo vs objetivismo moral, ética en la vida cotidiana.",
    "facultad": "HUM",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Utilitarismo", "lecciones": [
        { "titulo": "Bentham y el utilitarismo", "archivo": "L001.html" },
        { "titulo": "Mill y el utilitarismo cualitativo", "archivo": "L002.html" },
        { "titulo": "Cálculo utilitario", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Deontología", "lecciones": [
        { "titulo": "Kant y el imperativo categórico", "archivo": "L005.html" },
        { "titulo": "Deber y obligación moral", "archivo": "L006.html" },
        { "titulo": "Derechos y deberes", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ética de las virtudes", "lecciones": [
        { "titulo": "Aristóteles y la ética de las virtudes", "archivo": "L009.html" },
        { "titulo": "Virtudes y carácter", "archivo": "L010.html" },
        { "titulo": "Eudaimonía y florecimiento", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ética aplicada básica", "lecciones": [
        { "titulo": "Ética y decisiones cotidianas", "archivo": "L013.html" },
        { "titulo": "Dilemas morales comunes", "archivo": "L014.html" },
        { "titulo": "Aplicación de teorías éticas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Toma de decisiones éticas", "lecciones": [
        { "titulo": "Proceso de decisión ética", "archivo": "L017.html" },
        { "titulo": "Marco para decisiones éticas", "archivo": "L018.html" },
        { "titulo": "Consecuencias de las decisiones", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Relativismo vs objetivismo moral y ética en la vida cotidiana", "lecciones": [
        { "titulo": "Relativismo moral", "archivo": "L021.html" },
        { "titulo": "Objetivismo moral", "archivo": "L022.html" },
        { "titulo": "Ética en la vida cotidiana", "archivo": "L023.html" },
        { "titulo": "Proyecto: Análisis ético de un dilema", "archivo": "L024.html" }
      ]}
    ]
  },

  {
    "id": "hum-006",
    "cursoId": "HUM-006",
    "titulo": "Ética aplicada a IA",
    "descripcion": "Ética de la inteligencia artificial, sesgo algorítmico, transparencia, responsabilidad de sistemas autónomos, privacidad en IA, impacto laboral de la IA, gobernanza ética de IA.",
    "facultad": "HUM",
    "nivel": "L2-L3",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Ética de la IA", "lecciones": [
        { "titulo": "Introducción a la ética de la IA", "archivo": "L001.html" },
        { "titulo": "Principios éticos de la IA", "archivo": "L002.html" },
        { "titulo": "IA y valores humanos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Sesgo algorítmico", "lecciones": [
        { "titulo": "¿Qué es el sesgo algorítmico?", "archivo": "L005.html" },
        { "titulo": "Fuentes de sesgo en IA", "archivo": "L006.html" },
        { "titulo": "Detectar y medir sesgos", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Transparencia en IA", "lecciones": [
        { "titulo": "Explicabilidad en IA", "archivo": "L009.html" },
        { "titulo": "Caja negra vs caja blanca", "archivo": "L010.html" },
        { "titulo": "Derecho a la explicación", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Responsabilidad de sistemas autónomos", "lecciones": [
        { "titulo": "¿Quién es responsable de la IA?", "archivo": "L013.html" },
        { "titulo": "Sistemas autónomos y responsabilidad", "archivo": "L014.html" },
        { "titulo": "Responsabilidad legal y ética", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Privacidad en IA", "lecciones": [
        { "titulo": "IA y privacidad de datos", "archivo": "L017.html" },
        { "titulo": "Vigilancia y monitoreo", "archivo": "L018.html" },
        { "titulo": "Protección de datos personales", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Impacto laboral y gobernanza ética de IA", "lecciones": [
        { "titulo": "IA y el futuro del trabajo", "archivo": "L021.html" },
        { "titulo": "Gobernanza ética de sistemas de IA", "archivo": "L022.html" },
        { "titulo": "Proyecto: Marco ético para un sistema de IA", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-008",
    "cursoId": "HUM-008",
    "titulo": "Pensamiento crítico",
    "descripcion": "Habilidades de pensamiento crítico, análisis de argumentos, detección de falacias, evaluación de evidencia, razonamiento científico, toma de decisiones basada en evidencia, metacognición.",
    "facultad": "HUM",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Habilidades de pensamiento crítico", "lecciones": [
        { "titulo": "¿Qué es el pensamiento crítico?", "archivo": "L001.html" },
        { "titulo": "Habilidades clave del pensamiento crítico", "archivo": "L002.html" },
        { "titulo": "Actitudes del pensador crítico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Análisis de argumentos", "lecciones": [
        { "titulo": "Componentes de un argumento", "archivo": "L005.html" },
        { "titulo": "Premisas y conclusiones", "archivo": "L006.html" },
        { "titulo": "Evaluar la fuerza de un argumento", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Detección de falacias", "lecciones": [
        { "titulo": "Falacias formales", "archivo": "L009.html" },
        { "titulo": "Falacias informales comunes", "archivo": "L010.html" },
        { "titulo": "Identificar falacias en el discurso", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Evaluación de evidencia", "lecciones": [
        { "titulo": "Tipos de evidencia", "archivo": "L013.html" },
        { "titulo": "Calidad de la evidencia", "archivo": "L014.html" },
        { "titulo": "Fuentes confiables", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Razonamiento científico", "lecciones": [
        { "titulo": "Método científico y pensamiento crítico", "archivo": "L017.html" },
        { "titulo": "Razonamiento inductivo y deductivo", "archivo": "L018.html" },
        { "titulo": "Aplicar razonamiento científico", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Toma de decisiones basada en evidencia y metacognición", "lecciones": [
        { "titulo": "Decisiones basadas en evidencia", "archivo": "L021.html" },
        { "titulo": "Metacognición y autorregulación", "archivo": "L022.html" },
        { "titulo": "Proyecto: Análisis crítico de una noticia o publicación", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-010",
    "cursoId": "HUM-010",
    "titulo": "Historia de la ciencia",
    "descripcion": "Desarrollo histórico de la ciencia, revolución científica, ilustración y ciencia, ciencia en el siglo XIX y XX, mujeres en la ciencia, relación ciencia-sociedad.",
    "facultad": "HUM",
    "nivel": "L1-L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Desarrollo histórico de la ciencia", "lecciones": [
        { "titulo": "Ciencia en civilizaciones antiguas", "archivo": "L001.html" },
        { "titulo": "Ciencia griega y romana", "archivo": "L002.html" },
        { "titulo": "Ciencia en el mundo islámico", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Revolución científica", "lecciones": [
        { "titulo": "Copérnico y el heliocentrismo", "archivo": "L005.html" },
        { "titulo": "Galileo y el método experimental", "archivo": "L006.html" },
        { "titulo": "Newton y la física clásica", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Ilustración y ciencia", "lecciones": [
        { "titulo": "La Ilustración y la razón", "archivo": "L009.html" },
        { "titulo": "Enciclopedismo y difusión del conocimiento", "archivo": "L010.html" },
        { "titulo": "Ciencia y sociedad en el siglo XVIII", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ciencia en el siglo XIX y XX", "lecciones": [
        { "titulo": "Darwin y la evolución", "archivo": "L013.html" },
        { "titulo": "Einstein y la relatividad", "archivo": "L014.html" },
        { "titulo": "Mecánica cuántica", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Mujeres en la ciencia", "lecciones": [
        { "titulo": "Mujeres científicas a través de la historia", "archivo": "L017.html" },
        { "titulo": "Barreras de género en la ciencia", "archivo": "L018.html" },
        { "titulo": "Contribuciones clave de mujeres científicas", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Relación ciencia-sociedad", "lecciones": [
        { "titulo": "Ciencia e influencia social", "archivo": "L021.html" },
        { "titulo": "Ética y responsabilidad científica", "archivo": "L022.html" },
        { "titulo": "Proyecto: Biografía científica de un descubridor", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-011",
    "cursoId": "HUM-011",
    "titulo": "Historia de la tecnología",
    "descripcion": "Evolución de la tecnología, revoluciones industriales, tecnologías de la información, impacto social de la tecnología, historia de la computación, ética tecnológica histórica.",
    "facultad": "HUM",
    "nivel": "L1-L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Evolución de la tecnología", "lecciones": [
        { "titulo": "Tecnología en la prehistoria", "archivo": "L001.html" },
        { "titulo": "Invenciones antiguas", "archivo": "L002.html" },
        { "titulo": "Tecnología y civilización", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Revoluciones industriales", "lecciones": [
        { "titulo": "Primera Revolución Industrial", "archivo": "L005.html" },
        { "titulo": "Segunda Revolución Industrial", "archivo": "L006.html" },
        { "titulo": "Tercera Revolución Industrial", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Tecnologías de la información", "lecciones": [
        { "titulo": "Imprenta y comunicación", "archivo": "L009.html" },
        { "titulo": "Telégrafo y teléfono", "archivo": "L010.html" },
        { "titulo": "Radio y televisión", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Impacto social de la tecnología", "lecciones": [
        { "titulo": "Tecnología y cambio social", "archivo": "L013.html" },
        { "titulo": "Trabajo y tecnología", "archivo": "L014.html" },
        { "titulo": "Tecnología y cultura", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Historia de la computación", "lecciones": [
        { "titulo": "Orígenes de la computación", "archivo": "L017.html" },
        { "titulo": "Las primeras computadoras", "archivo": "L018.html" },
        { "titulo": "Revolución de las computadoras personales", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Ética tecnológica histórica", "lecciones": [
        { "titulo": "Ética y tecnología a través del tiempo", "archivo": "L021.html" },
        { "titulo": "Tecnología y poder", "archivo": "L022.html" },
        { "titulo": "Proyecto: Línea de tiempo de una tecnología", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-012",
    "cursoId": "HUM-012",
    "titulo": "Historia económica",
    "descripcion": "Evolución de los sistemas económicos, mercantilismo, capitalismo, socialismo, revoluciones industriales y económicas, crisis económicas históricas, pensamiento económico histórico.",
    "facultad": "HUM",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Evolución de sistemas económicos", "lecciones": [
        { "titulo": "Sistemas económicos preindustriales", "archivo": "L001.html" },
        { "titulo": "Transición al capitalismo", "archivo": "L002.html" },
        { "titulo": "Economía y sociedad", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Mercantilismo", "lecciones": [
        { "titulo": "Orígenes del mercantilismo", "archivo": "L005.html" },
        { "titulo": "Políticas mercantilistas", "archivo": "L006.html" },
        { "titulo": "Crítica al mercantilismo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Capitalismo", "lecciones": [
        { "titulo": "Orígenes del capitalismo", "archivo": "L009.html" },
        { "titulo": "Adam Smith y la mano invisible", "archivo": "L010.html" },
        { "titulo": "Desarrollo del capitalismo industrial", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Socialismo", "lecciones": [
        { "titulo": "Orígenes del socialismo", "archivo": "L013.html" },
        { "titulo": "Marx y el socialismo científico", "archivo": "L014.html" },
        { "titulo": "Experiencias socialistas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Revoluciones industriales y económicas", "lecciones": [
        { "titulo": "Revolución industrial y economía", "archivo": "L017.html" },
        { "titulo": "Trabajo y producción industrial", "archivo": "L018.html" },
        { "titulo": "Cambios económicos estructurales", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Crisis económicas históricas y pensamiento económico histórico", "lecciones": [
        { "titulo": "Gran Depresión de 1929", "archivo": "L021.html" },
        { "titulo": "Otras crisis económicas", "archivo": "L022.html" },
        { "titulo": "Proyecto: Análisis de una crisis económica histórica", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-013",
    "cursoId": "HUM-013",
    "titulo": "Historia del arte",
    "descripcion": "Historia del arte, movimientos artísticos principales, análisis de obras de arte, contexto histórico del arte, estilos artísticos, apreciación artística.",
    "facultad": "HUM",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Historia del arte", "lecciones": [
        { "titulo": "Arte prehistórico y antiguo", "archivo": "L001.html" },
        { "titulo": "Arte clásico: Grecia y Roma", "archivo": "L002.html" },
        { "titulo": "Arte medieval", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Movimientos artísticos principales", "lecciones": [
        { "titulo": "Renacimiento", "archivo": "L005.html" },
        { "titulo": "Barroco y Rococó", "archivo": "L006.html" },
        { "titulo": "Neoclasicismo y Romanticismo", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Análisis de obras de arte", "lecciones": [
        { "titulo": "Métodos de análisis de obras", "archivo": "L009.html" },
        { "titulo": "Composición y color", "archivo": "L010.html" },
        { "titulo": "Simbolismo en el arte", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Contexto histórico del arte", "lecciones": [
        { "titulo": "Arte y sociedad", "archivo": "L013.html" },
        { "titulo": "Mecenazgo y poder", "archivo": "L014.html" },
        { "titulo": "Arte como reflejo de su época", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Estilos artísticos", "lecciones": [
        { "titulo": "Impresionismo y Postimpresionismo", "archivo": "L017.html" },
        { "titulo": "Arte moderno y contemporáneo", "archivo": "L018.html" },
        { "titulo": "Movimientos del siglo XX", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Apreciación artística", "lecciones": [
        { "titulo": "Desarrollar el ojo artístico", "archivo": "L021.html" },
        { "titulo": "Visitar museos y galerías", "archivo": "L022.html" },
        { "titulo": "Proyecto: Análisis de una obra de arte", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-014",
    "cursoId": "HUM-014",
    "titulo": "Literatura",
    "descripcion": "Análisis literario, géneros literarios, elementos narrativos, poesía, teatro, crítica literaria, contexto histórico-literario, grandes autores.",
    "facultad": "HUM",
    "nivel": "L1",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Análisis literario", "lecciones": [
        { "titulo": "¿Qué es el análisis literario?", "archivo": "L001.html" },
        { "titulo": "Lectura crítica de textos", "archivo": "L002.html" },
        { "titulo": "Interpretación literaria", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Géneros literarios", "lecciones": [
        { "titulo": "Narrativa", "archivo": "L005.html" },
        { "titulo": "Poesía", "archivo": "L006.html" },
        { "titulo": "Teatro", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Elementos narrativos", "lecciones": [
        { "titulo": "Trama y estructura", "archivo": "L009.html" },
        { "titulo": "Personajes", "archivo": "L010.html" },
        { "titulo": "Narrador y punto de vista", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Poesía", "lecciones": [
        { "titulo": "Elementos de la poesía", "archivo": "L013.html" },
        { "titulo": "Formas poéticas", "archivo": "L014.html" },
        { "titulo": "Análisis de poemas", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Teatro", "lecciones": [
        { "titulo": "Elementos del drama", "archivo": "L017.html" },
        { "titulo": "Géneros teatrales", "archivo": "L018.html" },
        { "titulo": "Análisis de obras teatrales", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Crítica literaria, contexto histórico-literario y grandes autores", "lecciones": [
        { "titulo": "Escuelas de crítica literaria", "archivo": "L021.html" },
        { "titulo": "Contexto histórico-literario", "archivo": "L022.html" },
        { "titulo": "Proyecto: Ensayo literario", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-015",
    "cursoId": "HUM-015",
    "titulo": "Estética",
    "descripcion": "Filosofía del arte, naturaleza de la belleza, juicios estéticos, experiencia estética, arte y emoción, teorías del arte contemporáneo, estética aplicada al diseño y tecnología.",
    "facultad": "HUM",
    "nivel": "L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Filosofía del arte", "lecciones": [
        { "titulo": "¿Qué es la estética?", "archivo": "L001.html" },
        { "titulo": "Filosofía del arte a través de la historia", "archivo": "L002.html" },
        { "titulo": "Definición de arte", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Naturaleza de la belleza", "lecciones": [
        { "titulo": "¿Qué es la belleza?", "archivo": "L005.html" },
        { "titulo": "Belleza objetiva vs subjetiva", "archivo": "L006.html" },
        { "titulo": "Estándares de belleza", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Juicios estéticos", "lecciones": [
        { "titulo": "Juicios de gusto", "archivo": "L009.html" },
        { "titulo": "Kant y el juicio estético", "archivo": "L010.html" },
        { "titulo": "Universalidad de los juicios estéticos", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Experiencia estética", "lecciones": [
        { "titulo": "La experiencia estética", "archivo": "L013.html" },
        { "titulo": "Contemplación y apreciación", "archivo": "L014.html" },
        { "titulo": "Estética de lo cotidiano", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Arte y emoción", "lecciones": [
        { "titulo": "Emociones en el arte", "archivo": "L017.html" },
        { "titulo": "Expresión emocional", "archivo": "L018.html" },
        { "titulo": "Arte y afecto", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Teorías del arte contemporáneo y estética aplicada al diseño y tecnología", "lecciones": [
        { "titulo": "Arte contemporáneo", "archivo": "L021.html" },
        { "titulo": "Estética en el diseño y tecnología", "archivo": "L022.html" },
        { "titulo": "Proyecto: Ensayo estético", "archivo": "L023.html" }
      ]}
    ]
  },

  {
    "id": "hum-016",
    "cursoId": "HUM-016",
    "titulo": "Religión y pensamiento comparado",
    "descripcion": "Principales tradiciones religiosas, filosofía de la religión, comparaciones entre tradiciones, ateísmo y agnosticismo, religión y sociedad, pluralismo religioso.",
    "facultad": "HUM",
    "nivel": "L1-L2",
    "color": "#f97316",
    "modulos": [
      { "titulo": "Tradiciones religiosas principales", "lecciones": [
        { "titulo": "Cristianismo", "archivo": "L001.html" },
        { "titulo": "Islam", "archivo": "L002.html" },
        { "titulo": "Hinduismo y budismo", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Filosofía de la religión", "lecciones": [
        { "titulo": "¿Qué es la filosofía de la religión?", "archivo": "L005.html" },
        { "titulo": "Argumentos para la existencia de Dios", "archivo": "L006.html" },
        { "titulo": "El problema del mal", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Comparaciones entre tradiciones", "lecciones": [
        { "titulo": "Similitudes entre religiones", "archivo": "L009.html" },
        { "titulo": "Diferencias entre tradiciones", "archivo": "L010.html" },
        { "titulo": "Diálogo interreligioso", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L012.html" }
      ]},
      { "titulo": "Ateísmo y agnosticismo", "lecciones": [
        { "titulo": "Ateísmo y sus formas", "archivo": "L013.html" },
        { "titulo": "Agnosticismo", "archivo": "L014.html" },
        { "titulo": "Secularidad y no religión", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L016.html" }
      ]},
      { "titulo": "Religión y sociedad", "lecciones": [
        { "titulo": "Religión y cohesión social", "archivo": "L017.html" },
        { "titulo": "Religión y conflicto", "archivo": "L018.html" },
        { "titulo": "Laicidad y Estado", "archivo": "L019.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L020.html" }
      ]},
      { "titulo": "Pluralismo religioso", "lecciones": [
        { "titulo": "Pluralismo y tolerancia", "archivo": "L021.html" },
        { "titulo": "Diversidad religiosa en el mundo", "archivo": "L022.html" },
        { "titulo": "Proyecto: Comparativa de dos tradiciones", "archivo": "L023.html" }
      ]}
    ]
  }
];