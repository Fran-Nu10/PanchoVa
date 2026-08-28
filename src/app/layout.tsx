import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Permanent_Marker, Pirata_One } from 'next/font/google'
import { CartProvider } from '@/lib/cart/CartContext'
import { AppShell } from '@/components/layout/AppShell'
import './globals.css'

/*
 * Pirata One y Permanent Marker son STAND-INS.
 * La gótica real de la marca y la cartelería manuscrita fotografiada todavía no
 * existen como asset. El sistema está pensado para reemplazarlas sin rediseñar
 * ningún componente: mismo rol, mismo tamaño, mismo peso visual.
 */
const pirata = Pirata_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pirata',
  display: 'swap',
})

const marker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-marker-face',
  display: 'swap',
})

const barlow = Barlow_Condensed({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pancho Va! — Que panches bien',
  description:
    'Panchería en Montevideo desde 2015. Armá tu pancho entre miles de combinaciones.',
}

export const viewport: Viewport = {
  themeColor: '#0D0B08',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${pirata.variable} ${marker.variable} ${barlow.variable}`}>
      <body>
        <CartProvider>
          <AppShell>{children}</AppShell>
        </CartProvider>
      </body>
    </html>
  )
}
