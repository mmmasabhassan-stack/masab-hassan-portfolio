'use client'

import { Divider } from '../Divider'
import { FadeIn } from '../FadeIn'
import { SERVICES } from '../content'

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="mb-16 text-center leading-none font-black tracking-tight text-[#0C0C0C] uppercase sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Services
      </FadeIn>

      <ul className="mx-auto max-w-5xl">
        {SERVICES.map((service, index) => (
          <FadeIn key={service.number} as="li" delay={index * 0.1} className="group relative">
            <Divider delay={index * 0.1} />

            <div className="flex items-center gap-5 py-8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:gap-8 sm:py-10 md:gap-12 md:py-12 md:group-hover:translate-x-4">
              <span
                className="relative w-[1.25em] shrink-0 leading-none font-black text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
                {/* Brand gradient fades in on hover */}
                <span
                  aria-hidden="true"
                  className="accent-gradient-text absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                >
                  {service.number}
                </span>
              </span>

              <div className="flex min-w-0 flex-col gap-2 sm:gap-3">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl leading-relaxed font-light opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>

            {index === SERVICES.length - 1 && <Divider delay={index * 0.1 + 0.15} bottom />}
          </FadeIn>
        ))}
      </ul>
    </section>
  )
}
