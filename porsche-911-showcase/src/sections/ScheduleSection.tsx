import { useRef, useState, type FormEvent } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AccentRule from '../components/ui/AccentRule'
import MagneticButton from '../components/ui/MagneticButton'
import { TextField, TextAreaField, SelectField } from '../components/ui/FieldShell'
import BlueprintField from '../components/art/BlueprintField'
import { riseIn, stagger, revealOnce } from '../lib/motion-presets'
import { useIsCompact } from '../lib/use-media-query'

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
  'Roteiro de test-drive de 60 minutos com instrutor credenciado',
  'Configuração personalizada apresentada durante a visita',
  'Atendimento disponível na concessionária de sua escolha',
]

const TRAVEL = 160

export default function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isCompact = useIsCompact()
  const [submitted, setSubmitted] = useState(false)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, isCompact ? 0 : -TRAVEL * 0.7])
  const formY = useTransform(scrollYProgress, [0, 1], [0, isCompact ? 0 : -TRAVEL * 1.0])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Agendamento de test-drive"
      className="cut-top relative overflow-hidden bg-onyx py-32 md:py-48"
    >
      <motion.div aria-hidden="true" style={{ y: bgY }} className="absolute inset-0 h-[calc(100%+10rem)]">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 24% 22%, rgba(225,6,0,0.14), transparent 62%), linear-gradient(160deg, #0b0b0c 0%, #050505 70%)',
          }}
        />
        <BlueprintField variant="grid" className="opacity-30" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-onyx/55" />

      <motion.div style={{ y: formY }} className="relative z-10 mx-auto max-w-7xl px-5 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <motion.div initial="hidden" whileInView="visible" viewport={revealOnce} variants={stagger(0.1)}>
            <motion.div variants={riseIn} className="mb-6 flex items-center gap-3">
              <AccentRule />
              <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
                Test-Drive
              </span>
            </motion.div>

            <motion.h2
              variants={riseIn}
              className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-6xl"
            >
              Agende <span className="text-guards">Sua</span> Experiência
            </motion.h2>

            <motion.p variants={riseIn} className="mt-6 max-w-md font-body text-base leading-relaxed text-white/70">
              Preencha os dados abaixo. Um especialista entra em contato em até
              24 horas para confirmar data e concessionária.
            </motion.p>

            <motion.div variants={riseIn} className="mt-8 flex flex-col gap-3">
              {INFO_ITEMS.map((item) => (
                <div key={item} className="flex items-start gap-3 font-body text-sm text-white/60">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-guards" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={revealOnce}
            variants={riseIn}
            className="border border-white/10 bg-black/40 p-6 backdrop-blur-lg md:p-10"
          >
            {submitted ? (
              <p className="font-body text-base leading-relaxed text-white/80">
                Solicitação recebida. Um especialista entrará em contato em até
                24 horas para confirmar sua experiência de test-drive.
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

                <MagneticButton type="submit" className="mt-2 justify-center">
                  AGENDAR TEST-DRIVE
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
