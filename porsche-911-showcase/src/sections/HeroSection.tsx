import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AccentRule from '../components/ui/AccentRule'
import MagneticButton from '../components/ui/MagneticButton'
import VelocityField from '../components/art/VelocityField'
import { stagger, riseIn } from '../lib/motion-presets'

const HEADLINE_WORDS = ['ENGENHARIA', 'PURA.', 'VELOCIDADE', 'ABSOLUTA.', 'LEGADO', 'IMORTAL.']

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.85])

  return (
    <section ref={sectionRef} id="hero" aria-label="911 — abertura" className="relative h-[180vh]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <VelocityField />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/25 to-transparent"
        />
        <motion.div aria-hidden="true" className="absolute inset-0 bg-onyx" style={{ opacity: overlayOpacity }} />

        <div className="relative z-10 flex h-full flex-col items-start justify-center px-5 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-3"
          >
            <AccentRule />
            <span className="font-body text-xs font-medium uppercase tracking-widest text-white/70">
              911 · Edição 2026 · Showcase Autoral
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={stagger(0.06)}
            aria-label="Engenharia pura. Velocidade absoluta. Legado imortal."
            className="max-w-5xl font-display text-[13vw] leading-[0.95] font-black uppercase tracking-tighter text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {HEADLINE_WORDS.map((word, i) => (
              <motion.span key={i} variants={riseIn} aria-hidden="true" className="mr-[0.22em] inline-block">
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
            A nova geração 911 redefine o desempenho com 650&nbsp;CV, aceleração
            0–100&nbsp;km/h em 2,7 segundos, e design que honra sete décadas de
            excelência motorsport.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <MagneticButton href="#configurator">CONFIGURAR MEU 911</MagneticButton>
          </motion.div>
        </div>

        <div aria-hidden="true" className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3">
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
