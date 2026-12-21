import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import { ABOUT_OBJECTS, ABOUT_TEXT, type CornerObject } from '../data/content';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-screen items-center justify-center px-5 py-20 sm:px-8 md:px-10"
      style={{ overflowX: 'clip' }}
    >
      {ABOUT_OBJECTS.map((object) => (
        <FloatingObject key={object.src} object={object} progress={scrollYProgress} />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        {/* #contact target: lands the button mid-screen instead of flush to the top */}
        <FadeIn id="contact" className="scroll-mt-[45vh]">
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

type FloatingObjectProps = {
  object: CornerObject;
  progress: MotionValue<number>;
};

/** Corner 3D object: slides in from its side, then floats with a touch of scroll parallax. */
function FloatingObject({ object, progress }: FloatingObjectProps) {
  const reduceMotion = useReducedMotion();
  const travel = reduceMotion ? 0 : object.parallax;
  const y = useTransform(progress, [0, 1], [travel, -travel]);

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute z-0 ${object.className}`}>
      <FadeIn delay={object.fade.delay} x={object.fade.x} y={0} duration={0.9}>
        <motion.div style={{ y }}>
          <motion.img
            src={object.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-auto w-full select-none"
            animate={{ y: [0, -object.float.distance, 0], rotate: [0, object.float.rotate, 0] }}
            transition={{
              duration: object.float.duration,
              delay: object.float.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </FadeIn>
    </div>
  );
}
