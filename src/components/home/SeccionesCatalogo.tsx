import Link from 'next/link'
import { data } from '@/lib/data'
import { ImageSlot } from '@/components/ui/ImageSlot'
import {
  DentadoTicket,
  Etiqueta,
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
 */

/** S3 · Tira horizontal de categorías — exploración táctil, no una grilla. */
export function Categorias() {
  const cats = data.getCategorias()
  return (
    <section className="bg-negro pt-[26px] pb-7 text-hueso">
      <div className="flex items-baseline justify-between px-[22px] pb-4">
        <h2 className="text-[30px] font-extrabold tracking-[.5px] uppercase">La carta</h2>
        <Link href="/carta" className="text-[14px] font-bold tracking-[1.5px] text-mostaza">
          VER TODA →
        </Link>
      </div>
      <div className="sin-scrollbar flex gap-[10px] overflow-x-auto px-[22px] pb-[6px]">
        {cats.map((c) => (
          <Link
            key={c.slug}
            href={`/carta/${c.slug}`}
            className="relative h-[148px] w-[118px] shrink-0 overflow-hidden border-[1.5px] border-borde-oscuro active:translate-x-px active:translate-y-px"
            style={{ background: c.fondo }}
          >
            {c.imagen.src ? (
              <>
                <ImageSlot imagen={c.imagen} cubrir sizes="118px" />
                <span
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 30%, rgba(13,11,8,.9))',
                  }}
                />
              </>
            ) : null}
            <span className="absolute right-2 bottom-2 left-[10px]">
              <span className="block text-[19px] leading-[.95] font-extrabold text-hueso uppercase">
                {c.nombre}
              </span>
              <span className="mt-[2px] block text-[10.5px] tracking-[1px] text-hueso opacity-65">
                {c.sub}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/** S4 · Destacados — carrusel de polaroids inclinadas, no cards idénticas. */
export function Destacados() {
  const destacados = data.getDestacados()
  return (
    <section className="border-b-[1.5px] border-[rgba(26,23,18,.2)] pt-7 pb-[30px]">
      <div className="flex items-center gap-[10px] px-[22px] pb-1">
        <Etiqueta>LOS QUE MÁS PANCHEAN</Etiqueta>
      </div>
      <h2 className="px-[22px] pb-4 text-[34px] leading-none font-extrabold uppercase">
        Pedilos con los ojos cerrados
      </h2>
      <div className="sin-scrollbar flex gap-[14px] overflow-x-auto px-[22px] pt-[6px] pb-[10px]">
        {destacados.map((d, i) => (
          <Link
            key={d.slug}
            href={`/producto/${d.slug}`}
            className="relative w-[225px] shrink-0 bg-papel-claro p-[14px] active:translate-x-[2px] active:translate-y-[2px]"
            style={{
              boxShadow: sombraDura(5, 6),
              transform: `rotate(${i % 2 ? 1 : -1}deg)`,
            }}
          >
            <ImageSlot
              imagen={d.imagen}
              sizes="64px"
              className="absolute top-[-12px] right-[-8px] h-16 w-16 border-[3px] border-[#F6F0E2]"
              style={{ boxShadow: sombraDura(2, 3, 'rgba(26,23,18,.25)'), transform: 'rotate(4deg)' }}
            />
            <Manuscrito className="text-[12px] text-salsa">
              {['el de siempre', 'el de la casa', 'con panceta', 'veggie'][i] ?? ''}
            </Manuscrito>
            <span className="my-1 block max-w-[150px] text-[27px] leading-[.95] font-extrabold uppercase">
              {d.nombre}
            </span>
            <span className="block text-[13px] font-medium text-metal-oscuro">{d.desc}</span>
            <span className="mt-3 flex items-center justify-between">
              <Precio precio={d.precio} className="text-[22px]" />
              <span className="bg-tinta px-[13px] py-2 text-[13px] font-extrabold tracking-[1px] text-mostaza">
                ARMALO →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/** S6 · Panchos — un producto hero enorme y luego lista, no seis cards iguales. */
export function Panchos() {
  const hero = data.getProducto('pancho-3-gustos')
  const resto = data
    .getProductosPorCategoria('panchos')
    .filter((p) => p.slug !== 'pancho-3-gustos')

  return (
    <section className="pt-[30px] pb-[6px]">
      <div className="flex items-baseline justify-between px-[22px]">
        <h2 className="text-[38px] leading-none font-extrabold uppercase">Panchos</h2>
        <Link href="/carta/panchos" className="text-[14px] font-bold tracking-[1.5px] text-salsa">
          VER TODOS →
        </Link>
      </div>

      {hero ? (
        <Link href={`/producto/${hero.slug}`} className="relative mt-[18px] block h-[250px]">
          <span
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${hero.imagen.src}')`,
              backgroundSize: '170%',
              backgroundPosition: '38% 30%',
              filter: 'contrast(1.14) saturate(1.1)',
            }}
          />
          <span
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, transparent 35%, rgba(13,11,8,.9))' }}
          />
          <span className="absolute right-[22px] bottom-[14px] left-[22px] flex items-end justify-between text-hueso">
            <span>
              <Manuscrito className="block text-[14px] text-queso">el punto de partida</Manuscrito>
              <span className="block text-[30px] leading-[.95] font-extrabold uppercase">
                Pancho ·<br />3 gustos a elección
              </span>
            </span>
            <Precio precio={hero.precio} className="text-[24px]" />
          </span>
        </Link>
      ) : null}

      <ul>
        {resto.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/producto/${p.slug}`}
              className="flex items-center justify-between gap-3 border-b border-[rgba(26,23,18,.18)] px-[22px] py-[15px] hover:bg-[rgba(26,23,18,.05)] active:bg-[rgba(26,23,18,.09)]"
            >
              <span>
                <span className="block text-[24px] leading-none font-extrabold uppercase">
                  {p.nombre}
                </span>
                <span className="mt-[2px] block text-[13px] font-medium text-metal-oscuro">
                  {p.desc}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <Precio precio={p.precio} className="text-[19px]" />
                <span className="flex h-[30px] w-[30px] items-center justify-center border-[1.5px] border-tinta text-[17px] font-extrabold">
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** S8 · Salchichas — split asimétrico: foto grande + dos fichas verticales. */
export function Salchichas() {
  const items = data.getProductosPorCategoria('salchichas')
  const categoria = data.getCategoria('salchichas')

  return (
    <section className="bg-negro px-[22px] pt-[30px] pb-[34px] text-hueso">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[3px] text-metal">LÍNEA ALEMANA</p>
          <Gotica className="block text-[44px] leading-none">Salchichas</Gotica>
        </div>
        <Link
          href="/carta/salchichas"
          className="text-[14px] font-bold tracking-[1.5px] text-mostaza"
        >
          VER TODAS →
        </Link>
      </div>

      <div className="mt-[18px] flex items-stretch gap-[14px]">
        <div className="relative min-h-[210px] flex-1">
          {categoria ? <ImageSlot imagen={categoria.imagen} cubrir /> : null}
        </div>
        <div className="flex w-[132px] flex-col gap-2">
          {items.map((s) => (
            <Link
              key={s.slug}
              href={`/producto/${s.slug}`}
              className="flex-1 border-[1.5px] border-borde-oscuro p-[10px]"
            >
              <span className="block text-[19px] leading-none font-extrabold uppercase">
                {s.nombre.split(' · ')[0]}
              </span>
              <span className="mt-[3px] block text-[11.5px] text-metal">
                {s.slug === 'bratwurst' ? 'línea alemana · detalle [PENDIENTE]' : 'soja · garbanzo'}
              </span>
              <Precio precio={s.precio} className="mt-[6px] block text-[16px]" />
            </Link>
          ))}
        </div>
      </div>

      <Manuscrito
        className="mt-3 block text-[14px] text-metal"
        style={{ transform: 'rotate(-1deg)' }}
      >
        die hungerkiller no es un chiste. bueno, sí.
      </Manuscrito>
    </section>
  )
}

/** S9 · Combos — ruptura total: la sección es un ticket térmico. */
export function CombosTicket() {
  const combos = data.getProductosPorCategoria('combos')

  return (
    <section className="px-[22px] pt-[30px] pb-[34px]">
      <div className="flex items-baseline justify-between pb-[14px]">
        <h2 className="text-[38px] leading-none font-extrabold uppercase">Combos</h2>
        <Link href="/carta/combos" className="text-[14px] font-bold tracking-[1.5px] text-salsa">
          VER LOS {combos.length} →
        </Link>
      </div>

      <div
        className="relative bg-papel-claro px-[18px] pt-[18px] pb-[14px]"
        style={{ boxShadow: sombraDura(6, 8), transform: 'rotate(-.6deg)' }}
      >
        <DentadoTicket posicion="arriba" />
        <div className="mb-[6px] border-b-[1.5px] border-dashed border-metal pb-[10px] text-center">
          <Gotica className="block text-[26px]">Pancho va!</Gotica>
          <p className="text-[10px] tracking-[3px] text-metal-oscuro">
            COMBOS · PANCHO + PAPAS + BEBIDA
          </p>
        </div>

        {combos.slice(0, 4).map((c) => (
          <Link
            key={c.slug}
            href={`/producto/${c.slug}`}
            className="flex items-center gap-[10px] border-b border-dashed border-[rgba(156,150,138,.5)] py-[9px] hover:bg-[rgba(26,23,18,.04)]"
          >
            <ImageSlot
              imagen={c.imagen}
              sizes="44px"
              className="h-11 w-11 shrink-0 border-2 border-papel"
            />
            <span className="flex-1 text-[18px] font-bold uppercase">{c.nombre}</span>
            <Precio precio={c.precio} className="text-[17px]" />
          </Link>
        ))}

        <div className="flex items-center justify-between pt-[10px]">
          <p className="text-[10px] tracking-[2px] text-metal-oscuro">
            PRECIOS [PENDIENTE DE CONFIRMAR]
          </p>
          <span aria-hidden className="flex items-end gap-[2px]">
            {[2, 1, 3, 1, 2, 4, 1, 2].map((w, i) => (
              <span key={i} className="h-[14px] bg-tinta" style={{ width: w }} />
            ))}
          </span>
        </div>
        <DentadoTicket posicion="abajo" />
      </div>
    </section>
  )
}

/** S10 · Pollo — cambio de ritmo por color: el rojo salsa toma la pantalla. */
export function Pollo() {
  const categoria = data.getCategoria('pollo')
  return (
    <section className="relative overflow-hidden bg-salsa px-[22px] pt-[30px] pb-[34px] text-hueso">
      <span
        aria-hidden
        className="absolute top-[-10px] right-[-24px] text-[120px] leading-none font-extrabold uppercase"
        style={{ color: 'transparent', WebkitTextStroke: '1px rgba(239,231,214,.18)' }}
      >
        POLLO
      </span>
      <p className="text-[11px] font-semibold tracking-[3px] opacity-75">CRUJIENTE · DE VERDAD</p>
      <h2 className="mt-1 text-[44px] leading-[.92] font-extrabold uppercase">Pollo frito</h2>
      <div className="relative mt-[18px] h-[220px]">
        {categoria ? <ImageSlot imagen={categoria.imagen} cubrir /> : null}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-[14px] font-semibold opacity-85">
          piezas · baldes · [PENDIENTE DE CONFIRMAR]
        </p>
        <Link
          href="/carta/pollo"
          className="cta bg-hueso px-4 py-[11px] text-[14px] font-extrabold tracking-[1.5px] text-salsa"
          style={{ boxShadow: '4px 4px 0 rgba(26,23,18,.35)' }}
        >
          VER POLLO →
        </Link>
      </div>
    </section>
  )
}

/** S13 · Postres y bebidas — bloque compacto, respiro antes del cierre. */
export function PostresBebidas() {
  const bebidas = data.getCategoria('bebidas')
  const postres = data.getCategoria('postres')

  return (
    <section className="flex gap-[14px] px-[22px] py-[26px]">
      {[bebidas, postres].map((c) =>
        c ? (
          <Link key={c.slug} href={`/carta/${c.slug}`} className="flex-1">
            <span className="relative block h-[130px]">
              <ImageSlot imagen={c.imagen} cubrir />
            </span>
            <span className="mt-2 flex items-baseline justify-between">
              <span className="text-[21px] font-extrabold uppercase">{c.nombre}</span>
              <span className="text-[15px] font-extrabold text-salsa">→</span>
            </span>
          </Link>
        ) : null,
      )}
    </section>
  )
}
