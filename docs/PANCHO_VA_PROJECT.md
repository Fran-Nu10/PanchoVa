# PANCHO VA! — ECOMMERCE PREMIUM
### Documento rector del proyecto · Fuente de verdad

| | |
|---|---|
| **Proyecto** | Pancho Va! Ecommerce Premium |
| **Cliente objetivo** | Pancho Va! Uruguay (`@panchova_uy`) |
| **Estado** | Fase 2 — Ecommerce flagship (implementación) |
| **Última actualización** | 2026-08-28 (desktop 1440) |
| **Repositorio** | `Fran-Nu10/PanchoVa` |
| **Rama de desarrollo** | `claude/pancho-va-ecommerce-j17qq3` |

---

## CÓMO USAR ESTE DOCUMENTO

Este archivo es la **fuente de verdad** del proyecto.

**Reglas de uso obligatorias:**

1. Antes de comenzar cualquier tarea importante del proyecto, este documento debe leerse completo.
2. Este documento tiene **prioridad sobre cualquier suposición** propia de quien ejecute la tarea.
3. Cuando se apruebe una decisión estructural (dirección creativa, arquitectura, tecnología, interacción principal, componente central, feature, regla UX, cambio de alcance), este documento **debe actualizarse** y debe agregarse una entrada al **Decision Log** (§20).
4. **No** se actualiza por detalles triviales. Queremos memoria útil, no ruido.
5. Nada se marca como `Aprobada` en el Decision Log si no fue aprobado explícitamente por el equipo/cliente.
6. Cualquier dato comercial sin confirmar se escribe literalmente como `[PENDIENTE DE CONFIRMAR]`.

---

## 1. VISIÓN

Estamos construyendo el **canal digital propio de Pancho Va!**: un ecommerce donde la personalidad de la marca, el producto y el acto de comprar son **una misma experiencia**, no tres cosas separadas.

Hoy existe una fractura. Pancho Va! tiene una identidad fortísima en Instagram y dentro del local — irreverente, callejera, divertida, con cultura propia y comunidad real. Pero en el momento exacto en que un cliente decide comprar, esa identidad **desaparece**: el cliente termina en una grilla de tarjetas de un marketplace, donde Pancho Va! es una foto más al lado de cualquier otra panchería.

Este proyecto elimina esa fractura.

**No estamos construyendo:**
- una web gastronómica convencional;
- una landing page;
- una plantilla de restaurante con el logo de Pancho Va! arriba.

**Estamos construyendo:**
> Una experiencia de compra donde el rasgo más singular del negocio — *construir tu pancho* — deja de ser un desplegable de opciones y pasa a ser el corazón de la experiencia digital.

La vara de calidad es la de un estudio digital gastronómico de primer nivel en 2026.

---

## 2. OBJETIVO COMERCIAL

Este proyecto se presenta inicialmente como **demo/propuesta a los dueños**.

> ### ⚠️ Separación obligatoria: tesis vs. hechos
>
> Todo lo de §2.1 y §2.2 es **tesis comercial**: una hipótesis de valor que sostiene el
> proyecto y que sirve para orientar el diseño. **No es un hecho confirmado.**
>
> Está **prohibido** presentar al dueño (o escribir en la demo, en la web o en cualquier
> material) como hechos las siguientes afirmaciones, hasta recibir información directa
> de Pancho Va!:
>
> - porcentajes de comisión de los agregadores;
> - propiedad o acceso real a los datos de sus clientes;
> - peso real de cada plataforma en su volumen;
> - rentabilidad o impacto en margen;
> - porcentaje de pedidos recurrentes.
>
> Los hechos verificados viven en §17. La tesis vive acá. No se mezclan.

### 2.1 Tesis comercial (hipótesis de trabajo)

No vendemos pantallas. La tesis es que Pancho Va! puede sumar un **canal propio** a los
canales que ya usa, y que ese canal le permite construir una **relación digital directa**
con sus clientes que hoy no tiene forma de construir.

**Lo que sí está verificado** (§17.2): su sitio propio es una página de mantenimiento; su
Linktree deriva a PedidosYa, Rappi y WhatsApp; su Instagram tenía 42.100 seguidores al
momento de la captura.

**Lo que es hipótesis** — y requiere confirmación de ellos:

| Hipótesis | Qué necesitamos para confirmarla |
|---|---|
| Existe margen recuperable en pedidos que hoy pasan por agregadores | Comisión real y volumen por canal |
| Hoy no pueden construir base de clientes propia | Qué datos reciben efectivamente de cada plataforma |
| Hay recompra suficiente para justificar un canal de relación | Frecuencia y ticket promedio |
| El canal propio puede absorber volumen | Capacidad de cocina en pico |

### 2.2 Los argumentos de valor (a validar con ellos)

1. **Relación directa.** Un canal donde el cliente vuelve a Pancho Va!, no a un marketplace: histórico de pedidos, combinaciones favoritas, recuperación de carrito, base para fidelización. *Alcance real sujeto a confirmación.*
2. **Marca.** Este es el argumento **más sólido y el único que no depende de datos ajenos**: el diferencial (las combinaciones, el humor, la cultura, `#lapeorpancheríadeluruguay`) no tiene dónde existir dentro de la ficha estándar de un agregador. En un canal propio es el producto.
3. **Control.** Precios, promociones, horarios, disponibilidad, lanzamientos, sorteos y Panchostore gestionados por ellos.
4. **Margen.** Potencialmente relevante, **pero no afirmable** hasta conocer comisiones y volumen reales.

**Posicionamiento aprobado:** agregadores como **adquisición** + ecommerce propio como **canal directo de relación y recompra**. Una capa adicional, no un reemplazo.

**Prohibido** venderle al dueño la fantasía de "eliminar PedidosYa/Rappi".

### 2.3 Reacción ideal del dueño

> *"Esto fue diseñado específicamente para Pancho Va!. Representa nuestra marca, mejora cómo vendemos, y podría convertirse realmente en nuestro ecommerce oficial."*

### 2.4 Honestidad estratégica

Los agregadores **no desaparecen**. Siguen siendo adquisición de clientes nuevos. La propuesta correcta es *canal propio complementario que construye la relación y la recompra*, no reemplazo total.

Y la segunda mitad de esa honestidad: **presentar la tesis como tesis**. Frente al dueño se dice "creemos que", no "ustedes pierden X%". Él conoce sus números; nosotros no. Inventarlos destruiría la credibilidad de todo lo demás.

---

## 3. IDENTIDAD DE PANCHO VA!

La marca ya tiene personalidad. **Nuestro trabajo no es inventarle otra identidad, sino traducirla a una experiencia digital de compra.**

### 3.1 Personalidad

Irreverente · juvenil · urbana · callejera · divertida · provocadora · informal · gastronómica · muy orientada a comunidad.

### 3.2 Elementos identitarios a preservar (no negociables)

- **Tipografía gótica del logo.** Elemento identitario central. Se conserva.
- **Lockup del logo**: `Pancho va!` con arcos `QUE PANCHES BIEN` (superior) y `DIE HUNGERKILLER` (inferior) — el guiño alemán conecta con la línea de salchichas alemanas del menú.
- **Blanco y negro como base**, no como "modo oscuro de moda".
- **Escritura manual y cartelería.** Los carteles escritos a mano (`PANCHO VA! $100`, `CERRADO`, `volvemos el 5/1`) son un código de marca real, no decoración.
- **Autodesprecio como humor de marca.** `#lapeorpancheríadeluruguay` es una de las cosas más valiosas de esta marca. Una web "premium" que se toma en serio a sí misma la destruiría.
- **Cultura de memes.** El humor es parte del producto, no una capa de comunicación separada.
- **Elementos gráficos deliberadamente imperfectos.** Stickers, tachones, fotocopia, ticket, señalización.
- **La personalización del pancho** como núcleo del negocio.

### 3.3 Territorio de lenguaje

- `Hacemos todos tus panchos realidad` — concepto central visible en bio.
- `#quepanchesbien`
- `#lapeorpancheríadeluruguay`
- `panchero` (quien atiende / prepara)
- `panchabasero` (comunidad — visto en destacado "GIFTS PANCHABASEROS")
- Vocabulario propio adicional: `[PENDIENTE DE CONFIRMAR: pedir glosario/guía de lenguaje de marca]`

