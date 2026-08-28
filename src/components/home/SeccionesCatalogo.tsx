import Link from 'next/link'
import { data, type Categoria } from '@/lib/data'
import { ImageSlot } from '@/components/ui/ImageSlot'
import {
  DentadoTicket,
  Etiqueta,
  Fantasma,
  Gotica,
  Manuscrito,
  Precio,
  sombraDura,
} from '@/components/ui/primitivos'

/**
 * Las secciones de catálogo de la home.
 *
 * Regla de ritmo: ninguna resuelve el problema igual que la anterior. Tira
 * horizontal, carrusel de polaroids, producto monumental, lista editorial,
 * ticket térmico, bloque de color. Nunca `headline + 4 cards` repetido.
 *
 * Cada sección lleva sus dos composiciones: 390 y 1440 comparten componentes y
 * datos, pero no layout — el desktop del handoff es mosaico, splits y columnas
 * pegajosas, no la versión ancha del mobile.
 */

/** Tarjeta de categoría. Misma pieza en la tira mobile y en el mosaico desktop. */
function TileCategoria({
  categoria,
  className = '',
  titulo = 'text-[19px]',
  sub = 'text-[10.5px]',
}: {
  categoria: Categoria
  className?: string
  titulo?: string
  sub?: string
}) {
  return (
    <Link
      href={`/carta/${categoria.slug}`}
      className={`relative overflow-hidden border-[1.5px] border-borde-oscuro hover:border-mostaza active:translate-x-px active:translate-y-px ${className}`}
      style={{ background: categoria.fondo }}
    >
      {categoria.imagen.src ? (
        <>
          <ImageSlot imagen={categoria.imagen} cubrir sizes="(min-width: 1024px) 420px, 118px" />
          <span
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(13,11,8,.92))' }}
          />
        </>
      ) : null}
      <span className="absolute right-2 bottom-2 left-[10px] lg:right-4 lg:bottom-[14px] lg:left-4">
        <span className={`block leading-none font-extrabold text-hueso uppercase ${titulo}`}>
          {categoria.nombre}
        </span>
        <span className={`mt-[3px] block tracking-[1px] text-metal ${sub}`}>{categoria.sub}</span>
      </span>
    </Link>
  )
}

/**
 * S3 · Categorías.
 *
 * Mobile: tira horizontal táctil. Desktop: mosaico asimétrico `1.6fr 1fr 1fr 1fr`
 * con Panchos ocupando dos filas — comunica de un vistazo la profundidad del
 * catálogo, que es justo lo que una tira scrolleable no puede hacer con cursor.
 * Son dos estructuras distintas, así que cada una tiene su contenedor.
 */
