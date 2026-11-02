import React from 'react';
import { JpBrandEmblem } from './JpBrandEmblem';

export type ThemePaletteOption = 'hybrid' | 'emerald' | 'cyan';

export interface PaletteComparisonSectionProps {
  activeOption: ThemePaletteOption;
  onSelectOption: (option: ThemePaletteOption) => void;
}

export const PaletteComparisonSection: React.FC<PaletteComparisonSectionProps> = ({
  activeOption,
  onSelectOption,
}) => {
  return (
    <section 
      id="comparacion-paletas"
      className="relative z-20 py-20 sm:py-24 bg-gradient-to-b from-[#070b14] via-[#090f1d] to-[#070b14] border-y border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado Editorial de la Comparación */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
            01 // Dirección de Arte Cromática
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Previsualización en paralelo de ambas opciones
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Compara aquí las dos direcciones cromáticas lado a lado sobre componentes reales de la web. Haz clic en cualquiera de las tarjetas (o usa el selector flotante inferior) para transformar la página completa en tiempo real.
          </p>
        </div>

        {/* Cuadrícula Comparativa 2 Columnas Principales */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* ========================================================= */}
          {/* OPCIÓN 1: HÍBRIDO (LOGO AZUL + TEXTOS VERDES)              */}
          {/* ========================================================= */}
          <div 
            onClick={() => onSelectOption('hybrid')}
            className={`cursor-pointer rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative border ${
              activeOption === 'hybrid'
                ? 'bg-gradient-to-b from-cyan-950/25 via-[#070b14] to-[#070b14] border-cyan-400/60 shadow-[0_0_40px_rgba(6,182,212,0.18)] ring-1 ring-cyan-400/40'
                : 'bg-white/[0.02] hover:bg-white/[0.04] border-white/10 hover:border-cyan-400/30'
            }`}
          >
            <div>
              {/* Etiqueta de Estado Activo (Cumpliendo Anti-Capsule Mandate) */}
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-cyan-400">
                  <span className="w-2 h-2 rounded-sm bg-cyan-400 inline-block animate-pulse" />
                  <span>Opción 1 · Tu Preferencia</span>
                </div>
                {activeOption === 'hybrid' ? (
                  <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                    [ ACTIVA EN TODA LA WEB ]
                  </span>
                ) : (
                  <span className="text-xs font-mono text-slate-400 group-hover:text-white transition-colors">
                    Clic para activar ↗
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Monograma Azul + Textos Verdes
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  <strong className="text-cyan-300">Equilibrio perfecto:</strong> El monograma en azul cian-zafiro comunica precisión de software y rigor técnico, mientras que el verde esmeralda destaca los textos comerciales y métricas de conversión.
                </p>
              </div>

              {/* MOCKUP 01: Cabecera en Vivo */}
              <div className="mt-6 p-4 rounded-xl bg-[#04070e] border border-white/10 space-y-3">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Cabecera (Monograma Oficial)
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2.5">
                    <JpBrandEmblem size={26} palette="cyan" />
                    <span className="font-sans font-extrabold text-base tracking-tight text-white">
                      JP Studios<span className="text-cyan-400">.</span>
                    </span>
                  </div>
                  <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white text-slate-950">
                    Hablemos →
                  </span>
                </div>
              </div>

              {/* MOCKUP 02: Titular Hero en Vivo */}
              <div className="mt-4 p-4 rounded-xl bg-[#04070e] border border-white/10 space-y-3">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Titular Principal
                </div>
                <div className="p-4 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                    Diseño de páginas web en Cali <br />
                    <span className="text-emerald-400 font-bold inline-block">para vender más.</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-2">
                    Ingeniería web de alto rendimiento para negocios que compiten por los primeros lugares.
                  </div>
                </div>
              </div>

              {/* MOCKUP 03: Métricas de Negocio en Vivo */}
              <div className="mt-4 p-4 rounded-xl bg-[#04070e] border border-white/10 space-y-3">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Métricas de Conversión y Rendimiento
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                    <div className="text-2xl font-black text-emerald-400 font-sans">24/7</div>
                    <div className="text-[11px] font-bold text-slate-200 mt-0.5">Visibilidad Google</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                    <div className="text-2xl font-black text-emerald-400 font-sans">53%</div>
                    <div className="text-[11px] font-bold text-slate-200 mt-0.5">Retención Móvil</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Botón de Selección */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                type="button"
                className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeOption === 'hybrid'
                    ? 'bg-cyan-400 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.35)]'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                }`}
              >
                <span>{activeOption === 'hybrid' ? '✓ Opción 1 Activa en toda la web' : 'Activar Opción 1 (Logo Azul + Texto Verde)'}</span>
              </button>
            </div>
          </div>


          {/* ========================================================= */}
          {/* OPCIÓN 2: TOTAL LOOK ESMERALDA (COMO EN TUS CAPTURAS)     */}
          {/* ========================================================= */}
          <div 
            onClick={() => onSelectOption('emerald')}
            className={`cursor-pointer rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative border ${
              activeOption === 'emerald'
                ? 'bg-gradient-to-b from-emerald-950/25 via-[#070b14] to-[#070b14] border-emerald-400/60 shadow-[0_0_40px_rgba(16,185,129,0.18)] ring-1 ring-emerald-400/40'
                : 'bg-white/[0.02] hover:bg-white/[0.04] border-white/10 hover:border-emerald-400/30'
            }`}
          >
            <div>
              {/* Etiqueta de Estado Activo */}
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-emerald-400">
                  <span className="w-2 h-2 rounded-sm bg-emerald-400 inline-block animate-pulse" />
                  <span>Opción 2 · Como en tus capturas</span>
                </div>
                {activeOption === 'emerald' ? (
                  <span className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider">
                    [ ACTIVA EN TODA LA WEB ]
                  </span>
                ) : (
                  <span className="text-xs font-mono text-slate-400 group-hover:text-white transition-colors">
                    Clic para activar ↗
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Todo Verde Esmeralda Nocturno
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  <strong className="text-emerald-300">Enfoque monocromático:</strong> Tanto el monograma oficial como los titulares y métricas comparten el tono esmeralda. Máxima coherencia de un solo color de acento sobre obsidiana profunda.
                </p>
              </div>

              {/* MOCKUP 01: Cabecera en Vivo */}
              <div className="mt-6 p-4 rounded-xl bg-[#04070e] border border-white/10 space-y-3">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Cabecera (Monograma Oficial)
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2.5">
                    <JpBrandEmblem size={26} palette="emerald" />
                    <span className="font-sans font-extrabold text-base tracking-tight text-white">
                      JP Studios<span className="text-emerald-400">.</span>
                    </span>
                  </div>
                  <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white text-slate-950">
                    Hablemos →
                  </span>
                </div>
              </div>

              {/* MOCKUP 02: Titular Hero en Vivo */}
              <div className="mt-4 p-4 rounded-xl bg-[#04070e] border border-white/10 space-y-3">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Titular Principal
                </div>
                <div className="p-4 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                    Diseño de páginas web en Cali <br />
                    <span className="text-emerald-400 font-bold inline-block">para vender más.</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-2">
                    Ingeniería web de alto rendimiento para negocios que compiten por los primeros lugares.
                  </div>
                </div>
              </div>

              {/* MOCKUP 03: Métricas de Negocio en Vivo */}
              <div className="mt-4 p-4 rounded-xl bg-[#04070e] border border-white/10 space-y-3">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Métricas de Conversión y Rendimiento
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                    <div className="text-2xl font-black text-emerald-400 font-sans">24/7</div>
                    <div className="text-[11px] font-bold text-slate-200 mt-0.5">Visibilidad Google</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                    <div className="text-2xl font-black text-emerald-400 font-sans">53%</div>
                    <div className="text-[11px] font-bold text-slate-200 mt-0.5">Retención Móvil</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Botón de Selección */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                type="button"
                className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeOption === 'emerald'
                    ? 'bg-emerald-400 text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.35)]'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                }`}
              >
                <span>{activeOption === 'emerald' ? '✓ Opción 2 Activa en toda la web' : 'Activar Opción 2 (Todo Verde Esmeralda)'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Fila Inferior para Opción 3 (Todo Azul Cian Original) */}
        <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <JpBrandEmblem size={24} palette="cyan" />
              <span className="font-extrabold text-white text-base">JP Studios<span className="text-cyan-400">.</span></span>
            </div>
            <div className="text-xs text-slate-400">
              <strong className="text-slate-200">¿Prefieres ver todo azul cian como antes?</strong> Puedes probar la versión 100% azul eléctrico (logo y textos).
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectOption('cyan')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeOption === 'cyan'
                ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                : 'bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10'
            }`}
          >
            {activeOption === 'cyan' ? '✓ Opción 3 Activa (Todo Azul)' : 'Probar Opción 3 (Todo Azul)'}
          </button>
        </div>

      </div>
    </section>
  );
};
