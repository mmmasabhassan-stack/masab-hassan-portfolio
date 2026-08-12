'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Props = {
  className?: string
  opacity?: number
  size?: number
  fade?: boolean
}

/** Cyber grid with subtle drift. */
export function GridBackground({ className, opacity = 0.055, size = 64, fade = true }: Props) {
  const reduceMotion = useReducedMotion()

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <motion.div
        className="absolute inset-[-10%]"
        animate={reduceMotion ? undefined : { x: [0, 12, 0], y: [0, -8, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{
          opacity,
          backgroundImage: `
            linear-gradient(color-mix(in srgb, var(--gold) 60%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, var(--gold) 60%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: `${size}px ${size}px`,
          maskImage: fade
            ? 'radial-gradient(ellipse 75% 55% at 50% 35%, black, transparent 75%)'
            : undefined,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity: opacity * 0.65,
          backgroundImage: `
            linear-gradient(color-mix(in srgb, var(--violet) 45%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, var(--violet) 45%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: `${size * 2}px ${size * 2}px`,
          maskImage: fade
            ? 'radial-gradient(ellipse 55% 50% at 75% 70%, black, transparent 70%)'
            : undefined,
        }}
      />
    </div>
  )
}

export const Grid = GridBackground
export const GridOverlay = GridBackground
