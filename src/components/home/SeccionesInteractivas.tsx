'use client'

import { useState } from 'react'
import Link from 'next/link'
import { data, MAXIMO_GUSTOS, type Opcion } from '@/lib/data'
import { useCart } from '@/lib/cart/CartContext'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Cta, Fantasma, Gotica, Manuscrito, Precio, sombraDura } from '@/components/ui/primitivos'

const FOTO = '/assets/publico/pancho-grill.jpg'

/** Muestra + etiqueta manuscrita de un gusto que aterrizó sobre la foto. */
function ChipAterrizado({ opcion, className = '' }: { opcion: Opcion; className?: string }) {
  return (
    <span className={`anim-aterrizaje absolute flex items-center gap-[5px] lg:gap-2 ${className}`}>
      <span
        aria-hidden
        className="h-[13px] w-[13px] border-[1.5px] border-hueso lg:h-[18px] lg:w-[18px] lg:border-2"
        style={{ background: opcion.swatch }}
      />
      <Manuscrito
        className="text-[15px] text-hueso lg:text-[22px]"
        style={{ textShadow: '0 2px 6px rgba(0,0,0,.8)' }}
      >
        {opcion.nombre.toLowerCase()}
      </Manuscrito>
    </span>
  )
}

/** Botón de gusto de los mini-configuradores de la home. */
function BotonGusto({
  opcion,
  activo,
  onClick,
  className = '',
}: {
  opcion: Opcion
  activo: boolean
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={`flex min-h-11 items-center gap-[7px] border-[1.5px] font-bold transition-colors duration-[120ms] active:translate-x-px active:translate-y-px ${className}`}
      style={{
        background: activo ? '#EFE7D6' : 'transparent',
        color: activo ? '#1a1712' : '#EFE7D6',
      }}
    >
      <span
        aria-hidden
        className="h-4 w-4 border-[1.5px] border-current lg:h-[18px] lg:w-[18px]"
        style={{ background: opcion.swatch }}
      />
      {opcion.nombre}
    </button>
  )
}

/**
 * S5 · PANCHOLAB insignia.
 *
 * La feature central se prueba acá mismo, en la home: tocás un gusto y aterriza
 * sobre el pancho. Es un mini-configurador real, no un bloque promocional con
 * una foto de la interfaz.
 *
 * Mobile apila título → mesa → botones → CTA. Desktop parte en dos: la mesa de
 * 620×470 a la izquierda y el argumento a la derecha, con espacio para la
 * bajada que en 390 no cabe.
 */
