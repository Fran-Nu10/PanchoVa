'use client'

import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart/CartContext'
import { PRECIO_PENDIENTE } from '@/lib/data'
import { Cta, Manuscrito, QtyStepper } from '@/components/ui/primitivos'

/**
 * Tu pedido.
 *
 * Mobile: bottom sheet, que es lo que se siente nativo con el pulgar.
 * Desktop: drawer lateral derecho de 440px a alto completo — con el cursor y
 * una página larga detrás, una hoja que sube desde abajo tapa la mitad de la
 * composición y obliga a scrollear dos cosas a la vez. El drawer deja el
 * catálogo visible al costado mientras editás el pedido.
 *
 * Un pancho y una remera conviven acá: el merch de PANCHOVA STORE comparte
 * estas mismas líneas, no hay un carrito paralelo.
 */
export function CartSheet() {
  const router = useRouter()
  const { lineas, cantidad, cartOpen, setCartOpen, incrementar, decrementar } = useCart()

  if (!cartOpen) return null

  const ir = (href: string) => {
    setCartOpen(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar el pedido"
        onClick={() => setCartOpen(false)}
        className="anim-fade-in fixed inset-0 z-80"
        style={{ background: 'rgba(13,11,8,.6)' }}
      />
      <div
        role="dialog"
        aria-label="Tu pedido"
        className="anim-sheet-up fixed right-0 bottom-0 left-0 z-81 flex max-h-[640px] flex-col bg-papel lg:top-0 lg:left-auto lg:h-dvh lg:max-h-none lg:w-[440px] lg:animate-none"
        style={{ boxShadow: '0 -18px 50px rgba(0,0,0,.45)' }}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-[rgba(26,23,18,.2)] px-5 pt-[14px] pb-[10px]">
          <h2 className="text-[26px] font-extrabold uppercase">Tu pedido</h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Cerrar"
            className="flex h-11 w-11 items-center justify-center text-[22px]"
          >
            ✕
          </button>
        </div>

        {cantidad === 0 ? (
          <div className="px-5 pt-[34px] pb-10 text-center">
            <Manuscrito className="inline-block text-[24px]" style={{ transform: 'rotate(-2deg)' }}>
              acá no hay nada :(
            </Manuscrito>
            <p className="mt-[6px] text-[14px] text-metal-oscuro">y vos con hambre.</p>
            <Cta
              onClick={() => ir('/arma-el-tuyo')}
              className="mx-auto mt-[18px] px-[22px] py-[13px] text-[16px] tracking-[1.5px]"
              sombra="4px 4px 0 #1a1712"
            >
              ARMÁ EL TUYO
            </Cta>
          </div>
        ) : (
          <>
            <ul className="sin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-1">
              {lineas.map((l, i) => (
                <li
                  key={`${l.nombre}·${l.detalle}`}
                  className="flex gap-3 border-b border-dashed border-[rgba(156,150,138,.6)] py-[13px]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[19px] leading-none font-extrabold uppercase">{l.nombre}</p>
                    <p className="mt-[3px] text-[13px] font-medium text-metal-oscuro">{l.detalle}</p>
                    <button
                      type="button"
                      onClick={() => ir('/arma-el-tuyo')}
                      className="mt-[5px] w-fit text-[12px] font-bold tracking-[1px] text-salsa underline underline-offset-[3px]"
                    >
                      EDITAR
                    </button>
                  </div>
                  <div className="flex shrink-0 flex-col items-end justify-between">
                    <span className="tabular text-[17px] font-extrabold">{PRECIO_PENDIENTE}</span>
                    <QtyStepper
                      qty={l.qty}
                      tamano={32}
                      onMenos={() => decrementar(i)}
                      onMas={() => incrementar(i)}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <div className="shrink-0 border-t-[1.5px] border-[rgba(26,23,18,.2)] bg-papel-claro px-5 pt-3 pb-[18px]">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] tracking-[1px] text-metal-oscuro">
                  SUBTOTAL · VALORES DEMO
                </span>
                <span className="tabular text-[26px] font-extrabold">{PRECIO_PENDIENTE}</span>
              </div>
              <Cta
                onClick={() => ir('/checkout')}
                className="mt-3 w-full py-4 text-[19px] hover:bg-mostaza-hover"
              >
                CONTINUAR →
              </Cta>
            </div>
          </>
        )}
      </div>
    </>
  )
}
