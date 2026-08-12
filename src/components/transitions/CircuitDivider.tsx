'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

export function CircuitDivider({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -20])
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.2, 1, 1, 0.2])

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y, opacity }}
      className={cn('relative flex h-28 items-center justify-center overflow-hidden sm:h-40', className)}
    >
      <svg className="absolute h-full w-full max-w-3xl" viewBox="0 0 800 120" fill="none">
        <motion.path
          d="M40 60 H200 L240 30 H400 L440 90 H600 L640 60 H760"
          stroke="color-mix(in srgb, var(--gold) 55%, transparent)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          animate={reduceMotion ? undefined : { strokeDashoffset: [0, -28] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M40 70 H180 L220 100 H380 L420 40 H580 L620 70 H760"
          stroke="color-mix(in srgb, var(--violet) 45%, transparent)"
          strokeWidth="1"
          strokeDasharray="4 10"
          animate={reduceMotion ? undefined : { strokeDashoffset: [0, 28] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />
        {[200, 400, 600].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={i === 1 ? 60 : i === 0 ? 30 : 90}
            r="3"
            fill={i % 2 === 0 ? 'var(--gold)' : 'var(--violet)'}
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.4, 1, 0.4], r: [2.5, 4, 2.5] }
            }
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
          />
        ))}
      </svg>
      <div
        className="absolute inset-x-[15%] top-1/2 h-16 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--gold) 18%, transparent), color-mix(in srgb, var(--violet) 12%, transparent), transparent 70%)',
        }}
      />
    </motion.div>
  )
}
