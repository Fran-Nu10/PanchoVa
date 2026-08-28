'use client'

import { useState } from 'react'
import Link from 'next/link'
import { data, MAXIMO_GUSTOS } from '@/lib/data'
import { useCart } from '@/lib/cart/CartContext'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Cta, Gotica, Manuscrito, Precio, sombraDura } from '@/components/ui/primitivos'

const FOTO = '/assets/publico/pancho-grill.jpg'

/**
 * S5 · PANCHOLAB insignia.
 *
 * La feature central se prueba acá mismo, en la home: tocás un gusto y aterriza
 * sobre el pancho. Es un mini-configurador real, no un bloque promocional con
 * una foto de la interfaz.
 */
export function PancholabInsignia() {
  const opciones = data.getGrupoGustos().opciones
  const disponibles = ['g1', 'g3', 'g4']
  const [elegidos, setElegidos] = useState<readonly string[]>([])

  const posiciones = [
    { top: 44, left: 30 },
    { top: 100, right: 26 },
    { top: 158, left: 48 },
  ]

  const toggle = (id: string) =>
    setElegidos((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= MAXIMO_GUSTOS
          ? prev
          : [...prev, id],
    )

  return (
    <section className="relative overflow-hidden bg-negro px-[22px] pt-[34px] pb-[38px] text-hueso">
      <span
        aria-hidden
        className="absolute top-[14px] left-[-30px] text-[96px] font-extrabold whitespace-nowrap uppercase"
        style={{
          color: 'transparent',
          WebkitTextStroke: '1px rgba(239,231,214,.09)',
          transform: 'rotate(-4deg)',
        }}
      >
        Que panches bien
      </span>

      <Gotica className="relative block text-[44px] text-mostaza">PANCHOLAB</Gotica>
      <h2 className="relative mt-1 text-[34px] leading-[.95] font-extrabold uppercase">
        El pancho se arma
        <br />
        frente a vos.
      </h2>

      <div className="relative mx-auto mt-[22px] h-[230px] w-[300px]">
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `url('${FOTO}')`,
            backgroundSize: '135%',
            backgroundPosition: '50% 44%',
            WebkitMaskImage: 'radial-gradient(closest-side,#000 55%,transparent 80%)',
            maskImage: 'radial-gradient(closest-side,#000 55%,transparent 80%)',
            filter: 'contrast(1.18) saturate(1.12)',
          }}
        />
        {elegidos.map((id, i) => {
          const o = opciones.find((x) => x.id === id)
          if (!o) return null
          return (
            <span
              key={id}
              className="anim-aterrizaje absolute flex items-center gap-[5px]"
              style={posiciones[i] ?? posiciones[0]}
            >
              <span
                aria-hidden
                className="h-[13px] w-[13px] border-[1.5px] border-hueso"
                style={{ background: o.swatch }}
              />
              <Manuscrito
                className="text-[15px] text-hueso"
                style={{ textShadow: '0 2px 6px rgba(0,0,0,.8)' }}
              >
                {o.nombre.toLowerCase()}
              </Manuscrito>
            </span>
          )
        })}
      </div>

      <div className="relative mt-[10px] flex justify-center gap-2">
        {disponibles.map((id) => {
          const o = opciones.find((x) => x.id === id)
          if (!o) return null
          const on = elegidos.includes(id)
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              aria-pressed={on}
              className="flex min-h-11 items-center gap-[7px] border-[1.5px] border-hueso px-[13px] py-[9px] text-[15px] font-bold transition-colors duration-[120ms] active:translate-x-px active:translate-y-px"
              style={{
                background: on ? '#EFE7D6' : 'transparent',
                color: on ? '#1a1712' : '#EFE7D6',
              }}
            >
              <span
                aria-hidden
                className="h-4 w-4 border-[1.5px] border-current"
                style={{ background: o.swatch }}
              />
              {o.nombre}
            </button>
          )
        })}
      </div>

      <Manuscrito className="relative mt-[10px] block text-center text-[16px] text-metal">
        probá — tocá un gusto
      </Manuscrito>

      <Cta
        href="/arma-el-tuyo"
        className="relative mx-auto mt-[18px] block w-fit px-[34px] py-4 text-[19px] hover:bg-mostaza-hover"
        sombra="5px 5px 0 rgba(239,231,214,.25)"
      >
        ARMAR EL MÍO →
      </Cta>
    </section>
  )
}

/**
 * S11 · Papas — quick-add real.
 *
 * Sumar un acompañamiento no debería costar una navegación: el botón agrega al
 * pedido en el acto y queda en "VA ✓" mientras esté en el carrito.
 */
