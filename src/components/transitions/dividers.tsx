'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type DividerProps = { className?: string }

export function GradientDivider({ className }: DividerProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [24, -24])
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.3, 1, 1, 0.3])

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y, opacity }}
      className={cn('relative h-28 w-full sm:h-40', className)}
    >
      <div
        className="absolute inset-0 blur-[2px]"
        style={{
          background:
            'linear-gradient(to bottom, transparent, color-mix(in srgb, var(--gold) 12%, transparent), color-mix(in srgb, var(--violet) 10%, transparent), transparent)',
        }}
      />
    </motion.div>
  )
}

export function AuroraDivider({ className }: DividerProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [30, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.2, 1, 1, 0.2])
  const blur = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [10, 10, 10] : [18, 5, 18])
  const filter = useTransform(blur, (v) => `blur(${v}px)`)

  return (
    <motion.div ref={ref} aria-hidden style={{ y, opacity }} className={cn('relative h-32 w-full sm:h-48', className)}>
      <motion.div
        className="absolute inset-x-[8%] top-1/2 h-28 -translate-y-1/2 rounded-full"
        style={{
          filter,
          background:
            'radial-gradient(circle at 25% 50%, color-mix(in srgb, var(--gold) 28%, transparent), transparent 45%), radial-gradient(circle at 75% 50%, color-mix(in srgb, var(--violet) 22%, transparent), transparent 45%)',
        }}
      />
    </motion.div>
  )
}

export function WaveDivider({ className }: DividerProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -20])
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.25, 1, 1, 0.25])

  return (
    <motion.div ref={ref} aria-hidden style={{ y, opacity }} className={cn('relative h-24 w-full overflow-hidden sm:h-36', className)}>
      <motion.svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        animate={reduceMotion ? undefined : { x: [0, -24, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
          fill="color-mix(in srgb, var(--gold) 10%, transparent)"
        />
        <path
          d="M0,80 C360,40 720,100 1080,70 C1260,55 1350,65 1440,60 L1440,120 L0,120 Z"
          fill="color-mix(in srgb, var(--violet) 8%, transparent)"
        />
      </motion.svg>
    </motion.div>
  )
}

export function ParticleDivider({ className }: DividerProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -18])
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.2, 1, 1, 0.2])

  return (
    <motion.div ref={ref} aria-hidden style={{ y, opacity }} className={cn('relative h-28 w-full sm:h-40', className)}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 35%, color-mix(in srgb, var(--gold) 16%, transparent), transparent 42%), radial-gradient(circle at 78% 65%, color-mix(in srgb, var(--violet) 14%, transparent), transparent 42%)',
        }}
      />
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full"
          style={{
            left: `${6 + i * 6.8}%`,
            top: `${28 + (i % 4) * 14}%`,
            backgroundColor: i % 3 === 0 ? 'color-mix(in srgb, var(--violet) 70%, transparent)' : 'color-mix(in srgb, var(--gold) 70%, transparent)',
          }}
          animate={
            reduceMotion
              ? { opacity: 0.45 }
              : { y: [0, -12, 0], opacity: [0.25, 0.8, 0.25] }
          }
          transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </motion.div>
  )
}

export function BeamDivider({ className }: DividerProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [16, -16])
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.2, 1, 1, 0.2])

  return (
    <motion.div ref={ref} aria-hidden style={{ y, opacity }} className={cn('relative flex h-28 items-center justify-center sm:h-40', className)}>
      <motion.div
        className="h-px w-[min(80%,640px)]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent, color-mix(in srgb, var(--violet) 35%, transparent), color-mix(in srgb, var(--gold) 85%, transparent), color-mix(in srgb, var(--violet) 35%, transparent), transparent)',
          backgroundSize: '200% 100%',
        }}
        animate={
          reduceMotion
            ? undefined
            : { backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute h-10 w-10 rounded-full blur-md"
        style={{ background: 'color-mix(in srgb, var(--gold) 25%, transparent)' }}
        animate={reduceMotion ? undefined : { scale: [1, 1.45, 1], opacity: [0.4, 0.85, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
    </motion.div>
  )
}

export function GridDivider({ className }: DividerProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [22, -22])
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.2, 0.95, 0.95, 0.2])

  return (
    <motion.div ref={ref} aria-hidden style={{ y, opacity }} className={cn('relative h-28 overflow-hidden sm:h-40', className)}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(color-mix(in srgb, var(--gold) 14%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, var(--gold) 14%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to bottom, transparent, black 40%, black 60%, transparent)',
        }}
      />
      <motion.div
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
        style={{
          background:
            'linear-gradient(90deg, transparent, color-mix(in srgb, var(--violet) 45%, transparent), color-mix(in srgb, var(--gold) 55%, transparent), transparent)',
        }}
        animate={reduceMotion ? undefined : { opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  )
}
