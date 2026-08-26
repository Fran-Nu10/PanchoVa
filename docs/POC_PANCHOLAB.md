# POC PANCHOLAB — Dirección visual y arquitectura
### Fase 1 · Documento de arquitectura · **Sin código**

| | |
|---|---|
| **Fase** | 1 — Dirección visual + arquitectura de la POC |
| **Estado** | Propuesta · pendiente de aprobación |
| **Fecha** | 2026-08-26 |
| **Documento rector** | [`PANCHO_VA_PROJECT.md`](PANCHO_VA_PROJECT.md) — prevalece sobre este archivo |
| **Stack aprobado** | Next.js · TypeScript estricto · Tailwind · Motion |
| **Sin** | GSAP · Three.js · R3F · WebGL · 3D real |

> Este documento define **qué se va a construir y por qué**, no lo construye.
> Nada de lo que sigue se implementa hasta recibir aprobación explícita.

---

## 0. RESUMEN EJECUTIVO

La POC son siete escenas en **una sola ruta**. Su objetivo no es ser una home: es demostrar que
la narrativa puede convertirse en interfaz sin corte, y que detrás del espectáculo hay un
ecommerce real.

**Toda la arquitectura se apoya en una sola decisión técnica:**

> ### El producto es **un único escenario que nunca se desmonta**.
> Lo que cambia entre "hero" y "configurador" no es el componente. Es **quién manda sobre él**:
> primero el scroll, después el usuario.

Si el hero y el configurador fueran dos componentes distintos, siempre habría un corte —
por bueno que fuera el crossfade. Con un escenario único, el corte **no puede existir**,
porque nunca hay nada que reemplazar.

Todo lo demás en este documento se deriva de eso.

---

## 1. EL ESCENARIO ÚNICO (`PanchoStage`)

### 1.1 Qué es

Un componente persistente que renderiza el pancho como una pila de capas fotográficas
posicionadas en un espacio 2.5D (transforms + perspectiva + profundidad, sin WebGL).

Se monta en el primer frame de la experiencia y **no se desmonta nunca** hasta salir de la ruta.

### 1.2 La pila de capas

Cada capa se define por su **rol semántico**, no por su archivo. Esto es lo que permite
sustituir los assets de demo por fotografía profesional después, sin tocar los componentes.

| z | Rol | Naturaleza |
|---|---|---|
| 0 | `superficie` | Bandeja / papel / mesada |
| 1 | `sombra-contacto` | Sombra proyectada del producto |
| 2 | `pan` | Base |
| 3 | `salchicha` | Proteína |
| 4 | `gusto-a` | Topping (posición 1) |
| 5 | `gusto-b` | Topping (posición 2) |
| 6 | `gusto-c` | Topping (posición 3) |
| 7 | `salsa` | Salsa |
| 8 | `vapor` | Partícula / atmósfera |
| 9 | `marca` | Stickers, cartelería, manuscrito |

Contrato de cada capa:

```
Capa = {
  id, rol, z,
  asset: { src, estado: 'oficial' | 'publico-provisional' | 'derivado' | 'placeholder' },
  reposo:   { x, y, scale, rotate, blur, opacity },   // posición final "armado"
  despiece: { x, y, scale, rotate, blur, opacity },   // posición "explotado"
}
```

### 1.3 Los dos modos

El escenario tiene **un solo vocabulario de transforms** y **dos fuentes de mando**:

| Modo | Quién manda | Escenas |
|---|---|---|
| `narrativa` | El progreso de scroll `p ∈ [0,1]` | 1 · 2 · 3 (primera mitad) |
| `interfaz` | El estado de configuración | 3 (segunda mitad) · 4 · 5 · 6 · 7 |

**La misma capa, el mismo transform, distinto conductor.** Ese es el mecanismo entero.

### 1.4 La coreografía compartida — el detalle que hace que no haya costura

Existe **una única constante** que define cómo aterriza un ingrediente:

```
ATERRIZAJE = {
  y:       -140 → 0
  scale:   1.14 → 1
  rotate:  -7   → 0
  blur:    10   → 0
  opacity: 0    → 1
  spring:  { stiffness, damping, mass }   // una sola definición en todo el proyecto
}
```

- En la **escena 2**, esa curva se recorre según el scroll.
- En la **escena 4**, esa misma curva se recorre cuando el usuario toca un gusto.

Son literalmente los mismos números, importados del mismo archivo. El usuario aprende el
lenguaje visual mirando, y después lo usa tocando. **Esa continuidad es el producto.**

Si alguien duplica esas constantes en dos archivos, la POC pierde su razón de ser.

---

## 2. MAPA DE LAS SIETE ESCENAS

