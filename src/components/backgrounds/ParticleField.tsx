'use client'

import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Props = { className?: string; count?: number }

/** Dense gold + violet particle field. */
export function ParticleField({ className, count }: Props) {
  const reduceMotion = useReducedMotion()
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const n = count ?? (mobile ? 12 : 28)
  const dots = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 97}%`,
        top: `${(i * 29 + 11) % 93}%`,
        size: 1 + (i % 3),
        duration: 4.5 + (i % 6),
        delay: (i % 8) * 0.3,
        violet: i % 3 === 0,
      })),
    [n],
  )

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            backgroundColor: d.violet
              ? 'color-mix(in srgb, var(--violet) 75%, transparent)'
              : 'color-mix(in srgb, var(--gold) 80%, transparent)',
            boxShadow: d.violet
              ? '0 0 8px color-mix(in srgb, var(--violet) 45%, transparent)'
              : '0 0 8px color-mix(in srgb, var(--gold) 50%, transparent)',
          }}
          animate={
            reduceMotion
              ? { opacity: 0.35 }
              : { y: [0, -20, 0], opacity: [0.15, 0.75, 0.15] }
          }
          transition={{
            duration: d.duration,
            repeat: Infinity,
            delay: d.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export const Particles = ParticleField
export const FloatingParticles = ParticleField
