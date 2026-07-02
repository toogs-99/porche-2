import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AccentRule from '../components/ui/AccentRule'

const STATEMENT =
  'UM 911 NÃO SE PROVA EM FOLHA DE ESPECIFICAÇÕES — SE PROVA EM CADA MUDANÇA DE DIREÇÃO. CADA GRAMA DE PESO TEM ENDEREÇO. CADA SUPERFÍCIE AERODINÂMICA TEM FUNÇÃO. NADA AQUI EXISTE POR ACASO.'

const SUPPORT =
  'São mais de sete décadas movendo o mesmo princípio adiante: o motor atrás do eixo traseiro, o motorista no centro da decisão. A carroceria muda a cada geração; a lógica por trás dela, nunca. É essa continuidade — testada em pista, refinada em série — que separa um projeto de engenharia de uma simples atualização de catálogo.'

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Fill progress is a 1:1 function of scroll position — never time-based.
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
      aria-label="Manifesto de engenharia"
      className="flex min-h-screen items-center bg-onyx py-32 md:py-40"
    >
      <div className="mx-auto max-w-4xl px-5 text-center md:px-12">
        <div className="mb-10 flex items-center justify-center gap-4">
          <AccentRule />
          <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">Filosofia</span>
          <AccentRule />
        </div>

        <motion.p
          style={{ backgroundImage }}
          className="bg-clip-text font-display text-3xl font-black uppercase leading-tight tracking-tight text-transparent md:text-5xl"
        >
          {STATEMENT}
        </motion.p>

        <motion.p
          style={{ opacity: subOpacity, y: subY }}
          className="mx-auto mt-10 max-w-2xl font-body text-base font-normal leading-relaxed text-white/60 md:text-lg"
        >
          {SUPPORT}
        </motion.p>
      </div>
    </section>
  )
}
