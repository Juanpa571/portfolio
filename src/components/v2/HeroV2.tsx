import React, { useEffect } from 'react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const HeroV2: React.FC = () => {
  useEffect(() => {
    (window as any).__heroLoaded = true;
    window.dispatchEvent(new Event('hero-loaded'));
  }, []);

  return (
    <section id="hero" data-ambient-theme="emerald" className="relative min-h-[90vh] lg:min-h-screen pt-32 pb-16 lg:pt-[8.5rem] lg:pb-24 xl:pb-28 bg-transparent text-slate-100 flex flex-col justify-center">

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        
        {/* ========================================================= */}
        {/* GRID PRINCIPAL: TEXTO EDITORIAL (IZQ) + HORIZONTE NOCTURNO (DER) */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* --------------------------------------------------------- */}
          {/* COLUMNA IZQUIERDA: AUTORÍA + TITULAR H1 + CTAS + PILARES */}
          {/* --------------------------------------------------------- */}
          <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-6 space-y-6 lg:space-y-7">
            
            {/* Micro-ficha de autoría humana (Sobria, sin píldoras, tipografía pura) */}
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <img
                  src="/juan-pablo-chacon.jpg"
                  alt="Juan Pablo Chacón - Desarrollador Web"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover border border-white/20 shadow-md"
                  loading="eager"
                  decoding="async"
                />
                <span 
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-slate-950" 
                  title="Disponible para proyectos"
                />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-white tracking-tight flex items-center gap-1.5 font-sans">
                  <span>Juan Pablo Chacón</span>
                  <span className="text-slate-600 font-normal">/</span>
                  <span className="text-slate-300 font-sans text-xs font-normal tracking-normal">Desarrollador Web</span>
                </div>
                <div className="text-xs text-slate-400 font-sans tracking-normal mt-0.5">
                  Ingeniería y diseño a la medida en Cali
                </div>
              </div>
            </div>

            {/* Titular H1 Monumental Preservando estructura y proporción */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] 2xl:text-[4.75rem] font-extrabold tracking-[-0.04em] text-white leading-[1.03]">
              Diseño de páginas web en Cali{' '}
              <br />
              <span className="text-emerald-400 inline-block">
                para vender más.
              </span>
            </h1>

            {/* Texto de soporte calibrado: Framing de autoridad e ingeniería B2B */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              Ingeniería web y plataformas a la medida para empresas y profesionales en Cali que no pueden permitirse perder clientes por lentitud o invisibilidad en Google. Sitios ultrarrápidos, optimizados para posicionar en Google (SEO) y motores de IA (ChatGPT y Gemini) y convertir visitas en ventas.
            </p>

            {/* Acciones principales con foco de conversión magnético */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <a
                href="https://wa.me/573177371301?text=Hola%20Juan%20Pablo,%20quiero%20cotizar%20el%20dise%C3%B1o%20y%20desarrollo%20web%20para%20mi%20negocio"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg bg-white hover:bg-slate-100 active:scale-[0.96] active:brightness-95 text-slate-950 font-bold text-sm sm:text-base tracking-wide transition-[transform,box-shadow,background-color] duration-150 ease-out border border-white hover:border-slate-200 shadow-[0_0_24px_rgba(255,255,255,0.25)] hover:shadow-[0_0_32px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2.5 group cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current shrink-0" />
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
                className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.96] active:brightness-95 text-slate-200 hover:text-white border border-white/10 hover:border-white/20 text-sm sm:text-base font-medium transition-[transform,background-color,border-color,color] duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] flex items-center gap-2 group"
              >
                <span>Precios 2026</span>
                <span className="text-slate-400 group-hover:text-emerald-400 transition-colors">↗</span>
              </a>

              <a
                href="#proyectos"
                className="px-4 sm:px-5 py-3.5 sm:py-4 active:scale-[0.96] active:brightness-95 text-slate-400 hover:text-white text-sm sm:text-base font-medium transition-[transform,color] duration-150 ease-out flex items-center gap-1.5"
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

            {/* Fila de Pilares Reales (Unificados en Verde Esmeralda para máxima sobriedad) */}
            <div className="pt-6 sm:pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-6 sm:gap-8">
              <div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-400 tracking-tight">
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
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-400 tracking-tight">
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
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-400 tracking-tight">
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

          {/* --------------------------------------------------------- */}
          {/* COLUMNA DERECHA: ESPACIO ABIERTO PARA EL SKYLINE NOCTURNO */}
          {/* --------------------------------------------------------- */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-6 relative hidden lg:flex flex-col justify-end items-end min-h-[380px] pointer-events-none select-none">
            {/* Espacio intencional para permitir que los rascacielos iluminados y la atmósfera nocturna respiren libremente */}
          </div>

        </div>

      </div>

    </section>
  );
};
