const fs = require("fs");
const path = require("path");

const facultades = [
  { prefix: "hot", Facultad: "HOT", color: "#e17055" },
  { prefix: "gast", Facultad: "GAST", color: "#fd79a8" },
  { prefix: "dep", Facultad: "DEP", color: "#00b894" },
  { prefix: "mod", Facultad: "MOD", color: "#6c5ce7" },
  { prefix: "pel", Facultad: "PEL", color: "#a29bfe" },
  { prefix: "joy", Facultad: "JOY", color: "#ffeaa7" },
  { prefix: "flo", Facultad: "FLO", color: "#00cec9" },
  { prefix: "mec", Facultad: "MEC", color: "#0984e3" },
];

// Mapeo código de facultad → nombre de carpeta en content/facultades/
const FACULTAD_CARPETA = {
  "HOT": "hoteleria-y-hospitalidad",
  "GAST": "gastronomia-y-cocina",
  "DEP": "deportes-y-educacion-fisica",
  "MOD": "moda-y-diseno-de-moda",
  "PEL": "peluqueria-y-estetica",
  "JOY": "joyeria-y-orfebreria",
  "FLO": "floristeria-y-jardineria",
  "MEC": "mecanica-automotriz",
};

// Descripciones por facultad y curso (002-010)
const descs = {
  hot: {
    "002": "Operaciones de restaurantes hoteleros, bares, room service, banquetes, control de inventarios, costos de alimentos y bebidas, y normas de higiene y seguridad alimentaria. Nivel L1.",
    "003": "Operaciones de limpieza de habitaciones, pisos públicos, lavandería, control de inventarios de amenities, manejo de equipos de limpieza y estándares de calidad en limpieza hotelera. Nivel L1-L2.",
    "004": "Estrategias de fijación de precios, gestión de ocupación, overbooking controlado, segmentación de mercado, canales de distribución y optimización de ingresos por habitación disponible. Nivel L2.",
    "005": "Planificación y ejecución de eventos sociales y corporativos en hoteles: bodas, conferencias, reuniones, banquetes, logística de eventos, personal especializado y coordinación con proveedores. Nivel L2-L3.",
    "006": "Estándares de calidad hotelera, medición de satisfacción del huésped, quejas y reclamaciones, programas de fidelidad, servicio de lujo y excelencia en la atención al cliente. Nivel L3.",
    "007": "Sistemas de gestión hotelera (PMS), check-in online, llaves digitales, automatización de operaciones, integración con canales de distribución y transformación digital en hotelería. Nivel L3-L4.",
    "008": "Prácticas sostenibles en hotelería: eficiencia energética, gestión del agua, reducción de residuos, abastecimiento local, certificaciones verdes y responsabilidad social corporativa en la industria hotelera. Nivel L3-L4.",
    "009": "Liderazgo en la industria hotelera, gestión de equipos multidisciplinarios, capacitación continua, desarrollo de habilidades blandas, resolución de conflictos y cultura organizacional hotelera. Nivel L4.",
    "010": "Consultoría hotelera, auditorías operativas, reestructuración de negocios hoteleros, expansión y franquicias, gestión de cadenas hoteleras y estrategia de negocio a nivel corporativo. Nivel L4.",
  },
  gast: {
    "002": "Cocina de diferentes culturas y países, técnicas internacionales, ingredientes exóticos y adaptación de recetas tradicionales a la cocina moderna. Nivel L1.",
    "003": "Técnicas de repostería y pastelería, masas, cremas, decoración de tartas, panadería artesanal y postres clásicos y contemporáneos. Nivel L1-L2.",
    "004": "Operaciones de restaurante, gestión de salón, atención al cliente, control de pedidos, costos de platos y operación de servicio de mesa. Nivel L2.",
    "005": "Cálculo de costos de alimentos, control de inventarios, prevención de mermas, precios de menú y rentabilidad de operaciones gastronómicas. Nivel L2-L3.",
    "006": "Diseño de menús, creación de cartas, equilibrio de oferta gastronómica, precios estratégicos y presentación de platos. Nivel L3.",
    "007": "Cocina orientada a la salud, dietas especiales, ingredientes orgánicos, cocina baja en calorías y alimentación consciente. Nivel L3-L4.",
    "008": "Técnicas de coctelería clásica y moderna, destilados, licores, combinación de sabores y operación de barra de bar. Nivel L3-L4.",
    "009": "Operaciones de catering, eventos gastronómicos, logística de servicio externo, menú para eventos y gestión de proveedores de alimentos. Nivel L4.",
    "010": "Gestión de operaciones gastronómicas a gran escala, cadenas de restaurantes, control de calidad, eficiencia operativa y rentabilidad empresarial. Nivel L4.",
  },
  dep: {
    "002": "Entrenamiento de fuerza, hipertrofia, técnicas de levantamiento de pesas, programación de series y repeticiones, y periodización del entrenamiento de fuerza. Nivel L1.",
    "003": "Entrenamiento cardiovascular, resistencia aeróbica, carrera, ciclismo, natación, y monitoreo de frecuencia cardíaca para salud cardiovascular. Nivel L1-L2.",
    "004": "Entrenamiento funcional, movimientos naturales, ejercicios con peso corporal, entrenamiento en circuito y movilidad articular. Nivel L2.",
    "005": "Deportes colectivos, técnicas de baloncesto, fútbol, voleibol, estrategia de equipo, juego en grupo y táctica deportiva. Nivel L2-L3.",
    "006": "Entrenamiento personal, evaluación de condición física, diseño de programas individualizados, coaching deportivo y seguimiento de clientes. Nivel L3.",
    "007": "Entrenamiento de alto rendimiento, preparación de atletas de élite, pruebas físicas, optimización del rendimiento deportivo y periodo de competición. Nivel L3-L4.",
    "008": "Deportes de aventura, senderismo, escalada, ciclismo de montaña, kayak, y actividades al aire libre con enfoque en seguridad y naturaleza. Nivel L3-L4.",
    "009": "Gestión de gimnasios, operación de centros deportivos, administración de instalaciones, membresías, y gestión de personal deportivo. Nivel L4.",
    "010": "Fisiología del ejercicio, respuesta del cuerpo al entrenamiento, adaptación fisiológica, biomecánica del movimiento y rendimiento deportivo. Nivel L4.",
  },
  mod: {
    "002": "Técnicas de patronaje, corte de tela, confección de prendas, uso de máquina de coser, acabados y terminaciones de ropa. Nivel L1.",
    "003": "Historia de la moda, evolución de tendencias, diseñadores icónicos, movimientos de moda y contexto cultural del vestuario. Nivel L1-L2.",
    "004": "Conocimiento de telas, fibras naturales y sintéticas, propiedades de materiales, selección de textiles y cuidado de prendas. Nivel L2.",
    "005": "Estilismo personal, asesoría de imagen, análisis de color, morfología corporal, y creación de estilo personal para clientes. Nivel L2-L3.",
    "006": "Marketing de moda, branding de marca, posicionamiento, comunicación de moda, redes sociales y lanzamiento de colecciones. Nivel L3.",
    "007": "Moda sostenible, materiales ecológicos, producción ética, comercio justo, reciclaje textil y economía circular en moda. Nivel L3-L4.",
    "008": "Diseño de accesorios, complementos de moda, joyería de autor, bolsos, calzado y artículos de cuero. Nivel L3-L4.",
    "009": "Producción de colecciones, planificación de temporada, gestión de proveedores, control de calidad y logística de moda. Nivel L4.",
    "010": "Moda digital, diseño asistido por computadora, impresión 3D en moda, realidad aumentada y tecnología aplicada al vestuario. Nivel L4.",
  },
  pel: {
    "002": "Técnicas avanzadas de corte de cabello, capas, degradados, texturizado, y uso de tijera y máquina para diferentes tipos de cabello. Nivel L1.",
    "003": "Técnicas de coloración, decoloración, mechas, balayage, colorimetría, y aplicación de tintes y productos capilares. Nivel L1-L2.",
    "004": "Peinados para eventos, recogidos, trenzas, alisados, rizos, y estilismo de cabello para bodas y ocasiones especiales. Nivel L2.",
    "005": "Tratamientos capilares, cuidado del cuero cabelludo, keratina, botox capilar, y tratamientos para diferentes problemas del cabello. Nivel L2-L3.",
    "006": "Maquillaje básico y avanzado, técnicas de aplicación, conturo, iluminación, maquillaje para eventos y caracterización. Nivel L3.",
    "007": "Técnicas de depilación, manicura, pedicura, cuidado de uñas, esmaltado y servicios de estética de manos y pies. Nivel L3-L4.",
    "008": "Estética facial, limpieza de piel, tratamientos faciales, mascarillas, cuidado de la piel y servicios de spa facial. Nivel L4.",
    "009": "Gestión de salón de belleza, operación de negocio, atención al cliente, gestión de citas, y administración de personal de estética. Nivel L4.",
    "010": "Estética avanzada, terapias de belleza, tratamientos corporales, envolturas, masajes y servicios de spa integral. Nivel L4.",
  },
  joy: {
    "002": "Técnicas de montaje de joyas, engaste de piedras, garras, bisel, canal y pavé, y ensamblaje de piezas de joyería. Nivel L1.",
    "003": "Diseño de joyería, bocetos, renderizado 3D, creación de diseños originales, y desarrollo de colecciones de joyas. Nivel L1-L2.",
    "004": "Conocimiento de gemas y piedras preciosas, clasificación, corte, claridad, quilates, y selección de piedras para joyería. Nivel L2.",
    "005": "Fundición de metales, modelado en cera, creación de moldes, y reproducción de piezas de joyería en serie. Nivel L2-L3.",
    "006": "Técnicas de grabado, decoración de metales, texturizado, grabado a mano, y ornamentación de superficies metálicas. Nivel L3.",
    "007": "Reparación de joyas, restauración de piezas antiguas, soldadura de joyería, y mantenimiento de piezas de valor. Nivel L3-L4.",
    "008": "Trabajo con perlas, materiales orgánicos, corales, ámbar, y técnicas específicas para materiales orgánicos en joyería. Nivel L3-L4.",
    "009": "Gestión de taller de joyería, operación de negocio, atención al cliente, gestión de inventarios de metales y piedras. Nivel L4.",
    "010": "Joyería de alta gama, alta joyería, piezas de lujo, diamantes, piedras preciosas excepcionales y joyería de colección. Nivel L4.",
  },
  flo: {
    "002": "Arreglos florales para eventos, bodas, fiestas, centros de mesa, ramos de novia y decoración floral para ocasiones especiales. Nivel L1.",
    "003": "Jardinería básica, cuidado de plantas, siembra, riego, poda, y mantenimiento de jardines y espacios verdes. Nivel L1-L2.",
    "004": "Diseño floral avanzado, técnicas de composición, equilibrio de colores, formas y estilos de arreglos florales contemporáneos. Nivel L2.",
    "005": "Floristería para negocios, operación de florería, gestión de proveedores de flores, atención al cliente y ventas florales. Nivel L2-L3.",
    "006": "Paisajismo, diseño de jardines, planificación de espacios verdes, selección de plantas y creación de entornos naturales. Nivel L3.",
    "007": "Flores secas y preservadas, técnicas de secado, arreglos con flores eternas, y conservación de materiales florales. Nivel L3-L4.",
    "008": "Arte floral, escultura con plantas, instalaciones florales, arte efímero y creatividad con materiales vegetales. Nivel L3-L4.",
    "009": "Gestión de negocio floral, operación de florería, mercadotecnia de flores, gestión de inventario y administración de negocio floral. Nivel L4.",
    "010": "Terapia floral, bienestar con plantas, jardinería terapéutica, flores para la salud emocional y bienestar integral con plantas. Nivel L4.",
  },
  mec: {
    "002": "Sistemas del motor de combustión interna, componentes del motor, ciclo de funcionamiento, y mantenimiento básico de motores automotrices. Nivel L1.",
    "003": "Sistemas de frenos y suspensión, pastillas, discos, amortiguadores, dirección, y mantenimiento de seguridad vehicular. Nivel L1-L2.",
    "004": "Sistemas de transmisión, caja de cambios manual y automática, embrague, diferencial, y tren de potencia del vehículo. Nivel L2.",
    "005": "Sistemas eléctricos y electrónicos del vehículo, batería, alternador, encendido, inyección, y electrónica automotriz básica. Nivel L2-L3.",
    "006": "Diagnóstico automotriz avanzado, uso de escáner, lectura de códigos de falla, diagnóstico electrónico y solución de problemas complejos. Nivel L3.",
    "007": "Mantenimiento de vehículos híbridos y eléctricos, sistemas de alta tensión, baterías de litio, y tecnología de propulsión alternativa. Nivel L3-L4.",
    "008": "Aire acondicionado y climatización vehicular, sistemas de refrigeración, carga de gas, y mantenimiento de confort térmico. Nivel L3-L4.",
    "009": "Gestión de taller automotriz, operación de negocio mecánico, gestión de repuestos, atención al cliente y administración de taller. Nivel L4.",
    "010": "Restauración de vehículos clásicos, personalización de autos, modificación de carrocería, y trabajo con vehículos de colección. Nivel L4.",
  },
};

