'use client'

import { Noise } from '@/components/backgrounds/Noise'

export function NoiseLayer({ opacity = 0.035 }: { opacity?: number }) {
  return <Noise opacity={opacity} />
}

export { Noise }
