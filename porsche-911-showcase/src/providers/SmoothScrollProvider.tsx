import { useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import { SmoothScrollContext } from '../lib/smooth-scroll-context'

/**
 * Drives the page scroll through Lenis so every downstream Framer Motion
 * useScroll()/useTransform() binding reads an already-eased value instead
 * of raw wheel deltas — the "buttery" lerp feel instead of linear motion.
 */
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const rafId = useRef<number>(0)

  useEffect(() => {
    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    })
    setLenis(instance)

    function raf(time: number) {
      instance.raf(time)
      rafId.current = requestAnimationFrame(raf)
    }
    rafId.current = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId.current)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <SmoothScrollContext.Provider value={lenis}>{children}</SmoothScrollContext.Provider>
}
