'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { TechIcon } from '@/components/ui/tech-icon'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { HeroBackground } from '@/components/backgrounds/HeroBackground'
import { useTypingAnimation } from '@/hooks/use-typing'
import { codeToType, orbitTech, profile } from '@/lib/data'

function highlightLine(line: string) {
  const tokens: { t: string; c: string }[] = []
  const parts = line.split(/(".*?"|[\[\]{}:,]|\bconst\b|\bdeveloper\b)/g).filter(Boolean)
  parts.forEach((p) => {
    if (p === 'const') tokens.push({ t: p, c: 'text-royal' })
    else if (p.startsWith('"')) tokens.push({ t: p, c: 'text-gold' })
    else if (/^[\[\]{}:,]$/.test(p)) tokens.push({ t: p, c: 'text-zinc-500' })
    else tokens.push({ t: p, c: 'text-zinc-300' })
  })
  return tokens
}

function OrbitRing() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[380px]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-gold/20"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-4 rounded-full border border-gold/15"
      />
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-gold/25 via-royal/10 to-gold-deep/15 blur-xl" />

      <div className="absolute inset-[18%] overflow-hidden rounded-full border-2 border-gold/50 shadow-[0_0_60px_color-mix(in srgb, var(--gold) 30%, transparent),0_0_100px_rgba(59,91,219,0.15)]">
        <Image
          src="/images/profile-hero.png"
          alt={profile.name}
          fill
          className="object-cover object-top"
          priority
          sizes="(max-width: 768px) 280px, 320px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-gold/10" />
      </div>

      {orbitTech.map((tech, i) => {
        const angle = (i / orbitTech.length) * 360
        const duration = 35 + i * 3
        return (
          <div
            key={tech}
            className="orbit-container absolute left-1/2 top-1/2 h-0 w-0"
            style={
              {
                '--orbit-radius': 'clamp(110px, 38vw, 165px)',
                '--orbit-duration': `${duration}s`,
                '--orbit-angle': `${angle}deg`,
                transform: `rotate(${angle}deg)`,
              } as React.CSSProperties
            }
          >
            <div className="orbit-icon absolute -left-4 -top-4 flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-black/80 shadow-lg backdrop-blur-md transition hover:scale-110 sm:-left-5 sm:-top-5 sm:h-10 sm:w-10 dark:bg-zinc-900/90">
              <TechIcon name={tech} className="h-4 w-4 text-gold-light sm:h-5 sm:w-5" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function CodeEditor() {
  const { displayed, done } = useTypingAnimation(codeToType, 22, 600)
  const lines = displayed.split('\n')

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur-xl dark:border-gold/15"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-royal/10" />
      <div className="relative flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-gold/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        <span className="ml-2 font-mono text-xs text-zinc-500">developer.ts</span>
      </div>
      <pre className="relative max-h-[240px] overflow-auto p-4 font-mono text-xs leading-relaxed sm:max-h-[320px] sm:p-5 sm:text-sm">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="select-none text-zinc-600">{String(i + 1).padStart(2, ' ')}</span>
            <code>
              {highlightLine(line).map((tok, j) => (
                <span key={j} className={tok.c}>
                  {tok.t}
                </span>
              ))}
            </code>
          </div>
        ))}
        {!done && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
            className="ml-1 inline-block h-4 w-0.5 bg-gold align-middle"
          />
        )}
      </pre>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-4 pt-[calc(7rem+env(safe-area-inset-top))] pb-16 sm:px-6 lg:pt-[calc(8rem+env(safe-area-inset-top))]">
      <HeroBackground />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 md:order-1"
          >
            <div className="flex flex-wrap gap-2">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold-deep dark:text-gold-light"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                {profile.availabilityProjects}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300/60 bg-white/50 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-300"
              >
                {profile.availabilityJobs}
              </motion.span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hello, I&apos;m{' '}
              <span className="bg-gradient-to-r from-gold-light via-gold to-gold-deep bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="mt-3 text-xl font-medium text-zinc-600 dark:text-gold-light/80">{profile.title}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.tagline}. From airport systems to logistics platforms — Next.js, Node.js, and AI.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                href="#contact?type=project"
                className="bg-gradient-to-r from-gold-light via-gold to-gold-deep text-black shadow-lg shadow-gold/25"
              >
                Start a Project
              </MagneticButton>
              <MagneticButton
                href="#careers"
                className="border border-gold/40 bg-white/50 text-gold-deep backdrop-blur-sm dark:bg-white/5 dark:text-gold-light"
              >
                Hire for a Role
              </MagneticButton>
              <MagneticButton
                href={profile.cvPath}
                className="border border-zinc-300/80 bg-white/40 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                Download CV
              </MagneticButton>
            </div>

            <div className="mt-8 flex gap-3">
              {[
                { href: profile.linkedIn, icon: FaLinkedinIn, label: 'LinkedIn' },
                { href: `mailto:${profile.email}`, icon: HiOutlineMail, label: 'Email' },
                { href: profile.github, icon: FaGithub, label: 'GitHub' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/80 bg-white/60 text-zinc-700 transition hover:border-gold/50 hover:text-gold-deep dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <div className="order-1 space-y-6 md:order-2 md:space-y-8">
            <OrbitRing />
            <CodeEditor />
          </div>
        </div>
      </div>
    </section>
  )
}