const entradas = [];

for (const f of facultades) {
  for (let i = 2; i <= 10; i++) {
    const num = String(i).padStart(3, "0");
    const id = `${f.prefix}-${num}`;
    const cursoId = `${f.Facultad}-${num}`;
    // Leemos el título del archivo de definición
    const defPath = path.join(__dirname, `definicion-cursos-${f.prefix}.js`);
    const defContent = fs.readFileSync(defPath, "utf8");
    // Buscar el título de este curso
    const idMatch = defContent.match(new RegExp(`id: "${id}"`));
    if (!idMatch) {
      console.log(`ADVERTENCIA: no se encontró ${id} en ${defPath}`);
      continue;
    }
    // Extraer el bloque del curso para encontrar su titulo
    const idx = defContent.indexOf(`id: "${id}"`);
    const bloque = defContent.substring(idx, idx + 1200);
    const tituloMatch = bloque.match(/titulo: "([^"]+)"/);
    const titulo = tituloMatch ? tituloMatch[1] : `Curso ${cursoId}`;
    // Buscar nivel en el mismo bloque
    const nivelMatch = bloque.match(/nivel: "([^"]+)"/);
    const nivel = nivelMatch ? nivelMatch[1] : "L1";
    const descripcion = descs[f.prefix][num] || `Curso de ${titulo}. Nivel ${nivel}.`;

    entradas.push(`  {
    "id": "${id}",
    "titulo": "${titulo}",
    "subtitulo": "",
    "descripcion": "${descripcion}",
    "facultad": "${f.Facultad}",
    "nivel": "${nivel}",
    "cursoId": "${cursoId}",
    "status": "draft",
    "version": "1.0.0",
    "reviewer": null,
    "last_reviewed": null,
    "color": "${f.color}",
    "rutaConfig": "content/facultades/${FACULTAD_CARPETA[f.Facultad]}/cursos/${cursoId}/config.js",
    "htmlDisponible": true,
    "modulos": 4,
    "leccionesTotales": 14,
    "proyectos": 1,
    "fichaAcademica": "docs/COURSE_${f.Facultad}-${num}.md"
  },`);
  }
}

// Leer el archivo cursos-l1-l4.js
const targetPath = path.join(__dirname, "cursos-l1-l4.js");
let content = fs.readFileSync(targetPath, "utf8");

// Insertar las entradas antes del ]; final
const insertPos = content.lastIndexOf("];");
if (insertPos === -1) {
  console.error("No se encontró ]; en cursos-l1-l4.js");
  process.exit(1);
}

const entradasTexto = entradas.join("\n");
const nuevoContenido = content.slice(0, insertPos) + entradasTexto + "\n" + content.slice(insertPos);

fs.writeFileSync(targetPath, nuevoContenido, "utf8");
console.log(`Insertadas ${entradas.length} entradas en cursos-l1-l4.js`);
console.log("Hecho.");