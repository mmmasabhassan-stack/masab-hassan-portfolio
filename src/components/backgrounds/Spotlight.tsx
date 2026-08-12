'use client'

import { motion, useMotionTemplate, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import { useMousePosition } from '@/hooks/use-mouse-position'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Props = { className?: string; size?: number }

/** Mouse-follow gold/violet spotlight. */
export function Spotlight({ className, size = 520 }: Props) {
  const reduceMotion = useReducedMotion()
  const { x, y, active } = useMousePosition(!reduceMotion)
  const sx = useSpring(0, { stiffness: 80, damping: 22, mass: 0.35 })
  const sy = useSpring(0, { stiffness: 80, damping: 22, mass: 0.35 })

  useEffect(() => {
    if (!active) return
    sx.set(x)
    sy.set(y)
  }, [x, y, active, sx, sy])

  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${sx}px ${sy}px, color-mix(in srgb, var(--gold) 12%, transparent), color-mix(in srgb, var(--violet) 6%, transparent) 35%, transparent 70%)`

  if (!active || reduceMotion) return null

  return (
    <motion.div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 mix-blend-screen', className)}
      style={{ background: bg }}
    />
  )
}
