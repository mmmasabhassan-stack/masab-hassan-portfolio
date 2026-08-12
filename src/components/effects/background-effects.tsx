'use client'

import dynamic from 'next/dynamic'
import { AuroraBackground } from '@/components/backgrounds/AuroraBackground'
import { GridBackground } from '@/components/backgrounds/GridBackground'
import { NoiseLayer } from '@/components/backgrounds/NoiseLayer'
import { ParticleField } from '@/components/backgrounds/ParticleField'
import { Spotlight } from '@/components/backgrounds/Spotlight'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const NeuralNetwork = dynamic(
  () => import('@/components/backgrounds/NeuralNetwork').then((m) => m.NeuralNetwork),
  { ssr: false },
)

/** Global void + gold/violet atmosphere stack. */
export function BackgroundEffects() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#fafafa] dark:bg-[#050505]" />
      <AuroraBackground intensity="soft" />
      <GridBackground opacity={0.04} size={72} />
      {!reduceMotion && <NeuralNetwork opacity={0.35} />}
      <ParticleField count={14} />
      <NoiseLayer opacity={0.03} />
      <Spotlight size={480} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-background)_100%)] opacity-45 dark:opacity-70" />
    </div>
  )
}
