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
 *
 * Mobile: 500px con degradado vertical y el titular arriba. Desktop: 620px con
 * degradado horizontal, que deja la mitad derecha de la fachada limpia mientras
 * la gótica de 110px ocupa la izquierda.
 */
export function EditorialMarca() {
  const local = data.getLocales()[0]

  return (
    <section className="relative mt-[26px] h-[500px] overflow-hidden lg:mt-0 lg:h-[620px]">
      {local ? (
        <ImageSlot
          imagen={local.imagen}
          cubrir
          sizes="100vw"
          style={{ filter: 'contrast(1.08) saturate(1.02)' }}
        />
      ) : null}

      {/* Degradado vertical en mobile, horizontal en desktop. */}
      <span
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(13,11,8,.55), rgba(13,11,8,.15) 40%, rgba(13,11,8,.92) 88%)',
        }}
      />
      <span
        aria-hidden
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(13,11,8,.85), rgba(13,11,8,.2) 55%, rgba(13,11,8,.6))',
        }}
      />

      <div className="absolute top-[26px] left-[22px] text-hueso lg:top-[70px] lg:left-18">
        <p className="text-[12px] font-semibold tracking-[3px] text-metal lg:text-[14px] lg:tracking-[4px]">
          DESDE 2015 · PARQUE RODÓ
        </p>
        <Gotica className="mt-[6px] block text-[62px] leading-[.95] lg:mt-3 lg:text-[110px] lg:leading-[.92]">
          La peor
          <br />
          panchería
          <br />
          del Uruguay.
        </Gotica>
        <Manuscrito
          className="mt-[18px] hidden text-[26px] text-queso lg:block"
          style={{ transform: 'rotate(-2deg)' }}
        >
          y aún así, hacés fila.
        </Manuscrito>
      </div>

      <div className="absolute right-[22px] bottom-6 left-[22px] flex items-end justify-between text-hueso lg:right-15 lg:bottom-10 lg:left-auto">
        <Manuscrito
          className="text-[17px] text-queso lg:hidden"
          style={{ transform: 'rotate(-2deg)' }}
        >
          y aún así, hacés fila.
        </Manuscrito>
        <span
          className="bg-hueso px-[10px] py-[6px] text-[12px] font-extrabold tracking-[1.5px] text-tinta lg:px-[14px] lg:py-[9px] lg:text-[15px] lg:tracking-[2px] lg:shadow-[4px_4px_0_rgba(0,0,0,.4)]"
          style={{ transform: 'rotate(3deg)' }}
        >
          #QUEPANCHESBIEN
        </span>
      </div>
    </section>
  )
}

/**
 * S13.5 · Teaser de la Store — la puerta al universo merch desde la home.
 *
 * Sólo mobile: a 1440 la home despliega el drop completo (ver `StoreDrop`), que
 * es lo que pide el handoff desktop.
 */
