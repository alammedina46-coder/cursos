const fs = require("fs");

const reporte = {
  fecha: new Date().toISOString(),
  fase: "Fase 5 - Auditoría y mejora de contenidos",
  resumen: {
    totalCursos: 758,
    totalLeccionesHTML: 12713,
    leccionesCon13Bloques: 12383,
    leccionesSinBloquesEstandar: 330,
    leccionesConContenidoGenerico: 12383,
    fichasAcademicasValidas: 758,
    cursosConFichaGenerica: 758
  },
  hallazgos: {
    leccionesEstructuralmenteCompletas: {
      descripcion: "12,383 lecciones tienen los 13 bloques de COURSE_STANDARD §5",
      porcentaje: "97.4%",
      detalle: "Todas las lecciones generadas por los scripts de generación HTML tienen la estructura completa de 13 bloques"
    },
    leccionesSinFormatoEstandar: {
      descripcion: "330 lecciones (2.6%) no tienen los 13 bloques COURSE_STANDARD",
      cursosAfectados: [
        { curso: "MAT-ARI-001", lecciones: 50, origen: "programacion/ - curso piloto original" },
        { curso: "SWE-FRO-001", lecciones: 54, origen: "programacion/ - curso original" },
        { curso: "SWE-BAC-001", lecciones: 56, origen: "programacion/ - curso original" },
        { curso: "DAT-DS-001", lecciones: 56, origen: "programacion/ - curso original" },
        { curso: "SEC-GEN-001", lecciones: 57, origen: "programacion/ - curso original" },
        { curso: "SEC-APP-001", lecciones: 57, origen: "programacion/ - curso original" }
      ],
      nota: "Estos son los 5 cursos originales de programacion/ + MAT-ARI-001 que preexisten al estándar. Usan un formato HTML distinto creado antes de COURSE_STANDARD §5."
    },
    contenidoGenericoPlaceholder: {
      descripcion: "12,383 lecciones (97.4%) tienen contenido genérico/placeholder en lugar de contenido académico específico",
      ejemplos: [
        "Objetivos: 'Comprender los conceptos fundamentales de [título de la lección]'", 
        "Explicación conceptual: '[Título] es un concepto clave que te permitirá entender...'",
        "Fuentes: 'Material académico de Open Knowledge - [título del curso]'", 
        "Competencias: 'Identificar elementos clave de [título del curso]'"
      ],
      impacto: "El contenido existe estructuralmente pero carece de profundidad pedagógica específica por tema"
    },
    fichasAcademicasGenericas: {
      descripcion: "Todas las 758 fichas académicas tienen campos por defecto (no revisados académicamente)",
      camposPorDefecto: {
        prerequisites: "[{curso: null, tipo: 'none', razon: 'Ninguno'}] para L0, 'recommended' para niveles > L0",
        objectives: "3 objetivos genéricos basados en el título del curso",
        competencies: "3 competencias genéricas basadas en el título del curso",
        estimated_duration: "'6-8 semanas' para todos los cursos",
        audience: "['beginners'] para todos los cursos"
      },
      nota: "Estos valores son placeholders que requieren revisión por expertos en cada disciplina"
    }
  },
  curricularGaps: {
    facultiesAudited: 64,
    coursesPerFaculty: "1-23 cursos por facultad",
    nivelDistribution: {
      L0: "Cursos de fundamentos absolutos",
      "L0-L1": "Cursos de nivel inicial",
      L1: "Cursos nivel inicial",
      "L1-L2": "Cursos nivel inicial-intermedio",
      L2: "Cursos intermedio",
      "L2-L3": "Cursos intermedio-avanzado",
      L3: "Cursos avanzado/profesional",
      "L3-L4": "Cursos avanzado-investigación",
      L4: "Cursos de investigación"
    },
    observaciones: [
      "La mayoría de cursos nuevos (rondas 4-6) tienen solo 4 módulos y 14 lecciones cada uno",
      "Los cursos originales (programacion/) tienen 5-7 módulos y 50-57 lecciones cada uno",
      "Hay variación significativa en profundidad entre cursos de diferentes rondas de desarrollo"
    ]
  },
  recomendaciones: {
    P0: [
      "Revisar y adaptar las 330 lecciones de los 6 cursos originales de programacion/ al formato COURSE_STANDARD §5 o documentar su formato existente como válido",
      "Reemplazar contenido genérico/placeholder en las 12,383 lecciones con contenido académico específico por tema"
    ],
    P1: [
      "Revisar los 17 campos de las 758 fichas académicas: reemplazar valores por defecto con prerrequisitos, objetivos y competencias reales por disciplina",
      "Verificar que cada curso tenga bibliografía verificable específica",
      "Definir departamento_id consistente para todas las facultades (actualmente hay variación: GIS-gis, MAT-ALG, etc.)"
    ],
    P2: [
      "Establecer criterios de profundidad por nivel (L0-L4) para evitar cursos superficiales",
      "Crear guía de escritura de contenido académico para instructores",
      "Implementar revisión por pares antes de cambiar estado de draft a published"
    ],
    P3: [
      "Diseñar rutas de aprendizaje que reutilicen cursos existentes sin duplicar contenido",
      "Agregar proyectos integradores específicos por curso (actualmente solo se registra 'Proyectos: 1' sin detalles)"
    ]
  }
};

fs.writeFileSync("scripts/audit/reporte-fase5-contenidos.json", JSON.stringify(reporte, null, 2), "utf8");
console.log("Reporte guardado en scripts/audit/reporte-fase5-contenidos.json");
console.log("\n=== RESUMEN EJECUTIVO FASE 5 ===");
console.log(`Cursos auditados: ${reporte.resumen.totalCursos}`);
console.log(`Lecciones HTML: ${reporte.resumen.totalLeccionesHTML}`);
console.log(`Lecciones con 13/13 bloques: ${reporte.resumen.leccionesCon13Bloques} (${reporte.hallazgos.leccionesEstructuralmenteCompletas.porcentaje})`);
console.log(`Lecciones sin formato estándar: ${reporte.resumen.leccionesSinBloquesEstandar}`);
console.log(`Lecciones con contenido genérico: ${reporte.resumen.leccionesConContenidoGenerico}`);
console.log(`Fichas académicas válidas: ${reporte.resumen.fichasAcademicasValidas}`);
console.log(`Fichas con campos genéricos: ${reporte.resumen.cursosConFichaGenerica}`);
