'use client'

import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { DocumentViewer } from '../DocumentViewer'
import { MARQUEE_DOCS, MARQUEE_ROWS, type ViewerDoc } from '../content'

/** Repeat a row until it is long enough to never run out at any screen width. */
const fillRow = (items: ViewerDoc[], minimum = 21) => {
  const tiles: ViewerDoc[] = []
  while (tiles.length < minimum) tiles.push(...items)
  return tiles
}

const ROW_ONE_TILES = fillRow(MARQUEE_ROWS[0])
const ROW_TWO_TILES = fillRow(MARQUEE_ROWS[1])

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [viewing, setViewing] = useState<number | null>(null)

  // Spec offset: (scrollY - sectionTop + innerHeight) * 0.3. Lenis already smooths the page scroll.
  const offset = useMotionValue(0)
  const rowOneX = useTransform(offset, (value) => value - 200) // moves right on scroll
  const rowTwoX = useTransform(offset, (value) => -(value - 200)) // moves left on scroll

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let frame = 0
    let inRange = false

    const update = () => {
      frame = 0
      const sectionTop = section.getBoundingClientRect().top + window.scrollY
      offset.set((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }

    // Passive listener, at most one update per frame, only while the strip is near the viewport.
    const onScroll = () => {
      if (inRange && !frame) frame = requestAnimationFrame(update)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inRange = entry.isIntersecting
        if (inRange) update()
      },
      { rootMargin: '25% 0px' },
    )

    update()
    observer.observe(section)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [offset])

  const open = (doc: ViewerDoc) => setViewing(MARQUEE_DOCS.findIndex((item) => item.src === doc.src))

  return (
    <section
      ref={sectionRef}
      id="certificates"
      aria-label="Certificates"
      className="overflow-hidden bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      {/* A mouse/touch shortcut to the viewer; keyboard and screen-reader users get the same
          certificates as buttons in the Certified section. */}
      <div aria-hidden="true" className="marquee-fade flex flex-col gap-3">
        <MarqueeRow tiles={ROW_ONE_TILES} x={reduceMotion ? 0 : rowOneX} onOpen={open} />
        <MarqueeRow tiles={ROW_TWO_TILES} x={reduceMotion ? 0 : rowTwoX} onOpen={open} />
      </div>

      <DocumentViewer docs={MARQUEE_DOCS} index={viewing} onIndexChange={setViewing} />
    </section>
  )
}

type MarqueeRowProps = {
  tiles: ViewerDoc[]
  x: MotionValue<number> | number
  onOpen: (doc: ViewerDoc) => void
}

function MarqueeRow({ tiles, x, onOpen }: MarqueeRowProps) {
  return (
    // Centred so the strip overflows evenly on both sides: no empty edge at any width.
    <div className="flex justify-center">
      <motion.div className="flex w-max shrink-0 gap-3" style={{ x, willChange: 'transform' }}>
        {tiles.map((doc, index) => {
          const [width, height] = doc.size ?? [4, 3]
          return (
            // Every tile keeps its certificate's own shape, so nothing is cropped.
            <button
              key={index}
              type="button"
              tabIndex={-1}
              onClick={() => onOpen(doc)}
              className="group relative h-(--tile-h) shrink-0 cursor-zoom-in overflow-hidden rounded-2xl bg-[#151515] [--tile-h:180px] sm:[--tile-h:270px]"
              style={{ width: `calc(var(--tile-h) * ${width / height})` }}
            >
              <Image
                src={doc.src}
                alt=""
                fill
                draggable={false}
                sizes="(min-width: 640px) 420px, 280px"
                className="object-cover select-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </button>
          )
        })}
      </motion.div>
    </div>
  )
}
