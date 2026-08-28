'use client'

import type { Opcion } from '@/lib/data'
import { Gotica, Manuscrito } from '@/components/ui/primitivos'

/** Geometría relativa: dónde aterriza cada gusto, en fracciones de la mesa. */
const POSICIONES = [
  { top: 0.144, left: 0.104 },
  { top: 0.384, right: 0.08 },
  { top: 0.672, left: 0.16 },
] as const

/** Alto de referencia con el que se diseñó la mesa en 390. */
const ALTO_BASE = 250

/**
 * La mesa de trabajo de PANCHOLAB: la foto del producto y los gustos elegidos
 * aterrizando encima como etiquetas manuscritas.
 *
 * Toda la geometría se deriva de `alto`, así que la misma pieza sirve para la
 * franja de 250px de mobile y para la columna de 560px de desktop sin duplicar
 * el componente ni inventar una segunda tabla de posiciones.
 *
 * La foto se define por su rol (el pancho), no por el archivo: cuando exista la
 * producción fotográfica con ingredientes aislados se reemplaza la capa sin
 * tocar este componente.
 */
export function PanchoStage({
  seleccionados,
  opciones,
  foto,
  alto = ALTO_BASE,
}: {
  seleccionados: readonly string[]
  opciones: readonly Opcion[]
  foto: string
  alto?: number
}) {
  const escala = alto / ALTO_BASE

  return (
    <div className="relative shrink-0 overflow-hidden bg-negro" style={{ height: alto }}>
      <span
        aria-hidden
        className="pointer-events-none absolute font-extrabold whitespace-nowrap uppercase"
        style={{
          top: -8 * escala,
          left: -20 * escala,
          fontSize: 86 * escala,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(239,231,214,.1)',
          transform: 'rotate(-3deg)',
        }}
      >
        PANCHOLAB PANCHOLAB
      </span>

      {/* Recorte por máscara radial: el producto flota, no vive en una caja. */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 16 * escala,
          width: 280 * escala,
          height: 200 * escala,
          backgroundImage: `url('${foto}')`,
          backgroundSize: '135%',
          backgroundPosition: '50% 44%',
          WebkitMaskImage: 'radial-gradient(closest-side,#000 55%,transparent 80%)',
          maskImage: 'radial-gradient(closest-side,#000 55%,transparent 80%)',
          filter: 'contrast(1.18) saturate(1.12)',
        }}
      />

      {seleccionados.map((id, i) => {
        const opcion = opciones.find((o) => o.id === id)
        if (!opcion) return null
        const pos = POSICIONES[i] ?? POSICIONES[0]
        return (
          <div
            key={id}
            className="anim-aterrizaje absolute flex items-center"
            style={{
              top: pos.top * alto,
              ...('left' in pos ? { left: pos.left * alto } : { right: pos.right * alto }),
              gap: 6 * escala,
            }}
          >
            <span
              aria-hidden
              className="border-hueso"
              style={{
                width: 14 * escala,
                height: 14 * escala,
                borderWidth: 1.5 * escala,
                borderStyle: 'solid',
                background: opcion.swatch,
                boxShadow: `${2 * escala}px ${2 * escala}px 0 rgba(0,0,0,.4)`,
              }}
            />
            <Manuscrito
              className="text-hueso"
              style={{ fontSize: 15 * escala, textShadow: '0 2px 6px rgba(0,0,0,.85)' }}
            >
              {opcion.nombre.toLowerCase()}
            </Manuscrito>
          </div>
        )
      })}

      <div className="absolute text-hueso" style={{ bottom: 10 * escala, left: 18 * escala }}>
        <Gotica className="block text-mostaza" style={{ fontSize: 24 * escala }}>
          PANCHOLAB
        </Gotica>
        <Manuscrito className="block" style={{ fontSize: 16 * escala }}>
          Ahora armalo vos.
        </Manuscrito>
      </div>
    </div>
  )
}
