import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import BlueprintField, { type FieldVariant } from '../art/BlueprintField'
import { useIsCompact } from '../../lib/use-media-query'

interface GalleryPaneProps {
  field: FieldVariant
  tone?: 'white' | 'red'
  caption: string
  depth: number
  className?: string
  children?: ReactNode
}

export default function GalleryPane({ field, tone, caption, depth, className = '', children }: GalleryPaneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isCompact = useIsCompact()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, isCompact ? 0 : depth])

  return (
    <div ref={ref} role="listitem" className={`relative overflow-hidden border border-white/10 bg-black/40 ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -top-16 h-[calc(100%+8rem)] w-full">
        {children ?? <BlueprintField variant={field} tone={tone} />}
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />
      <span className="mix-blend-difference absolute bottom-4 left-4 font-body text-xs font-medium uppercase tracking-widest text-white">
        {caption}
      </span>
    </div>
  )
}
