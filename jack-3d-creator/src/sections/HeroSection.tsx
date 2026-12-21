import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import { HERO_PORTRAIT, HERO_TAGLINE, NAV_LINKS } from '../data/content';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Depth on the way out: the heading drifts up a little faster than the page,
  // the portrait lingers a little behind it.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const headingY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 70]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex h-screen flex-col supports-[height:100svh]:h-svh sm:min-h-[560px]"
      style={{ overflowX: 'clip' }}
    >
      {/* Navbar — stays above the portrait so every link is always clickable */}
      <nav aria-label="Primary" className="relative z-20">
        <FadeIn delay={0} y={-20} className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 focus-visible:underline focus-visible:underline-offset-8 focus-visible:outline-none md:text-lg lg:text-[1.4rem]"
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
          className="hero-heading w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
        >
          Hi, i&apos;m jack
        </FadeIn>
      </motion.div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
        >
          {HERO_TAGLINE}
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="shrink-0">
          <ContactButton />
        </FadeIn>
      </div>

      {/* Portrait — centred on mobile, anchored to the bottom from sm up */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <motion.div style={{ y: portraitY }}>
          <FadeIn delay={0.6} y={30}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              style={{ display: 'block' }}
            >
              <img
                src={HERO_PORTRAIT}
                alt="Portrait of Jack"
                draggable={false}
                decoding="async"
                className="block h-auto w-full select-none"
              />
            </Magnet>
          </FadeIn>
        </motion.div>
      </div>
    </section>
  );
}
