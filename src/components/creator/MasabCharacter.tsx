'use client'

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'

/* ------------------------------------------------------------------ */
/*  Expressions                                                        */
/* ------------------------------------------------------------------ */

export type CharacterExpression =
  | 'neutral'
  | 'wink' // 😉
  | 'smile' // 😁
  | 'raised' // 🤨
  | 'thinking' // 🤔
  | 'smirk' // 😏
  | 'huff' // 😤
  | 'money' // 🤑
  | 'exhale' // 😮‍💨
  | 'cool' // 😎

type Brow = { y: number; r: number }
type MouthShape = { lx: number; ly: number; rx: number; ry: number; mx?: number; top: number; bottom: number }
type Face = {
  browL: Brow
  browR: Brow
  lidL: number
  lidR: number
  happyL?: boolean
  happyR?: boolean
  pupilL?: number
  pupilR?: number
  mouth: MouthShape
  teeth?: number
  /** 🤑 green banknote for a tongue */
  bill?: number
  /** 🤑 dollar signs instead of eyes */
  dollarEyes?: boolean
  blush?: number
  look?: [number, number]
}

const FACES: Record<CharacterExpression, Face> = {
  neutral: {
    browL: { y: 0, r: 0 },
    browR: { y: 0, r: 0 },
    lidL: 0.12,
    lidR: 0.12,
    mouth: { lx: 181, ly: 311, rx: 219, ry: 310, top: 311, bottom: 316 },
    blush: 0.15,
  },
  wink: {
    browL: { y: -3, r: -4 },
    browR: { y: 4, r: 7 },
    lidL: 0.1,
    lidR: 1,
    happyR: true,
    mouth: { lx: 175, ly: 306, rx: 227, ry: 302, top: 311, bottom: 322 },
    teeth: 0.8,
    blush: 0.4,
  },
  smile: {
    browL: { y: -4, r: -2 },
    browR: { y: -4, r: 2 },
    lidL: 0.4,
    lidR: 0.4,
    mouth: { lx: 167, ly: 302, rx: 233, ry: 302, top: 309, bottom: 334 },
    teeth: 1,
    blush: 0.55,
  },
  raised: {
    browL: { y: 4, r: 9 },
    browR: { y: -13, r: -6 },
    lidL: 0.38,
    lidR: 0,
    mouth: { lx: 182, ly: 314, rx: 218, ry: 310, top: 312, bottom: 315 },
    look: [-0.8, 0],
  },
  thinking: {
    browL: { y: -9, r: -7 },
    browR: { y: 2, r: 6 },
    lidL: 0.15,
    lidR: 0.25,
    mouth: { lx: 185, ly: 314, rx: 207, ry: 312, mx: 195, top: 310, bottom: 318 },
    look: [-0.7, -0.9],
  },
  smirk: {
    browL: { y: 1, r: 3 },
    browR: { y: -6, r: -5 },
    lidL: 0.45,
    lidR: 0.4,
    mouth: { lx: 183, ly: 315, rx: 227, ry: 303, top: 312, bottom: 317 },
    blush: 0.25,
    look: [0.8, 0],
  },
  huff: {
    browL: { y: 7, r: 17 },
    browR: { y: 7, r: -17 },
    lidL: 0.32,
    lidR: 0.32,
    mouth: { lx: 184, ly: 319, rx: 216, ry: 319, top: 311, bottom: 314 },
  },
  money: {
    browL: { y: -9, r: -5 },
    browR: { y: -9, r: 5 },
    lidL: 0,
    lidR: 0,
    dollarEyes: true,
    mouth: { lx: 168, ly: 301, rx: 232, ry: 301, top: 308, bottom: 336 },
    teeth: 1,
    bill: 1,
    blush: 0.5,
  },
  exhale: {
    browL: { y: -3, r: 4 },
    browR: { y: -3, r: -4 },
    lidL: 0.88,
    lidR: 0.88,
    mouth: { lx: 203, ly: 314, rx: 223, ry: 314, mx: 213, top: 307, bottom: 322 },
  },
  cool: {
    browL: { y: -1, r: 0 },
    browR: { y: -7, r: -5 },
    lidL: 0.3,
    lidR: 0.3,
    mouth: { lx: 180, ly: 313, rx: 227, ry: 304, top: 312, bottom: 317 },
  },
}

