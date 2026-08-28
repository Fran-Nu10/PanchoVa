'use client'

import { data } from '@/lib/data'
import { useCart } from '@/lib/cart/CartContext'
import { Superficie } from '@/components/layout/Superficie'
import { Marquee } from '@/components/store/Marquee'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Cta, Gotica, Manuscrito, Polaroid, Precio } from '@/components/ui/primitivos'

const COLOR_BADGE: Record<string, string> = {
  'DROP 001': '#F2A61D',
  NEW: '#7DB643',
  LIMITED: '#F5C64F',
  'SOLD OUT': '#9C968A',
}

const DETALLE_MERCH = 'merch · talle [PENDIENTE]'

/**
 * PANCHOVA STORE — una pequeña marca de streetwear dentro de Pancho Va!.
 *
 * La comida desaparece un momento y la marca pasa a ser el producto. Cambia el
 * fondo (negro en toda la superficie) y el lenguaje se vuelve drop culture,
 * pero la tipografía, los bordes, el radio 0 y el motion son los mismos: esto
 * no es otra web.
 *
 * El merch entra al MISMO pedido que la comida — un pancho y una remera van
 * juntos al mismo checkout. No hay carrito paralelo.
 */
export default function StorePage() {
  const merch = data.getMerch()
  const { agregar, contiene } = useCart()
  const hero = merch[0]
  const resto = merch.slice(1)

  return (
    <Superficie className="bg-negro text-hueso">
      <Marquee />

      {hero ? (
        <section className="relative overflow-hidden px-[22px] pt-6">
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 right-[-14px] text-[96px] font-extrabold"
            style={{ color: 'transparent', WebkitTextStroke: '1px rgba(239,231,214,.1)' }}
          >
            001
          </span>
          <p className="text-[11px] font-bold tracking-[3px] text-mostaza">
            DROP 001 · YA DISPONIBLE
          </p>
          <Gotica className="mt-1 block text-[56px] leading-[.95]">
            Panchova
            <br />
            Store
          </Gotica>
          <Manuscrito
            className="mt-2 block text-[18px] text-queso"
            style={{ transform: 'rotate(-2deg)' }}
          >
            no todo se come.
          </Manuscrito>

          <div className="relative mx-1 mt-[22px]">
            <Polaroid
              rotacion={-1.5}
              cintas="ninguna"
              padding="10px 10px 30px"
              sombra="7px 9px 0 rgba(242,166,29,.28)"
              caption="pancho club tee · mockup conceptual"
            >
              <div className="relative h-[280px] text-tinta">
                <ImageSlot imagen={hero.imagen} cubrir />
              </div>
            </Polaroid>
            <span
              className="absolute top-[-12px] right-[-6px] bg-salsa px-[10px] py-[5px] text-[12px] font-extrabold tracking-[2px] whitespace-nowrap text-hueso"
              style={{ transform: 'rotate(4deg)', boxShadow: '3px 3px 0 rgba(0,0,0,.5)' }}
            >
              DROP 001
            </span>
          </div>

          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-[11px] tracking-[2.5px] text-metal">
                REMERA · TALLES S–XXL [PENDIENTE]
              </p>
              <h1 className="mt-[3px] text-[32px] leading-none font-extrabold uppercase">
                {hero.nombre}
              </h1>
            </div>
            <Precio precio={hero.precio} className="text-[26px]" />
          </div>

          <Cta
            onClick={() => agregar(hero.nombre, DETALLE_MERCH)}
            variante={contiene(hero.nombre) ? 'verde' : 'mostaza'}
            sombra="5px 5px 0 rgba(239,231,214,.25)"
            className="mt-[14px] w-full py-4 text-center text-[18px]"
          >
            {contiene(hero.nombre) ? 'AGREGADO ✓' : 'AGREGAR AL PEDIDO'}
          </Cta>
        </section>
      ) : null}

      <div className="flex items-baseline justify-between px-[22px] pt-[34px]">
        <h2 className="text-[30px] leading-none font-extrabold uppercase">El resto del drop</h2>
        <span className="text-[11px] tracking-[2px] text-metal-oscuro">MOCKUPS</span>
      </div>

      {resto.map((m) => {
        const agotado = !m.disponible
        const en = contiene(m.nombre)
        return (
          <article
            key={m.slug}
            className="relative mx-[22px] mt-[14px] border-[1.5px] border-borde-oscuro bg-negro-2"
            style={{ opacity: agotado ? 0.55 : 1 }}
          >
            <span
              className="absolute top-[10px] left-[10px] z-2 px-2 py-1 text-[11px] font-extrabold tracking-[1.5px] text-black"
              style={{
                background: COLOR_BADGE[m.badge] ?? '#F2A61D',
                transform: 'rotate(-2deg)',
                boxShadow: '2px 2px 0 rgba(0,0,0,.4)',
              }}
            >
              {m.badge}
            </span>

            <div className="relative h-[190px]">
              <ImageSlot imagen={m.imagen} cubrir />
            </div>

            <div className="flex items-center justify-between gap-[10px] px-[14px] py-3">
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] tracking-[2px] text-metal">{m.categoria}</p>
                <h3 className="mt-[2px] text-[21px] leading-none font-extrabold uppercase">
                  {m.nombre}
                </h3>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-[6px]">
                <Precio precio={m.precio} className="text-[17px]" />
                <button
                  type="button"
                  disabled={agotado}
                  onClick={() => agregar(m.nombre, DETALLE_MERCH)}
                  className="flex min-h-9 items-center px-[11px] py-2 text-[12px] font-extrabold tracking-[1px] active:translate-x-px active:translate-y-px"
                  style={{
                    background: agotado ? 'transparent' : en ? '#7DB643' : '#F2A61D',
                    color: agotado ? '#9C968A' : '#000',
                    border: agotado ? '1.5px solid #3a3833' : '1.5px solid transparent',
                    cursor: agotado ? 'not-allowed' : 'pointer',
                  }}
                >
                  {agotado ? 'AGOTADO' : en ? 'VA ✓' : '+ AL PEDIDO'}
                </button>
              </div>
            </div>
          </article>
        )
      })}

      {/* Lookbook: el momento no comercial de la Store. Campaña, no "lifestyle". */}
      <section className="relative mt-8 h-[430px]">
        <ImageSlot
          imagen={{
            src: null,
            origen: 'pendiente',
            descripcion: 'Lookbook · gente real con el merch puesto',
          }}
          cubrir className="text-hueso"
        />
        <div
          className="pointer-events-none absolute inset-0 flex flex-col justify-end p-[22px]"
          style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,11,8,.88))' }}
        >
          <p className="text-[46px] leading-[.92] font-extrabold uppercase">
            Comete uno.
            <br />
            <span className="text-mostaza">Ponete otro.</span>
          </p>
          <Manuscrito
            className="mt-[10px] text-[15px] text-queso"
            style={{ transform: 'rotate(-1.5deg)' }}
          >
            official pancho goods
          </Manuscrito>
        </div>
      </section>

      <p className="px-[22px] pt-5 pb-[30px] text-center text-[12px] tracking-[2px] text-metal-oscuro">
        MERCH CONCEPTUAL · PRODUCTOS Y PRECIOS OFICIALES [PENDIENTE DE CONFIRMAR]
      </p>
    </Superficie>
  )
}
