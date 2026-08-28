'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export interface LineaPedido {
  readonly nombre: string
  /** Configuración elegida, en texto: `gusto 01 · gusto 03`, `merch · talle [PENDIENTE]`. */
  readonly detalle: string
  readonly qty: number
}

export type Fulfillment = 'retiro' | 'delivery'

interface CartValue {
  readonly lineas: readonly LineaPedido[]
  readonly cantidad: number
  /** Feedback del CTA grande: se enciende 900ms después de agregar. */
  readonly added: boolean
  agregar(nombre: string, detalle: string): void
  incrementar(index: number): void
  decrementar(index: number): void
  contiene(nombre: string): boolean
  vaciar(): void
  readonly fulfillment: Fulfillment
  setFulfillment(f: Fulfillment): void
  readonly cartOpen: boolean
  setCartOpen(open: boolean): void
  readonly menuOpen: boolean
  setMenuOpen(open: boolean): void
}

const CartContext = createContext<CartValue | null>(null)

/**
 * Un solo pedido para todo el sitio: la comida y el merch de PANCHOVA STORE
 * comparten estas líneas. No hay un carrito paralelo para merch.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [lineas, setLineas] = useState<readonly LineaPedido[]>([])
  const [added, setAdded] = useState(false)
  const [fulfillment, setFulfillment] = useState<Fulfillment>('retiro')
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (addedTimer.current) clearTimeout(addedTimer.current) }, [])

  const agregar = useCallback((nombre: string, detalle: string) => {
    // Feedback funcional inmediato: la línea entra en el mismo frame del tap.
    setLineas((prev) => {
      const i = prev.findIndex((l) => l.nombre === nombre && l.detalle === detalle)
      if (i < 0) return [...prev, { nombre, detalle, qty: 1 }]
      return prev.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l))
    })
    setAdded(true)
    if (addedTimer.current) clearTimeout(addedTimer.current)
    addedTimer.current = setTimeout(() => setAdded(false), 900)
  }, [])

  const incrementar = useCallback((index: number) => {
    setLineas((prev) => prev.map((l, j) => (j === index ? { ...l, qty: l.qty + 1 } : l)))
  }, [])

  /** Al llegar a 0 la línea desaparece — es la única forma de eliminar. */
  const decrementar = useCallback((index: number) => {
    setLineas((prev) =>
      prev.map((l, j) => (j === index ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0),
    )
  }, [])

  const vaciar = useCallback(() => setLineas([]), [])

  const cantidad = useMemo(() => lineas.reduce((a, l) => a + l.qty, 0), [lineas])

  const contiene = useCallback(
    (nombre: string) => lineas.some((l) => l.nombre === nombre),
    [lineas],
  )

  const value = useMemo<CartValue>(
    () => ({
      lineas,
      cantidad,
      added,
      agregar,
      incrementar,
      decrementar,
      contiene,
      vaciar,
      fulfillment,
      setFulfillment,
      cartOpen,
      setCartOpen,
      menuOpen,
      setMenuOpen,
    }),
    [lineas, cantidad, added, agregar, incrementar, decrementar, contiene, vaciar, fulfillment, cartOpen, menuOpen],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
