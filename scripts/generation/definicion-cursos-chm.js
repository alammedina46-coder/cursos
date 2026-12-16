// ============================================================================
// Open Knowledge - Definición de cursos CHM/BIO faltantes (14 cursos)
// Formato: array de objetos con id, cursoId, titulo, descripcion, facultad,
// nivel, color, y modulos: [{ titulo, lecciones: [{titulo, archivo}] }]
// ============================================================================

module.exports = [
  // ============ QUÍMICA — 6 cursos ============

  {
    "id": "chm-002",
    "cursoId": "CHM-002",
    "titulo": "Química orgánica",
    "descripcion": "Hidrocarburos, grupos funcionales, isomería, reacciones orgánicas básicas, espectroscopía simple, biomoléculas (intro).",
    "facultad": "CHM",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Hidrocarburos", "lecciones": [
        { "titulo": "Alcanos y cicloalcanos", "archivo": "L001.html" },
        { "titulo": "Alquenos y alquinos", "archivo": "L002.html" },
        { "titulo": "Aromáticos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Grupos funcionales", "lecciones": [
        { "titulo": "Alcoholes y éteres", "archivo": "L005.html" },
        { "titulo": "Aldehídos y cetonas", "archivo": "L006.html" },
        { "titulo": "Ácidos carboxílicos y ésteres", "archivo": "L007.html" },
        { "titulo": "Aminas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L009.html" }
      ]},
      { "titulo": "Isomería", "lecciones": [
        { "titulo": "Isomería constitucional", "archivo": "L010.html" },
        { "titulo": "Estereoisomería", "archivo": "L011.html" },
        { "titulo": "Quiralidad", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L013.html" }
      ]},
      { "titulo": "Reacciones orgánicas básicas", "lecciones": [
        { "titulo": "Sustitución nucleofílica", "archivo": "L014.html" },
        { "titulo": "Eliminación", "archivo": "L015.html" },
        { "titulo": "Adición", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L017.html" }
      ]},
      { "titulo": "Espectroscopía simple", "lecciones": [
        { "titulo": "Espectroscopía IR", "archivo": "L018.html" },
        { "titulo": "RMN de protón", "archivo": "L019.html" },
        { "titulo": "Espectrometría de masas", "archivo": "L020.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L021.html" }
      ]},
      { "titulo": "Biomoléculas (intro)", "lecciones": [
        { "titulo": "Carbohidratos", "archivo": "L022.html" },
        { "titulo": "Lípidos", "archivo": "L023.html" },
        { "titulo": "Aminoácidos y proteínas", "archivo": "L024.html" },
        { "titulo": "Proyecto: Síntesis de un compuesto orgánico simple", "archivo": "L025.html" }
      ]}
    ]
  },
  {
    "id": "chm-003",
    "cursoId": "CHM-003",
    "titulo": "Química inorgánica",
    "descripcion": "Compuestos inorgánicos, metales de transición, complejos de coordinación, química del estado sólido, minerales, química de materiales inorgánicos.",
    "facultad": "CHM",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Compuestos inorgánicos", "lecciones": [
        { "titulo": "Óxidos y ácidos", "archivo": "L001.html" },
        { "titulo": "Sales y bases", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Metales de transición", "lecciones": [
        { "titulo": "Propiedades generales", "archivo": "L004.html" },
        { "titulo": "Compuestos de metales de transición", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Complejos de coordinación", "lecciones": [
        { "titulo": "Ligandos y número de coordinación", "archivo": "L007.html" },
        { "titulo": "Nomenclatura de complejos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Química del estado sólido", "lecciones": [
        { "titulo": "Redes cristalinas", "archivo": "L010.html" },
        { "titulo": "Defectos puntuales", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Minerales", "lecciones": [
        { "titulo": "Clasificación de minerales", "archivo": "L013.html" },
        { "titulo": "Propiedades físicas", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Química de materiales inorgánicos", "lecciones": [
        { "titulo": "Cerámicos", "archivo": "L016.html" },
        { "titulo": "Vidrios", "archivo": "L017.html" },
        { "titulo": "Proyecto: Síntesis de un complejo de coordinación", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "chm-004",
    "cursoId": "CHM-004",
    "titulo": "Química analítica",
    "descripcion": "Análisis químico, métodos volumétricos, métodos gravimétricos, espectroscopía (UV-Vis, IR), cromatografía, análisis de errores, validación de métodos.",
    "facultad": "CHM",
    "nivel": "L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Análisis químico", "lecciones": [
        { "titulo": "Análisis cualitativo vs cuantitativo", "archivo": "L001.html" },
        { "titulo": "Muestreo", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Métodos volumétricos", "lecciones": [
        { "titulo": "Valoraciones ácido-base", "archivo": "L004.html" },
        { "titulo": "Valoraciones de oxidación-reducción", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Métodos gravimétricos", "lecciones": [
        { "titulo": "Precipitación gravimétrica", "archivo": "L007.html" },
        { "titulo": "Volatilización gravimétrica", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Espectroscopía (UV-Vis, IR)", "lecciones": [
        { "titulo": "Espectroscopía UV-Vis", "archivo": "L010.html" },
        { "titulo": "Espectroscopía IR", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Cromatografía", "lecciones": [
        { "titulo": "Cromatografía en capa fina", "archivo": "L013.html" },
        { "titulo": "Cromatografía de gases", "archivo": "L014.html" },
        { "titulo": "Cromatografía líquida de alta resolución", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Análisis de errores y validación", "lecciones": [
        { "titulo": "Tipos de error", "archivo": "L017.html" },
        { "titulo": "Validación de métodos analíticos", "archivo": "L018.html" },
        { "titulo": "Proyecto: Análisis de una muestra real", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "chm-005",
    "cursoId": "CHM-005",
    "titulo": "Fisicoquímica",
    "descripcion": "Termodinámica química, cinética química, equilibrio químico, electroquímica, química cuántica (intro), espectroscopía teórica.",
    "facultad": "CHM",
    "nivel": "L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Termodinámica química", "lecciones": [
        { "titulo": "Primera ley de la termodinámica", "archivo": "L001.html" },
        { "titulo": "Segunda ley de la termodinámica", "archivo": "L002.html" },
        { "titulo": "Entalpía, entropía y energía libre", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cinética química", "lecciones": [
        { "titulo": "Velocidades de reacción", "archivo": "L005.html" },
        { "titulo": "Leyes de velocidad", "archivo": "L006.html" },
        { "titulo": "Mecanismos de reacción", "archivo": "L007.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L008.html" }
      ]},
      { "titulo": "Equilibrio químico", "lecciones": [
        { "titulo": "Constante de equilibrio", "archivo": "L009.html" },
        { "titulo": "Principio de Le Châtelier", "archivo": "L010.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L011.html" }
      ]},
      { "titulo": "Electroquímica", "lecciones": [
        { "titulo": "Celdas galvánicas", "archivo": "L012.html" },
        { "titulo": "Potenciales de electrodo", "archivo": "L013.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L014.html" }
      ]},
      { "titulo": "Química cuántica (intro)", "lecciones": [
        { "titulo": "Estructura atómica cuántica", "archivo": "L015.html" },
        { "titulo": "Orbitales atómicos y moleculares", "archivo": "L016.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L017.html" }
      ]},
      { "titulo": "Espectroscopía teórica", "lecciones": [
        { "titulo": "Espectroscopía de rotación y vibración", "archivo": "L018.html" },
        { "titulo": "Proyecto: Estudio cinético de una reacción", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "chm-006",
    "cursoId": "CHM-006",
    "titulo": "Bioquímica",
    "descripcion": "Biomoléculas (carbohidratos, lípidos, proteínas, ácidos nucleicos), metabolismo, enzimas, vías metabólicas principales, bioenergética.",
    "facultad": "CHM",
    "nivel": "L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Carbohidratos y lípidos", "lecciones": [
        { "titulo": "Monosacáridos y polisacáridos", "archivo": "L001.html" },
        { "titulo": "Lípidos y membranas", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Proteínas", "lecciones": [
        { "titulo": "Aminoácidos", "archivo": "L004.html" },
        { "titulo": "Estructura de proteínas", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Ácidos nucleicos", "lecciones": [
        { "titulo": "ADN y ARN", "archivo": "L007.html" },
        { "titulo": "Replicación y transcripción", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Enzimas", "lecciones": [
        { "titulo": "Cinética enzimática", "archivo": "L010.html" },
        { "titulo": "Inhibición enzimática", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Metabolismo", "lecciones": [
        { "titulo": "Glucólisis", "archivo": "L013.html" },
        { "titulo": "Ciclo de Krebs", "archivo": "L014.html" },
        { "titulo": "Fosforilación oxidativa", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Vías metabólicas principales y bioenergética", "lecciones": [
        { "titulo": "Fotosíntesis", "archivo": "L017.html" },
        { "titulo": "Bioenergética", "archivo": "L018.html" },
        { "titulo": "Proyecto: Análisis de una vía metabólica", "archivo": "L019.html" }
      ]}
    ]
  },
  {
    "id": "chm-007",
    "cursoId": "CHM-007",
    "titulo": "Ciencias ambientales",
    "descripcion": "Ecosistemas, biodiversidad, contaminación (aire, agua, suelo), cambio climático, gestión de residuos, energía renovable, sostenibilidad.",
    "facultad": "CHM",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Ecosistemas y biodiversidad", "lecciones": [
        { "titulo": "Ecosistemas", "archivo": "L001.html" },
        { "titulo": "Biodiversidad", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Contaminación del aire", "lecciones": [
        { "titulo": "Contaminantes atmosféricos", "archivo": "L004.html" },
        { "titulo": "Efectos en la salud", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Contaminación del agua y suelo", "lecciones": [
        { "titulo": "Contaminación hídrica", "archivo": "L007.html" },
        { "titulo": "Contaminación del suelo", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Cambio climático", "lecciones": [
        { "titulo": "Efecto invernadero", "archivo": "L010.html" },
        { "titulo": "Calentamiento global", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Gestión de residuos", "lecciones": [
        { "titulo": "Residuos sólidos", "archivo": "L013.html" },
        { "titulo": "Reciclaje", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Energía renovable y sostenibilidad", "lecciones": [
        { "titulo": "Energías renovables", "archivo": "L016.html" },
        { "titulo": "Sostenibilidad", "archivo": "L017.html" },
        { "titulo": "Proyecto: Plan de sostenibilidad para una comunidad", "archivo": "L018.html" }
      ]}
    ]
  },
  // ============ BIOLOGÍA — 8 cursos ============

  {
    "id": "bio-002",
    "cursoId": "BIO-002",
    "titulo": "Genética",
    "descripcion": "Herencia mendeliana, cromosomas, ADN, ARN, síntesis de proteínas, mutaciones, genética de poblaciones (intro), ingeniería genética básica.",
    "facultad": "BIO",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Herencia mendeliana", "lecciones": [
        { "titulo": "Leyes de Mendel", "archivo": "L001.html" },
        { "titulo": "Cruces monohíbridos y dihíbridos", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Cromosomas", "lecciones": [
        { "titulo": "Estructura cromosómica", "archivo": "L004.html" },
        { "titulo": "Herencia ligada al sexo", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "ADN y ARN", "lecciones": [
        { "titulo": "Estructura del ADN", "archivo": "L007.html" },
        { "titulo": "Tipos de ARN", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Síntesis de proteínas", "lecciones": [
        { "titulo": "Código genético", "archivo": "L010.html" },
        { "titulo": "Traducción", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Mutaciones", "lecciones": [
        { "titulo": "Tipos de mutación", "archivo": "L013.html" },
        { "titulo": "Efectos de las mutaciones", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Genética de poblaciones e ingeniería genética", "lecciones": [
        { "titulo": "Frecuencias alélicas", "archivo": "L016.html" },
        { "titulo": "Ingeniería genética básica", "archivo": "L017.html" },
        { "titulo": "Proyecto: Árbol genealógico y herencia de un rasgo", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "bio-003",
    "cursoId": "BIO-003",
    "titulo": "Biología molecular",
    "descripcion": "Replicación del ADN, transcripción, traducción, regulación génica, técnicas de biología molecular (PCR, electroforesis), clonación básica, edición génica (CRISPR intro).",
    "facultad": "BIO",
    "nivel": "L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Replicación del ADN", "lecciones": [
        { "titulo": "Mecanismo de replicación", "archivo": "L001.html" },
        { "titulo": "Enzimas de replicación", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Transcripción", "lecciones": [
        { "titulo": "ARN mensajero", "archivo": "L004.html" },
        { "titulo": "Promotores y terminadores", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Traducción", "lecciones": [
        { "titulo": "Ribosomas y ARNt", "archivo": "L007.html" },
        { "titulo": "Síntesis de polipéptidos", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Regulación génica", "lecciones": [
        { "titulo": "Operones", "archivo": "L010.html" },
        { "titulo": "Factores de transcripción", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Técnicas de biología molecular", "lecciones": [
        { "titulo": "PCR", "archivo": "L013.html" },
        { "titulo": "Electroforesis", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Clonación y edición génica", "lecciones": [
        { "titulo": "Clonación molecular", "archivo": "L016.html" },
        { "titulo": "CRISPR", "archivo": "L017.html" },
        { "titulo": "Proyecto: Diseño de un experimento de PCR", "archivo": "L018.html" }
      ]}
    ]
  },
  {
    "id": "bio-004",
    "cursoId": "BIO-004",
    "titulo": "Microbiología",
    "descripcion": "Microorganismos (bacterias, virus, hongos, parásitos), cultivos microbianos, identificación, control microbiano, inmunología básica, microbiología aplicada.",
    "facultad": "BIO",
    "nivel": "L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Microorganismos", "lecciones": [
        { "titulo": "Bacterias", "archivo": "L001.html" },
        { "titulo": "Virus", "archivo": "L002.html" },
        { "titulo": "Hongos y parásitos", "archivo": "L003.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L004.html" }
      ]},
      { "titulo": "Cultivos microbianos", "lecciones": [
        { "titulo": "Medios de cultivo", "archivo": "L005.html" },
        { "titulo": "Técnicas asépticas", "archivo": "L006.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L007.html" }
      ]},
      { "titulo": "Identificación de microorganismos", "lecciones": [
        { "titulo": "Tinción de Gram", "archivo": "L008.html" },
        { "titulo": "Pruebas bioquímicas", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Control microbiano", "lecciones": [
        { "titulo": "Esterilización y desinfección", "archivo": "L011.html" },
        { "titulo": "Antibióticos", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Inmunología básica y microbiología aplicada", "lecciones": [
        { "titulo": "Sistema inmunitario", "archivo": "L014.html" },
        { "titulo": "Aplicaciones industriales", "archivo": "L015.html" },
        { "titulo": "Proyecto: Identificación de un microorganismo", "archivo": "L016.html" }
      ]}
    ]
  },
  {
    "id": "bio-005",
    "cursoId": "BIO-005",
    "titulo": "Ecología",
    "descripcion": "Ecosistemas, comunidades, poblaciones, interacciones ecológicas, ciclos biogeoquímicos, sucesión ecológica, biodiversidad, conservación.",
    "facultad": "BIO",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Ecosistemas", "lecciones": [
        { "titulo": "Componentes del ecosistema", "archivo": "L001.html" },
        { "titulo": "Flujo de energía", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Comunidades y poblaciones", "lecciones": [
        { "titulo": "Dinámica de poblaciones", "archivo": "L004.html" },
        { "titulo": "Interacciones interespecíficas", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Interacciones ecológicas", "lecciones": [
        { "titulo": "Depredación y competencia", "archivo": "L007.html" },
        { "titulo": "Simbiotismo", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Ciclos biogeoquímicos", "lecciones": [
        { "titulo": "Ciclo del carbono", "archivo": "L010.html" },
        { "titulo": "Ciclo del nitrógeno", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Sucesión ecológica, biodiversidad y conservación", "lecciones": [
        { "titulo": "Sucesión primaria y secundaria", "archivo": "L013.html" },
        { "titulo": "Conservación de la biodiversidad", "archivo": "L014.html" },
        { "titulo": "Proyecto: Estudio de un ecosistema local", "archivo": "L015.html" }
      ]}
    ]
  },
  {
    "id": "bio-006",
    "cursoId": "BIO-006",
    "titulo": "Evolución",
    "descripcion": "Teoría de la evolución, selección natural, especiación, filogenia, evidencia de la evolución, evolución humana, controversias y mitos.",
    "facultad": "BIO",
    "nivel": "L1-L2",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Teoría de la evolución", "lecciones": [
        { "titulo": "Darwin y Wallace", "archivo": "L001.html" },
        { "titulo": "Evidencias fósiles", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Selección natural", "lecciones": [
        { "titulo": "Variación y adaptación", "archivo": "L004.html" },
        { "titulo": "Aptitud darwiniana", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Especiación", "lecciones": [
        { "titulo": "Especiación alopátrica y simpátrica", "archivo": "L007.html" },
        { "titulo": "Barreras reproductivas", "archivo": "L008.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L009.html" }
      ]},
      { "titulo": "Filogenia", "lecciones": [
        { "titulo": "Árboles filogenéticos", "archivo": "L010.html" },
        { "titulo": "Cladística", "archivo": "L011.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L012.html" }
      ]},
      { "titulo": "Evidencia de la evolución y evolución humana", "lecciones": [
        { "titulo": "Anatomía comparada y embriología", "archivo": "L013.html" },
        { "titulo": "Evolución humana", "archivo": "L014.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L015.html" }
      ]},
      { "titulo": "Controversias y mitos", "lecciones": [
        { "titulo": "Mitos sobre la evolución", "archivo": "L016.html" },
        { "titulo": "Proyecto: Árbol filogenético de un grupo de organismos", "archivo": "L017.html" }
      ]}
    ]
  },
  {
    "id": "bio-007",
    "cursoId": "BIO-007",
    "titulo": "Neurociencia",
    "descripcion": "Sistema nervioso, neuronas, potenciales de acción, sinapsis, neurotransmisores, sistemas sensoriales y motores, cerebro y comportamiento, trastornos neurológicos (intro).",
    "facultad": "BIO",
    "nivel": "L2-L3",
    "color": "#2dd4bf",
    "modulos": [
      { "titulo": "Sistema nervioso", "lecciones": [
        { "titulo": "Sistema nervioso central y periférico", "archivo": "L001.html" },
        { "titulo": "Glia", "archivo": "L002.html" },
        { "titulo": "Evaluación módulo 1", "archivo": "L003.html" }
      ]},
      { "titulo": "Neuronas", "lecciones": [
        { "titulo": "Estructura de la neurona", "archivo": "L004.html" },
        { "titulo": "Tipos de neuronas", "archivo": "L005.html" },
        { "titulo": "Evaluación módulo 2", "archivo": "L006.html" }
      ]},
      { "titulo": "Potenciales de acción y sinapsis", "lecciones": [
        { "titulo": "Potencial de membrana", "archivo": "L007.html" },
        { "titulo": "Potencial de acción", "archivo": "L008.html" },
        { "titulo": "Transmisión sináptica", "archivo": "L009.html" },
        { "titulo": "Evaluación módulo 3", "archivo": "L010.html" }
      ]},
      { "titulo": "Neurotransmisores", "lecciones": [
        { "titulo": "Neurotransmisores principales", "archivo": "L011.html" },
        { "titulo": "Receptores", "archivo": "L012.html" },
        { "titulo": "Evaluación módulo 4", "archivo": "L013.html" }
      ]},
      { "titulo": "Sistemas sensoriales y motores", "lecciones": [
        { "titulo": "Sistema sensorial", "archivo": "L014.html" },
        { "titulo": "Sistema motor", "archivo": "L015.html" },
        { "titulo": "Evaluación módulo 5", "archivo": "L016.html" }
      ]},
      { "titulo": "Cerebro, comportamiento y trastornos neurológicos", "lecciones": [
        { "titulo": "Lóbulos cerebrales y funciones", "archivo": "L017.html" },
        { "titulo": "Trastornos neurológicos", "archivo": "L018.html" },
        { "titulo": "Proyecto: Análisis de una función cerebral", "archivo": "L019.html" }
      ]}
    ]
  }
];
