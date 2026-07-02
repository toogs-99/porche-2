import { useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import AccentRule from '../components/ui/AccentRule'
import MagneticButton from '../components/ui/MagneticButton'
import BlueprintField from '../components/art/BlueprintField'
import Roadster from '../components/art/Roadster'
import { riseIn, stagger, revealOnce } from '../lib/motion-presets'

const SWATCHES = [
  { id: 'guards', label: 'Vermelho Guards', hex: '#e10600' },
  { id: 'silver', label: 'Prata GT', hex: '#c9cbcd' },
  { id: 'black', label: 'Preto Ápice', hex: '#0a0a0a' },
  { id: 'blue', label: 'Azul Riviera', hex: '#1c4f9c' },
  { id: 'white', label: 'Branco Glacial', hex: '#f2f2ed' },
]

export default function ConfiguratorSection() {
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
    <section id="configurator" aria-label="Configurador" className="flex flex-col bg-onyx md:flex-row">
      <div
        className="relative flex h-[60vh] items-center justify-center overflow-hidden bg-black/60 md:h-auto md:w-1/2"
        style={{ perspective: 1000 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <BlueprintField variant="grid" className="opacity-30" />

        <motion.div
          style={{ rotateX, rotateY, x: translateX, y: translateY }}
          className="relative w-4/5 max-w-lg"
        >
          <Roadster color={active.hex} fillOpacity={0.92} className="w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]" />
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={revealOnce}
        variants={stagger(0.1)}
        className="flex flex-col justify-center px-5 py-24 md:w-1/2 md:px-16 md:py-32"
      >
        <motion.div variants={riseIn} className="mb-6 flex items-center gap-3">
          <AccentRule />
          <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
            Configurador
          </span>
        </motion.div>

        <motion.h2
          variants={riseIn}
          className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-6xl"
        >
          Personalize <span className="text-guards">Cada</span> Detalhe
        </motion.h2>

        <motion.p variants={riseIn} className="mt-6 max-w-md font-body text-base font-normal leading-relaxed text-white/70">
          Da cor da pintura ao acabamento das rodas, cada escolha de configuração
          é uma extensão da sua preferência técnica — calibrada para o seu
          estilo de condução, não para uma média de mercado.
        </motion.p>

        <motion.div variants={riseIn} role="group" aria-label="Selecionar cor do veículo" className="mt-8 flex items-center gap-3">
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
              className={`h-8 w-8 rounded-full border-2 ${active.id === swatch.id ? 'border-guards' : 'border-white/20'}`}
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </motion.div>

        <motion.div variants={riseIn} className="mt-10">
          <MagneticButton href="#contact">CONFIGURAR MEU 911</MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  )
}