export function Categorias() {
  const cats = data.getCategorias()
  const porSlug = (slug: string) => cats.find((c) => c.slug === slug)

  const panchos = porSlug('panchos')
  const mosaico = ['combos', 'salchichas', 'pollo', 'papas'].map(porSlug)
  const bebidas = porSlug('bebidas')
  const acomp = porSlug('acompanamientos')

  return (
    <section className="bg-negro pt-[26px] pb-7 text-hueso lg:pt-14 lg:pb-16">
      <div className="contenedor flex items-baseline justify-between pb-4 lg:pb-7">
        <h2 className="text-[30px] leading-none font-extrabold tracking-[.5px] uppercase lg:text-[52px]">
          La carta
        </h2>
        <Link
          href="/carta"
          className="text-[14px] font-bold tracking-[1.5px] text-mostaza hover:text-mostaza-hover lg:text-[16px] lg:tracking-[2px]"
        >
          VER TODA →
        </Link>
      </div>

      {/* Tira táctil — mobile */}
      <div className="sin-scrollbar flex gap-[10px] overflow-x-auto px-[22px] pb-[6px] lg:hidden">
        {cats.map((c) => (
          <TileCategoria key={c.slug} categoria={c} className="h-[148px] w-[118px] shrink-0" />
        ))}
      </div>

      {/* Mosaico editorial — desktop */}
      <div className="contenedor hidden grid-cols-[1.6fr_1fr_1fr_1fr] grid-rows-[190px_190px] gap-[14px] lg:grid">
        {panchos ? (
          <TileCategoria
            categoria={panchos}
            className="row-span-2"
            titulo="text-[38px]"
            sub="text-[14px]"
          />
        ) : null}
        {mosaico.map((c) =>
          c ? (
            <TileCategoria key={c.slug} categoria={c} titulo="text-[26px]" sub="text-[12px]" />
          ) : null,
        )}
        {bebidas ? (
          <TileCategoria
            categoria={{ ...bebidas, nombre: 'Bebidas · Postres', sub: 'acompañalo' }}
            titulo="text-[26px]"
            sub="text-[12px]"
          />
        ) : null}
        {acomp ? (
          <Link
            href={`/carta/${acomp.slug}`}
            className="relative overflow-hidden border-[1.5px] border-dashed border-borde-oscuro-2 hover:border-mostaza"
          >
            <span className="absolute bottom-[14px] left-4">
              <span className="block text-[26px] leading-none font-extrabold text-metal uppercase">
                Acompañamientos
              </span>
              <span className="mt-[3px] block text-[12px] text-metal-oscuro">
                [PENDIENTE DE CONFIRMAR]
              </span>
            </span>
          </Link>
        ) : null}
      </div>
    </section>
  )
}

/**
 * S4 · Destacados.
 *
 * Mobile: carrusel de polaroids inclinadas. Desktop: grilla de 4 — con el ancho
 * disponible, verlas todas juntas vende más que hacerlas desfilar. La tarjeta es
 * la misma pieza; sólo cambia el contenedor y la escala.
 */
