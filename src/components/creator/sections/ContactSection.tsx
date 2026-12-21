'use client'

import type { ComponentType } from 'react'
import { ArrowUpRight, Briefcase, Download, MapPin, Phone } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { ContactButton } from '../ContactButton'
import { FadeIn } from '../FadeIn'
import { CONTACT, CONTACT_HREF } from '../content'

type ContactLink = {
  label: string
  href: string
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  external?: boolean
}

const LINKS: ContactLink[] = [
  { label: 'Hire me on LinkedIn', href: CONTACT.linkedInServices, icon: Briefcase, external: true },
  { label: 'WhatsApp', href: CONTACT.whatsapp, icon: FaWhatsapp, external: true },
  { label: 'GitHub', href: CONTACT.github, icon: FaGithub, external: true },
  { label: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s+/g, '')}`, icon: Phone },
  { label: 'Download CV', href: CONTACT.cvPath, icon: Download, external: true },
]

const FOCUS_RING =
  'focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0C0C] focus-visible:outline-none'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-40 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pt-24 pb-10 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-32 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-40"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading text-center leading-none font-black tracking-tight uppercase"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        Let&apos;s talk
      </FadeIn>

      <FadeIn delay={0.1} className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
        {CONTACT.availability.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 px-4 py-2 text-[11px] font-medium tracking-widest text-[#D7E2EA]/80 uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B600A8] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B600A8]" />
            </span>
            {item}
          </span>
        ))}
      </FadeIn>

      <FadeIn delay={0.15} className="mt-12 text-center sm:mt-16">
        <a
          href={CONTACT_HREF}
          className="draw-underline inline-block pb-1 font-medium break-all text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1.25rem, 4.5vw, 3.75rem)' }}
        >
          {CONTACT.email}
        </a>
      </FadeIn>

      {/* LinkedIn, front and centre */}
      <FadeIn delay={0.2} className="mt-10 flex justify-center sm:mt-12">
        <a
          href={CONTACT.linkedIn}
          target="_blank"
          rel="me noreferrer"
          className={`group inline-flex items-center gap-4 rounded-full border-2 border-[#D7E2EA]/25 py-2 pr-6 pl-2 transition-colors duration-300 hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/5 ${FOCUS_RING}`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0A66C2] text-white">
            <FaLinkedinIn aria-hidden className="h-5 w-5" />
          </span>
          <span className="text-left">
            <span className="block text-sm font-medium tracking-widest text-[#D7E2EA] uppercase">
              Connect on LinkedIn
            </span>
            <span className="block text-xs font-light text-[#D7E2EA]/60">1K+ followers · 500+ connections</span>
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-[#D7E2EA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </FadeIn>

      <FadeIn as="ul" delay={0.25} className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
        {LINKS.map(({ label, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className={`inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/25 px-5 py-2.5 text-xs font-medium tracking-widest text-[#D7E2EA] uppercase transition-colors duration-300 hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 ${FOCUS_RING}`}
            >
              <Icon aria-hidden className="h-4 w-4" />
              {label}
            </a>
          </li>
        ))}
      </FadeIn>

      <FadeIn delay={0.3} className="mt-14 flex justify-center sm:mt-16">
        <ContactButton />
      </FadeIn>

      <footer className="mx-auto mt-24 flex max-w-[1600px] flex-col items-center justify-between gap-4 border-t border-[#D7E2EA]/10 pt-8 text-[11px] font-medium tracking-widest text-[#D7E2EA]/50 uppercase sm:mt-32 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {CONTACT.name}
        </span>
        <span className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden className="h-3.5 w-3.5" />
            {CONTACT.location}
          </span>
          <a
            href={CONTACT.linkedIn}
            target="_blank"
            rel="me noreferrer"
            aria-label={`${CONTACT.name} on LinkedIn`}
            className={`text-[#D7E2EA]/70 transition-colors hover:text-[#D7E2EA] ${FOCUS_RING}`}
          >
            <FaLinkedinIn aria-hidden className="h-4 w-4" />
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="me noreferrer"
            aria-label={`${CONTACT.name} on GitHub`}
            className={`text-[#D7E2EA]/70 transition-colors hover:text-[#D7E2EA] ${FOCUS_RING}`}
          >
            <FaGithub aria-hidden className="h-4 w-4" />
          </a>
        </span>
      </footer>
    </section>
  )
}
