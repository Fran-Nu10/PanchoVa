import { localProvider } from './local'
import type { DataProvider, Precio, Recargo } from './types'

/**
 * Punto único por el que la UI pide datos.
 *
 * Hoy resuelve contra archivos locales. Cuando exista backend se cambia esta
 * línea y nada más: ningún componente conoce la fuente.
 */
export const data: DataProvider = localProvider

export * from './types'
export { MAXIMO_GUSTOS } from './local'

/** Lo que se muestra mientras no haya precio confirmado. Regla dura #1. */
export const PRECIO_PENDIENTE = '$---'
export const RECARGO_PENDIENTE = '+$--'

export function formatPrecio(precio: Precio): string {
  if (precio.estado === 'pendiente') return PRECIO_PENDIENTE
  return new Intl.NumberFormat('es-UY', {
    style: 'currency',
    currency: precio.moneda,
    maximumFractionDigits: 0,
  }).format(precio.valor)
}

export function formatRecargo(recargo: Recargo): string {
  return recargo.estado === 'pendiente' ? RECARGO_PENDIENTE : ''
}
