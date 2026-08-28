'use client'

import type { ReactNode } from 'react'
import { Header } from './Header'
import { MenuSheet } from './MenuSheet'
import { CartSheet } from './CartSheet'

/**
 * Marco de la aplicación — dos arquitecturas de scroll, no una estirada.
 *
 * **Mobile (<1024px)** es la fuente del diseño: un marco de alto de viewport que
 * no scrollea, con el header fijo arriba y regiones de scroll internas. Eso es
 * lo que permite anclar la barra de precio al pie del marco. En pantallas
 * anchas por debajo de `lg` el marco se contiene en una columna de 390.
 *
 * **Desktop (≥1024px)** es un documento largo normal: el header pasa a
 * `sticky`, el marco desaparece y el scroll vuelve a ser el de la página. El
 * handoff 1440 es una página larga con nav pegajosa, no un frame.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center lg:block">
      <div
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-papel text-tinta sm:my-6 sm:h-[844px] sm:max-w-[390px] lg:my-0 lg:block lg:h-auto lg:max-w-none lg:overflow-visible"
        style={{ boxShadow: '0 30px 80px rgba(0,0,0,.6)' }}
      >
        <Header />
        {/*
          En mobile `main` no scrollea: cada superficie define su región de
          scroll para poder anclar la barra de precio. En desktop se disuelve y
          scrollea la página.
        */}
        <main className="relative flex min-h-0 flex-1 flex-col lg:block lg:min-h-0">
          {children}
        </main>
        <MenuSheet />
        <CartSheet />
      </div>
    </div>
  )
}
