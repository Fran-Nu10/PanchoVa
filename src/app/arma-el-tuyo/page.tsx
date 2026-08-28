'use client'

import { useCart } from '@/lib/cart/CartContext'
import { useConfigurador } from '@/components/producto/useConfigurador'
import { PanchoStage } from '@/components/producto/PanchoStage'
import { BarraPrecio } from '@/components/producto/BarraPrecio'
import { BotonBase, ChipExtra, ChipGusto, ContadorRegla } from '@/components/producto/Selectores'
import { Superficie } from '@/components/layout/Superficie'

/**
 * PANCHOLAB llevado a su máxima expresión — y aun así, una herramienta de
 * compra: base, gustos, extras y precio anclado. Lo espectacular no le cuesta
 * velocidad a quien ya sabe lo que quiere.
 */
export default function ArmaElTuyoPage() {
  const { agregar, added } = useCart()
  const c = useConfigurador()

  return (
    <>
      <PanchoStage
        seleccionados={c.gustos}
        opciones={c.grupoGustos.opciones}
        foto="/assets/publico/pancho-grill.jpg"
      />

      <Superficie className="px-4 pt-[14px] pb-[18px]">
        <h2 className="text-[17px] font-extrabold tracking-[1px]">1 · LA BASE</h2>
        <div className="mt-2 flex gap-2">
          {c.bases.map((b) => (
            <BotonBase
              key={b.id}
              nombre={b.nombre}
              sub={b.sub}
              activo={c.base === b.nombre}
              onClick={() => c.setBase(b.nombre)}
            />
          ))}
        </div>

        <div className="mt-4 flex items-baseline justify-between">
          <h2 className="text-[17px] font-extrabold tracking-[1px] whitespace-nowrap">
            2 · GUSTOS
          </h2>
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

        <div className="mt-4 flex items-baseline justify-between">
          <h2 className="text-[17px] font-extrabold tracking-[1px]">3 · SALSAS Y EXTRAS</h2>
          <span className="text-[13px] text-metal-oscuro">extras suman recargo</span>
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

        <p className="mt-4 text-center text-[12px] tracking-[1.5px] text-metal-oscuro">
          GUSTOS Y REGLAS REALES [PENDIENTE DE CONFIRMAR]
        </p>
      </Superficie>

      <BarraPrecio
        desglose={c.desglose}
        agregado={added}
        onAgregar={() => agregar(`Pancho ${c.base.toLowerCase()}`, c.detalle)}
      />
    </>
  )
}
