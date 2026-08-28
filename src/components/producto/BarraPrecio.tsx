'use client'

import { PRECIO_PENDIENTE } from '@/lib/data'
import { Cta } from '@/components/ui/primitivos'

/**
 * Barra de precio anclada al pie.
 *
 * El precio está siempre visible en producto y configurador — nunca sólo al
 * final de un scroll largo. Agregar da feedback funcional inmediato (el botón
 * pasa a verde ~900ms y el badge del carrito sube); no bloquea nada.
 */
export function BarraPrecio({
  desglose,
  agregado,
  onAgregar,
}: {
  desglose: string
  agregado: boolean
  onAgregar: () => void
}) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-3 bg-negro px-4 py-3 text-hueso">
      <div className="flex flex-col leading-[1.15]">
        <span className="tabular text-[30px] font-extrabold">{PRECIO_PENDIENTE}</span>
        <span className="text-[12px] text-metal">{desglose}</span>
      </div>
      <Cta
        onClick={onAgregar}
        variante={agregado ? 'verde' : 'mostaza'}
        sombra="4px 4px 0 rgba(239,231,214,.25)"
        className="min-w-[128px] px-[22px] py-[15px] text-center text-[18px] tracking-[1.5px]"
      >
        {agregado ? 'AGREGADO ✓' : 'AGREGAR'}
      </Cta>
    </div>
  )
}
