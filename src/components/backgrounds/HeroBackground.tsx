'use client'

import { motion } from 'framer-motion'
import { AuroraBackground } from '@/components/backgrounds/AuroraBackground'
import { GridBackground } from '@/components/backgrounds/GridBackground'
import { NoiseLayer } from '@/components/backgrounds/NoiseLayer'
import { ParticleField } from '@/components/backgrounds/ParticleField'
import { Spotlight } from '@/components/backgrounds/Spotlight'
import { useMouseParallax } from '@/hooks/use-mouse-parallax'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import dynamic from 'next/dynamic'

const NeuralNetwork = dynamic(
  () => import('@/components/backgrounds/NeuralNetwork').then((m) => m.NeuralNetwork),
  { ssr: false },
)

export function HeroBackground() {
  const reduceMotion = useReducedMotion()
  const { x, y } = useMouseParallax(18, !reduceMotion)

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gold-light/15 dark:bg-[#050505]/90" />

      <motion.div className="absolute inset-0" style={{ x, y }}>
        <AuroraBackground intensity="medium" />
        <GridBackground opacity={0.06} size={56} />
        <ParticleField count={22} />
      </motion.div>

      {!reduceMotion && <NeuralNetwork opacity={0.4} className="opacity-60" />}

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 55% 45% at 70% 35%, color-mix(in srgb, var(--gold) 16%, transparent), transparent 55%),
            radial-gradient(ellipse 50% 50% at 15% 80%, color-mix(in srgb, var(--violet) 14%, transparent), transparent 50%)
          `,
        }}
      />

      <motion.div
        className="absolute left-[5%] right-[5%] top-[72%] h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, color-mix(in srgb, var(--gold) 50%, transparent), color-mix(in srgb, var(--violet) 35%, transparent), transparent)',
        }}
        animate={
          reduceMotion
            ? { opacity: 0.5 }
            : { opacity: [0.35, 0.8, 0.35], scaleX: [0.96, 1, 0.96] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Spotlight size={560} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,#fafafa_96%)] opacity-35 dark:bg-[radial-gradient(ellipse_at_center,transparent_28%,#050505_96%)] dark:opacity-75" />
      <NoiseLayer opacity={0.04} />
    </div>
  )
}
