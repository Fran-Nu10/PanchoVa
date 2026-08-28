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

  return (
    <>
      <Superficie>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-[22px] pt-3 text-[13px] font-bold tracking-[1.5px] text-metal-oscuro"
        >
          ← VOLVER
        </button>

        <Polaroid
          className="mx-[22px] mt-3"
          rotacion={-1.5}
          cintas="izquierda"
          padding="10px 10px 30px"
          sombra={sombraDura(6, 8)}
          caption={
            producto.imagen.origen === 'publico-provisional'
              ? 'foto provisional · producción pendiente'
              : undefined
          }
        >
          <ImageSlot imagen={producto.imagen} className="h-[210px] w-full" priority />
        </Polaroid>

        <div className="flex items-start justify-between gap-3 px-[22px] pt-[18px]">
          <div>
            <h1 className="text-[32px] leading-[.95] font-extrabold uppercase">{producto.nombre}</h1>
            <p className="mt-1 text-[14px] font-medium text-metal-oscuro">
              {producto.desc || 'personalizalo a tu manera'}
            </p>
          </div>
          <Precio precio={producto.precio} className="shrink-0 text-[26px]" />
        </div>

        {producto.configurable ? (
          <div className="px-[22px] pt-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[19px] font-extrabold tracking-[1px]">GUSTOS</h2>
              <ContadorRegla texto={c.contador.texto} color={c.contador.color} />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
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

            <div className="mt-[14px] flex items-baseline justify-between">
              <h2 className="text-[19px] font-extrabold tracking-[1px]">EXTRAS</h2>
              <span className="text-[13px] text-metal-oscuro">suman recargo</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {c.grupoExtras.opciones.map((o) => (
                <ChipExtra
                  key={o.id}
                  opcion={o}
                  seleccionado={c.extras.includes(o.id)}
                  onToggle={() => c.toggleExtra(o.id)}
                />
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <h2 className="text-[19px] font-extrabold tracking-[1px]">CANTIDAD</h2>
              <QtyStepper
                qty={c.qty}
                onMenos={() => c.setQty(Math.max(1, c.qty - 1))}
                onMas={() => c.setQty(c.qty + 1)}
              />
            </div>
          </div>
        ) : (
          <p className="px-[22px] pt-4 text-[13px] tracking-[1.5px] text-metal-oscuro">
            OPCIONES DE ESTE PRODUCTO [PENDIENTE DE CONFIRMAR]
          </p>
        )}

        {relacionados.length > 0 ? (
          <div className="px-[22px] pt-[22px] pb-[26px]">
            <Manuscrito className="text-[14px] text-salsa">van bien juntos</Manuscrito>
            <div className="sin-scrollbar mt-2 flex gap-[10px] overflow-x-auto">
              {relacionados.map((r) => (
                <Link
                  key={r.slug}
                  href={`/producto/${r.slug}`}
                  className="flex shrink-0 items-center gap-2 bg-papel-claro py-2 pr-3 pl-2 active:translate-x-px active:translate-y-px"
                  style={{ boxShadow: sombraDura(3, 4, 'rgba(26,23,18,.18)') }}
                >
                  <ImageSlot imagen={r.imagen} className="h-[38px] w-[38px]" sizes="38px" />
                  <span>
                    <span className="block text-[14px] leading-none font-extrabold uppercase">
                      {r.nombre}
                    </span>
                    <Precio precio={r.precio} className="block text-[13px]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Superficie>

      <BarraPrecio
        desglose={c.desglose}
        agregado={added}
        onAgregar={() => agregar(producto.nombre, producto.configurable ? c.detalle : producto.desc)}
      />
    </>
  )
}
