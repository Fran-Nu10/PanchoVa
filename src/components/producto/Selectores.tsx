'use client'

import { RECARGO_PENDIENTE, type Opcion } from '@/lib/data'
import { Manuscrito } from '@/components/ui/primitivos'

/**
 * Chip de gusto. Los cinco estados del sistema, todos explícitos:
 *
 *   sin seleccionar · seleccionado · máximo alcanzado · no disponible · feedback al tocar
 *
 * El estado "máximo alcanzado" atenúa lo no elegido a .42 y el contador explica
 * por qué. "AGOTADO" baja a .38, se tacha y no responde al tap.
 */
export function ChipGusto({
  opcion,
  seleccionado,
  atenuado,
  onToggle,
}: {
  opcion: Opcion
  seleccionado: boolean
  atenuado: boolean
  onToggle: () => void
}) {
  const off = !opcion.disponible

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={off}
      aria-pressed={seleccionado}
      className="flex min-h-11 items-center gap-2 border-[1.5px] border-[#1a1712] px-[10px] py-2 transition-colors duration-[120ms] active:translate-x-px active:translate-y-px"
      style={{
        background: seleccionado ? '#1a1712' : 'rgba(26,23,18,.035)',
        color: seleccionado ? '#EFE7D6' : '#1a1712',
        opacity: off ? 0.38 : atenuado ? 0.42 : 1,
        cursor: off ? 'not-allowed' : 'pointer',
      }}
    >
      {/* Muestra de color: placeholder del ingrediente hasta tener la foto aislada. */}
      <span
        aria-hidden
        className="h-[18px] w-[18px] shrink-0 border-[1.5px] border-[#1a1712]"
        style={{ background: opcion.swatch }}
      />
      <span className="flex-1 text-left">
        <span className="block text-[15px] font-bold">{opcion.nombre}</span>
        <span
          className="block text-[10px] tracking-[1px] opacity-60"
          style={{ textDecoration: off ? 'line-through #B4341F 2px' : 'none' }}
        >
          {opcion.sub}
        </span>
      </span>
      <span className="text-[15px] font-extrabold">{seleccionado ? '✓' : '+'}</span>
    </button>
  )
}

/** Extra: suma recargo. Sin límite de cantidad. */
export function ChipExtra({
  opcion,
  seleccionado,
  onToggle,
}: {
  opcion: Opcion
  seleccionado: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={seleccionado}
      className="flex min-h-11 items-center justify-between gap-2 border-[1.5px] border-[#1a1712] px-[10px] py-2 active:translate-x-px active:translate-y-px"
      style={{ background: seleccionado ? '#F2A61D' : 'rgba(26,23,18,.035)' }}
    >
      <span className="text-[15px] font-bold">{opcion.nombre}</span>
      <span
        className="border-[1.5px] border-salsa px-[6px] py-[2px] text-[12px] font-bold"
        style={{
          background: seleccionado ? '#1a1712' : 'transparent',
          color: seleccionado ? '#F2A61D' : '#B4341F',
        }}
      >
        {RECARGO_PENDIENTE}
      </span>
    </button>
  )
}

/** Contador de la regla. Explica el límite en vez de sólo bloquear. */
export function ContadorRegla({ texto, color }: { texto: string; color: string }) {
  return (
    <Manuscrito className="text-[14px]" style={{ color }}>
      {texto}
    </Manuscrito>
  )
}

/** La base del pancho en "Armá el tuyo". */
export function BotonBase({
  nombre,
  sub,
  activo,
  onClick,
}: {
  nombre: string
  sub: string
  activo: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className="min-h-11 flex-1 border-[1.5px] border-[#1a1712] px-2 py-[10px] text-center transition-colors duration-[120ms] active:translate-x-px active:translate-y-px"
      style={{
        background: activo ? '#1a1712' : 'transparent',
        color: activo ? '#EFE7D6' : '#1a1712',
      }}
    >
      <span className="block text-[16px] font-extrabold tracking-[.5px]">{nombre}</span>
      <span className="block text-[10.5px] tracking-[.5px] opacity-65">{sub}</span>
    </button>
  )
}
