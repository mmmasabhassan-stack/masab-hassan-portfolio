'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { DocumentViewer } from '../DocumentViewer'
import { FadeIn } from '../FadeIn'
import { CERTIFICATIONS, CERTIFICATION_DOCS } from '../content'

type Certification = (typeof CERTIFICATIONS)[number]

export function CertificationsSection() {
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <section
      id="certifications"
      className="relative z-30 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pt-20 pb-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-28 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32 md:pb-36"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-16 text-center leading-none font-black tracking-tight uppercase sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        Certified
      </FadeIn>

      <ul className="mx-auto grid max-w-[1400px] gap-x-6 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
        {CERTIFICATIONS.map((cert, index) => (
          <FadeIn as="li" key={cert.title} delay={(index % 4) * 0.08}>
            <CertificationCard cert={cert} onView={() => setViewing(index)} />
          </FadeIn>
        ))}
      </ul>

      <DocumentViewer docs={CERTIFICATION_DOCS} index={viewing} onIndexChange={setViewing} />
    </section>
  )
}

function CertificationCard({ cert, onView }: { cert: Certification; onView: () => void }) {
  // Phones: compact row (thumbnail + text). sm and up: stacked card.
  // The "View certificate" button stretches over the whole card, so a click anywhere opens it;
  // the Verify link sits above that layer.
  return (
    <div className="group relative flex items-start gap-4 sm:block">
      <div className="relative isolate aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-2xl bg-white sm:w-auto sm:rounded-[32px]">
        <Image
          src={cert.image}
          alt={`${cert.title} certificate`}
          fill
          draggable={false}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px"
          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-[#0C0C0C]/0 transition-colors duration-500 group-hover:bg-[#0C0C0C]/30 sm:flex"
        >
          <span className="flex translate-y-2 items-center gap-2 rounded-full bg-[#0C0C0C]/85 px-4 py-2 text-xs font-medium tracking-widest text-white uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
            View
          </span>
        </span>
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-medium tracking-widest text-[#D7E2EA]/60 uppercase sm:mt-5">{cert.issuer}</p>
        <h3
          className="mt-1.5 leading-snug font-medium text-[#D7E2EA] uppercase sm:mt-2"
          style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.2rem)' }}
        >
          {cert.title}
        </h3>
        <p className="mt-2 hidden text-xs leading-relaxed font-light text-[#D7E2EA]/50 sm:block">{cert.meta}</p>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-4">
          <button
            type="button"
            onClick={onView}
            aria-label={`View certificate: ${cert.title}`}
            className="inline-flex cursor-zoom-in items-center gap-1.5 text-xs font-medium tracking-widest text-[#D7E2EA] uppercase after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#D7E2EA] focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-[#0C0C0C] sm:after:rounded-[32px]"
          >
            <span className="sm:hidden">View</span>
            <span className="hidden sm:inline">View certificate</span>
            <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="relative z-20 inline-flex items-center gap-1 text-xs font-medium tracking-widest text-[#D7E2EA]/60 uppercase transition-colors duration-300 hover:text-[#D7E2EA] focus-visible:text-[#D7E2EA] focus-visible:underline focus-visible:outline-none"
            >
              Verify
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
