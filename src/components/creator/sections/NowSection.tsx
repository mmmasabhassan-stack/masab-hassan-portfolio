'use client'

import { ArrowDown } from 'lucide-react'
import { FadeIn } from '../FadeIn'
import { CURRENT_ROLE } from '../content'

const pad = (n: number) => String(n).padStart(2, '0')

/** Current job and its biggest wins, right under the certificate strip. */
export function NowSection() {
  return (
    <section id="now" aria-labelledby="now-title" className="relative bg-[#0C0C0C] px-5 pt-8 pb-8 sm:px-8 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <FadeIn className="flex items-center gap-3 text-[11px] font-medium tracking-widest text-[#D7E2EA]/70 uppercase sm:text-xs">
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          Now · since {CURRENT_ROLE.since}
        </FadeIn>

        <FadeIn
          as="h2"
          id="now-title"
          y={40}
          className="hero-heading mt-5 leading-[0.95] font-black tracking-tight uppercase"
          style={{ fontSize: 'clamp(2.25rem, 6.5vw, 6.5rem)' }}
        >
          {CURRENT_ROLE.title}
        </FadeIn>
        <FadeIn
          as="p"
          delay={0.1}
          className="mt-3 font-light tracking-wide text-[#D7E2EA] uppercase sm:mt-4"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.75rem)' }}
        >
          {CURRENT_ROLE.org}
        </FadeIn>

        <FadeIn as="ul" delay={0.15} className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
          {CURRENT_ROLE.highlights.map((item, index) => (
            <li
              key={item.title}
              className={`flex flex-col rounded-[28px] p-6 sm:rounded-[32px] sm:p-8 ${
                item.biggest ? 'accent-gradient-bg text-white' : 'border border-[#D7E2EA]/15 bg-[#141414] text-[#D7E2EA]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 text-[11px] font-medium tracking-widest uppercase sm:text-xs">
                <span className="opacity-70">{pad(index + 1)}</span>
                {item.biggest && <span className="rounded-full bg-white/20 px-3 py-1">Biggest win</span>}
              </div>
              <h3
                className="mt-8 leading-tight font-medium uppercase sm:mt-12"
                style={{ fontSize: 'clamp(1.2rem, 1.9vw, 1.7rem)' }}
              >
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed font-light opacity-80" style={{ fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)' }}>
                {item.description}
              </p>
            </li>
          ))}
        </FadeIn>

        <FadeIn className="mt-8 flex justify-center sm:mt-10">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-6 py-3 text-xs font-medium tracking-widest text-[#D7E2EA] uppercase transition-colors duration-300 hover:bg-[#D7E2EA]/10 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0C0C] focus-visible:outline-none"
          >
            See the airport projects
            <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
