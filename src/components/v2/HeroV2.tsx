import React, { useEffect } from 'react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export interface HeroV2Props {
  accentPalette?: 'cyan' | 'emerald';
}

export const HeroV2: React.FC<HeroV2Props> = ({ accentPalette = 'cyan' }) => {
  useEffect(() => {
    (window as any).__heroLoaded = true;
    window.dispatchEvent(new Event('hero-loaded'));
  }, []);

  return (
    <section 
      id="hero" 
      data-ambient-theme={accentPalette} 
      className="relative min-h-screen min-h-[100dvh] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 bg-transparent text-slate-100 flex flex-col justify-center"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        
        {/* COMPOSICIÓN MINIMALISTA MONUMENTAL (EDITORIAL ARCHETYPE) */}
        <div className="max-w-4xl space-y-7 sm:space-y-8">
          
          {/* Titular H1 Monumental de Autor */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.85rem] font-extrabold tracking-[-0.045em] text-white leading-[1.02]">
            Diseño de páginas web en Cali{' '}
            <br className="hidden sm:inline" />
            <span className={`${accentPalette === 'cyan' ? 'text-cyan-400' : 'text-emerald-400'} font-bold inline-block`}>
              para vender más.
            </span>
          </h1>

          {/* Subtítulo único y directo (1 sola línea, cero relleno) */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300/90 font-normal leading-relaxed max-w-2xl font-sans">
            Ingeniería web de alto rendimiento para negocios que compiten por los primeros lugares en Google.
          </p>

          {/* Acciones de conversión destiladas con respuesta háptica (:active scale-97) */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3">
            <a
              href="https://wa.me/573177371301?text=Hola%20Juan%20Pablo,%20quiero%20cotizar%20el%20dise%C3%B1o%20y%20desarrollo%20web%20para%20mi%20negocio"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 sm:px-9 py-4 rounded-xl bg-white hover:bg-slate-100 active:scale-[0.97] text-slate-950 font-bold text-sm sm:text-base tracking-wide transition-all duration-150 border border-white hover:border-slate-200 shadow-[0_0_32px_rgba(255,255,255,0.25)] hover:shadow-[0_0_42px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2.5 group cursor-pointer font-sans"
            >
              <WhatsAppIcon className="w-4.5 h-4.5 fill-current shrink-0" />
              <span>Solicitar cotización</span>
              <svg 
                className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a
              href="/cuanto-cuesta-una-pagina-web-en-colombia"
              className="px-5 py-4 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.04] border border-transparent hover:border-white/10 active:scale-[0.97] active:translate-y-0 text-sm sm:text-base font-medium transition-all duration-150 flex items-center gap-1.5 group cursor-pointer font-sans"
            >
              <span>Precios de páginas web en Colombia</span>
              <span className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150">↗</span>
            </a>
          </div>

        </div>

      </div>

    </section>
  );
};
