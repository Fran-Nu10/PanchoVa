# Pancho Va! — Ecommerce Premium

Canal digital propio para **Pancho Va! Uruguay** ([@panchova_uy](https://www.instagram.com/panchova_uy/)).

No es una web gastronómica convencional. Es una experiencia de compra construida alrededor
del rasgo más singular del negocio: **construir tu pancho**.

## Empezá acá

> ### 📄 [`docs/PANCHO_VA_PROJECT.md`](docs/PANCHO_VA_PROJECT.md)
> **Fuente de verdad del proyecto.** Leelo completo antes de cualquier tarea importante.
> Tiene prioridad sobre cualquier suposición.

Contiene visión, objetivo comercial, identidad de marca, dirección creativa (PANCHOLAB),
sistema visual, reglas de motion y 3D, principios de UX, arquitectura, roadmap, alcance,
inventario de assets, información pendiente, decision log, riesgos y criterios de éxito.

## Estado

**Fase 2 — Ecommerce flagship (implementación).** Mobile 390 completo y navegable.

| Fase | Estado |
|---|---|
| 0 · Fundación | Aprobada |
| 1 · Dirección visual + arquitectura de la POC | Aprobada |
| 2 · Ecommerce flagship (implementación) | En curso — mobile 390 hecho, desktop 1440 pendiente |
| 6–9 · Backend, pagos, administración, delivery | No iniciadas |

Arquitectura de las 7 escenas: [`docs/POC_PANCHOLAB.md`](docs/POC_PANCHOLAB.md).
Cómo está construido: [`docs/IMPLEMENTACION.md`](docs/IMPLEMENTACION.md).

## Correrlo

```bash
npm install
npm run dev     # http://localhost:3000
```

`npm run build` · `npm run typecheck` · `npm run lint`.

Diseñado a 390×844. En pantallas anchas la app se contiene en una columna de 390
centrada: **el desktop 1440 tiene composición propia y todavía no está implementado.**

## Reglas base

- Nunca inventar información comercial. Sin confirmación → `[PENDIENTE DE CONFIRMAR]`.
- Los assets reales de Pancho Va! tienen prioridad absoluta. Ver [`assets/README.md`](assets/README.md).
- Toda decisión estructural se registra en el Decision Log del documento rector.
- Rama de desarrollo: `claude/pancho-va-ecommerce-j17qq3`.
