import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { GlowingEdgeCard } from '../ui/GlowingEdgeCard';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface PageSpeedResult {
  url: string;
  score: number;
  lcp: string;
  lcpNumeric: number;
  tbt: string;
  fcp: string;
  speedIndex: string;
  screenshot?: string;
}

export const SpeedComparisonSimulator: React.FC = () => {
  // Pestaña activa: 'auditor' (Auditar mi web en vivo) | 'comparativa' (Simulación Didáctica)
  const [activeTab, setActiveTab] = useState<'auditor' | 'comparativa'>('auditor');

  // ==========================================
  // ESTADO DEL AUDITOR EN VIVO (GOOGLE PAGESPEED)
  // ==========================================
  const [inputUrl, setInputUrl] = useState('');
  const [auditState, setAuditState] = useState<'idle' | 'loading' | 'success' | 'fallback' | 'error'>('idle');
  const [loadingStage, setLoadingStage] = useState(0);
  const [auditProgress, setAuditProgress] = useState(0);
  const [auditResult, setAuditResult] = useState<PageSpeedResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const stageIntervalRef = useRef<any>(null);

  const loadingStages = [
    'Conectando con la API oficial de Google Lighthouse...',
    'Emulando dispositivo móvil en red 4G estándar...',
    'Descargando recursos, estilos y scripts bloqueantes...',
    'Midiendo métricas Core Web Vitals (LCP, TBT, CLS)...',
    'Generando diagnóstico comercial de retención de clientes...',
  ];

  // Sanitización de URL
  const cleanInputUrl = (input: string): string => {
    let cleaned = input.trim();
    if (!cleaned) return '';
    cleaned = cleaned.replace(/^https?:\/\//i, '').replace(/^www\./i, '');
    cleaned = cleaned.split('/')[0].split('?')[0].split('#')[0];
    return cleaned;
  };

  const handleRunAudit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const domain = cleanInputUrl(inputUrl);
    if (!domain || !domain.includes('.')) {
      setErrorMessage('Por favor ingresa una dirección web válida (ej. tuempresa.com)');
      setAuditState('error');
      return;
    }

    setAuditState('loading');
    setErrorMessage(null);
    setAuditProgress(15);
    setLoadingStage(0);

    if (stageIntervalRef.current) clearInterval(stageIntervalRef.current);
    stageIntervalRef.current = setInterval(() => {
      setAuditProgress((prev) => Math.min(94, prev + Math.floor(Math.random() * 8) + 4));
      setLoadingStage((prev) => (prev < loadingStages.length - 1 ? prev + 1 : prev));
    }, 2400);

    const targetUrl = `https://${domain}`;

    try {
      const apiKey = import.meta.env.VITE_PAGESPEED_API_KEY || '';
      const keyParam = apiKey ? `&key=${apiKey}` : '';
      const endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(targetUrl)}&strategy=mobile&category=performance${keyParam}`;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 35000);

      const res = await fetch(endpoint, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (stageIntervalRef.current) clearInterval(stageIntervalRef.current);

      if (!res.ok) {
        if (res.status === 429) {
          // Cuota excedida en la API pública de Google: fallback directo con un clic
          setAuditState('fallback');
          return;
        }
        const errJson = await res.json().catch(() => null);
        throw new Error(errJson?.error?.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      const lighthouse = data.lighthouseResult;
      const score = Math.round((lighthouse.categories?.performance?.score || 0) * 100);
      const audits = lighthouse.audits || {};

      const result: PageSpeedResult = {
        url: targetUrl,
        score,
        lcp: audits['largest-contentful-paint']?.displayValue || 'N/A',
        lcpNumeric: audits['largest-contentful-paint']?.numericValue || 0,
        tbt: audits['total-blocking-time']?.displayValue || '0 ms',
        fcp: audits['first-contentful-paint']?.displayValue || 'N/A',
        speedIndex: audits['speed-index']?.displayValue || 'N/A',
        screenshot: audits['final-screenshot']?.details?.data || audits['screenshot']?.details?.data,
      };

      setAuditProgress(100);
      setAuditResult(result);
      setAuditState('success');
    } catch (err: any) {
      if (stageIntervalRef.current) clearInterval(stageIntervalRef.current);
      if (err.name === 'AbortError') {
        setErrorMessage('El sitio web tardó más de 35 segundos en responder a los servidores de Google. Esto confirma una velocidad móvil extremadamente crítica.');
      } else {
        // En caso de bloqueo por firewall de Google o fallo de conexión, ofrecemos fallback
        setAuditState('fallback');
      }
    }
  };

  useEffect(() => {
    return () => {
      if (stageIntervalRef.current) clearInterval(stageIntervalRef.current);
    };
  }, []);

  // ==========================================
  // ESTADO DE LA SIMULACIÓN DIDÁCTICA (PREVIA)
  // ==========================================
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
    if (activeTab === 'comparativa') {
      startSimulation('slow');
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeTab]);

  const handleTestClick = () => {
    if (selectedMode === 'slow') {
      setClickFeedback('Fricción en celular: 720ms de bloqueo de CPU por plugins pesados. La persona se cansa y se sale.');
      setTimeout(() => setClickFeedback(null), 3500);
    } else {
      setClickFeedback('Respuesta instantánea (16ms). Tu cliente cotiza sin esperas ni fricción.');
      setTimeout(() => setClickFeedback(null), 2500);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return { text: 'text-emerald-400', border: 'border-emerald-500/40', bg: 'bg-emerald-500/10' };
    if (score >= 50) return { text: 'text-amber-400', border: 'border-amber-500/40', bg: 'bg-amber-500/10' };
    return { text: 'text-red-400', border: 'border-red-500/40', bg: 'bg-red-500/10' };
  };

  const currentDomain = cleanInputUrl(inputUrl) || 'miempresa.com';

  return (
    <section 
      id="simulador" 
      data-ambient-theme="cyan"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-slate-100 font-sans"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado Editorial de la Sección */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-sans uppercase tracking-wider text-cyan-400 font-semibold mb-3 block">
            Laboratorio de Rendimiento & Auditoría en Vivo
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.035em] text-white leading-[1.08]">
            Comprueba qué siente tu cliente{' '}
            <span className="text-cyan-400">al entrar a tu página web.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Cuando alguien busca tus servicios en Google desde su celular, tienes menos de 2.5 segundos antes de que abandone la página. Audita tu sitio web en vivo con Google Lighthouse o prueba la simulación comparativa de velocidad.
          </p>
        </div>

        {/* Tablero Principal con GlowingEdgeCard */}
        <GlowingEdgeCard mode="dark" glowColor="cyan" className="overflow-hidden">
          <div className="p-6 sm:p-10 lg:p-12 bg-white/[0.015]">
            
            {/* Selector de Pestañas Principal (Auditar mi web vs Simulación didáctica) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 border-b border-white/[0.08]">
              <div className="flex rounded-xl bg-black/40 p-1.5 border border-white/10 select-none">
                <button
                  type="button"
                  onClick={() => setActiveTab('auditor')}
                  className={`flex-1 sm:flex-none px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 ${
                    activeTab === 'auditor'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>⚡ Auditar mi web en vivo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('comparativa')}
                  className={`flex-1 sm:flex-none px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 ${
                    activeTab === 'comparativa'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Comparativa Didáctica</span>
                </button>
              </div>

              {activeTab === 'comparativa' && (
                <button
                  type="button"
                  onClick={() => startSimulation(selectedMode)}
                  className="px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] active:scale-[0.97] text-xs font-sans font-medium text-slate-300 hover:text-white transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>↺</span>
                  <span>Repetir medición de carga</span>
                </button>
              )}
            </div>

            {/* ========================================================= */}
            {/* VISTA 1: AUDITOR EN VIVO CON GOOGLE LIGHTHOUSE            */}
            {/* ========================================================= */}
            {activeTab === 'auditor' && (
              <div className="pt-8 space-y-8">
                
                {/* Formulario de Ingreso de URL */}
                <div className="max-w-2xl">
                  <label className="block text-xs font-sans uppercase tracking-wider text-slate-300 font-semibold mb-3">
                    Ingresa la dirección web de tu negocio para analizarla:
                  </label>
                  <form onSubmit={handleRunAudit} className="flex flex-col sm:flex-row gap-3 items-stretch">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-sans text-slate-500 pointer-events-none select-none">
                        https://
                      </span>
                      <input
                        type="text"
                        value={inputUrl}
                        onChange={(e) => {
                          setInputUrl(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="tuempresa.com"
                        className="w-full pl-20 pr-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={auditState === 'loading'}
                      className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-slate-950 font-bold text-xs sm:text-sm font-sans tracking-wide transition-all shadow-[0_0_24px_rgba(6,182,212,0.3)] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 shrink-0"
                    >
                      {auditState === 'loading' ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                          <span>Auditando en Google...</span>
                        </>
                      ) : (
                        <>
                          <span>Auditar con Google</span>
                          <span>→</span>
                        </>
                      )}
                    </button>
                  </form>

                  {errorMessage && auditState === 'error' && (
                    <p className="mt-2.5 text-xs text-red-400 font-sans">
                      ⚠️ {errorMessage}
                    </p>
                  )}
                </div>

                {/* Estado: Esperando análisis (Placeholder inicial) */}
                {auditState === 'idle' && (
                  <div className="p-8 sm:p-12 rounded-2xl bg-black/30 border border-white/[0.08] text-center max-w-2xl mx-auto space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto text-xl">
                      ⚡
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      Emulador directo de Google PageSpeed en celulares
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      Escribe tu dirección web arriba para conectar directamente con los servidores de Google Lighthouse. Mediremos el tiempo de carga móvil en segundos reales, el tiempo de bloqueo de procesador (TBT) y el impacto comercial en la retención de tus clientes.
                    </p>
                    <div className="pt-2 flex items-center justify-center gap-6 text-xs text-slate-400">
                      <span>• Red móvil 4G</span>
                      <span>• Métricas Core Web Vitals</span>
                      <span>• Diagnóstico de conversión</span>
                    </div>
                  </div>
                )}

                {/* Estado: Cargando / Analizando con Google */}
                {auditState === 'loading' && (
                  <div className="p-8 sm:p-12 rounded-2xl bg-black/40 border border-cyan-500/30 max-w-2xl mx-auto space-y-6">
                    <div className="flex items-center justify-between text-xs font-sans text-slate-300">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        <span>Analizando: <strong className="text-white">https://{currentDomain}</strong></span>
                      </span>
                      <span className="font-bold text-cyan-400">{auditProgress}%</span>
                    </div>

                    {/* Barra de Progreso */}
                    <div className="w-full h-2.5 rounded-full bg-black/60 border border-white/10 overflow-hidden">
                      <motion.div
                        className="h-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                        initial={{ width: '10%' }}
                        animate={{ width: `${auditProgress}%` }}
                        transition={{ duration: 0.4, ease: EASE_OUT }}
                      />
                    </div>

                    {/* Mensaje de Etapa Actual */}
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin shrink-0" />
                      <span className="text-xs sm:text-sm text-slate-200 font-sans">
                        {loadingStages[loadingStage]}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 text-center font-sans">
                      Los servidores de Google analizan la web descargando cada imagen, estilo y código JavaScript sobre un dispositivo móvil emulado. Toma entre 10 y 20 segundos.
                    </p>
                  </div>
                )}

                {/* Estado: Éxito con Resultados de Google Lighthouse */}
                {auditState === 'success' && auditResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2"
                  >
                    {/* Panel de Métricas & Diagnóstico */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                      
                      {/* Cabecera del Reporte */}
                      <div className="p-6 rounded-2xl bg-black/30 border border-white/[0.08] space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                          <div className="text-xs font-sans text-slate-400">
                            Sitio auditado: <strong className="text-white font-semibold">{auditResult.url}</strong>
                          </div>
                          <div className="text-xs font-sans text-emerald-400 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Datos oficiales Google Lighthouse</span>
                          </div>
                        </div>

                        {/* Puntuación y LCP Principal */}
                        <div className="grid grid-cols-2 gap-4 pt-1">
                          <div>
                            <div className="text-xs font-sans text-slate-400 uppercase tracking-wider mb-1">
                              Rendimiento Móvil:
                            </div>
                            <div className="flex items-baseline gap-2">
                              <span className={`text-5xl sm:text-6xl font-extrabold tracking-tight font-sans ${getScoreColor(auditResult.score).text}`}>
                                {auditResult.score}
                              </span>
                              <span className="text-sm font-sans text-slate-400">/ 100</span>
                            </div>
                            <span className="text-xs font-sans text-slate-400 block mt-1">
                              {auditResult.score < 50 ? '⚠️ Nivel Crítico (Alto rebote)' : auditResult.score < 90 ? 'Mejorable en celulares' : 'Excelente rendimiento'}
                            </span>
                          </div>

                          <div>
                            <div className="text-xs font-sans text-slate-400 uppercase tracking-wider mb-1">
                              Carga Principal (LCP):
                            </div>
                            <div className={`text-5xl sm:text-6xl font-extrabold tracking-tight font-sans ${auditResult.lcpNumeric > 2500 ? 'text-red-400' : 'text-cyan-400'}`}>
                              {auditResult.lcp}
                            </div>
                            <span className="text-xs font-sans text-slate-400 block mt-1">
                              {auditResult.lcpNumeric > 2500 ? 'Supera el límite de 2.5s' : 'Carga dentro de la meta (< 2.5s)'}
                            </span>
                          </div>
                        </div>

                        {/* Fichas Secundarias: TBT y FCP */}
                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.06]">
                          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                            <div className="text-[11px] text-slate-400 uppercase tracking-wider">Bloqueo de CPU (TBT):</div>
                            <div className="text-base sm:text-lg font-bold text-white mt-0.5">{auditResult.tbt}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">Tiempo que la pantalla se congela</div>
                          </div>
                          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                            <div className="text-[11px] text-slate-400 uppercase tracking-wider">Primer Pintado (FCP):</div>
                            <div className="text-base sm:text-lg font-bold text-white mt-0.5">{auditResult.fcp}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">Aparición de los primeros textos</div>
                          </div>
                        </div>
                      </div>

                      {/* Diagnóstico Comercial Específico */}
                      <div className="p-6 rounded-2xl bg-black/30 border border-white/[0.08] space-y-3">
                        <div className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                          Diagnóstico Comercial para {currentDomain}:
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                          {auditResult.score < 50
                            ? `Con una puntuación de ${auditResult.score}/100 y ${auditResult.lcp} de carga en celulares, tu página web está perdiendo más del 50% de las personas que hacen clic desde Google. Cada segundo de espera hace que el cliente regrese a Google y contrate a tu competencia en Cali o Colombia.`
                            : auditResult.score < 90
                            ? `Tu puntuación es de ${auditResult.score}/100 con ${auditResult.lcp} de carga. Aunque el sitio funciona, la fricción de scripts en celulares lentos limita tu posicionamiento en Google y reduce las cotizaciones por WhatsApp.`
                            : `Tu sitio tiene un excelente puntaje de ${auditResult.score}/100. Cuentas con una base sólida; el siguiente paso es asegurar que la arquitectura de páginas y el SEO local capten la mayor cantidad de clientes comerciales.`}
                        </p>
                      </div>

                      {/* Botón de Contacto y Acción Comercial */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={`https://wa.me/573177371301?text=${encodeURIComponent(
                            `Hola Juan Pablo, acabo de auditar mi página web (${auditResult.url}) con el auditor de Google Lighthouse y obtuve un puntaje de ${auditResult.score}/100 con ${auditResult.lcp} de carga. Quiero optimizarla para captar más clientes.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 px-6 py-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs sm:text-sm font-sans tracking-wide transition-all shadow-[0_0_24px_rgba(6,182,212,0.3)] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-slate-950 shrink-0" />
                          <span>Optimizar mi página web vía WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            setAuditState('idle');
                            setInputUrl('');
                          }}
                          className="px-5 py-4 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-sans font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
                        >
                          Auditar otro sitio
                        </button>
                      </div>

                    </div>

                    {/* Mockup del Teléfono con la Captura Real de su Web */}
                    <div className="lg:col-span-5 flex flex-col items-center justify-center">
                      <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-slate-950 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
                        
                        {/* Barra Superior del Celular */}
                        <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08] text-[11px] font-sans text-slate-400 select-none">
                          <span className="flex items-center gap-1.5 truncate max-w-[200px]">
                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                            <span className="truncate">{currentDomain}</span>
                          </span>
                          <span className="text-[10px] text-slate-500 shrink-0">Google Mobile</span>
                        </div>

                        {/* Pantalla del Teléfono con Captura Real de Google */}
                        <div className="relative min-h-[340px] max-h-[460px] bg-slate-900 overflow-hidden flex flex-col items-center justify-center">
                          {auditResult.screenshot ? (
                            <img
                              src={auditResult.screenshot}
                              alt={`Captura móvil de ${currentDomain} tomada por Google Lighthouse`}
                              className="w-full h-full object-cover object-top"
                              loading="lazy"
                            />
                          ) : (
                            <div className="p-6 text-center space-y-3">
                              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-300">
                                📱
                              </div>
                              <div className="text-xs font-bold text-white">{currentDomain}</div>
                              <div className="text-[11px] text-slate-400">
                                Rendimiento: <strong className={getScoreColor(auditResult.score).text}>{auditResult.score}/100</strong>
                              </div>
                            </div>
                          )}

                          {/* Badge flotante con el Score Real de Google */}
                          <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-xs font-bold font-sans flex items-center gap-1.5 shadow-lg">
                            <span className="text-slate-400 text-[10px]">Google:</span>
                            <span className={getScoreColor(auditResult.score).text}>{auditResult.score}/100</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Estado: Fallback elegante si Google API limita peticiones directas */}
                {auditState === 'fallback' && (
                  <div className="p-8 sm:p-12 rounded-2xl bg-black/40 border border-white/[0.1] max-w-2xl mx-auto space-y-6 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto text-xl">
                      🚀
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        Abre el diagnóstico oficial de {currentDomain} en Google PageSpeed
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        Para consultas concurrentes y auditorías detalladas completas, hemos preparado el enlace directo a la consola oficial de Google Lighthouse con tu dominio precargado:
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                      <a
                        href={`https://pagespeed.web.dev/analysis?url=https%3A%2F%2F${encodeURIComponent(currentDomain)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs sm:text-sm font-sans tracking-wide transition-all shadow-[0_0_24px_rgba(6,182,212,0.3)] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Abrir análisis oficial en Google PageSpeed</span>
                        <span>↗</span>
                      </a>

                      <a
                        href={`https://wa.me/573177371301?text=${encodeURIComponent(
                          `Hola Juan Pablo, quiero que hagas una auditoría técnica de mi página web (https://${currentDomain}) en un video de 90 segundos.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-xs sm:text-sm font-sans font-medium text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-slate-300" />
                        <span>Solicitar auditoría en video de 90s</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAuditState('idle')}
                      className="text-xs text-slate-400 hover:text-white underline font-sans pt-2 block mx-auto cursor-pointer"
                    >
                      Probar con otro dominio
                    </button>
                  </div>
                )}

              </div>
            )}

            {/* ========================================================= */}
            {/* VISTA 2: SIMULACIÓN COMPARATIVA DIDÁCTICA (PREVIA)        */}
            {/* ========================================================= */}
            {activeTab === 'comparativa' && (
              <div className="pt-8">
                
                {/* Selector de Opciones (WordPress vs JP Studios) */}
                <div className="flex rounded-xl bg-black/40 p-1.5 border border-white/10 select-none max-w-md mb-8">
                  <button
                    type="button"
                    onClick={() => startSimulation('slow')}
                    className={`flex-1 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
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
                    className={`flex-1 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                      selectedMode === 'fast'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Ingeniería JP Studios (React 19)
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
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
            )}

          </div>
        </GlowingEdgeCard>

      </div>
    </section>
  );
};
