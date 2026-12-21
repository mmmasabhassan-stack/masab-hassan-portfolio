'use client'

import Image from 'next/image'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import type { ViewerDoc } from './content'

const EASE = [0.22, 1, 0.36, 1] as const

const ICON_BUTTON =
  'h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors duration-300 hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:outline-none'

const PILL =
  'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-[11px] font-medium tracking-widest uppercase transition-colors duration-300 hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:outline-none sm:text-xs'

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 56, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -56, scale: 0.97 }),
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Keeps the image box in the file's own shape, sized to fit the screen (see creator.css). */
function boxStyle(doc: ViewerDoc): CSSProperties {
  const [width, height] = doc.size ?? [4, 3]
  // Small scans are allowed to grow to twice their size, no further, so they stay readable.
  const max = doc.size ? Math.min(width * 2, 1200) : 1100
  return { '--doc-ratio': `${width / height}`, '--doc-max': `${max}px` } as CSSProperties
}

type Props = {
  docs: ViewerDoc[]
  /** Which document is open, or null when the viewer is closed. */
  index: number | null
  onIndexChange: (index: number | null) => void
}

/**
 * Full-screen viewer for certificates and letters. Esc or a click on the
 * backdrop closes it, arrow keys or a swipe move between documents, and focus
 * stays inside while it is open, then goes back to the button that opened it.
 */
export function DocumentViewer({ docs, index, onIndexChange }: Props) {
  const [host, setHost] = useState<HTMLElement | null>(null)
  const [direction, setDirection] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const justDragged = useRef(false)
  const titleId = useId()

  const count = docs.length
  const open = index !== null && index >= 0 && index < count
  const doc = open ? docs[index] : undefined

  // Render inside .creator-root so the page font and colours apply.
  useEffect(() => {
    setHost(document.querySelector<HTMLElement>('.creator-root') ?? document.body)
  }, [])

  const close = useCallback(() => onIndexChange(null), [onIndexChange])

  const step = useCallback(
    (delta: number) => {
      if (index === null || count < 2) return
      setDirection(delta)
      onIndexChange((index + delta + count) % count)
    },
    [index, count, onIndexChange],
  )

  // While open: freeze the page behind, move focus in, and give it back on close.
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const root = document.documentElement
    const { body } = document
    const scrollbar = window.innerWidth - root.clientWidth
    const previous = { overflow: root.style.overflow, paddingRight: body.style.paddingRight }
    root.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    const frame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }))
    return () => {
      cancelAnimationFrame(frame)
      root.style.overflow = previous.overflow
      body.style.paddingRight = previous.paddingRight
      opener?.focus({ preventScroll: true })
    }
  }, [open])

  // Keyboard: Esc closes, arrows move, Tab stays inside the dialog.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      } else if (event.key === 'Tab') {
        const focusable = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
        ).filter((el) => el.getClientRects().length > 0)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, close, step])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // A swipe that ends over the backdrop must not count as a click on it.
    window.setTimeout(() => (justDragged.current = false), 80)
    if (info.offset.x < -70 || info.velocity.x < -500) step(1)
    else if (info.offset.x > 70 || info.velocity.x > 500) step(-1)
  }

  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === event.currentTarget && !justDragged.current) close()
  }

  if (!host) return null

  return createPortal(
    <AnimatePresence>
      {open && doc && (
        <motion.div
          key="document-viewer"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          data-lenis-prevent
          className="fixed inset-0 z-[200] flex flex-col bg-[#0C0C0C]/90 text-[#D7E2EA] backdrop-blur-md"
          style={{ touchAction: 'none', overscrollBehavior: 'contain' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={closeOnBackdrop}
        >
          <header className="flex items-start gap-4 px-4 pt-4 sm:px-8 sm:pt-6">
            <div className="min-w-0 flex-1" aria-live="polite">
              <p className="truncate text-[11px] font-medium tracking-widest uppercase opacity-60 sm:text-xs">
                {count > 1 && `${pad(index + 1)} / ${pad(count)}`}
                {count > 1 && doc.subtitle && ' · '}
                {doc.subtitle}
              </p>
              <h2
                id={titleId}
                className="mt-1 line-clamp-2 leading-tight font-medium uppercase sm:line-clamp-1"
                style={{ fontSize: 'clamp(1rem, 1.8vw, 1.4rem)' }}
              >
                {doc.title}
              </h2>
            </div>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close" className={`${ICON_BUTTON} flex`}>
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </header>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-24"
            onClick={closeOnBackdrop}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={doc.src}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: EASE }}
                drag={count > 1 ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.2}
                onDragStart={() => (justDragged.current = true)}
                onDragEnd={onDragEnd}
                className="doc-viewer-box relative overflow-hidden rounded-xl bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
                style={boxStyle(doc)}
              >
                <Image
                  src={doc.src}
                  alt={doc.subtitle ? `${doc.title} (${doc.subtitle})` : doc.title}
                  fill
                  priority
                  draggable={false}
                  sizes="(max-width: 768px) 92vw, 1200px"
                  className="object-contain select-none"
                />
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous document"
                  className={`${ICON_BUTTON} absolute top-1/2 left-6 hidden -translate-y-1/2 sm:flex`}
                >
                  <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next document"
                  className={`${ICON_BUTTON} absolute top-1/2 right-6 hidden -translate-y-1/2 sm:flex`}
                >
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <footer className="flex flex-col items-center gap-3 px-4 pb-5 sm:pb-8">
            {doc.note && (
              <p className="max-w-3xl text-center text-xs leading-relaxed font-light opacity-60">{doc.note}</p>
            )}
            <div className="flex items-center gap-2 sm:gap-3">
              {count > 1 && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous document"
                  className={`${ICON_BUTTON} flex sm:hidden`}
                >
                  <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                </button>
              )}
              <a href={doc.src} target="_blank" rel="noreferrer" className={PILL}>
                Full size
                <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              {doc.verifyUrl && (
                <a href={doc.verifyUrl} target="_blank" rel="noreferrer" className={PILL}>
                  Verify
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
              {count > 1 && (
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next document"
                  className={`${ICON_BUTTON} flex sm:hidden`}
                >
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </button>
              )}
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>,
    host,
  )
}
