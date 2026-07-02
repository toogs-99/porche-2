import { useId } from 'react'

export default function NoiseVeil({ opacity = 0.05, className = '' }: { opacity?: number; className?: string }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <filter id={`${uid}-noise`}>
        <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${uid}-noise)`} opacity={opacity} />
    </svg>
  )
}
