'use client'

import Link from 'next/link'
import { useCart } from '@/lib/cart/CartContext'
import { Gotica, Sticker } from '@/components/ui/primitivos'

const LINKS = [
  { nombre: 'La carta', href: '/carta' },
  { nombre: 'Armá el tuyo', href: '/arma-el-tuyo' },
  { nombre: 'Combos', href: '/carta/combos' },
  { nombre: 'Store', href: '/store' },
  { nombre: 'Locales', href: '/locales' },
] as const

/** Menú full-screen con links grandes — cómodo para el pulgar. */
export function MenuSheet() {
  const { menuOpen, setMenuOpen, setCartOpen } = useCart()
  if (!menuOpen) return null

  return (
    <div
      className="anim-fade-in absolute inset-0 z-70 flex flex-col px-6 py-5 text-hueso lg:hidden"
      style={{ background: 'rgba(13,11,8,.97)' }}
    >
      <div className="flex items-center justify-between">
        <Gotica className="text-[28px]">Pancho va!</Gotica>
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Cerrar menú"
          className="flex h-11 w-11 items-center justify-center text-[26px] text-hueso"
        >
          ✕
        </button>
      </div>

      <nav className="mt-[26px] flex flex-col gap-1">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            className="text-[40px] leading-[1.15] font-extrabold text-hueso uppercase hover:text-mostaza"
          >
            {l.nombre}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false)
            setCartOpen(true)
          }}
          className="w-fit text-[40px] leading-[1.15] font-extrabold text-hueso uppercase hover:text-mostaza"
        >
          Tu pedido
        </button>
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <Sticker rotacion={-3} className="text-[14px]">
          #lapeorpancheríadeluruguay
        </Sticker>
        <p className="text-[13px] leading-[1.6] text-metal">
          Bvr. España 2140 bis · Montevideo
          <br />
          @panchova_uy
        </p>
      </div>
    </div>
  )
}