export function Destacados() {
  const destacados = data.getDestacados()
  const tags = ['el de siempre', 'el de la casa', 'con panceta', 'veggie']

  return (
    <section className="border-b-[1.5px] border-[rgba(26,23,18,.2)] pt-7 pb-[30px] lg:pt-15 lg:pb-[70px]">
      <div className="contenedor">
        <Etiqueta className="lg:!px-3 lg:!py-[6px] lg:!text-[13px]">LOS QUE MÁS PANCHEAN</Etiqueta>
        <h2 className="mt-1 pb-4 text-[34px] leading-none font-extrabold uppercase lg:mt-2 lg:pb-0 lg:text-[56px]">
          Pedilos con los ojos cerrados
        </h2>
      </div>

      <div className="sin-scrollbar contenedor flex gap-[14px] overflow-x-auto pt-[6px] pb-[10px] lg:grid lg:grid-cols-4 lg:gap-[22px] lg:overflow-visible lg:pt-[34px]">
        {destacados.map((d, i) => (
          <Link
            key={d.slug}
            href={`/producto/${d.slug}`}
            className="relative w-[225px] shrink-0 bg-papel-claro p-[14px] transition-transform duration-150 active:translate-x-[2px] active:translate-y-[2px] lg:w-auto lg:p-[18px] lg:shadow-[7px_8px_0_rgba(26,23,18,.18)] lg:hover:-translate-y-1 lg:hover:rotate-0"
            style={{
              boxShadow: sombraDura(5, 6),
              transform: `rotate(${i % 2 ? 1 : -1}deg)`,
            }}
          >
            <ImageSlot
              imagen={d.imagen}
              sizes="(min-width: 1024px) 82px, 64px"
              className="absolute top-[-12px] right-[-8px] h-16 w-16 border-[3px] border-[#F6F0E2] lg:top-[-16px] lg:right-[-10px] lg:h-[82px] lg:w-[82px] lg:border-4"
              style={{
                boxShadow: sombraDura(2, 3, 'rgba(26,23,18,.25)'),
                transform: 'rotate(4deg)',
              }}
            />
            <Manuscrito className="text-[12px] text-salsa lg:text-[14px]">
              {tags[i] ?? ''}
            </Manuscrito>
            <span className="my-1 block max-w-[150px] text-[27px] leading-[.95] font-extrabold uppercase lg:my-[6px] lg:mb-[10px] lg:max-w-[190px] lg:min-h-[56px] lg:text-[30px]">
              {d.nombre}
            </span>
            <span className="block text-[13px] font-medium text-metal-oscuro lg:min-h-9 lg:text-[14px]">
              {d.desc}
            </span>
            <span className="mt-3 flex items-center justify-between lg:mt-[14px]">
              <Precio precio={d.precio} className="text-[22px] lg:text-[25px]" />
              <span className="bg-tinta px-[13px] py-2 text-[13px] font-extrabold tracking-[1px] text-mostaza lg:px-[15px] lg:py-[10px] lg:text-[14px]">
                ARMALO →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/**
 * S6 · Panchos.
 *
 * Mobile apila: encabezado, producto monumental, lista. Desktop parte 58/42 con
 * la foto a sangre a la izquierda y la lista a la derecha. Una sola grilla con
 * colocación explícita evita duplicar el encabezado.
 */
export function Panchos() {
  const hero = data.getProducto('pancho-3-gustos')
  const resto = data
    .getProductosPorCategoria('panchos')
    .filter((p) => p.slug !== 'pancho-3-gustos')

  return (
    <section className="pt-[30px] pb-[6px] lg:grid lg:grid-cols-[58%_1fr] lg:border-b-[1.5px] lg:border-[rgba(26,23,18,.2)] lg:pt-0 lg:pb-0">
      <div className="flex items-baseline justify-between px-[22px] lg:col-start-2 lg:row-start-1 lg:px-12 lg:pt-12">
        <h2 className="text-[38px] leading-none font-extrabold uppercase lg:text-[48px]">Panchos</h2>
        <Link
          href="/carta/panchos"
          className="text-[14px] font-bold tracking-[1.5px] text-salsa lg:text-[15px] lg:tracking-[2px]"
        >
          VER TODOS →
        </Link>
      </div>

      {hero ? (
        <Link
          href={`/producto/${hero.slug}`}
          className="group relative mt-[18px] block h-[250px] overflow-hidden lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-auto lg:min-h-[560px]"
        >
          <span
            aria-hidden
            className="absolute inset-0 transition-transform duration-500 lg:group-hover:scale-[1.03]"
            style={{
              backgroundImage: `url('${hero.imagen.src}')`,
              backgroundSize: 'cover',
              backgroundPosition: '38% 30%',
              filter: 'contrast(1.14) saturate(1.1)',
            }}
          />
          <span
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(13,11,8,.9))' }}
          />
          <span className="absolute right-[22px] bottom-[14px] left-[22px] flex items-end justify-between text-hueso lg:right-8 lg:bottom-[26px] lg:left-8">
            <span>
              <Manuscrito className="block text-[14px] text-queso lg:text-[18px]">
                el punto de partida
              </Manuscrito>
              <span className="block text-[30px] leading-[.95] font-extrabold uppercase lg:text-[44px]">
                Pancho ·<br />3 gustos a elección
              </span>
            </span>
            <Precio precio={hero.precio} className="text-[24px] lg:text-[32px]" />
          </span>
        </Link>
      ) : null}

      <div className="lg:col-start-2 lg:row-start-2 lg:flex lg:flex-col lg:px-12 lg:pt-5 lg:pb-10">
        <ul>
          {resto.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/producto/${p.slug}`}
                className="flex items-center justify-between gap-3 border-b border-[rgba(26,23,18,.18)] px-[22px] py-[15px] transition-[padding] hover:bg-[rgba(26,23,18,.05)] active:bg-[rgba(26,23,18,.09)] lg:px-0 lg:py-5 lg:hover:bg-transparent lg:hover:pl-2"
              >
                <span>
                  <span className="block text-[24px] leading-none font-extrabold uppercase lg:text-[29px]">
                    {p.nombre}
                  </span>
                  <span className="mt-[2px] block text-[13px] font-medium text-metal-oscuro lg:text-[15px]">
                    {p.desc}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-3 lg:gap-4">
                  <Precio precio={p.precio} className="text-[19px] lg:text-[22px]" />
                  <span className="flex h-[30px] w-[30px] items-center justify-center border-[1.5px] border-tinta text-[17px] font-extrabold lg:h-9 lg:w-9 lg:text-[19px]">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Manuscrito
          className="mt-auto hidden pt-6 text-[17px] text-salsa lg:block"
          style={{ transform: 'rotate(-1deg)' }}
        >
          todos con 3 gustos a elección. sí, todos.
        </Manuscrito>
      </div>
    </section>
  )
}

/**
 * S8 · Salchichas.
 *
 * Mobile: foto a la izquierda y dos fichas angostas al lado. Desktop: el texto
 * toma la izquierda con las fichas debajo y la foto pasa a un bloque de 560×400
 * a la derecha — se invierte respecto al mobile. La colocación en grilla lo
 * resuelve sin duplicar nada.
 */
export function Salchichas() {
  const items = data.getProductosPorCategoria('salchichas')
  const categoria = data.getCategoria('salchichas')

  return (
    <section className="contenedor grid grid-cols-[1fr_132px] items-start gap-x-[14px] gap-y-[18px] bg-negro pt-[30px] pb-[34px] text-hueso lg:flex lg:items-center lg:gap-14 lg:pt-16 lg:pb-[70px]">
      {/*
        `contents` en mobile deja que estos tres bloques caigan directamente en
        la grilla; en desktop el envoltorio se vuelve una columna y el texto
        queda compacto en vez de estirarse para acompañar la altura de la foto.
      */}
      <div className="contents lg:block lg:flex-1">
      <div className="col-span-2">
        <div className="flex items-baseline justify-between lg:block">
          <div>
            <p className="text-[11px] font-semibold tracking-[3px] text-metal lg:text-[13px] lg:tracking-[4px]">
              LÍNEA ALEMANA
            </p>
            <Gotica className="block text-[44px] leading-none lg:mt-[6px] lg:text-[76px]">
              Salchichas
            </Gotica>
          </div>
          <Link
            href="/carta/salchichas"
            className="text-[14px] font-bold tracking-[1.5px] text-mostaza lg:hidden"
          >
            VER TODAS →
          </Link>
        </div>
        <p className="mt-[14px] hidden max-w-[380px] text-[18px] leading-[1.5] font-medium text-metal lg:block">
          El guiño alemán del lockup no es decoración: bratwurst a la plancha y versiones veggie de
          soja y garbanzo.
        </p>
      </div>

      <div className="col-start-2 row-start-2 flex flex-col gap-2 self-stretch lg:mt-[26px] lg:flex-row lg:gap-[14px] lg:self-auto">
        {items.map((s) => (
          <Link
            key={s.slug}
            href={`/producto/${s.slug}`}
            className="flex-1 border-[1.5px] border-borde-oscuro p-[10px] hover:border-mostaza lg:px-[18px] lg:py-4"
          >
            <span className="block text-[19px] leading-none font-extrabold uppercase lg:text-[26px]">
              {s.nombre.split(' · ')[0]}
            </span>
            <span className="mt-[3px] block text-[11.5px] text-metal lg:text-[13px]">
              {s.slug === 'bratwurst' ? 'detalle [PENDIENTE DE CONFIRMAR]' : 'soja · garbanzo'}
            </span>
            <Precio
              precio={s.precio}
              className="mt-[6px] block text-[16px] lg:mt-[10px] lg:text-[20px]"
            />
          </Link>
        ))}
      </div>

      <Manuscrito
        className="col-span-2 block text-[14px] text-metal lg:mt-[18px] lg:text-[17px]"
        style={{ transform: 'rotate(-1deg)' }}
      >
        die hungerkiller no es un chiste. bueno, sí.
      </Manuscrito>
      </div>

      {/* Hermana del envoltorio: en mobile es una celda más de la grilla; en
          desktop, el segundo item de la fila. */}
      <div className="relative col-start-1 row-start-2 min-h-[210px] self-stretch lg:h-[400px] lg:w-[560px] lg:shrink-0 lg:self-auto">
        {categoria ? <ImageSlot imagen={categoria.imagen} cubrir sizes="560px" /> : null}
      </div>
    </section>
  )
}

/**
 * S9 · Combos.
 *
 * Ruptura total: la sección es un ticket térmico. En desktop se le suma una
 * columna pegajosa de 380px a la izquierda que acompaña al ticket mientras
 * scrolleás, y el ticket pasa a dos columnas con los nueve combos — en mobile
 * sólo entran cuatro sin volverlo ilegible.
 */
export function CombosTicket() {
  const combos = data.getProductosPorCategoria('combos')

  return (
    <section className="contenedor pt-[30px] pb-[34px] lg:flex lg:items-start lg:gap-15 lg:pt-16 lg:pb-[74px]">
      <div className="flex items-baseline justify-between pb-[14px] lg:sticky lg:top-[100px] lg:block lg:w-[380px] lg:shrink-0 lg:pb-0">
        <h2 className="text-[38px] leading-none font-extrabold uppercase lg:text-[56px] lg:leading-[.95]">
          Combos
        </h2>
        <p className="mt-3 hidden text-[18px] font-medium text-metal-oscuro lg:block">
          Pancho + papas + bebida 600&nbsp;ml. El pedido completo, como sale en cocina: en ticket.
        </p>
        <Link
          href="/carta/combos"
          className="text-[14px] font-bold tracking-[1.5px] text-salsa lg:mt-6 lg:inline-block lg:bg-tinta lg:px-[22px] lg:py-[14px] lg:text-[16px] lg:tracking-[2px] lg:text-mostaza lg:shadow-[5px_5px_0_rgba(26,23,18,.25)]"
        >
          VER LOS {combos.length} →
        </Link>
      </div>

      <div
        className="relative bg-papel-claro px-[18px] pt-[18px] pb-[14px] lg:flex-1 lg:px-[30px] lg:pt-[26px] lg:pb-5 lg:shadow-[9px_11px_0_rgba(26,23,18,.18)]"
        style={{ boxShadow: sombraDura(6, 8), transform: 'rotate(-.6deg)' }}
      >
        <DentadoTicket posicion="arriba" />
        <div className="mb-[6px] border-b-[1.5px] border-dashed border-metal pb-[10px] text-center lg:mb-2 lg:pb-3">
          <Gotica className="block text-[26px] lg:text-[32px]">Pancho va!</Gotica>
          <p className="text-[10px] tracking-[3px] text-metal-oscuro lg:text-[11px] lg:tracking-[4px]">
            COMBOS · PANCHO + PAPAS + BEBIDA
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-9">
          {combos.map((c, i) => (
            <Link
              key={c.slug}
              href={`/producto/${c.slug}`}
              className={`items-center gap-[10px] border-b border-dashed border-[rgba(156,150,138,.5)] py-[9px] hover:bg-[rgba(26,23,18,.04)] lg:flex lg:gap-3 lg:py-[11px] ${
                i < 4 ? 'flex' : 'hidden'
              }`}
            >
              <ImageSlot
                imagen={c.imagen}
                sizes="48px"
                className="h-11 w-11 shrink-0 border-2 border-papel lg:h-12 lg:w-12"
              />
              <span className="flex-1 text-[18px] font-bold uppercase lg:text-[19px]">
                {c.nombre}
              </span>
              <Precio precio={c.precio} className="text-[17px] lg:text-[18px]" />
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-between pt-[10px] lg:pt-[14px]">
          <p className="text-[10px] tracking-[2px] text-metal-oscuro lg:text-[11px] lg:tracking-[2.5px]">
            PRECIOS [PENDIENTE DE CONFIRMAR]
          </p>
          <span aria-hidden className="flex items-end gap-[2px]">
            {[2, 1, 4, 1, 2, 5, 1, 3].map((w, i) => (
              <span key={i} className="h-[14px] bg-tinta lg:h-4" style={{ width: w }} />
            ))}
          </span>
        </div>
        <DentadoTicket posicion="abajo" />
      </div>
    </section>
  )
}

/**
 * S10 · Pollo.
 *
 * Cambio de ritmo por color: el rojo salsa toma la pantalla completa. En
 * desktop la foto pasa a la izquierda en 620×420 y el titular crece a 84px
 * sobre un "POLLO" fantasma de 260px.
 */
export function Pollo() {
  const categoria = data.getCategoria('pollo')
  return (
    <section className="contenedor relative overflow-hidden bg-salsa pt-[30px] pb-[34px] text-hueso lg:flex lg:items-center lg:gap-15 lg:pt-[70px] lg:pb-20">
      <Fantasma
        className="top-[-10px] right-[-24px] text-[120px] leading-none lg:top-[-20px] lg:right-[-40px] lg:text-[260px]"
        trazo="rgba(239,231,214,.18)"
      >
        POLLO
      </Fantasma>

      <div className="relative mt-[18px] h-[220px] -order-1 lg:order-none lg:mt-0 lg:h-[420px] lg:w-[620px] lg:shrink-0">
        {categoria ? <ImageSlot imagen={categoria.imagen} cubrir sizes="620px" /> : null}
      </div>

      <div className="relative">
        <p className="text-[11px] font-semibold tracking-[3px] opacity-75 lg:text-[13px] lg:tracking-[4px]">
          CRUJIENTE · DE VERDAD
        </p>
        <h2 className="mt-1 text-[44px] leading-[.92] font-extrabold uppercase lg:mt-2 lg:text-[84px] lg:leading-[.9]">
          Pollo <span className="lg:block">frito</span>
        </h2>
        <div className="mt-4 flex items-center justify-between gap-4 lg:block">
          <p className="text-[14px] font-semibold opacity-85 lg:text-[17px]">
            piezas · baldes · [PENDIENTE DE CONFIRMAR]
          </p>
          <Link
            href="/carta/pollo"
            className="cta shrink-0 bg-hueso px-4 py-[11px] text-[14px] font-extrabold tracking-[1.5px] text-salsa lg:mt-[26px] lg:inline-block lg:px-[26px] lg:py-[15px] lg:text-[17px] lg:tracking-[2px]"
            style={{ boxShadow: '4px 4px 0 rgba(26,23,18,.35)' }}
          >
            VER POLLO →
          </Link>
        </div>
      </div>
    </section>
  )
}

/**
 * S13 · Postres y bebidas.
 *
 * Mobile: bloque compacto de dos columnas, un respiro antes del cierre.
 * Desktop: ocupa la mitad derecha del bloque interactivo, apilado en vertical
 * y a sangre, con la etiqueta encima de la foto.
 */
export function PostresBebidas() {
  const bebidas = data.getCategoria('bebidas')
  const postres = data.getCategoria('postres')

  return (
    <section className="flex gap-[14px] px-[22px] py-[26px] lg:flex-1 lg:flex-col lg:gap-0 lg:p-0">
      {[bebidas, postres].map((c) =>
        c ? (
          <Link key={c.slug} href={`/carta/${c.slug}`} className="relative flex-1 lg:min-h-[200px]">
            <span className="relative block h-[130px] lg:absolute lg:inset-0 lg:h-auto">
              <ImageSlot imagen={c.imagen} cubrir sizes="(min-width: 1024px) 600px, 170px" />
            </span>
            <span className="mt-2 flex items-baseline justify-between lg:hidden">
              <span className="text-[21px] font-extrabold uppercase">{c.nombre}</span>
              <span className="text-[15px] font-extrabold text-salsa">→</span>
            </span>
            <span className="absolute bottom-[14px] left-[18px] hidden bg-negro px-[14px] py-2 text-[20px] font-extrabold tracking-[1px] text-hueso uppercase lg:block">
              {c.nombre} →
            </span>
          </Link>
        ) : null,
      )}
    </section>
  )
}
