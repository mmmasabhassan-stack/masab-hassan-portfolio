'use client'

import { motion } from 'framer-motion'
import { Briefcase, Download, MapPin, Monitor } from 'lucide-react'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { profile } from '@/lib/data'

export function Careers() {
  return (
    <section id="careers" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              For Recruiters & Employers
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Looking for a software engineer who ships production systems? I am open to high-paying
            remote and onsite roles.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-zinc-200/80 bg-white/50 p-6 backdrop-blur-xl sm:p-8 dark:border-white/8 dark:bg-white/[0.03]"
          >
            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 text-gold" />
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">What I bring</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {profile.recruiterFocus.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/10 via-white/40 to-transparent p-6 backdrop-blur-xl sm:p-8 dark:from-gold/10 dark:via-white/[0.02]"
          >
            <div>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-deep dark:text-gold-light">
                  <Monitor size={12} /> Remote-ready
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold-deep dark:text-gold-light">
                  <MapPin size={12} /> {profile.location}
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Prefer roles in full-stack / software engineering where I can own features end-to-end.
                Experience spans aviation IT, enterprise internships, and US logistics software.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                href={profile.cvPath}
                className="bg-gradient-to-r from-gold-light via-gold to-gold-deep text-black"
              >
                <Download size={16} /> Download CV
              </MagneticButton>
              <MagneticButton
                href="#contact?type=job"
                className="border border-gold/40 bg-white/60 text-gold-deep dark:bg-white/5 dark:text-gold-light"
              >
                Contact for Roles
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
