'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type Marker = { id: string; x: number; y: number; primary?: boolean }

const MARKERS: Marker[] = [
  { id: 'isb', x: 68, y: 42, primary: true },
  { id: 'dxb', x: 58, y: 48 },
  { id: 'lon', x: 48, y: 32 },
  { id: 'nyc', x: 26, y: 38 },
  { id: 'sgp', x: 76, y: 58 },
]

const PATHS: [number, number, number, number][] = [
  [68, 42, 58, 48],
  [68, 42, 48, 32],
  [68, 42, 26, 38],
  [68, 42, 76, 58],
]

/** Stylized world map — gold markers, violet arcs, orbiting signals. */
export function WorldMap({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden
      className={cn(
        'relative overflow-hidden rounded-2xl border border-gold/20 bg-[#050505] dark:border-gold/15',
        className,
      )}
    >
      <motion.div
        className="absolute -inset-1/4 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'conic-gradient(from 0deg, transparent, color-mix(in srgb, var(--gold) 22%, transparent), transparent 35%, color-mix(in srgb, var(--violet) 20%, transparent), transparent 70%)',
        }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />

      <svg viewBox="0 0 100 60" className="relative h-48 w-full md:h-56" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="28" cy="34" rx="14" ry="10" fill="color-mix(in srgb, var(--violet) 8%, transparent)" />
        <ellipse cx="50" cy="30" rx="10" ry="8" fill="color-mix(in srgb, var(--gold) 7%, transparent)" />
        <ellipse cx="68" cy="36" rx="16" ry="11" fill="color-mix(in srgb, var(--gold) 9%, transparent)" />

        {Array.from({ length: 48 }).map((_, i) => (
          <circle
            key={i}
            cx={(i % 12) * 8 + 4}
            cy={Math.floor(i / 12) * 12 + 8}
            r="0.25"
            fill="color-mix(in srgb, var(--gold) 30%, transparent)"
          />
        ))}

        {PATHS.map(([x1, y1, x2, y2], i) => (
          <motion.path
            key={i}
            d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 8} ${x2} ${y2}`}
            fill="none"
            stroke="color-mix(in srgb, var(--violet) 55%, transparent)"
            strokeWidth="0.35"
            strokeDasharray="2 2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              reduceMotion
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: [0, 1], opacity: [0.25, 0.75, 0.25] }
            }
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          />
        ))}

        {!reduceMotion &&
          [0, 1, 2].map((i) => (
            <g key={`orb-${i}`}>
              <circle
                r="0.55"
                fill={i === 1 ? 'var(--violet)' : 'var(--gold)'}
                cx={68 + 6 + i * 1.5}
                cy={42}
              >
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 68 42"
                  to="360 68 42"
                  dur={`${7 + i * 2.5}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}

        {MARKERS.map((m) => (
          <g key={m.id}>
            {!reduceMotion && (
              <motion.circle
                cx={m.x}
                cy={m.y}
                r={m.primary ? 2.2 : 1.4}
                fill="none"
                stroke="color-mix(in srgb, var(--gold) 60%, transparent)"
                strokeWidth="0.25"
                animate={{ r: m.primary ? [2.2, 5, 2.2] : [1.4, 3.2, 1.4], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
            <circle
              cx={m.x}
              cy={m.y}
              r={m.primary ? 1.15 : 0.7}
              fill={m.primary ? 'var(--gold)' : 'color-mix(in srgb, var(--gold) 75%, transparent)'}
            />
          </g>
        ))}
      </svg>

      <div className="absolute bottom-3 left-3 rounded-lg border border-gold/25 bg-black/55 px-2.5 py-1 text-[10px] font-medium tracking-wide text-gold-light/90 backdrop-blur-md">
        Based in Islamabad · Open worldwide
      </div>
    </div>
  )
}
