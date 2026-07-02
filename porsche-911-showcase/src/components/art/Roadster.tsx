import { useId } from 'react'
import { motion } from 'framer-motion'

interface RoadsterProps {
  /** Body paint color — animates smoothly when changed. */
  color?: string
  fillOpacity?: number
  showReflection?: boolean
  className?: string
}

const BODY =
  'M68 238 C66 226 78 210 100 200 C122 190 150 185 172 182 C190 158 220 122 268 102 C312 84 358 76 420 74 C480 72 536 78 582 92 C628 106 662 128 690 152 C716 174 742 184 772 190 C804 196 834 200 858 214 C878 226 888 238 886 250 C884 260 872 264 856 264 L108 264 C90 264 76 258 68 246 Z'

const WHEELS = [
  { cx: 230, r: 56 },
  { cx: 732, r: 60 },
]

/**
 * Original, deliberately schematic GT-coupe silhouette — freehand vector
 * coordinates, not traced from any photograph or manufacturer artwork.
 * Recolors smoothly via the `color` prop for configurator use.
 */
export default function Roadster({
  color = '#d9d9d6',
  fillOpacity = 0.14,
  showReflection = true,
  className = '',
}: RoadsterProps) {
  const uid = useId().replace(/:/g, '')

  return (
    <svg viewBox="0 0 960 340" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-mask`}>
          <rect x={0} y={0} width={960} height={340} fill={`url(#${uid}-fade)`} />
        </mask>
      </defs>

      <g id={`${uid}-body`}>
        <motion.path
          d={BODY}
          animate={{ fill: color, stroke: color }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          fillOpacity={fillOpacity}
          strokeWidth={2.5}
        />

        {/* glasshouse line */}
        <path
          d="M312 143 C352 108 420 95 480 93 C540 95 608 107 656 138"
          fill="none"
          stroke="#0a0a0a"
          strokeOpacity={0.55}
          strokeWidth={2}
        />
        <path d="M400 100 L392 140" stroke="#0a0a0a" strokeOpacity={0.4} strokeWidth={1.5} />
        <path d="M560 100 L568 140" stroke="#0a0a0a" strokeOpacity={0.4} strokeWidth={1.5} />

        {/* shoulder character line */}
        <path
          d="M172 196 C300 190 500 188 650 193 C700 196 732 200 762 207"
          fill="none"
          stroke="#0a0a0a"
          strokeOpacity={0.3}
          strokeWidth={1.5}
        />
        <path d="M424 197 L418 262" stroke="#0a0a0a" strokeOpacity={0.25} strokeWidth={1.2} />
        <path d="M298 152 L282 146 L282 158 Z" fill="#0a0a0a" fillOpacity={0.5} stroke="none" />
        <path d="M84 254 L162 256" stroke="#0a0a0a" strokeOpacity={0.3} strokeWidth={1.5} />
        <path d="M786 191 C802 184 818 181 832 183" fill="none" stroke="#0a0a0a" strokeOpacity={0.4} strokeWidth={1.5} />

        {WHEELS.map((w) => (
          <g key={w.cx}>
            <circle cx={w.cx} cy={270} r={w.r} fill="#050505" fillOpacity={0.75} stroke="#0a0a0a" strokeWidth={2} />
            <circle cx={w.cx} cy={270} r={w.r * 0.5} fill="none" stroke="#9a9a9a" strokeOpacity={0.6} strokeWidth={1.5} />
            <circle cx={w.cx} cy={270} r={w.r * 0.14} fill="#9a9a9a" fillOpacity={0.6} stroke="none" />
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2
              const x1 = w.cx + Math.cos(a) * w.r * 0.16
              const y1 = 270 + Math.sin(a) * w.r * 0.16
              const x2 = w.cx + Math.cos(a) * w.r * 0.48
              const y2 = 270 + Math.sin(a) * w.r * 0.48
              return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9a9a9a" strokeOpacity={0.5} strokeWidth={1.2} />
              )
            })}
          </g>
        ))}
      </g>

      {showReflection && (
        <g transform="translate(0,600) scale(1,-1)" opacity={0.32} mask={`url(#${uid}-mask)`}>
          <use href={`#${uid}-body`} />
        </g>
      )}
    </svg>
  )
}
