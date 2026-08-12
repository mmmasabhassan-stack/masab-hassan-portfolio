'use client'

import { motion } from 'framer-motion'
import { stats } from '@/lib/data'
import { useCounter } from '@/hooks/use-counter'

function StatItem({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { count, ref } = useCounter(value)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/60 p-6 text-center backdrop-blur-xl transition hover:border-gold/40 dark:border-white/8 dark:bg-white/[0.03] dark:hover:border-gold/30"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/5 opacity-0 transition group-hover:opacity-100" />
      <p className="relative bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="relative mt-2 text-sm text-zinc-600 dark:text-zinc-400">{label}</p>
    </motion.div>
  )
}

export function Stats() {
  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  )
}
