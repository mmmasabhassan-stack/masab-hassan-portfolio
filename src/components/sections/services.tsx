'use client'

import { motion } from 'framer-motion'
import {
  Bot,
  FileSpreadsheet,
  Gavel,
  LayoutDashboard,
  LifeBuoy,
  Truck,
} from 'lucide-react'
import { services } from '@/lib/data'
import { MagneticButton } from '@/components/ui/magnetic-button'

const icons = {
  app: LayoutDashboard,
  billing: FileSpreadsheet,
  auction: Gavel,
  logistics: Truck,
  ai: Bot,
  support: LifeBuoy,
} as const

export function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              What I Build
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Client software projects — from concept to production. Tell me what you need; I deliver
            with clear milestones.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon]
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-6 backdrop-blur-xl dark:border-white/8 dark:bg-white/[0.03]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/10 opacity-0 transition group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10">
                    <Icon className="h-6 w-6 text-gold-deep dark:text-gold" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        className="rounded-md border border-zinc-200/80 bg-white/60 px-2 py-0.5 text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact?type=project"
                    className="mt-5 inline-block text-sm font-medium text-gold-deep transition hover:text-gold dark:text-gold"
                  >
                    Request this →
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <MagneticButton
            href="#contact?type=project"
            className="bg-gradient-to-r from-gold-light via-gold to-gold-deep text-black"
          >
            Start a Project
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
