'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Building2, Code2, Crown, Factory, Plane, Truck } from 'lucide-react'
import { timeline } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { Grid } from '@/components/backgrounds/Grid'
import { Noise } from '@/components/backgrounds/Noise'

const iconMap = {
  airport: Plane,
  software: Code2,
  truck: Truck,
  ai: Brain,
  leadership: Crown,
  factory: Factory,
} as const

export function ExperienceTimeline() {
  const reduceMotion = useReducedMotion()
  const lineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ['start 80%', 'end 20%'],
  })
  const beamHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="experience" className="relative overflow-hidden px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Grid opacity={0.04} size={56} fade />
        <Noise opacity={0.025} />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 20%, color-mix(in srgb, var(--gold) 8%, transparent), color-mix(in srgb, var(--violet) 5%, transparent) 40%, transparent 55%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
            From airport systems and logistics leadership to factory digital transformation — building and supporting technology.
          </p>
        </motion.div>

        <div ref={lineRef} className="relative mt-16">
          <div className="absolute top-0 left-6 h-full w-px bg-gold/15 md:left-1/2 md:-translate-x-px" />

          {/* Violet outer glow rail */}
          <div className="absolute top-0 left-6 h-full w-[3px] -translate-x-[1px] bg-violet/15 blur-[2px] md:left-1/2" />

          <motion.div
            className="absolute top-0 left-6 w-px origin-top md:left-1/2 md:-translate-x-px"
            style={{
              height: beamHeight,
              backgroundImage:
                'linear-gradient(to bottom, color-mix(in srgb, var(--gold) 95%, transparent), color-mix(in srgb, var(--violet) 50%, transparent), transparent)',
              backgroundSize: '100% 200%',
              boxShadow:
                '0 0 12px color-mix(in srgb, var(--gold) 35%, transparent), 0 0 24px color-mix(in srgb, var(--violet) 30%, transparent)',
            }}
            animate={
              reduceMotion
                ? undefined
                : { backgroundPosition: ['0% 0%', '0% 100%'] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Energy particles along beam */}
          {!reduceMotion &&
            Array.from({ length: 5 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute left-6 h-1.5 w-1.5 -translate-x-1/2 rounded-full md:left-1/2"
                style={{
                  background: i % 2 === 0 ? 'var(--gold)' : 'var(--violet)',
                  boxShadow: `0 0 8px ${i % 2 === 0 ? 'var(--gold)' : 'var(--violet)'}`,
                }}
                animate={{
                  top: ['0%', '100%'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3.5 + i * 0.4,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: 'linear',
                }}
              />
            ))}

          <motion.div
            className="absolute left-6 h-10 w-10 -translate-x-1/2 rounded-full blur-md md:left-1/2"
            style={{
              top: beamHeight,
              background:
                'radial-gradient(circle, color-mix(in srgb, var(--gold) 50%, transparent), color-mix(in srgb, var(--violet) 30%, transparent), transparent 70%)',
            }}
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.4, 0.95, 0.4], scale: [0.9, 1.2, 0.9] }
            }
            transition={{ duration: 2, repeat: Infinity }}
          />

          {timeline.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Building2
            const isLeft = i % 2 === 0

            return (
              <motion.div
                key={item.title + item.period}
                initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={cn(
                  'relative mb-8 flex items-start gap-6 md:mb-12',
                  'md:w-1/2',
                  isLeft ? 'md:ml-0 md:pr-10 md:text-right' : 'md:ml-auto md:pl-10',
                )}
              >
                <div
                  className={cn(
                    'absolute top-4 z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-white shadow-lg dark:bg-zinc-900',
                    'left-0 md:left-auto',
                    isLeft ? 'md:-right-6' : 'md:-left-6',
                  )}
                >
                  <Icon className="h-5 w-5 text-gold" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="group ml-14 flex-1 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-5 backdrop-blur-xl transition hover:border-gold/40 md:ml-0 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <p className="text-xs font-medium text-gold-deep dark:text-gold">{item.period}</p>
                  <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-500">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 pointer-fine:max-h-0 pointer-fine:overflow-hidden pointer-fine:opacity-0 pointer-fine:transition-all pointer-fine:duration-500 pointer-fine:group-hover:max-h-24 pointer-fine:group-hover:opacity-100">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
