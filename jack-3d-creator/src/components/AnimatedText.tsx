import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type CSSProperties } from 'react';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * How many characters are mid-reveal at the same moment. Each character still
 * goes 0.2 → 1 in reading order; overlapping the ranges turns the hard
 * letter-by-letter edge into a soft gradient sweep.
 */
const SOFTNESS = 12;

/** Character-by-character, scroll-driven opacity reveal. */
export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });

  // A light spring smooths mouse-wheel steps into one continuous sweep.
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.0005 });

  const characters = Array.from(text);
  const total = characters.length + SOFTNESS;

  return (
    <p ref={ref} className={className} style={style}>
      {/* Screen readers get the sentence once, not 200+ separate letters. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {characters.map((character, index) => (
          <Character
            key={index}
            character={character}
            progress={progress}
            range={[index / total, (index + SOFTNESS) / total]}
          />
        ))}
      </span>
    </p>
  );
}

type CharacterProps = {
  character: string;
  progress: MotionValue<number>;
  range: [number, number];
};

function Character({ character, progress, range }: CharacterProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative">
      {/* Invisible placeholder keeps layout and line-wrapping exact. */}
      <span className="invisible">{character}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {character}
      </motion.span>
    </span>
  );
}
