import Link from 'next/link'
import { notFound } from 'next/navigation'
import { data } from '@/lib/data'
import { Superficie } from '@/components/layout/Superficie'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Precio, sombraDura } from '@/components/ui/primitivos'

export function generateStaticParams() {
  return data.getCategorias().map((c) => ({ categoria: c.slug }))
}

/**
 * /carta/[categoria] — un sistema, no ocho diseños.
 *
 * La misma plantilla sirve para las ocho categorías: encabezado oscuro con el
 * nombre en fantasma, filtros y grilla de producto. Lo que cambia es el
 * contenido, no la composición.
 *
 * La grilla pasa de dos columnas en 390 a cuatro en 1440, y el encabezado gana
 * un fantasma de 200px: misma plantilla, otra escala.
 */
export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ categoria: string }>
}) {
  const { categoria: slug } = await params
  const categoria = data.getCategoria(slug)
  if (!categoria) notFound()

  const items = data.getProductosPorCategoria(slug)

  return (
    <Superficie>
      <header className="contenedor relative overflow-hidden bg-negro pt-[22px] pb-5 text-hueso lg:pt-12 lg:pb-10">
        <span
          aria-hidden
          className="absolute top-[-8px] right-[-20px] text-[98px] leading-none font-extrabold uppercase lg:top-[-20px] lg:right-[-30px] lg:text-[200px]"
          style={{ color: 'transparent', WebkitTextStroke: '1px rgba(239,231,214,.12)' }}
        >
          {categoria.nombre}
        </span>
        <Link href="/carta" className="relative text-[13px] font-bold tracking-[1.5px] text-metal hover:text-mostaza lg:text-[14px] lg:tracking-[2px]">
          ← LA CARTA
        </Link>
        <h1 className="relative mt-2 text-[44px] leading-none font-extrabold uppercase lg:mt-3 lg:text-[80px]">
          {categoria.nombre}
        </h1>
        <p className="relative mt-1 text-[14px] text-metal lg:mt-2 lg:text-[17px]">
          {items.length > 0
            ? `${items.length} producto${items.length > 1 ? 's' : ''} · precios [PENDIENTE]`
            : 'productos y precios [PENDIENTE DE CONFIRMAR]'}
        </p>
      </header>

      {/* Filtros: foundation visual — las reglas reales vienen con la carta oficial. */}
      <div className="contenedor flex gap-2 py-[14px] lg:gap-3 lg:py-8">
        <span className="border-[1.5px] border-tinta bg-tinta px-3 py-[7px] text-[13px] font-bold tracking-[1px] text-hueso">
          TODOS
        </span>
        {['VEGGIE', 'PICANTES'].map((f) => (
          <span
            key={f}
            className="border-[1.5px] border-tinta px-3 py-[7px] text-[13px] font-bold tracking-[1px] opacity-55 lg:px-5 lg:py-3 lg:text-[15px]"
          >
            {f}
          </span>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="contenedor grid grid-cols-2 gap-[14px] pt-1 pb-[30px] lg:grid-cols-4 lg:gap-[22px] lg:pb-20">
          {items.map((m, i) => (
            <Link
              key={m.slug}
              href={`/producto/${m.slug}`}
              className="bg-papel-claro p-[10px] transition-transform duration-150 active:translate-x-[2px] active:translate-y-[2px] lg:p-[18px] lg:shadow-[7px_8px_0_rgba(26,23,18,.18)] lg:hover:-translate-y-1 lg:hover:rotate-0"
              style={{
                boxShadow: sombraDura(4, 5, 'rgba(26,23,18,.18)'),
                transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)`,
              }}
            >
              <ImageSlot
                imagen={m.imagen}
                className="h-24 w-full lg:h-[190px]"
                sizes="(min-width: 1024px) 300px, 160px"
              />
              <span className="mt-2 block min-h-8 text-[17px] leading-none font-extrabold uppercase lg:mt-3 lg:min-h-[52px] lg:text-[24px]">
                {m.nombre}
              </span>
              <span className="mt-[6px] flex items-center justify-between">
                <Precio precio={m.precio} className="text-[16px] lg:text-[22px]" />
                <span className="bg-tinta px-[9px] py-[6px] text-[11px] font-extrabold tracking-[1px] text-mostaza lg:px-[14px] lg:py-[9px] lg:text-[13px]">
                  VER →
                </span>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="contenedor my-4 border-2 border-dashed border-[rgba(26,23,18,.35)] p-[18px] text-center lg:my-10 lg:py-20">
          <p className="text-[20px] font-extrabold text-metal-oscuro uppercase lg:text-[36px]">
            {categoria.nombre}
          </p>
          <p className="mt-1 text-[13px] text-metal-oscuro lg:mt-3 lg:text-[16px]">
            productos y precios [PENDIENTE DE CONFIRMAR]
          </p>
        </div>
      )}
    </Superficie>
  )
}