```
                narrativa ──────────────────►  ◄────────────── interfaz
   ┌─────────┬──────────────┬──────────────┬─────────────────────────────────┐
   │   E1    │      E2      │      E3      │   E4  ·  E5  ·  E6  ·  E7       │
   │ ENTRADA │  DESPIECE    │ TRANSFORMA-  │ CONFIGURAR · PRECIO · CARRITO   │
   │         │              │    CIÓN      │                                 │
   └─────────┴──────────────┴──────────────┴─────────────────────────────────┘
   scroll 0    scroll 0→1     scroll fin      scroll narrativo DESACTIVADO
        ▲                          │
        │                          ▼
        └──── "ver la intro" ──── el escenario se acopla y no vuelve solo
```

### 2.1 Máquina de estados

```
   intro ──scroll──► narrativa ──fin de scroll──► acople ──400ms──► configurando
     │                   │                                              │  ▲
     └───── saltar ──────┴──────────────────────────────────────────────┘  │
                                                          agregar ─────────┤
                                                          abrir carrito ───▼
                                                                        carrito
                                                                           │
                                                                        editar
                                                                           ▼
                                                                      configurando
```

**Regla dura:** una vez alcanzado `configurando`, el scroll narrativo queda **desactivado**
y su altura se colapsa. No se vuelve a la narrativa scrolleando hacia arriba: se vuelve
solo con el control explícito `ver la intro`.

Esto no es un detalle. Es lo que evita el conflicto de gestos entre el scroll de la
narrativa y el scroll del panel de opciones — el bug más probable de toda esta arquitectura.

### 2.2 Presupuesto de scroll

| Tramo | Scroll | Justificación |
|---|---|---|
| E1 | Estado inicial (sin scroll) | Impacto inmediato |
| E2 | ~160 vh | Suficiente para leer el despiece sin cansar |
| E3 | ~80 vh | El acople tiene que sentirse decidido, no lento |
| **Total narrativa** | **~240 vh** | Tres pantallas. Nunca ocho. |

Un hero que exige diez pantallas de scroll para llegar al producto contradice el principio
"la compra gana". 240 vh es el techo.

### 2.3 Dos puertas de entrada

| Visitante | Entrada por defecto |
|---|---|
| Primera visita | Narrativa completa desde E1 |
| Visita recurrente (marca local) | Directo a `configurando`, con `ver la intro` disponible |

El cliente que ya conoce la marca quiere comprar, no ver la película otra vez.
Para la presentación al dueño existe además un control de **reiniciar experiencia**.

---

## 3. LAS ESCENAS, UNA POR UNA

---

### E1 · ENTRADA

**Objetivo:** que se reconozca Pancho Va! antes de leer el nombre.

**Qué se ve**

1. Negro. Un instante de negro real, no un fondo gris.
2. **Un flash.** Un único destello blanco muy breve, y el producto aparece ya iluminado con
   estética de flash frontal — el lenguaje fotográfico propio de la marca (§7.3 del rector).
3. El pancho armado, grande, centrado, ocupando la pantalla con confianza.
4. El logo gótico, discreto, arriba.
5. La frase real de la marca: *"Hacemos todos tus panchos realidad"*.
6. Dos o tres elementos de la capa de marca (sticker, manuscrito) en los bordes, sin tocar
   nada legible.

**Por qué el flash**
Es el gesto fotográfico que la marca ya usa, cuesta casi nada (opacidad de una capa) y
resuelve el "impacto en los primeros segundos" sin animación compleja.

**Restricción de seguridad:** **un solo destello**, nunca repetido, nunca parpadeante.
Se suprime por completo con `prefers-reduced-motion`. Los destellos repetidos son un riesgo
de fotosensibilidad y no se usan.

**Afordancias desde el frame 1**
- indicador de scroll;
- **`saltar a la carta`** siempre visible y siempre alcanzable con el pulgar.

**Criterio:** alguien que conoce la marca la reconoce en menos de 2 segundos.

---

### E2 · DESPIECE

**Objetivo:** entender que el pancho se arma — sin una sola línea de instrucciones.

**Qué se ve**

El producto **se abre en sus capas** conforme baja el scroll. No se construye de cero:
se **despieza** y luego **se rearma**.

```
   scroll 0.0 ─────► 0.5 ─────────► 1.0
   armado          explotado        armado
                   (anatomía)       (resuelto)
```

**Por qué despiece y no construcción**
Explotar primero muestra **toda la anatomía a la vez** — que es exactamente la historia de
"elegí 3 gustos entre miles de combinaciones" — y después la resuelve. Construir de cero
cuenta lo mismo pero más lento y con menos impacto.

**Mecánica**
- Cada capa se separa en Z con desplazamiento propio (parallax real por capa).
- Las capas lejanas al plano de foco reciben `blur` progresivo.
- Sombra de contacto que se separa y se atenúa: es lo que da peso físico.
- Al rearmar, cada capa recorre la constante `ATERRIZAJE`.

