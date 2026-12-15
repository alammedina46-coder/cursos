-- ============================================================================
-- Open Knowledge - Inserts de ejemplo para todos los 30 cursos
-- PostgreSQL, compatible con open_knowledge_schema.sql
-- Fecha: 6 de diciembre de 2026
-- ============================================================================

-- ------------------------------------------------------------
-- Facultades (18)
-- ------------------------------------------------------------
INSERT INTO faculties (id, name, description, priority) VALUES
('SWE', 'Ingeniería de Software', 'Desarrollo de software, frontend, backend, testing, calidad.', 1),
('DAT', 'Ciencia de Datos', 'Análisis de datos, machine learning, estadística, visualización.', 2),
('SEC', 'Ciberseguridad', 'Seguridad de redes, sistemas, aplicaciones, cloud, GRC.', 3),
('MAT', 'Matemáticas', 'Fundamento transversal para ciencias, ingeniería, computación.', 4),
('CSC', 'Computación', 'Fundamentos de computación, algoritmos, pensamiento computacional.', 5),
('IAI', 'Inteligencia Artificial', 'IA, machine learning, redes neuronales, ética de la IA.', 6),
('PHY', 'Física', 'Mecánica, termodinámica, ondas, electromagnetismo.', 7),
('CHM', 'Química', 'Estructura atómica, reacciones, estequiometría, soluciones.', 8),
('BIO', 'Biología', 'Biología celular, genética, fisiología, ecología.', 9),
('HLT', 'Ciencias de la Salud', 'Anatomía humana, fisiología, sistemas del cuerpo.', 10),
('BUS', 'Negocios', 'Economía, contabilidad, finanzas, administración.', 11),
('DES', 'Diseño', 'Diseño gráfico, teoría del color, tipografía, fotografía.', 12),
('LNG', 'Idiomas', 'Inglés, español, comunicación oral.', 13),
('HSS', 'Ciencias Sociales', 'Psicología, sociología, ciencia política.', 14),
('HUM', 'Humanidades', 'Filosofía, lógica formal, historia universal.', 15),
('LRN', 'Aprendizaje', 'Técnicas de estudio, memoria, lectura académica, organización.', 16),
('ENG', 'Ingeniería', 'Ingeniería general y aplicada.', 17),
('ADM', 'Administración', 'Gestión administrativa y operaciones.', 18)
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- Departamentos (uno por curso, simplificado)
-- ------------------------------------------------------------
INSERT INTO departments (id, faculty_id, name, description) VALUES
('SWE-BAC', 'SWE', 'Backend', 'Desarrollo de APIs y arquitectura de servidor.'),
('SWE-FRO', 'SWE', 'Frontend', 'Desarrollo de interfaces de usuario.'),
('DAT-DS', 'DAT', 'Ciencia de Datos', 'Análisis de datos y machine learning.'),
('SEC-GEN', 'SEC', 'Ciberseguridad General', 'Redes, sistemas y defensa.'),
('SEC-APP', 'SEC', 'Seguridad de Aplicaciones', 'Seguridad web y APIs.'),
('MAT-ARI', 'MAT', 'Aritmética', 'Números naturales, operaciones básicas.'),
('MAT-ALG', 'MAT', 'Álgebra', 'Ecuaciones, expresiones y desigualdades.'),
('MAT-DIS', 'MAT', 'Matemáticas Discretas', 'Lógica, conjuntos, demostraciones.'),
('MAT-GEO', 'MAT', 'Geometría', 'Figuras, áreas, volúmenes, trigonometría.'),
('CSC-FOU', 'CSC', 'Fundamentos de Computación', 'Hardware, software, algoritmos.'),
('IAI-FOU', 'IAI', 'Fundamentos de IA', 'Historia, tipos, aprendizaje automático.'),
('LNG-ENG', 'LNG', 'Inglés', 'Inglés como lengua extranjera.'),
('LNG-ESP', 'LNG', 'Español', 'Gramática, escritura, comunicación.'),
('DES-GRA', 'DES', 'Diseño Gráfico', 'Principios de diseño visual.'),
('LRN-LRN', 'LRN', 'Aprendizaje', 'Técnicas de estudio y metacognición.'),
('BUS-ECO', 'BUS', 'Economía', 'Conceptos básicos de economía y mercados.'),
('PHY-GEN', 'PHY', 'Física General', 'Mecánica y termodinámica.'),
('CHM-GEN', 'CHM', 'Química General', 'Estructura atómica y reacciones.'),
('BIO-CEL', 'BIO', 'Biología Celular', 'Célula y seres vivos.'),
('HLT-ANA', 'HLT', 'Anatomía Humana', 'Sistemas del cuerpo humano.'),
('HSS-PSY', 'HSS', 'Psicología', 'Ciencia de la mente y comportamiento.'),
('HSS-SOC', 'HSS', 'Sociología', 'Estudio de sociedades.'),
('HSS-POL', 'HSS', 'Ciencia Política', 'Sistemas políticos y gobierno.'),
('HUM-FIL', 'HUM', 'Filosofía', 'Pensamiento filosófico.'),
('HUM-HIS', 'HUM', 'Historia', 'Civilizaciones y eventos clave.')
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- Cursos con HTML real (programacion/) — 5 cursos migrados
-- ------------------------------------------------------------
INSERT INTO courses (id, slug, title, faculty_id, department_id, description, academic_level, depth_levels, estimated_duration, version, status) VALUES
('SWE-BAC-001', 'curso-completo-backend', 'Curso Completo de Backend', 'SWE', 'SWE-BAC',
 'Todo el backend: herramientas, HTTP, lenguajes y frameworks, bases de datos, seguridad, APIs de producción, testing, deploy y arquitectura. Incluye proyectos guiados para tu portafolio.',
 'L2', ARRAY['L2'], '16-20 semanas', '1.0.0', 'draft'),
