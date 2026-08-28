# Assets

## Regla de separación

```
originals/   Material entregado por Pancho Va!, tal cual llegó. NUNCA se edita in situ.
derived/     Recortes, optimizaciones y versiones web generadas a partir de originals.
```

Si un derivado sale mal, se regenera desde el original. Por eso el original no se toca.

## Reglas de uso

- Los assets reales de Pancho Va! tienen **prioridad absoluta** sobre cualquier alternativa.
- **Nunca:** modificar ingredientes de un producto real · inventar productos · deformar comida ·
  crear toppings inexistentes · presentar CGI como fotografía real sin autorización.
- Todo asset de relleno usado en una demo debe estar **marcado explícitamente como placeholder**.

## Estado actual

Entró la fotografía del handoff de diseño (`design/pancho-va-flagship-v1`), toda de
fuente pública/oficial de Pancho Va!:

```
originals/design-handoff/publico/   fachada, cartelería, pancho grill, thumbs de combos y papas
originals/design-handoff/stock/     papas-stock.webp — foto de STOCK, NO es producto de Pancho Va!
```

Las copias que sirve la app viven en `public/assets/` (Next.js sólo publica desde ahí).
`originals/` sigue siendo intocable: si hay que regenerar un derivado, se regenera desde ahí.

**Todo esto es provisional.** Sigue faltando la producción fotográfica propia — y en
particular los **ingredientes fotografiados por separado y recortables**, sin los cuales
la construcción por capas no puede dejar de ser un swatch de color.

Huecos de imagen todavía vacíos, visibles en la app como marco punteado rotulado:
salchichas · pollo · bebidas · postres · memes/redes · los 6 mockups de merch · lookbook.

La lista completa de assets a solicitar está en
[`../docs/PANCHO_VA_PROJECT.md`](../docs/PANCHO_VA_PROJECT.md) §19.2.

Dependencia crítica: para la escena de construcción por capas de la POC hacen falta
**los ingredientes fotografiados por separado, aislados y recortables**. Si ese material
no existe, es la primera producción fotográfica a coordinar.

## Ubicación

Vive en la raíz mientras no exista framework. Al scaffoldear la app se decide cómo se expone
públicamente (por ejemplo `public/`), sin romper esta separación.
