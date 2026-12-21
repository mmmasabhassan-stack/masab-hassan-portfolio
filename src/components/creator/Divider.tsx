'use client'

import { motion } from 'framer-motion'

const LINE_EASE = [0.22, 1, 0.36, 1] as const

type DividerProps = {
  delay?: number
  bottom?: boolean
  color?: string
}

/** 1px rule that draws itself left-to-right when it enters the viewport. */
export function Divider({ delay = 0, bottom = false, color = 'rgba(12, 12, 12, 0.15)' }: DividerProps) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute inset-x-0 h-px origin-left ${bottom ? 'bottom-0' : 'top-0'}`}
      style={{ backgroundColor: color }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 1.2, delay, ease: LINE_EASE }}
    />
  )
}