### 3.4 Lo que NO debemos hacer con esta identidad

- "Elevarla" hasta volverla neutra y elegante.
- Reemplazar la gótica por una grotesca genérica "porque es más legible".
- Convertir la irreverencia en brutalismo digital ilegible.
- Usar el humor como excusa para una UX confusa.

---

## 4. PROBLEMA DIGITAL ACTUAL

### 4.1 Diagnóstico

1. **El sitio propio no existe operativamente.** `panchova.com.uy` devuelve una página de mantenimiento en WordPress ("El sitio estará disponible pronto. ¡Gracias por su paciencia!") con copyright *Pancho Va! 2021* y un enlace a Linktree. No hay carta, ni precios, ni ubicaciones, ni pedidos.
2. **El único destino real de la marca es un Linktree.** 42.100 seguidores → Linktree → PedidosYa / Rappi / WhatsApp / un menú alojado en un acortador. El activo digital más fuerte (la audiencia) desemboca en infraestructura de terceros.
3. **El diferencial se pierde exactamente donde importa.** El negocio se apoya en elegir 3 gustos entre miles de combinaciones. En un agregador eso es un desplegable. Toda la magia se aplana en el momento de la compra.
4. **La marca no puede hablar en el checkout.** Ni humor, ni cultura, ni upsell propio, ni sorteos, ni Panchostore, ni eventos.
5. **Dependencia de comisión y de reglas ajenas** en el canal de venta digital.

### 4.2 La oportunidad

La oportunidad **no** es "una web más linda". Es trasladar al ecommerce la característica fundamental del negocio:

**CONSTRUIR TU PANCHO.**

En una interfaz convencional eso sería:

```
Producto → desplegable de gustos → toppings → agregar
```

Nosotros queremos:

```
Descubrir → elegir → construir → transformar visualmente el producto
          → entender el precio → agregar → comprar
```

La personalización se convierte en experiencia. **Pero nunca puede complicar la compra.**

---

## 5. PRINCIPIOS DE PRODUCTO

Reglas que gobiernan toda decisión. Ante conflicto, gana el número más bajo.

1. **La compra gana.** Si algo aumenta la espectacularidad pero empeora comprar, se descarta o se degrada.
2. **La identidad no se sacrifica por "premium".** Premium aquí significa *ejecución impecable de esta marca*, no *elegancia genérica*.
3. **El producto real es el protagonista.** La tecnología sirve a la comida, nunca al revés.
4. **Claridad permanente.** Precio, ingredientes, opciones, disponibilidad y estado del carrito siempre legibles y sin ambigüedad.
5. **Mobile primero, de verdad.** No se diseña desktop y se comprime.
6. **Cada animación cumple una función.** Si no muestra producto, explica personalización, refuerza marca, orienta, da feedback o genera impacto en la demo: se elimina.
7. **Caos visual, orden funcional.** El desorden es estético. La UX es predecible.
8. **Nunca inventar información comercial.** Sin confirmación → `[PENDIENTE DE CONFIRMAR]`.
9. **Sin complejidad para demostrar capacidad técnica.** Si una solución compleja aporta poco, se simplifica.
10. **Todo lo que se construye debe poder crecer.** Arquitectura preparada para catálogo real, backend y administración, sin construirlos ahora.
11. **Filtro de valor percibido.** Ante cada propuesta: ¿el dueño lo nota? ¿hace el producto más deseable? ¿mejora conversión? ¿refuerza marca? ¿facilita operar? ¿justifica inversión? Si la respuesta es solo "queda lindo", no alcanza.

---

## 6. DIRECCIÓN CREATIVA — PANCHOLAB

**Estado: Aprobada** (ver Decision Log 2026-08-26).

### 6.1 Concepto

**PANCHOLAB** combina: panchería · cocina abierta · taller · laboratorio · personalización · cultura callejera · espectáculo gastronómico.

El pancho no se presenta como una fotografía dentro de una card. Se presenta como un **objeto gastronómico que el usuario construye**.

La cocina de Pancho Va! ya es un espectáculo a la vista: la barra de gustos, la elección, el armado. PANCHOLAB es **esa mesa de trabajo, digitalizada**.

### 6.2 Capa gráfica complementaria

Sobre la base PANCHOLAB se superpone una segunda capa inspirada en la irreverencia real de la marca, usada **de manera controlada**:

stickers · mensajes manuscritos · tachones · posters · tickets · etiquetas · microcopy humorístico · cartelería · señalización · lenguaje callejero · imperfección gráfica.

**Regla de control:** esta capa vive en superficies **no críticas** (fondos, separadores, encabezados, estados vacíos, confirmaciones, microcopy secundario). **Nunca** interfiere con precio, ingredientes, opciones, botones, carrito, checkout ni navegación.

### 6.3 Lo que PANCHOLAB no es

No es brutalismo digital gratuito. No es una web ilegible. No es un experimento WebGL. No es un portfolio de agencia disfrazado de tienda.

---

## 7. SISTEMA VISUAL

### 7.1 Paleta

**Base**
- Negro (fondo dominante, marca)
- Blanco
- Crema / hueso (papel, cartelería, tickets)
- Metal / acero (superficies de cocina, bandejas)
- Azulejo (pared de local)

**Acentos**
- Amarillo mostaza
- Rojo intenso (kétchup / salsa)
- Colores provenientes de ingredientes reales (queso, cheddar, papa, verde de la lechuga, morado de la remolacha, etc.)

**Prohibido:** convertir esto en una interfaz negra con neón genérico. El color viene de la comida y del papel, no de un theme de dashboard.

**Valores hex definitivos:** `[PENDIENTE DE CONFIRMAR: manual de marca / logo vectorial]`

### 7.2 Tipografía

| Rol | Uso | Estado |
|---|---|---|
| **Gótica de marca** | Logo, títulos de impacto, momentos identitarios | Fuente exacta `[PENDIENTE DE CONFIRMAR]` |
| **Grotesca funcional** | Precios, ingredientes, opciones, botones, navegación, checkout. Condensada, contundente, muy legible, contemporánea | Por definir |
| **Manuscrita** | Solo si existen assets reales de la marca. No se simula con una fuente "handwriting" genérica | `[PENDIENTE DE CONFIRMAR]` |

**Regla dura:** nunca sacrificar legibilidad en precio, ingredientes, opciones, botones, carrito, checkout ni navegación.

### 7.3 Fotografía

La comida tiene que verse **real, imperfecta, abundante, grasosa cuando corresponda, texturada, exagerada y apetecible**.

Buscar: flash frontal · contraste alto · primeros planos · macro · queso · salsa · fritura · vapor · textura · producto enorme · registro casi publicitario.

Evitar: estética de render plástico, comida "perfecta" de banco de imágenes, iluminación de estudio neutra.

**Los assets oficiales de Pancho Va! tienen prioridad absoluta.**

### 7.4 Materiales y superficies

Papel de estraza, servilleta, ticket térmico, cartón de packaging, acero de plancha, azulejo, marcador negro, cinta adhesiva, sticker despegado.

### 7.5 Tono

Directo, corto, con humor, en uruguayo. Nunca corporativo. Nunca "gourmet". El microcopy puede ser gracioso; el dato comercial nunca ambiguo.

### 7.6 Principio 80/20

> **80% producto real · 20% artificio digital.**

Queremos evitar que Pancho Va! parezca una marca inventada mediante CGI. Preferimos fotografía real, recortes RGBA controlados, profundidad, perspectiva, composición, parallax, capas, iluminación, motion físico, transformaciones y texturas reales.

---

## 8. MOTION

Motion es fundamental para este proyecto, pero **cada animación debe justificar su existencia** con al menos una de estas funciones:

1. mostrar mejor el producto;
2. explicar la personalización;
3. reforzar marca;
4. orientar la navegación;
5. dar feedback;
6. generar impacto durante la presentación.

### 8.1 Estrategia

- **Una o dos interacciones HERO realmente memorables.** No más.
- **Todo el resto: motion ligero y preciso.** Transiciones cortas, feedback inmediato, sin ornamento constante.

### 8.2 Regla de feedback