**Etiquetado**
Cuando una capa se separa, aparece una etiqueta breve de estilo manuscrito: `pan`,
`salchicha`, `gusto`, `salsa`. Enseña el vocabulario que la escena 4 va a usar.

**Criterio:** se entiende que el pancho se arma, sin texto explicativo.

---

### E3 · LA TRANSFORMACIÓN ← **escena crítica**

Tiene su propia sección completa. Ver **§4**.

---

### E4 · CONFIGURACIÓN

**Objetivo:** configurar sin instrucciones.

**Qué se ve**
- El escenario, acoplado arriba, con el pancho vivo.
- Grupo `gustos` con la regla visible: **`elegí 3 · te quedan 2`**.
- Chips de opción con miniatura real del ingrediente.
- Extras con recargo, marcados sin ambigüedad.

**Comportamiento**
- Tocar un gusto → la capa **aterriza** en el pancho con la constante `ATERRIZAJE`.
- Volver a tocarlo → la capa se levanta y sale, con la misma curva invertida.
- Al llegar al límite, los chips no seleccionados se atenúan y el contador lo explica.
  **No se bloquea en silencio**: siempre se dice por qué.
- Cada cambio actualiza el precio en el mismo frame.

**Reglas de la demo**
La mecánica de "3 gustos a elección" proviene de la ficha pública observada (§17.3 del
rector). En la POC se usa como **estructura de demostración**, rotulada como tal. Las reglas
reales — cuántos incluye cada producto, qué suma recargo, qué es incompatible — están
`[PENDIENTE DE CONFIRMAR]`.

**Criterio:** un usuario nuevo configura un pancho sin ayuda.

---

### E5 · PRECIO

**Objetivo:** que en ningún momento haya duda de cuánto cuesta.

**Decisión de diseño:** el precio **no se revela al final**. Está presente desde el momento
del acople, fijo, siempre visible.

**Qué se ve**
- Barra de precio anclada, sobre el área segura inferior.
- El número **rueda** al cambiar (transición corta, legible, nunca ilegible a mitad de camino).
- Desglose opcional en formato **ticket**: base + extras.

**Rótulo obligatorio:** `valores de demostración`.
No tenemos precios confirmados y los observados en agregadores están vetados (§17.5 del
rector). La barra está diseñada para que los precios reales entren después sin rediseño.

**Criterio:** en ningún frame de la experiencia el precio es ambiguo o está tapado.

---

### E6 · AGREGAR AL CARRITO

**Objetivo:** que agregar se sienta especial **sin hacer esperar a nadie**.

**Separación obligatoria en dos tiempos:**

| | Cuándo | Qué |
|---|---|---|
| **Función** | < 100 ms, inmediato | El botón confirma, el contador del carrito sube, el estado ya cambió |
| **Espectáculo** | Después, encima | El pancho se envuelve en papel y vuela al carrito; **se imprime un ticket** con la configuración |

El espectáculo es **interrumpible**: si el usuario toca cualquier cosa, se corta y no pasa nada.

**Por qué el ticket**
Pancho Va! ya usa tickets y cartelería como lenguaje propio. El ticket es el comprobante
físico de *tu* combinación — convierte una acción de ecommerce en un objeto de marca.

**Criterio:** el feedback funcional llega **antes** de que empiece la animación.

---

### E7 · CARRITO

**Objetivo:** demostrar que detrás del espectáculo hay un ecommerce real.

**Qué se ve**
- Panel de carrito con cada línea mostrando **el pancho construido y sus gustos**, no un
  nombre genérico.
- Cantidad, eliminar, total.
- **Editar** → reabre el configurador **con esa configuración exacta cargada**.
- Selector **Retiro / Delivery**.

**Sobre el selector Retiro / Delivery**
Entra porque la demo debe comunicar que estamos diseñando un ecommerce completo.
El flujo de delivery es **demo** y se rotula `[PENDIENTE DE DEFINICIÓN OPERATIVA]`.
No hay zonas, tarifas, geocoding, repartidores, tracking ni lógica logística. Eso es Fase 9.

**Criterio:** se puede editar la personalización de un ítem ya agregado y recuperar el estado
exacto. Esta es la prueba de que no es una maqueta.

**La POC termina acá.** No hay checkout.

---

## 4. LA TRANSICIÓN CRÍTICA · `animación → configurador`

Esta sección es la razón de existir de la POC.

### 4.1 El problema

Lo que **no** queremos:

```
   animación ──► termina ──► aparece un ecommerce tradicional
```

Lo que queremos:

```
   animación ──► se transforma ──► ecommerce
```

La diferencia no es la calidad del crossfade. Es que **no haya nada que reemplazar**.

### 4.2 El mecanismo, en tres tiempos

