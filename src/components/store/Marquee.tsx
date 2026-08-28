const TEXTO = 'PANCHOVA STORE · OFFICIAL PANCHO GOODS · NO TODO SE COME · DROP 001 · '

/**
 * Cinta de marca en loop.
 *
 * El contenido va duplicado porque la animación desplaza -50%: así el bucle
 * cierra sin salto. Es decorativa — se detiene con `prefers-reduced-motion`.
 */
export function Marquee({ alto = 'py-2' }: { alto?: string }) {
  return (
    <div
      aria-hidden
      className={`overflow-hidden bg-mostaza whitespace-nowrap text-black ${alto}`}
    >
      <div className="anim-marquee inline-block text-[13px] font-extrabold tracking-[2.5px]">
        {TEXTO.repeat(2)}
      </div>
    </div>
  )
}