El feedback funcional ocurre **inmediatamente**. Nunca se hace esperar al usuario a que termine una animación para saber que su acción funcionó. La animación decora la confirmación; no la reemplaza ni la retrasa.

### 8.3 Obligatorio

- `prefers-reduced-motion` respetado con alternativa estática digna (no "la misma página sin nada").
- Degradación progresiva en dispositivos débiles.
- Sin scroll jank. Sin animar propiedades que fuercen layout.

### 8.4 Prohibido

Festival de animaciones. Scroll-jacking que impida llegar al producto. Loaders decorativos que retrasen la compra. Parallax en todo.

---

## 9. 3D

### 9.1 Cuándo está justificado

Cuando el 3D cumple una **función que la fotografía no puede cumplir**, típicamente:
- rotar/ver el producto construido desde otro ángulo;
- mostrar el apilado real de capas al configurar;
- una transición física entre estado narrativo y estado interfaz.

### 9.2 Cuándo NO está justificado

- "Porque queda moderno".
- Para representar comida que ya tenemos fotografiada mejor.
- Si cuesta performance en mobile sin aportar comprensión ni deseo.

### 9.3 Posición vigente

**La POC se hace sin 3D real.** Se resuelve con fotografía recortada en capas, composición 2.5D, profundidad, perspectiva, parallax, máscaras, blur, sombras y transforms.

Queremos demostrar primero cuánto se consigue con producto fotográfico real. El principio sigue siendo 80% producto real / 20% artificio digital.

**Estado: Aprobado.**

### 9.4 Protocolo para proponer 3D más adelante

3D no queda prohibido para el proyecto. Simplemente **no se incorpora preventivamente**. Para proponerlo hay que presentar, por escrito y para una escena concreta:

1. **Problema** que resolvería;
2. **Alternativa sin 3D** y por qué no alcanza;
3. **Beneficio visual** concreto;
4. **Impacto en mobile** (peso, FPS, batería);
5. **Coste de implementación**;
6. **Fallback** para dispositivos débiles y `prefers-reduced-motion`.

Sin esos seis puntos, no se evalúa. Lo mismo aplica a GSAP, Three.js, React Three Fiber y WebGL.

---

## 10. UX ECOMMERCE

### 10.1 Flujo canónico

```
Descubrir → categoría → producto → personalización → precio
         → carrito → retiro/delivery → datos mínimos → pago/confirmación
```

### 10.2 Principios obligatorios

- Mobile first.
- Precio siempre visible y siempre actualizado durante la personalización.
- Botones evidentes.
- Personalización comprensible (cuántos gustos van, cuántos quedan, qué suma recargo).
- Disponibilidad visible (producto agotado, local cerrado, fuera de horario).
- Feedback táctil inmediato.
- Carrito persistente.
- Edición sencilla de un ítem ya agregado (incluida su personalización).
- Checkout corto.
- Guest checkout (sin obligar a crear cuenta).
- Accesibilidad: foco visible, navegación por teclado, contraste suficiente, targets táctiles adecuados, labels reales.
- Buen rendimiento.

### 10.3 WhatsApp

Puede existir como **soporte**. No como sustituto obligatorio de la tienda. Si el pedido termina siempre en WhatsApp, no construimos un ecommerce: construimos un formulario caro.

### 10.4 Contra las cards genéricas

Evitar que toda la carta sea `foto / nombre / precio / botón` repetido veinte veces.

Podemos usar composición editorial, productos de distintos tamaños, fotografía protagonista, carruseles, listas, layouts asimétricos, categorías inmersivas, cartelería, tickets y displays gastronómicos.

**Pero** siempre con estructura predecible suficiente para comprar rápido. La regla práctica: *el usuario que ya sabe qué quiere debe poder comprarlo en menos pasos que en PedidosYa.*

---

## 11. MOBILE FIRST

Este ecommerce se diseña primero para celular. No se diseña desktop y luego se comprime.

### 11.1 Breakpoints mínimos a comprobar

- 390 × 844 (referencia principal)
- 768 × 1024
- 1440 × 900
- Ultrawide razonable

### 11.2 Cuidado especial

Gestos · scroll · viewport móvil dinámico (`100dvh`, barra del navegador) · teclado en pantalla · safe areas · overlays · sheets · modales · configurador · carrito · checkout · performance · imágenes · animaciones.

### 11.3 Reglas prácticas

- El precio y el CTA principal no pueden quedar tapados por el teclado ni por la barra del navegador.
- El configurador debe funcionar con el pulgar, en una mano.
- Sin overflow horizontal en ningún breakpoint.

---

## 12. PERFORMANCE

La sensación premium desaparece si el ecommerce funciona mal.

### 12.1 Objetivos

- Render inicial rápido.
- Imágenes optimizadas (formatos modernos, tamaños responsive, `width`/`height` declarados).
- Lazy loading fuera del viewport.
- Código dividido.
- Escenas pesadas cargadas progresivamente.
- Sin layout shift.
- Animaciones fluidas (`transform`/`opacity`).
- Sin scroll jank.
- Sin JS innecesario.

### 12.2 Restricciones

- Toda experiencia avanzada debe tener fallback.
- `prefers-reduced-motion` y degradación progresiva son requisitos, no extras.
- El hero no puede bloquear la posibilidad de comprar. Si el hero falla o tarda, la tienda sigue accesible.

### 12.3 Métricas objetivo

`[PENDIENTE DE DEFINIR: fijar presupuesto de performance concreto — peso de la home, LCP objetivo, CLS objetivo — al inicio de la Fase 1]`

---

## 13. ARQUITECTURA

### 13.1 Estado actual del repositorio

El repositorio arrancó **vacío** (sin código, dependencias ni assets), así que **elegimos el stack desde cero**, sin deuda. Ver §17.1.

**Estado a 2026-08-28:** la app existe. Next.js (App Router) + TypeScript estricto + Tailwind + Motion, con el diseño flagship implementado en `src/` y la fotografía en `assets/originals/design-handoff/` + `public/assets/`. Ver el Decision Log del 2026-08-28.

### 13.2 Stack aprobado

| Capa | Elección propuesta | Justificación |
|---|---|---|
| Framework | Next.js (versión estable) | Rutas, imágenes optimizadas, buen camino a producción y a Vercel |
| Lenguaje | TypeScript estricto | Catálogo, variantes y reglas de combinación tipadas |
| Estilos | Tailwind CSS | Velocidad de iteración manteniendo un sistema de tokens |
| Motion | Motion / Framer Motion | Cubre la mayoría del motion de interfaz |
| Motion avanzado | GSAP — **NO por ahora** | Se evalúa solo con el protocolo de §9.4 |
| 3D / WebGL | Three.js, React Three Fiber, WebGL — **NO por ahora** | Se evalúan solo con el protocolo de §9.4 |
| Datos | Data provider local abstraído | Migración futura a backend sin tocar la UI |
| Backend | Supabase — **fase posterior** | No en la fase visual |
| Pagos | Mercado Pago — **fase posterior** | No en la fase visual |
| Deploy | Vercel | — |

**Aprobado:** Next.js · TypeScript estricto · Tailwind CSS · Motion.

**No por ahora:** GSAP · Three.js · React Three Fiber · WebGL. No quedan prohibidos para el proyecto; no se incorporan hasta encontrar una limitación concreta que lo justifique, vía el protocolo de §9.4.

### 13.2.1 Caja de herramientas visual aprobada

La POC debe resolverse con:

fotografía real · PNG/WebP/AVIF con transparencia cuando corresponda · composición multicapa · transforms · perspectiva · profundidad · parallax · máscaras · blur · sombras · Motion · animación ligada a scroll cuando aporte.

**La comida debe mantenerse fotográfica y apetecible.** Ese es el límite que ninguna técnica puede cruzar.

**Regla:** no se agregan librerías porque estén de moda. Cada dependencia se justifica.

### 13.3 Capa de datos

**No se conecta Supabase durante la primera fase visual.**

Para la demo existe un **data provider local bien abstraído** — no datos hardcodeados dispersos por la UI. Conceptualmente:

```
la UI pide datos a un data provider
el data provider hoy lee de archivos locales
mañana lee de Supabase
la UI no se entera
```