**Tiempo 1 — Resolución (final de E2)**
El pancho termina de rearmarse y queda entero, centrado, quieto. El scroll narrativo llega
a su fin. La copia narrativa se desvanece.

**Tiempo 2 — El gancho visual**
Una sola capa de gusto **no aterriza**. Queda suspendida sobre el pancho, flotando,
con su sombra separada.

Debajo aparece un control. Y una línea manuscrita:

> **"Ahora armalo vos."**

Ese ingrediente suspendido es la bisagra de toda la experiencia: es simultáneamente
el último gesto de la animación y el primer elemento de la interfaz.

**Tiempo 3 — El acople (~400 ms)**
Tres cosas en paralelo, sobre el mismo escenario que ya estaba ahí:

1. el escenario **cambia de geometría** (escala y posición hacia su sitio de interfaz);
2. el panel de opciones **entra desde abajo**;
3. la barra de precio **se ancla**.

El producto no se desvanece, no reaparece, no se remonta. Solo cambia de tamaño y de sitio.

### 4.3 La garantía técnica de que no hay salto

El momento exacto del traspaso de mando:

```
   1. al final de la narrativa, los valores de cada capa se CONGELAN
   2. el estado de configuración se INICIALIZA con esos mismos valores congelados
   3. el mando pasa de scroll → estado
   4. como los valores de partida son idénticos, no hay salto posible
```

**Congelar, igualar, entregar.** No es un crossfade entre dos cosas: es la misma cosa
cambiando de conductor.

Durante el acople, los transforms **internos** de las capas quedan quietos; lo único que
se anima es la **geometría del contenedor**. Así el usuario percibe una cámara que retrocede,
no un producto que se reorganiza.

### 4.4 Condiciones que la implementación debe respetar

| # | Condición | Por qué |
|---|---|---|
| 1 | El escenario **nunca** se desmonta ni se re-monta | Cualquier remonte reintroduce el corte |
| 2 | Todo ocurre en **una sola ruta** | Una transición de ruta desmonta el árbol |
| 3 | El escenario **no** se renderiza condicionalmente por escena | Idem |
| 4 | Solo se animan `transform` y `opacity` | Evitar layout thrashing |
| 5 | Una sola definición de `ATERRIZAJE` en todo el proyecto | Es la costura invisible |
| 6 | Al terminar, el scroll narrativo se **desactiva y colapsa** | Evita el conflicto de gestos |

### 4.5 Salidas alternativas

| Situación | Qué pasa |
|---|---|
| `saltar a la carta` | Acople inmediato, sin narrativa. Mismo estado final. |
| `prefers-reduced-motion` | No hay narrativa: se entra directamente acoplado (§6.3) |
| Visita recurrente | Se entra acoplado |
| Fallo de carga de assets | Se entra acoplado con lo que haya. **La tienda nunca depende del hero.** |

Las cuatro desembocan en **el mismo estado**, no en pantallas distintas.

---

## 5. MOBILE 390 × 844 — DISEÑADO DESDE CERO

**No es desktop comprimido.** Es el punto de partida; desktop se deriva de acá.

### 5.1 Reparto de pantalla en estado `configurando`

```
   ┌───────────────────────────┐  0
   │  ░░░  ESCENARIO  ░░░      │
   │      (el pancho)          │     ~46% · 388px · sticky
   │                           │
   ├───────────────────────────┤  388
   │  ▁▁ asa de arrastre ▁▁    │
   │  elegí 3 · te quedan 2    │
   │  ┌────┐ ┌────┐ ┌────┐     │     panel scrolleable
   │  │chip│ │chip│ │chip│     │     ~44%
   │  └────┘ └────┘ └────┘     │
   │  ┌────┐ ┌────┐ ┌────┐     │
   ├───────────────────────────┤
   │  $ ---        [ AGREGAR ] │     barra fija · zona del pulgar
   ├───────────────────────────┤
   │        área segura        │
   └───────────────────────────┘  844
```

### 5.2 Reglas de diseño táctil

| Regla | Valor |
|---|---|
| Área táctil mínima | 44 × 44 px, sin excepción |
| CTA principal | Siempre dentro del tercio inferior |
| Precio | Siempre visible, nunca tapado por el panel |
| Producto | Siempre parcialmente visible, incluso con el panel expandido |
| Hover | **No existe.** Ninguna afordancia depende de hover |
| Scroll horizontal | Solo para categorías. Nunca para elegir gustos |
| Overflow horizontal | Cero, en todos los estados |

### 5.3 Reglas de gestos

- El panel se arrastra para expandir/colapsar, con dos posiciones estables.
- **Al expandir, el producto nunca queda tapado del todo**: se reserva siempre una franja
  visible, porque el usuario tiene que ver aterrizar el ingrediente que acaba de tocar.
  Si no ve el resultado, el configurador pierde todo su sentido.
