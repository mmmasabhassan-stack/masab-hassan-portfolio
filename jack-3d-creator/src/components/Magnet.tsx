import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

type MagnetProps = {
  children: ReactNode;
  /** Extra distance (px) beyond the element's edges where the pull starts. */
  padding?: number;
  /** The cursor's offset from the centre is divided by this. Higher = subtler. */
  strength?: number;
  disabled?: boolean;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
};

/**
 * Mouse-following magnetic effect.
 *
 * Upgrade over the classic setState version: the transform is written straight to
 * the DOM once per animation frame, so moving the mouse never re-renders React.
 * It also switches itself off on touch screens and for "reduce motion", recentres
 * when the cursor leaves the window, and re-evaluates while the page scrolls under
 * a still cursor.
 */
export default function Magnet({
  children,
  padding = 100,
  strength = 2,
  disabled = false,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.5s ease-in-out',
  className,
  innerClassName,
  style,
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let frame = 0;
    let listening = false;
    let isActive = false;
    let hasPointer = false;
    let pointerX = 0;
    let pointerY = 0;

    const write = (x: number, y: number, active: boolean) => {
      if (active !== isActive) {
        isActive = active;
        inner.style.transition = active ? activeTransition : inactiveTransition;
      }
      inner.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const release = () => {
      hasPointer = false;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      write(0, 0, false);
    };

    const update = () => {
      frame = 0;
      if (!hasPointer) return;

      // The wrapper is never transformed by the magnet itself, so this is a stable anchor.
      const { left, top, width, height } = wrapper.getBoundingClientRect();
      const offsetX = pointerX - (left + width / 2);
      const offsetY = pointerY - (top + height / 2);

      if (Math.abs(offsetX) < width / 2 + padding && Math.abs(offsetY) < height / 2 + padding) {
        write(offsetX / strength, offsetY / strength, true);
      } else if (isActive) {
        write(0, 0, false);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      hasPointer = true;
      schedule();
    };

    const onScroll = () => {
      if (hasPointer) schedule();
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.documentElement.addEventListener('mouseleave', release);
      window.addEventListener('blur', release);
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('mouseleave', release);
      window.removeEventListener('blur', release);
      release();
    };

    const sync = () => {
      if (!disabled && canHover.matches && !prefersReduced.matches) start();
      else stop();
    };

    sync();
    canHover.addEventListener('change', sync);
    prefersReduced.addEventListener('change', sync);

    return () => {
      canHover.removeEventListener('change', sync);
      prefersReduced.removeEventListener('change', sync);
      stop();
    };
  }, [padding, strength, disabled, activeTransition, inactiveTransition]);

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{ position: 'relative', display: 'inline-block', ...style }}
    >
      <div
        ref={innerRef}
        className={innerClassName}
        style={{
          transform: 'translate3d(0px, 0px, 0)',
          transition: inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
