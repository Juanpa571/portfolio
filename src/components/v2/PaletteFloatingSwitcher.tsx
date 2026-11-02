import React from 'react';
import { JpBrandEmblem } from './JpBrandEmblem';
import type { ThemePaletteOption } from './PaletteComparisonSection';

export interface PaletteFloatingSwitcherProps {
  activeOption: ThemePaletteOption;
  onSelectOption: (option: ThemePaletteOption) => void;
}

export const PaletteFloatingSwitcher: React.FC<PaletteFloatingSwitcherProps> = ({
  activeOption,
  onSelectOption,
}) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[96vw] sm:max-w-max">
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#060911]/92 backdrop-blur-2xl border border-white/15 shadow-[0_16px_50px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
        
        {/* Etiqueta indicadora */}
        <div className="hidden md:flex items-center gap-1.5 pl-3 pr-2 text-[11px] font-mono text-slate-400 font-semibold uppercase tracking-wider select-none border-r border-white/10 mr-1">
          <span>Comparar:</span>
        </div>

        {/* Botón Opción 1: Híbrido (Logo Azul + Texto Verde) */}
        <button
          type="button"
          onClick={() => onSelectOption('hybrid')}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
            activeOption === 'hybrid'
              ? 'bg-cyan-400 text-slate-950 shadow-[0_0_22px_rgba(6,182,212,0.45)] ring-1 ring-cyan-200'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
          title="Activar Opción 1: Logo Azul Cian + Textos Verde Esmeralda"
        >
          <JpBrandEmblem size={15} palette="cyan" />
          <span>Opción 1 <span className="hidden sm:inline">(Logo Azul + Texto Verde)</span></span>
        </button>

        {/* Botón Opción 2: Todo Verde Esmeralda */}
        <button
          type="button"
          onClick={() => onSelectOption('emerald')}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
            activeOption === 'emerald'
              ? 'bg-emerald-400 text-slate-950 shadow-[0_0_22px_rgba(16,185,129,0.45)] ring-1 ring-emerald-200'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
          title="Activar Opción 2: Todo Verde Esmeralda (Monocromático)"
        >
          <JpBrandEmblem size={15} palette="emerald" />
          <span>Opción 2 <span className="hidden sm:inline">(Todo Verde)</span></span>
        </button>

        {/* Botón Opción 3: Todo Azul Cian */}
        <button
          type="button"
          onClick={() => onSelectOption('cyan')}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
            activeOption === 'cyan'
              ? 'bg-cyan-500 text-slate-950 shadow-[0_0_22px_rgba(6,182,212,0.45)] ring-1 ring-cyan-200'
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
          title="Activar Opción 3: Todo Azul Cian (Original)"
        >
          <JpBrandEmblem size={15} palette="cyan" />
          <span>Opción 3 <span className="hidden sm:inline">(Todo Azul)</span></span>
        </button>

      </div>
    </div>
  );
};
