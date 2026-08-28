'use client'

import Link from 'next/link'
import { useCart } from '@/lib/cart/CartContext'

/**
 * Header fijo de 56px. Logo (vuelve a la home), acceso directo a la carta y
 * carrito con badge. El badge entra con ATERRIZAJE cada vez que sube la cuenta.
 */
export function Header() {
  const { cantidad, menuOpen, setMenuOpen, cartOpen, setCartOpen } = useCart()

  return (
    <header className="z-60 flex h-14 shrink-0 items-center justify-between bg-negro px-[14px] text-hueso">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen)
            setCartOpen(false)
          }}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          className="flex h-[34px] w-[34px] flex-col justify-center gap-[5px]"
        >
          <span className="h-[2.5px] w-[22px] bg-hueso" />
          <span className="h-[2.5px] w-[14px] bg-hueso" />
        </button>

        <Link href="/" className="flex flex-col leading-none" aria-label="Pancho Va! — inicio">
          <span className="font-gotica text-[25px]">Pancho va!</span>
          <span className="text-[6.5px] tracking-[3.4px] text-metal">DIE HUNGERKILLER</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/carta"
          className="text-[14px] font-bold tracking-[2px] text-hueso hover:text-mostaza"
        >
          CARTA
        </Link>

        <button
          type="button"
          onClick={() => {
            setCartOpen(!cartOpen)
            setMenuOpen(false)
          }}
          aria-label={`Tu pedido — ${cantidad} ${cantidad === 1 ? 'ítem' : 'ítems'}`}
          className="relative h-5 w-6 border-2 border-t-0 border-hueso"
        >
          {/* Silueta de bolsa dibujada con bordes — sin librería de íconos. */}
          <span className="absolute top-[-8px] left-[3px] h-2 w-3 border-2 border-b-0 border-hueso" />
          {cantidad > 0 ? (
            <span
              // `key` fuerza el reinicio de la animación en cada cambio de cuenta.
              key={cantidad}
              className="anim-aterrizaje absolute top-[-10px] right-[-11px] min-w-4 bg-mostaza text-center text-[11px] font-extrabold text-black"
            >
              {cantidad}
            </span>
          ) : null}
        </button>
      </div>
    </header>
  )
}
