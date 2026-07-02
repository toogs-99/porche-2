import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, animate, AnimatePresence } from 'framer-motion'
import AccentLine from '../components/AccentLine'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

function CountUp({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, to, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    })
    return controls.stop
  }, [isInView, to])

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}

interface Tile {
  label: string
  number: ReactNode
  unit: string
  desc?: string
  bg: string
  span: string
}

const TILES: Tile[] = [
  {
    label: 'Potência Máxima',
    number: <CountUp to={650} />,
    unit: 'CV',
    desc: 'Motor boxer de 4,0L de aspiração natural com tecnologia direta do motorsport — sem turbo, sem compromisso.',
    bg: `${import.meta.env.BASE_URL}assets/images/engine-boxer.png`,
    span: 'col-span-12 md:col-span-7 md:row-span-2',
  },
  {
    label: 'Aceleração 0–100 km/h',
    number: <CountUp to={2.7} decimals={1} />,
    unit: 'SEGUNDOS',
    bg: `${import.meta.env.BASE_URL}assets/images/gallery-brake.png`,
    span: 'col-span-12 sm:col-span-6 md:col-span-5',
  },
  {
    label: 'Velocidade Máxima',
    number: <CountUp to={318} />,
    unit: 'KM/H',
    bg: `${import.meta.env.BASE_URL}assets/images/gallery-exterior.png`,
    span: 'col-span-12 sm:col-span-6 md:col-span-5',
  },
  {
    label: 'Tração',
    number: 'AWD',
    unit: 'Porsche Traction Management',
    bg: `${import.meta.env.BASE_URL}assets/images/gallery-cockpit.png`,
    span: 'col-span-12 sm:col-span-6 md:col-span-4',
  },
  {
    label: 'Arquitetura do Motor',
    number: 'BOXER',
    unit: '4.0L · 6 Cilindros · Aspiração Natural',
    desc: 'Câmbio PDK de 7 marchas. Diferencial traseiro ativo. Freios cerâmicos PCCB opcionais.',
    bg: `${import.meta.env.BASE_URL}assets/images/engine-boxer.png`,
    span: 'col-span-12 sm:col-span-6 md:col-span-4',
  },
  {
    label: 'Herança Motorsport',
    number: <CountUp to={7} suffix="+" />,
    unit: 'DÉCADAS',
    desc: 'Desde 1963, o 911 define a referência em esportivos puros. Uma continuidade única na história do automobilismo.',
    bg: `${import.meta.env.BASE_URL}assets/images/gallery-emblem.png`,
    span: 'col-span-12 md:col-span-4',
  },
]

function SpecTile({ tile }: { tile: Tile }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      role="listitem"
      variants={fadeUp}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4, boxShadow: '0 0 24px rgba(225,6,0,0.35)' }}
      transition={{ duration: 0.3 }}
      className={`relative flex min-h-56 flex-col justify-between overflow-hidden border border-white/10 bg-black/40 p-6 backdrop-blur-lg md:p-8 ${tile.span}`}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${tile.bg})` }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <div className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
          {tile.label}
        </div>
        <div className="mt-2 flex items-baseline gap-3">
          <span className="font-display text-6xl font-black leading-none tracking-tighter text-white md:text-8xl">
            {tile.number}
          </span>
        </div>
        <div className="mt-2 font-body text-xs font-bold uppercase tracking-wide text-accent-red">
          {tile.unit}
        </div>
      </div>

      {tile.desc && (
        <p className="relative z-10 mt-6 max-w-md font-body text-sm font-normal leading-relaxed text-white/60">
          {tile.desc}
        </p>
      )}
    </motion.article>
  )
}

export default function Specs() {
  return (
    <section id="specs" aria-label="Especificações técnicas do Porsche 911" className="clip-diagonal-bottom bg-onyx py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mb-12 flex items-center gap-4 md:mb-16"
        >
          <AccentLine />
          <h2 className="font-display text-3xl font-black uppercase tracking-tighter text-white md:text-5xl">
            Dados Técnicos
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.08)}
          role="list"
          className="grid grid-cols-12 gap-4 md:auto-rows-[14rem]"
        >
          {TILES.map((tile) => (
            <SpecTile key={tile.label} tile={tile} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