Esto se decide **antes** de escribir la primera card de producto, porque es exactamente el punto donde estos proyectos se rompen.

### 13.4 Modelo de dominio inicial (borrador)

Estructura conceptual que la capa de datos deberá soportar, derivada del negocio real observado:

- `Categoria`
- `Producto` (nombre, descripción, foto, precio base, disponibilidad, categoría)
- `Variante` (tamaño / tipo de salchicha / versión vegana)
- `GrupoDeOpciones` (ej. "gustos", con regla `elegir N`)
- `Opcion` (gusto / topping / salsa, con recargo opcional)
- `Regla` (mínimos, máximos, incompatibilidades, recargos)
- `Combo` (producto + acompañamiento + bebida)
- `Promocion`
- `Local` (dirección, horarios, zonas de delivery, disponibilidad)

**Todos los valores concretos de este modelo están `[PENDIENTE DE CONFIRMAR]` hasta recibir la carta oficial.**

### 13.5 Estructura de assets

```
/assets
  /originals   → material entregado por Pancho Va!, sin modificar. Nunca se edita in situ.
  /derived     → recortes, optimizaciones y versiones web generadas a partir de originals.
```

Se ubica en la raíz mientras no exista framework. Al scaffoldear la app se decide cómo se expone públicamente. Ver `assets/README.md`.

---

## 14. ROADMAP

| Fase | Nombre | Contenido | Estado |
|---|---|---|---|
| **0** | **Fundación** | Auditoría del repo, investigación acotada, documento rector, decision log, inventario de assets, lista de pedidos al dueño, alcance de la POC | **Aprobada** (2026-08-26) |
| **1** | **Dirección visual + arquitectura de la POC** | Arquitectura exacta de las 7 escenas, qué ocurre visualmente en cada una, cómo se conectan, la transición crítica, assets por escena, estructura de componentes, criterios de éxito y riesgos técnicos. **Sin escribir código.** | **Aprobada** (2026-08-28) |
| **2** | **Ecommerce flagship (implementación)** | Home de 15 secciones, carta, categoría, producto/configurador, Armá el tuyo, carrito, checkout, locales y Store. Absorbe las 7 escenas de la POC y lo que eran las Fases 3–5 | **En curso** — mobile 390 y desktop 1440 hechos; tablet 768 pendiente |
| 6 | Backend | Supabase, catálogo administrable, pedidos | No iniciada |
| 7 | Pagos | Mercado Pago | No iniciada |
| 8 | Administración | Pedidos, estados, productos, disponibilidad, promociones, métricas | No iniciada |
| 9 | Operación de delivery | Zonas, tarifas, geocoding, logística, tracking | No iniciada |

**No se pasa automáticamente de una fase a la siguiente.** Cada fase requiere aprobación explícita.

---

## 15. ALCANCE ACTUAL

### 15.1 Fase 0 — Fundación (cerrada)

Auditoría del repositorio · investigación pública acotada · documento rector · Decision Log · inventario de assets · lista de información a solicitar · alcance de la POC · convención de carpetas de assets.

**Estado: aprobada el 2026-08-26.**

### 15.1.1 Ahora (Fase 1 — Dirección visual + arquitectura de la POC)

Documento de arquitectura de la POC, sin escribir código:

1. Arquitectura exacta de las siete escenas.
2. Qué ocurre visualmente en cada una.
3. Cómo se conectan.
4. La transición crítica `animación → configurador`, definida al detalle.
5. Assets que necesita cada escena.
6. Clasificación de assets: disponibles / públicos utilizables provisionalmente / a crear / placeholders inevitables.
7. Estructura inicial de páginas y componentes, sin implementarla.
8. Qué debe estar terminado para considerar exitosa la POC.
9. Riesgos técnicos identificados antes de escribir código.
10. Diseño mobile 390×844 concebido desde cero para touch, no como reducción de desktop.

**Entregable:** [`docs/POC_PANCHOLAB.md`](POC_PANCHOLAB.md). **Fase cerrada el 2026-08-28.**

### 15.1.2 Ahora (Fase 2 — Ecommerce flagship)

Implementación en código del diseño aprobado. Hecho: mobile 390 y desktop 1440 completos (home de 15 secciones, `/carta`, `/carta/[categoria]`, `/producto/[slug]`, `/arma-el-tuyo`, carrito, `/checkout`, `/locales`, `/store`). Pendiente: tablet 768.

Las siete escenas de §15.2 siguen siendo el corazón de la experiencia, pero ya no viven en una ruta única.

### 15.2 Alcance aprobado de la POC PANCHOLAB (Fase 2)

La POC **no es la home completa**. Es una demostración concentrada, en una sola ruta, de que PANCHOLAB funciona como experiencia de compra.

Siete escenas encadenadas:

| # | Escena | Objetivo | Criterio de éxito |
|---|---|---|---|
| 1 | **Entrada** | Logo + producto protagonista. Impacto en los primeros segundos | Se reconoce que es Pancho Va! sin leer el nombre |
| 2 | **Construcción física** | Capas, ingredientes, movimiento, profundidad | Se entiende que el pancho se arma, sin texto explicativo |
| 3 | **Transición narrativa → interfaz** | La animación **se convierte** en interfaz | El usuario pasa de mirar a construir sin corte perceptible |
| 4 | **Configuración real** | Elegir gustos con reglas reales | Se puede configurar sin instrucciones |
| 5 | **Precio** | Precio claro, actualizado en vivo | En ningún momento hay duda de cuánto cuesta |
| 6 | **Agregar al carrito** | Microinteracción memorable con feedback inmediato | El feedback llega antes de que termine la animación |
| 7 | **Carrito funcional** | Ver, editar, eliminar, total | Se puede editar la personalización de un ítem ya agregado |

**Lo crítico es la escena 3.** No queremos `animación → termina → aparece ecommerce tradicional`. Queremos `animación → transformación → ecommerce`.

**Criterio de aceptación global de la POC:** debe responder que sí a las cuatro preguntas de §22.2. Si solo "queda lindo", la dirección se replantea.

**La POC usa datos de demostración explícitamente marcados como tales.** Ningún precio ni producto real sin confirmar.

**Estado: alcance aprobado el 2026-08-26.** La arquitectura detallada de estas siete escenas vive en [`docs/POC_PANCHOLAB.md`](POC_PANCHOLAB.md).

### 15.3 Retiro / Delivery en la POC

La demo debe comunicar que estamos diseñando un ecommerce completo, y para eso necesita mostrar la elección **Retiro / Delivery**.

**Sí entra en la POC:** el selector conceptual y su efecto en la interfaz del carrito.

**No entra en la POC:** zonas reales, tarifas, geocoding, repartidores, tracking y cualquier lógica logística. El flujo de delivery queda como **flujo demo** y se rotula `[PENDIENTE DE DEFINICIÓN OPERATIVA]`.

El riesgo operativo del delivery propio sigue vigente y documentado en §21.4. Su arquitectura real pertenece a la Fase 9.

---

## 16. FUERA DE ALCANCE

No estamos construyendo todavía:

- Cuentas de usuario / login.
- Supabase o cualquier backend.
- Mercado Pago o cualquier pasarela de pago.
- Panel de administración.
- Gestión de stock.
- Operación real de delivery: zonas, tarifas, geocoding, repartidores, logística.
- Seguimiento de pedido.
- Programa de fidelización.
- Multi-local con disponibilidad real.
- Multi-idioma.
- SEO avanzado / analítica.
- Integración con el sistema de pedidos actual del local.

Todo esto está contemplado en la arquitectura (§13) para no bloquearlo. Ninguno se implementa ahora.

**Matiz sobre delivery:** el *selector* Retiro/Delivery sí está implementado como elemento conceptual (§15.3). Lo que queda fuera es la operación real detrás de él.

**Corregido el 2026-08-28:** la home completa, la carta, el checkout y **Panchostore (merch)** salieron de esta lista — están implementados. El checkout es foundation visual: no hay pasarela ni pedido real.

---

## 17. INFORMACIÓN CONFIRMADA

> Todo lo de esta sección es verificable. Las fuentes se indican. Nada de aquí debe usarse como dato comercial público sin la validación de §18.

### 17.1 Repositorio (verificado directamente, 2026-08-26)