('SWE-FRO-001', 'curso-completo-frontend', 'Curso Completo de Frontend', 'SWE', 'SWE-FRO',
 'Todo el frontend: herramientas, HTML/CSS/JavaScript, React, Tailwind, consumo de APIs, testing, rendimiento y TypeScript. Incluye proyectos conectados a las APIs del curso de backend.',
 'L2', ARRAY['L2'], '16-20 semanas', '1.0.0', 'draft'),
('DAT-DS-001', 'curso-completo-ciencia-datos', 'Curso Completo de Ciencia de Datos', 'DAT', 'DAT-DS',
 'Toda la ciencia de datos: herramientas, fundamentos de Python, NumPy, pandas, visualización, estadística, SQL, machine learning con scikit-learn, producción de modelos y proyectos de portafolio con datos reales.',
 'L1-L2', ARRAY['L1','L2'], '16-20 semanas', '1.0.0', 'draft'),
('SEC-GEN-001', 'curso-completo-ciberseguridad', 'Curso Completo de Ciberseguridad', 'SEC', 'SEC-GEN',
 'Aprende ciberseguridad desde cero hasta nivel laboral: redes y protocolos, criptografía, hardening de sistemas, malware, blue team y SOC, respuesta a incidentes y forense, aplicaciones, cloud y DevSecOps, y GRC, con proyectos de portafolio.',
 'L1', ARRAY['L1'], '16-20 semanas', '1.0.0', 'draft'),
