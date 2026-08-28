# Implementación — Ecommerce flagship

Cómo el diseño aprobado (`design/pancho-va-flagship-v1`, archivo
`Pancho Va Flagship 390.dc.html`) está construido en este repositorio.

Fuente de verdad de negocio: [`PANCHO_VA_PROJECT.md`](PANCHO_VA_PROJECT.md).
Fuente de verdad visual: el paquete de handoff. Ante conflicto sobre **datos**
(precios, gustos, zonas, horarios) gana el documento rector; sobre **lo visual**
gana el handoff.

## Stack

Next.js 16 (App Router) · TypeScript estricto · Tailwind CSS 4 · Motion.
Sin GSAP, sin Three.js, sin WebGL — §9.4 del documento rector sigue vigente.

## Mapa: superficie → código

| Superficie del diseño | Ruta | Archivo |
|---|---|---|
| Home (15 secciones) | `/` | `src/app/page.tsx` + `src/components/home/` |
| La carta | `/carta` | `src/app/carta/page.tsx` |
| Categoría (sistema reutilizable ×8) | `/carta/[categoria]` | `src/app/carta/[categoria]/page.tsx` |
| Producto / configurador | `/producto/[slug]` | `src/components/producto/FichaProducto.tsx` |
| Armá el tuyo (PANCHOLAB) | `/arma-el-tuyo` | `src/app/arma-el-tuyo/page.tsx` |
| PANCHOVA STORE | `/store` | `src/app/store/page.tsx` |
| Checkout | `/checkout` | `src/app/checkout/page.tsx` |
| Locales | `/locales` | `src/app/locales/page.tsx` |
| Carrito (bottom sheet) | — global | `src/components/layout/CartSheet.tsx` |
| Menú (full-screen) | — global | `src/components/layout/MenuSheet.tsx` |

Las 15 secciones de la home, en orden: Hero · Categorías · Destacados ·
PANCHOLAB insignia · Panchos · Editorial de marca · Salchichas · Combos (ticket) ·
Pollo · Papas (quick-add) · Segundo momento interactivo · Postres/Bebidas ·
Teaser Store · Mundo Pancho Va! · Retiro-Delivery + footer póster.

## Breakpoints: dos composiciones, un solo código

`lg` (1024px) es el interruptor. Por debajo manda el diseño 390; por encima, el
1440. **No comparten layout**: el handoff desktop es mosaico, splits, columnas
pegajosas y tipografía monumental, no la versión ancha del mobile.

Lo que sí comparten: datos, componentes, tokens, motion y reglas de producto.

Tres arquitecturas cambian de verdad entre breakpoints:

| Qué | Mobile (<1024) | Desktop (≥1024) |
|---|---|---|
| Marco (`AppShell`) | Alto de viewport, no scrollea; el scroll vive en cada superficie | Documento largo normal; el header pasa a `sticky` |
| Navegación | Hamburguesa → menú full-screen | Nav horizontal en el header + buscador inline |
| Carrito | Bottom sheet | Drawer lateral derecho de 440px, a alto completo |
| Barra de precio | Anclada al pie del marco | `sticky` al pie de la columna de configuración |

Cuando una sección necesita dos estructuras distintas se usan, por este orden:

1. **Utilidades responsivas** sobre el mismo markup (lo más común).
2. **Colocación explícita en grilla** (`lg:col-start-*` / `lg:row-start-*`) cuando
   cambia el orden visual — así el encabezado de Panchos no se duplica.
3. **`display: contents`** cuando un envoltorio debe existir sólo en un
   breakpoint (Salchichas, Mundo Pancho Va!, el hero de Store).
4. **Markup duplicado** sólo en la tira/mosaico de categorías, donde las dos
   composiciones no comparten nada estructural.

Ninguna página está duplicada. `StoreDrop` es un único componente que sirve a la
vez a `/store` y a la sección Store de la home desktop.

## Diferencia deliberada con el prototipo: rutas reales

El `.dc.html` es una sola pantalla con enrutado por estado, porque el medio de
diseño no tiene rutas. Acá cada superficie es una ruta de Next.js, como pide §6
del brief flagship. El pedido vive en un contexto global (`CartProvider`), así
que sobrevive a la navegación.

## Capa de datos

`src/lib/data/` — la UI nunca lee archivos, le pide a `data` (§13.3).

```
types.ts   contrato de dominio (Categoria, Producto, GrupoDeOpciones, Local, ProductoMerch)
local.ts   el proveedor de hoy: catálogo del diseño, en memoria
index.ts   `export const data: DataProvider = localProvider`  ← el único punto a cambiar
```

**`Precio` es una unión discriminada, no un `number`.** Mientras no exista la
carta oficial el único valor construible es `{ estado: 'pendiente' }`, que se
renderiza `$---`. Escribir un precio exige tener el dato confirmado: la regla
dura #1 la hace cumplir el compilador, no la disciplina.

## Sistema visual

Los tokens viven en `src/app/globals.css` (`@theme`). Nunca hardcodear un color
que ya tenga token.

Negro `#0D0B08` · papel `#E4D9C0` · papel claro `#F6F0E2` · hueso `#EFE7D6` ·
tinta `#1a1712` · mostaza `#F2A61D` (CTA) · salsa `#B4341F` · queso `#F5C64F` ·
verde `#7DB643` · metal `#9C968A` / `#6b6353`.

