import React from 'react';

export interface TelemetryMetricsBarProps {
  accentPalette?: 'cyan' | 'emerald';
}

export const TelemetryMetricsBar: React.FC<TelemetryMetricsBarProps> = ({ accentPalette = 'emerald' }) => {
  const accentClass = accentPalette === 'cyan' ? 'text-cyan-400' : 'text-emerald-400';

  return (
    <section className="relative z-10 border-y border-white/[0.08] bg-white/[0.015] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
          <div>
            <div className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${accentClass} tracking-tight font-sans`}>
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
            <div className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${accentClass} tracking-tight font-sans`}>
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
            <div className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${accentClass} tracking-tight font-sans`}>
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
    </section>
  );
};
