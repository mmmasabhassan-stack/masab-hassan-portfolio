'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type MagneticButtonProps = {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  type?: 'button' | 'submit'
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 20 })
  const springY = useSpring(y, { stiffness: 300, damping: 20 })
  const [pointerFine, setPointerFine] = useState(false)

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
    x.set((e.clientX - rect.left - rect.width / 2) * 0.15)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.15)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const inner = (
    <motion.div
      style={{ x: springX, y: springY }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-shadow',
        className,
      )}
    >
      {children}
    </motion.div>
  )

  const handlers = pointerFine ? { onMouseMove: handleMove, onMouseLeave: handleLeave } : {}

  if (href) {
    return (
      <div ref={ref} {...handlers} className="inline-block" data-magnetic data-cursor="button">
        <a href={href} data-cursor="button">
          {inner}
        </a>
      </div>
    )
  }

  return (
    <div ref={ref} {...handlers} className="inline-block" data-magnetic data-cursor="button">
      <button type={type} onClick={onClick} className="border-0 bg-transparent p-0" data-cursor="button">
        {inner}
      </button>
    </div>
  )
}
