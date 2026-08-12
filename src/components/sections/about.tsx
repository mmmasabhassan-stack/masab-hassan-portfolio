'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { Download } from 'lucide-react'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { AboutBackground } from '@/components/backgrounds/AboutBackground'
import { profile } from '@/lib/data'

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-4 py-24 sm:px-6">
      <AboutBackground />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 shadow-2xl">
            <Image
              src="/images/profile-about.png"
              alt={`${profile.name} at workspace`}
              width={600}
              height={700}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-gold/10" />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-4 -bottom-4 hidden overflow-hidden rounded-2xl border border-white/10 shadow-xl sm:block"
          >
            <Image
              src="/images/profile-desk.png"
              alt="Workspace"
              width={160}
              height={120}
              className="h-24 w-32 object-cover opacity-90"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {profile.about.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <h3 className="mt-8 text-sm font-semibold tracking-wider text-gold-deep uppercase dark:text-gold">
            Achievements
          </h3>
          <ul className="mt-4 space-y-3">
            {profile.achievements.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </motion.li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton
              href="#contact?type=project"
              className="bg-gradient-to-r from-gold-light via-gold to-gold-deep text-black"
            >
              Start a Project
            </MagneticButton>
            <MagneticButton
              href={profile.cvPath}
              className="border border-zinc-300/80 bg-white/80 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <Download size={16} /> Resume
            </MagneticButton>
            <MagneticButton
              href={profile.linkedIn}
              className="border border-zinc-300/80 bg-white/80 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <FaLinkedinIn size={16} /> LinkedIn
            </MagneticButton>
            <MagneticButton
              href={profile.github}
              className="border border-zinc-300/80 bg-white/80 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <FaGithub size={16} /> GitHub
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
