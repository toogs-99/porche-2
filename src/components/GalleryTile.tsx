import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useIsMobile } from '../lib/useIsMobile'

interface GalleryTileProps {
  src: string
  alt: string
  caption: string
  depth: number
  className?: string
}

export default function GalleryTile({ src, alt, caption, depth, className = '' }: GalleryTileProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : depth])

  return (
    <div ref={ref} className={`relative overflow-hidden bg-black/40 ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y }}
        className="absolute inset-x-0 -top-20 h-[calc(100%+10rem)] w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
      <span className="mix-blend-difference absolute bottom-4 left-4 font-body text-xs font-medium uppercase tracking-widest text-white">
        {caption}
      </span>
    </div>
  )
}
