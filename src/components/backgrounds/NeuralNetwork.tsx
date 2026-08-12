'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Props = { className?: string; opacity?: number }

type Node = { x: number; y: number; vx: number; vy: number; r: number }

/**
 * Neural network canvas — gold nodes, violet links, scan line.
 * Pauses when tab hidden; mobile-capped.
 */
export function NeuralNetwork({ className, opacity = 0.55 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduceMotion) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let raf = 0
    let running = true
    let scanY = 0
    let w = 0
    let h = 0
    let dpr = 1

    const isMobile = window.matchMedia('(max-width: 767px)').matches
    const nodeCount = isMobile ? 10 : 22

    const nodes: Node[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0002,
      vy: (Math.random() - 0.5) * 0.0002,
      r: 1 + Math.random() * 1.4,
    }))

    const gold = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--gold').trim() || '#f6c343'
    const violet = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--violet').trim() || '#7c3aed'

    const hexToRgba = (hex: string, a: number) => {
      const h = hex.replace('#', '')
      const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
      const n = parseInt(full, 16)
      const r = (n >> 16) & 255
      const g = (n >> 8) & 255
      const b = n & 255
      return `rgba(${r},${g},${b},${a})`
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = parent.clientWidth
      h = parent.clientHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      const gHex = gold()
      const vHex = violet()

      const wash = ctx.createRadialGradient(w * 0.5, h * 0.2, 0, w * 0.5, h * 0.2, Math.max(w, h) * 0.7)
      wash.addColorStop(0, hexToRgba(gHex, 0.05))
      wash.addColorStop(0.5, hexToRgba(vHex, 0.04))
      wash.addColorStop(1, 'transparent')
      ctx.fillStyle = wash
      ctx.fillRect(0, 0, w, h)

      nodes.forEach((n) => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > 1) n.vx *= -1
        if (n.y < 0 || n.y > 1) n.vy *= -1
      })

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = (a.x - b.x) * w
          const dy = (a.y - b.y) * h
          const dist = Math.hypot(dx, dy)
          if (dist < 150) {
            ctx.strokeStyle = hexToRgba(vHex, 0.2 * (1 - dist / 150))
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x * w, a.y * h)
            ctx.lineTo(b.x * w, b.y * h)
            ctx.stroke()
          }
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = hexToRgba(gHex, 0.75)
        ctx.shadowColor = hexToRgba(gHex, 0.5)
        ctx.shadowBlur = 6
        ctx.beginPath()
        ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })

      scanY = (scanY + 0.4) % h
      const scan = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24)
      scan.addColorStop(0, 'transparent')
      scan.addColorStop(0.5, hexToRgba(vHex, 0.1))
      scan.addColorStop(1, 'transparent')
      ctx.fillStyle = scan
      ctx.fillRect(0, scanY - 24, w, 48)
      ctx.strokeStyle = hexToRgba(gHex, 0.2)
      ctx.beginPath()
      ctx.moveTo(0, scanY)
      ctx.lineTo(w, scanY)
      ctx.stroke()

      raf = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else {
        running = true
        raf = requestAnimationFrame(draw)
      }
    }

    resize()
    draw()
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduceMotion])

  if (reduceMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      style={{ opacity }}
    />
  )
}
