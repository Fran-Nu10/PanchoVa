import type { Transition, Variants } from 'motion/react'

/**
 * Vocabulario de motion del sitio. Fuente única — no se define una curva ni un
 * easing nuevo por sección (decisión visual §7 del handoff).
 */

/** La curva. Todo lo que "aterriza" usa exactamente ésta. */
export const EASE_ATERRIZAJE = [0.2, 0.9, 0.3, 1.2] as const

export const DUR = {
  /** Entrada de un elemento que aterriza. */
  aterrizaje: 0.45,
  /** Bottom sheet (carrito, menú). */
  sheet: 0.3,
  /** Transición entre superficies. Nunca un corte en blanco. */
  fade: 0.25,
  /** Confirmación funcional de add-to-cart: por debajo de 100ms. */
  feedback: 0.09,
} as const

export const transicionAterrizaje: Transition = {
  duration: DUR.aterrizaje,
  ease: EASE_ATERRIZAJE,
}

/**
 * ATERRIZAJE — la constante de entrada:
 * y −120→0 · scale 1.14→1 · rotate −7°→0 · blur 8→0 · opacity 0→1.
 */
export const aterrizaje: Variants = {
  inicial: {
    y: -120,
    scale: 1.14,
    rotate: -7,
    filter: 'blur(8px)',
    opacity: 0,
  },
  final: {
    y: 0,
    scale: 1,
    rotate: 0,
    filter: 'blur(0px)',
    opacity: 1,
    transition: transicionAterrizaje,
  },
}

/** Entrada del carrito y del menú como hoja inferior. */
export const sheetUp: Variants = {
  inicial: { y: '100%' },
  final: { y: 0, transition: { duration: DUR.sheet, ease: [0.3, 0.8, 0.3, 1] } },
  salida: { y: '100%', transition: { duration: DUR.sheet, ease: [0.3, 0.8, 0.3, 1] } },
}

export const fade: Variants = {
  inicial: { opacity: 0 },
  final: { opacity: 1, transition: { duration: DUR.fade } },
  salida: { opacity: 0, transition: { duration: DUR.fade } },
}
