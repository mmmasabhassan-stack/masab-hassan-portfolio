'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'

type AnimatedTextProps = {
  text: string
  className?: string
  style?: CSSProperties
}

/** Characters mid-reveal at once: a soft gradient sweep instead of a hard letter edge. */
const SOFTNESS = 12

/** Character-by-character, scroll-driven opacity reveal (0.2 → 1). */
export function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })

  const characters = Array.from(text)
  const total = characters.length + SOFTNESS

  return (
    <p ref={ref} className={className} style={style}>
      {/* Screen readers get the sentence once, not hundreds of separate letters. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {characters.map((character, index) => (
          <Character
            key={index}
            character={character}
            progress={scrollYProgress}
            range={[index / total, (index + SOFTNESS) / total]}
          />
        ))}
      </span>
    </p>
  )
}

type CharacterProps = {
  character: string
  progress: MotionValue<number>
  range: [number, number]
}

function Character({ character, progress, range }: CharacterProps) {
  const opacity = useTransform(progress, range, [0.2, 1])

  return (
    <span className="relative">
      <span className="invisible">{character}</span>
      <motion.span className="absolute top-0 left-0" style={{ opacity }}>
        {character}
      </motion.span>
    </span>
  )
}
