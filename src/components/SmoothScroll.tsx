import { useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import { LenisContext } from '../lib/lenis-context'

/**
 * Drives the whole page's scroll through Lenis so every Framer Motion
 * useScroll()/useTransform() binding downstream reads an already-eased
 * value instead of raw wheel deltas (~0.1 lerp factor).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const rafId = useRef<number>(0)

  useEffect(() => {
    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      // Touch scroll stays native — protects scroll performance on mobile.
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

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