export function StoreTeaser() {
  return (
    <Link
      href="/store"
      className="relative mb-[26px] block overflow-hidden bg-negro text-hueso lg:hidden"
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
 *
 * Mobile: dos columnas y stickers. Desktop: mosaico `1.4fr 1fr 1fr` en dos filas
 * de 220px con dos celdas más — equipo y la tarjeta mostaza de sorteos — que en
 * 390 no entran sin apretar la composición.
 *
 * El conteo de seguidores es dato público observado de @panchova_uy.
 */
export function MundoPanchoVa() {
  return (
    <section className="contenedor pt-[6px] pb-[30px] lg:pt-16 lg:pb-[70px]">
      <Manuscrito
        className="block text-[15px] text-salsa lg:text-[18px]"
        style={{ transform: 'rotate(-1deg)' }}
      >
        esto no es una cadena
      </Manuscrito>
      <h2 className="text-[36px] leading-[.95] font-extrabold uppercase lg:mt-1 lg:text-[56px] lg:leading-none">
        Mundo Pancho Va!
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:mt-[30px] lg:grid-cols-[1.4fr_1fr_1fr] lg:grid-rows-[220px_220px] lg:gap-[18px]">
        <ImageSlot
          imagen={{
            src: '/assets/publico/poster-local.jpg',
            origen: 'publico-provisional',
            descripcion: 'Cartelería del local',
          }}
          sizes="(min-width: 1024px) 520px, 170px"
          className="h-[190px] border-[6px] border-[#F6F0E2] lg:row-span-2 lg:h-auto lg:border-[10px]"
          style={{ boxShadow: sombraDura(4, 5, 'rgba(26,23,18,.2)'), transform: 'rotate(-1.5deg)' }}
        />

        {/* `lg:contents` disuelve esta columna en desktop y sus hijos entran al mosaico. */}
        <div className="flex flex-col gap-3 lg:contents">
          <div
            className="flex flex-1 flex-col justify-between bg-negro p-3 text-hueso lg:p-5"
            style={{ transform: 'rotate(1deg)', boxShadow: sombraDura(6, 7, 'rgba(26,23,18,.2)') }}
          >
            <Gotica className="text-[20px] lg:text-[28px]">@panchova_uy</Gotica>
            <div>
              <p className="text-[26px] font-extrabold lg:text-[44px]">42,1K</p>
              <p className="text-[11px] tracking-[1.5px] text-metal lg:text-[13px] lg:tracking-[2px]">
                PANCHABASEROS<span className="hidden lg:inline"> · 1.627 POSTS</span>
              </p>
            </div>
          </div>

          <div className="relative h-[84px] lg:h-auto">
            <ImageSlot
              imagen={{ src: null, origen: 'pendiente', descripcion: 'Memes · material IG' }}
              cubrir
              className="text-tinta lg:text-hueso"
            />
          </div>
        </div>

        {/* Dos celdas exclusivas de desktop: hay ancho para que la marca respire. */}
        <div className="relative hidden lg:block">
          <ImageSlot
            imagen={{ src: null, origen: 'pendiente', descripcion: 'Equipo · pancheros' }}
            cubrir
            className="text-tinta"
          />
        </div>
        <div
          className="hidden flex-col justify-between bg-mostaza p-5 text-tinta lg:flex"
          style={{ transform: 'rotate(-.6deg)', boxShadow: sombraDura(6, 7, 'rgba(26,23,18,.2)') }}
        >
          <Manuscrito className="text-[22px]" style={{ transform: 'rotate(-2deg)' }}>
            sorteos · eventos · gifts panchabaseros
          </Manuscrito>
          <p className="text-[15px] font-extrabold tracking-[2px]">SEGUINOS →</p>
        </div>
      </div>

      <div className="mt-[14px] flex flex-wrap gap-[10px] lg:hidden">
        <Sticker rotacion={-3}>#lapeorpancheríadeluruguay</Sticker>
        <Sticker fondo="#EFE7D6" rotacion={2}>
          sorteos · eventos · gifts
        </Sticker>
      </div>
    </section>
  )
}

/**
 * Cierre: el footer es el final de un póster, no el pie de una plantilla.
 * En desktop el lockup crece a 130px y los dos stickers se abren a los costados.
 */
export function FooterPoster() {
  return (
    <footer className="contenedor relative overflow-hidden bg-negro pt-9 pb-[30px] text-center text-hueso lg:pt-[70px] lg:pb-[50px]">
      <p className="text-[10px] tracking-[5px] text-metal lg:text-[13px] lg:tracking-[7px]">
        QUE PANCHES BIEN
      </p>
      <Gotica className="mt-1 block text-[66px] leading-none lg:mt-2 lg:text-[130px]">
        Pancho va!
      </Gotica>
      <div className="mt-1 flex items-center justify-center gap-[10px] lg:mt-2 lg:gap-[14px]">
        <span className="h-px w-10 bg-metal lg:w-[70px]" />
        <span className="text-[10px] tracking-[5px] text-metal lg:text-[13px] lg:tracking-[7px]">
          DIE HUNGERKILLER
        </span>
        <span className="h-px w-10 bg-metal lg:w-[70px]" />
      </div>

      <nav className="mt-[22px] flex flex-wrap justify-center gap-5 text-[14px] font-bold tracking-[1.5px] lg:mt-[34px] lg:gap-[34px] lg:text-[15px] lg:tracking-[2px]">
        <Link href="/carta" className="text-hueso hover:text-mostaza">
          CARTA
        </Link>
        <Link href="/arma-el-tuyo" className="text-hueso hover:text-mostaza">
          ARMÁ EL TUYO
        </Link>
        <Link href="/carta/combos" className="hidden text-hueso hover:text-mostaza lg:inline">
          COMBOS
        </Link>
        <Link href="/store" className="hidden text-hueso hover:text-mostaza lg:inline">
          STORE
        </Link>
        <Link href="/locales" className="text-hueso hover:text-mostaza">
          LOCALES
        </Link>
      </nav>

      <p className="mt-5 text-[12px] leading-[1.6] text-metal-oscuro lg:mt-[26px] lg:text-[13px] lg:leading-[1.7]">
        Bvr. España 2140 bis · Montevideo · @panchova_uy
        <span className="hidden lg:inline"> · Lun–Jue y Dom 12 a 00 hs · Vie y Sáb 12 a 01 hs</span>
        <br />
        <span className="lg:hidden">
          Lun–Jue y Dom 12 a 00 hs · Vie y Sáb 12 a 01 hs
          <br />
        </span>
        términos<span className="hidden lg:inline">, condiciones</span> y datos fiscales
        [PENDIENTE DE CONFIRMAR]
      </p>

      <Sticker className="absolute right-[14px] bottom-[14px] text-[12px] lg:right-[26px] lg:bottom-[22px] lg:text-[14px]">
        hecho en Montevideo
      </Sticker>
      <Sticker
        fondo="#EFE7D6"
        rotacion={3}
        className="absolute bottom-[22px] left-[26px] hidden text-[14px] lg:block"
      >
        #lapeorpancheríadeluruguay
      </Sticker>
    </footer>
  )
}
