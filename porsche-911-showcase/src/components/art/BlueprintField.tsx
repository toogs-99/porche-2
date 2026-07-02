import { useId } from 'react'

export type FieldVariant =
  | 'grid'
  | 'curve'
  | 'burst'
  | 'streaks'
  | 'drivetrain'
  | 'boxer'
  | 'timeline'
  | 'hud'
  | 'wheel'
  | 'weave'

const GUARDS = '#e10600'

interface BlueprintFieldProps {
  variant: FieldVariant
  tone?: 'white' | 'red'
  className?: string
}

/**
 * Original technical/telemetry texture generator — every variant is drawn
 * from scratch coordinates, never traced from a photograph or logo.
 */
export default function BlueprintField({ variant, tone = 'white', className = '' }: BlueprintFieldProps) {
  const uid = useId().replace(/:/g, '')
  const stroke = tone === 'red' ? GUARDS : '#ffffff'

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      {variant === 'grid' && (
        <g>
          {Array.from({ length: 21 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 20}
              y1={0}
              x2={i * 20}
              y2={300}
              stroke={stroke}
              strokeWidth={i % 5 === 0 ? 0.6 : 0.3}
              opacity={i % 5 === 0 ? 0.16 : 0.07}
            />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={i * 20}
              x2={400}
              y2={i * 20}
              stroke={stroke}
              strokeWidth={i % 5 === 0 ? 0.6 : 0.3}
              opacity={i % 5 === 0 ? 0.16 : 0.07}
            />
          ))}
          <circle cx={340} cy={40} r={3} fill="none" stroke={stroke} strokeWidth={0.6} opacity={0.4} />
          <line x1={328} y1={40} x2={352} y2={40} stroke={stroke} strokeWidth={0.5} opacity={0.4} />
          <line x1={340} y1={28} x2={340} y2={52} stroke={stroke} strokeWidth={0.5} opacity={0.4} />
        </g>
      )}

      {variant === 'curve' && (
        <g>
          <line x1={30} y1={20} x2={30} y2={260} stroke={stroke} strokeWidth={0.6} opacity={0.25} />
          <line x1={30} y1={260} x2={380} y2={260} stroke={stroke} strokeWidth={0.6} opacity={0.25} />
          {[1, 2, 3, 4].map((i) => (
            <line key={i} x1={30} y1={260 - i * 50} x2={380} y2={260 - i * 50} stroke={stroke} strokeWidth={0.3} opacity={0.07} />
          ))}
          <path
            d="M30,250 C90,240 130,180 190,120 C240,70 300,45 375,35"
            fill="none"
            stroke={GUARDS}
            strokeWidth={2}
            opacity={0.85}
            strokeLinecap="round"
          />
          {[
            [30, 250],
            [110, 205],
            [190, 120],
            [280, 58],
            [375, 35],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.6} fill={GUARDS} opacity={0.9} />
          ))}
        </g>
      )}

      {variant === 'burst' &&
        (() => {
          const cx = 330
          const cy = 240
          return (
            <g>
              {Array.from({ length: 22 }).map((_, i) => {
                const angle = Math.PI * 1.05 + (i / 22) * Math.PI * 1.05
                const len = 50 + ((i * 29) % 130)
                const x2 = cx + Math.cos(angle) * len
                const y2 = cy + Math.sin(angle) * len
                return (
                  <line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={x2}
                    y2={y2}
                    stroke={i % 3 === 0 ? GUARDS : stroke}
                    strokeWidth={i % 3 === 0 ? 1.1 : 0.6}
                    opacity={0.12 + ((i * 11) % 40) / 100}
                    strokeLinecap="round"
                  />
                )
              })}
            </g>
          )
        })()}

      {variant === 'streaks' && (
        <g>
          {Array.from({ length: 13 }).map((_, i) => {
            const y = 12 + i * 22
            const width = 55 + ((i * 41) % 170)
            const x = 390 - width - ((i * 53) % 90)
            return (
              <rect
                key={i}
                x={Math.max(x, 0)}
                y={y}
                width={width}
                height={i % 4 === 0 ? 2 : 1}
                rx={1}
                fill={i % 5 === 0 ? GUARDS : stroke}
                opacity={0.1 + ((i * 13) % 40) / 100}
              />
            )
          })}
        </g>
      )}

      {variant === 'drivetrain' && (
        <g transform="translate(140,45)" fill="none" stroke={stroke} strokeWidth={1}>
          <rect x={40} y={0} width={80} height={200} rx={30} opacity={0.5} />
          <circle cx={40} cy={32} r={17} opacity={0.7} />
          <circle cx={120} cy={32} r={17} opacity={0.7} />
          <circle cx={40} cy={168} r={17} opacity={0.7} />
          <circle cx={120} cy={168} r={17} opacity={0.7} />
          <line x1={80} y1={32} x2={80} y2={168} stroke={GUARDS} strokeWidth={1.4} opacity={0.8} />
          <line x1={40} y1={32} x2={120} y2={32} opacity={0.35} />
          <line x1={40} y1={168} x2={120} y2={168} opacity={0.35} />
          <path d="M80 20 L74 30 L86 30 Z" fill={GUARDS} opacity={0.7} stroke="none" />
          <path d="M80 180 L74 170 L86 170 Z" fill={GUARDS} opacity={0.7} stroke="none" />
        </g>
      )}

      {variant === 'boxer' && (
        <g transform="translate(50,150)" fill="none" stroke={stroke} strokeWidth={1}>
          <line x1={0} y1={0} x2={300} y2={0} strokeWidth={1.4} opacity={0.5} />
          {[0, 1, 2].map((i) => {
            const x = 45 + i * 105
            return (
              <g key={i}>
                <rect x={x - 16} y={-72} width={32} height={56} opacity={0.55} />
                <circle cx={x} cy={-44} r={9} opacity={0.8} />
                <line x1={x} y1={-35} x2={x} y2={0} opacity={0.5} />
                <rect x={x - 16} y={16} width={32} height={56} opacity={0.55} />
                <circle cx={x} cy={44} r={9} opacity={0.8} />
                <line x1={x} y1={35} x2={x} y2={0} opacity={0.5} />
              </g>
            )
          })}
        </g>
      )}

      {variant === 'timeline' && (
        <g transform="translate(30,150)">
          <line x1={0} y1={0} x2={340} y2={0} stroke={stroke} strokeWidth={1} opacity={0.3} />
          {Array.from({ length: 7 }).map((_, i) => {
            const x = i * (340 / 6)
            const last = i === 6
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={0}
                  r={last ? 5 : 3}
                  fill={last ? GUARDS : 'none'}
                  stroke={last ? GUARDS : stroke}
                  strokeWidth={1}
                  opacity={last ? 1 : 0.5}
                />
                <line x1={x} y1={-9} x2={x} y2={9} stroke={stroke} strokeWidth={0.6} opacity={0.22} />
              </g>
            )
          })}
        </g>
      )}

      {variant === 'hud' && (
        <g fill="none" stroke={stroke}>
          <circle cx={130} cy={155} r={82} strokeWidth={1} opacity={0.28} />
          <circle cx={130} cy={155} r={64} strokeWidth={0.5} opacity={0.18} strokeDasharray="2 4" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2
            const x1 = 130 + Math.cos(a) * 72
            const y1 = 155 + Math.sin(a) * 72
            const x2 = 130 + Math.cos(a) * 80
            const y2 = 155 + Math.sin(a) * 80
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 3 === 0 ? 1.4 : 0.6} opacity={i % 3 === 0 ? 0.55 : 0.28} />
            )
          })}
          <line x1={130} y1={155} x2={176} y2={113} stroke={GUARDS} strokeWidth={2} strokeLinecap="round" opacity={0.9} />
          <circle cx={130} cy={155} r={4} fill={GUARDS} stroke="none" opacity={0.9} />
          <circle cx={272} cy={110} r={38} strokeWidth={1} opacity={0.22} />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2
            const x1 = 272 + Math.cos(a) * 34
            const y1 = 110 + Math.sin(a) * 34
            const x2 = 272 + Math.cos(a) * 38
            const y2 = 110 + Math.sin(a) * 38
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={0.6} opacity={0.28} />
          })}
        </g>
      )}

      {variant === 'wheel' && (
        <g transform="translate(200,150)" fill="none" stroke={stroke}>
          <circle r={95} strokeWidth={1} opacity={0.32} />
          <circle r={70} strokeWidth={1} opacity={0.28} />
          <circle r={70} strokeWidth={9} opacity={0.05} />
          <circle r={30} strokeWidth={1} opacity={0.4} />
          <circle r={8} fill={stroke} stroke="none" opacity={0.5} />
          {Array.from({ length: 7 }).map((_, i) => {
            const a = (i / 7) * Math.PI * 2
            const x1 = Math.cos(a) * 30
            const y1 = Math.sin(a) * 30
            const x2 = Math.cos(a) * 68
            const y2 = Math.sin(a) * 68
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={2} opacity={0.35} />
          })}
          {Array.from({ length: 5 }).map((_, i) => {
            const a = (i / 5) * Math.PI * 2
            return <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 80} r={2.4} fill={GUARDS} stroke="none" opacity={0.75} />
          })}
        </g>
      )}

      {variant === 'weave' && (
        <g>
          <defs>
            <pattern id={`${uid}-weave`} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={7} height={7} fill={stroke} opacity={0.1} />
              <rect x={7} y={7} width={7} height={7} fill={stroke} opacity={0.1} />
            </pattern>
          </defs>
          <rect x={0} y={0} width={400} height={300} fill={`url(#${uid}-weave)`} />
        </g>
      )}
    </svg>
  )
}
