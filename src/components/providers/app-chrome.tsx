'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { type ReactNode } from 'react'
import { SmoothScroll } from '@/components/providers/smooth-scroll'
import { BackgroundEffects } from '@/components/effects/background-effects'
import { LoadingScreen } from '@/components/layout/loading-screen'

const Cursor = dynamic(() => import('@/components/cursor/Cursor').then((m) => m.Cursor), {
  ssr: false,
})

/**
 * Client-only chrome. Lenis smooth scroll runs everywhere; the loading screen,
 * custom cursor and animated backgrounds belong to the classic design at /classic.
 */
export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const classic = pathname?.startsWith('/classic') ?? false

  return (
    <SmoothScroll>
      {classic && <LoadingScreen />}
      {classic && <BackgroundEffects />}
      {classic && <Cursor />}
      {children}
    </SmoothScroll>
  )
}