const f = (n: number) => n.toFixed(1)

/** Every mouth has the same command structure, so Framer Motion can morph between them. */
function mouthPath({ lx, ly, rx, ry, mx = (lx + rx) / 2, top, bottom }: MouthShape) {
  const k = (rx - lx) / 4
  return `M ${f(lx)} ${f(ly)} C ${f(lx + k * 0.6)} ${f(top)} ${f(mx - k)} ${f(top)} ${f(mx)} ${f(top)} C ${f(mx + k)} ${f(top)} ${f(rx - k * 0.6)} ${f(top)} ${f(rx)} ${f(ry)} C ${f(rx - k * 0.6)} ${f(bottom)} ${f(mx + k)} ${f(bottom)} ${f(mx)} ${f(bottom)} C ${f(mx - k)} ${f(bottom)} ${f(lx + k * 0.6)} ${f(bottom)} ${f(lx)} ${f(ly)} Z`
}

/** Frame colours cycled by clicking; 'shades' swaps in sunglasses (😎). */
export const GLASSES_COLORS = ['#1a1a1a', '#B600A8', '#7621B0', '#BE4C00', '#C9A227', '#1E88E5', 'shades'] as const

const SPRING = { type: 'spring', stiffness: 320, damping: 24 } as const
const SKIN = '#d69a76'
const SKIN_SHADE = '#b97c5a'
const HAIR = '#18110e'
const LASH = '#1c130f'

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

type MasabCharacterProps = {
  /** Hero scroll progress (0 at the top → 1 once the hero has scrolled away). Drives anger + nose smoke. */
  progress?: MotionValue<number>
  /** Lock an expression (used for previews). */
  forceExpression?: CharacterExpression
  /** Lock the glasses colour index (used for previews). */
  forceGlasses?: number
  className?: string
}

