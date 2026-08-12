'use client'

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type TiltCardProps = {
  children: ReactNode
  className?: string
}

/** 3D tilt + reflection sheen + gold/violet glow border. */
export function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 280, damping: 28 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 280, damping: 28 })
  const sheenX = useTransform(x, [-0.5, 0.5], [20, 80])
  const sheenY = useTransform(y, [-0.5, 0.5], [20, 80])
  const sheen = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.22), transparent 45%)`
  const [pointerFine, setPointerFine] = useState(false)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setPointerFine(mq.matches)
    const handler = () => setPointerFine(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const handleMove = (e: React.MouseEvent) => {
    if (!pointerFine) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    setHover(false)
  }

  const handlers = pointerFine
    ? { onMouseMove: handleMove, onMouseLeave: handleLeave, onMouseEnter: () => setHover(true) }
    : {}

  return (
    <motion.div
      ref={ref}
      {...handlers}
      data-cursor="hover"
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={cn(
        'relative transition-[box-shadow] duration-300',
        hover &&
          'shadow-[0_0_40px_color-mix(in_srgb,var(--gold)_18%,transparent),0_0_80px_color-mix(in_srgb,var(--violet)_12%,transparent)]',
        className,
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute -inset-px z-20 rounded-[1.5rem] opacity-0 transition duration-500',
          hover && 'opacity-100',
        )}
        style={{
          background:
            'linear-gradient(135deg, color-mix(in srgb, var(--gold) 55%, transparent), transparent 40%, color-mix(in srgb, var(--violet) 45%, transparent))',
          padding: 1,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      {pointerFine && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[1.5rem] mix-blend-overlay"
          style={{
            background: sheen,
            opacity: hover ? 0.75 : 0,
          }}
        />
      )}
      {children}
    </motion.div>
  )
}