- Repositorio: `https://github.com/Fran-Nu10/PanchoVa`
- **Sin commits.** `git log` falla con *"does not have any commits yet"*.
- **Sin ramas remotas.** `git ls-remote origin` devuelve vacío.
- Sin código, sin `package.json`, sin dependencias, sin framework, sin assets, sin documentación previa.
- Rama local activa: `claude/pancho-va-ecommerce-j17qq3`.
- **Conclusión: proyecto desde cero. No hay trabajo previo ni de terceros que preservar.**

### 17.2 Presencia digital (verificado 2026-08-26)

**Instagram `@panchova_uy`** (captura provista por el equipo):
- Nombre: `Pancho va!` · Categoría: *Restaurante de comida rápida*
- Bio: `🌭 Hacemos todos tus panchos realidad`
- Horarios en bio: `Lun | Mar | Mié | Jue | Dom ~ 12 a 00 hs` · `Vie | Sáb ~ 12 a 01 hs`
- Delivery en bio: `PedidosYa | Rappi`
- Hashtag en bio: `#lapeorpancheríadeluruguay`
- Dirección en bio: `Bvr. España 2140 bis, Montevideo, Uruguay 11200`
- Enlace: `linktr.ee/Panchova`
- Métricas en el momento de la captura: **1.627 publicaciones · 42,1 mil seguidores · 6.510 seguidos**
- Destacados: `Panchostore` · `Eventos` · `Media` · `Memes` · `Gifts` (rotulado *GIFTS PANCHABASEROS*) · `Sorteos` · `Local`
- Contenido observado en la grilla: aniversario "10 AÑOS"; `PANCHO VA + PAPAS $250`; `PANCHO VA! $100` escrito a mano; meme con la leyenda *"El panchero esperando que elijas los 3 gustos entre las 10.753 combinaciones posibles"*; `Nuevo sabor apto Therian`; cartel manuscrito `CERRADO / MAKE PANCHOS GREAT AGAIN / volvemos el 5/1`; pancho cubierto de queso rallado; fotos de local y equipo.

**Sitio propio `panchova.com.uy`:**
- Página de **mantenimiento** sobre WordPress. Texto: *"El sitio estará disponible pronto. ¡Gracias por su paciencia!"*
- Copyright visible: *Pancho Va! 2021*.
- Enlace a Linktree. **Sin ecommerce, sin carta, sin precios, sin ubicaciones, sin horarios.**

**Linktree `linktr.ee/Panchova`:**
- Tagline `#quepanchesbien`
- Enlaces: `Pedí por PedidosYa` (ficha Parque Rodó) · `Pedí por Rappi` · `Instagram` · `Menú` (acortador `bit.ly`) · `WhatsApp Business`

### 17.3 Producto y operación (fuentes de terceros — requieren validación)

**Arquitectura de menú observada en la ficha de Rappi:**
`Combos` · `Panchos` · `Salchichas alemanas` · `Panchos + papas` · `Pollo Frito` · `Acompañamientos` · `Bebidas` · `Postres`

**Mecánica de personalización observada:** productos del tipo *"Pancho con 3 gustos a elección"*; variantes con nombre propio (ej. *Pancho Grill*, *Pancho Bacon*); combos que agrupan pancho + papas + bebida 600 ml.

**Locales:** PedidosYa mantiene fichas separadas para **Parque Rodó** y **Prado** → al menos dos locales con delivery activo. Una nota de prensa de 2020 menciona además **El Pinar**.

**Antecedentes de prensa** (InfoNegocios, 19/10/2020):
- Fundado en **2015** por **Ernesto Guaraglia** y **Denisse Sleseris**.
- Tres locales a esa fecha: Parque Rodó (original), Prado (2018), El Pinar (2020).
- Modelo de franquicia desarrollado con la consultora Surplus.
- Ambiciones de expansión regional e internacional.
- Descripción: *"la panchería donde todos tus panchos se hacen realidad"*; incluye Bratwurst alemana y opciones vegetales de garbanzo y soja.

**Reputación:** Tripadvisor 4,4/5, puesto #93 de 993 restaurantes de Montevideo *(dato secundario: el fetch directo a Tripadvisor fue bloqueado con HTTP 403; el valor proviene de un resultado de búsqueda y debe reconfirmarse antes de usarse públicamente)*.

### 17.4 Inferencias (probables, NO confirmadas)

- El aniversario "10 AÑOS" en el feed es consistente con la fundación en 2015 → aproximadamente una década de operación.
- `10.753 combinaciones` es una cifra que **la propia marca usa** en su contenido; la prensa cita *"más de 10.000"*. La cifra exacta a usar públicamente debe confirmarla el dueño.
- El destacado `Panchostore` sugiere una línea de merchandising activa.
- `Eventos`, `Sorteos` y `Gifts` sugieren un programa de comunidad sostenido.
- La cantidad de locales operativos **hoy** (2026) es desconocida: la fuente de tres locales es de 2020.
- Existe una versión vegana/vegetal del producto (garbanzo, soja).

### 17.5 Datos observados que NO deben usarse

**Prohibido publicar sin confirmación:**
- Precios vistos en Rappi (panchos ~$220–$425, combos ~$499–$625, acompañamientos ~$110–$530, bebidas ~$110–$235). Son precios de agregador, incluyen recargo de plataforma y promociones activas. **No son los precios de Pancho Va!**
- `$250` y `$100` vistos en publicaciones de Instagram: son promocionales y probablemente vencidos.
- Cualquier ingrediente, combinación o nombre de producto tomado de un agregador.
- Cualquier estadística, testimonio o reseña.

---

## 18. INFORMACIÓN PENDIENTE

Todo lo siguiente está `[PENDIENTE DE CONFIRMAR]` y debe solicitarse antes de usarse públicamente:

**Comercial**
- Carta oficial vigente completa.
- Precios oficiales (local vs delivery propio vs agregadores).
- Ingredientes y alérgenos por producto.
- Lista de gustos, toppings, salsas y extras.
- Reglas de combinación: cuántos gustos incluye cada producto, qué suma recargo, incompatibilidades.
- Cifra oficial de combinaciones posibles.
- Combos vigentes y su composición.
- Promociones vigentes y sus condiciones.
- Productos emblemáticos y más vendidos.

**Operación**
- Cantidad y direcciones de locales operativos hoy.
- Horarios por local.
- Zonas de delivery propio, tarifas y mínimos.
- Modalidad de retiro.
- Tiempos de preparación.
- Medios de pago aceptados.
- Sistema actual de gestión de pedidos.
- Capacidad de cocina en pico (para saber si un canal propio con más volumen es operable).

**Legal / condiciones**
- Términos y condiciones, política de cancelación, datos fiscales.
- Existencia de cláusulas de exclusividad o paridad de precios con los agregadores.

**Marca**
- Fuente gótica del logo y licencias.
- Manual de marca, colores exactos, guía de lenguaje.

**Negocio (para calibrar la propuesta)**
- Distribución de volumen por canal.
- Comisión que pagan a los agregadores.
- Ticket promedio.
- Principales problemas actuales que quieren resolver.

---

## 19. ASSETS

### 19.1 Inventario actual en el repositorio

| Categoría | Cantidad | Detalle |
|---|---|---|
| Logo (vectorial) | **0** | — |
| Logo (raster) | **0** | — |
| Tipografías | **0** | — |
| Fotografía de producto | **0** | — |
| Fotografía de local | **0** | — |
| Fotografía de equipo | **0** | — |
| Video | **0** | — |
| Stickers / gráficos | **0** | — |
| Packaging | **0** | — |
| Iconografía | **0** | — |

**Total: el repositorio no contiene ningún asset.** Todo el material visual está pendiente de entrega.

Único material de referencia disponible hoy: la captura de pantalla del perfil de Instagram provista por el equipo. **Es referencia de dirección, no es un asset utilizable en producción.**

### 19.1.1 Estrategia provisional de assets para la POC (aprobada 2026-08-26)

**Por ahora NO contactamos al dueño.** Queremos construir suficiente visión antes de pedirle material. La POC se hace con una estrategia provisional, en este orden de prioridad:

| Prioridad | Fuente | Uso |
|---|---|---|
| 1 | Assets oficiales públicos de Pancho Va! que sirvan para prototipado | Preferente siempre |
| 2 | Fotografías reales de producto disponibles públicamente | Cuando (1) no alcance |
| 3 | Derivados controlados para la demo (recortes, ajustes, composición) | Generados desde (1) o (2), nunca inventados |
| 4 | Placeholders explícitos | Solo cuando falte material |

**Prohibido, sin excepción:** inventar productos, ingredientes, toppings, configuraciones, precios o promociones.

**Prohibido:** presentar un producto artificial como si fuera fotografía oficial de Pancho Va!.

**Obligatorio:** si un asset no permite representar fielmente una interacción, se marca como **provisional**.

**Requisito de arquitectura:** la arquitectura visual debe permitir reemplazar después los assets demo por fotografía profesional original **sin reconstruir los componentes**. Cada capa se define por su rol semántico (`pan`, `salchicha`, `gusto`, `salsa`), no por el archivo concreto que la ocupa hoy.

**Trazabilidad:** cada asset lleva un estado (`oficial` · `público-provisional` · `derivado` · `placeholder`). El detalle operativo y el mecanismo para auditarlo están en [`docs/POC_PANCHOLAB.md`](POC_PANCHOLAB.md).

### 19.2 Assets faltantes — lista concreta a solicitar

**Branding**
- [ ] Logo vectorial (SVG/AI/EPS) — lockup completo, versión simple, versión monocromo
- [ ] Isotipo suelto
- [ ] Tipografía gótica del logo (archivo + licencia)
- [ ] Tipografía secundaria si existe
- [ ] Manual de marca / colores exactos
- [ ] Stickers, gráficos, ilustraciones, posters
- [ ] Guía de lenguaje de marca / glosario

**Producto** *(prioridad crítica para la POC)*
- [ ] Pancho completo, fondo limpio, alta resolución — al menos 3 ángulos
- [ ] **Componentes por separado, aislados y recortables:** pan (abierto y cerrado), salchicha (cada tipo), cada gusto/topping individual, cada salsa
- [ ] Producto en corte / capas visibles
- [ ] Macro de texturas: queso, salsa, fritura, vapor
- [ ] Papas, acompañamientos, bebidas, postres
- [ ] Salchichas alemanas
- [ ] Opciones veganas/vegetales
- [ ] Producto "exagerado" tipo publicitario

> **Nota técnica:** el nivel de detalle de la escena 2 de la POC (construcción por capas) depende directamente de tener **ingredientes fotografiados por separado**. Es la dependencia crítica del proyecto.
>
> **Decisión vigente:** no se pide todavía. La POC se resuelve con la estrategia provisional de §19.1.1 y con el alcance de capas que esos assets permitan. La producción fotográfica se solicita **después** de la demo, cuando tengamos visión suficiente para justificar el pedido.

### 19.2.1 Producción fotográfica a solicitar para pasar de POC a producción

Documentado ahora, solicitado después de la demo. Fotografías independientes de:

- pan
- salchicha
- toppings
- salsas
- ingredientes
- producto armado
- packaging
- manos / interacción
- cocina / local

El desglose por escena — qué necesita cada una y con qué precisión — está en [`docs/POC_PANCHOLAB.md`](POC_PANCHOLAB.md).

**Media**
- [ ] Fotos de local (exterior, interior, barra de gustos, cocina)
- [ ] Fotos de equipo / pancheros
- [ ] Packaging
- [ ] Video existente reutilizable
- [ ] Cartelería manuscrita real (fotografiada)

**Sistema**
- [ ] Favicon / app icons
- [ ] Imágenes para redes sociales (OG)

### 19.3 Reglas sobre assets

- Los assets reales de Pancho Va! tienen **prioridad absoluta** sobre cualquier alternativa.
- **Nunca:** modificar ingredientes de un producto real, inventar productos, deformar comida, crear toppings inexistentes, ni presentar CGI como fotografía real sin autorización.
- Mantener `originals` (intocable) y `derived` (generado) separados.
- Todo asset de relleno en la demo debe estar **marcado explícitamente como placeholder**.

---

## 20. DECISION LOG

> Formato: `YYYY-MM-DD — Nombre de la decisión`. Nada se marca `Aprobada` sin aprobación explícita.

---

**2026-08-26 — Documento rector como fuente de verdad**

- **Decisión:** `docs/PANCHO_VA_PROJECT.md` es la fuente de verdad del proyecto. Debe leerse antes de cualquier tarea importante y actualizarse ante cada decisión estructural.
- **Motivo:** evitar que el proyecto pierda rumbo entre sesiones, personas o meses.
- **Impacto:** toda tarea futura comienza por leer este archivo. Prevalece sobre suposiciones individuales.
- **Estado:** **Aprobada**

---

**2026-08-26 — Dirección creativa PANCHOLAB**

- **Decisión:** la dirección creativa base del proyecto es **PANCHOLAB** (panchería + cocina abierta + taller + laboratorio + personalización + cultura callejera + espectáculo gastronómico), con una capa gráfica complementaria de irreverencia controlada.
- **Motivo:** el diferencial real del negocio es construir el pancho. La dirección creativa debe girar alrededor de eso, no alrededor de la estética.
- **Impacto:** define hero, configurador, sistema visual y jerarquía de toda la experiencia.
- **Estado:** **Aprobada**

---

**2026-08-26 — Principio 80/20 (producto real sobre artificio digital)**

- **Decisión:** 80% producto real fotografiado, 20% artificio digital.
- **Motivo:** evitar que Pancho Va! parezca una marca inventada por CGI. La comida real vende más que un render.
- **Impacto:** prioriza fotografía, recortes RGBA y motion físico por encima de 3D generativo. Condiciona la lista de assets a solicitar.
- **Estado:** **Aprobada** (dirección inicial, revisable con resultados de la POC)

---

**2026-08-26 — Desarrollo por fases con aprobación explícita**

- **Decisión:** el proyecto avanza por fases. No se pasa de una fase a la siguiente automáticamente.
- **Motivo:** controlar alcance, costo y calidad; evitar construir el producto completo antes de validar la dirección.
- **Impacto:** cada fase requiere aprobación. La Fase 1 es una POC, no la home.
- **Estado:** **Aprobada**

---

**2026-08-26 — Prioridad mobile first**

- **Decisión:** se diseña y se construye primero para celular. Breakpoints mínimos a verificar: 390×844, 768×1024, 1440×900 y ultrawide razonable.
- **Motivo:** el consumo real de esta categoría y de esta audiencia es mayoritariamente móvil.
- **Impacto:** el configurador, el carrito y el checkout se resuelven primero en mobile.
- **Estado:** **Aprobada**

---

**2026-08-26 — Sin backend en la fase visual; data provider abstraído**

- **Decisión:** no se conecta Supabase ni ningún backend durante la fase visual. Los datos se sirven desde un data provider local bien abstraído, nunca hardcodeados dispersos por la UI.
- **Motivo:** permitir avanzar rápido en experiencia sin bloquear la migración futura a backend real.
- **Impacto:** define la capa de datos antes de escribir la primera card de producto.
- **Estado:** **Aprobada**

---

**2026-08-26 — Prohibición de inventar información comercial**

- **Decisión:** ningún precio, producto, ingrediente, promoción, horario, sucursal, zona de delivery, medio de pago, testimonio o estadística se publica sin confirmación de fuente oficial. Sin confirmación se escribe `[PENDIENTE DE CONFIRMAR]`.
- **Motivo:** una demo con datos inventados destruye la credibilidad frente al dueño y expone legalmente.
- **Impacto:** los precios observados en agregadores quedan explícitamente vetados (§17.5).
- **Estado:** **Aprobada**

---

**2026-08-26 — Separación `originals` / `derived` en assets**

- **Decisión:** el material entregado por Pancho Va! vive en `/assets/originals` y nunca se edita in situ. Todo derivado vive en `/assets/derived`.
- **Motivo:** preservar el material original del cliente y poder regenerar derivados.
- **Impacto:** convención vigente desde el primer asset recibido.
- **Estado:** **Aprobada**

---

**2026-08-26 — Stack técnico**

