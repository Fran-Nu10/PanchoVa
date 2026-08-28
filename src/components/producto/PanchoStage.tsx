'use client'

import type { CSSProperties } from 'react'
import type { Opcion } from '@/lib/data'
import { Gotica, Manuscrito } from '@/components/ui/primitivos'

/** Posiciones donde aterrizan los gustos sobre la foto. */
const POSICIONES: readonly CSSProperties[] = [
  { top: 36, left: 26 },
  { top: 96, right: 20 },
  { top: 168, left: 40 },
]

/**
 * La mesa de trabajo de PANCHOLAB: la foto del producto y los gustos elegidos
 * aterrizando encima como etiquetas manuscritas.
 *
 * La foto se define por su rol (el pancho), no por el archivo: cuando exista la
 * producción fotográfica con ingredientes aislados se reemplaza la capa sin
 * tocar este componente.
 */
export function PanchoStage({
  seleccionados,
  opciones,
  foto,
  alto = 250,
}: {
  seleccionados: readonly string[]
  opciones: readonly Opcion[]
  foto: string
  alto?: number
}) {
  return (
    <div className="relative shrink-0 overflow-hidden bg-negro" style={{ height: alto }}>
      <span
        aria-hidden
        className="absolute top-[-8px] left-[-20px] text-[86px] font-extrabold whitespace-nowrap uppercase"
        style={{
          color: 'transparent',
          WebkitTextStroke: '1px rgba(239,231,214,.1)',
          transform: 'rotate(-3deg)',
        }}
      >
        PANCHOLAB PANCHOLAB
      </span>

      {/* Recorte por máscara radial: el producto flota, no vive en una caja. */}
      <div
        className="absolute top-4 left-1/2 h-[200px] w-[280px] -translate-x-1/2"
        style={{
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
        return (
          <div
            key={id}
            className="anim-aterrizaje absolute flex items-center gap-[6px]"
            style={POSICIONES[i] ?? POSICIONES[0]}
          >
            <span
              aria-hidden
              className="h-[14px] w-[14px] border-[1.5px] border-hueso"
              style={{ background: opcion.swatch, boxShadow: '2px 2px 0 rgba(0,0,0,.4)' }}
            />
            <Manuscrito
              className="text-[15px] text-hueso"
              style={{ textShadow: '0 2px 6px rgba(0,0,0,.85)' }}
            >
              {opcion.nombre.toLowerCase()}
            </Manuscrito>
          </div>
        )
      })}

      <div className="absolute bottom-[10px] left-[18px] text-hueso">
        <Gotica className="block text-[24px] text-mostaza">PANCHOLAB</Gotica>
        <Manuscrito className="block text-[16px]">Ahora armalo vos.</Manuscrito>
      </div>
    </div>
  )
}
