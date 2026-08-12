'use client'

import { useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

/** Scroll-linked parallax for a target element. */
export function useParallax(offset = 40) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [offset, -offset],
  ) as MotionValue<number>

  return { ref, y, scrollYProgress }
}
