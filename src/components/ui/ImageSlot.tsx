import Image from 'next/image'
import type { Imagen } from '@/lib/data'

/**
 * Hueco de imagen.
 *
 * Reemplaza al `<image-slot>` del diseño: donde todavía no hay foto se dibuja
 * el marco punteado con la descripción de lo que va ahí. No lleva lógica de
 * negocio — cuando llega el asset, se rellena `Imagen.src` y este componente
 * pasa a renderizar la foto sin que cambie nada alrededor.
 */
export function ImageSlot({
  imagen,
  className,
  sizes = '390px',
  priority = false,
  style,
  /** Atajo para el caso más común: el hueco cubre a su contenedor. */
  cubrir = false,
}: {
  imagen: Imagen
  className?: string
  sizes?: string
  priority?: boolean
  style?: React.CSSProperties
  cubrir?: boolean
}) {
  /*
   * `fill` necesita un ancestro posicionado, así que por defecto el marco es
   * `relative`. Pero no se puede emitir siempre: si quien llama ya pasó una
   * utilidad de posición por `className`, las dos clases conviven y el orden
   * del stylesheet —no el del atributo— decide cuál gana. Cuando el llamador
   * trae la suya, este componente no agrega ninguna.
   */
  const traePosicion = /(?:^|\s)(?:absolute|fixed|sticky|relative)(?:\s|$)/.test(className ?? '')
  const posicion = cubrir ? 'absolute inset-0' : traePosicion ? '' : 'relative'

  if (imagen.src) {
    return (
      <div className={`${posicion} overflow-hidden ${className ?? ''}`} style={style}>
        <Image
          src={imagen.src}
          alt={imagen.descripcion}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ filter: 'contrast(1.1) saturate(1.06)' }}
        />
      </div>
    )
  }

  return (
    <div
      className={`${posicion} flex items-center justify-center overflow-hidden px-3 text-center ${className ?? ''}`}
      style={style}
      role="img"
      aria-label={`Imagen pendiente: ${imagen.descripcion}`}
    >
      <div className="pointer-events-none absolute inset-0 border-[1.5px] border-dashed border-current opacity-50" />
      <span className="text-[11px] leading-tight font-semibold tracking-[1.5px] opacity-55">
        {imagen.descripcion}
      </span>
    </div>
  )
}
