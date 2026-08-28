'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart/CartContext'
import { PRECIO_PENDIENTE } from '@/lib/data'
import { Superficie } from '@/components/layout/Superficie'
import { Cta, DentadoTicket, Gotica, Manuscrito, sombraDura } from '@/components/ui/primitivos'

/**
 * /checkout — foundation visual.
 *
 * No hay pasarela ni backend: confirmar no genera un pedido real. Está rotulado
 * como demo en pantalla a propósito. Lo que sí es definitivo es la estructura:
 * invitado sin cuenta, entrega, pago, resumen y un CTA final inequívoco.
 *
 * En desktop se parte en dos: los pasos a la izquierda y el resumen del pedido
 * pegajoso a la derecha, para que el total y el CTA nunca se vayan de pantalla
 * mientras completás los datos.
 */
export default function CheckoutPage() {
  const router = useRouter()
  const { lineas, fulfillment, setFulfillment, setCartOpen, vaciar } = useCart()
  const [confirmado, setConfirmado] = useState(false)

  if (confirmado) {
    return (
      <Superficie>
        <div className="contenedor flex flex-col items-center py-10 lg:py-24">
          <div
            className="anim-aterrizaje relative w-full bg-papel-claro px-5 py-[22px] lg:max-w-[560px] lg:px-10 lg:py-10"
            style={{ boxShadow: sombraDura(6, 8) }}
          >
            <DentadoTicket posicion="arriba" />
            <div className="border-b-[1.5px] border-dashed border-metal pb-3 text-center">
              <Gotica className="block text-[30px] lg:text-[44px]">Pancho va!</Gotica>
              <p className="text-[10px] tracking-[3px] text-metal-oscuro">
                COMPROBANTE DE PEDIDO · DEMO
              </p>
            </div>
            <Manuscrito
              className="my-[18px] block text-center text-[34px] lg:my-7 lg:text-[56px]"
              style={{ transform: 'rotate(-2deg)' }}
            >
              ¡VA!
            </Manuscrito>
            <p className="text-center text-[17px] font-bold lg:text-[22px]">Tu pedido entró a la cocina.</p>
            <p className="mt-1 text-center text-[13px] text-metal-oscuro">
              seguimiento y tiempos [PENDIENTE DE DEFINICIÓN OPERATIVA]
            </p>
            <div className="mt-4 flex justify-between border-t-[1.5px] border-dashed border-metal pt-[10px] text-[17px] font-extrabold">
              <span>TOTAL</span>
              <span className="tabular">{PRECIO_PENDIENTE}</span>
            </div>
            <DentadoTicket posicion="abajo" />
          </div>

          <Cta
            variante="tinta"
            sombra={sombraDura(4, 4, 'rgba(26,23,18,.3)')}
            className="mt-[30px] px-6 py-[14px] text-[16px] tracking-[1.5px]"
            onClick={() => {
              vaciar()
              setConfirmado(false)
              router.push('/')
            }}
          >
            VOLVER AL INICIO
          </Cta>
        </div>
      </Superficie>
    )
  }

  const esDelivery = fulfillment === 'delivery'

  const botonEntrega = (valor: 'retiro' | 'delivery', titulo: string, sub: string) => {
    const activo = fulfillment === valor
    return (
      <button
        type="button"
        onClick={() => setFulfillment(valor)}
        aria-pressed={activo}
        className="flex-1 border-2 border-tinta p-3 text-left"
        style={{
          background: activo ? '#1a1712' : 'transparent',
          color: activo ? '#EFE7D6' : '#1a1712',
        }}
      >
        <span className="block text-[19px] font-extrabold">{titulo}</span>
        <span className="block text-[12px] opacity-70">{sub}</span>
      </button>
    )
  }

  const campo =
    'w-full border-[1.5px] border-tinta bg-papel-claro px-3 py-[13px] text-[16px] text-tinta outline-none lg:px-4 lg:py-4 lg:text-[18px]'

  return (
    <Superficie>
      <div className="contenedor pt-[18px] pb-[30px] lg:grid lg:grid-cols-[1fr_460px] lg:items-start lg:gap-16 lg:pt-10 lg:pb-24">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="text-[13px] font-bold tracking-[1.5px] text-metal-oscuro hover:text-salsa lg:col-span-2 lg:text-[14px]"
        >
          ← TU PEDIDO
        </button>
        <h1 className="mt-2 text-[38px] leading-none font-extrabold uppercase lg:col-span-2 lg:mt-3 lg:mb-6 lg:text-[72px]">
          Checkout
        </h1>

        <div className="lg:col-start-1">

        <h2 className="mt-5 text-[16px] font-extrabold tracking-[1px] lg:mt-8 lg:text-[22px]">1 · TUS DATOS</h2>
        <div className="mt-[10px] flex flex-col gap-[10px]">
          <input className={campo} placeholder="nombre" aria-label="Nombre" autoComplete="name" />
          <input
            className={campo}
            placeholder="teléfono"
            aria-label="Teléfono"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <p className="mt-[6px] text-[12px] text-metal-oscuro">
          sin cuenta, sin vueltas — comprás como invitado
        </p>

        <h2 className="mt-5 text-[16px] font-extrabold tracking-[1px] lg:mt-8 lg:text-[22px]">2 · ENTREGA</h2>
        <div className="mt-[10px] flex gap-[10px]">
          {botonEntrega('retiro', 'RETIRO', 'Bvr. España 2140 bis')}
          {botonEntrega(
            'delivery',
            'DELIVERY',
            esDelivery ? 'zonas [PENDIENTE]' : 'te lo llevamos',
          )}
        </div>
        {esDelivery ? (
          <input
            className={`${campo} mt-[10px] text-[15px]`}
            placeholder="dirección · zonas y costo [PENDIENTE DE CONFIRMAR]"
            aria-label="Dirección de entrega"
          />
        ) : null}

        <h2 className="mt-5 text-[16px] font-extrabold tracking-[1px] lg:mt-8 lg:text-[22px]">3 · PAGO</h2>
        <div className="mt-[10px] flex items-center justify-between border-[1.5px] border-tinta bg-papel-claro px-3 py-[13px]">
          <span className="text-[16px] font-bold">Mercado Pago</span>
          <span className="text-[11px] tracking-[1px] text-metal-oscuro">
            [INTEGRACIÓN EN FASE POSTERIOR]
          </span>
        </div>

        </div>

        <div className="lg:col-start-2 lg:row-start-3 lg:sticky lg:top-[104px]">
        <h2 className="mt-5 text-[16px] font-extrabold tracking-[1px] lg:mt-0 lg:text-[22px]">TU PEDIDO</h2>
        <div
          className="mt-[10px] bg-papel-claro px-[14px] py-3"
          style={{ boxShadow: sombraDura(4, 5, 'rgba(26,23,18,.18)') }}
        >
          {lineas.length === 0 ? (
            <p className="py-1 text-[15px] text-metal-oscuro">Todavía no agregaste nada.</p>
          ) : (
            lineas.map((l) => (
              <div
                key={`${l.nombre}·${l.detalle}`}
                className="flex justify-between gap-[10px] py-[5px] text-[15px] font-semibold"
              >
                <span>
                  {l.qty}× {l.nombre}
                </span>
                <span className="tabular">{PRECIO_PENDIENTE}</span>
              </div>
            ))
          )}
          <div className="mt-2 flex justify-between border-t-[1.5px] border-dashed border-metal pt-2 text-[18px] font-extrabold">
            <span>TOTAL</span>
            <span className="tabular">{PRECIO_PENDIENTE}</span>
          </div>
        </div>

        <Cta
          onClick={() => setConfirmado(true)}
          disabled={lineas.length === 0}
          className="mt-5 w-full py-[17px] text-center text-[19px] hover:bg-mostaza-hover"
        >
          CONFIRMAR PEDIDO
        </Cta>
        <p className="mt-2 text-center text-[11px] tracking-[1.5px] text-metal-oscuro">
          DEMO · NO GENERA UN PEDIDO REAL
        </p>
        </div>
      </div>
    </Superficie>
  )
}
