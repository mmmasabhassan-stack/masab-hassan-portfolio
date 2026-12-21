'use client'

import { useState } from 'react'
import { FileText } from 'lucide-react'
import { Divider } from '../Divider'
import { DocumentViewer } from '../DocumentViewer'
import { FadeIn } from '../FadeIn'
import { EXPERIENCE, EXPERIENCE_DOCS } from '../content'

export function ExperienceSection() {
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <section
      id="experience"
      className="relative z-20 -mt-10 rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="mb-16 text-center leading-none font-black tracking-tight text-[#0C0C0C] uppercase sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        Experience
      </FadeIn>

      <ul className="mx-auto max-w-5xl">
        {EXPERIENCE.map((item, index) => (
          <FadeIn
            key={`${item.title}-${item.period}`}
            as="li"
            delay={Math.min(index, 3) * 0.08}
            className="group relative"
          >
            <Divider delay={Math.min(index, 3) * 0.08} />

            <div className="grid gap-3 py-8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:py-10 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-12 md:py-12 md:group-hover:translate-x-4">
              <span className="pt-1 text-xs font-medium tracking-widest uppercase opacity-60 sm:text-sm">
                {item.period}
              </span>

              <div className="flex min-w-0 flex-col gap-2 sm:gap-3">
                <h3 className="leading-tight font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {item.title}
                </h3>
                <p className="font-light opacity-80" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)' }}>
                  {item.org}
                </p>
                <p
                  className="max-w-2xl leading-relaxed font-light opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.description}
                </p>
                {item.proof && item.docIndex >= 0 && (
                  <button
                    type="button"
                    onClick={() => setViewing(item.docIndex)}
                    aria-label={`View ${item.proof.label.toLowerCase()}: ${item.title}`}
                    className="mt-1 inline-flex w-fit cursor-zoom-in items-center gap-2 rounded-full border border-[#0C0C0C]/15 px-4 py-2.5 text-[11px] font-medium tracking-widest uppercase transition-colors duration-300 hover:border-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white focus-visible:ring-2 focus-visible:ring-[#0C0C0C] focus-visible:ring-offset-2 focus-visible:outline-none sm:text-xs"
                  >
                    <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                    View {item.proof.label.toLowerCase()}
                  </button>
                )}
              </div>
            </div>

            {index === EXPERIENCE.length - 1 && <Divider delay={0.3} bottom />}
          </FadeIn>
        ))}
      </ul>

      <DocumentViewer docs={EXPERIENCE_DOCS} index={viewing} onIndexChange={setViewing} />
    </section>
  )
}