export function PancholabInsignia() {
  const opciones = data.getGrupoGustos().opciones
  const disponibles = ['g1', 'g2', 'g4']
  const [elegidos, setElegidos] = useState<readonly string[]>([])

  /* Las posiciones de aterrizaje cambian con el tamaño de la mesa. */
  const posiciones = [
    'top-[44px] left-[30px] lg:top-[90px] lg:left-[70px]',
    'top-[100px] right-[26px] lg:top-[190px] lg:right-[60px]',
    'top-[158px] left-[48px] lg:top-[300px] lg:left-[110px]',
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
    <section className="contenedor relative overflow-hidden bg-negro pt-[34px] pb-[38px] text-hueso lg:grid lg:grid-cols-[620px_1fr] lg:items-center lg:gap-[70px] lg:pt-20 lg:pb-[90px]">
      <Fantasma
        className="top-[14px] left-[-30px] text-[96px] lg:top-[30px] lg:left-[-40px] lg:text-[180px]"
        trazo="rgba(239,231,214,.08)"
        grosor="1.5px"
        style={{ transform: 'rotate(-4deg)' }}
      >
        <span className="lg:hidden">Que panches bien</span>
        <span className="hidden lg:inline">Que panches bien · Die Hungerkiller</span>
      </Fantasma>

      {/* Argumento: arriba en mobile, columna derecha en desktop. */}
      <div className="relative lg:col-start-2 lg:row-start-1">
        <Gotica className="block text-[44px] text-mostaza lg:text-[64px] lg:leading-none">
          PANCHOLAB
        </Gotica>
        <h2 className="mt-1 text-[34px] leading-[.95] font-extrabold uppercase lg:mt-[10px] lg:text-[58px] lg:leading-[.92]">
          El pancho se arma frente a vos.
        </h2>
        <p className="mt-[18px] hidden max-w-[420px] text-[19px] leading-[1.5] font-medium text-metal lg:block">
          Como en la barra del local: elegís, cae, se arma. La misma física, en tu teléfono. Cada
          gusto que tocás aterriza en tu pancho y el precio se actualiza en el mismo frame.
        </p>
        <div className="hidden lg:mt-[30px] lg:flex lg:items-center lg:gap-5">
          <Cta
            href="/arma-el-tuyo"
            className="px-9 py-[18px] text-[20px] hover:bg-mostaza-hover"
            sombra="6px 6px 0 rgba(239,231,214,.25)"
          >
            ARMAR EL MÍO →
          </Cta>
          <Manuscrito className="text-[17px] text-queso" style={{ transform: 'rotate(-2deg)' }}>
            elegí 3 · sin miedo
          </Manuscrito>
        </div>
      </div>

      {/* La mesa de trabajo. */}
      <div className="relative lg:col-start-1 lg:row-start-1">
        <div className="relative mx-auto mt-[22px] h-[230px] w-[300px] lg:mt-0 lg:h-[470px] lg:w-full">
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
              <ChipAterrizado key={id} opcion={o} className={posiciones[i] ?? posiciones[0]} />
            )
          })}
        </div>

        <div className="relative mt-[10px] flex justify-center gap-2 lg:mt-[6px] lg:gap-[10px]">
          {disponibles.map((id) => {
            const o = opciones.find((x) => x.id === id)
            if (!o) return null
            return (
              <BotonGusto
                key={id}
                opcion={o}
                activo={elegidos.includes(id)}
                onClick={() => toggle(id)}
                className="border-hueso px-[13px] py-[9px] text-[15px] lg:gap-[9px] lg:px-[18px] lg:py-[11px] lg:text-[17px]"
              />
            )
          })}
        </div>

        <Manuscrito className="relative mt-[10px] block text-center text-[16px] text-metal lg:text-[17px]">
          probá — tocá un gusto<span className="hidden lg:inline"> y mirá dónde aterriza</span>
        </Manuscrito>
      </div>

      <Cta
        href="/arma-el-tuyo"
        className="relative mx-auto mt-[18px] block w-fit px-[34px] py-4 text-[19px] hover:bg-mostaza-hover lg:hidden"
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
 *
 * Mobile: carrusel de tarjetas verticales. Desktop: grilla de 3 con la tarjeta
 * en horizontal — entran las tres a la vez y el gesto pasa a ser un clic.
 */