export function MasabCharacter({ progress, forceExpression, forceGlasses, className = '' }: MasabCharacterProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${uid}-${name}`
  const ref = useRef<SVGSVGElement>(null)
  const reduceMotion = useReducedMotion()

  const fallbackProgress = useMotionValue(0)
  const p = progress ?? fallbackProgress

  const [zone, setZone] = useState<CharacterExpression>('neutral')
  const [temporary, setTemporary] = useState<CharacterExpression | null>(null)
  const [glasses, setGlasses] = useState(0)
  const [blink, setBlink] = useState(false)
  const [angry, setAngry] = useState(false)

  const glassesIndex = forceGlasses ?? glasses
  const shades = GLASSES_COLORS[glassesIndex] === 'shades'
  const frameColor = shades ? '#C9A227' : GLASSES_COLORS[glassesIndex]

  // Priority: preview lock → scrolling anger → one-off reactions → sunglasses → cursor zone.
  const expression: CharacterExpression =
    forceExpression ?? (angry ? 'huff' : (temporary ?? (shades ? 'cool' : zone)))
  const face = FACES[expression]

  /* ---------- look direction (eyes + face turn) ---------- */
  const lookX = useMotionValue(0)
  const lookY = useMotionValue(0)
  const sx = useSpring(lookX, { stiffness: 140, damping: 18 })
  const sy = useSpring(lookY, { stiffness: 140, damping: 18 })
  const eyeX = useTransform(sx, (v) => v * 6)
  const eyeY = useTransform(sy, (v) => v * 4)
  const featuresX = useTransform(sx, (v) => v * 9)
  const featuresY = useTransform(sy, (v) => v * 6)
  const hairX = useTransform(sx, (v) => v * 4)
  const hairY = useTransform(sy, (v) => v * 2)
  const earsX = useTransform(sx, (v) => v * -3)
  const headRotate = useTransform(sx, (v) => v * 3)

  useEffect(() => {
    if (face.look) {
      lookX.set(face.look[0])
      lookY.set(face.look[1])
    }
  }, [face.look, lookX, lookY])

  /* ---------- anger, driven by scroll (fully reversible) ---------- */
  const anger = useTransform(p, [0.02, 0.28], [0, 1], { clamp: true })
  const redOpacity = useTransform(anger, (v) => v * 0.85)
  const peaked = useRef(false)

  useMotionValueEvent(p, 'change', (v) => {
    const isAngry = v > 0.03
    setAngry((previous) => (previous === isAngry ? previous : isAngry))
    if (v > 0.3) peaked.current = true
    // Back at the top after the smoke: 🤑 money face.
    if (v < 0.015 && peaked.current) {
      peaked.current = false
      setTemporary('money')
      window.setTimeout(() => setTemporary((t) => (t === 'money' ? null : t)), 2000)
    }
  })

  /* ---------- cursor zones, clicks, idle behaviour ---------- */
  const press = useMotionValue(1)
  const pressScale = useSpring(press, { stiffness: 500, damping: 14 })

  useEffect(() => {
    if (forceExpression !== undefined) return
    const svg = ref.current
    if (!svg) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let frame = 0
    let x = 0
    let y = 0
    let idleTimer = 0
    let autoTimer = 0

    const scheduleIdle = () => {
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        setTemporary((t) => t ?? 'exhale') // 😮‍💨 when left alone for a while (never over another reaction)
        window.setTimeout(() => setTemporary((t) => (t === 'exhale' ? null : t)), 2200)
      }, 8000)
    }

    const pick = () => {
      frame = 0
      const r = svg.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height * 0.52
      const dx = x - cx
      const dy = y - cy
      const rangeX = r.width * 0.5 + 420
      const rangeY = r.height * 0.5 + 420
      lookX.set(Math.max(-1, Math.min(1, dx / rangeX)))
      lookY.set(Math.max(-1, Math.min(1, dy / rangeY)))
      if (Math.abs(dx) > rangeX || Math.abs(dy) > rangeY) {
        setZone('neutral')
        return
      }
      const onFace = Math.hypot(dx / (r.width * 0.28), dy / (r.height * 0.26)) < 1
      let next: CharacterExpression
      if (onFace) next = 'wink'
      else if (Math.abs(dx) > Math.abs(dy)) next = dx < 0 ? 'raised' : 'smirk'
      else next = dy < 0 ? 'thinking' : 'smile'
      setZone(next)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(pick)
      scheduleIdle()
    }

    const onDown = (event: PointerEvent) => {
      const r = svg.getBoundingClientRect()
      const near =
        event.clientX > r.left - 40 &&
        event.clientX < r.right + 40 &&
        event.clientY > r.top - 40 &&
        event.clientY < r.bottom + 40
      if (!near) return
      press.set(0.93)
      window.setTimeout(() => press.set(1), 110)
      setGlasses((g) => (g + 1) % GLASSES_COLORS.length) // click → new glasses colour
    }

    const onLeave = () => {
      lookX.set(0)
      lookY.set(0)
      setZone('neutral')
    }

    // Touch screens: no cursor, so the character plays through its faces by itself.
    const autoplay = ['neutral', 'smile', 'wink', 'smirk', 'raised', 'thinking'] as const
    let step = 0
    if (!fine) {
      autoTimer = window.setInterval(() => {
        step = (step + 1) % autoplay.length
        setZone(autoplay[step])
        lookX.set(Math.sin(step * 1.7) * 0.6)
        lookY.set(Math.cos(step * 1.3) * 0.3)
      }, 2600)
    } else {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', onLeave)
      scheduleIdle()
    }
    window.addEventListener('pointerdown', onDown, { passive: true })
    // Scrolling counts as activity too.
    const onScroll = () => {
      if (fine) scheduleIdle()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.clearTimeout(idleTimer)
      window.clearInterval(autoTimer)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [forceExpression, lookX, lookY, press])

  // Natural blinking.
  useEffect(() => {
    if (forceExpression !== undefined || reduceMotion) return
    let timer = 0
    const loop = () => {
      timer = window.setTimeout(() => {
        setBlink(true)
        window.setTimeout(() => setBlink(false), 130)
        loop()
      }, 2400 + Math.random() * 3200)
    }
    loop()
    return () => window.clearTimeout(timer)
  }, [forceExpression, reduceMotion])

  const canBlink = !face.happyL && !face.happyR && !face.dollarEyes && face.lidL < 0.6 && face.lidR < 0.6 && !shades
  // Sunglasses come off for the 🤑 face so the dollar eyes show.
  const wearingShades = shades && !face.dollarEyes
  const lidL = blink && canBlink ? 1 : face.lidL
  const lidR = blink && canBlink ? 1 : face.lidR

  return (
    <motion.svg
      ref={ref}
      viewBox="0 0 400 470"
      role="img"
      aria-label="Cartoon of Masab Hassan"
      className={`block h-auto w-full overflow-visible ${className}`}
      style={{ scale: pressScale }}
    >
      <defs>
        <radialGradient id={id('skin')} cx="0.42" cy="0.36" r="0.72">
          <stop offset="0%" stopColor="#f0bb97" />
          <stop offset="55%" stopColor={SKIN} />
          <stop offset="100%" stopColor="#a8694a" />
        </radialGradient>
        <radialGradient id={id('red')} cx="0.5" cy="0.45" r="0.65">
          <stop offset="0%" stopColor="#ff3a2e" />
          <stop offset="100%" stopColor="#b3141a" />
        </radialGradient>
        <linearGradient id={id('hair')} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#3a2a22" />
          <stop offset="45%" stopColor="#1f1612" />
          <stop offset="100%" stopColor={HAIR} />
        </linearGradient>
        <radialGradient id={id('beard')} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0%" stopColor="#47362d" />
          <stop offset="100%" stopColor="#1b130f" />
        </radialGradient>
        <radialGradient id={id('iris')} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#8a5a34" />
          <stop offset="100%" stopColor="#3a2312" />
        </radialGradient>
        <linearGradient id={id('shades')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3a46" />
          <stop offset="100%" stopColor="#08080c" />
        </linearGradient>
        <linearGradient id={id('jacket')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c7a47c" />
          <stop offset="100%" stopColor="#9c7a55" />
        </linearGradient>
        <radialGradient id={id('puff')}>
          <stop offset="0%" stopColor="#eef0f4" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#d6dae2" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#c9ced8" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id('eyeL')}>
          <ellipse cx="162" cy="229" rx="19" ry="14" />
        </clipPath>
        <clipPath id={id('eyeR')}>
          <ellipse cx="238" cy="229" rx="19" ry="14" />
        </clipPath>
        <clipPath id={id('mouth')}>
          <motion.path initial={false} animate={{ d: mouthPath(face.mouth) }} transition={SPRING} />
        </clipPath>
      </defs>

      {/* Idle breathing + anger tremble */}
      <motion.g
        animate={
          reduceMotion
            ? undefined
            : expression === 'huff'
              ? { x: [0, -2.5, 2.5, -1.5, 1.5, 0], y: 0 }
              : { x: 0, y: [0, -5, 0] }
        }
        transition={
          expression === 'huff'
            ? { duration: 0.35, repeat: Infinity }
            : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* ---------- shoulders: beige puffer + dark tee ---------- */}
        <path d="M 88 470 C 96 424 132 400 166 392 L 200 436 L 234 392 C 268 400 304 424 312 470 Z" fill={`url(#${id('jacket')})`} />
        <path d="M 112 440 C 130 424 150 414 168 408 M 288 440 C 270 424 250 414 232 408" stroke="#8f6e4b" strokeWidth="2.5" fill="none" opacity="0.6" />
        <path d="M 166 392 L 200 436 L 234 392 C 222 400 178 400 166 392 Z" fill="#26211e" />

        <motion.g style={{ rotate: headRotate, transformOrigin: '200px 400px' }}>
          {/* ---------- neck ---------- */}
          <path d="M 168 318 L 168 404 C 182 414 218 414 232 404 L 232 318 Z" fill={SKIN_SHADE} />
          <motion.path d="M 168 318 L 168 404 C 182 414 218 414 232 404 L 232 318 Z" fill={`url(#${id('red')})`} style={{ opacity: redOpacity, mixBlendMode: 'multiply' }} />

          {/* ---------- back hair ---------- */}
          <motion.path
            d="M 104 226 C 92 168 110 108 160 82 C 198 63 252 66 284 92 C 312 116 312 176 298 226 C 292 198 282 180 268 170 C 240 152 162 152 134 168 C 120 178 110 198 104 226 Z"
            fill={HAIR}
            style={{ x: hairX, y: hairY }}
          />

          {/* ---------- ears ---------- */}
          <motion.g style={{ x: earsX }}>
            <path d="M 114 214 C 98 204 84 222 88 244 C 91 263 103 272 117 266 Z" fill={SKIN_SHADE} />
            <path d="M 109 226 C 100 224 95 236 98 247 C 100 255 105 258 110 255" stroke="#94573d" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 286 214 C 302 204 316 222 312 244 C 309 263 297 272 283 266 Z" fill={SKIN_SHADE} />
            <path d="M 291 226 C 300 224 305 236 302 247 C 300 255 295 258 290 255" stroke="#94573d" strokeWidth="3" fill="none" strokeLinecap="round" />
            <motion.g style={{ opacity: redOpacity, mixBlendMode: 'multiply' }}>
              <path d="M 114 214 C 98 204 84 222 88 244 C 91 263 103 272 117 266 Z" fill={`url(#${id('red')})`} />
              <path d="M 286 214 C 302 204 316 222 312 244 C 309 263 297 272 283 266 Z" fill={`url(#${id('red')})`} />
            </motion.g>
          </motion.g>

          {/* ---------- head ---------- */}
          <path
            d="M 200 126 C 254 126 294 160 294 222 C 294 266 288 300 270 326 C 254 350 228 366 200 368 C 172 366 146 350 130 326 C 112 300 106 266 106 222 C 106 160 146 126 200 126 Z"
            fill={`url(#${id('skin')})`}
          />
          {/* anger: the face flushes red as you scroll down */}
          <motion.path
            d="M 200 126 C 254 126 294 160 294 222 C 294 266 288 300 270 326 C 254 350 228 366 200 368 C 172 366 146 350 130 326 C 112 300 106 266 106 222 C 106 160 146 126 200 126 Z"
            fill={`url(#${id('red')})`}
            style={{ opacity: redOpacity, mixBlendMode: 'multiply' }}
          />

          <motion.g style={{ x: featuresX, y: featuresY }}>
            {/* cheek blush */}
            <motion.g initial={false} animate={{ opacity: (face.blush ?? 0) * 0.55 }} transition={SPRING}>
              <ellipse cx="146" cy="268" rx="17" ry="9" fill="#ff8a7a" />
              <ellipse cx="254" cy="268" rx="17" ry="9" fill="#ff8a7a" />
            </motion.g>

            {/* ---------- beard + moustache ---------- */}
            <path
              d="M 106 224 C 104 272 114 316 138 344 C 158 368 180 380 200 382 C 220 380 242 368 262 344 C 286 316 296 272 294 224 L 284 226 C 284 254 277 276 262 289 C 250 297 238 293 226 295 C 214 295 207 291 200 293 C 193 291 186 295 174 295 C 162 293 150 297 138 289 C 123 276 116 254 116 226 Z"
              fill={`url(#${id('beard')})`}
            />
            <g stroke="#4a382e" strokeWidth="2" strokeLinecap="round" opacity="0.35" fill="none">
              <path d="M 130 300 q 4 10 2 18 M 148 322 q 4 10 2 18 M 168 340 q 3 9 1 16 M 232 340 q -3 9 -1 16 M 252 322 q -4 10 -2 18 M 270 300 q -4 10 -2 18" />
              <path d="M 188 356 q 2 8 0 14 M 212 356 q -2 8 0 14 M 122 266 q 3 9 1 16 M 278 266 q -3 9 -1 16 M 200 362 q 1 7 0 12" />
            </g>
            <path
              d="M 168 302 C 176 291 191 288 200 293 C 209 288 224 291 232 302 C 223 299 210 299 200 302 C 190 299 177 299 168 302 Z"
              fill="#120c09"
            />

            {/* ---------- mouth ---------- */}
            <motion.path
              initial={false}
              animate={{ d: mouthPath(face.mouth) }}
              transition={SPRING}
              fill="#3d1515"
              stroke="#b06656"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <g clipPath={`url(#${id('mouth')})`}>
              <motion.rect
                x="160"
                y="296"
                width="80"
                height="14"
                rx="4"
                fill="#f6f1ea"
                initial={false}
                animate={{ opacity: face.teeth ?? 0 }}
                transition={SPRING}
              />
            </g>
            {/* 🤑 tongue: a green banknote */}
            <motion.g
              initial={false}
              animate={{ opacity: face.bill ?? 0, y: face.bill ? 0 : -14, rotate: face.bill ? -6 : 0 }}
              transition={SPRING}
              style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
            >
              <rect x="183" y="317" width="34" height="42" rx="5" fill="#3fa75a" stroke="#1f6e36" strokeWidth="2" />
              <rect x="187.5" y="321.5" width="25" height="33" rx="3" fill="none" stroke="#a6e6b6" strokeWidth="1.5" opacity="0.8" />
              <text x="200" y="346" textAnchor="middle" fontSize="21" fontWeight="900" fill="#1f6e36" fontFamily="inherit">
                $
              </text>
            </motion.g>

            {/* 😮‍💨 little puff of air from the mouth */}
            <motion.g
              initial={false}
              animate={
                expression === 'exhale'
                  ? { opacity: [0, 0.9, 0], x: [0, 26, 52], y: [0, 4, -6], scale: [0.4, 1, 1.4] }
                  : { opacity: 0 }
              }
              transition={expression === 'exhale' ? { duration: 1.6, repeat: Infinity, ease: 'easeOut' } : { duration: 0.2 }}
            >
              <circle cx="232" cy="316" r="9" fill={`url(#${id('puff')})`} />
              <circle cx="244" cy="310" r="7" fill={`url(#${id('puff')})`} />
            </motion.g>

            {/* ---------- nose ---------- */}
            <path
              d="M 195 236 C 194 250 185 262 185 271 C 185 280 194 283 200 282 C 206 283 215 280 215 271 C 215 262 206 250 205 236 Z"
              fill={SKIN_SHADE}
              opacity="0.55"
            />
            <ellipse cx="201" cy="258" rx="3" ry="9" fill="#fff" opacity="0.22" />
            <motion.g
              initial={false}
              animate={{ scale: expression === 'huff' ? 1.35 : 1 }}
              transition={SPRING}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <ellipse cx="191" cy="275" rx="3.8" ry="2.6" fill="#5a3022" />
              <ellipse cx="209" cy="275" rx="3.8" ry="2.6" fill="#5a3022" />
            </motion.g>

            {/* ---------- eyes ---------- */}
            <Eye
              cx={162}
              cy={229}
              clipId={id('eyeL')}
              irisId={id('iris')}
              lid={lidL}
              happy={!!face.happyL}
              dollar={!!face.dollarEyes}
              pupil={face.pupilL ?? 1}
              eyeX={eyeX}
              eyeY={eyeY}
            />
            <Eye
              cx={238}
              cy={229}
              clipId={id('eyeR')}
              irisId={id('iris')}
              lid={lidR}
              happy={!!face.happyR}
              dollar={!!face.dollarEyes}
              pupil={face.pupilR ?? 1}
              eyeX={eyeX}
              eyeY={eyeY}
            />

            {/* ---------- eyebrows ---------- */}
            <motion.path
              d="M 134 206 C 142 193 161 187 185 190 C 189 191 190 197 187 200 C 166 197 150 201 138 209 C 135 211 132 209 134 206 Z"
              fill={HAIR}
              initial={false}
              animate={{ y: face.browL.y, rotate: face.browL.r }}
              transition={SPRING}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <motion.path
              d="M 266 206 C 258 193 239 187 215 190 C 211 191 210 197 213 200 C 234 197 250 201 262 209 C 265 211 268 209 266 206 Z"
              fill={HAIR}
              initial={false}
              animate={{ y: face.browR.y, rotate: face.browR.r }}
              transition={SPRING}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />

            {/* ---------- glasses (click to change colour) ---------- */}
            <g strokeLinejoin="round" strokeLinecap="round">
              <motion.rect
                x="130"
                y="207"
                width="64"
                height="45"
                rx="15"
                initial={false}
                animate={{ stroke: frameColor }}
                transition={{ duration: 0.35 }}
                strokeWidth="5.5"
                fill="#ffffff"
                fillOpacity="0.07"
              />
              <motion.rect
                x="206"
                y="207"
                width="64"
                height="45"
                rx="15"
                initial={false}
                animate={{ stroke: frameColor }}
                transition={{ duration: 0.35 }}
                strokeWidth="5.5"
                fill="#ffffff"
                fillOpacity="0.07"
              />
              {/* sunglasses lenses */}
              <motion.g initial={false} animate={{ opacity: wearingShades ? 1 : 0, y: wearingShades ? 0 : -14 }} transition={SPRING}>
                <rect x="132.5" y="209.5" width="59" height="40" rx="13" fill={`url(#${id('shades')})`} />
                <rect x="208.5" y="209.5" width="59" height="40" rx="13" fill={`url(#${id('shades')})`} />
              </motion.g>
              <motion.path
                d="M 194 225 C 197 219 203 219 206 225"
                fill="none"
                strokeWidth="5"
                initial={false}
                animate={{ stroke: frameColor }}
                transition={{ duration: 0.35 }}
              />
              <motion.path
                d="M 130 222 L 110 216 M 270 222 L 290 216"
                fill="none"
                strokeWidth="5"
                initial={false}
                animate={{ stroke: frameColor }}
                transition={{ duration: 0.35 }}
              />
              {/* lens glare */}
              <path d="M 141 246 L 157 214 M 152 246 L 162 226 M 217 246 L 233 214 M 228 246 L 238 226" stroke="#ffffff" strokeWidth="4" opacity="0.22" />
            </g>

            {/* ---------- 😤 nose smoke, tied to scroll (goes back in on scroll up) ---------- */}
            {!reduceMotion &&
              PUFFS.map((puff, index) => (
                <NosePuff key={index} index={index} progress={p} fill={`url(#${id('puff')})`} {...puff} />
              ))}
          </motion.g>

          {/* ---------- front hair: textured, swept-up quiff ---------- */}
          <motion.g style={{ x: hairX, y: hairY }}>
            <path
              d="M 108 204 C 98 146 124 94 176 72 C 224 52 284 62 304 104 C 316 132 308 174 294 204 C 282 180 264 168 240 162 C 214 156 186 157 162 165 C 138 173 120 186 108 204 Z"
              fill={HAIR}
            />
            {LOCKS.map((lock, index) => (
              <g key={index}>
                <path d={lock.d} fill={index % 2 ? `url(#${id('hair')})` : '#211813'} />
                <path d={lock.shine} stroke="#6a5446" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
              </g>
            ))}
            {/* short faded sides */}
            <path d="M 106 226 C 103 206 107 190 116 178 L 123 224 Z" fill={HAIR} opacity="0.8" />
            <path d="M 294 226 C 297 206 293 190 284 178 L 277 224 Z" fill={HAIR} opacity="0.8" />
          </motion.g>
        </motion.g>
      </motion.g>
    </motion.svg>
  )
}

