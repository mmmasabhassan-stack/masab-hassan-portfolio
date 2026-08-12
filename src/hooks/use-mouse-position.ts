'use client'

import { useEffect, useState } from 'react'

export type MousePosition = { x: number; y: number }

/** Client mouse position; gated to fine pointers. */
export function useMousePosition(enabled = true) {
  const [pos, setPos] = useState<MousePosition>({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return

    setActive(true)
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled])

  return { ...pos, active }
}
