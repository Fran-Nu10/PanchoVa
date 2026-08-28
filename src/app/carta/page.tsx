import Link from 'next/link'
import { data } from '@/lib/data'
import { Superficie } from '@/components/layout/Superficie'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Manuscrito, Precio, sombraDura } from '@/components/ui/primitivos'

/**
 * /carta — la herramienta de exploración.
 *
 * La home inspira; la carta organiza. Acá manda encontrar rápido: buscador,
 * chips de categoría fijos al scrollear y filas densas y legibles. Nada de
 * composiciones editoriales que hagan más lento el recorrido.
 *
 * En desktop la herramienta se ensancha, no se decora: el buscador ocupa media
 * columna, los chips siguen pegados bajo el header y las filas pasan a dos
 * columnas para que entre más carta por pantalla.
 */

const SECCIONES = [
  { slug: 'combos', nota: 'pancho + papas + bebida' },
  { slug: 'panchos', nota: 'elegí 3 gustos' },
  { slug: 'salchichas', nota: 'línea alemana' },
  { slug: 'papas', nota: 'solas o killer' },
] as const

const CHIPS = ['Todos', 'Combos', 'Panchos', 'Salchichas', 'Papas', 'Pollo'] as const

export default function CartaPage() {
  return (
    <Superficie>
      <div className="contenedor pt-[18px] lg:pt-10">
        <h1 className="text-[42px] leading-none font-extrabold uppercase lg:text-[72px]">La carta</h1>
        {/*
          Buscador: foundation visual. La búsqueda real necesita el catálogo
          oficial, que todavía no existe.
        */}
        <label className="mt-3 flex items-center gap-2 border-[1.5px] border-tinta bg-papel-claro px-3 py-[11px] lg:mt-6 lg:max-w-[560px] lg:px-4 lg:py-4">
          <span
            aria-hidden
            className="relative h-[14px] w-[14px] rounded-full border-2 border-metal-oscuro"
            style={{ borderRadius: '50%' }}
          >
            <span className="absolute right-[-4px] bottom-[-5px] h-[2px] w-[7px] bg-metal-oscuro rotate-45" />
          </span>
          <input
            type="search"
            placeholder="buscá tu pancho…"
            aria-label="Buscar en la carta"
            className="w-full bg-transparent text-[15px] font-medium text-tinta outline-none placeholder:text-metal-oscuro lg:text-[18px]"
          />
        </label>
      </div>

      <nav className="sin-scrollbar contenedor sticky top-0 z-5 flex gap-2 overflow-x-auto border-b-[1.5px] border-[rgba(26,23,18,.2)] bg-papel pt-[14px] pb-3 lg:top-[72px] lg:mt-8 lg:gap-3 lg:pt-5 lg:pb-4">
        {CHIPS.map((c, i) => {
          const activo = i === 0
          return activo ? (
            <span
              key={c}
              className="shrink-0 border-[1.5px] border-tinta bg-tinta px-[13px] py-2 text-[14px] font-bold tracking-[1px] text-hueso lg:px-5 lg:py-3 lg:text-[15px]"
            >
              {c.toUpperCase()}
            </span>
          ) : (
            <Link
              key={c}
              href={`/carta/${c.toLowerCase()}`}
              className="shrink-0 border-[1.5px] border-tinta px-[13px] py-2 text-[14px] font-bold tracking-[1px] hover:bg-[rgba(26,23,18,.07)] lg:px-5 lg:py-3 lg:text-[15px]"
            >
              {c.toUpperCase()}
            </Link>
          )
        })}
      </nav>

      {SECCIONES.map((s) => {
        const categoria = data.getCategoria(s.slug)
        const items = data.getProductosPorCategoria(s.slug)
        if (!categoria) return null
        return (
          <section key={s.slug} className="pt-5 pb-1 lg:pt-10">
            <div className="contenedor flex items-baseline gap-[10px]">
              <h2 className="text-[27px] font-extrabold uppercase lg:text-[38px]">{categoria.nombre}</h2>
              <Manuscrito className="text-[13px] text-salsa lg:text-[17px]">{s.nota}</Manuscrito>
            </div>
            <ul className="lg:mx-auto lg:w-full lg:max-w-[1440px] lg:px-18 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-x-14">
              {items.map((m, i) => (
                <li key={m.slug}>
                  <Link
                    href={`/producto/${m.slug}`}
                    className="flex items-center gap-[13px] border-b border-[rgba(26,23,18,.15)] px-[22px] py-3 hover:bg-[rgba(26,23,18,.05)] active:bg-[rgba(26,23,18,.09)] lg:gap-5 lg:px-0 lg:py-4 lg:transition-[padding] lg:hover:bg-transparent lg:hover:pl-2"
                    style={{ opacity: m.disponible ? 1 : 0.75 }}
                  >
                    {m.imagen.src ? (
                      <ImageSlot
                        imagen={m.imagen}
                        sizes="50px"
                        className="h-[50px] w-[50px] shrink-0 border-[3px] border-[#F6F0E2] lg:h-[68px] lg:w-[68px] lg:border-4"
                        style={{
                          boxShadow: sombraDura(2, 3, 'rgba(26,23,18,.18)'),
                          transform: `rotate(${i % 2 ? 2 : -2}deg)`,
                        }}
                      />
                    ) : null}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[21px] leading-none font-extrabold uppercase lg:text-[25px]">
                        {m.nombre}
                      </span>
                      <span className="mt-[2px] block text-[13px] font-medium text-metal-oscuro lg:mt-1 lg:text-[15px]">
                        {m.desc}
                      </span>
                    </span>
                    <Precio precio={m.precio} className="shrink-0 text-[18px] lg:text-[21px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <section className="pt-5 lg:pt-10">
        <div className="contenedor flex items-baseline gap-[10px]">
          <h2 className="text-[27px] font-extrabold uppercase lg:text-[38px]">Pollo · Bebidas · Postres</h2>
          <Manuscrito className="text-[13px] text-salsa lg:text-[17px]">en camino</Manuscrito>
        </div>
        <p className="contenedor py-3 text-[15px] text-metal-oscuro opacity-70 lg:text-[17px]">
          Carta completa [PENDIENTE DE CONFIRMAR]
        </p>
      </section>

      <p className="contenedor pt-6 pb-[30px] text-center text-[12px] tracking-[2px] text-metal-oscuro lg:pt-14 lg:pb-20 lg:text-[13px]">
        PRECIOS Y CARTA COMPLETA [PENDIENTE DE CONFIRMAR]
      </p>
    </Superficie>
  )
}
