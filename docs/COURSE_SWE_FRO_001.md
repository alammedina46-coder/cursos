# COURSE_SWE_FRO_001.md
**Ficha académica y contenido del curso: Frontend (Migración del curso existente)**

Versión: 1.0.0  
Estado: Borrador para revisión  
Última actualización: 6 de diciembre de 2026

---

## 1. Ficha académica

| Campo | Valor |
|-------|-------|
| **id** | SWE-FRO-001 |
| **slug** | frontend |
| **title** | Curso Completo de Frontend |
| **faculty_id** | SWE |
| **department_id** | SWE-FRO |
| **description** | Todo el frontend: herramientas, HTML/CSS/JavaScript, React, Tailwind, consumo de APIs, testing, rendimiento y TypeScript. Incluye proyectos conectados a las APIs del curso de backend. |
| **academic_level** | L2 |
| **depth_levels** | ["L0", "L1", "L2", "L3"] |
| **audience** | ["beginners", "developers", "frontend-engineers"] |
| **estimated_duration** | 16-20 semanas (120-160 horas de estudio) |
| **version** | 1.0.0 |
| **status** | draft |
| **last_reviewed** | null |
| **reviewer** | null |

### Prerrequisitos

| Curso | Tipo | Razón |
|-------|------|-------|
| CSC-PRO-006 | required | Se requiere dominio de JavaScript para entender React, consumir APIs y desarrollar frontend. |

### Objetivos de aprendizaje

1. Entender cómo funciona la web y el papel del frontend developer.
2. Crear páginas con HTML semántico y CSS moderno (Flexbox, Grid, responsive).
3. Programar interactividad con JavaScript moderno (ES6+, DOM, eventos, fetch).
4. Desarrollar aplicaciones con React (componentes, hooks, routing, estado global).
5. Estilizar con Tailwind CSS, CSS Modules y temas/dark mode.
6. Consumir APIs REST con autenticación y manejar estados de carga/error.
7. Escribir tests unitarios, de componentes y E2E (Vitest, Testing Library, Playwright).
8. Optimizar rendimiento (Core Web Vitals, lazy loading, imágenes, memoización).
9. Aplicar accesibilidad (WCAG) y SEO.
10. Usar TypeScript en React y desplegar en Vercel/Netlify.

### Competencias

- Desarrollar interfaces web modernas y responsivas con HTML/CSS/JavaScript.
- Construir aplicaciones SPA con React y gestión de estado.
- Consumir APIs con autenticación y manejo de errores.
- Escribir pruebas automatizadas para frontend.
- Optimizar rendimiento y accesibilidad web.
- Desarrollar con TypeScript y desplegar en plataformas cloud.

### Módulos

10 módulos + proyectos para portafolio (ver sección 2).

### Evaluaciones

- Diagnóstica (al inicio del curso).
- Formativa (al final de cada módulo).
- Práctica (ejercicios en cada lección).
- Integradora (proyectos de portafolio conectados al backend).
- Final (examen de dominio de frontend).

### Proyecto final

**"Dashboard con autenticación e tienda conectada al backend"**: El estudiante construye un dashboard y una tienda e-commerce conectada a la API del curso de backend, con autenticación JWT, rutas protegidas y despliegue en Vercel.

### Bibliografía

- Duckett, J. (2011). *HTML and CSS: Design and Build Websites*. Wiley.
- Flanagan, D. (2020). *JavaScript: The Definitive Guide*. O'Reilly.
- Banks, A. & Porcello, E. (2020). *Learning React*. O'Reilly.
- W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/WAI/WCAG21/quickref/
- Google (2023). *Core Web Vitals*. https://web.dev/vitals/

---

## 2. Estructura de módulos

| Módulo | ID | Título | Unidad conceptual | Lecciones |
|--------|----|--------|-------------------|-----------|
| M00 | SWE-FRO-001-M00 | Herramientas esenciales | Terminal, Git, Vite, DevTools, React DevTools, VS Code, .env, Figma | L001-L008 |
| M01 | SWE-FRO-001-M01 | Fundamentos de la web | Cómo funciona la web, HTML semántico, CSS, Flexbox/Grid, JS DOM, responsive | L009-L014 |
| M02 | SWE-FRO-001-M02 | JavaScript moderno en el navegador | ES6+, DOM avanzado, Fetch, async/await, módulos y bundlers | L015-L019 |
| M03 | SWE-FRO-001-M03 | React | Introducción, componentes/props, hooks, listas, formularios, router, estado global, TanStack Query | L020-L027 |
| M04 | SWE-FRO-001-M04 | Estilos modernos | CSS avanzado, Tailwind, CSS Modules, temas/dark mode | L028-L031 |
| M05 | SWE-FRO-001-M05 | Consumir APIs y autenticación | Axios/Fetch, tokens, rutas protegidas, estados carga/error, paginación | L032-L036 |
| M06 | SWE-FRO-001-M06 | Testing | Pruebas manuales, Vitest, Testing Library, Playwright | L037-L040 |
| M07 | SWE-FRO-001-M07 | Rendimiento y calidad | Core Web Vitals, lazy loading, imágenes, memoización, accesibilidad/SEO | L041-L045 |
| M08 | SWE-FRO-001-M08 | TypeScript en React | Fundamentos TS, TS con React, APIs tipadas, TS + Vite | L046-L049 |
| M09 | SWE-FRO-001-M09 | Producción y trabajo real | Deploy Vercel/Netlify, build producción, equipo real, patrones, entrevistas | L050-L054 |
| MP | SWE-FRO-001-MP | Proyectos para tu portafolio | 7 proyectos guiados de portafolio | P1-P7 |

Total: 54 lecciones + 7 proyectos.

