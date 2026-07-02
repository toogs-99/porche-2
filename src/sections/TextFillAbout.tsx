import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AccentLine from '../components/AccentLine'

const COPY =
  'O PORSCHE 911 NÃO É PROJETADO PARA IMPRESSIONAR — É ENGENHEIRADO PARA EXECUTAR. CADA CURVA DO CHASSI, CADA HARMÔNICO DO BOXER FLAT-SIX, CADA PONTO DE DOWNFORCE CALIBRADO EM TÚNEL DE VENTO EXISTE POR UMA RAZÃO MENSURÁVEL.'

const SUB_COPY =
  'Sessenta e dois anos de desenvolvimento contínuo resultaram em um carro que não herda apenas o formato iconicamente reconhecível — herda a obsessão pela física aplicada que tornou o 911 o esportivo de referência em quatro continentes e em quase todas as categorias de competição em que foi inscrito.'

export default function TextFillAbout() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Fill progress is a 1:1 function of scroll — never time-based.
  const backgroundImage = useTransform(scrollYProgress, (v) => {
    const pct = Math.min(Math.max((v - 0.15) / 0.6, 0), 1) * 100
    return `linear-gradient(90deg, #ffffff ${pct}%, rgba(255,255,255,0.15) ${pct}%)`
  })

  const subOpacity = useTransform(scrollYProgress, [0.72, 0.95], [0, 1])
  const subY = useTransform(scrollYProgress, [0.72, 0.95], [16, 0])

  return (
    <section
      ref={sectionRef}
      id="narrative"
      aria-label="Narrativa da marca Porsche"
      className="flex min-h-screen items-center bg-onyx py-32 md:py-40"
    >
      <div className="mx-auto max-w-4xl px-5 text-center md:px-12">
        <div className="mb-10 flex items-center justify-center gap-4">
          <AccentLine />
          <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
            Filosofia
          </span>
          <AccentLine />
        </div>

        <motion.p
          style={{ backgroundImage }}
          className="bg-clip-text font-display text-3xl font-black uppercase leading-tight tracking-tight text-transparent md:text-5xl"
        >
          {COPY}
        </motion.p>

        <motion.p
          style={{ opacity: subOpacity, y: subY }}
          className="mx-auto mt-10 max-w-2xl font-body text-base font-normal leading-relaxed text-white/60 md:text-lg"
        >
          {SUB_COPY}
        </motion.p>
      </div>
    </section>
  )
}
