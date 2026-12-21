'use client'

import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export type Expression = 'neutral' | 'left' | 'right' | 'up' | 'down' | 'face' | 'press'

export type LivingPortraitProps = {
  /** Default image (also used for any expression you have not supplied). */
  src: string
  alt: string
  width: number
  height: number
  /** Optional expression images, e.g. { left: '/images/character/left.png', face: '/images/character/wink.png' }. */
  expressions?: Partial<Record<Exclude<Expression, 'neutral'>, string>>
  sizes?: string
  className?: string
  imageClassName?: string
}

/** How far (px, beyond the portrait's edges) the character still notices the cursor. */
const AWARENESS = 420

/**
 * "Living portrait": the character reacts to the cursor.
 * - Tilts in 3D toward the cursor and breathes gently while idle.
 * - With expression images supplied, it swaps expression by where the cursor is:
 *   left / right / up / down of the face, right on the face ("face"), and on click ("press").
 * - Clicking near it gives a squash-and-bounce.
 */
export function LivingPortrait({
  src,
  alt,
  width,
  height,
  expressions = {},
  sizes,
  className = '',
  imageClassName = '',
}: LivingPortraitProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [expression, setExpression] = useState<Expression>('neutral')

  // Normalised cursor position relative to the portrait centre (-1..1), springy.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 })
  const rotateY = useTransform(sx, [-1, 1], [-14, 14])
  const rotateX = useTransform(sy, [-1, 1], [10, -10])
  const shiftX = useTransform(sx, [-1, 1], [-18, 18])
  const shiftY = useTransform(sy, [-1, 1], [-10, 10])

  const press = useMotionValue(1)
  const pressScale = useSpring(press, { stiffness: 500, damping: 14 })

  useEffect(() => {
    const element = ref.current
    if (!element || reduceMotion) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let x = 0
    let y = 0
    let pressTimer = 0

    const pick = () => {
      frame = 0
      const r = element.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height * 0.42 // the face sits a little above centre
      const dx = x - cx
      const dy = y - cy
      const rangeX = r.width / 2 + AWARENESS
      const rangeY = r.height / 2 + AWARENESS
      const inRange = Math.abs(dx) < rangeX && Math.abs(dy) < rangeY

      if (!inRange) {
        px.set(0)
        py.set(0)
        setExpression((e) => (e === 'press' ? e : 'neutral'))
        return
      }
      px.set(Math.max(-1, Math.min(1, dx / rangeX)))
      py.set(Math.max(-1, Math.min(1, dy / rangeY)))

      const onFace = Math.hypot(dx / (r.width * 0.32), dy / (r.height * 0.3)) < 1
      let next: Expression
      if (onFace) next = 'face'
      else if (Math.abs(dx) > Math.abs(dy)) next = dx < 0 ? 'left' : 'right'
      else next = dy < 0 ? 'up' : 'down'
      setExpression((e) => (e === 'press' ? e : next))
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(pick)
    }

    const onDown = (event: PointerEvent) => {
      const r = element.getBoundingClientRect()
      const near =
        event.clientX > r.left - 60 && event.clientX < r.right + 60 && event.clientY > r.top - 60 && event.clientY < r.bottom + 60
      if (!near) return
      press.set(0.92)
      window.setTimeout(() => press.set(1), 120)
      setExpression('press')
      window.clearTimeout(pressTimer)
      pressTimer = window.setTimeout(() => {
        setExpression('neutral')
        if (!frame) frame = requestAnimationFrame(pick)
      }, 900)
    }

    const onLeave = () => {
      px.set(0)
      py.set(0)
      setExpression('neutral')
    }

    if (fine.matches) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', onLeave)
    }
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.clearTimeout(pressTimer)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [px, py, press, reduceMotion])

  // Every image is stacked and preloaded; only the active one is visible (crossfade).
  const layers: [Expression, string][] = [
    ['neutral', src],
    ...(Object.entries(expressions) as [Expression, string][]).filter(([, url]) => Boolean(url)),
  ]
  const active = layers.some(([key]) => key === expression) ? expression : 'neutral'

  return (
    <div ref={ref} className={className} style={{ perspective: 900 }}>
      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY, x: shiftX, y: shiftY, scale: pressScale }}
        animate={reduceMotion ? undefined : { translateY: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {layers.map(([key, url], index) => (
          <Image
            key={key}
            src={url}
            alt={index === 0 ? alt : ''}
            aria-hidden={index === 0 ? undefined : true}
            width={width}
            height={height}
            priority={index === 0}
            sizes={sizes}
            draggable={false}
            className={`${imageClassName} ${index === 0 ? 'relative' : 'absolute inset-0'} block h-auto w-full transition-opacity duration-200 select-none`}
            style={{ opacity: key === active ? 1 : 0 }}
          />
        ))}
      </motion.div>
    </div>
  )
}
