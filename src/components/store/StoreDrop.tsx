'use client'

import { data } from '@/lib/data'
import { useCart } from '@/lib/cart/CartContext'
import { Marquee } from './Marquee'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Cta, Fantasma, Gotica, Manuscrito, Polaroid, Precio } from '@/components/ui/primitivos'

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
 * Un solo componente para dos lugares: la página `/store` y —en desktop— la
 * sección de la home, donde el handoff 1440 despliega el drop entero en vez de
 * un teaser. No se duplica la página: se comparte esta pieza.
 *
 * La comida desaparece un momento y la marca pasa a ser el producto. Cambia el
 * fondo (negro en toda la superficie) y el lenguaje se vuelve drop culture,
 * pero la tipografía, los bordes, el radio 0 y el motion son los mismos: esto
 * no es otra web.
 *
 * El merch entra al MISMO pedido que la comida — un pancho y una remera van
 * juntos al mismo checkout. No hay carrito paralelo.
 */
export function StoreDrop() {
  const merch = data.getMerch()
  const { agregar, contiene } = useCart()
  const hero = merch[0]
  const resto = merch.slice(1)

  return (
    <div className="bg-negro text-hueso">
      <Marquee />

      {hero ? (
        <section className="contenedor relative flex flex-col overflow-hidden pt-6 lg:flex-row lg:items-center lg:gap-[70px] lg:pt-[70px] lg:pb-10">
          <Fantasma
            className="top-0 right-[-14px] text-[96px] lg:top-[30px] lg:right-[-30px] lg:text-[260px] lg:leading-none"
            trazo="rgba(239,231,214,.08)"
            grosor="1.5px"
          >
            001
          </Fantasma>

          <div className="contents lg:flex lg:flex-1 lg:flex-col">
          <div className="relative order-1 lg:order-none">
            <p className="text-[11px] font-bold tracking-[3px] text-mostaza lg:text-[13px] lg:tracking-[4px]">
              DROP 001 · YA DISPONIBLE
            </p>
            <Gotica className="mt-1 block text-[56px] leading-[.95] lg:mt-2 lg:text-[96px] lg:leading-[.92]">
              Panchova
              <br />
              Store
            </Gotica>
            <Manuscrito
              className="mt-2 block text-[18px] text-queso lg:mt-[14px] lg:text-[26px]"
              style={{ transform: 'rotate(-2deg)' }}
            >
              no todo se come.
            </Manuscrito>
            <p className="mt-4 hidden max-w-[400px] text-[18px] leading-[1.5] font-medium text-metal lg:block">
              Remeras, buzos, gorras y stickers con la gráfica de la casa. Comete uno. Ponete otro.
            </p>

          </div>

          <div className="order-3 lg:order-none">
            {/* Nombre y precio: en mobile van bajo la foto; en desktop, en la línea del CTA. */}
            <div className="mt-5 flex items-end justify-between lg:hidden">
              <div>
                <p className="text-[11px] tracking-[2.5px] text-metal">
                  REMERA · TALLES S–XXL [PENDIENTE]
                </p>
                <h2 className="mt-[3px] text-[32px] leading-none font-extrabold uppercase">
                  {hero.nombre}
                </h2>
              </div>
              <Precio precio={hero.precio} className="text-[26px]" />
            </div>

            <div className="mt-[14px] lg:mt-7 lg:flex lg:items-center lg:gap-5">
              <Cta
                onClick={() => agregar(hero.nombre, DETALLE_MERCH)}
                variante={contiene(hero.nombre) ? 'verde' : 'mostaza'}
                sombra="6px 6px 0 rgba(239,231,214,.25)"
                className="w-full py-4 text-center text-[18px] lg:w-auto lg:px-8 lg:py-[17px] lg:text-[19px]"
              >
                {contiene(hero.nombre) ? 'AGREGADO ✓' : 'AGREGAR AL PEDIDO'}
              </Cta>
              <p className="hidden text-[15px] tracking-[1px] text-metal lg:block">
                PANCHO CLUB TEE · $--- · TALLES S–XXL [PENDIENTE]
              </p>
            </div>
          </div>
          </div>

          <div className="relative order-2 mx-1 mt-[22px] lg:order-none lg:mx-0 lg:mt-0 lg:w-[520px] lg:shrink-0">
            <Polaroid
              rotacion={-1.5}
              cintas="ninguna"
              caption="pancho club tee · mockup conceptual"
              papelClassName="p-[10px] pb-[30px] shadow-[7px_9px_0_rgba(242,166,29,.28)] lg:p-[14px] lg:pb-11 lg:shadow-[10px_12px_0_rgba(242,166,29,.28)]"
              captionClassName="bottom-[6px] left-[14px] text-[13px] lg:bottom-[10px] lg:left-5 lg:text-[17px]"
            >
              <div className="relative h-[280px] text-tinta lg:h-[400px]">
                <ImageSlot imagen={hero.imagen} cubrir />
              </div>
            </Polaroid>
            <span
              className="absolute top-[-12px] right-[-6px] bg-salsa px-[10px] py-[5px] text-[12px] font-extrabold tracking-[2px] whitespace-nowrap text-hueso lg:top-[-14px] lg:right-[-10px] lg:px-[13px] lg:py-[7px] lg:text-[14px] lg:tracking-[2.5px]"
              style={{ transform: 'rotate(4deg)', boxShadow: '4px 4px 0 rgba(0,0,0,.5)' }}
            >
              DROP 001
            </span>
          </div>
        </section>
      ) : null}

      <div className="contenedor flex items-baseline justify-between pt-[34px] lg:hidden">
        <h2 className="text-[30px] leading-none font-extrabold uppercase">El resto del drop</h2>
        <span className="text-[11px] tracking-[2px] text-metal-oscuro">MOCKUPS</span>
      </div>

      <div className="contenedor pt-[14px] lg:grid lg:grid-cols-3 lg:gap-5 lg:pt-5">
        {resto.map((m) => {
          const agotado = !m.disponible
          const en = contiene(m.nombre)
          return (
            <article
              key={m.slug}
              className="relative mt-[14px] border-[1.5px] border-borde-oscuro bg-negro-2 transition-[border-color,transform] duration-150 lg:mt-0 lg:hover:-translate-y-1 lg:hover:border-mostaza"
              style={{ opacity: agotado ? 0.55 : 1 }}
            >
              <span
                className="absolute top-[10px] left-[10px] z-2 px-2 py-1 text-[11px] font-extrabold tracking-[1.5px] text-black lg:top-3 lg:left-3 lg:px-[9px] lg:py-[5px] lg:text-[12px]"
                style={{
                  background: COLOR_BADGE[m.badge] ?? '#F2A61D',
                  transform: 'rotate(-2deg)',
                  boxShadow: '2px 2px 0 rgba(0,0,0,.4)',
                }}
              >
                {m.badge}
              </span>

              <div className="relative h-[190px] lg:h-[250px]">
                <ImageSlot imagen={m.imagen} cubrir sizes="(min-width: 1024px) 420px, 346px" />
              </div>

              <div className="flex items-center justify-between gap-[10px] px-[14px] py-3 lg:px-4 lg:py-[14px]">
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] tracking-[2px] text-metal lg:text-[11px]">
                    {m.categoria}
                  </p>
                  <h3 className="mt-[2px] text-[21px] leading-none font-extrabold uppercase lg:text-[23px]">
                    {m.nombre}
                  </h3>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-[6px] lg:gap-[7px]">
                  <Precio precio={m.precio} className="text-[17px] lg:text-[18px]" />
                  <button
                    type="button"
                    disabled={agotado}
                    onClick={() => agregar(m.nombre, DETALLE_MERCH)}
                    className="flex min-h-9 items-center px-[11px] py-2 text-[12px] font-extrabold tracking-[1px] active:translate-x-px active:translate-y-px lg:px-[13px] lg:py-[9px] lg:text-[13px]"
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

        {/* La celda vacía del próximo drop: el sistema ya está preparado para 002. */}
        <div className="hidden min-h-[320px] flex-col items-center justify-center gap-2 border-2 border-dashed border-borde-oscuro-2 lg:flex">
          <Gotica className="text-[40px] text-borde-oscuro-2">Drop 002</Gotica>
          <p className="text-[13px] tracking-[3px] text-metal-oscuro">PRÓXIMAMENTE</p>
          <Manuscrito
            className="text-[15px] text-metal-oscuro"
            style={{ transform: 'rotate(-2deg)' }}
          >
            ni idea qué es. pero va.
          </Manuscrito>
        </div>
      </div>

      {/* Lookbook: el momento no comercial de la Store. Campaña, no "lifestyle". */}
      <section className="relative mt-8 h-[430px] lg:mt-15 lg:h-[540px]">
        <ImageSlot
          imagen={{
            src: null,
            origen: 'pendiente',
            descripcion: 'Lookbook · gente real con el merch puesto · campaña',
          }}
          cubrir
          className="text-hueso"
        />
        <div
          className="pointer-events-none absolute inset-0 flex flex-col justify-end p-[22px] lg:px-18 lg:py-[50px]"
          style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,11,8,.88))' }}
        >
          <p className="text-[46px] leading-[.92] font-extrabold uppercase lg:text-[100px] lg:leading-[.9]">
            Comete uno.
            <br />
            <span className="text-mostaza">Ponete otro.</span>
          </p>
          <div className="mt-[10px] lg:mt-[18px] lg:flex lg:items-baseline lg:gap-[22px]">
            <Manuscrito
              className="text-[15px] text-queso lg:text-[22px]"
              style={{ transform: 'rotate(-1.5deg)' }}
            >
              official pancho goods
            </Manuscrito>
            <p className="hidden text-[13px] tracking-[3px] text-metal lg:block">
              MERCH CONCEPTUAL · PRODUCTOS Y PRECIOS [PENDIENTE DE CONFIRMAR]
            </p>
          </div>
        </div>
      </section>

      <p className="contenedor pt-5 pb-[30px] text-center text-[12px] tracking-[2px] text-metal-oscuro lg:hidden">
        MERCH CONCEPTUAL · PRODUCTOS Y PRECIOS OFICIALES [PENDIENTE DE CONFIRMAR]
      </p>
    </div>
  )
}
