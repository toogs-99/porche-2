export default function SiteFooter() {
  return (
    <footer role="contentinfo" className="bg-onyx">
      <div className="h-px w-full bg-guards/60" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-12 md:flex-row md:justify-between md:px-12">
        <div className="font-display text-sm font-black uppercase tracking-widest text-white">
          911 <span className="text-guards">·</span> Edição 2026
        </div>

        <div role="list" className="flex gap-6">
          {['Privacidade', 'Termos de Uso', 'Cookies'].map((link) => (
            <a
              key={link}
              href="#"
              role="listitem"
              className="font-body text-xs text-white/50 transition-colors duration-200 hover:text-guards"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-white/5 px-5 py-6 text-center font-body text-[0.65rem] uppercase tracking-widest text-white/30 md:px-12">
        Projeto conceito autoral &middot; não-oficial e sem afiliação com a montadora &middot; produzido para fins de demonstração
      </p>
    </footer>
  )
}
