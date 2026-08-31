# Instrucciones del proyecto

## Regla de memoria permanente

**Antes de comenzar cualquier tarea importante de este proyecto, leé
[`docs/PANCHO_VA_PROJECT.md`](docs/PANCHO_VA_PROJECT.md) completo.**

Si la tarea toca la POC, leé además
[`docs/POC_PANCHOLAB.md`](docs/POC_PANCHOLAB.md) — arquitectura de las 7 escenas.

Ese archivo es la fuente de verdad y **tiene prioridad sobre tus propias suposiciones**.
Define qué estamos construyendo, para quién, por qué, cómo debe sentirse, qué decisiones
ya fueron tomadas y qué no debemos hacer.

## Cuándo actualizar el documento rector

Actualizalo — y agregá una entrada al **Decision Log** (§20) — cuando se apruebe una decisión
estructural: dirección creativa, arquitectura, tecnología, interacción principal, componente
central, feature, regla UX o cambio de alcance.

**No** lo actualices por detalles triviales. Queremos memoria útil, no ruido.

## Reglas duras

1. **Nunca inventar información comercial.** Precios, productos, ingredientes, promociones,
   horarios, sucursales, zonas de delivery, medios de pago, testimonios, estadísticas y
   condiciones comerciales solo se publican si provienen de material entregado por el equipo,
   de Pancho Va! oficialmente, de canales oficiales o de datos ya existentes en el proyecto.
   Sin confirmación se escribe literalmente `[PENDIENTE DE CONFIRMAR]`.
   Los precios observados en PedidosYa y Rappi están **explícitamente vetados** (§17.5).

2. **La compra gana.** Si algo aumenta la espectacularidad pero empeora comprar, se descarta
   o se degrada.

3. **Assets:** el material real de Pancho Va! tiene prioridad absoluta. Nunca modificar
   ingredientes de un producto real, inventar productos, deformar comida, crear toppings
   inexistentes ni presentar CGI como fotografía real sin autorización.
   `assets/originals` es intocable; los derivados van a `assets/derived`.

4. **Fases:** no se pasa de una fase a la siguiente sin aprobación explícita.
   Fase actual: **2 — Ecommerce flagship (implementación)**, aprobada el 2026-08-28.
   Mobile 390 y desktop 1440 implementados; tablet 768 es el siguiente paso. Backend, pagos,
   administración y delivery (Fases 6–9) siguen sin aprobar: no se empiezan.

5. **Stack aprobado:** Next.js · TypeScript estricto · Tailwind CSS · Motion.
   **NO por ahora:** GSAP, Three.js, React Three Fiber, WebGL. No están prohibidos:
   se incorporan solo con el protocolo de §9.4 del documento rector.

6. **Tesis ≠ hechos.** Nunca afirmar como hechos porcentajes de comisión, propiedad de
   datos, peso de cada plataforma, rentabilidad ni recompra. Requieren información
   directa de Pancho Va!. Ver §2 del documento rector.

7. **No afirmar** "terminado", "funciona", "verificado", "responsive", "accesible" u
   "optimizado" sin haberlo comprobado realmente.

## Git

- **`main` es la rama canónica y la fuente de verdad del código.** Todo parte de ahí.

- **No se desarrolla directamente sobre `main`.** Cada feature o fix:

  1. parte de `main` al día (`git switch main && git pull`);
  2. vive en una rama nueva y descriptiva (`feat/…`, `fix/…`, `docs/…`);
  3. se implementa y se valida ahí — `npm run build`, `npm run lint`, `npm run typecheck`;
  4. se integra a `main` recién cuando está aprobada, y sólo si se pide explícitamente.

  Única excepción: una corrección de documentación fundacional acordada de antemano.

- **Ramas históricas — no son ramas de trabajo.** `claude/pancho-va-ecommerce-j17qq3`,
  `design/flagship-390-implementation` y `design/flagship-1440-implementation` quedan
  congeladas como checkpoints del diseño aprobado. No se desarrolla sobre ellas, no se
  usan como base de ramas nuevas y no se borran sin pedido explícito.

- `git status` antes de editar.

- **Nunca force push ni reescritura de historia**, y menos sobre `main`.

- No hacer merge, abrir PR, borrar trabajo, reemplazar arquitectura, refactorizar en grande,
  agregar features ni modificar contenido real fuera del alcance solicitado.
