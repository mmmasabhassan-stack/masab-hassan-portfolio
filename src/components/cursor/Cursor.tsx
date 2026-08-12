'use client'

import { useEffect, useRef, useState, createContext, useContext, type ReactNode } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { CursorTrail } from '@/components/cursor/CursorTrail'

export type CursorMode = 'default' | 'hover' | 'button' | 'link'

type CursorContextValue = {
  setMode: (mode: CursorMode) => void
  setMagnet: (target: DOMRect | null) => void
}

const CursorContext = createContext<CursorContextValue | null>(null)

export function useCursor() {
  return useContext(CursorContext)
}

function modeLabel(mode: CursorMode) {
  switch (mode) {
    case 'button':
      return '✦'
    case 'link':
      return '→'
    case 'hover':
      return '◉'
    default:
      return ''
  }
}

export function CursorProvider({ children }: { children?: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const magnetRef = useRef<DOMRect | null>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const burstRef = useRef<HTMLDivElement>(null)
  const trailPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduceMotion) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(fine.matches)
    update()
    fine.addEventListener('change', update)
    return () => fine.removeEventListener('change', update)
  }, [reduceMotion])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('cursor-custom')
      return
    }
    document.documentElement.classList.add('cursor-custom')
    return () => document.documentElement.classList.remove('cursor-custom')
  }, [enabled])

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return

    const ringX = gsap.quickTo(ringRef.current, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ringRef.current, 'y', { duration: 0.45, ease: 'power3.out' })
    const dotX = gsap.quickTo(dotRef.current, 'x', { duration: 0.15, ease: 'power3.out' })
    const dotY = gsap.quickTo(dotRef.current, 'y', { duration: 0.15, ease: 'power3.out' })

    const onMove = (e: MouseEvent) => {
      let tx = e.clientX
      let ty = e.clientY
      const magnet = magnetRef.current
      if (magnet) {
        const cx = magnet.left + magnet.width / 2
        const cy = magnet.top + magnet.height / 2
        const dx = cx - tx
        const dy = cy - ty
        const dist = Math.hypot(dx, dy)
        if (dist < 120) {
          const pull = (1 - dist / 120) * 0.45
          tx += dx * pull
          ty += dy * pull
        }
      }
      trailPos.current = { x: tx, y: ty }
      ringX(tx)
      ringY(ty)
      dotX(tx)
      dotY(ty)
    }

    const onDown = () => {
      if (!burstRef.current || !ringRef.current) return
      gsap.fromTo(
        ringRef.current,
        { scale: 1 },
        { scale: 0.7, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out' },
      )
      const bursts = burstRef.current.children
      gsap.set(bursts, { opacity: 1, scale: 0, x: 0, y: 0 })
      Array.from(bursts).forEach((el, i) => {
        const angle = (i / bursts.length) * Math.PI * 2
        gsap.to(el, {
          x: Math.cos(angle) * (28 + (i % 3) * 10),
          y: Math.sin(angle) * (28 + (i % 3) * 10),
          scale: 1,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
        })
      })
    }

    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest?.('[data-cursor], a, button') as HTMLElement | null
      if (!t) {
        setMode('default')
        magnetRef.current = null
        return
      }
      const magnetic = t.closest('[data-magnetic]') as HTMLElement | null
      magnetRef.current = magnetic ? magnetic.getBoundingClientRect() : null

      const explicit = t.getAttribute('data-cursor') || magnetic?.getAttribute('data-cursor')
      if (explicit === 'button' || explicit === 'link' || explicit === 'hover') {
        setMode(explicit)
        return
      }
      if (t.tagName === 'BUTTON' || t.closest('button')) {
        setMode('button')
        return
      }
      if (t.tagName === 'A' || t.closest('a')) {
        setMode('link')
        return
      }
      setMode('hover')
    }

    const onOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null
      if (!related || !related.closest?.('[data-cursor], a, button, [data-magnetic]')) {
        setMode('default')
        magnetRef.current = null
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled || !ringRef.current) return
    const scale = mode === 'button' ? 1.6 : mode === 'link' ? 1.35 : mode === 'hover' ? 1.25 : 1
    gsap.to(ringRef.current, {
      scale,
      borderColor:
        mode === 'button'
          ? 'var(--gold)'
          : mode === 'link'
            ? 'var(--violet)'
            : 'color-mix(in srgb, var(--gold) 70%, transparent)',
      duration: 0.25,
      ease: 'power2.out',
    })
  }, [mode, enabled])

  const ctx: CursorContextValue = {
    setMode,
    setMagnet: (rect) => {
      magnetRef.current = rect
    },
  }

  return (
    <CursorContext.Provider value={ctx}>
      {children}
      {enabled && (
        <>
          <CursorTrail getPos={() => trailPos.current} />
          <div className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference">
            <div
              ref={ringRef}
              className="absolute top-0 left-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/70"
              style={{ willChange: 'transform' }}
            >
              <span className="absolute inset-0 flex items-center justify-center text-[10px] text-gold">
                {modeLabel(mode)}
              </span>
              <div ref={burstRef} className="absolute inset-0">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      background: i % 2 === 0 ? 'var(--gold)' : 'var(--violet)',
                      opacity: 0,
                    }}
                  />
                ))}
              </div>
            </div>
            <div
              ref={dotRef}
              className="absolute top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_12px_var(--gold-glow)]"
              style={{ willChange: 'transform' }}
            />
          </div>
        </>
      )}
    </CursorContext.Provider>
  )
}

/** Standalone mount — no children wrap required. */
export function Cursor() {
  return <CursorProvider />
}
