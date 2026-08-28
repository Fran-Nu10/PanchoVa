import { data } from '@/lib/data'
import { Superficie } from '@/components/layout/Superficie'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Manuscrito, Polaroid, sombraDura } from '@/components/ui/primitivos'

/**
 * /locales — foundation visual.
 *
 * Sólo el local confirmado, con su dirección y horarios reales de fuente
 * pública. No se inventan sucursales, zonas ni tarifas: el poster de reparto
 * es material oficial usado como referencia, no como tabla de precios.
 */
export default function LocalesPage() {
  const locales = data.getLocales()

  return (
    <Superficie>
      <div className="px-[22px] pt-[18px] pb-[30px]">
        <h1 className="text-[42px] leading-none font-extrabold uppercase">Locales</h1>

        {locales.map((l) => (
          <div key={l.slug}>
            <div className="relative mt-4">
              <Polaroid rotacion={-1} cintas="ninguna" padding="10px 10px 12px" sombra={sombraDura(6, 8)}>
                <ImageSlot imagen={l.imagen} className="h-[190px] w-full" priority />
              </Polaroid>
              {l.etiqueta ? (
                <span
                  className="absolute top-[-10px] right-[-4px] bg-salsa px-[9px] py-[5px] text-[11px] font-extrabold tracking-[2px] whitespace-nowrap text-hueso"
                  style={{ transform: 'rotate(3deg)' }}
                >
                  {l.etiqueta}
                </span>
              ) : null}
            </div>

            <div className="mt-[14px]">
              <h2 className="text-[28px] leading-none font-extrabold uppercase">{l.nombre}</h2>
              <p className="mt-1 text-[15px] font-medium text-metal-oscuro">{l.direccion}</p>
              {l.horarios ? (
                <div className="mt-[10px] flex gap-4 text-[14px] font-semibold">
                  {l.horarios.map((h) => (
                    <p key={h.dias}>
                      <span className="text-metal-oscuro">{h.dias}</span> {h.hora}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="mt-[10px] text-[14px] text-metal-oscuro">
                  horarios [PENDIENTE DE CONFIRMAR]
                </p>
              )}
            </div>
          </div>
        ))}

        <div className="mt-[22px] border-2 border-dashed border-[rgba(26,23,18,.35)] p-[18px] text-center">
          <p className="text-[20px] font-extrabold text-metal-oscuro uppercase">Más locales</p>
          <p className="mt-1 text-[13px] text-metal-oscuro">
            direcciones y horarios [PENDIENTE DE CONFIRMAR]
          </p>
        </div>

        <div className="mt-[22px]">
          <Manuscrito className="block text-[15px] text-salsa">zona de reparto · referencia</Manuscrito>
          <div
            className="mt-2 border-[6px] border-[#F6F0E2]"
            style={{ boxShadow: sombraDura(4, 5) }}
          >
            <ImageSlot
              imagen={{
                src: '/assets/publico/poster-zona-reparto.jpg',
                origen: 'publico-provisional',
                descripcion: 'Cartelería oficial · zona de reparto',
              }}
              className="h-[300px] w-full"
            />
          </div>
          <p className="mt-2 text-center text-[12px] tracking-[1.5px] text-metal-oscuro">
            ZONAS Y COSTOS VIGENTES [PENDIENTE DE CONFIRMAR]
          </p>
        </div>
      </div>
    </Superficie>
  )
}