/** Forehead hairline (matches the bottom edge of the hair mass). */
function hairlineY(x: number) {
  const pts: [number, number][] = [[108, 204], [140, 176], [162, 165], [186, 158], [214, 156], [240, 162], [262, 168], [282, 180], [294, 204]]
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0)
  }
  return pts[pts.length - 1][1]
}

/** Hair locks: curved tufts that sit on the hairline and sweep up and back. */
function lock(bx: number, _by: number, tx: number, ty: number, w: number, bend: number) {
  const lx = bx - w / 2
  const rx = bx + w / 2
  const ly = hairlineY(lx) + 2
  const ry = hairlineY(rx) + 2
  const by = (ly + ry) / 2
  return {
    d: `M ${lx} ${ly} C ${lx - bend} ${ly - 40} ${tx - 18} ${ty + 6} ${tx} ${ty} C ${tx + 16} ${ty + 6} ${rx + bend * 0.3} ${ry - 34} ${rx} ${ry} Z`,
    shine: `M ${bx - w * 0.15} ${by - 10} C ${bx - w * 0.3 - bend * 0.4} ${by - 40} ${tx - 4} ${ty + 30} ${tx + 2} ${ty + 12}`,
  }
}

const LOCKS = [
  lock(140, 178, 112, 104, 44, 12),
  lock(166, 165, 128, 82, 48, 16),
  lock(194, 159, 150, 68, 52, 16),
  lock(224, 159, 180, 62, 52, 14),
  lock(252, 164, 214, 64, 48, 12),
  lock(276, 177, 250, 78, 42, 8),
  lock(292, 199, 286, 108, 30, 4),
]

