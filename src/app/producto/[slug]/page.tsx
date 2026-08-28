import { notFound } from 'next/navigation'
import { data } from '@/lib/data'
import { FichaProducto } from '@/components/producto/FichaProducto'

export function generateStaticParams() {
  return data.getProductos().map((p) => ({ slug: p.slug }))
}

export default async function ProductoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const producto = data.getProducto(slug)
  if (!producto) notFound()

  return <FichaProducto producto={producto} relacionados={data.getRelacionados(slug)} />
}