export function Papas() {
  const papas = data.getProductosPorCategoria('papas')
  const { agregar, contiene } = useCart()

  return (
    <section className="pt-[30px] pb-2 lg:border-b-[1.5px] lg:border-[rgba(26,23,18,.2)] lg:pt-14 lg:pb-15">
      <div className="contenedor lg:flex lg:items-baseline lg:gap-[18px]">
        <Manuscrito
          className="block text-[15px] text-salsa lg:order-2 lg:text-[18px]"
          style={{ transform: 'rotate(-1deg)' }}
        >
          no seas de esos
        </Manuscrito>
        <h2 className="text-[34px] leading-none font-extrabold uppercase lg:order-1 lg:text-[48px]">
          Sumale papas
        </h2>
      </div>

      <div className="sin-scrollbar contenedor flex gap-3 overflow-x-auto pt-4 pb-[26px] lg:grid lg:grid-cols-3 lg:gap-[22px] lg:overflow-visible lg:pt-[26px] lg:pb-0">
        {papas.map((p) => {
          const en = contiene(p.nombre)
          return (
            <div
              key={p.slug}
              className="w-[172px] shrink-0 bg-papel-claro p-[10px] lg:flex lg:w-auto lg:items-center lg:gap-[14px] lg:p-[14px] lg:shadow-[6px_7px_0_rgba(26,23,18,.18)]"
              style={{ boxShadow: sombraDura(4, 5) }}
            >
              <ImageSlot
                imagen={p.imagen}
                className="h-[108px] w-full lg:h-[90px] lg:w-[110px] lg:shrink-0"
                sizes="(min-width: 1024px) 110px, 152px"
              />
              <div className="lg:flex-1">
                <p className="mt-[9px] text-[18px] leading-none font-extrabold uppercase lg:mt-0 lg:text-[22px]">
                  {p.nombre}
                </p>
                <div className="mt-2 flex items-center justify-between lg:mt-[10px]">
                  <Precio precio={p.precio} className="text-[17px] lg:text-[19px]" />
                  <button
                    type="button"
                    onClick={() => agregar(p.nombre, 'acompañamiento')}
                    className="min-h-9 px-3 py-[9px] text-[13px] font-extrabold tracking-[1px] text-black active:translate-x-px active:translate-y-px lg:px-[14px] lg:py-[10px] lg:text-[14px]"
                    style={{ background: en ? '#7DB643' : '#F2A61D' }}
                  >
                    {en ? 'VA ✓' : '+ SUMAR'}
                  </button>
                </div>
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
 * En desktop ocupa el 58% y comparte fila con bebidas/postres.
 */
export function SegundoInteractivo() {
  const opciones = data.getGrupoGustos().opciones
  const ids = ['g2', 'g3', 'g4', 'g5']
  const [elegidos, setElegidos] = useState<readonly string[]>([])

  const posiciones = [
    'top-[26px] left-[70px] lg:top-9 lg:left-[140px]',
    'top-[60px] left-[150px] lg:top-[86px] lg:left-[280px]',
    'top-[34px] right-[96px] lg:top-[44px] lg:right-[200px]',
    'top-[76px] right-[60px] lg:top-[100px] lg:right-[120px]',
  ]

  return (
    <section className="relative overflow-hidden bg-negro px-[22px] pt-7 pb-8 text-hueso lg:w-[58%] lg:px-14 lg:pt-[54px] lg:pb-15">
      <h2 className="text-[32px] leading-[.95] font-extrabold uppercase lg:text-[46px]">
        Tu pancho,
        <br />
        <span className="text-mostaza">a tu manera.</span>
      </h2>

      <Link
        href="/arma-el-tuyo"
        className="relative mt-4 block h-[130px] lg:mt-[22px] lg:h-[170px]"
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
              className={`anim-aterrizaje absolute h-[15px] w-[15px] border-2 border-hueso lg:h-[18px] lg:w-[18px] ${posiciones[i % 4] ?? posiciones[0]}`}
              style={{ background: o.swatch, boxShadow: '0 8px 10px rgba(0,0,0,.5)' }}
            />
          )
        })}
      </Link>

      <div className="mt-[14px] flex flex-wrap gap-2 lg:mt-[18px] lg:gap-[10px]">
        {ids.map((id) => {
          const o = opciones.find((x) => x.id === id)
          if (!o) return null
          return (
            <BotonGusto
              key={id}
              opcion={o}
              activo={elegidos.includes(id)}
              onClick={() =>
                setElegidos((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
                )
              }
              className="border-borde-oscuro-2 px-3 py-2 text-[14px] lg:gap-2 lg:px-4 lg:py-[10px] lg:text-[16px]"
            />
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between lg:mt-5">
        <Manuscrito className="text-[15px] text-metal lg:text-[17px]">
          tocá y mirá dónde cae
        </Manuscrito>
        <Link
          href="/arma-el-tuyo"
          className="border-b-2 border-mostaza pb-[2px] text-[15px] font-extrabold tracking-[1.5px] text-mostaza lg:text-[17px] lg:tracking-[2px]"
        >
          ARMÁ EL TUYO →
        </Link>
      </div>
    </section>
  )
}

/**
 * S15 · Retiro o delivery. La elección se recuerda hasta el checkout.
 *
 * En desktop se parte en dos: la decisión a la izquierda y la ficha del local
 * a la derecha en 520px, para que operación y local se lean juntos.
 */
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
        className="flex-1 border-2 border-tinta p-[14px] text-left lg:p-5"
        style={{
          background: activo ? '#1a1712' : 'transparent',
          color: activo ? '#EFE7D6' : '#1a1712',
        }}
      >
        <span className="block text-[22px] font-extrabold tracking-[1px] lg:text-[28px]">
          {titulo}
        </span>
        <span className="mt-[2px] block text-[13px] opacity-70 lg:mt-1 lg:text-[15px]">{sub}</span>
      </button>
    )
  }

  return (
    <section className="contenedor border-t-[1.5px] border-[rgba(26,23,18,.2)] bg-papel-claro pt-7 pb-[30px] lg:flex lg:gap-15 lg:pt-15 lg:pb-16">
      <div className="lg:flex-1">
        <h2 className="text-[32px] leading-none font-extrabold uppercase lg:text-[48px]">
          ¿Cómo lo querés?
        </h2>
        <div className="mt-[14px] flex gap-[10px] lg:mt-[22px] lg:gap-[14px]">
          {opcion('retiro', 'RETIRO', 'lo buscás por el local')}
          {opcion(
            'delivery',
            'DELIVERY',
            fulfillment === 'delivery' ? 'zonas [PENDIENTE]' : 'te lo llevamos',
          )}
        </div>
        <p className="mt-5 hidden border-2 border-dashed border-[rgba(26,23,18,.3)] px-[18px] py-4 text-[14px] text-metal-oscuro lg:block">
          zonas, costos y tiempos de delivery propio [PENDIENTE DE DEFINICIÓN OPERATIVA]
        </p>
      </div>

      {local ? (
        <div className="lg:w-[520px] lg:shrink-0">
          <Link
            href="/locales"
            className="mt-[18px] flex items-center gap-[14px] border-[1.5px] border-[rgba(26,23,18,.25)] bg-papel p-3 active:translate-x-px active:translate-y-px lg:mt-0 lg:gap-[18px] lg:p-4 lg:hover:bg-[#ded2b4]"
          >
            <ImageSlot
              imagen={local.imagen}
              sizes="(min-width: 1024px) 120px, 74px"
              className="h-[74px] w-[74px] shrink-0 border-[3px] border-[#F6F0E2] lg:h-24 lg:w-[120px] lg:border-4"
            />
            <span className="flex-1">
              <span className="block text-[20px] leading-none font-extrabold uppercase lg:text-[26px]">
                {local.nombre}
              </span>
              <span className="mt-[2px] block text-[13px] text-metal-oscuro lg:mt-[3px] lg:text-[14px]">
                Bvr. España 2140 bis · esq. Salterain
              </span>
              <span className="mt-[6px] hidden text-[13px] font-semibold lg:block">
                Lun–Jue · Dom 12–00 hs &nbsp;·&nbsp; Vie · Sáb 12–01 hs
              </span>
            </span>
            <span className="text-[17px] font-extrabold lg:text-[20px]">→</span>
          </Link>
          <p className="mt-[14px] hidden border-2 border-dashed border-[rgba(26,23,18,.3)] p-[14px] text-center text-[14px] text-metal-oscuro lg:block">
            más locales · direcciones y horarios [PENDIENTE DE CONFIRMAR]
          </p>
        </div>
      ) : null}
    </section>
  )
}
