import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { formatPrecio, type Precio as TPrecio } from '@/lib/data'

/**
 * Primitivos del sistema visual.
 *
 * Reglas que estos componentes hacen cumplir y no se reinterpretan:
 * radio 0 · sombras duras y desplazadas (nunca blur suave) · el manuscrito
 * es siempre decorativo · el precio siempre en cifras tabulares.
 */

/** Sombra dura offset — el lenguaje papel/ticket/sticker del sistema. */
export const sombraDura = (x: number, y: number, color = 'rgba(26,23,18,.2)') =>
  `${x}px ${y}px 0 ${color}`

/** Precio. Mientras no haya carta oficial siempre sale `$---`. */
export function Precio({
  precio,
  className = '',
  style,
}: {
  precio: TPrecio
  className?: string
  style?: CSSProperties
}) {
  return (
    <span className={`tabular font-extrabold ${className}`} style={style}>
      {formatPrecio(precio)}
    </span>
  )
}

/**
 * Texto manuscrito. Decorativo por definición: nunca lleva precio, nombre de
 * opción, botón ni ningún dato transaccional.
 */
export function Manuscrito({
  children,
  className = '',
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <span className={`font-marker ${className}`} style={style}>
      {children}
    </span>
  )
}

/** Título de marca en la gótica. */
export function Gotica({
  children,
  className = '',
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <span className={`font-gotica ${className}`} style={style}>
      {children}
    </span>
  )
}

/**
 * CTA primario. La sombra dura se hunde al presionar (translate + pierde la
 * sombra) — nunca un botón plano sin ese feedback físico.
 */
export function Cta({
  children,
  onClick,
  href,
  variante = 'mostaza',
  sombra = '5px 5px 0 #1a1712',
  className = '',
  style,
  disabled = false,
  type = 'button',
}: {
  children: ReactNode
  onClick?: () => void
  /** Si viene, el CTA navega y se renderiza como enlace. */
  href?: string
  variante?: 'mostaza' | 'verde' | 'hueso' | 'tinta'
  sombra?: string
  className?: string
  style?: CSSProperties
  disabled?: boolean
  type?: 'button' | 'submit'
}) {
  const paleta = {
    mostaza: { background: '#F2A61D', color: '#000' },
    verde: { background: '#7DB643', color: '#000' },
    hueso: { background: '#EFE7D6', color: '#B4341F' },
    tinta: { background: '#1a1712', color: '#F2A61D' },
  }[variante]

  const clase = `cta inline-block font-extrabold tracking-[2px] transition-colors duration-150 ${className}`
  const estilo = { ...paleta, boxShadow: sombra, ...style }

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={clase} style={estilo}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={clase} style={estilo}>
      {children}
    </button>
  )
}

/**
 * Fotografía tratada como polaroid: papel, sombra dura, rotación sutil y cinta
 * en las esquinas. La composición recurrente del sistema.
 */
export function Polaroid({
  children,
  caption,
  rotacion = -2,
  sombra = sombraDura(7, 9, 'rgba(26,23,18,.22)'),
  cintas = 'ambas',
  className = '',
  padding = '11px 11px 34px',
  /**
   * Clases del papel. Cuando viene, reemplaza a `padding` y `sombra` — es la
   * única forma de que la polaroid escale entre 390 y 1440, porque un estilo
   * inline no puede llevar breakpoint.
   */
  papelClassName,
  captionClassName = 'bottom-[8px] left-[15px] text-[15px]',
}: {
  children: ReactNode
  caption?: ReactNode
  rotacion?: number
  sombra?: string
  cintas?: 'ambas' | 'izquierda' | 'ninguna'
  className?: string
  padding?: string
  papelClassName?: string
  captionClassName?: string
}) {
  const estiloPapel: CSSProperties = papelClassName
    ? { background: '#F6F0E2' }
    : { background: '#F6F0E2', padding, boxShadow: sombra }

  return (
    <div className={`relative ${className}`} style={{ transform: `rotate(${rotacion}deg)` }}>
      <div className={papelClassName} style={estiloPapel}>
        {children}
        {caption ? (
          <Manuscrito className={`absolute text-[#1a1712] ${captionClassName}`}>
            {caption}
          </Manuscrito>
        ) : null}
      </div>
      {cintas !== 'ninguna' ? (
        <div
          aria-hidden
          className="absolute top-[-10px] left-[32px] h-[19px] w-[62px] lg:top-[-13px] lg:left-[60px] lg:h-[26px] lg:w-[90px]"
          style={{ background: 'rgba(228,217,192,.8)', transform: 'rotate(-7deg)' }}
        />
      ) : null}
      {cintas === 'ambas' ? (
        <div
          aria-hidden
          className="absolute top-[-9px] right-[30px] h-[19px] w-[62px] lg:top-[-12px] lg:right-[56px] lg:h-[26px] lg:w-[90px]"
          style={{ background: 'rgba(228,217,192,.8)', transform: 'rotate(6deg)' }}
        />
      ) : null}
    </div>
  )
}

