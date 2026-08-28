'use client'

import { useCallback, useMemo, useState } from 'react'
import { data } from '@/lib/data'

/**
 * Reglas del configurador.
 *
 * El máximo, el estado AGOTADO y la atenuación al llegar al máximo son reglas
 * de producto, no estilo: viven acá como lógica real, no como una clase CSS.
 */
export function useConfigurador() {
  const grupoGustos = data.getGrupoGustos()
  const grupoExtras = data.getGrupoExtras()
  const bases = data.getBases()
  const maximo = grupoGustos.maximo

  const [gustos, setGustos] = useState<readonly string[]>([])
  const [extras, setExtras] = useState<readonly string[]>([])
  const [base, setBase] = useState<string>(bases[0]?.nombre ?? 'CLÁSICA')
  const [qty, setQty] = useState(1)

  const alMaximo = gustos.length >= maximo

  /** Tocar un gusto ya elegido lo deselecciona. Al máximo, el resto no responde. */
  const toggleGusto = useCallback(
    (id: string) => {
      const opcion = grupoGustos.opciones.find((o) => o.id === id)
      if (!opcion?.disponible) return
      setGustos((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id)
        if (prev.length >= maximo) return prev
        return [...prev, id]
      })
    },
    [grupoGustos.opciones, maximo],
  )

  const toggleExtra = useCallback((id: string) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const reset = useCallback(() => {
    setGustos([])
    setExtras([])
    setQty(1)
  }, [])

  /** Lo que se guarda como detalle de la línea del pedido. */
  const detalle = useMemo(
    () =>
      gustos.length
        ? gustos.map((id) => `gusto 0${id.slice(1)}`).join(' · ')
        : 'sin gustos',
    [gustos],
  )

  const contador = useMemo(
    () =>
      alMaximo
        ? { texto: `elegiste ${maximo} · tocá uno para cambiarlo`, color: '#6b6353' }
        : { texto: `elegí ${maximo} · te quedan ${maximo - gustos.length}`, color: '#B4341F' },
    [alMaximo, gustos.length, maximo],
  )

  const desglose = extras.length
    ? `base + ${extras.length} extra${extras.length > 1 ? 's' : ''}`
    : 'gustos incluidos'

  return {
    grupoGustos,
    grupoExtras,
    bases,
    maximo,
    gustos,
    extras,
    base,
    qty,
    alMaximo,
    contador,
    detalle,
    desglose,
    toggleGusto,
    toggleExtra,
    setBase,
    setQty,
    reset,
  }
}
