import { motion } from 'framer-motion'
import GalleryTile from '../components/GalleryTile'
import PorscheCrest from '../components/PorscheCrest'
import { fadeUp, viewportOnce } from '../lib/motion'

export default function Gallery() {
  return (
    <section id="gallery" aria-label="Galeria de design e detalhes" className="bg-onyx py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mb-12 flex items-end justify-between md:mb-16"
        >
          <h2 className="font-display text-3xl font-black uppercase tracking-tighter text-white md:text-5xl">
            Design <span className="text-accent-red">&amp;</span> Detalhe
          </h2>
          <span className="font-body text-xs font-medium uppercase tracking-widest text-white/50">
            04 perspectivas
          </span>
        </motion.div>

        <div role="list" className="grid grid-cols-12 gap-4 md:auto-rows-[14rem]">
          <GalleryTile
            src={`${import.meta.env.BASE_URL}assets/images/gallery-exterior.png`}
            alt="Porsche 911 2026 — silhueta exterior GT Silver"
            caption="Silhueta Exterior · GT Silver Metallic"
            depth={70}
            className="col-span-12 md:col-span-7 md:row-span-2"
          />
          <GalleryTile
            src={`${import.meta.env.BASE_URL}assets/images/gallery-cockpit.png`}
            alt="Porsche 911 2026 — cockpit PDK interior"
            caption="Cockpit · PDK · Race-Tex"
            depth={45}
            className="col-span-12 sm:col-span-6 md:col-span-5"
          />
          <GalleryTile
            src={`${import.meta.env.BASE_URL}assets/images/gallery-brake.png`}
            alt="Porsche 911 — freio cerâmico PCCB detalhe"
            caption="Freios PCCB Cerâmicos"
            depth={80}
            className="col-span-12 sm:col-span-6 md:col-span-5"
          />
          <GalleryTile
            src={`${import.meta.env.BASE_URL}assets/images/gallery-emblem.png`}
            alt="Emblema Porsche — crest em aço escovado"
            caption="Crest · Aço Escovado"
            depth={55}
            className="col-span-12 sm:col-span-6 md:col-span-6"
          />

          <div
            role="listitem"
            aria-label="Brasão Porsche animado"
            className="col-span-12 flex flex-col items-center justify-center gap-4 border border-white/10 bg-black/40 p-8 backdrop-blur-lg sm:col-span-6 md:col-span-6"
          >
            <div className="w-28">
              <PorscheCrest />
            </div>
            <span className="font-body text-xs font-medium uppercase tracking-widest text-white/50">
              Brasão Stuttgart · Desde 1952
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
