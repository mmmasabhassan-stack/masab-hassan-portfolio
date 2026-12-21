'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { AnimatedText } from '../AnimatedText'
import { ContactButton } from '../ContactButton'
import { FadeIn } from '../FadeIn'
import { ABOUT_OBJECTS, ABOUT_STACK, ABOUT_STATS, ABOUT_TEXT, CONTACT, type CornerObject } from '../content'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-screen items-center justify-center px-5 py-20 sm:px-8 md:px-10"
      style={{ overflowX: 'clip' }}
    >
      {ABOUT_OBJECTS.map((object) => (
        <FloatingObject key={object.src} object={object} progress={scrollYProgress} />
      ))}

      <div className="relative z-10 flex w-full flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading text-center leading-none font-black tracking-tight uppercase"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[560px] text-center leading-relaxed font-medium text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div className="flex w-full max-w-3xl flex-col items-center gap-10 sm:gap-12">
          <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {ABOUT_STATS.map((stat, index) => (
              <FadeIn as="li" key={stat.label} delay={index * 0.08} className="text-center">
                <span
                  className="hero-heading block leading-none font-black"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
                >
                  {stat.value}
                  {stat.suffix}
                </span>
                <span className="mt-3 block text-[11px] font-light tracking-widest text-[#D7E2EA]/60 uppercase sm:text-xs">
                  {stat.label}
                </span>
              </FadeIn>
            ))}
          </ul>

          <FadeIn as="ul" delay={0.1} className="flex flex-wrap justify-center gap-2">
            {ABOUT_STACK.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[#D7E2EA]/20 px-4 py-2 text-[11px] font-medium tracking-widest text-[#D7E2EA]/80 uppercase"
              >
                {tech}
              </li>
            ))}
          </FadeIn>
        </div>

        <FadeIn className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <ContactButton />
          <a
            href={CONTACT.linkedIn}
            target="_blank"
            rel="me noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-xs font-medium tracking-widest whitespace-nowrap text-[#D7E2EA] uppercase transition-colors duration-300 hover:bg-[#D7E2EA]/10 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0C0C] focus-visible:outline-none sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
          >
            <FaLinkedinIn aria-hidden className="h-4 w-4" />
            Connect on LinkedIn
          </a>
        </FadeIn>
      </div>
    </section>
  )
}

type FloatingObjectProps = {
  object: CornerObject
  progress: MotionValue<number>
}

/** Corner 3D object: slides in from its side, then floats with a touch of scroll parallax. */
function FloatingObject({ object, progress }: FloatingObjectProps) {
  const reduceMotion = useReducedMotion()
  const travel = reduceMotion ? 0 : object.parallax
  const y = useTransform(progress, [0, 1], [travel, -travel])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute z-0 ${object.className}`}>
      <FadeIn delay={object.fade.delay} x={object.fade.x} y={0} duration={0.9}>
        <motion.div style={{ y }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative remote asset */}
          <motion.img
            src={object.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-auto w-full select-none"
            animate={{ y: [0, -object.float.distance, 0], rotate: [0, object.float.rotate, 0] }}
            transition={{ duration: object.float.duration, delay: object.float.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </FadeIn>
    </div>
  )
}
