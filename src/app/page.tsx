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
import { StoreDrop } from '@/components/store/StoreDrop'

/**
 * Home flagship — 15 secciones.
 *
 * No es un catálogo: es una experiencia editorial de comercio. El ritmo cambia
 * cada una o dos pantallas (tira, carrusel, producto monumental, lista,
 * ticket, bloque de color, campaña gráfica, interacción) y el producto nunca
 * desaparece de vista — el usuario no debería olvidar que puede comprar.
 *
 * PANCHOLAB es la interacción insignia (S5 y S12), no todo el sitio.
 *
 * El orden es el mismo en 390 y 1440; lo que cambia es la composición de cada
 * sección y dos agrupamientos que sólo existen en desktop:
 *
 *  - el bloque interactivo comparte fila con bebidas/postres (58% / 42%);
 *  - el teaser de Store se reemplaza por el drop completo.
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

      {/* En desktop estas dos secciones se leen juntas; en mobile van una tras otra. */}
      <div className="lg:flex lg:items-stretch">
        <SegundoInteractivo />
        <PostresBebidas />
      </div>

      <StoreTeaser />
      <MundoPanchoVa />

      {/* La home desktop despliega la Store entera; en mobile queda el teaser. */}
      <div className="hidden lg:block">
        <StoreDrop />
      </div>

      <Fulfillment />
      <FooterPoster />
    </Superficie>
  )
}
