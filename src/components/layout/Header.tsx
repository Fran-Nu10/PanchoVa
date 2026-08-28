'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '@/lib/cart/CartContext'

/** Navegación principal de desktop. En mobile vive en el menú full-screen. */
const NAV = [
  { nombre: 'CARTA', href: '/carta' },
  { nombre: 'ARMÁ EL TUYO', href: '/arma-el-tuyo' },
  { nombre: 'COMBOS', href: '/carta/combos' },
  { nombre: 'STORE', href: '/store' },
  { nombre: 'LOCALES', href: '/locales' },
] as const

/**
 * Header. Dos densidades, un solo componente.
 *
 * Mobile: 56px, hamburguesa + logo + carta + carrito.
 * Desktop: 72px pegajoso, nav horizontal completa, buscador inline de 220px y
 * carrito — se siente ecommerce desde el primer momento, sin menú escondido.
 */
export function Header() {
  const pathname = usePathname()
  const { cantidad, menuOpen, setMenuOpen, cartOpen, setCartOpen } = useCart()

  const abrirCarrito = () => {
    setCartOpen(!cartOpen)
    setMenuOpen(false)
  }

  const badge =
    cantidad > 0 ? (
      <span
        // `key` reinicia la animación en cada cambio de cuenta.
        key={cantidad}
        className="anim-aterrizaje absolute top-[-10px] right-[-11px] min-w-4 bg-mostaza text-center text-[11px] font-extrabold text-black lg:top-[-11px] lg:min-w-[17px]"
      >
        {cantidad}
      </span>
    ) : null

  return (
    <header className="z-60 shrink-0 bg-negro text-hueso lg:sticky lg:top-0 lg:z-50 lg:border-b lg:border-borde-oscuro">
      <div className="contenedor flex h-14 items-center justify-between !px-[14px] lg:h-[72px] lg:!px-12">
        <div className="flex items-center gap-3 lg:gap-11">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(!menuOpen)
              setCartOpen(false)
            }}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="flex h-[34px] w-[34px] flex-col justify-center gap-[5px] lg:hidden"
          >
            <span className="h-[2.5px] w-[22px] bg-hueso" />
            <span className="h-[2.5px] w-[14px] bg-hueso" />
          </button>

          <Link href="/" className="flex flex-col leading-none" aria-label="Pancho Va! — inicio">
            <span className="font-gotica text-[25px] lg:text-[30px]">Pancho va!</span>
            <span className="text-[6.5px] tracking-[3.4px] text-metal lg:text-[7px] lg:tracking-[4px]">
              DIE HUNGERKILLER
            </span>
          </Link>

          <nav className="hidden gap-7 text-[15px] font-bold tracking-[2px] lg:flex">
            {NAV.map((l) => {
              const activo = pathname === l.href
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={activo ? 'page' : undefined}
                  className={`py-[6px] hover:text-mostaza ${
                    activo ? 'border-b-2 border-mostaza text-mostaza' : 'text-hueso'
                  }`}
                >
                  {l.nombre}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4 lg:gap-6">
          <Link
            href="/carta"
            className="text-[14px] font-bold tracking-[2px] text-hueso hover:text-mostaza lg:hidden"
          >
            CARTA
          </Link>

          {/* Buscador inline: foundation visual, necesita el catálogo oficial. */}
          <Link
            href="/carta"
            className="hidden w-[220px] items-center gap-2 border-[1.5px] border-borde-oscuro-2 px-4 py-2 hover:border-metal lg:flex"
          >
            <span
              aria-hidden
              className="relative h-3 w-3 border-2 border-metal"
              style={{ borderRadius: '50%' }}
            >
              <span className="absolute right-[-3px] bottom-[-4px] h-[2px] w-[6px] rotate-45 bg-metal" />
            </span>
            <span className="text-[14px] text-metal">buscá tu pancho…</span>
          </Link>

          <button
            type="button"
            onClick={abrirCarrito}
            aria-label={`Tu pedido — ${cantidad} ${cantidad === 1 ? 'ítem' : 'ítems'}`}
            className="relative h-5 w-6 border-2 border-t-0 border-hueso lg:h-[22px] lg:w-[26px]"
          >
            {/* Silueta de bolsa dibujada con bordes — sin librería de íconos. */}
            <span className="absolute top-[-8px] left-[3px] h-2 w-3 border-2 border-b-0 border-hueso lg:top-[-9px] lg:left-1 lg:h-[9px] lg:w-[13px]" />
            {badge}
          </button>
        </div>
      </div>
    </header>
  )
}
