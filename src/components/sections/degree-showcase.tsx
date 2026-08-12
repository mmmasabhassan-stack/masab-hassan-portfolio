'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'
import { GraduationCap, Sparkles } from 'lucide-react'

export function DegreeShowcase() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96])
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.4])

  return (
    <section
      id="education"
      ref={ref}
      className="relative overflow-hidden px-4 py-28 sm:px-6"
    >
      {/* Animated campus aura */}
      <motion.div
        style={{ opacity: glow }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-20 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-red-600/15 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,5,5,0.85)_80%)] dark:block hidden" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-deep uppercase dark:text-gold-light">
            <GraduationCap size={14} /> Education
          </span>
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text text-transparent">
              Degree · CUST Islamabad
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Bachelor of Science in Software Engineering — Capital University of Science &amp; Technology.
            Awarded with pride on campus.
          </p>
        </motion.div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <motion.div style={{ y, scale }} className="relative mx-auto w-full max-w-md">
            {/* Orbiting rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-6 rounded-[2rem] border border-dashed border-gold/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-12 rounded-[2.5rem] border border-gold/15"
            />
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 40px color-mix(in srgb, var(--gold) 25%, transparent)',
                  '0 0 80px rgba(232,197,71,0.55)',
                  '0 0 40px color-mix(in srgb, var(--gold) 25%, transparent)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative overflow-hidden rounded-3xl border-2 border-gold/50"
            >
              <Image
                src="/images/degree-campus.png"
                alt="BS Software Engineering degree — CUST Islamabad"
                width={576}
                height={1024}
                className="h-auto w-full object-cover"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-gold/10" />
              <motion.div
                animate={{ opacity: [0.15, 0.4, 0.15], x: ['-20%', '120%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.div>

            {/* Floating particles */}
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-gold"
                style={{
                  left: `${10 + (i * 9) % 80}%`,
                  top: `${15 + (i * 13) % 70}%`,
                }}
                animate={{ y: [0, -18, 0], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.5 + i * 0.2, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-3xl border border-gold/20 bg-white/50 p-6 backdrop-blur-2xl dark:border-white/10 dark:bg-black/40 sm:p-8">
              <div className="flex items-center gap-2 text-gold-deep dark:text-gold">
                <Sparkles size={18} />
                <span className="text-xs font-bold tracking-[0.2em] uppercase">Official Credential</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-zinc-900 dark:text-white">
                Muhammad Masab Hassan
              </h3>
              <p className="mt-1 text-sm text-zinc-500">s/o Parvez Khaliq</p>
              <p className="mt-5 text-lg font-semibold text-gold-deep dark:text-gold-light">
                Bachelor of Science — Software Engineering
              </p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Capital University of Science and Technology, Islamabad
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { label: 'Program', value: '2020 – 2024' },
                  { label: 'Awarded', value: 'Jul 18, 2025' },
                  { label: 'Campus', value: 'Islamabad' },
                  { label: 'Focus', value: 'Software Eng.' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-zinc-200/80 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <p className="text-[10px] tracking-wider text-zinc-500 uppercase">{item.label}</p>
                    <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              animate={{ borderColor: ['rgba(232,197,71,0.2)', 'rgba(232,197,71,0.6)', 'rgba(232,197,71,0.2)'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="rounded-2xl border bg-gradient-to-r from-gold/10 via-transparent to-gold/10 p-5"
            >
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                Engineering foundation + production shipping experience at airport scale —
                the combination clients and employers trust.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
