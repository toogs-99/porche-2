export default function Footer() {
  return (
    <footer role="contentinfo" className="bg-onyx">
      <div className="h-px w-full bg-accent-red/60" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-12 md:flex-row md:justify-between md:px-12">
        <div className="font-display text-sm font-black uppercase tracking-widest text-white">
          Porsche 911 · Edição 2026
        </div>

        <div role="list" className="flex gap-6">
          {['Política de Privacidade', 'Termos de Uso', 'Cookies'].map((link) => (
            <a
              key={link}
              href="#"
              role="listitem"
              className="font-body text-xs text-white/50 transition-colors duration-200 hover:text-accent-red"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-white/5 px-5 py-6 text-center font-body text-[0.65rem] uppercase tracking-widest text-white/30 small-caps md:px-12">
        &copy; 2026 Porsche AG. Todos os direitos reservados. Site de demonstração — não comercial.
      </p>
    </footer>
  )
}
