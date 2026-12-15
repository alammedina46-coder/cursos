# Open Knowledge — Guía de Contribución

**Proyecto:** Open Knowledge  
**Versión:** 1.0.0  
**Estado:** Borrador para revisión  
**Fecha:** 15 de diciembre de 2026  

---

## 1. Propósito

Esta guía explica cómo contribuir al proyecto Open Knowledge: agregar cursos, crear facultades, corregir errores, mejorar documentación y seguir los estándares de calidad.

---

## 2. Cómo agregar un curso nuevo

### Paso 1: Elegir facultad, departamento y código

- Facultad debe ser una de las 45 existentes o una nueva aprobada.
- Departamento debe existir dentro de la facultad o crearse justificadamente.
- Código del curso: `FAC-DEP-NNN` (ej: `MAT-ALG-001`).
- El ID no debe duplicarse en el catálogo existente.

### Paso 2: Crear la ficha académica

Crear archivo `docs/COURSE_<FAC>-<NNN>.md` con los 17 campos de COURSE_STANDARD.md:

1. ID
2. Slug
3. Título
4. Facultad
5. Departamento
6. Descripción
7. Público objetivo
8. Nivel académico (L0-L4)
9. Niveles de profundidad
10. Prerrequisitos
11. Conocimientos recomendados
12. Objetivos de aprendizaje
13. Competencias
14. Duración estimada
15. Programa académico (módulos)
16. Lecciones
17. Actividades prácticas
18. Evaluaciones
19. Proyectos
20. Bibliografía
21. Recursos
22. Estado editorial
23. Versión
24. Fecha de creación
25. Fecha de última revisión
26. Responsable o revisor

### Paso 3: Crear la definición JS

Crear o actualizar `definicion-cursos-<facu>.js` con el formato:

```javascript
module.exports = [{
  id: "mat-alg-001",
  cursoId: "MAT-ALG-001",
  titulo: "Álgebra elemental",
  descripcion: "...",
  facultad: "MAT",
  nivel: "L0-L1",
  color: "#2dd4bf",
  modulos: [{
    titulo: "Números enteros",
    lecciones: [{ titulo: "Suma de enteros", archivo: "L001.html" }]
  }]
}];
```

### Paso 4: Registrar en el catálogo

Agregar entrada a `cursos-l0.js` (si es L0) o `cursos-l1-l4.js` (si es L1-L4):

```javascript
{
  "id": "mat-alg-001",
  "titulo": "Álgebra elemental",
  "subtitulo": "...",
  "descripcion": "...",
  "facultad": "MAT",
  "nivel": "L0-L1",
  "cursoId": "MAT-ALG-001",
  "status": "draft",
  "version": "1.0.0",
  "reviewer": null,
  "last_reviewed": null,
  "color": "#2dd4bf",
  "rutaConfig": "cursos-l0/mat-alg-001/config.js",
  "htmlDisponible": true,
  "modulos": 10,
  "leccionesTotales": 38,
  "proyectos": 1,
  "fichaAcademica": "docs/COURSE_MAT_ALG_001.md"
}
```

### Paso 5: Generar lecciones HTML

Ejecutar el generador correspondiente:

```bash
node generar-lecciones-l0.js   # Para cursos L0
node generar-lecciones-l1-l4.js # Para cursos L1-L4
```

### Paso 6: Verificar

```bash
node --check cursos-l0.js
node --check cursos-l1-l4.js
node scripts/validation/validar-integridad.js
```

Abrir `index.html` en servidor local y verificar que el curso aparece en la grilla.

---

## 3. Cómo crear una nueva facultad

1. Elegir código de 3-4 letras (ej: `MED` para Medicina).
2. Elegir color hexadecimal.
3. Crear `definicion-cursos-<facu>.js` con 10 cursos.
4. Crear `generar-docs-<facu>.js` para generar 10 fichas académicas.
5. Modificar `generar-lecciones-l0.js` y `generar-lecciones-l1-l4.js` para incluir la facultad.
6. Agregar entradas a `cursos-l0.js` (1 curso L0) y `cursos-l1-l4.js` (9 cursos L1-L4).
7. Ejecutar generadores y verificar con `node --check`.
8. Validar en servidor local HTTP 200 OK.

