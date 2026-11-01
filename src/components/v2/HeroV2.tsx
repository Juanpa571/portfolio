import React, { useEffect } from 'react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const HeroV2: React.FC = () => {
  useEffect(() => {
    (window as any).__heroLoaded = true;
    window.dispatchEvent(new Event('hero-loaded'));
  }, []);

  return (
    <section id="hero" data-ambient-theme="emerald" className="relative min-h-[92vh] lg:min-h-screen pt-36 pb-20 lg:pt-40 lg:pb-28 bg-transparent text-slate-100 flex flex-col justify-center">

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        
        {/* COMPOSICIÓN MONUMENTAL MINIMALISTA: EL TÍTULO COMO PROTAGONISTA ABSOLUTO */}
        <div className="max-w-5xl space-y-8 lg:space-y-10">
          
          {/* Titular H1 Monumental de Autor (Swiss Minimalist Display) */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.85rem] font-extrabold tracking-[-0.045em] text-white leading-[1.02]">
            Diseño de páginas web en Cali{' '}
            <br className="hidden sm:inline" />
            <span className="text-slate-300 font-bold inline-block">
              para vender más.
            </span>
          </h1>

          {/* Texto de soporte calibrado: Framing de ingeniería y autoridad técnica */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300/90 font-normal leading-relaxed max-w-3xl">
            Ingeniería web y plataformas a la medida para empresas y profesionales en Cali que no pueden permitirse perder clientes por lentitud o invisibilidad en Google. Sitios ultrarrápidos, optimizados para posicionar en Google (SEO) y motores de IA (ChatGPT y Gemini) y convertir visitas en ventas.
          </p>

          {/* Acciones principales de conversión con contraste arquitectónico */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 pt-2">
            <a
              href="https://wa.me/573177371301?text=Hola%20Juan%20Pablo,%20quiero%20cotizar%20el%20dise%C3%B1o%20y%20desarrollo%20web%20para%20mi%20negocio"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 sm:px-9 py-4 sm:py-4.5 rounded-xl bg-white hover:bg-slate-100 active:scale-[0.97] text-slate-950 font-bold text-sm sm:text-base tracking-wide transition-all duration-150 border border-white hover:border-slate-200 shadow-[0_0_32px_rgba(255,255,255,0.25)] hover:shadow-[0_0_42px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2.5 group cursor-pointer"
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
              className="px-6 sm:px-7 py-4 sm:py-4.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.97] text-slate-200 hover:text-white border border-white/10 hover:border-white/20 text-sm sm:text-base font-medium transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] flex items-center gap-2 group"
            >
              <span>Precios 2026</span>
              <span className="text-slate-400 group-hover:text-white transition-colors">↗</span>
            </a>

            <a
              href="#proyectos"
              className="px-5 py-4 active:scale-[0.97] text-slate-400 hover:text-white text-sm sm:text-base font-medium transition-all duration-150 flex items-center gap-1.5"
            >
              <span>Proyectos</span>
              <svg 
                className="w-4 h-4 text-slate-500" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Fila de Pilares Reales (Monocromo arquitectónico en Hero) */}
          <div className="pt-8 sm:pt-10 border-t border-white/[0.08] grid grid-cols-3 gap-6 sm:gap-10 max-w-2xl">
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                24/7
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-200 mt-1">
                Visibilidad en Google
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                Tu negocio activo cuando buscan tus servicios
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                1 Clic
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-200 mt-1">
                Contacto Directo
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                Rutas fáciles para llamadas y cotizaciones
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                &lt; 2.5s
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-200 mt-1">
                Carga Rápida
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                Navegación fluida en cualquier celular
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
