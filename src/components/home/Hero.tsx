import Link from 'next/link'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Cta, Etiqueta, Manuscrito, Polaroid, Sticker } from '@/components/ui/primitivos'
import { data } from '@/lib/data'

/**
 * S2 · Hero PANCHOLAB — la mesa de trabajo.
 *
 * Estructura 1d (mesa de trabajo) con la espontaneidad gráfica de 1c (vidriera):
 * papel, polaroid con cinta, sticker y el chip flotante que anticipa la
 * interacción. El producto es enorme y la marca se reconoce sin leer el nombre.
 *
 * Intención de motion: la polaroid entra con ATERRIZAJE; el chip "GUSTO ×3"
 * flota en loop suave (se suprime con `prefers-reduced-motion`).
 */
export function Hero() {
  const pancho = data.getProducto('pancho-3-gustos')

  return (
    <section className="relative overflow-hidden px-[22px] pt-7 pb-[34px]">
      <div className="mb-3 flex items-center gap-[10px]">
        <Etiqueta fondo="#B4341F" color="#EFE7D6" rotacion={-1.5}>
          PANCHOLAB
        </Etiqueta>
        <span className="text-[12px] font-semibold tracking-[1.5px] text-metal-oscuro">
          BVR. ESPAÑA 2140 · MONTEVIDEO
        </span>
      </div>

      <h1 className="text-[52px] leading-[.92] font-extrabold tracking-[-.5px] uppercase">
        Hacemos todos <span className="text-salsa">tus panchos</span> realidad
      </h1>

      <div className="relative mx-[6px] mt-[26px]">
        <Polaroid caption="pancho grill · 3 gustos a elección">
          {pancho ? (
            <ImageSlot imagen={pancho.imagen} className="h-[236px] w-full" priority sizes="368px" />
          ) : null}
        </Polaroid>
        <div
          aria-hidden
          className="anim-flotar absolute top-[-22px] right-[-6px] bg-queso px-[10px] py-[6px] text-[12px] font-extrabold tracking-[1px] text-tinta"
          style={{ boxShadow: '0 14px 16px rgba(26,23,18,.3)' }}
        >
          GUSTO ×3
        </div>
      </div>

      <div className="mt-7 flex items-center gap-4">
        <Cta href="/arma-el-tuyo" className="px-[30px] py-4 text-[19px] hover:bg-mostaza-hover">
          ARMÁ EL TUYO
        </Cta>
        <Link
          href="/carta"
          className="text-[16px] font-semibold text-metal-oscuro underline underline-offset-4"
        >
          ver la carta
        </Link>
      </div>

      <Sticker className="absolute right-[14px] bottom-[-14px] z-2">
        <Manuscrito>#lapeorpancheríadeluruguay</Manuscrito>
      </Sticker>
    </section>
  )
}
