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
 * nombre en fantasma, filtros y grilla de dos columnas. Lo que cambia es el
 * contenido, no la composición.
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
      <header className="relative overflow-hidden bg-negro px-[22px] pt-[22px] pb-5 text-hueso">
        <span
          aria-hidden
          className="absolute top-[-8px] right-[-20px] text-[98px] leading-none font-extrabold uppercase"
          style={{ color: 'transparent', WebkitTextStroke: '1px rgba(239,231,214,.12)' }}
        >
          {categoria.nombre}
        </span>
        <Link href="/carta" className="text-[13px] font-bold tracking-[1.5px] text-metal">
          ← LA CARTA
        </Link>
        <h1 className="relative mt-2 text-[44px] leading-none font-extrabold uppercase">
          {categoria.nombre}
        </h1>
        <p className="relative mt-1 text-[14px] text-metal">
          {items.length > 0
            ? `${items.length} producto${items.length > 1 ? 's' : ''} · precios [PENDIENTE]`
            : 'productos y precios [PENDIENTE DE CONFIRMAR]'}
        </p>
      </header>

      {/* Filtros: foundation visual — las reglas reales vienen con la carta oficial. */}
      <div className="flex gap-2 px-[22px] py-[14px]">
        <span className="border-[1.5px] border-tinta bg-tinta px-3 py-[7px] text-[13px] font-bold tracking-[1px] text-hueso">
          TODOS
        </span>
        {['VEGGIE', 'PICANTES'].map((f) => (
          <span
            key={f}
            className="border-[1.5px] border-tinta px-3 py-[7px] text-[13px] font-bold tracking-[1px] opacity-55"
          >
            {f}
          </span>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-[14px] px-[22px] pt-1 pb-[30px]">
          {items.map((m, i) => (
            <Link
              key={m.slug}
              href={`/producto/${m.slug}`}
              className="bg-papel-claro p-[10px] active:translate-x-[2px] active:translate-y-[2px]"
              style={{
                boxShadow: sombraDura(4, 5, 'rgba(26,23,18,.18)'),
                transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)`,
              }}
            >
              <ImageSlot imagen={m.imagen} className="h-24 w-full" sizes="160px" />
              <span className="mt-2 block min-h-8 text-[17px] leading-none font-extrabold uppercase">
                {m.nombre}
              </span>
              <span className="mt-[6px] flex items-center justify-between">
                <Precio precio={m.precio} className="text-[16px]" />
                <span className="bg-tinta px-[9px] py-[6px] text-[11px] font-extrabold tracking-[1px] text-mostaza">
                  VER →
                </span>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mx-[22px] my-4 border-2 border-dashed border-[rgba(26,23,18,.35)] p-[18px] text-center">
          <p className="text-[20px] font-extrabold text-metal-oscuro uppercase">
            {categoria.nombre}
          </p>
          <p className="mt-1 text-[13px] text-metal-oscuro">
            productos y precios [PENDIENTE DE CONFIRMAR]
          </p>
        </div>
      )}
    </Superficie>
  )
}