- **Decisión:** **Next.js + TypeScript estricto + Tailwind CSS + Motion.** Supabase, Mercado Pago y Vercel en fases posteriores.
- **Motivo:** el repositorio está vacío, no hay stack previo que respetar. Estas herramientas cubren el alcance sin agregar peso innecesario.
- **Impacto:** define el scaffolding de la implementación de la POC.
- **Estado:** **Aprobada**

---

**2026-08-26 — Sin GSAP, Three.js, React Three Fiber ni WebGL por ahora**

- **Decisión:** no se incorporan a la POC. **No quedan prohibidos** para el proyecto: no se incorporan hasta encontrar una limitación concreta que lo justifique, presentada con el protocolo de §9.4.
- **Motivo:** primero queremos demostrar cuánto se consigue con fotografía real y composición 2.5D. Cada una de esas librerías tiene un coste en peso, complejidad y performance móvil que hoy no está justificado.
- **Impacto:** la POC se resuelve con fotografía real, PNG/WebP/AVIF con transparencia, composición multicapa, transforms, perspectiva, profundidad, parallax, máscaras, blur, sombras, Motion y animación ligada a scroll. La comida se mantiene fotográfica y apetecible.
- **Estado:** **Aprobada**

---

**2026-08-26 — Interacción HERO (animación que se convierte en interfaz)**

- **Decisión:** la interacción crítica del proyecto es `experiencia narrativa → transformación → ecommerce real`, **sin corte artificial entre el hero y el configurador**.
- **Motivo:** es el único momento donde el diferencial del negocio y el impacto de la demo coinciden.
- **Impacto:** es el riesgo técnico y creativo principal. Condiciona toda la arquitectura de componentes: obliga a un escenario de producto único y persistente que nunca se desmonta.
- **Estado:** **Aprobada como principio.** El diseño concreto se define en la Fase 1 y se aprueba junto con ella.

---

**2026-08-26 — Uso de 3D**

- **Decisión:** **la POC inicial se hace sin 3D real.** Se resuelve con producto fotográfico real y composición 2.5D.
- **Motivo:** demostrar primero cuánto se consigue con fotografía real. Se mantiene el principio 80% producto real / 20% artificio digital, y se evita el coste en performance móvil.
- **Impacto:** si más adelante se detecta una escena donde el 3D produzca una mejora sustancial, se propone con los seis puntos del protocolo de §9.4 (problema, alternativa sin 3D, beneficio visual, impacto en mobile, coste, fallback). **No se introduce preventivamente.**
- **Estado:** **Aprobada**

---

**2026-08-26 — Alcance de la POC PANCHOLAB**

- **Decisión:** la POC son **7 escenas en una sola ruta** (§15.2), no la home completa. Debe ser una experiencia corta pero extraordinariamente pulida que permita: entrar · descubrir el producto · verlo construirse · transformar esa experiencia en interfaz · configurarlo · agregarlo al carrito · comprobar que detrás del espectáculo existe un ecommerce real.
- **Motivo:** validar la dirección con el mínimo trabajo posible antes de construir el producto.
- **Impacto:** define exactamente qué se programa. La POC **no** debe convertirse todavía en una home completa.
- **Estado:** **Aprobada**

---

**2026-08-26 — Fase 0 cerrada; se inserta Fase 1 intermedia antes de programar**

- **Decisión:** la Fase 0 queda aprobada. Antes de implementar la POC se ejecuta una **Fase 1 — Dirección visual + arquitectura de la POC**, sin escribir código, con entregable en `docs/POC_PANCHOLAB.md`.
- **Motivo:** la transición crítica y el mobile no se pueden improvisar durante la implementación. Definirlos antes reduce el riesgo de reconstruir componentes a mitad de camino.
- **Impacto:** el roadmap se renumera (§14). La implementación de la POC pasa a ser Fase 2.
- **Estado:** **Aprobada**

---

**2026-08-26 — Separación entre tesis comercial y hechos confirmados**

- **Decisión:** el posicionamiento aprobado es *agregadores como adquisición + ecommerce propio como canal directo de relación y recompra*. Pero **no se afirman como hechos** los porcentajes de comisión, la propiedad o acceso a los datos, el peso real de cada plataforma, la rentabilidad ni el porcentaje de pedidos recurrentes. Todo eso requiere información directa de Pancho Va!.
- **Motivo:** el dueño conoce sus números. Presentarle cifras inventadas o inferidas como hechos destruiría la credibilidad de toda la propuesta.
- **Impacto:** §2 se reescribió separando explícitamente tesis (hipótesis) de hechos verificados (§17). Prohibido vender la fantasía de "eliminar PedidosYa/Rappi".
- **Estado:** **Aprobada**

---

**2026-08-26 — Estrategia provisional de assets (sin contactar al dueño todavía)**

- **Decisión:** por ahora **no se contacta al dueño**. La POC usa, en orden de prioridad: assets oficiales públicos de Pancho Va! aptos para prototipado · fotografías reales de producto disponibles públicamente · derivados controlados para la demo · placeholders explícitos. La producción fotográfica original se solicita **después** de la demo.
- **Motivo:** construir suficiente visión antes de pedirle material.
- **Impacto:** prohibido inventar productos, ingredientes, toppings, configuraciones, precios o promociones, y prohibido presentar producto artificial como fotografía oficial. Todo asset que no represente fielmente una interacción se marca como provisional. **La arquitectura visual debe permitir sustituir los assets demo por fotografía profesional sin reconstruir los componentes.** Ver §19.1.1.
- **Estado:** **Aprobada**

---

**2026-08-26 — Delivery conceptual en la POC, operación fuera de alcance**

- **Decisión:** la POC muestra el selector **Retiro / Delivery** porque la demo debe comunicar que estamos diseñando un ecommerce completo. El flujo de delivery queda como **flujo demo**, rotulado `[PENDIENTE DE DEFINICIÓN OPERATIVA]`.
- **Motivo:** transmitir alcance de producto sin comprometerse con una operación logística que todavía no está definida ni validada con ellos.
- **Impacto:** **no se implementan** zonas reales, tarifas, geocoding, repartidores, tracking ni lógica logística. Eso pasa a Fase 9. El riesgo operativo sigue documentado en §21.4.
- **Estado:** **Aprobada**

---

**2026-08-28 — Se implementa el ecommerce flagship completo; la POC de 7 escenas queda absorbida**

- **Decisión:** la Fase 1 cierra y se implementa en código el diseño aprobado en Claude Design (`design/pancho-va-flagship-v1`): home de 15 secciones, `/carta`, `/carta/[categoria]`, `/producto/[slug]`, `/arma-el-tuyo`, carrito, `/checkout`, `/locales` y **PANCHOVA STORE** (merch). Mobile 390 primero; el desktop 1440 queda para la pasada siguiente.
- **Motivo:** el usuario aprobó explícitamente el diseño flagship para pasar a implementación. El alcance validado creció por encima de la POC de 7 escenas definida en §15.2: esas siete escenas siguen existiendo, pero como parte de un ecommerce navegable en vez de una ruta única.
- **Impacto:**
  - El roadmap (§14) se reordena: las Fases 2–5 se ejecutan juntas como **Fase 2 · Ecommerce flagship (implementación)**. Backend, pagos, administración y delivery (Fases 6–9) **no** cambian de estado.
  - §16 se corrige: **Panchostore (merch)** y **checkout** dejan de estar fuera de alcance. Siguen fuera: cuentas de usuario, backend, pasarela de pago, administración, stock, operación de delivery, tracking, fidelización, multi-local con disponibilidad real, multi-idioma y SEO avanzado.
  - Ninguna regla dura se relaja. Todos los precios siguen siendo `$---`, los gustos siguen siendo roles genéricos (`GUSTO 01`…) y el checkout es foundation visual sin pedido real.
- **Estado:** **Aprobada**

---

**2026-08-28 — Precio como tipo, no como número**

- **Decisión:** en la capa de datos, `Precio` es una unión discriminada (`{ estado: 'pendiente' } | { estado: 'confirmado', valor, moneda }`), no un `number`. Mientras no exista la carta oficial, el único valor construible es `pendiente`, que la UI renderiza como `$---`.
- **Motivo:** la regla dura #1 (nunca inventar información comercial) se cumplía hasta ahora por disciplina. Con el catálogo en código conviene que la haga cumplir el compilador: escribir un precio exige tener el dato confirmado.
- **Impacto:** el mismo criterio aplica a `Recargo`. Cuando llegue la carta real se completan los valores sin tocar ningún componente.
- **Estado:** **Aprobada**

