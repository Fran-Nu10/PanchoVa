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
 *
 * En desktop la fachada y los datos se leen en paralelo (55/45) y el poster de
 * reparto queda a la derecha del bloque de "más locales".
 */
export default function LocalesPage() {
  const locales = data.getLocales()

  return (
    <Superficie>
      <div className="contenedor pt-[18px] pb-[30px] lg:pt-12 lg:pb-20">
        <h1 className="text-[42px] leading-none font-extrabold uppercase lg:text-[80px]">Locales</h1>

        {locales.map((l) => (
          <div key={l.slug} className="lg:grid lg:grid-cols-[55%_1fr] lg:items-center lg:gap-14 lg:pt-10">
            <div className="relative mt-4 lg:mt-0">
              <Polaroid rotacion={-1} cintas="ninguna" padding="10px 10px 12px" sombra={sombraDura(6, 8)}>
                <ImageSlot
                  imagen={l.imagen}
                  className="h-[190px] w-full lg:h-[440px]"
                  sizes="(min-width: 1024px) 700px, 346px"
                  priority
                />
              </Polaroid>
              {l.etiqueta ? (
                <span
                  className="absolute top-[-10px] right-[-4px] bg-salsa px-[9px] py-[5px] text-[11px] font-extrabold tracking-[2px] whitespace-nowrap text-hueso lg:top-[-14px] lg:right-[-10px] lg:px-[13px] lg:py-[7px] lg:text-[14px] lg:shadow-[4px_4px_0_rgba(0,0,0,.4)]"
                  style={{ transform: 'rotate(3deg)' }}
                >
                  {l.etiqueta}
                </span>
              ) : null}
            </div>

            <div className="mt-[14px] lg:mt-0">
              <h2 className="text-[28px] leading-none font-extrabold uppercase lg:text-[52px]">{l.nombre}</h2>
              <p className="mt-1 text-[15px] font-medium text-metal-oscuro lg:mt-3 lg:text-[19px]">{l.direccion}</p>
              {l.horarios ? (
                <div className="mt-[10px] flex flex-wrap gap-4 text-[14px] font-semibold lg:mt-5 lg:flex-col lg:gap-2 lg:text-[17px]">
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

        <div className="mt-[22px] border-2 border-dashed border-[rgba(26,23,18,.35)] p-[18px] text-center lg:mt-16 lg:py-14">
          <p className="text-[20px] font-extrabold text-metal-oscuro uppercase lg:text-[32px]">Más locales</p>
          <p className="mt-1 text-[13px] text-metal-oscuro lg:mt-3 lg:text-[16px]">
            direcciones y horarios [PENDIENTE DE CONFIRMAR]
          </p>
        </div>

        <div className="mt-[22px] lg:mt-16">
          <Manuscrito className="block text-[15px] text-salsa lg:text-[20px]">zona de reparto · referencia</Manuscrito>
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
              className="h-[300px] w-full lg:h-[620px]"
              sizes="(min-width: 1024px) 1296px, 346px"
            />
          </div>
          <p className="mt-2 text-center text-[12px] tracking-[1.5px] text-metal-oscuro lg:mt-4 lg:text-[14px]">
            ZONAS Y COSTOS VIGENTES [PENDIENTE DE CONFIRMAR]
          </p>
        </div>
      </div>
    </Superficie>
  )
}
