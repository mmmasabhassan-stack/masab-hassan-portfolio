'use client'

import dynamic from 'next/dynamic'
import { type ReactNode } from 'react'
import { SmoothScroll } from '@/components/providers/smooth-scroll'
import { BackgroundEffects } from '@/components/effects/background-effects'
import { LoadingScreen } from '@/components/layout/loading-screen'

const Cursor = dynamic(() => import('@/components/cursor/Cursor').then((m) => m.Cursor), {
  ssr: false,
})

/** Client-only chrome: Lenis, cursor, loading, backgrounds. */
export function AppChrome({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <BackgroundEffects />
      <Cursor />
      {children}
    </SmoothScroll>
  )
}
