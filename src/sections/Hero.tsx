import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import AccentLine from '../components/AccentLine'
import CTAButton from '../components/CTAButton'
import { staggerContainer, fadeUp } from '../lib/motion'

const HEADLINE_WORDS = [
  'ENGENHARIA',
  'PURA.',
  'VELOCIDADE',
  'ABSOLUTA.',
  'LEGADO',
  'IMORTAL.',
]

// Scroll scrubs the hero video across its first 4 seconds instead of letting it autoplay.
const SCRUB_DURATION = 4

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.85])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const video = videoRef.current
    if (!video || video.readyState < 1 || video.seeking) return
    const target = Math.min(progress * SCRUB_DURATION, video.duration || SCRUB_DURATION)
    // Skip sub-frame deltas — reissuing a seek before the last one lands is what causes stutter.
    if (Math.abs(video.currentTime - target) < 0.04) return
    video.currentTime = target
  })

  return (
    <section ref={sectionRef} id="hero" aria-label="Porsche 911 — Hero" className="relative h-[180vh]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={`${import.meta.env.BASE_URL}assets/video/hero.mp4`}
            poster={`${import.meta.env.BASE_URL}assets/images/hero-poster.png`}
            muted
            playsInline
            preload="auto"
          />
        </div>

        {/* Vignette — also masks the source video's 720p softness once it's upscaled full-bleed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.65) 100%)' }}
        />

        {/* Film grain — static (no per-frame animation) so it doesn't add scroll-time cost */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '220px 220px',
          }}
        />

        {/* Static base gradient — keeps copy legible regardless of scroll position */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/20 to-transparent"
        />

        {/* Scroll-driven darkening overlay */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-onyx"
          style={{ opacity: overlayOpacity }}
        />

        <div className="relative z-10 flex h-full flex-col items-start justify-center px-5 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-3"
          >
            <AccentLine />
            <span className="font-body text-xs font-medium uppercase tracking-widest text-white/70">
              Porsche 911 · Edição 2026
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.06)}
            aria-label="Engenharia pura. Velocidade absoluta. Legado imortal."
            className="max-w-5xl font-display text-[13vw] leading-[0.95] font-black uppercase tracking-tighter text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {HEADLINE_WORDS.map((word, i) => (
              <motion.span
                key={i}
                variants={fadeUp}
                aria-hidden="true"
                className="mr-[0.22em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-2xl font-body text-base font-normal text-white/80 md:text-lg"
          >
            A nova geração 911 redefine o desempenho com 650 CV, aceleração
            0–100&nbsp;km/h em 2,7 segundos, e design que honra sete décadas
            de excelência motorsport.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <CTAButton href="#configurator">CONFIGURAR MEU 911</CTAButton>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3"
        >
          <motion.div
            className="h-14 w-px origin-top bg-white/40"
            animate={{ scaleY: [0.15, 1] }}
            transition={{ duration: 1.3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
          <span className="font-body text-[0.65rem] font-medium uppercase tracking-widest text-white/50">
            Role para explorar
          </span>
        </div>
      </div>
    </section>
  )
}
