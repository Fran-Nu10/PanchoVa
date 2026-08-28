import { Superficie } from '@/components/layout/Superficie'
import { Hero } from '@/components/home/Hero'
import {
  Categorias,
  CombosTicket,
  Destacados,
  Panchos,
  Pollo,
  PostresBebidas,
  Salchichas,
} from '@/components/home/SeccionesCatalogo'
import {
  Fulfillment,
  Papas,
  PancholabInsignia,
  SegundoInteractivo,
} from '@/components/home/SeccionesInteractivas'
import {
  EditorialMarca,
  FooterPoster,
  MundoPanchoVa,
  StoreTeaser,
} from '@/components/home/SeccionesMarca'

/**
 * Home flagship — 15 secciones.
 *
 * No es un catálogo: es una experiencia editorial de comercio. El ritmo cambia
 * cada una o dos pantallas (tira, carrusel, producto monumental, lista,
 * ticket, bloque de color, campaña gráfica, interacción) y el producto nunca
 * desaparece de vista — el usuario no debería olvidar que puede comprar.
 *
 * PANCHOLAB es la interacción insignia (S5 y S12), no todo el sitio.
 */
export default function HomePage() {
  return (
    <Superficie>
      <Hero />
      <Categorias />
      <Destacados />
      <PancholabInsignia />
      <Panchos />
      <EditorialMarca />
      <Salchichas />
      <CombosTicket />
      <Pollo />
      <Papas />
      <SegundoInteractivo />
      <PostresBebidas />
      <StoreTeaser />
      <MundoPanchoVa />
      <Fulfillment />
      <FooterPoster />
    </Superficie>
  )
}
