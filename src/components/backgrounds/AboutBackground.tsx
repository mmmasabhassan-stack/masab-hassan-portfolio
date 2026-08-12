'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { Particles } from '@/components/backgrounds/Particles'
import { Noise } from '@/components/backgrounds/Noise'

/** About atmosphere — gold top-left / royal bottom-right mesh. */
export function AboutBackground({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const lines = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        left: `${6 + i * 14}%`,
        top: `${10 + (i % 3) * 24}%`,
        width: 48 + i * 16,
        rotate: -14 + i * 6,
        delay: i * 0.35,
        gold: i % 2 === 0,
      })),
    [],
  )

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}>
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at top left, color-mix(in srgb, var(--gold) 12%, transparent), transparent 42%),
            radial-gradient(circle at bottom right, color-mix(in srgb, var(--violet) 12%, transparent), transparent 45%),
            transparent
          `,
        }}
      />

      {lines.map((line) => (
        <motion.span
          key={line.id}
          className="absolute h-px origin-left"
          style={{
            left: line.left,
            top: line.top,
            width: line.width,
            rotate: `${line.rotate}deg`,
            background: line.gold
              ? 'linear-gradient(90deg, color-mix(in srgb, var(--gold) 45%, transparent), transparent)'
              : 'linear-gradient(90deg, color-mix(in srgb, var(--violet) 40%, transparent), transparent)',
          }}
          animate={
            reduceMotion
              ? { opacity: 0.4 }
              : { opacity: [0.2, 0.65, 0.2], x: [0, 14, 0] }
          }
          transition={{ duration: 7 + line.id, repeat: Infinity, delay: line.delay, ease: 'easeInOut' }}
        />
      ))}

      <Particles count={16} />
      <Noise opacity={0.03} />
    </div>
  )
}
