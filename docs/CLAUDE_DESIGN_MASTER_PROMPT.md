# PANCHO VA! — Prompt maestro para Claude Design
### Fundación visual del ecommerce · PANCHOLAB

> Este archivo está escrito para copiarse directamente en Claude Design.
> No es un resumen del proyecto: es el brief de diseño.

---

## 0. Antes de empezar

Tenés acceso al repositorio. Leé `docs/PANCHO_VA_PROJECT.md` (fuente de verdad del
proyecto — si algo acá te parece ambiguo, la respuesta está ahí, no la inventes) y
`CLAUDE.md` (reglas duras: no inventar información comercial, fases con aprobación
explícita). Este prompt ya contiene lo esencial para diseñar; esos documentos son para
resolver dudas puntuales, no un prerrequisito a repasar entero antes de arrancar.

**No necesitás leer nada sobre backend, Supabase, base de datos, autenticación ni
administración.** No existe todavía y no es tu problema. Tu trabajo es 100% visual, de
producto y de interacción.

---

## 1. Qué es Pancho Va! — brand context

Panchería uruguaya (Montevideo, Bvr. España 2140). Fundada en 2015. Marca **urbana,
irreverente, juvenil, divertida, gráfica, con personalidad fuertísima** — no un restaurante
que vende hot dogs, sino una cultura callejera construida alrededor de un producto.

Lo que la hace reconocible:

- **Negro y blanco como código de marca**, no como estética "premium" ni "dark mode".
- **Tipografía gótica** en el logo — lockup `Pancho va!` con los arcos `QUE PANCHES BIEN` /
  `DIE HUNGERKILLER`.
- **Lenguaje gráfico callejero:** posters, stickers, tachones, fotocopia, ticket térmico,
  cartelería escrita a mano (`CERRADO`, `volvemos el 5/1`, `PANCHO VA! $100`).
- **Humor y autodesprecio genuino** — su propio hashtag es `#lapeorpancheríadeluruguay`.
  No es un detalle: es uno de los activos más valiosos de la marca.
- **Fotografía tipo flash frontal**, contraste alto, producto enorme y exagerado.
- **Producto abundante, grasoso, imperfecto y apetecible** — nunca "bonito" en el sentido
  de banco de imágenes.
- **La personalización es el corazón del negocio**: elegís gustos entre miles de
  combinaciones posibles. No es un extra, es el producto.

**Lo que NO es y en lo que no se puede convertir:** restaurante premium elegante ·
fast-food estadounidense genérico · marca minimalista · cyberpunk · SaaS · interfaz
neon-dark. Si el diseño "eleva" esta marca hasta volverla neutra y sofisticada, la destruye.
El objetivo no es hacerla más linda: es hacerla **digitalmente inevitable siendo exactamente
lo que ya es**.

---

## 2. Qué estamos diseñando

Un ecommerce propio para Pancho Va! — su canal digital directo, no una ficha más dentro de
un agregador de delivery. La tesis de producto es una sola:

> El rasgo más singular del negocio — **construir tu pancho** — deja de ser un desplegable
> de opciones y pasa a ser el corazón de la experiencia digital.

No es una landing ni una plantilla de restaurante con el logo arriba: es una experiencia
de compra donde personalidad de marca, producto y acto de comprar son una misma cosa.

**Objetivo de esta sesión.** No es el producto final completo: son **cimientos visuales
suficientemente sólidos** — lenguaje, sistema, superficies clave — para implementar después
una experiencia coherente. Priorizá profundidad en menos superficies antes que cobertura
superficial de todas.

---

## 3. Dirección creativa aprobada — PANCHOLAB

**PANCHOLAB** combina: panchería · taller · cocina abierta · laboratorio · personalización ·
cultura callejera · espectáculo de producto.

Principio central: **el pancho se construye frente al usuario.** La cocina real de Pancho Va!
ya es un espectáculo visible — la barra de gustos, la elección, el armado. PANCHOLAB es esa
mesa de trabajo, digitalizada.