### Descripción de módulos y lecciones

**M00 · Herramientas esenciales (L001-L008)**
- L001: El terminal de comandos.
- L002: Git y GitHub.
- L003: Node.js, npm y Vite.
- L004: El navegador y sus DevTools.
- L005: React DevTools y depuración.
- L006: VS Code y extensiones para frontend.
- L007: Variables de entorno y .env en frontend.
- L008: Figma y lectura de diseños.

**M01 · Fundamentos de la web (L009-L014)**
- L009: Cómo funciona la web y qué hace un frontend developer.
- L010: HTML semántico y accesibilidad.
- L011: CSS: selectores, cascada y especificidad.
- L012: Flexbox y Grid.
- L013: JavaScript en el navegador: DOM y eventos.
- L014: Responsive design y mobile-first.

**M02 · JavaScript moderno en el navegador (L015-L019)**
- L015: Funciones, arrays y objetos modernos.
- L016: DOM avanzado y manejo de eventos.
- L017: Fetch y consumo de APIs.
- L018: Async/await, promesas y errores.
- L019: ES modules y bundlers con Vite.

**M03 · React (L020-L027)**
- L020: Introducción a React y JSX.
- L021: Componentes, props y estado.
- L022: Hooks: useState y useEffect.
- L023: Renderizado de listas, condiciones y keys.
- L024: Formularios y validación.
- L025: React Router: rutas y navegación.
- L026: Estado global: Context, useReducer y Zustand.
- L027: Datos del servidor con TanStack Query.

**M04 · Estilos modernos (L028-L031)**
- L028: CSS avanzado: variables, animaciones y pseudo-elementos.
- L029: Tailwind CSS.
- L030: CSS Modules y styled-components.
- L031: Temas, dark mode y diseño de componentes.

**M05 · Consumir APIs y autenticación (L032-L036)**
- L032: Axios y Fetch avanzado con interceptores.
- L033: Autenticación con tokens y refresh.
- L034: Protección de rutas y estados de sesión.
- L035: Estados de carga, error y vacío.
- L036: Paginación, infinite scroll y optimistic updates.

**M06 · Testing (L037-L040)**
- L037: Pruebas manuales y herramientas de desarrollo.
- L038: Tests unitarios con Vitest.
- L039: Tests de componentes con React Testing Library.
- L040: Tests E2E con Playwright.

**M07 · Rendimiento y calidad (L041-L045)**
- L041: Core Web Vitals y medición de rendimiento.
- L042: Lazy loading y code splitting.
- L043: Optimización de imágenes y assets.
- L044: Memoización y patrones de rendimiento en React.
- L045: Accesibilidad avanzada (WCAG) y SEO.

**M08 · TypeScript en React (L046-L049)**
- L046: Fundamentos de TypeScript.
- L047: TypeScript con React: props, eventos y estados.
- L048: Tipado de APIs y formularios.
- L049: TypeScript + Vite y buenas prácticas.

**M09 · Producción y trabajo real (L050-L054)**
- L050: Deploy en Vercel y Netlify.
- L051: Build de producción y variables de entorno.
- L052: Cómo se trabaja en un equipo real de frontend.
- L053: Patrones de componentes y arquitectura frontend.
- L054: Entrevistas técnicas y system design de frontend.

**MP · Proyectos para tu portafolio (P1-P7)**
- P1: Página personal estática.
- P2: App de tareas con React.
- P3: Landing page responsive con Tailwind.
- P4: Dashboard con autenticación.
- P5: Tienda conectada al backend e-commerce.
- P6: Chat conectado al backend WebSockets.
- P7: Cómo presentar tu portafolio.

---

## 3. Estados de progreso del estudiante

| Estado | Significado |
|--------|-------------|
| No iniciado | El estudiante no ha accedido a la lección. |
| En curso | El estudiante está estudiando la lección. |
| Practicado | El estudiante completó ejercicios o práctica. |
| Dominado | El estudiante aprobó la evaluación de la lección. |

Regla: completar una lección o marcarla como "vista" no equivale a dominarla. El estado `Dominado` solo se alcanza tras aprobar la evaluación correspondiente.

---

## 4. Checklist de publicación (13 ítems)

| # | Ítem | Estado |
|---|------|--------|
| 1 | Tiene objetivos de aprendizaje medibles. | Pendiente |
| 2 | Tiene prerrequisitos correctamente definidos. | Pendiente |
| 3 | La secuencia pedagógica es coherente. | Pendiente |
| 4 | No presupone conocimientos no enseñados. | Pendiente |
| 5 | Las explicaciones son completas y correctas. | Pendiente |
| 6 | Los ejemplos están verificados. | Pendiente |
| 7 | Los ejercicios tienen soluciones o criterios de corrección. | Pendiente |
| 8 | Las evaluaciones miden los objetivos del curso. | Pendiente |
| 9 | Tiene un proyecto o aplicación integradora cuando corresponde. | Cumplido (7 proyectos) |
| 10 | Tiene fuentes bibliográficas verificables. | Cumplido |
| 11 | Tiene revisión de actualidad cuando corresponde. | Pendiente |
| 12 | Tiene revisión de accesibilidad y legibilidad. | Pendiente |
| 13 | Tiene versión y responsable de revisión. | Pendiente (version 1.0.0, reviewer pendiente) |

**Estado general:** Revisión pendiente (2/13 cumplidos).

---

## 5. Control de versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0.0 | 06/12/2026 | Ficha académica creada por migración del curso existente del ZIP. | Open Knowledge |

---
*Nota: Este curso existe previamente en `programacion/frontend/` con su `config.js`, lecciones HTML y proyectos. Esta ficha documenta su estructura académica para su registro en el esquema de BD y publicación.*
