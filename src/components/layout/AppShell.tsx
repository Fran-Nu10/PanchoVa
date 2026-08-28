'use client'

import type { ReactNode } from 'react'
import { Header } from './Header'
import { MenuSheet } from './MenuSheet'
import { CartSheet } from './CartSheet'

/**
 * Marco de la aplicación.
 *
 * Mobile 390×844 es la fuente del diseño, no una reducción de desktop: en un
 * teléfono la app ocupa el viewport completo. A partir de 430px se contiene en
 * una columna de 390 centrada sobre el fondo oscuro — el desktop 1440 tiene su
 * propia composición y no es este layout ensanchado.
 *
 * El header no scrollea y el contenido tiene su propia región de scroll: eso es
 * lo que permite anclar la barra de precio al pie en producto y configurador.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center">
      <div
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-papel text-tinta sm:my-6 sm:h-[844px] sm:max-w-[390px]"
        style={{ boxShadow: '0 30px 80px rgba(0,0,0,.6)' }}
      >
        <Header />
        {/*
          `main` no scrollea: cada superficie define su propia región de scroll.
          Así producto y configurador pueden anclar la barra de precio al pie
          del marco en vez de dejarla al final de un scroll largo.
        */}
        <main className="relative flex min-h-0 flex-1 flex-col">{children}</main>
        <MenuSheet />
        <CartSheet />
      </div>
    </div>
  )
}
