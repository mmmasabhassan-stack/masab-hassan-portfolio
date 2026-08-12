'use client'

import { cn } from '@/lib/utils'

type GlowProps = {
  className?: string
  color?: string
  size?: number
}

export function Glow({ className, color, size = 400 }: GlowProps) {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute rounded-full blur-[100px]', className)}
      style={{ width: size, height: size, background: color ?? 'var(--gold-soft)' }}
    />
  )
}
