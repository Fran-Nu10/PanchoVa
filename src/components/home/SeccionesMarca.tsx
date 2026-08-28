import Link from 'next/link'
import { data } from '@/lib/data'
import { ImageSlot } from '@/components/ui/ImageSlot'
import { Gotica, Manuscrito, Sticker, sombraDura } from '@/components/ui/primitivos'
import { Marquee } from '@/components/store/Marquee'

/**
 * S7 · Momento editorial de marca.
 *
 * Interrumpe el flujo comercial a propósito: acá no se vende nada. La fachada
 * real a sangre completa y el propio autodesprecio de la marca como titular —
 * `#lapeorpancheríadeluruguay` es uno de sus activos, no un detalle.
 */
export function EditorialMarca() {
  const local = data.getLocales()[0]

  return (
    <section className="relative mt-[26px] h-[500px] overflow-hidden">
      {local ? (
        <ImageSlot
          imagen={local.imagen}
          cubrir
          sizes="390px"
          style={{ filter: 'contrast(1.08) saturate(1.02)' }}
        />
      ) : null}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(13,11,8,.55), rgba(13,11,8,.15) 40%, rgba(13,11,8,.92) 88%)',
        }}
      />
      <div className="absolute top-[26px] left-[22px] text-hueso">
        <p className="text-[12px] font-semibold tracking-[3px] text-metal">
          DESDE 2015 · PARQUE RODÓ
        </p>
        <Gotica className="mt-[6px] block text-[62px] leading-[.95]">
          La peor
          <br />
          panchería
          <br />
          del Uruguay.
        </Gotica>
      </div>
      <div className="absolute right-[22px] bottom-6 left-[22px] flex items-end justify-between text-hueso">
        <Manuscrito className="text-[17px] text-queso" style={{ transform: 'rotate(-2deg)' }}>
          y aún así, hacés fila.
        </Manuscrito>
        <span
          className="bg-hueso px-[10px] py-[6px] text-[12px] font-extrabold tracking-[1.5px] text-tinta"
          style={{ transform: 'rotate(3deg)' }}
        >
          #QUEPANCHESBIEN
        </span>
      </div>
    </section>
  )
}

/** S13.5 · Teaser de la Store — la puerta al universo merch desde la home. */
export function StoreTeaser() {
  return (
    <Link
      href="/store"
      className="relative mb-[26px] block overflow-hidden bg-negro text-hueso"
    >
      <Marquee />
      <div className="relative px-[22px] pt-6 pb-7">
        <span
          aria-hidden
          className="pointer-events-none absolute top-[-4px] right-[-8px] text-[88px] font-extrabold"
          style={{ color: 'transparent', WebkitTextStroke: '1px rgba(242,166,29,.22)' }}
        >
          001
        </span>
        <p className="text-[11px] font-bold tracking-[3px] text-mostaza">NUEVO · DROP 001</p>
        <Gotica className="mt-1 block text-[46px] leading-none">Panchova Store</Gotica>
        <p className="mt-1 text-[14px] text-metal">remeras · buzos · gorras · stickers</p>
        <div className="mt-4 flex items-center gap-3">
          <span
            className="cta bg-mostaza px-[18px] py-[13px] text-[15px] font-extrabold tracking-[1.5px] text-black"
            style={{ boxShadow: '4px 4px 0 rgba(239,231,214,.25)' }}
          >
            SHOP THE DROP →
          </span>
          <Manuscrito className="text-[14px] text-queso" style={{ transform: 'rotate(-2deg)' }}>
            no todo se come.
          </Manuscrito>
        </div>
      </div>
    </Link>
  )
}

/**
 * S14 · Mundo Pancho Va! — la marca como comunidad, no como catálogo.
 * El conteo de seguidores es dato público observado de @panchova_uy.
 */
export function MundoPanchoVa() {
  return (
    <section className="px-[22px] pt-[6px] pb-[30px]">
      <Manuscrito className="block text-[15px] text-salsa" style={{ transform: 'rotate(-1deg)' }}>
        esto no es una cadena
      </Manuscrito>
      <h2 className="text-[36px] leading-[.95] font-extrabold uppercase">Mundo Pancho Va!</h2>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <ImageSlot
          imagen={{
            src: '/assets/publico/poster-local.jpg',
            origen: 'publico-provisional',
            descripcion: 'Cartelería del local',
          }}
          sizes="170px"
          className="h-[190px] border-[6px] border-[#F6F0E2]"
          style={{ boxShadow: sombraDura(4, 5, 'rgba(26,23,18,.2)'), transform: 'rotate(-1.5deg)' }}
        />
        <div className="flex flex-col gap-3">
          <div
            className="flex flex-1 flex-col justify-between bg-negro p-3 text-hueso"
            style={{ transform: 'rotate(1deg)', boxShadow: sombraDura(4, 5, 'rgba(26,23,18,.2)') }}
          >
            <Gotica className="text-[20px]">@panchova_uy</Gotica>
            <div>
              <p className="text-[26px] font-extrabold">42,1K</p>
              <p className="text-[11px] tracking-[1.5px] text-metal">PANCHABASEROS</p>
            </div>
          </div>
          <div className="relative h-[84px]">
            <ImageSlot
              imagen={{ src: null, origen: 'pendiente', descripcion: 'Memes · material IG' }}
              cubrir className="text-tinta"
            />
          </div>
        </div>
      </div>

      <div className="mt-[14px] flex flex-wrap gap-[10px]">
        <Sticker rotacion={-3}>#lapeorpancheríadeluruguay</Sticker>
        <Sticker fondo="#EFE7D6" rotacion={2}>
          sorteos · eventos · gifts
        </Sticker>
      </div>
    </section>
  )
}

/** Cierre: el footer es el final de un póster, no el pie de una plantilla. */
export function FooterPoster() {
  return (
    <footer className="relative overflow-hidden bg-negro px-[22px] pt-9 pb-[30px] text-center text-hueso">
      <p className="text-[10px] tracking-[5px] text-metal">QUE PANCHES BIEN</p>
      <Gotica className="mt-1 block text-[66px] leading-none">Pancho va!</Gotica>
      <div className="mt-1 flex items-center justify-center gap-[10px]">
        <span className="h-px w-10 bg-metal" />
        <span className="text-[10px] tracking-[5px] text-metal">DIE HUNGERKILLER</span>
        <span className="h-px w-10 bg-metal" />
      </div>

      <nav className="mt-[22px] flex justify-center gap-5 text-[14px] font-bold tracking-[1.5px]">
        <Link href="/carta" className="text-hueso hover:text-mostaza">
          CARTA
        </Link>
        <Link href="/arma-el-tuyo" className="text-hueso hover:text-mostaza">
          ARMÁ EL TUYO
        </Link>
        <Link href="/locales" className="text-hueso hover:text-mostaza">
          LOCALES
        </Link>
      </nav>

      <p className="mt-5 text-[12px] leading-[1.6] text-metal-oscuro">
        Bvr. España 2140 bis · Montevideo · @panchova_uy
        <br />
        Lun–Jue y Dom 12 a 00 hs · Vie y Sáb 12 a 01 hs
        <br />
        términos y datos fiscales [PENDIENTE DE CONFIRMAR]
      </p>

      <Sticker className="absolute right-[14px] bottom-[14px] text-[12px]">
        hecho en Montevideo
      </Sticker>
    </footer>
  )
}