La personalización no puede sentirse como un formulario. Tiene que sentirse **física y
visual** — capas, ingredientes que aterrizan, un producto que responde a lo que elegís.
Pero la mecánica de comprar detrás de eso sigue siendo extremadamente simple: nunca hagas
que la espectacularidad le cueste velocidad a alguien que ya sabe qué quiere comprar.

Sobre esa base va una segunda capa gráfica de irreverencia controlada: stickers, manuscrito,
tachones, tickets, cartelería. Vive en fondos, encabezados, separadores y confirmaciones —
**nunca** sobre precio, opciones, botones o el paso de compra.

**Esto no es** brutalismo digital gratuito, un experimento WebGL, ni un portfolio de agencia
disfrazado de tienda.

---

## 4. Principio visual — 80/20

> **80% producto real fotográfico · 20% artificio digital.**

Priorizá: fotografía real, textura, salsa, queso, fritura, vapor, primeros planos, producto
aislado y recortado, layering, profundidad, composición.

Evitá: CGI plástico, renders de comida artificiales, decoración tecnológica porque sí,
3D usado sin una razón concreta que la fotografía no pueda resolver.

La comida real es más persuasiva que cualquier render. Cuando dudes entre una solución
fotográfica y una sintética, elegí la fotográfica.

---

## 5. Lenguaje visual a definir

No me entregues una página de design tokens aburrida. Definí estas decisiones **aplicadas
directamente dentro del ecommerce**, no como catálogo separado:

- Color: paleta base (negro, blanco, crema/hueso, metal, papel) + acentos que vienen de la
  comida y del packaging (mostaza, rojo salsa, verde, queso), no de un theme de dashboard.
- Tipografía: una gótica de impacto para momentos de marca (logo, títulos), y una funcional
  — condensada, contundente, muy legible — para precio, opciones, botones y navegación.
  Manuscrita solo si se siente genuina, nunca una fuente "handwriting" de stock.
- Tratamiento fotográfico del producto (flash, contraste, recorte).
- Botones, controles, chips, etiquetas, selectores, precio.
- Cards **solo si de verdad hacen falta** — evitá que sean la solución por defecto.
- Iconografía, bordes, radios, estados (default / hover / activo / deshabilitado).
- Stickers, elementos gráficos, texturas de superficie (papel, azulejo, acero, cinta).
- Sistema de espaciado y reglas de composición.

**Regla dura de legibilidad:** precio, ingredientes, opciones, botones, carrito y checkout
nunca sacrifican claridad por estilo. El caos es visual; la UX es predecible.

---

## 6. Superficies a diseñar

Diseñá estas diez superficies concretas, en este orden de prioridad. No hace falta un
ecommerce completo: hace falta que estas resuelvan la experiencia de punta a punta.

**01 — Global / Design Foundation**
Header, navegación, logo, tipografías, color, CTA primario y secundario, etiquetas, chips,
selector, precio, sistema de imágenes, comportamiento de fondos, stickers, handwriting,
texturas, espaciado.

**02 — Hero / Entrada PANCHOLAB** *(la superficie más importante)*
Pancho Va! reconocible de inmediato. Producto protagonista, enorme. Logo, mensaje corto,
CTA claro. Sensación PANCHOLAB, profundidad, composición poco convencional, espacio
preparado para motion. Imaginá el hero como el inicio de una experiencia donde el pancho
eventualmente se construye — no como foto de fondo + titular + botón. Necesita una idea
visual propia.

**03 — Transición hero → producto** *(crítica)*
Cómo la entrada cinematográfica se convierte progresivamente en ecommerce:
`hero → producto protagonista → producto interactivo → configuración`. No queremos
`hero → sección convencional`. Diseñá visualmente esa continuidad — qué queda del hero
cuando ya estás comprando.

**04 — Descubrimiento de menú**
Explorar categorías/productos. Podés experimentar con listas, composición editorial,
producto gigante, carruseles, strip horizontal, cartelería, layouts asimétricos. Evitá una
grilla monótona de cards idénticas. Mantené siempre: nombre, categoría, precio, affordance
de tap/clic clara, legibilidad, velocidad de exploración.

