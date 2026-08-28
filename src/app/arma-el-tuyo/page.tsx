'use client'

import { useCart } from '@/lib/cart/CartContext'
import { useConfigurador } from '@/components/producto/useConfigurador'
import { PanchoStage } from '@/components/producto/PanchoStage'
import { BarraPrecio } from '@/components/producto/BarraPrecio'
import { ChipExtra, ChipGusto, ContadorRegla } from '@/components/producto/Selectores'
import { Superficie } from '@/components/layout/Superficie'

/**
 * PANCHOLAB llevado a su máxima expresión — y aun así, una herramienta de
 * compra: base, gustos, extras y precio anclado. Lo espectacular no le cuesta
 * velocidad a quien ya sabe lo que quiere.
 *
 * Mobile: la mesa arriba, las opciones debajo, el precio anclado al marco.
 * Desktop: la mesa toma el 55% izquierdo y queda pegajosa a alto casi completo
 * mientras elegís a la derecha — ves el pancho armarse sin perderlo de vista.
 */
export default function ArmaElTuyoPage() {
  const { agregar, added } = useCart()
  const c = useConfigurador()

  const onAgregar = () => agregar(`Pancho ${c.base.toLowerCase()}`, c.detalle)

  const secciones = (
    <>
      <h2 className="text-[17px] font-extrabold tracking-[1px] lg:text-[22px]">1 · LA BASE</h2>
      <div className="mt-2 flex gap-2 lg:mt-3 lg:gap-3">
        {c.bases.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => c.setBase(b.nombre)}
            aria-pressed={c.base === b.nombre}
            className="min-h-11 flex-1 border-[1.5px] border-[#1a1712] px-2 py-[10px] text-center transition-colors duration-[120ms] active:translate-x-px active:translate-y-px lg:py-4"
            style={{
              background: c.base === b.nombre ? '#1a1712' : 'transparent',
              color: c.base === b.nombre ? '#EFE7D6' : '#1a1712',
            }}
          >
            <span className="block text-[16px] font-extrabold tracking-[.5px] lg:text-[20px]">
              {b.nombre}
            </span>
            <span className="block text-[10.5px] tracking-[.5px] opacity-65 lg:text-[13px]">
              {b.sub}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-baseline justify-between lg:mt-8">
        <h2 className="text-[17px] font-extrabold tracking-[1px] whitespace-nowrap lg:text-[22px]">
          2 · GUSTOS
        </h2>
        <ContadorRegla texto={c.contador.texto} color={c.contador.color} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 lg:mt-3 lg:gap-3">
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

      <div className="mt-4 flex items-baseline justify-between lg:mt-8">
        <h2 className="text-[17px] font-extrabold tracking-[1px] lg:text-[22px]">
          3 · SALSAS Y EXTRAS
        </h2>
        <span className="text-[13px] text-metal-oscuro lg:text-[14px]">extras suman recargo</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 lg:mt-3 lg:gap-3">
        {c.grupoExtras.opciones.map((o) => (
          <ChipExtra
            key={o.id}
            opcion={o}
            seleccionado={c.extras.includes(o.id)}
            onToggle={() => c.toggleExtra(o.id)}
          />
        ))}
      </div>

      <p className="mt-4 text-center text-[12px] tracking-[1.5px] text-metal-oscuro lg:mt-6 lg:text-left lg:text-[13px]">
        GUSTOS Y REGLAS REALES [PENDIENTE DE CONFIRMAR]
      </p>
    </>
  )

  return (
    <>
      {/* Mesa de trabajo — mobile: fija arriba del scroll. */}
      <div className="lg:hidden">
        <PanchoStage
          seleccionados={c.gustos}
          opciones={c.grupoGustos.opciones}
          foto="/assets/publico/pancho-grill.jpg"
        />
      </div>

      <Superficie className="px-4 pt-[14px] pb-[18px] lg:px-0 lg:pt-0 lg:pb-0">
        <div className="lg:mx-auto lg:w-full lg:max-w-[1440px] lg:px-18 lg:grid lg:grid-cols-[55%_1fr] lg:items-start lg:gap-14 lg:pt-8 lg:pb-16">
          {/* Mesa de trabajo — desktop: pegajosa a la izquierda. */}
          <div className="hidden lg:sticky lg:top-[104px] lg:block">
            <PanchoStage
              seleccionados={c.gustos}
              opciones={c.grupoGustos.opciones}
              foto="/assets/publico/pancho-grill.jpg"
              alto={560}
            />
          </div>

          <div className="lg:flex lg:flex-col">
            {secciones}
            <div className="hidden lg:sticky lg:bottom-0 lg:mt-8 lg:block">
              <BarraPrecio desglose={c.desglose} agregado={added} onAgregar={onAgregar} />
            </div>
          </div>
        </div>
      </Superficie>

      <div className="lg:hidden">
        <BarraPrecio desglose={c.desglose} agregado={added} onAgregar={onAgregar} />
      </div>
    </>
  )
}
