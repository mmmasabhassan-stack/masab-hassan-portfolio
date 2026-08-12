'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { useMouseParallax } from '@/hooks/use-mouse-parallax'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import type { MotionValue } from 'framer-motion'

type MouseContextValue = {
  x: MotionValue<number>
  y: MotionValue<number>
}

const MouseContext = createContext<MouseContextValue | null>(null)

export function MouseTracker({ children, strength = 16 }: { children: ReactNode; strength?: number }) {
  const reduceMotion = useReducedMotion()
  const values = useMouseParallax(strength, !reduceMotion)
  return <MouseContext.Provider value={values}>{children}</MouseContext.Provider>
}

export function useMouseTracker() {
  const ctx = useContext(MouseContext)
  if (!ctx) throw new Error('useMouseTracker must be used within MouseTracker')
  return ctx
}