**05 — Producto / Configurador** *(la superficie funcional más importante)*
Producto protagonista. El usuario entiende de un vistazo: qué compra, precio, qué puede
personalizar, cuántas opciones puede elegir, qué ya eligió, qué suma costo, qué va a
recibir. Podés usar ingredientes, capas, chips, listas, microinteracciones. **La comida
domina visualmente — la UI nunca compite con ella.**

**06 — Estados de ingrediente seleccionado**
Diseñá explícitamente: sin seleccionar · seleccionado · máximo alcanzado · con recargo ·
no disponible · feedback inmediato al tocar. No diseñes solo el estado ideal — necesitamos
ver cómo se va a comportar el ecommerce real, con sus límites y sus bordes.

**07 — Agregar al carrito**
Un momento memorable pero corto. Puede evocar bandeja, ticket, packaging, cocina, pedido
entrando. **Nunca bloquea la interacción** — la confirmación funcional es inmediata; el
espectáculo es una capa encima, interrumpible.

**08 — Carrito**
Propio de Pancho Va!, no un componente SaaS genérico. Ver producto y su configuración,
cantidad, precio, modificar, eliminar, subtotal, continuar. Drawer, sheet o lo que
corresponda — justificalo. En mobile tiene que sentirse nativo.

**09 — Retiro / Delivery**
Solo el concepto visual y la elección inicial: Retiro / Delivery. Sin inventar precios,
zonas, tiempos ni sucursales — usá placeholders (`$---`, `[PENDIENTE DE CONFIRMAR]`). No
diseñes la logística detrás.

**10 — Checkout foundation**
No hace falta el detalle fino todavía. Sí: estructura, campos mínimos, jerarquía, resumen,
CTA final. Tiene que sentirse ecommerce de Pancho Va!, no formulario empresarial.

**No diseñes todavía:** admin, dashboard, cuenta de usuario, fidelización, tracking,
páginas institucionales extensas.

---

## 7. Mobile first — de verdad

Pensá primero **390 × 844**. No diseñes desktop y lo reduzcas.

Prestá atención especial a: producto protagonista, alcance del pulgar, scroll, configurador,
selector de toppings, bottom sheets, carrito, CTA sticky, precio siempre visible, navegación.

Después adaptá a tablet y a **1440 desktop**, donde podés aprovechar espacio, cursor, hover
y composiciones más grandes — pero mobile manda la decisión, no al revés.

---

## 8. Motion — intención, no implementación

Las composiciones deben quedar listas para animarse después en código. No hace falta que
implementes el movimiento: sí que la composición **deje clara la intención**.

Marcá intención de motion especialmente en:

- **Hero** — entrada física del producto.
- **Scroll** — profundidad y layering.
- **Ingredientes** — entrada/selección con sensación física, no un simple fade.
- **Configurador** — el producto responde visiblemente a lo que elegís.
- **Add to cart** — feedback memorable y corto.
- **Transiciones** — cambio de estado que no se sienta como navegación genérica de página.

No llenes todo de movimiento. Una o dos interacciones realmente memorables valen más que
veinte animaciones decorativas.

---

## 9. Assets — con qué contamos

**Hoy el repositorio no tiene ningún asset oficial.** No asumas que existe un paquete de
marca completo.

Podés usar: material del repositorio si existe, material oficial público de Pancho Va!, y
placeholders visuales **claramente identificables como tales**.

**Nunca:** inventes ingredientes o productos y los hagas pasar por reales, ni presentes
producto artificial como si fuera fotografía oficial.

Cuando falte un asset crítico (logo vectorial, tipografía gótica exacta, ingredientes
fotografiados por separado), diseñá el sistema para que ese asset se pueda **reemplazar
después sin rediseñar el componente** — definí las cosas por su rol (el pan, la salchicha,
el gusto, la salsa), no por el archivo específico que las representa hoy.

