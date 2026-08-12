'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Props = { className?: string; intensity?: 'soft' | 'medium' }

/** Gold + violet dual-mesh aurora. */
export function AuroraBackground({ className, intensity = 'medium' }: Props) {
  const reduceMotion = useReducedMotion()
  const g = intensity === 'soft' ? 0.14 : 0.22
  const v = intensity === 'soft' ? 0.12 : 0.18

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <motion.div
        className="absolute -top-[25%] left-[5%] h-[60%] w-[60%] rounded-full blur-[110px]"
        style={{ background: `color-mix(in srgb, var(--gold) ${g * 100}%, transparent)` }}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, 28, -14, 0], y: [0, -22, 16, 0], scale: [1, 1.08, 0.95, 1] }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[20%] -right-[12%] h-[55%] w-[50%] rounded-full blur-[100px]"
        style={{ background: `color-mix(in srgb, var(--violet) ${v * 100}%, transparent)` }}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, -24, 18, 0], y: [0, 26, -12, 0], scale: [1, 0.92, 1.06, 1] }
        }
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-[18%] left-[30%] h-[45%] w-[45%] rounded-full blur-[90px]"
        style={{ background: `color-mix(in srgb, var(--violet-deep) ${v * 70}%, transparent)` }}
        animate={reduceMotion ? undefined : { x: [0, 16, -20, 0], y: [0, -14, 10, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export const Aurora = AuroraBackground