---

## 4. Estándares de código

- JavaScript ES5-compatible (`var`, `function`, sin arrow functions ni const/let en componentes principales).
- Un solo archivo CSS: `assets/css/style.css`.
- Sin frameworks ni dependencias de npm.
- Comentarios en español explicando el propósito de cada componente.
- `node --check` debe pasar en todos los archivos modificados.

---

## 5. Estándares académicos

- Cada curso debe tener ficha académica con 17 campos (COURSE_STANDARD.md).
- Cada lección debe tener 13 bloques (COURSE_STANDARD §5).
- Los prerrequisitos deben ser válidos y sin ciclos.
- No inventar bibliografía ni fuentes.
- No marcar contenido como revisado si no fue revisado.
- No publicar sin cumplir los 13 ítems del checklist de publicación.

---

## 6. Flujo de publicación

1. `draft` → Crear curso, estructura básica.
2. `review` → Ficha completa, checklist 13/13, versión definida.
3. `published` → Revisor asignado, aprobado para estudiantes.
4. `archived` → Curso retirado.

---

## 7. Cómo reportar errores

1. Abrir un issue en el repositorio Git.
2. Describir el error, pasos para reproducir, resultado esperado y resultado actual.
3. Incluir capturas de pantalla si es un problema visual.
4. Etiquetar como `bug`, `documentación`, `académico` o `técnico`.

---

## 8. Reglas obligatorias

1. No inventar información sobre el repositorio.
2. No afirmar que se inspeccionaron archivos que no se abrieron.
3. No eliminar contenido para simplificar.
4. No cambiar IDs sin plan de compatibilidad.
5. No duplicar cursos para resolver rutas.
6. No introducir dependencias innecesarias.
7. No cambiar de tecnología sin justificación concreta.
8. No sacrificar mantenibilidad por velocidad.
9. No generar contenido académico superficial.
10. No inventar bibliografía.
11. Documentar decisiones importantes.
12. Trabajar por fases pequeñas y verificables.
13. Esperar aprobación antes de modificaciones masivas.

---

## 9. Recursos de referencia

| Documento | Ubicación | Propósito |
|-----------|-----------|-----------|
| Arquitectura de software | `docs/architecture/SOFTWARE_ARCHITECTURE.md` | Diseño técnico del portal |
| Estructura de proyecto | `docs/architecture/PROJECT_STRUCTURE.md` | Organización de carpetas |
| Arquitectura académica | `docs/academic/ACADEMIC_ARCHITECTURE.md` | Jerarquía académica |
| Estándar de cursos | `docs/academic/COURSE_STANDARD.md` | Ficha académica de 17 campos |
| Estándar de lecciones | `docs/academic/LESSON_STANDARD.md` | Estructura de lecciones |
| Estándar de evaluaciones | `docs/academic/ASSESSMENT_STANDARD.md` | Tipos de evaluación |
| Análisis de vacíos | `docs/academic/CURRICULUM_GAP_ANALYSIS.md` | Cobertura curricular |
| Modelo de datos | `docs/architecture/DATA_MODEL.md` | Entidades y relaciones |
| Estándar de calidad | `docs/quality/CONTENT_QUALITY_STANDARD.md` | Criterios de publicación |
| Estrategia de pruebas | `docs/quality/TESTING_STRATEGY.md` | Cómo probar el proyecto |
| Guía de migración | `docs/operations/MIGRATION_GUIDE.md` | Cómo migrar archivos |
| Plan de transformación | `docs/roadmap/OPEN_KNOWLEDGE_TRANSFORMATION_PLAN.md` | Plan completo de evolución |

@1692@