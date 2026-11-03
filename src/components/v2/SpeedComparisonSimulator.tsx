import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { GlowingEdgeCard } from '../ui/GlowingEdgeCard';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const SpeedComparisonSimulator: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState<'slow' | 'fast'>('slow');
  const [timer, setTimer] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [clickFeedback, setClickFeedback] = useState<string | null>(null);
  const timerRef = useRef<any>(null);

  const startSimulation = (mode: 'slow' | 'fast') => {
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedMode(mode);
    setTimer(0);
    setIsRunning(true);
    setClickFeedback(null);

    const targetTime = mode === 'slow' ? 5.4 : 1.4;
    const intervalMs = 40;
    const increment = 0.1;

    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        const next = Math.round((prev + increment) * 10) / 10;
        if (next >= targetTime) {
          clearInterval(timerRef.current);
          setIsRunning(false);
          return targetTime;
        }
        return next;
      });
    }, intervalMs);
  };

  useEffect(() => {
    startSimulation('slow');
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleTestClick = () => {
    if (selectedMode === 'slow') {
      setClickFeedback('Fricción en celular: 720ms de bloqueo de CPU por plugins pesados. La persona se cansa y se sale.');
      setTimeout(() => setClickFeedback(null), 3500);
    } else {
      setClickFeedback('Respuesta instantánea (16ms). Tu cliente cotiza sin esperas ni fricción.');
      setTimeout(() => setClickFeedback(null), 2500);
    }
  };

  return (
    <section 
      id="simulador" 
      data-ambient-theme="cyan"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-slate-100 font-sans"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado Didáctico */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-sans uppercase tracking-wider text-cyan-400 font-semibold mb-3 block">
            Simulación Didáctica en Vivo
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.035em] text-white leading-[1.08]">
            Prueba con tus manos qué siente tu cliente{' '}
            <span className="text-cyan-400">al entrar a tu web.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Cuando un cliente potencial busca tu servicio en Google desde su celular, tienes menos de 3 segundos antes de que abandone la página. Compara la frustración de una plantilla sobrecargada frente a una arquitectura rápida pensada para posicionar y vender.
          </p>
        </div>

        {/* Tablero del Simulador */}
        <GlowingEdgeCard mode="dark" glowColor="cyan" className="overflow-hidden">
          <div className="p-6 sm:p-10 lg:p-12 bg-white/[0.015]">
            
            {/* Controles del Selector (Segmented switch sobrio sin píldoras) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 border-b border-white/[0.08]">
              <div className="flex rounded-xl bg-black/40 p-1.5 border border-white/10 select-none">
                <button
                  type="button"
                  onClick={() => startSimulation('slow')}
                  className={`flex-1 sm:flex-none px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                    selectedMode === 'slow'
                      ? 'bg-red-500/15 text-red-400 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Plantilla Común (WordPress / Elementor)
                </button>
                <button
                  type="button"
                  onClick={() => startSimulation('fast')}
                  className={`flex-1 sm:flex-none px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                    selectedMode === 'fast'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Ingeniería JP Studios (React 19)
                </button>
              </div>

              {/* Botón de Re-prueba */}
              <button
                type="button"
                onClick={() => startSimulation(selectedMode)}
                className="px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] active:scale-[0.97] text-xs font-sans font-medium text-slate-300 hover:text-white transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>↺</span>
                <span>Repetir medición de carga</span>
              </button>
            </div>

            {/* Pantalla de Comparación Didáctica */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-stretch">
              
              {/* Telemetría del Cronómetro */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <div className="text-xs font-sans text-slate-400 uppercase tracking-wider mb-2">
                    Tiempo de Carga en Red Móvil 4G:
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span 
                      className={`text-6xl sm:text-7xl font-extrabold tracking-tight font-sans transition-colors duration-200 ${
                        selectedMode === 'slow' ? 'text-red-400' : 'text-cyan-400'
                      }`}
                    >
                      {timer.toFixed(1)}s
                    </span>
                    <span className="text-xs font-sans text-slate-400">
                      {selectedMode === 'slow' ? '(Lenta · 53% abandono antes de abrir)' : '(Rápida · 98% retención en 4G)'}
                    </span>
                  </div>

                  {/* Barra de Progreso */}
                  <div className="w-full h-2 rounded-full bg-black/40 border border-white/10 mt-4 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-75 ${
                        selectedMode === 'slow' ? 'bg-red-400' : 'bg-cyan-400'
                      }`}
                      style={{ width: `${Math.min(100, (timer / (selectedMode === 'slow' ? 5.4 : 1.4)) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Explicación Técnica y Comercial Objetiva */}
                <div className="p-5 rounded-2xl bg-black/30 border border-white/[0.08] space-y-3">
                  <div className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                    {selectedMode === 'slow' ? 'Diagnóstico Comercial de la Pérdida:' : 'Ventaja para tu Negocio:'}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal font-sans">
                    {selectedMode === 'slow'
                      ? 'El 53% de los usuarios móviles abandonan un sitio si tarda más de 3 segundos en abrir (Dato oficial de Google). Las bases de datos pesadas y plugins de plantillas generan una pantalla blanca que desespera al comprador y lo manda a la web de tu competidor.'
                      : 'Construyo cada página sin código basura ni plugins lentos. Al abrir en menos de 2.5 segundos, Google premia el sitio con mejor visibilidad en Cali y tu cliente llega directamente a tu WhatsApp en 1 solo clic.'}
                  </p>
                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs font-sans text-slate-400">
                    <span>PageSpeed Rendimiento:</span>
                    <span className={selectedMode === 'slow' ? 'text-red-400 font-bold' : 'text-cyan-400 font-bold'}>
                      {selectedMode === 'slow' ? '32 / 100 (Crítico)' : '98 / 100 (Óptimo)'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mockup de Celular Interactivo en Vivo */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                <div className="w-full max-w-md rounded-3xl border border-white/20 bg-slate-950 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
                  
                  {/* Barra Superior del Dispositivo */}
                  <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08] text-[11px] font-sans text-slate-400 select-none">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-amber-400 animate-pulse' : selectedMode === 'slow' ? 'bg-red-500' : 'bg-cyan-400'}`} />
                      <span>{selectedMode === 'slow' ? 'tupagina.com (WordPress)' : 'tuempresa.com (JP Studios)'}</span>
                    </span>
                    <span>4G Móvil</span>
                  </div>

                  {/* Pantalla Simulada */}
                  <div className="relative min-h-[260px] p-5 flex flex-col justify-between font-sans">
                    {isRunning && selectedMode === 'slow' ? (
                      <div className="my-auto flex flex-col items-center justify-center space-y-3 py-8">
                        <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-red-400 animate-spin" />
                        <span className="text-xs text-slate-400 font-sans">Descargando 42 scripts de plugins...</span>
                        <span className="text-[11px] text-red-400/90 italic">El visitante empieza a desesperarse</span>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-3">
                          <div className="text-base sm:text-lg font-bold text-white tracking-tight">
                            {selectedMode === 'slow' 
                              ? 'Empresa de Servicios Generales' 
                              : 'Ingeniería & Soluciones para Empresas'}
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed font-normal">
                            {selectedMode === 'slow'
                              ? 'Líderes en soluciones corporativas integradas en Colombia con más de 10 años de experiencia.'
                              : 'Presencia digital enfocada en captar clientes comerciales directos por Google y WhatsApp.'}
                          </p>

                          {selectedMode === 'slow' ? (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-[11px] text-red-300 font-sans">
                              ⚠️ Advertencia: 2.4MB de scripts bloquean el procesador del teléfono.
                            </div>
                          ) : (
                            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[11px] text-cyan-300 font-sans">
                              ⚡ Optimizado: Cero plugins bloqueantes. Carga directa en 1.4s.
                            </div>
                          )}
                        </div>

                        {/* Botón Interactivo de Prueba Háptica */}
                        <div className="pt-6 space-y-2">
                          <button
                            type="button"
                            onClick={handleTestClick}
                            className={`w-full py-3 px-4 rounded-xl font-bold text-xs font-sans tracking-wide transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                              selectedMode === 'slow'
                                ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                                : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-md active:scale-[0.98]'
                            }`}
                          >
                            <WhatsAppIcon className={`w-4 h-4 ${selectedMode === 'slow' ? 'fill-slate-400' : 'fill-slate-950'} shrink-0`} />
                            <span>{selectedMode === 'slow' ? 'Cotizar por WhatsApp (Toca para probar)' : 'Hablar directamente por WhatsApp (Toca para probar)'}</span>
                          </button>

                          <AnimatePresence>
                            {clickFeedback && (
                              <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.2, ease: EASE_OUT }}
                                className={`text-[11px] font-sans text-center p-2 rounded-lg ${
                                  selectedMode === 'slow' 
                                    ? 'bg-red-500/15 text-red-300 border border-red-500/30' 
                                    : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                                }`}
                              >
                                {clickFeedback}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </>
                    )}
                  </div>

                </div>
              </div>

            </div>

          </div>
        </GlowingEdgeCard>

      </div>
    </section>
  );
};