- Un solo scroll activo por vez. Nunca narrativa y panel compitiendo.
- Tocar el producto lo amplía momentáneamente (mirada de cerca).

### 5.4 Viewport y áreas seguras

- Alturas con `dvh`, nunca `vh` fijo: la barra del navegador de iOS cambia de tamaño al
  scrollear y rompe cualquier layout anclado a `vh`.
- `env(safe-area-inset-bottom)` en la barra de precio.
- El escenario acoplado se dimensiona con la altura **estable**, para que el colapso de la
  barra del navegador no lo haga saltar.

### 5.5 Derivación a otros tamaños

| Breakpoint | Composición |
|---|---|
| **390 × 844** | Origen. Escenario arriba, panel abajo, precio anclado |
| 768 × 1024 | Escenario mayor, panel en dos columnas, precio anclado |
| 1440 × 900 | Escenario a la izquierda (~55%), opciones a la derecha, precio en el panel derecho |
| Ultrawide | Ancho máximo con contención; el escenario no se estira sin límite |

El acople de E3 tiene una geometría destino por breakpoint. **El mecanismo es el mismo;
solo cambian los números.**

---

## 6. ACCESIBILIDAD Y DEGRADACIÓN

### 6.1 Base

- Foco visible en todo elemento interactivo.
- Toda la configuración operable por teclado.
- Los chips son controles reales con estado, no `div` con `onClick`.
- El contador de gustos se anuncia a lectores de pantalla al cambiar.
- Contraste suficiente en precio, opciones y botones, sobre fondo negro y sobre fotografía.
- La capa de marca es decorativa y se oculta a tecnología asistiva.

### 6.2 Regla de la capa gráfica

Stickers, tachones y manuscritos **nunca** se superponen a precio, opciones, botones,
carrito ni navegación. Viven en fondos, separadores, encabezados y estados vacíos.

### 6.3 `prefers-reduced-motion` — una composición distinta, no una mutilada

No es "lo mismo sin animación". Es otra puesta en escena:

| Escena | Versión con motion reducido |
|---|---|
| E1 | Hero compuesto y estático. **Sin flash.** |
| E2 | **Lámina de despiece estática**, con las capas separadas y etiquetadas. Se lee de un vistazo lo que la animación contaba en el tiempo |
| E3 | No hay transformación: se entra directamente acoplado |
| E4–E7 | Cambios de estado instantáneos, crossfade ≤ 120 ms |

La lámina estática de E2 es, a su manera, tan comunicativa como la animación. Esa es la vara.

### 6.4 Dispositivos débiles

Degradación por capas, en este orden: primero cae el vapor, después el blur por capa,
después el parallax, y por último la separación en Z. **El producto y la compra nunca caen.**

---

## 7. ASSETS

### 7.1 Necesidades por escena

| Escena | Necesita | Precisión requerida |
|---|---|---|
| E1 | Producto armado recortado · fondo/superficie · logo · 2–3 stickers | Alta: es la primera impresión |
| E2 | **Capas separadas**: superficie, pan, salchicha, 3 gustos, salsa, vapor, sombra | **Máxima. Es la dependencia crítica** |
| E3 | Ninguno nuevo | — |
| E4 | Miniatura por opción + la capa correspondiente de cada gusto | Media-alta |
| E5 | Ninguno (tipografía) | — |
| E6 | Papel/packaging · gráfico de ticket | Media |
| E7 | Miniatura del producto construido · iconos | Media |

### 7.2 Clasificación honesta

| Clase | Qué hay | Detalle |
|---|---|---|
| **Disponibles hoy** | **Nada** | El repositorio no contiene ningún asset (§19.1 del rector) |
| **Públicos utilizables provisionalmente** | Producto armado · local · equipo · logo en raster | De canales oficiales públicos de Pancho Va!. Calidad y recorte variables |
| **Derivados controlados** | Recortes RGBA, sombras, superficie, vapor, composición | Generados a partir de lo anterior. Nunca inventados |
| **Placeholders inevitables** | **Ingredientes individuales aislados** · logo vectorial · tipografía gótica real | Casi con certeza no existen públicamente por separado |

### 7.3 El problema real, dicho sin vueltas

**La escena 2 pide ingredientes fotografiados por separado. Eso es exactamente lo que no
tenemos y no vamos a pedir todavía.**

Hay dos caminos:

---

**PLAN A — Capas reales separadas**
Requiere producción fotográfica: cada ingrediente sobre fondo limpio.
Es el resultado ideal. **Requiere contactar al dueño**, que es justo lo que decidimos posponer.
→ **Descartado para esta POC.**

---

**PLAN B — Despiece por máscaras sobre fotografía real ← recomendado**

En lugar de fotografiar ingredientes sueltos, **se recompone una fotografía real del producto**:
se derivan máscaras de las regiones que ya existen en esa foto (pan, salchicha, zona de
toppings, salsa) y cada región se trata como una capa.

