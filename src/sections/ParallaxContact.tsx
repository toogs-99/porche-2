import { useRef, useState, type FormEvent } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AccentLine from '../components/AccentLine'
import CTAButton from '../components/CTAButton'
import { TextField, TextAreaField, SelectField } from '../components/FormField'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'
import { useIsMobile } from '../lib/useIsMobile'

const DEALERS = [
  { value: 'sp-paulista', label: 'São Paulo — Av. Paulista' },
  { value: 'sp-berrini', label: 'São Paulo — Berrini' },
  { value: 'rj-barra', label: 'Rio de Janeiro — Barra da Tijuca' },
  { value: 'bh-lourdes', label: 'Belo Horizonte — Lourdes' },
  { value: 'poa', label: 'Porto Alegre — Moinhos de Vento' },
  { value: 'cwb', label: 'Curitiba — Batel' },
  { value: 'bsb', label: 'Brasília — Lago Sul' },
  { value: 'rec', label: 'Recife — Boa Viagem' },
]

const INFO_ITEMS = [
  'Atendimento disponível em todas as concessionárias credenciadas',
  'Test-drive de 60 minutos com instrutor certificado Porsche',
  'Configuração personalizada disponível durante a visita',
]

const TRAVEL = 160

export default function ParallaxContact() {
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()
  const [submitted, setSubmitted] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -TRAVEL * 0.7])
  const formY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -TRAVEL * 1.0])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contato e agendamento de test-drive"
      className="clip-diagonal-top relative overflow-hidden bg-onyx py-32 md:py-48"
    >
      <motion.div aria-hidden="true" style={{ y: bgY }} className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}assets/images/contact-showroom.png`}
          alt=""
          loading="lazy"
          className="h-[calc(100%+10rem)] w-full object-cover"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-onyx/80" />

      <motion.div style={{ y: formY }} className="relative z-10 mx-auto max-w-7xl px-5 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <motion.div initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer(0.1)}>
            <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
              <AccentLine />
              <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
                Test-Drive
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-6xl"
            >
              Agende <span className="text-accent-red">Sua</span> Experiência
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-6 max-w-md font-body text-base leading-relaxed text-white/70">
              Um especialista Porsche entrará em contato em até 24 horas para
              confirmar a data e a concessionária de sua preferência.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3">
              {INFO_ITEMS.map((item) => (
                <div key={item} className="flex items-start gap-3 font-body text-sm text-white/60">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="border border-white/10 bg-black/40 p-6 backdrop-blur-lg md:p-10"
          >
            {submitted ? (
              <p className="font-body text-base leading-relaxed text-white/80">
                Recebemos sua solicitação. Um especialista Porsche entrará em
                contato em até 24 horas para confirmar sua experiência de
                test-drive.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Formulário de agendamento de test-drive"
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <TextField label="Nome completo" type="text" name="nome" placeholder="Seu nome" autoComplete="name" required />
                  <TextField label="Telefone" type="tel" name="telefone" placeholder="+55 (11) 99999-9999" autoComplete="tel" />
                </div>

                <TextField label="E-mail" type="email" name="email" placeholder="seu@email.com" autoComplete="email" required />

                <SelectField label="Concessionária de preferência" name="concessionaria" defaultValue="" required>
                  <option value="" disabled>
                    Selecione uma cidade
                  </option>
                  {DEALERS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </SelectField>

                <TextAreaField
                  label="Mensagem (opcional)"
                  name="mensagem"
                  placeholder="Configurações de interesse, datas preferidas, observações..."
                  rows={3}
                />

                <CTAButton type="submit" className="mt-2 justify-center">
                  AGENDAR TEST-DRIVE
                </CTAButton>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