Tipografía: Pirata One (marca) · Barlow Condensed (todo lo funcional) ·
Permanent Marker (manuscrito, **siempre decorativo**).

Primitivos en `src/components/ui/primitivos.tsx`: `Cta`, `Polaroid`, `Sticker`,
`Etiqueta`, `DentadoTicket`, `QtyStepper`, `Precio`, `Manuscrito`, `Gotica`.

### Reglas que no se reinterpretan

- **Radio 0 en todo el sitio.** Forzado en `globals.css`.
- **Sombras duras y desplazadas**, nunca blur suave. Helper `sombraDura(x, y)`.
- **El manuscrito nunca lleva** precio, nombre de opción, botón ni dato transaccional.
- **El precio va anclado al pie** en producto y configurador (`BarraPrecio`), nunca
  sólo al final de un scroll largo.
- **La Store comparte carrito y checkout** con la comida. No hay compra paralela.

## Motion

Vocabulario cerrado en `src/lib/motion/choreography.ts` y los `@keyframes` de
`globals.css`. No se inventa una curva nueva por sección.

`aterrizaje` es la constante de entrada — `y −120→0 · scale 1.14→1 · rotate −7°→0 ·
blur 8→0 · opacity 0→1`, `cubic-bezier(.2,.9,.3,1.2)`, 450ms. La usan: el badge del
carrito al sumar, los gustos aterrizando en el configurador y en PANCHOLAB, y el
comprobante del checkout.

`flotar` (chip del hero) · `sheetUp` (carrito y menú) · `marquee` (cintas de Store) ·
`fadeIn` (entre superficies, nunca un corte en blanco).

`prefers-reduced-motion` suprime los loops decorativos (`flotar`, `marquee`) y acorta
el resto. El feedback funcional nunca se suprime.

## Reglas de producto implementadas como lógica

En `src/components/producto/useConfigurador.ts` — son reglas, no estilo:

- Máximo de gustos (3 por defecto, viene del grupo de opciones).
- Al llegar al máximo, lo no elegido baja a opacidad .42 y el contador **explica**
  el límite en vez de sólo bloquear.
- Tocar un gusto ya elegido lo deselecciona.
- `AGOTADO` (GUSTO 07, estado de demostración) baja a .38, se tacha y no responde.
- Extras sin límite, con recargo.
- Add-to-cart: la línea entra en el mismo frame del tap; el botón confirma ~900ms.
  Nunca bloquea ni abre un modal.

## Placeholders — no son datos reales

- **Todos los precios son `$---`** y los recargos `+$--`. Ninguno es un valor real.
- **Los gustos son roles genéricos** (`GUSTO 01`…`08`) con muestras de color, no
  ingredientes. Los reales vienen de la carta oficial.
- **Todo el merch de Store es conceptual** — seis mockups, no catálogo confirmado.
- **`[PENDIENTE DE CONFIRMAR]`** en pantalla es literal: zonas y costos de delivery,
  talles, horarios de locales adicionales, carta completa.
- **Pirata One y Permanent Marker son stand-ins** de la gótica de marca y de la
  cartelería manuscrita real. Se reemplazan sin rediseñar ningún componente.
- **`papas-stock.webp` es foto de stock**, no producto de Pancho Va!. Reemplazo obligatorio.
- **El checkout no genera un pedido real.** No hay pasarela ni backend; el comprobante
  es una simulación local, rotulada como demo en pantalla.
- Los **marcos punteados** son huecos de contenido (`ImageSlot`): salchichas, pollo,
  bebidas, postres, memes, los seis mockups de merch y el lookbook.

## Desviaciones respecto al handoff desktop

El archivo `Pancho Va Flagship 1440.dc.html` **sólo cubre la home**. Su README lo
dice: las páginas internas en desktop quedaban como próximo paso. Por lo tanto:

- **Home 1440:** reproducida del handoff (proporciones, grillas, splits, escalas
  tipográficas, sticky, overlaps y fantasmas).
- **Carta, categoría, producto, armá-el-tuyo, checkout y locales en desktop:**
  **no existen en el handoff**. Están diseñadas acá extendiendo el lenguaje que
  el handoff establece para 1440 (contenedor de 1440 con 72px de aire, splits
  55/45, columnas pegajosas, tipografía monumental). Son propuestas: si el
  diseño quiere otra cosa, se cambian sin tocar la lógica.
- **Carrito en desktop:** el handoff no lo define. Se resolvió como drawer
  lateral derecho porque una hoja inferior sobre una página larga tapa media
  composición y obliga a scrollear dos cosas a la vez.
- **Store en la home desktop:** el handoff la despliega entera dentro de la home
  (no un teaser). Se comparte el componente con `/store` en vez de duplicarla.
- **Nav de desktop:** el handoff usa anclas (`#carta`, `#store`) porque es una
  sola pantalla. Acá apuntan a las rutas reales.

## Pendiente

1. Tablet ~768: extrapolar manteniendo mobile como ancla hasta 768.
2. Búsqueda real en `/carta` (hoy es foundation visual: necesita el catálogo oficial).
3. Fotografía de producción, sobre todo **ingredientes aislados y recortables** —
   sin eso la construcción por capas no pasa de swatches de color.
