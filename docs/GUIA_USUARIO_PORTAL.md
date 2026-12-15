# Guía de Usuario — Portal Open Knowledge

**Plataforma universitaria digital L0-L4 en 15 facultades.**

---

## 1. Ver todos los cursos

Al abrir `index.html` en el navegador, se muestra la grilla de **todos los cursos existentes** (30 cursos):

- **5 cursos con lecciones HTML** (programacion/): Backend, Frontend, Ciencia de Datos, Ciberseguridad, Seguridad Web.
- **25 cursos L0 con ficha académica** (docs/): Aritmética, Álgebra, Lógica, Geometría, Trigonometría, Computación, Pensamiento computacional, IA, Inglés, Español, Comunicación, HTML/CSS, Git, Diseño, Técnicas de estudio, Economía, Contabilidad, Finanzas, Física, Química, Biología, Anatomía, Psicología, Sociología, Ciencia política, Filosofía, Lógica formal, Historia universal.

Puedes buscar por texto (título, descripción, subtítulo) y filtrar por facultad y nivel académico.

---

## 2. Filtros disponibles

- **Buscar cursos**: filtra por título, subtítulo o descripción.
- **Facultad**: filtra por una de las 18 facultades (SWE, DAT, SEC, MAT, CSC, IAI, PHY, CHM, BIO, HLT, BUS, DES, LNG, HSS, HUM, LRN, ENG).
- **Nivel académico**: L0 (Fundamentos), L1 (Básico), L2 (Intermedio), L3 (Avanzado), L4 (Investigación).

---

## 3. Ver detalle de un curso

Haz clic en cualquier tarjeta de curso para abrir el **modal de detalle** con:

- Título, descripción, facultad, nivel, ID del curso.
- Estado de publicación (Borrador / En revisión / Publicado / Archivado).
- Progreso de lecciones (completadas / totales).
- Checklist de publicación (13 ítems) con los ítems faltantes listados.
- Botones de transición de publicación (según el estado actual).
- Botón "Entrar al curso" (habilitado solo si hay lecciones HTML).

---

## 4. Workflow de publicación

Cada curso sigue el ciclo: **Borrador → En revisión → Publicado → Archivado**.

### Transiciones permitidas

| Desde | Hacia | Condición |
|-------|-------|-----------|
| Borrador | En revisión | Checklist completo (13/13 ítems) |
| En revisión | Publicado | Versión y responsable de revisión definidos |
| En revisión | Borrador | Siempre |
| En revisión | Archivado | Siempre |
| Publicado | Archivado | Siempre |
| Publicado | En revisión | Siempre |
| Archivado | Borrador | Siempre |

### Cómo usar los botones en el modal

1. **Enviar a revisión**: solo si el checklist de 13 ítems está completo.
2. **Publicar**: el sistema te pedirá el nombre del responsable de revisión. Se requiere versión y responsable.
3. **Volver a borrador**: revierte el curso a borrador.
4. **Archivar**: oculta el curso del catálogo activo.

---

## 5. Entrar a un curso

- Si el curso tiene lecciones HTML (los 5 cursos de programacion/): se abre la vista del curso con barra lateral de lecciones, reproductor de lección (iframe) y barra de progreso.
- Si el curso no tiene lecciones HTML (los 25 cursos L0): se muestra el mensaje "Contenido en desarrollo" y el botón "Entrar al curso" queda deshabilitado.

---

## 6. Ejecución recomendada

Usa `iniciar.bat` para abrir un servidor local y evitar problemas de CORS con los iframes de las lecciones. También funciona abriendo `index.html` con doble clic.

---

## 7. Archivos de referencia

| Archivo | Contenido |
|---------|-----------|
| `docs/ESTADO_PROYECTO.md` | Estado completo de todos los 30 cursos |
| `docs/COURSE_STANDARD.md` | Estándar académico (17 campos, 13 bloques, 5 tipos evaluación, checklist 13 ítems) |
| `docs/DATABASE_SCHEMA.md` | Especificación del esquema de base de datos |
| `open_knowledge_schema.sql` | Esquema PostgreSQL listo para ejecutar |
| `docs/COURSE_*.md` | Fichas académicas individuales de cada curso |