/* ------------------------------------------------------------------ */
/*  Eye                                                                */
/* ------------------------------------------------------------------ */

type EyeProps = {
  cx: number
  cy: number
  clipId: string
  irisId: string
  lid: number
  happy: boolean
  dollar: boolean
  pupil: number
  eyeX: MotionValue<number>
  eyeY: MotionValue<number>
}

function Eye({ cx, cy, clipId, irisId, lid, happy, dollar, pupil, eyeX, eyeY }: EyeProps) {
  return (
    <g>
      <motion.g initial={false} animate={{ opacity: happy || dollar ? 0 : 1 }} transition={{ duration: 0.12 }}>
        <g clipPath={`url(#${clipId})`}>
          <ellipse cx={cx} cy={cy} rx="19" ry="14" fill="#f8f4ef" />
          <motion.g style={{ x: eyeX, y: eyeY }}>
            <circle cx={cx} cy={cy + 1} r="10.5" fill={`url(#${irisId})`} />
            <motion.circle
              cx={cx}
              cy={cy + 1}
              r="5.2"
              fill="#0f0906"
              initial={false}
              animate={{ scale: pupil }}
              transition={SPRING}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <circle cx={cx - 3.5} cy={cy - 3} r="2.8" fill="#ffffff" />
          </motion.g>
          {/* upper eyelid slides down: 0 = open, 1 = closed */}
          <motion.ellipse
            cx={cx}
            rx="24"
            ry="16"
            fill={SKIN}
            stroke={LASH}
            strokeWidth="3"
            initial={false}
            animate={{ cy: cy - 30 + lid * 28 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
          />
        </g>
        <motion.path
          d={`M ${cx - 20} ${cy + 1} C ${cx - 14} ${cy - 17} ${cx + 14} ${cy - 17} ${cx + 20} ${cy + 1}`}
          stroke={LASH}
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: Math.max(0, 1 - lid * 1.6) }}
          transition={{ duration: 0.12 }}
        />
      </motion.g>
      {/* 🤑 dollar-sign eye */}
      <motion.text
        x={cx}
        y={cy + 12}
        textAnchor="middle"
        fontSize="36"
        fontWeight="900"
        fill="#34a853"
        stroke="#14562a"
        strokeWidth="1.5"
        fontFamily="inherit"
        initial={false}
        animate={{ opacity: dollar ? 1 : 0, scale: dollar ? 1 : 0.4 }}
        transition={SPRING}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        $
      </motion.text>
      {/* happy closed eye (wink) */}
      <motion.path
        d={`M ${cx - 17} ${cy + 4} C ${cx - 8} ${cy - 9} ${cx + 8} ${cy - 9} ${cx + 17} ${cy + 4}`}
        stroke={LASH}
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
        initial={false}
        animate={{ opacity: happy ? 1 : 0 }}
        transition={{ duration: 0.12 }}
      />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Nose smoke puffs (scroll-linked, so they reverse on scroll up)     */
/* ------------------------------------------------------------------ */

const PUFFS = Array.from({ length: 14 }, (_, i) => ({
  side: i % 2 === 0 ? -1 : 1,
  start: 0.04 + i * 0.028,
  wobble: (i * 1.7) % 6.28,
  spread: 0.8 + ((i * 37) % 10) / 20,
}))

type NosePuffProps = {
  index: number
  progress: MotionValue<number>
  fill: string
  side: number
  start: number
  wobble: number
  spread: number
}

function NosePuff({ progress, fill, side, start, wobble, spread }: NosePuffProps) {
  const t = useTransform(progress, [start, start + 0.34], [0, 1], { clamp: true })
  const cx = useTransform(t, (v) => 200 + side * (10 + v * 175 * spread) + Math.sin(wobble + v * 5) * 8)
  const cy = useTransform(t, (v) => 282 + v * 44 - v * v * 130)
  const r = useTransform(t, (v) => 2.5 + v * v * 52 * spread + v * 6)
  const opacity = useTransform(t, (v) => (v <= 0 ? 0 : v < 0.12 ? v / 0.12 : 0.95 - v * 0.35))
  return <motion.circle cx={cx} cy={cy} r={r} fill={fill} style={{ opacity }} />
}