export function Papas() {
  const papas = data.getProductosPorCategoria('papas')
  const { agregar, contiene } = useCart()

  return (
    <section className="pt-[30px] pb-2">
      <div className="px-[22px]">
        <Manuscrito className="block text-[15px] text-salsa" style={{ transform: 'rotate(-1deg)' }}>
          no seas de esos
        </Manuscrito>
        <h2 className="text-[34px] leading-none font-extrabold uppercase">Sumale papas</h2>
      </div>
      <div className="sin-scrollbar flex gap-3 overflow-x-auto px-[22px] pt-4 pb-[26px]">
        {papas.map((p) => {
          const en = contiene(p.nombre)
          return (
            <div
              key={p.slug}
              className="w-[172px] shrink-0 bg-papel-claro p-[10px]"
              style={{ boxShadow: sombraDura(4, 5) }}
            >
              <ImageSlot imagen={p.imagen} className="h-[108px] w-full" sizes="152px" />
              <p className="mt-[9px] text-[18px] leading-none font-extrabold uppercase">
                {p.nombre}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <Precio precio={p.precio} className="text-[17px]" />
                <button
                  type="button"
                  onClick={() => agregar(p.nombre, 'acompañamiento')}
                  className="min-h-9 px-3 py-[9px] text-[13px] font-extrabold tracking-[1px] text-black active:translate-x-px active:translate-y-px"
                  style={{ background: en ? '#7DB643' : '#F2A61D' }}
                >
                  {en ? 'VA ✓' : '+ SUMAR'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/**
 * S12 · Segundo momento interactivo.
 *
 * No repite el configurador: es un recordatorio ligero del concepto y una
 * reentrada hacia "Armá el tuyo". Los gustos caen sobre la foto como puntos.
 */
export function SegundoInteractivo() {
  const opciones = data.getGrupoGustos().opciones
  const ids = ['g2', 'g3', 'g4', 'g5']
  const [elegidos, setElegidos] = useState<readonly string[]>([])

  const posiciones = [
    { top: 26, left: 70 },
    { top: 60, left: 150 },
    { top: 34, right: 96 },
    { top: 76, right: 60 },
  ]

  return (
    <section className="relative overflow-hidden bg-negro px-[22px] pt-7 pb-8 text-hueso">
      <h2 className="text-[32px] leading-[.95] font-extrabold uppercase">
        Tu pancho,
        <br />
        <span className="text-mostaza">a tu manera.</span>
      </h2>

      <div
        className="relative mt-4 h-[130px]"
        style={{
          backgroundImage: `url('${FOTO}')`,
          backgroundSize: '190%',
          backgroundPosition: '42% 38%',
          filter: 'contrast(1.15) saturate(1.1)',
        }}
      >
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,11,8,.55), transparent 40%, rgba(13,11,8,.55))',
          }}
        />
        {elegidos.map((id, i) => {
          const o = opciones.find((x) => x.id === id)
          if (!o) return null
          return (
            <span
              key={id}
              aria-hidden
              className="anim-aterrizaje absolute h-[15px] w-[15px] border-2 border-hueso"
              style={{
                ...(posiciones[i % 4] ?? posiciones[0]),
                background: o.swatch,
                boxShadow: '0 8px 10px rgba(0,0,0,.5)',
              }}
            />
          )
        })}
      </div>

      <div className="mt-[14px] flex flex-wrap gap-2">
        {ids.map((id) => {
          const o = opciones.find((x) => x.id === id)
          if (!o) return null
          const on = elegidos.includes(id)
          return (
            <button
              key={id}
              type="button"
              onClick={() =>
                setElegidos((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
                )
              }
              aria-pressed={on}
              className="flex min-h-10 items-center gap-[6px] border-[1.5px] border-borde-oscuro-2 px-3 py-2 text-[14px] font-bold active:translate-x-px active:translate-y-px"
              style={{
                background: on ? '#EFE7D6' : 'transparent',
                color: on ? '#1a1712' : '#EFE7D6',
              }}
            >
              <span
                aria-hidden
                className="h-[13px] w-[13px]"
                style={{ background: o.swatch }}
              />
              {o.nombre}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Manuscrito className="text-[15px] text-metal">tocá y mirá dónde cae</Manuscrito>
        <Link
          href="/arma-el-tuyo"
          className="border-b-2 border-mostaza pb-[2px] text-[15px] font-extrabold tracking-[1.5px] text-mostaza"
        >
          ARMÁ EL TUYO →
        </Link>
      </div>
    </section>
  )
}

/** S15 · Retiro o delivery. La elección se recuerda hasta el checkout. */
export function Fulfillment() {
  const { fulfillment, setFulfillment } = useCart()
  const local = data.getLocales()[0]

  const opcion = (valor: 'retiro' | 'delivery', titulo: string, sub: string) => {
    const activo = fulfillment === valor
    return (
      <button
        type="button"
        onClick={() => setFulfillment(valor)}
        aria-pressed={activo}
        className="flex-1 border-2 border-tinta p-[14px] text-left"
        style={{
          background: activo ? '#1a1712' : 'transparent',
          color: activo ? '#EFE7D6' : '#1a1712',
        }}
      >
        <span className="block text-[22px] font-extrabold tracking-[1px]">{titulo}</span>
        <span className="mt-[2px] block text-[13px] opacity-70">{sub}</span>
      </button>
    )
  }

  return (
    <section className="border-t-[1.5px] border-[rgba(26,23,18,.2)] bg-papel-claro px-[22px] pt-7 pb-[30px]">
      <h2 className="text-[32px] leading-none font-extrabold uppercase">¿Cómo lo querés?</h2>
      <div className="mt-[14px] flex gap-[10px]">
        {opcion('retiro', 'RETIRO', 'lo buscás por el local')}
        {opcion(
          'delivery',
          'DELIVERY',
          fulfillment === 'delivery' ? 'zonas [PENDIENTE]' : 'te lo llevamos',
        )}
      </div>

      {local ? (
        <Link
          href="/locales"
          className="mt-[18px] flex items-center gap-[14px] border-[1.5px] border-[rgba(26,23,18,.25)] bg-papel p-3 active:translate-x-px active:translate-y-px"
        >
          <ImageSlot
            imagen={local.imagen}
            sizes="74px"
            className="h-[74px] w-[74px] shrink-0 border-[3px] border-[#F6F0E2]"
          />
          <span className="flex-1">
            <span className="block text-[20px] leading-none font-extrabold uppercase">
              {local.nombre}
            </span>
            <span className="mt-[2px] block text-[13px] text-metal-oscuro">
              Bvr. España 2140 bis · esq. Salterain
            </span>
          </span>
          <span className="text-[17px] font-extrabold">→</span>
        </Link>
      ) : null}
    </section>
  )
}
