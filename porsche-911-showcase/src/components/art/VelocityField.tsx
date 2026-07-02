import { useMemo } from 'react'
import { motion } from 'framer-motion'
import BlueprintField from './BlueprintField'
import Roadster from './Roadster'
import NoiseVeil from './NoiseVeil'
import { useIsCompact } from '../../lib/use-media-query'

interface Streak {
  top: number
  width: number
  duration: number
  delay: number
  accent: boolean
  thickness: number
}

/**
 * Fully code-generated hero backdrop standing in for the "video in motion"
 * brief — no licensed footage was available, so velocity is expressed
 * through layered gradient, a watermark silhouette and animated speed
 * streaks instead of a literal video file.
 */
export default function VelocityField() {
  const isCompact = useIsCompact()

  const streaks = useMemo<Streak[]>(() => {
    const count = isCompact ? 7 : 18
    return Array.from({ length: count }).map((_, i) => ({
      top: Math.min(96, (i / count) * 100 + (i % 3) * 2),
      width: 18 + ((i * 37) % 42),
      duration: 2.6 + ((i * 13) % 30) / 10,
      delay: -(((i * 7) % 20) / 10),
      accent: i % 6 === 0,
      thickness: i % 4 === 0 ? 2 : 1,
    }))
  }, [isCompact])

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-onyx">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 78% 28%, rgba(225,6,0,0.12), transparent 60%), linear-gradient(180deg, #0a0a0b 0%, #050505 55%, #050505 100%)',
        }}
      />

      <BlueprintField variant="grid" className="opacity-40" />

      <div className="absolute -right-[10%] top-[16%] w-[80%] max-w-4xl opacity-[0.13] md:-right-[2%] md:top-[20%] md:w-[54%]">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
          <Roadster color="#e8e8e6" fillOpacity={0.06} showReflection={false} />
        </motion.div>
      </div>

      <div className="absolute inset-0">
        {streaks.map((s, i) => (
          <motion.div
            key={i}
            className="absolute left-0"
            style={{
              top: `${s.top}%`,
              width: `${s.width}%`,
              height: s.thickness,
              background: s.accent
                ? 'linear-gradient(90deg, transparent, rgba(225,6,0,0.7), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
              filter: 'blur(0.5px)',
            }}
            initial={{ x: '-30vw' }}
            animate={{ x: '130vw' }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      <NoiseVeil opacity={0.045} />
    </div>
  )
}