**Por qué es legítimo:** no inventa nada. Son los píxeles reales del producto real de Pancho Va!,
separados y vueltos a componer. No se crea un ingrediente que no exista, no se modifica una
receta, no se presenta CGI como fotografía.

**Limitación honesta:** separar regiones de una sola foto deja huecos detrás.

**Mitigación:** distancia de separación **acotada**, blur en las capas lejanas y sombra
interpuesta. Los huecos no llegan a verse. A cambio, el despiece es más contenido y menos
espectacular que con capas reales — y hay que aceptarlo.

**Consecuencia de alcance:** la escena 2 se dimensiona a las capas que el Plan B permita
producir con calidad. **Menos capas bien resueltas antes que muchas capas con bordes sucios.**
Un recorte con halo sobre fondo negro arruina la percepción premium más rápido que cualquier
otra cosa de esta lista.

---

### 7.4 Trazabilidad — modo auditoría

Cada asset lleva su estado (`oficial` · `publico-provisional` · `derivado` · `placeholder`).

**Problema:** marcar visiblemente cada asset provisional arruinaría la demo.
**Solución:** un **modo auditoría** que se activa con un control discreto y superpone el estado
de cada asset sobre la escena.

Así la demo se ve impecable, y al mismo tiempo podemos mostrar en cualquier momento —
al dueño incluido — exactamente qué es provisional y qué no. Honestidad sin sacrificar impacto.

### 7.5 Sustituibilidad (requisito de arquitectura)

Las capas se definen por **rol**, no por archivo. Reemplazar la fotografía de demo por
fotografía profesional debe ser **cambiar el manifiesto de assets**, sin tocar un solo componente.

Si sustituir un asset obliga a reescribir un componente, la arquitectura está mal.

### 7.6 Producción a solicitar después de la demo

Documentado ahora, pedido después: pan · salchicha · toppings · salsas · ingredientes ·
producto armado · packaging · manos/interacción · cocina/local.

Requisitos técnicos que tendremos que especificar: fondo limpio y separable, cámara y foco
fijos entre tomas (para que las capas apilen bien), iluminación consistente y una toma de
referencia del producto armado con esa misma cámara.

---

## 8. ESTRUCTURA DE PÁGINAS Y COMPONENTES

> Propuesta. **No implementada.**

### 8.1 Árbol

```
app/
  layout.tsx
  page.tsx                     ← la experiencia POC · RUTA ÚNICA

components/
  stage/
    PanchoStage.tsx            ← NÚCLEO. Persistente. Nunca se desmonta
    StageLayer.tsx             ← una capa fotográfica
    useStageGeometry.ts        ← geometría destino por breakpoint y por fase
    useStageChoreography.ts    ← traduce (modo, entrada) → transforms por capa
  narrative/
    NarrativeScroller.tsx      ← contenedor de scroll · se COLAPSA al acoplar
    SceneIntro.tsx             ← E1
    SceneExploded.tsx          ← E2
    LayerLabel.tsx             ← etiquetas manuscritas
    SkipIntro.tsx              ← salida siempre disponible
  config/
    ConfiguratorPanel.tsx      ← E4 · sheet en mobile, columna en desktop
    OptionGroup.tsx
    OptionChip.tsx
    RuleCounter.tsx            ← "te quedan 2"
  commerce/
    PriceBar.tsx               ← E5 · anclada
    AddToCartButton.tsx        ← E6 · función y espectáculo separados
    WrapAndFlyEffect.tsx       ← E6 · interrumpible
    Ticket.tsx                 ← objeto de marca
    CartPanel.tsx              ← E7
    CartLine.tsx
    FulfillmentToggle.tsx      ← Retiro / Delivery (demo)
  brand/
    Logo.tsx
    StickerLayer.tsx           ← decorativa · fuera del árbol de accesibilidad
    Handwritten.tsx
  dev/
    AssetAuditOverlay.tsx      ← modo auditoría (§7.4)
    DemoControls.tsx           ← reiniciar experiencia para la presentación

lib/
  motion/
    choreography.ts            ← ATERRIZAJE y demás constantes · FUENTE ÚNICA
    reducedMotion.ts
  experience/
    usePhase.ts                ← máquina de estados (§2.1)
    useNarrativeProgress.ts    ← scroll → p ∈ [0,1]
  builder/
    useBuilder.ts              ← estado de construcción + reglas
    rules.ts
    price.ts
  cart/
    useCart.ts                 ← estado + persistencia
  data/
    provider.ts                ← INTERFAZ del data provider
    localProvider.ts           ← implementación demo
    types.ts
  assets/
    manifest.ts                ← rol → archivo + estado (§7.5)

content/demo/                  ← datos de demostración, rotulados
```