/**
 * Texto fantasma de fondo: la palabra enorme en contorno que da profundidad a
 * las secciones. En desktop crece muchísimo — es uno de los recursos que hace
 * que 1440 no se sienta como mobile ensanchado.
 */
export function Fantasma({
  children,
  className = '',
  trazo = 'rgba(26,23,18,.09)',
  grosor = '1px',
  style,
}: {
  children: ReactNode
  className?: string
  trazo?: string
  grosor?: string
  style?: CSSProperties
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute font-extrabold whitespace-nowrap uppercase ${className}`}
      style={{ color: 'transparent', WebkitTextStroke: `${grosor} ${trazo}`, ...style }}
    >
      {children}
    </span>
  )
}

/** Sticker: manuscrito rotado con sombra dura. Vive sobre fondos, nunca sobre datos. */
export function Sticker({
  children,
  fondo = '#F2A61D',
  color = '#000',
  rotacion = -5,
  className = '',
  style,
}: {
  children: ReactNode
  fondo?: string
  color?: string
  rotacion?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      // `leading-none`: la caja de línea de Permanent Marker es muy alta y sin
      // esto el sticker mide el triple de lo que ocupa el texto.
      className={`font-marker w-fit px-[10px] py-[6px] text-[13px] leading-none ${className}`}
      style={{
        background: fondo,
        color,
        transform: `rotate(${rotacion}deg)`,
        boxShadow: '3px 3px 0 rgba(26,23,18,.5)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** Etiqueta rectangular de marca (PANCHOLAB, LOS QUE MÁS PANCHEAN, badges). */
export function Etiqueta({
  children,
  fondo = '#1a1712',
  color = '#EFE7D6',
  rotacion = -1,
  className = '',
}: {
  children: ReactNode
  fondo?: string
  color?: string
  rotacion?: number
  className?: string
}) {
  return (
    <span
      className={`inline-block px-[9px] py-[4px] text-[11px] font-extrabold tracking-[2.5px] ${className}`}
      style={{ background: fondo, color, transform: `rotate(${rotacion}deg)` }}
    >
      {children}
    </span>
  )
}

/** Borde dentado del ticket térmico. */
export function DentadoTicket({ posicion }: { posicion: 'arriba' | 'abajo' }) {
  return (
    <div
      aria-hidden
      className="absolute right-0 left-0 h-[14px]"
      style={{
        [posicion === 'arriba' ? 'top' : 'bottom']: '-7px',
        background:
          'repeating-linear-gradient(90deg, #E4D9C0 0 11px, transparent 11px 22px)',
      }}
    />
  )
}

/** Selector de cantidad. Objetivos de 44px — alcance del pulgar. */
export function QtyStepper({
  qty,
  onMenos,
  onMas,
  tamano = 44,
}: {
  qty: number
  onMenos: () => void
  onMas: () => void
  tamano?: number
}) {
  const btn = 'flex items-center justify-center font-extrabold active:bg-[rgba(26,23,18,.1)]'
  return (
    <div className="flex items-center border-[1.5px] border-[#1a1712]">
      <button
        type="button"
        onClick={onMenos}
        aria-label="Quitar uno"
        className={btn}
        style={{ width: tamano, height: tamano, fontSize: tamano * 0.45 }}
      >
        −
      </button>
      <span
        className="tabular text-center font-extrabold"
        style={{ width: tamano * 0.7, fontSize: tamano * 0.43 }}
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={onMas}
        aria-label="Agregar uno"
        className={btn}
        style={{ width: tamano, height: tamano, fontSize: tamano * 0.45 }}
      >
        +
      </button>
    </div>
  )
}
