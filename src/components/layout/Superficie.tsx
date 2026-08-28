import type { ReactNode } from 'react'

/**
 * Región de scroll de una superficie, con el fade de entrada.
 *
 * En mobile es el contenedor que scrollea dentro del marco. En desktop se
 * disuelve: scrollea la página, así que deja de ser flex-item y de tener
 * overflow propio (si no, se rompen los elementos `sticky` de adentro).
 *
 * Las transiciones entre superficies son un fade corto: nunca un corte en
 * blanco ni una navegación de página genérica.
 */
export function Superficie({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`sin-scrollbar anim-fade-in min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:min-h-0 lg:flex-none lg:overflow-visible ${className}`}
    >
      {children}
    </div>
  )
}
