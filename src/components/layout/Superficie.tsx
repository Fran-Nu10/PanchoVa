import type { ReactNode } from 'react'

/**
 * Región de scroll de una superficie, con el fade de entrada.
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
      className={`sin-scrollbar anim-fade-in min-h-0 flex-1 overflow-x-hidden overflow-y-auto ${className}`}
    >
      {children}
    </div>
  )
}