### 8.2 Los cuatro archivos que deciden si esto funciona

| Archivo | Por qué es crítico |
|---|---|
| `PanchoStage.tsx` | Si se desmonta alguna vez, la POC pierde su tesis |
| `choreography.ts` | Fuente única de la física. Si se duplica, aparece la costura |
| `usePhase.ts` | Gobierna el acople y el colapso del scroll narrativo |
| `manifest.ts` | Es lo que permite cambiar assets de demo por fotografía real sin tocar componentes |

Todo lo demás es reemplazable. Estos cuatro, no.

### 8.3 Modelo de datos de la demo

Alineado con §13.4 del rector, reducido a lo que la POC necesita:

```
Producto        { id, nombre, descripcion, capasBase[], precioBase, grupos[] }
GrupoOpciones   { id, nombre, regla: { min, max }, opciones[] }
Opcion          { id, nombre, rol, miniatura, capa, recargo }
Construccion    { productoId, seleccionPorGrupo }
LineaCarrito    { id, construccion, cantidad, precioUnitario }
```

`Construccion` es lo que permite que **editar** en el carrito restaure el estado exacto.
Guardamos la construcción, no una descripción de texto.

**Todos los valores concretos son de demostración y están rotulados.**

---

## 9. DEFINICIÓN DE TERMINADO

La POC está lista cuando **todas** estas afirmaciones son verificables. No antes.

### 9.1 La tesis

- [ ] El escenario nunca se desmonta entre la narrativa y el configurador — comprobable en las herramientas de desarrollo.
- [ ] `ATERRIZAJE` está definido en un solo archivo y lo consumen tanto E2 como E4.
- [ ] En el acople no hay salto visible de posición, escala ni opacidad.
- [ ] Existe la escena 3 con el ingrediente suspendido y "Ahora armalo vos.".

### 9.2 El ecommerce real

- [ ] Se puede configurar respetando la regla de cantidad, con el contador explicando el límite.
- [ ] El precio cambia en el mismo frame que la selección.
- [ ] Agregar al carrito da feedback funcional en menos de 100 ms, con la animación aún corriendo.
- [ ] La animación de agregar es interrumpible.
- [ ] El carrito lista, edita, elimina y totaliza.
- [ ] **Editar una línea restaura la configuración exacta.**
- [ ] El selector Retiro / Delivery existe y está rotulado como demo.
- [ ] El carrito persiste al recargar.

### 9.3 Mobile

- [ ] En 390 × 844 no hay overflow horizontal en **ningún** estado.
- [ ] El precio está siempre visible; el CTA siempre en el tercio inferior.
- [ ] El producto nunca queda completamente tapado por el panel.
- [ ] Nada depende de hover.
- [ ] Con el panel expandido y la barra del navegador colapsando, nada salta.
- [ ] Probado en un dispositivo real, no solo en el simulador del navegador.

### 9.4 Degradación

- [ ] Con `prefers-reduced-motion` la experiencia es completa y digna, no mutilada.
- [ ] `saltar a la carta` está disponible desde el primer frame.
- [ ] Si un asset no carga, la tienda sigue siendo usable.

### 9.5 Honestidad

- [ ] Ningún precio, producto, ingrediente ni promoción inventado.
- [ ] Todo valor de demostración está rotulado.
- [ ] El modo auditoría revela el estado de cada asset.
- [ ] Ningún producto artificial se presenta como fotografía oficial.

### 9.6 El test del hero (§22.2 del rector)

- [ ] ¿Hace el producto más deseable?
- [ ] ¿Hace reconocible a Pancho Va!?
- [ ] ¿Demuestra algo técnicamente diferencial?
- [ ] ¿Desemboca naturalmente en una compra?

**Si alguna es "no", la dirección se replantea antes de seguir construyendo.**

---

## 10. RIESGOS TÉCNICOS — antes de escribir código

Ordenados por probabilidad × daño.

### R1 · Conflicto de gestos en el acople — **alto / alto**
El scroll narrativo y el scroll del panel compiten y el usuario queda atrapado.
→ **Mitigación:** al acoplar, el scroll narrativo se desactiva **y su altura se colapsa** (§2.1).
Es la mitigación más importante del documento.

### R2 · Viewport dinámico de iOS — **alto / alto**
La barra del navegador colapsa al scrollear; todo lo anclado a `vh` salta.
→ `dvh`, altura estable para el escenario, `env(safe-area-inset-*)`, prueba en iPhone real.

### R3 · Peso de las capas y LCP en mobile — **alto / alto**
Muchas capas grandes con transparencia hunden la carga inicial.
→ Presupuesto explícito de peso y de número de capas **antes** de implementar.
AVIF/WebP con alfa, tamaños responsive, precarga solo de las capas de E1, el resto progresivo.
→ **Hay que fijar ese presupuesto en la aprobación de esta fase.**

