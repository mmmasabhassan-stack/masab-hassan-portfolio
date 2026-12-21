import { motion } from 'framer-motion';
import type { CSSProperties, ElementType, ReactNode } from 'react';

type FadeInTag = 'div' | 'section' | 'article' | 'nav' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'ul' | 'li';

/** Spec easing (CSS "ease"). */
export const FADE_EASE = [0.25, 0.1, 0.25, 1] as const;

// motion.create() runs once per tag and is cached. Creating motion components
// inside render would hand React a new component type every render and remount it.
const motionComponents = new Map<FadeInTag, ElementType>();

function getMotionComponent(tag: FadeInTag): ElementType {
  let component = motionComponents.get(tag);
  if (!component) {
    component = motion.create(tag) as unknown as ElementType;
    motionComponents.set(tag, component);
  }
  return component;
}

type FadeInProps = {
  as?: FadeInTag;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
};

export default function FadeIn({
  as = 'div',
  children,
  className,
  style,
  id,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: FadeInProps) {
  const Component = getMotionComponent(as);

  return (
    <Component
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: FADE_EASE }}
    >
      {children}
    </Component>
  );
}
