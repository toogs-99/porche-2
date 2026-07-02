import { useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import AccentLine from '../components/AccentLine'
import CTAButton from '../components/CTAButton'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const SWATCHES = [
  { id: 'red', label: 'Guards Red', dot: '#E10600', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8))' },
  { id: 'silver', label: 'GT Silver Metallic', dot: '#C7C9CB', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8)) saturate(0) brightness(1.25) contrast(0.95)' },
  { id: 'black', label: 'Preto Sólido', dot: '#0a0a0a', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8)) brightness(0.18) contrast(1.2)' },
  { id: 'blue', label: 'Azul Gentian', dot: '#1c3f8f', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8)) hue-rotate(225deg) saturate(1.4) brightness(0.9)' },
  { id: 'white', label: 'Branco Carraraweiss', dot: '#f5f5f0', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8)) brightness(1.7) saturate(0.1) contrast(0.9)' },
]

export default function ConfiguratorTeaser() {
  const [active, setActive] = useState(SWATCHES[0])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6])
  const translateX = useTransform(springX, [-0.5, 0.5], [-12, 12])
  const translateY = useTransform(springY, [-0.5, 0.5], [-12, 12])

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handlePointerLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section id="configurator" aria-label="Configurador do Porsche 911" className="flex flex-col bg-onyx md:flex-row">
      <div
        className="relative flex h-[60vh] items-center justify-center overflow-hidden bg-black/60 md:h-auto md:w-1/2"
        style={{ perspective: 1000 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.img
          src={`${import.meta.env.BASE_URL}assets/images/configurator-render.png`}
          alt="Porsche 911 — configurador de cores"
          loading="lazy"
          style={{
            rotateX,
            rotateY,
            x: translateX,
            y: translateY,
            filter: active.filter,
          }}
          className="w-4/5 max-w-lg"
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.1)}
        className="flex flex-col justify-center px-5 py-24 md:w-1/2 md:px-16 md:py-32"
      >
        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
          <AccentLine />
          <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
            Configurador
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-6xl"
        >
          Personalize <span className="text-accent-red">Cada</span> Detalhe
        </motion.h2>

        <motion.p variants={fadeUp} className="mt-6 max-w-md font-body text-base font-normal leading-relaxed text-white/70">
          Do tom Guards Red à costura interior em couro natural, cada decisão de
          configuração é uma extensão da sua preferência técnica. Escolha a cor da
          pintura, o acabamento das rodas, o tipo de volante e o pacote de assistência
          — tudo calibrado para o seu estilo de condução.
        </motion.p>

        <motion.div
          variants={fadeUp}
          role="group"
          aria-label="Selecionar cor do veículo"
          className="mt-8 flex items-center gap-3"
        >
          {SWATCHES.map((swatch) => (
            <motion.button
              key={swatch.id}
              type="button"
              title={swatch.label}
              aria-label={swatch.label}
              aria-pressed={active.id === swatch.id}
              onClick={() => setActive(swatch)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`h-8 w-8 rounded-full border-2 ${
                active.id === swatch.id ? 'border-accent-red' : 'border-white/20'
              }`}
              style={{ backgroundColor: swatch.dot }}
            />
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10">
          <CTAButton href="#contact">CONFIGURAR MEU 911</CTAButton>
        </motion.div>
      </motion.div>
    </section>
  )
}
