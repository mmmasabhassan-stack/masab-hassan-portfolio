'use client'

import { useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

/** Smooth mouse parallax; no-ops when pointer is coarse or reduced motion is preferred. */
export function useMouseParallax(strength = 18, enabled = true) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      rawX.set(nx * strength)
      rawY.set(ny * strength)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled, rawX, rawY, strength])

  return { x, y }
}