---

## 21. RIESGOS

### 21.1 UX

| Riesgo | Impacto | Mitigación |
|---|---|---|
| El hero secuestra el scroll y el usuario no llega a comprar | Alto | Salida directa a la tienda siempre disponible; el hero nunca bloquea |
| La capa de irreverencia vuelve ilegible el precio o las opciones | Alto | Regla §6.2: la capa gráfica no toca superficies críticas |
| El configurador es divertido pero lento para el cliente recurrente | Alto | Camino rápido: repetir último pedido / combinación guardada / preset |
| Layouts asimétricos vuelven la carta impredecible | Medio | Estructura predecible bajo la composición editorial |

### 21.2 Performance

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Fotografía pesada en capas mata el LCP en mobile | Alto | Presupuesto de performance definido antes de la Fase 1; formatos modernos; carga progresiva |
| Motion complejo produce jank en gama media | Alto | Solo `transform`/`opacity`; pruebas en dispositivo real, no solo en desktop |
| 3D agregado sin justificación | Medio | §9 lo restringe explícitamente |

### 21.3 Branding

| Riesgo | Impacto | Mitigación |
|---|---|---|
| "Premium" termina neutralizando la irreverencia | Alto | §3.4; el humor y la imperfección son requisitos, no adornos |
| Sin logo vectorial ni tipografía real, la demo se siente falsa | Alto | Solicitud prioritaria (§19.2); mientras tanto, marcar como placeholder |
| Fotografía de stock traiciona la marca | Alto | Prohibido presentar material no oficial como producto real |

### 21.4 Operación y negocio

| Riesgo | Impacto | Mitigación |
|---|---|---|
| **El cuello de botella real del negocio es la cocina, no la web** | Alto | Preguntar por capacidad en pico antes de prometer volumen (§18) |
| Delivery propio es un problema operativo grande | Alto | Fase 1 orientada a **retiro/takeaway**; delivery propio como fase posterior |
| Cláusulas de exclusividad/paridad con agregadores | Medio | Consultar antes de proponer precios diferenciales |
| Sin datos de comisión ni volumen, la propuesta económica es abstracta | Medio | Pedir esos datos; sin ellos, presentar el valor en términos cualitativos |
| Nadie mantiene el catálogo después de la entrega | Alto | Fase de administración contemplada desde la arquitectura |

### 21.5 Proyecto

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Los assets no llegan y el proyecto se frena | Alto | Lista concreta y priorizada (§19.2); definir qué se puede avanzar sin ellos |
| Sin la carta real, el configurador se construye sobre supuestos | Alto | Modelo de dominio flexible (§13.4); datos demo marcados como tales |
| Alcance que crece sin control | Medio | §16 y aprobación por fases |

---

## 22. CRITERIOS DE ÉXITO

### 22.1 De la experiencia

1. **Reconocimiento.** Alguien que conoce Pancho Va! lo identifica en menos de 2 segundos, aun sin ver el nombre.
2. **Deseo.** El producto se ve más apetecible que en cualquier agregador.
3. **Comprensión.** Un usuario nuevo configura un pancho sin instrucciones.
4. **Velocidad.** Un usuario que ya sabe qué quiere compra en menos pasos que en PedidosYa.
5. **Claridad.** En ningún momento hay duda sobre el precio final.
6. **Continuidad.** No existe un corte perceptible entre "esto es una animación" y "esto es una tienda".
7. **Solidez.** Funciona bien en 390×844, con `prefers-reduced-motion` activo y en un dispositivo de gama media.

### 22.2 Del hero (test obligatorio)

El hero debe responder **sí** a las cuatro:

1. ¿Hace que el producto parezca más deseable?
2. ¿Hace reconocible a Pancho Va!?
3. ¿Demuestra algo técnicamente diferencial?
4. ¿Desemboca naturalmente en una compra?

**Si solo "queda lindo", no alcanza.**

### 22.3 De la presentación al dueño

La narrativa de la demo:

1. entrada espectacular;
2. reconocimiento inmediato de Pancho Va!;
3. mostrar producto;
4. construir un pancho;
5. agregarlo;
6. completar el pedido;
7. mostrar brevemente la operación futura;
8. explicar la independencia digital;
9. mostrar el crecimiento posible.

**Éxito:** el dueño discute *cuándo* y *cómo* lo lanzan, no *si* les gusta el diseño.

### 22.4 Del documento

Que dentro de tres semanas, tres meses o cien conversaciones distintas, alguien abra este archivo y entienda exactamente qué estamos construyendo, para quién, por qué, qué hace especial a Pancho Va!, cómo debe sentirse, qué decisiones ya se tomaron, qué no debemos hacer y hacia dónde tiene que evolucionar el ecommerce.

---

## APÉNDICE A — INFORMACIÓN A SOLICITAR AL DUEÑO

Lista lista para enviar.

### Branding
- Logo vectorial (todas las versiones)
- Manual de marca
- Tipografías (archivos + licencias)
- Colores exactos
- Stickers, gráficos, ilustraciones, posters
- Guía del lenguaje de la marca / glosario

### Producto
- Carta actual completa
- Categorías
- Productos con descripción
- Precios oficiales (local / delivery)
- Ingredientes y alérgenos
- Toppings, gustos, salsas, extras
- Reglas de combinación y recargos
- Combos
- Productos emblemáticos
- Productos más vendidos

### Media
- Fotos originales en máxima calidad
- Videos
- **Producto aislado y componentes por separado** *(crítico para la POC)*
- Toppings individuales
- Cocina, local, equipo
- Packaging

### Operación
- Locales operativos y direcciones
- Horarios por local
- Delivery: zonas, tarifas, mínimos
- Retiro: modalidad
- Medios de pago
- Tiempos de preparación
- Gestión de disponibilidad
- Sistema actual de pedidos
- Capacidad de cocina en horario pico

### Comercial
- Promociones vigentes
- Programa de fidelización (si existe)
- Perfil de clientes
- Analítica disponible
- Volumen y comisiones por canal
- Ticket promedio
- Principales problemas actuales

### Legal
- Términos y condiciones
- Política de cancelación/reembolso
- Datos fiscales
- Exclusividad o paridad de precios con agregadores

---

## APÉNDICE B — LO QUE ESTE PROYECTO NO PUEDE LLEGAR A SER

Recordatorio permanente. Este proyecto nunca debe terminar pareciendo:

- una plantilla gastronómica;
- un clon de PedidosYa;
- un dashboard SaaS;
- una landing corporativa;
- un portfolio de agencia;
- un experimento WebGL;
- un festival de animaciones;
- una colección repetitiva de cards;
- una interfaz oscura con neón;
- una web brutalista ilegible.

**No sacrificar UX por diseño. No sacrificar identidad por "premium". No sacrificar performance por motion. No sacrificar producto por tecnología.**

---

## APÉNDICE C — FUENTES CONSULTADAS

| Fuente | Fecha de consulta | Uso |
|---|---|---|
| Captura del perfil `@panchova_uy` provista por el equipo | 2026-08-26 | Bio, horarios, métricas, destacados, contenido |
| `https://www.panchova.com.uy/` | 2026-08-26 | Estado del sitio propio |
| `https://linktr.ee/Panchova` | 2026-08-26 | Canales activos |
| Ficha de Rappi Uruguay (`rappi.com.uy`) | 2026-08-26 | Arquitectura de menú y mecánica de gustos |
| `pedidosya.com.uy` (fichas Parque Rodó / Prado) | 2026-08-26 | Existencia de múltiples locales. *La página de cadena devolvió HTTP 403* |
| InfoNegocios, *"Pancho Va! de Parque Rodó hasta Miami"* (19/10/2020) | 2026-08-26 | Fundadores, año, locales, franquicia |
| Tripadvisor (vía resultados de búsqueda) | 2026-08-26 | Reputación. *Fetch directo bloqueado con HTTP 403* |

**Ninguna de estas fuentes de terceros sustituye la confirmación oficial de Pancho Va!.**
