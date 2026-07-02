import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { useLenis } from '../lib/lenis-context'

const LINKS = [
  { href: '#specs', label: 'Especificações' },
  { href: '#gallery', label: 'Design' },
  { href: '#configurator', label: 'Configurar' },
  { href: '#contact', label: 'Contato' },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const lenis = useLenis()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 60)
  })

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    if (lenis) lenis.scrollTo(href)
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      aria-label="Navegação principal"
      animate={{
        backgroundColor: scrolled ? 'rgba(5,5,5,0.92)' : 'rgba(5,5,5,0)',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 md:px-12"
    >
      <div className="font-display text-sm font-black uppercase tracking-widest text-white">
        Porsche
      </div>

      <ul className="hidden list-none items-center gap-8 md:flex" role="list">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs font-medium uppercase tracking-wide text-white/70 transition-colors duration-200 hover:text-accent-red"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        onClick={(e) => handleNavClick(e, '#contact')}
        className="border-2 border-accent-red px-4 py-2.5 text-[0.65rem] font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-accent-red"
      >
        Test-Drive
      </a>
    </motion.nav>
  )
}
