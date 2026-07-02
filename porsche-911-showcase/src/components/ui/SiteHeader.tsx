import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useSmoothScroll } from '../../lib/smooth-scroll-context'

const LINKS = [
  { href: '#specs', label: 'Especificações' },
  { href: '#gallery', label: 'Design' },
  { href: '#configurator', label: 'Configurador' },
  { href: '#contact', label: 'Contato' },
]

export default function SiteHeader() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lenis = useSmoothScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 60))

  function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    setMenuOpen(false)
    if (lenis) lenis.scrollTo(href)
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        aria-label="Navegação principal"
        animate={{
          backgroundColor: scrolled ? 'rgba(5,5,5,0.9)' : 'rgba(5,5,5,0)',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 md:px-12"
      >
        <a
          href="#hero"
          onClick={(e) => go(e, '#hero')}
          className="font-display text-sm font-black uppercase tracking-widest text-white"
        >
          911<span className="text-guards">.</span>2026
        </a>

        <ul className="hidden list-none items-center gap-8 md:flex" role="list">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="text-xs font-medium uppercase tracking-wide text-white/70 transition-colors duration-200 hover:text-guards"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(e) => go(e, '#contact')}
          className="hidden border-2 border-guards px-4 py-2.5 text-[0.65rem] font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-guards md:inline-block"
        >
          Test-Drive
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="relative z-50 flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 3.5 : 0 }}
            className="h-px w-6 bg-white"
          />
          <motion.span
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -3.5 : 0 }}
            className="h-px w-6 bg-white"
          />
        </button>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-onyx md:hidden"
          >
            {LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => go(e, link.href)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl font-black uppercase tracking-tight text-white"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
