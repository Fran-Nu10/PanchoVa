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

**Fase 2 — Ecommerce flagship (implementación).** Mobile 390 y desktop 1440 completos y navegables.

| Fase | Estado |
|---|---|
| 0 · Fundación | Aprobada |
| 1 · Dirección visual + arquitectura de la POC | Aprobada |
| 2 · Ecommerce flagship (implementación) | En curso — 390 y 1440 hechos, tablet 768 pendiente |
| 6–9 · Backend, pagos, administración, delivery | No iniciadas |

Arquitectura de las 7 escenas: [`docs/POC_PANCHOLAB.md`](docs/POC_PANCHOLAB.md).
Cómo está construido: [`docs/IMPLEMENTACION.md`](docs/IMPLEMENTACION.md).

## Correrlo

```bash
npm install
npm run dev     # http://localhost:3000
```

`npm run build` · `npm run typecheck` · `npm run lint`.

Dos composiciones, no una estirada: **390×844** por debajo de 1024px y
**1440** por encima. El breakpoint intermedio (tablet ~768) todavía no está
resuelto — hasta 1024 se aplica el diseño mobile.

## Reglas base

- Nunca inventar información comercial. Sin confirmación → `[PENDIENTE DE CONFIRMAR]`.
- Los assets reales de Pancho Va! tienen prioridad absoluta. Ver [`assets/README.md`](assets/README.md).
- Toda decisión estructural se registra en el Decision Log del documento rector.

## Git

**`main` es la rama canónica.** No se desarrolla directamente sobre ella: cada feature o
fix parte de `main`, vive en una rama nueva donde se implementa y se valida, y se integra
a `main` cuando está aprobada.

Las ramas `claude/pancho-va-ecommerce-j17qq3`, `design/flagship-390-implementation` y
`design/flagship-1440-implementation` quedan como **checkpoints históricos**: no son ramas
activas ni base para trabajo nuevo.

Reglas completas en [`CLAUDE.md`](CLAUDE.md).
