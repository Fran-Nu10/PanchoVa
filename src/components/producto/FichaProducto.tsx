'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { Producto } from '@/lib/data'
import { useCart } from '@/lib/cart/CartContext'
import { useConfigurador } from './useConfigurador'
import { BarraPrecio } from './BarraPrecio'
import { ChipExtra, ChipGusto, ContadorRegla } from './Selectores'
import { Superficie } from '@/components/layout/Superficie'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Manuscrito, Polaroid, Precio, QtyStepper, sombraDura } from '@/components/ui/primitivos'

/**
 * Ficha de producto: qué comprás, cuánto sale, qué podés personalizar, cuántas
 * opciones podés elegir, qué ya elegiste y qué suma costo — todo de un vistazo.
 * La comida domina; la interfaz no compite con ella.
 *
 * Mobile: foto, datos y opciones en una columna, con el precio anclado al pie
 * del marco. Desktop: la foto toma el 55% izquierdo y queda pegajosa mientras
 * configurás a la derecha, con la barra de precio pegada al pie de esa columna.
 * El precio nunca se va de pantalla en ninguno de los dos.
 */
export function FichaProducto({
  producto,
  relacionados,
}: {
  producto: Producto
  relacionados: readonly Producto[]
}) {
  const router = useRouter()
  const { agregar, added } = useCart()
  const c = useConfigurador()

  const onAgregar = () =>
    agregar(producto.nombre, producto.configurable ? c.detalle : producto.desc)

  return (
    <>
      <Superficie>
        <div className="contenedor lg:grid lg:grid-cols-[55%_1fr] lg:items-start lg:gap-14 lg:pt-8 lg:pb-16">
          <button
            type="button"
            onClick={() => router.back()}
            className="pt-3 text-[13px] font-bold tracking-[1.5px] text-metal-oscuro lg:col-span-2 lg:pt-0 lg:pb-6 lg:text-left lg:text-[14px]"
          >
            ← VOLVER
          </button>

          <div className="lg:sticky lg:top-[104px]">
            <Polaroid
              className="mt-3 lg:mt-0"
              rotacion={-1.5}
              cintas="izquierda"
              papelClassName="p-[10px] pb-[30px] shadow-[6px_8px_0_rgba(26,23,18,.2)] lg:p-4 lg:pb-12 lg:shadow-[12px_14px_0_rgba(26,23,18,.2)]"
              captionClassName="bottom-[6px] left-[14px] text-[13px] lg:bottom-[14px] lg:left-[22px] lg:text-[18px]"
              caption={
                producto.imagen.origen === 'publico-provisional'
                  ? 'foto provisional · producción pendiente'
                  : undefined
              }
            >
              <ImageSlot
                imagen={producto.imagen}
                className="h-[210px] w-full lg:h-[480px]"
                sizes="(min-width: 1024px) 700px, 346px"
                priority
              />
            </Polaroid>
          </div>

          <div className="lg:flex lg:flex-col">
            <div className="flex items-start justify-between gap-3 pt-[18px] lg:pt-0">
              <div>
                <h1 className="text-[32px] leading-[.95] font-extrabold uppercase lg:text-[52px]">
                  {producto.nombre}
                </h1>
                <p className="mt-1 text-[14px] font-medium text-metal-oscuro lg:mt-2 lg:text-[18px]">
                  {producto.desc || 'personalizalo a tu manera'}
                </p>
              </div>
              <Precio precio={producto.precio} className="shrink-0 text-[26px] lg:text-[34px]" />
            </div>

            {producto.configurable ? (
              <div className="pt-4 lg:pt-8">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-[19px] font-extrabold tracking-[1px] lg:text-[22px]">
                    GUSTOS
                  </h2>
                  <ContadorRegla texto={c.contador.texto} color={c.contador.color} />
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 lg:mt-3 lg:gap-3">
                  {c.grupoGustos.opciones.map((o) => (
                    <ChipGusto
                      key={o.id}
                      opcion={o}
                      seleccionado={c.gustos.includes(o.id)}
                      atenuado={c.alMaximo && !c.gustos.includes(o.id)}
                      onToggle={() => c.toggleGusto(o.id)}
                    />
                  ))}
                </div>

                <div className="mt-[14px] flex items-baseline justify-between lg:mt-7">
                  <h2 className="text-[19px] font-extrabold tracking-[1px] lg:text-[22px]">
                    EXTRAS
                  </h2>
                  <span className="text-[13px] text-metal-oscuro lg:text-[14px]">
                    suman recargo
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 lg:mt-3 lg:gap-3">
                  {c.grupoExtras.opciones.map((o) => (
                    <ChipExtra
                      key={o.id}
                      opcion={o}
                      seleccionado={c.extras.includes(o.id)}
                      onToggle={() => c.toggleExtra(o.id)}
                    />
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between lg:mt-7">
                  <h2 className="text-[19px] font-extrabold tracking-[1px] lg:text-[22px]">
                    CANTIDAD
                  </h2>
                  <QtyStepper
                    qty={c.qty}
                    onMenos={() => c.setQty(Math.max(1, c.qty - 1))}
                    onMas={() => c.setQty(c.qty + 1)}
                  />
                </div>
              </div>
            ) : (
              <p className="pt-4 text-[13px] tracking-[1.5px] text-metal-oscuro lg:text-[15px]">
                OPCIONES DE ESTE PRODUCTO [PENDIENTE DE CONFIRMAR]
              </p>
            )}

            {/*
              Barra de precio de desktop: pegada al pie de la columna de
              configuración. La de mobile vive fuera del scroll, anclada al marco.
            */}
            <div className="hidden lg:sticky lg:bottom-0 lg:mt-8 lg:block">
              <BarraPrecio desglose={c.desglose} agregado={added} onAgregar={onAgregar} />
            </div>
          </div>
        </div>

        {relacionados.length > 0 ? (
          <div className="contenedor pt-[22px] pb-[26px] lg:border-t-[1.5px] lg:border-[rgba(26,23,18,.2)] lg:pt-10 lg:pb-16">
            <Manuscrito className="text-[14px] text-salsa lg:text-[18px]">van bien juntos</Manuscrito>
            <div className="sin-scrollbar mt-2 flex gap-[10px] overflow-x-auto lg:mt-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
              {relacionados.map((r) => (
                <Link
                  key={r.slug}
                  href={`/producto/${r.slug}`}
                  className="flex shrink-0 items-center gap-2 bg-papel-claro py-2 pr-3 pl-2 active:translate-x-px active:translate-y-px lg:gap-4 lg:p-4 lg:shadow-[6px_7px_0_rgba(26,23,18,.18)] lg:transition-transform lg:hover:-translate-y-1"
                  style={{ boxShadow: sombraDura(3, 4, 'rgba(26,23,18,.18)') }}
                >
                  <ImageSlot
                    imagen={r.imagen}
                    className="h-[38px] w-[38px] lg:h-[90px] lg:w-[110px]"
                    sizes="(min-width: 1024px) 110px, 38px"
                  />
                  <span>
                    <span className="block text-[14px] leading-none font-extrabold uppercase lg:text-[22px]">
                      {r.nombre}
                    </span>
                    <Precio precio={r.precio} className="mt-1 block text-[13px] lg:text-[19px]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Superficie>

      <div className="lg:hidden">
        <BarraPrecio desglose={c.desglose} agregado={added} onAgregar={onAgregar} />
      </div>
    </>
  )
}