---

## 10. Copy

Poco texto. Directo. Pancho Va! no explica, muestra.

Evitá: párrafos largos, marketing corporativo, "experiencia culinaria" y cualquier
vocabulario de restaurante premium genérico. Los slogans que uses tienen que sonar a algo
que la marca diría — no inventes eslóganes nuevos por tu cuenta más allá de lo necesario
para completar la maqueta.

Donde falte contenido confirmado: `[COPY PENDIENTE]`.
Donde falte un precio: `$---`.
**No los inventes.**

---

## 11. Avoid

- Shopify genérico.
- Clon de PedidosYa.
- Grillas infinitas de cards idénticas.
- Interfaz SaaS.
- Cyberpunk.
- Negro + neón sin identidad propia.
- Minimalismo elegante y neutro.
- Brutalismo ilegible.
- 3D plástico o sin justificación funcional.
- Exceso de texto.
- Motion gratuito / ornamental constante.
- UI tan artística que dificulta comprar.
- Esquinas redondeadas estilo app SaaS por todos lados.
- Cualquier componente que podría pertenecer a cualquier restaurante — si no tiene el
  logo, tiene que seguir pareciendo Pancho Va!.

**Prueba de cada superficie:** si le saco el logo, ¿todavía se ve como algo hecho
específicamente para Pancho Va!? Si la respuesta es no, falta personalidad.

---

## 12. Libertad creativa

Tenés libertad real para proponer una solución superior a la que este prompt sugiere.
Podés alterar composición, proponer interacciones nuevas, desafiar layouts, crear sistemas
gráficos propios, mejorar jerarquías, encontrar relaciones nuevas entre secciones.

**Lo que no podés cambiar sin proponerlo explícitamente y marcarlo como propuesta:**

- La dirección PANCHOLAB.
- El producto como protagonista absoluto.
- Mobile first.
- Una UX de compra sencilla.
- La identidad fundamental de la marca (negro/blanco, gótica, irreverencia, humor).
- El principio 80/20.
- El alcance de superficies definido en §6.

No busco un ejecutor de wireframe textual. Busco que uses tu criterio de diseño para
encontrar la mejor versión posible de esta dirección — con objetivos, jerarquías,
personalidad y restricciones claras, no un layout dictado línea por línea.

---

## 13. Handoff a Claude Code

El resultado tiene que quedar preparado para implementarse después en código
(Next.js + TypeScript + Tailwind + Motion — sin 3D, sin GSAP por ahora). No hace falta
documentación exhaustiva. Necesito **decisiones visuales inequívocas**:

- Dimensiones y layout por breakpoint (390 mínimo, 1440 principal).
- Jerarquía visual de cada superficie.
- Comportamiento responsive.
- Estados de cada componente interactivo.
- Intención de motion en los puntos del §8.
- Componentes reutilizables y su relación entre sí.
- Qué asset se usó en cada lugar, y cuáles son placeholder.
- Las interacciones que importan (qué pasa al tocar un gusto, al agregar, al abrir el carrito).

No necesito que generes backend, Supabase, base de datos, API ni autenticación. Ese trabajo
no existe todavía y no es parte de esta tarea.

---

## 14. Entregable esperado

1. Foundation visual aplicada (§01).
2. Hero PANCHOLAB (§02).
3. Transición hero → producto (§03).
4. Menú / descubrimiento (§04).
5. Producto / configurador (§05).
6. Estados de ingredientes (§06).
7. Add-to-cart (§07).
8. Carrito (§08).
9. Retiro / Delivery (§09).
10. Checkout foundation (§10).
11. Mobile 390 resuelto como prioridad, no como adaptación.
12. Adaptación a desktop 1440.
13. Notas de intención de motion en las superficies donde importa.
14. Lista de assets reales que vamos a necesitar reemplazar más adelante (qué es
    placeholder hoy y qué debería ser en producción).

No pidas ni generes: panel de administración, dashboard, cuenta de usuario, fidelización,
tracking, páginas institucionales extensas.
