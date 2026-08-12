'use client'

import { motion } from 'framer-motion'
import { TechIcon } from '@/components/ui/tech-icon'
import { TiltCard } from '@/components/ui/tilt-card'
import { CyberCanvas } from '@/components/backgrounds/CyberCanvas'
import { Noise } from '@/components/backgrounds/Noise'
import { skillCategories, skills } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <CyberCanvas />
        <Noise opacity={0.03} />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background)] via-transparent to-[var(--color-background)] opacity-80" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            A curated stack spanning frontend craft, backend systems, databases, cloud, and AI.
          </p>
        </motion.div>

        <div className="mt-16 space-y-14">
          {skillCategories.map((category, ci) => {
            const items = skills.filter((s) => s.category === category)
            if (!items.length) return null
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.05 }}
              >
                <h3 className="mb-6 text-sm font-semibold tracking-widest text-gold-deep uppercase dark:text-gold">
                  {category}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((skill, i) => (
                    <TiltCard key={skill.name}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-5 backdrop-blur-xl dark:border-white/8 dark:bg-white/[0.03]"
                      >
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/0 via-transparent to-royal/0 opacity-0 transition group-hover:from-gold/10 group-hover:to-royal/10 group-hover:opacity-100" />
                        <div className="absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100">
                          <div className="absolute inset-[-1px] animate-[spin_4s_linear_infinite] rounded-2xl bg-gradient-to-r from-gold/40 via-royal/30 to-gold/40 opacity-30" />
                        </div>
                        <div className="relative flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/5 dark:bg-white/5">
                            <TechIcon name={skill.name} className="h-7 w-7 text-zinc-800 dark:text-gold-light" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-semibold text-zinc-900 dark:text-white">{skill.name}</h4>
                              <span
                                className={cn(
                                  'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium',
                                  skill.level === 'Advanced'
                                    ? 'bg-gold/15 text-gold-deep dark:text-gold'
                                    : 'bg-zinc-500/10 text-zinc-500',
                                )}
                              >
                                {skill.level}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{skill.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    </TiltCard>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
