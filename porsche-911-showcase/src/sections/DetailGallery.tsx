import { motion } from 'framer-motion'
import GalleryPane from '../components/ui/GalleryPane'
import BlueprintField from '../components/art/BlueprintField'
import Roadster from '../components/art/Roadster'
import HeritageMark from '../components/art/HeritageMark'
import { riseIn, revealOnce } from '../lib/motion-presets'

export default function DetailGallery() {
  return (
    <section id="gallery" aria-label="Galeria de design e detalhes" className="bg-onyx py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={revealOnce}
          variants={riseIn}
          className="mb-12 flex items-end justify-between md:mb-16"
        >
          <h2 className="font-display text-3xl font-black uppercase tracking-tighter text-white md:text-5xl">
            Design <span className="text-guards">&amp;</span> Detalhe
          </h2>
          <span className="font-body text-xs font-medium uppercase tracking-widest text-white/50">
            05 estudos
          </span>
        </motion.div>

        <div role="list" className="grid grid-cols-12 gap-4 md:auto-rows-[14rem]">
          <GalleryPane
            field="grid"
            caption="Silhueta Exterior · Estudo de Linha"
            depth={70}
            className="col-span-12 md:col-span-7 md:row-span-2"
          >
            <div className="absolute inset-0">
              <BlueprintField variant="grid" className="opacity-50" />
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={revealOnce}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center p-10"
              >
                <Roadster color="#e5e5e2" fillOpacity={0.1} className="w-full max-w-xl" />
              </motion.div>
            </div>
          </GalleryPane>

          <GalleryPane
            field="hud"
            caption="Cockpit · Leitura de Instrumentos"
            depth={45}
            className="col-span-12 sm:col-span-6 md:col-span-5"
          />

          <GalleryPane
            field="wheel"
            caption="Freios · Estudo de Rotor"
            depth={80}
            className="col-span-12 sm:col-span-6 md:col-span-5"
          />

          <GalleryPane
            field="weave"
            caption="Acabamento · Fibra de Carbono"
            depth={55}
            className="col-span-12 sm:col-span-6 md:col-span-6"
          />

          <div
            role="listitem"
            aria-label="Emblema autoral animado"
            className="col-span-12 flex flex-col items-center justify-center gap-4 border border-white/10 bg-black/40 p-8 backdrop-blur-lg sm:col-span-6 md:col-span-6"
          >
            <div className="w-28">
              <HeritageMark />
            </div>
            <span className="font-body text-xs font-medium uppercase tracking-widest text-white/50">
              Emblema Autoral · Herança Motorsport
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