### R4 · Calidad de recorte sobre negro — **alto / alto**
Un halo o un borde sucio destruye la percepción premium al instante.
→ Menos capas bien resueltas antes que muchas mediocres. Revisión de bordes al 100% de zoom.

### R5 · Remonte accidental del escenario — **medio / crítico**
Un render condicional, una key que cambia o una transición de ruta desmontan el árbol y
reaparece el corte que toda la POC intenta eliminar.
→ Ruta única, escenario nunca condicional, key estable. Verificable.

### R6 · Jank en el despiece — **medio / alto**
Animar cualquier cosa que no sea `transform`/`opacity`, o usar eventos de scroll sin
sincronizar con el frame.
→ Solo `transform`/`opacity`, promoción de capas controlada, medición en gama media.
El blur por capa es caro: **es el primer candidato a caer** en la degradación (§6.4).

### R7 · Ida y vuelta carrito ↔ configurador — **medio / medio**
Editar una línea y perder o mezclar el estado.
→ Guardar `Construccion` completa por línea; el configurador se hidrata desde ahí.

### R8 · La animación de agregar bloquea — **medio / alto**
Contradice directamente el principio "la compra gana".
→ Función y espectáculo separados por diseño (§E6). El espectáculo es interrumpible.

### R9 · Motion reducido tratado como un `if` al final — **medio / medio**
Si se deja para el final, sale una versión mutilada.
→ La lámina estática de E2 se diseña **junto** con la animada, no después.

### R10 · Assets provisionales que no se pueden reemplazar — **bajo / alto**
Si el archivo se acopla al componente, cambiar la foto obliga a reescribir código.
→ `manifest.ts` por rol semántico (§7.5).

### R11 · Ambición de escena mayor que los assets disponibles — **alto / medio**
El Plan B no da para diez capas. Diseñar para diez y descubrirlo tarde cuesta la escena entera.
→ **Fijar el número de capas al inicio de la implementación**, después de probar el recorte
sobre una foto real. Primera tarea de la Fase 2, antes de cualquier componente.

---

## 11. LO QUE LA POC NO HACE

Checkout · pagos · cuentas de usuario · carta completa · categorías · backend ·
panel de administración · stock · zonas y tarifas de delivery · geocoding · tracking ·
multi-local con disponibilidad real · Panchostore · multi-idioma · SEO · analítica.

El selector Retiro / Delivery **sí** aparece, como elemento conceptual y rotulado como demo.

---

## 12. QUÉ NECESITO QUE SE APRUEBE

| # | Decisión | Recomendación |
|---|---|---|
| 1 | **Escenario único persistente** como arquitectura central | Aprobar. Todo lo demás depende de esto |
| 2 | **Despiece + rearmado** en E2 (en vez de construcción de cero) | Aprobar |
| 3 | **El gancho**: ingrediente suspendido + "Ahora armalo vos." | Aprobar |
| 4 | **Plan B de assets** (despiece por máscaras sobre foto real) | Aprobar, con alcance de capas a fijar tras la primera prueba de recorte |
| 5 | **Colapsar el scroll narrativo al acoplar** | Aprobar. Es la mitigación de R1 |
| 6 | **Entrada directa para visitantes recurrentes** | Aprobar |
| 7 | **Precios de demostración rotulados** en E5 | Confirmar que es aceptable para la demo |
| 8 | **Presupuesto de peso y número máximo de capas** | **Necesito un valor.** Propongo un techo conservador para mobile y lo ajustamos con medición real |
| 9 | Flash en E1, único y suprimible | Aprobar |

**Pregunta abierta:** ¿la demo se presenta en un dispositivo controlado por nosotros o
puede abrirse en cualquier teléfono? Cambia cuánto podemos arriesgar en peso y en efectos.

---

## 13. SI SE APRUEBA — ORDEN DE TRABAJO PROPUESTO

Sin fechas: es orden de dependencia, no cronograma.

1. **Prueba de recorte** sobre una fotografía real → decide el número de capas de E2. *Antes que cualquier componente.*
2. Scaffolding: Next.js + TypeScript estricto + Tailwind + Motion.
3. `choreography.ts` y `manifest.ts` — las fuentes únicas, primero.
4. `PanchoStage` + `StageLayer` con capas de prueba.
5. Modo `narrativa` (E1, E2).
6. **El acople (E3).** El riesgo mayor, resuelto temprano.
7. Modo `interfaz` (E4) reutilizando la coreografía.
8. Precio (E5).
9. Agregar al carrito (E6) con función y espectáculo separados.
10. Carrito y edición (E7).
11. Composición de motion reducido.
12. Verificación en dispositivo real y medición de performance.

**El paso 6 va temprano a propósito.** Si el acople no funciona, hay que saberlo antes de
construir las otras seis escenas, no después.
