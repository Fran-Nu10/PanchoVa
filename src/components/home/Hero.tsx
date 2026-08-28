import Link from 'next/link'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Cta, Etiqueta, Fantasma, Manuscrito, Polaroid, Sticker } from '@/components/ui/primitivos'
import { data } from '@/lib/data'

/**
 * S2 · Hero PANCHOLAB — la mesa de trabajo.
 *
 * Estructura 1d (mesa de trabajo) con la espontaneidad gráfica de 1c (vidriera):
 * papel, polaroid con cinta, sticker y el chip flotante que anticipa la
 * interacción. El producto es enorme y la marca se reconoce sin leer el nombre.
 *
 * Mobile apila: titular, polaroid, CTAs. Desktop parte en dos columnas de 600px
 * con 60px de aire entre ellas, sobre un "QUE PANCHES BIEN" de 210px en
 * contorno que cruza la sección — no es el mobile ensanchado, es otra
 * composición con el mismo material.
 *
 * Intención de motion: la polaroid entra con ATERRIZAJE; el chip "GUSTO ×3"
 * flota en loop suave (se suprime con `prefers-reduced-motion`).
 */
export function Hero() {
  const pancho = data.getProducto('pancho-3-gustos')

  return (
    <section className="contenedor relative overflow-hidden pt-7 pb-[34px] lg:flex lg:items-center lg:gap-15 lg:pt-[70px] lg:pb-[90px]">
      <Fantasma
        className="hidden text-[210px] leading-[.9] lg:block"
        grosor="1.5px"
        style={{ top: 40, left: -60, transform: 'rotate(-3deg)' }}
      >
        Que panches bien
      </Fantasma>

      <div className="relative lg:max-w-[600px] lg:flex-1">
        <div className="mb-3 flex items-center gap-[10px] lg:mb-[18px]">
          <Etiqueta
            fondo="#B4341F"
            color="#EFE7D6"
            rotacion={-1.5}
            className="lg:!px-3 lg:!py-[6px] lg:!text-[13px] lg:!tracking-[3px]"
          >
            PANCHOLAB
          </Etiqueta>
          <span className="text-[12px] font-semibold tracking-[1.5px] text-metal-oscuro lg:text-[14px] lg:tracking-[2px]">
            BVR. ESPAÑA 2140 · MONTEVIDEO
            <span className="hidden lg:inline"> · DESDE 2015</span>
          </span>
        </div>

        <h1 className="text-[52px] leading-[.92] font-extrabold tracking-[-.5px] uppercase lg:text-[96px] lg:leading-[.9] lg:tracking-[-1px]">
          Hacemos todos <span className="text-salsa">tus panchos</span> realidad
        </h1>

        {/* Bajada sólo desktop: a 1440 hay aire para explicar; a 390 estorba. */}
        <p className="mt-[18px] hidden max-w-[420px] text-[20px] font-medium text-metal-oscuro lg:block">
          Elegí 3 gustos entre miles de combinaciones. El pancho se arma frente a vos.
        </p>

        <div className="order-3 mt-7 flex items-center gap-4 lg:mt-[34px] lg:gap-[22px]">
          <Cta
            href="/arma-el-tuyo"
            className="px-[30px] py-4 text-[19px] hover:bg-mostaza-hover lg:px-10 lg:py-[19px] lg:text-[21px]"
            sombra="6px 6px 0 #1a1712"
          >
            ARMÁ EL TUYO
          </Cta>
          <Link
            href="/carta"
            className="text-[16px] font-semibold text-metal-oscuro underline underline-offset-4 lg:text-[17px] lg:underline-offset-[5px]"
          >
            ver la carta
          </Link>
        </div>
      </div>

      {/*
        En mobile la polaroid va entre el titular y los CTAs; en desktop es la
        columna derecha. `order` resuelve el reordenamiento sin duplicar markup.
      */}
      <div className="relative mx-[6px] mt-[26px] -order-1 lg:order-none lg:mx-0 lg:mt-0 lg:w-[600px] lg:shrink-0">
        <Polaroid
          caption="pancho grill · 3 gustos a elección"
          papelClassName="p-[11px] pb-[34px] shadow-[7px_9px_0_rgba(26,23,18,.22)] lg:p-4 lg:pb-[52px] lg:shadow-[12px_14px_0_rgba(26,23,18,.2)]"
          captionClassName="bottom-[8px] left-[15px] text-[15px] lg:bottom-3 lg:left-[22px] lg:text-[21px]"
        >
          {pancho ? (
            <ImageSlot
              imagen={pancho.imagen}
              className="h-[236px] w-full lg:h-[420px]"
              priority
              sizes="(min-width: 1024px) 570px, 368px"
            />
          ) : null}
        </Polaroid>

        <div
          aria-hidden
          className="anim-flotar absolute top-[-22px] right-[-6px] bg-queso px-[10px] py-[6px] text-[12px] font-extrabold tracking-[1px] text-tinta lg:top-[-30px] lg:right-[-18px] lg:px-[14px] lg:py-[9px] lg:text-[15px]"
          style={{ boxShadow: '0 14px 16px rgba(26,23,18,.3)' }}
        >
          GUSTO ×3
        </div>

        {/* En desktop el sticker cuelga de la polaroid, no del borde de la sección. */}
        <Sticker className="absolute right-6 -bottom-[18px] z-2 hidden lg:block lg:text-[16px]">
          <Manuscrito>#lapeorpancheríadeluruguay</Manuscrito>
        </Sticker>
      </div>

      <Sticker className="absolute right-[14px] bottom-[-14px] z-2 lg:hidden">
        <Manuscrito>#lapeorpancheríadeluruguay</Manuscrito>
      </Sticker>
    </section>
  )
}
