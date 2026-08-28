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
      <div className="px-[22px] pt-[18px]">
        <h1 className="text-[42px] leading-none font-extrabold uppercase">La carta</h1>
        {/*
          Buscador: foundation visual. La búsqueda real necesita el catálogo
          oficial, que todavía no existe.
        */}
        <label className="mt-3 flex items-center gap-2 border-[1.5px] border-tinta bg-papel-claro px-3 py-[11px]">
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
            className="w-full bg-transparent text-[15px] font-medium text-tinta outline-none placeholder:text-metal-oscuro"
          />
        </label>
      </div>

      <nav className="sin-scrollbar sticky top-0 z-5 flex gap-2 overflow-x-auto border-b-[1.5px] border-[rgba(26,23,18,.2)] bg-papel px-[22px] pt-[14px] pb-3">
        {CHIPS.map((c, i) => {
          const activo = i === 0
          return activo ? (
            <span
              key={c}
              className="shrink-0 border-[1.5px] border-tinta bg-tinta px-[13px] py-2 text-[14px] font-bold tracking-[1px] text-hueso"
            >
              {c.toUpperCase()}
            </span>
          ) : (
            <Link
              key={c}
              href={`/carta/${c.toLowerCase()}`}
              className="shrink-0 border-[1.5px] border-tinta px-[13px] py-2 text-[14px] font-bold tracking-[1px]"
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
          <section key={s.slug} className="pt-5 pb-1">
            <div className="flex items-baseline gap-[10px] px-[22px]">
              <h2 className="text-[27px] font-extrabold uppercase">{categoria.nombre}</h2>
              <Manuscrito className="text-[13px] text-salsa">{s.nota}</Manuscrito>
            </div>
            <ul>
              {items.map((m, i) => (
                <li key={m.slug}>
                  <Link
                    href={`/producto/${m.slug}`}
                    className="flex items-center gap-[13px] border-b border-[rgba(26,23,18,.15)] px-[22px] py-3 hover:bg-[rgba(26,23,18,.05)] active:bg-[rgba(26,23,18,.09)]"
                    style={{ opacity: m.disponible ? 1 : 0.75 }}
                  >
                    {m.imagen.src ? (
                      <ImageSlot
                        imagen={m.imagen}
                        sizes="50px"
                        className="h-[50px] w-[50px] shrink-0 border-[3px] border-[#F6F0E2]"
                        style={{
                          boxShadow: sombraDura(2, 3, 'rgba(26,23,18,.18)'),
                          transform: `rotate(${i % 2 ? 2 : -2}deg)`,
                        }}
                      />
                    ) : null}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[21px] leading-none font-extrabold uppercase">
                        {m.nombre}
                      </span>
                      <span className="mt-[2px] block text-[13px] font-medium text-metal-oscuro">
                        {m.desc}
                      </span>
                    </span>
                    <Precio precio={m.precio} className="shrink-0 text-[18px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <section className="pt-5">
        <div className="flex items-baseline gap-[10px] px-[22px]">
          <h2 className="text-[27px] font-extrabold uppercase">Pollo · Bebidas · Postres</h2>
          <Manuscrito className="text-[13px] text-salsa">en camino</Manuscrito>
        </div>
        <p className="px-[22px] py-3 text-[15px] text-metal-oscuro opacity-70">
          Carta completa [PENDIENTE DE CONFIRMAR]
        </p>
      </section>

      <p className="px-[22px] pt-6 pb-[30px] text-center text-[12px] tracking-[2px] text-metal-oscuro">
        PRECIOS Y CARTA COMPLETA [PENDIENTE DE CONFIRMAR]
      </p>
    </Superficie>
  )
}
