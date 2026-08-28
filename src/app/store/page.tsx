import { Superficie } from '@/components/layout/Superficie'
import { StoreDrop } from '@/components/store/StoreDrop'

/**
 * /store — la Store como destino propio.
 *
 * Reusa exactamente la misma pieza que la home desktop embebe: una sola
 * definición del drop, dos lugares donde aparece.
 */
export default function StorePage() {
  return (
    <Superficie className="bg-negro text-hueso">
      <StoreDrop />
    </Superficie>
  )
}
