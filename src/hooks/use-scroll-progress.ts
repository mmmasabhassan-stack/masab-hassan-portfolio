'use client'

import { useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

/** Page-level scroll progress (0 → 1). */
export function useScrollProgress() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, (v) => (reduceMotion ? 0 : v))
  return { scrollYProgress, progress }
}
