'use client'

import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'

/**
 * Full-screen smoke for the hero exit: billows out from the nose as you scroll
 * down, fills the screen, then clears as the next section arrives. Scroll-linked,
 * so scrolling back up sucks it all back in.
 */

const BLOBS = [
  { x: 50, y: 58, size: 60, delay: 0 },
  { x: 22, y: 40, size: 70, delay: 0.03 },
  { x: 78, y: 42, size: 70, delay: 0.04 },
  { x: 35, y: 78, size: 66, delay: 0.06 },
  { x: 68, y: 80, size: 66, delay: 0.07 },
  { x: 10, y: 70, size: 62, delay: 0.09 },
  { x: 90, y: 68, size: 62, delay: 0.1 },
  { x: 30, y: 12, size: 72, delay: 0.12 },
  { x: 72, y: 12, size: 72, delay: 0.13 },
  { x: 50, y: 30, size: 76, delay: 0.15 },
  { x: 4, y: 22, size: 60, delay: 0.17 },
  { x: 96, y: 22, size: 60, delay: 0.18 },
]

export function SmokeOverlay({ progress }: { progress: MotionValue<number> }) {
  const reduceMotion = useReducedMotion()
  const visibility = useTransform(progress, [0.3, 0.55, 0.86, 1], [0, 1, 1, 0])
  if (reduceMotion) return null

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45] overflow-hidden" style={{ opacity: visibility }}>
      {BLOBS.map((blob, index) => (
        <Blob key={index} progress={progress} {...blob} />
      ))}
    </motion.div>
  )
}

type BlobProps = {
  progress: MotionValue<number>
  x: number
  y: number
  size: number
  delay: number
}

function Blob({ progress, x, y, size, delay }: BlobProps) {
  const t = useTransform(progress, [0.3 + delay, 0.78 + delay * 0.3], [0, 1], { clamp: true })
  const left = useTransform(t, (v) => `${50 + (x - 50) * v}%`)
  const top = useTransform(t, (v) => `${66 + (y - 66) * v}%`)
  const scale = useTransform(t, (v) => 0.05 + v * 0.95)

  return (
    <motion.div className="absolute" style={{ left, top, width: `${size}vmax`, height: `${size}vmax`, x: '-50%', y: '-50%', scale }}>
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(232,234,240,0.97) 0%, rgba(214,218,226,0.85) 32%, rgba(190,195,205,0.4) 52%, rgba(190,195,205,0) 70%)',
          animation: `creator-smoke-drift ${9 + (size % 5)}s ease-in-out ${-delay * 40}s infinite alternate`,
        }}
      />
    </motion.div>
  )
}
