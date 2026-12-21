'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { ContactButton } from '../ContactButton'
import { FadeIn } from '../FadeIn'
import { MasabCharacter } from '../MasabCharacter'
import { SmokeOverlay } from '../SmokeOverlay'
import { CONTACT, FIRST_NAME, HERO_TAGLINE, NAV_LINKS } from '../content'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  // Depth on the way out: the heading drifts up a little faster than the page, the portrait lingers.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const headingY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 70])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex h-screen flex-col supports-[height:100svh]:h-svh sm:min-h-[560px]"
      style={{ overflowX: 'clip' }}
    >
      {/* Navbar — above the portrait so every link stays clickable */}
      <nav aria-label="Primary" className="relative z-20">
        <FadeIn delay={0} y={-20} className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-wider text-[#D7E2EA] uppercase transition-opacity duration-200 hover:opacity-70 focus-visible:underline focus-visible:underline-offset-8 focus-visible:outline-none md:text-lg lg:text-[1.4rem]"
            >
              {link.label}
            </a>
          ))}
        </FadeIn>
      </nav>

      {/* Heading — the overflow-hidden wrapper masks the rise-in */}
      <motion.div style={{ y: headingY }} className="mt-6 overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading w-full text-center text-[14vw] leading-none font-black tracking-tight whitespace-nowrap uppercase sm:text-[14.5vw] lg:text-[15vw]"
        >
          Hi, i&apos;m {FIRST_NAME}
        </FadeIn>
      </motion.div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[160px] leading-snug font-light tracking-wide text-[#D7E2EA] uppercase sm:max-w-[220px] md:max-w-[260px]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
        >
          {HERO_TAGLINE}
        </FadeIn>

        <div className="flex shrink-0 items-center gap-3">
          <FadeIn delay={0.45} y={20} className="hidden sm:block">
            <a
              href={CONTACT.linkedIn}
              target="_blank"
              rel="me noreferrer"
              aria-label={`${CONTACT.name} on LinkedIn`}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA]/10 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0C0C] focus-visible:outline-none md:h-14 md:w-14"
            >
              <FaLinkedinIn aria-hidden className="h-5 w-5" />
            </a>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>

      {/* 😤 smoke that fills the screen on the way down and gets sucked back in on the way up */}
      <SmokeOverlay progress={scrollYProgress} />

      {/* Character — centred on mobile, anchored to the bottom from sm up */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 w-[290px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[370px] sm:translate-y-0 md:w-[450px] lg:w-[540px]">
        <motion.div style={{ y: portraitY }}>
          <FadeIn delay={0.6} y={30}>
            {/* Cartoon you: reacts to the cursor, click swaps the glasses colour, scroll makes it fume */}
            <MasabCharacter progress={scrollYProgress} />
          </FadeIn>
        </motion.div>
      </div>
    </section>
  )
}
