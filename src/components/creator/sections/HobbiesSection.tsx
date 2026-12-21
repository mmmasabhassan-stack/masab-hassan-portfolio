'use client'

import Image from 'next/image'
import { FadeIn } from '../FadeIn'
import { HOBBIES } from '../content'

/** Personal side: bikes, Cane Corsos and hosting events. */
export function HobbiesSection() {
  return (
    <section
      id="hobbies"
      className="relative z-[35] -mt-10 rounded-t-[40px] bg-white px-5 pt-20 pb-28 text-[#0C0C0C] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn as="p" className="text-center text-xs font-medium tracking-widest uppercase opacity-60">
        Personal
      </FadeIn>
      <FadeIn
        as="h2"
        y={40}
        className="mt-3 mb-14 text-center leading-none font-black tracking-tight uppercase sm:mb-20 md:mb-24"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        Hobbies
      </FadeIn>

      <ul className="mx-auto grid max-w-[1400px] gap-12 sm:grid-cols-3 sm:gap-5 lg:gap-6">
        {HOBBIES.map((hobby, index) => (
          <FadeIn as="li" key={hobby.title} delay={index * 0.08} className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0C0C0C]/5 sm:rounded-[32px]">
              <Image
                src={hobby.image}
                alt={hobby.alt}
                fill
                draggable={false}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none group-hover:scale-[1.04]"
              />
            </div>
            <p className="mt-5 text-[11px] font-medium tracking-widest uppercase opacity-60 sm:text-xs">{hobby.label}</p>
            <h3 className="mt-2 leading-snug font-medium uppercase" style={{ fontSize: 'clamp(1.1rem, 1.7vw, 1.6rem)' }}>
              {hobby.title}
            </h3>
            <p className="mt-3 max-w-md leading-relaxed font-light opacity-70" style={{ fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)' }}>
              {hobby.description}
            </p>
          </FadeIn>
        ))}
      </ul>
    </section>
  )
}
