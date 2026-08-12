'use client'

import { useEffect, useRef } from 'react'

type Props = {
  getPos: () => { x: number; y: number }
}

/** Neon gold/violet trail particles following the cursor. */
export function CursorTrail({ getPos }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let running = true
    type P = { x: number; y: number; life: number; violet: boolean }
    const particles: P[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const tick = () => {
      if (!running) return
      const { x, y } = getPos()
      if (x || y) {
        particles.push({
          x,
          y,
          life: 1,
          violet: particles.length % 3 === 0,
        })
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life -= 0.035
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.fillStyle = p.violet
          ? `rgba(124,58,237,${p.life * 0.55})`
          : `rgba(246,195,67,${p.life * 0.6})`
        ctx.arc(p.x, p.y, 2.2 * p.life, 0, Math.PI * 2)
        ctx.fill()
      }
      if (particles.length > 60) particles.splice(0, particles.length - 60)
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [getPos])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9998] mix-blend-screen"
    />
  )
}
