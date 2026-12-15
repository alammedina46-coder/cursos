# ADR-001: Estructura de carpetas del proyecto

**Estado:** Propuesto  
**Fecha:** 15 de diciembre de 2026  
**Decisor:** Equipo de arquitectura  

## Contexto

El proyecto actual tiene archivos distribuidos sin una organización clara:
- Scripts sueltos en la raíz (~30 archivos JS).
- Cursos en `cursos-l0/`, `cursos-l1-l4/` y `programacion/` sin criterio unificado.
- Documentación plana en `docs/` sin subcategorías.
- Sin carpeta `tests/` ni `scripts/`.

Esto dificulta la navegación, el mantenimiento y la incorporación de nuevos cursos.

## Decisión

Adoptar una estructura modular pero simple (sin monorepo):

```
open-knowledge/
├── assets/           # Código de la aplicación (portal)
├── data/             # Datos estructurados planos (catálogos, taxonomías)
├── content/          # Contenido académico (cursos, módulos, lecciones)
├── programacion/     # Cursos originales (compatibilidad durante transición)
├── docs/             # Documentación (organizada por subcategorías)
├── scripts/          # Herramientas de desarrollo y mantenimiento
├── tests/            # Pruebas
└── index.html        # Punto de entrada único
```

## Alternativas consideradas

| Alternativa | Ventajas | Desventajas | Decisión |
|-------------|----------|-------------|----------|
| Monorepo (`apps/`, `packages/`) | Estándar de industria, escalable | Complejidad innecesaria para un sitio estático | Rechazada |
| Estructura plana actual | Simple al inicio | Difícil de mantener a medida que crece | Rechazada (estado actual) |
| Estructura modular propuesta | Separación clara, predecible, fácil de navegar | Requiere migración de archivos | Aceptada |

## Consecuencias

**Positivas:**
- Fácil encontrar archivos por responsabilidad.
- Separación entre código, datos y contenido.
- Fácil incorporar nuevos cursos y facultades.
- Estructura documentada y predecible.

**Negativas:**
- Requiere migración de archivos existentes.
- Requiere actualizar referencias en `rutaConfig`, `fichaAcademica`, `config.js`.
- Riesgo de romper enlaces durante la migración (mitigado con alias de compatibilidad).

## Plan de migración

Ver `docs/operations/MIGRATION_GUIDE.md` para el plan detallado fase por fase.

@1693@