('SEC-APP-001', 'curso-completo-seguridad-web', 'Curso Completo de Seguridad Web', 'SEC', 'SEC-APP',
 'Aprende seguridad de aplicaciones web desde cero hasta nivel laboral: OWASP Top 10, inyecciones, XSS y CSRF, autenticación, hardening, auditoría y pentesting, APIs, cloud y DevSecOps, con proyectos de portafolio.',
 'L2', ARRAY['L2'], '16-20 semanas', '1.0.0', 'draft')
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- Cursos fundamentales L0 — 25 cursos (solo ficha académica)
-- ------------------------------------------------------------
INSERT INTO courses (id, slug, title, faculty_id, department_id, description, academic_level, depth_levels, estimated_duration, version, status) VALUES
('MAT-ARI-001', 'aritmetica-desde-cero', 'Aritmética desde cero', 'MAT', 'MAT-ARI',
 'Curso introductorio de aritmética para personas sin conocimientos previos de matemáticas. Cubre números naturales, las cuatro operaciones básicas, propiedades, números enteros, fracciones, decimales, porcentajes y resolución de problemas cotidianos.',
 'L0', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('MAT-ALG-001', 'algebra-elemental', 'Álgebra elemental', 'MAT', 'MAT-ALG',
 'Números enteros, operaciones con enteros, valor absoluto, orden de operaciones, expresiones algebraicas básicas, ecuaciones lineales de una variable.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('MAT-DIS-002', 'logica-matematica', 'Lógica matemática', 'MAT', 'MAT-DIS',
 'Lógica proposicional, conectivos lógicos, tablas de verdad, equivalencias lógicas, cuantificadores, lógica de predicados, demostraciones formales.',
 'L0-L1', ARRAY['L0','L1'], '4-6 semanas', '1.0.0', 'draft'),
('MAT-GEO-001', 'geometria-plana-espacial', 'Geometría plana y espacial', 'MAT', 'MAT-GEO',
 'Puntos, rectas, ángulos, triángulos, cuadriláteros, círculos, perímetro, área, volumen de sólidos simples.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('MAT-GEO-002', 'trigonometria', 'Trigonometría', 'MAT', 'MAT-GEO',
 'Razones trigonométricas en triángulos rectángulos, círculo unitario, identidades básicas, resolución de triángulos.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('CSC-FOU-001', 'introduccion-computacion', 'Introducción a la computación', 'CSC', 'CSC-FOU',
 'Historia de la computación, hardware, software, sistemas operativos, redes, algoritmos y fundamentos de programación.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('CSC-FOU-002', 'pensamiento-computacional', 'Pensamiento computacional', 'CSC', 'CSC-FOU',
 'Descomposición, reconocimiento de patrones, abstracción, diseño de algoritmos, pseudocódigo y diagramas de flujo.',
 'L0-L1', ARRAY['L0','L1'], '4-6 semanas', '1.0.0', 'draft'),
('IAI-FOU-001', 'introduccion-ia', 'Introducción a la inteligencia artificial', 'IAI', 'IAI-FOU',
 'Historia de la IA, tipos de IA, aprendizaje automático, redes neuronales, ética de la IA y aplicaciones prácticas.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('IAI-FOU-002', 'historia-evolucion-ia', 'Historia y evolución de la IA', 'IAI', 'IAI-FOU',
 'Orígenes de la IA, hitos históricos, invierno de la IA, aprendizaje profundo, IA generativa y futuro de la inteligencia artificial.',
 'L0-L1', ARRAY['L0','L1'], '4-6 semanas', '1.0.0', 'draft'),
('LNG-ENG-001', 'ingles-inicial-a1-a2', 'Inglés inicial A1-A2', 'LNG', 'LNG-ENG',
 'Gramática básica, vocabulario esencial, pronunciación, comprensión auditiva y expresión oral en nivel A1-A2 del Marco Común Europeo.',
 'L0-L1', ARRAY['L0','L1'], '8-10 semanas', '1.0.0', 'draft'),
('LNG-ENG-002', 'ingles-a2', 'Inglés A2', 'LNG', 'LNG-ENG',
 'Continuación del nivel A1. Vocabulario ampliado, gramática elemental, conversación básica y comprensión de textos simples.',
 'L0-L1', ARRAY['L0','L1'], '8-10 semanas', '1.0.0', 'draft'),
('LNG-ESP-001', 'espanol-escritura-gramatica', 'Español: escritura y gramática', 'LNG', 'LNG-ESP',
 'Reglas de ortografía, acentuación, puntuación, estructura de la oración, partes del discurso y redacción de textos académicos.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('LNG-COM-001', 'comunicacion-oral', 'Comunicación oral', 'LNG', 'LNG-ESP',
 'Técnicas de comunicación verbal y no verbal, organización de discursos, manejo del escenario, persuasión y presentación de ideas.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('SWE-FRO-002', 'html-css', 'HTML y CSS', 'SWE', 'SWE-FRO',
 'HTML semántico, CSS3, diseño responsivo, layout con Flexbox y Grid, accesibilidad web y buenas prácticas de maquetación.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('SWE-TST-002', 'git-github', 'Git y GitHub', 'SWE', 'SWE-FRO',
 'Fundamentos de Git, repositorios, ramas, fusiones, conflictos, GitHub, pull requests, issues y flujo de trabajo colaborativo.',
 'L0-L1', ARRAY['L0','L1'], '4-6 semanas', '1.0.0', 'draft'),
('DES-001', 'fundamentos-diseno', 'Fundamentos del diseño', 'DES', 'DES-GRA',
 'Teoría del diseño, equilibrio, contraste, jerarquía visual, alineación, proximidad, repetición y espacio en blanco.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('DES-002', 'teoria-color', 'Teoría del color', 'DES', 'DES-GRA',
 'Rueda de colores, armonías cromáticas, psicología del color, contraste, accesibilidad y aplicación en interfaces y branding.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('DES-003', 'tipografia', 'Tipografía', 'DES', 'DES-GRA',
 'Clasificación de fuentes, anatomía tipográfica, jerarquía visual, kerning, leading, tracking y selección tipográfica para diferentes medios.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('DES-015', 'fotografia', 'Fotografía', 'DES', 'DES-GRA',
 'Cámara, exposición, apertura, obturación, ISO, composición, iluminación natural y artificial, edición básica y flujo de trabajo fotográfico.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('LRN-STU-001', 'tecnicas-estudio', 'Técnicas de estudio y aprendizaje', 'LRN', 'LRN-LRN',
 'Técnicas de estudio, memoria, concentración, toma de notas, lectura académica, preparación para exámenes y gestión del tiempo de estudio.',
 'L0', ARRAY['L0'], '5-7 semanas', '1.0.0', 'draft'),
('LRN-001', 'aprender-aprender', 'Aprender a aprender', 'LRN', 'LRN-LRN',
 'Cómo funciona el aprendizaje, metacognición, mentalidad de crecimiento, técnicas de estudio efectivas y autorregulación del aprendizaje.',
 'L0', ARRAY['L0'], '4-6 semanas', '1.0.0', 'draft'),
('LRN-002', 'memoria-aprendizaje', 'Memoria y aprendizaje', 'LRN', 'LRN-LRN',
 'Tipos de memoria, procesos de codificación y recuperación, olvido, repaso espaciado y técnicas mnemotécnicas.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('LRN-006', 'lectura-academica', 'Lectura académica', 'LRN', 'LRN-LRN',
 'Estrategias de lectura, comprensión lectora, análisis de textos, síntesis, esquematización y lectura crítica de material académico.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('LRN-009', 'gestion-tiempo', 'Gestión del tiempo', 'LRN', 'LRN-LRN',
 'Planificación, priorización, técnicas de productividad, combate a la procrastinación y gestión de agenda y tareas.',
 'L0-L1', ARRAY['L0','L1'], '4-6 semanas', '1.0.0', 'draft'),
('LRN-010', 'organizacion-personal', 'Organización personal', 'LRN', 'LRN-LRN',
 'Métodos de organización personal, GTD, bullet journal, gestión de proyectos personales y hábitos productivos.',
 'L0-L1', ARRAY['L0','L1'], '4-6 semanas', '1.0.0', 'draft'),
('BUS-ECO-001', 'fundamentos-economia', 'Fundamentos de economía', 'BUS', 'BUS-ECO',
 'Oferta y demanda, equilibrio de mercado, indicadores macroeconómicos, inflación, desempleo, PIB y sistemas económicos.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('BUS-ACC-001', 'contabilidad-desde-cero', 'Contabilidad desde cero', 'BUS', 'BUS-ECO',
 'Partida doble, libros contables, estados financieros, balance general, estado de resultados y flujo de efectivo.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('BUS-FIN-001', 'finanzas-personales', 'Finanzas personales', 'BUS', 'BUS-ECO',
 'Presupuesto personal, ahorro, inversión básica, crédito, deudas, seguros y planificación financiera a largo plazo.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('PHY-001', 'fisica-desde-cero', 'Física desde cero', 'PHY', 'PHY-GEN',
 'Mecánica, movimiento, fuerzas, energía, trabajo, potencia, termodinámica básica y ondas.',
 'L0-L1', ARRAY['L0','L1'], '8-10 semanas', '1.0.0', 'draft'),
('CHM-001', 'quimica-general', 'Química general', 'CHM', 'CHM-GEN',
 'Estructura atómica, tabla periódica, enlaces químicos, reacciones químicas, estequiometría, soluciones y ácidos y bases.',
 'L0-L1', ARRAY['L0','L1'], '8-10 semanas', '1.0.0', 'draft'),
('BIO-CEL-001', 'biologia-celular', 'Biología celular', 'BIO', 'BIO-CEL',
 'Estructura y función de la célula, orgánulos, membrana celular, transporte, respiración celular, fotosíntesis y división celular.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('HLT-ANA-001', 'anatomia-humana', 'Anatomía humana', 'HLT', 'HLT-ANA',
 'Sistemas óseo, muscular, circulatorio, respiratorio, digestivo, nervioso, endocrino, excretor y reproductivo del cuerpo humano.',
 'L0-L1', ARRAY['L0','L1'], '8-10 semanas', '1.0.0', 'draft'),
('HSS-PSY-001', 'introduccion-psicologia', 'Introducción a la psicología', 'HSS', 'HSS-PSY',
 'Historia de la psicología, escuelas psicológicas, desarrollo humano, personalidad, aprendizaje, memoria y psicología social.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('HSS-SOC-001', 'sociologia', 'Sociología', 'HSS', 'HSS-SOC',
 'Teorías sociológicas, cultura, socialización, grupos sociales, instituciones, estratificación social y cambio social.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('HSS-POL-001', 'ciencia-politica', 'Ciencia política', 'HSS', 'HSS-POL',
 'Teoría política, formas de gobierno, democracia, ideologías políticas, instituciones, participación ciudadana y relaciones internacionales.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('HUM-FIL-001', 'introduccion-filosofia', 'Introducción a la filosofía', 'HUM', 'HUM-FIL',
 'Historia de la filosofía, epistemología, ética, metafísica, lógica y filosofía de la mente.',
 'L0-L1', ARRAY['L0','L1'], '6-8 semanas', '1.0.0', 'draft'),
('HUM-LOG-001', 'logica-formal', 'Lógica formal', 'HUM', 'HUM-FIL',
 'Lógica proposicional, lógica de predicados, cuantificadores, reglas de inferencia, demostraciones formales y falacias lógicas.',
 'L0-L1', ARRAY['L0','L1'], '5-7 semanas', '1.0.0', 'draft'),
('HUM-HIS-001', 'historia-universal', 'Historia universal', 'HUM', 'HUM-HIS',
 'Prehistoria, civilizaciones antiguas, Edad Media, Edad Moderna, Revolución Industrial, guerras mundiales y mundo contemporáneo.',
 'L0-L1', ARRAY['L0','L1'], '8-10 semanas', '1.0.0', 'draft')
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- Prerrequisitos de ejemplo (relaciones entre cursos)
-- ------------------------------------------------------------
INSERT INTO course_prerequisites (course_id, prerequisite_course_id, type, reason) VALUES
('MAT-ALG-001', 'MAT-ARI-001', 'required', 'Se requiere aritmética para álgebra'),
('MAT-GEO-001', 'MAT-ALG-001', 'recommended', 'Álgebra recomendada para geometría'),
('MAT-GEO-002', 'MAT-ALG-001', 'required', 'Álgebra requerida para trigonometría'),
('CSC-FOU-002', 'CSC-FOU-001', 'recommended', 'Computación recomendada antes de pensamiento computacional'),
('IAI-FOU-001', 'CSC-FOU-001', 'recommended', 'Computación recomendada antes de IA'),
('LNG-ENG-002', 'LNG-ENG-001', 'required', 'Inglés A1-A2 requerido para Inglés A2'),
('LRN-002', 'LRN-001', 'required', 'Aprender a aprender requerido para memoria'),
('LRN-006', 'LNG-ESP-001', 'required', 'Español requerido para lectura académica'),
('LRN-010', 'LRN-009', 'recommended', 'Gestión del tiempo recomendada para organización'),
('SWE-FRO-002', 'SWE-TST-002', 'recommended', 'Git recomendado para HTML/CSS'),
('DES-002', 'DES-001', 'required', 'Fundamentos de diseño requeridos para teoría del color'),
('DES-003', 'DES-001', 'required', 'Fundamentos de diseño requeridos para tipografía'),
('BUS-FIN-001', 'BUS-ACC-001', 'recommended', 'Contabilidad recomendada para finanzas'),
('CHM-001', 'MAT-ALG-001', 'required', 'Álgebra requerida para química'),
('BIO-CEL-001', 'CHM-001', 'recommended', 'Química recomendada para biología celular'),
('HLT-ANA-001', 'BIO-CEL-001', 'recommended', 'Biología celular recomendada para anatomía'),
('HUM-LOG-001', 'MAT-DIS-002', 'recommended', 'Lógica matemática recomendada para lógica formal')
ON CONFLICT (course_id, prerequisite_course_id) DO NOTHING;

-- ------------------------------------------------------------
-- Objetivos de ejemplo para el curso piloto MAT-ARI-001
-- ------------------------------------------------------------
INSERT INTO course_objectives (course_id, objective, order_index) VALUES
('MAT-ARI-001', 'Identificar y escribir números naturales hasta 1000.', 1),
('MAT-ARI-001', 'Realizar las cuatro operaciones básicas con números naturales.', 2),
('MAT-ARI-001', 'Resolver problemas cotidianos con fracciones y decimales.', 3)
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------
-- Competencias de ejemplo para el curso piloto MAT-ARI-001
-- ------------------------------------------------------------
INSERT INTO course_competencies (course_id, competency, order_index) VALUES
('MAT-ARI-001', 'Razonamiento numérico básico', 1),
('MAT-ARI-001', 'Resolución de problemas aritméticos', 2)
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------
-- Bibliografía de ejemplo para el curso piloto MAT-ARI-001
-- ------------------------------------------------------------
INSERT INTO course_bibliography (course_id, title, author, year, type, url) VALUES
('MAT-ARI-001', 'Aritmética Elemental', 'Autor Ejemplo', 2020, 'libro', 'https://ejemplo.com/aritmetica')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- Fin de inserts
-- ============================================================================