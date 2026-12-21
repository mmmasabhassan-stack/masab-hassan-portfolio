import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MARQUEE_FALLBACK_IMAGES, MARQUEE_IMAGES } from '../data/content';

type Tile = { src: string; fallback: string };

const TILES: Tile[] = MARQUEE_IMAGES.map((src, index) => ({
  src,
  fallback: MARQUEE_FALLBACK_IMAGES[index % MARQUEE_FALLBACK_IMAGES.length],
}));

const triple = (items: Tile[]) => [...items, ...items, ...items];

// Row one: first 11 GIFs. Row two: remaining 10. Each tripled for seamless scrolling.
const ROW_ONE_TILES = triple(TILES.slice(0, 11));
const ROW_TWO_TILES = triple(TILES.slice(11));

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // GIFs that failed to load. Every copy of that GIF switches to its fallback at once.
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const handleTileError = useCallback((src: string) => {
    setFailed((previous) => (previous.has(src) ? previous : new Set(previous).add(src)));
  }, []);

  // `offset` is the exact spec value. The rows follow a spring-smoothed copy of it,
  // which turns stepped wheel scrolling into a continuous glide.
  const offset = useMotionValue(0);
  const smoothOffset = useSpring(offset, { stiffness: 140, damping: 26, mass: 0.6, restDelta: 0.01 });
  const rowOneX = useTransform(smoothOffset, (value) => value - 200); // moves right on scroll
  const rowTwoX = useTransform(smoothOffset, (value) => -(value - 200)); // moves left on scroll

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    let inRange = false;

    const compute = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      return (window.scrollY - sectionTop + window.innerHeight) * 0.3;
    };

    const update = () => {
      frame = 0;
      offset.set(compute());
    };

    // Passive listener, at most one update per frame, and only while the strip is near the viewport.
    const onScroll = () => {
      if (inRange && !frame) frame = requestAnimationFrame(update);
    };

    // Jump straight to the right position (no spring) on load and whenever the strip
    // comes back into range, so a nav jump never shows a long catch-up slide.
    const snap = () => {
      const value = compute();
      offset.set(value);
      smoothOffset.jump(value);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasInRange = inRange;
        inRange = entry.isIntersecting;
        if (inRange && !wasInRange) snap();
      },
      { rootMargin: '25% 0px' },
    );

    snap();
    observer.observe(section);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [offset, smoothOffset]);

  return (
    <section
      ref={sectionRef}
      aria-label="Recent work in motion"
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="marquee-fade flex flex-col gap-3">
        <MarqueeRow
          tiles={ROW_ONE_TILES}
          x={reduceMotion ? 0 : rowOneX}
          failed={failed}
          onTileError={handleTileError}
        />
        <MarqueeRow
          tiles={ROW_TWO_TILES}
          x={reduceMotion ? 0 : rowTwoX}
          failed={failed}
          onTileError={handleTileError}
        />
      </div>
    </section>
  );
}

type MarqueeRowProps = {
  tiles: Tile[];
  x: MotionValue<number> | number;
  failed: ReadonlySet<string>;
  onTileError: (src: string) => void;
};

function MarqueeRow({ tiles, x, failed, onTileError }: MarqueeRowProps) {
  return (
    // Centred so the strip overflows evenly on both sides: no empty edge at any screen width.
    <div className="flex justify-center">
      <motion.div className="flex w-max shrink-0 gap-3" style={{ x, willChange: 'transform' }}>
        {tiles.map((tile, index) => {
          const useFallback = failed.has(tile.src);
          return (
            <img
              key={index}
              src={useFallback ? tile.fallback : tile.src}
              onError={useFallback ? undefined : () => onTileError(tile.src)}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-[180px] w-[280px] shrink-0 select-none rounded-2xl bg-[#151515] object-cover sm:h-[270px] sm:w-[420px]"
            />
          );
        })}
      </motion.div>
    </div>
  );
}
