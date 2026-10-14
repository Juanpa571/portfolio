import React, { useState, useRef, useEffect } from 'react';
import { GlowingEdgeCard } from '../ui/GlowingEdgeCard';

/**
 * ProjectsV2
 * 
 * Sección 04: Portafolio de Casos Reales & Evidencia Empírica de Negocio.
 * Construido bajo la Antigravity SEO Bible (Money Page, E-E-A-T real, 0 CLS).
 * 
 * - Caso Insignia: Maranatha Papelería Creativa (Cali, Colombia).
 *   Desarrollo de catálogo interactivo en React 19 + conversión directa a WhatsApp.
 * - Bloque de Confianza: El Estándar de Ingeniería de JP Studios (Garantías de Entrega).
 * - Showcase interactivo: Navegador de precisión, 3D tilt con rAF y pestañas de análisis.
 * - Cumplimiento estricto: Voz en singular independiente (Regla #10).
 * - Cero píldoras decorativas, tipografía sobria y jerarquía pura.
 */
export const ProjectsV2: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reto' | 'ingenieria' | 'impacto'>('reto');
  const previewRef = useRef<HTMLDivElement>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const rAFRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || !previewRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rAFRef.current) {
      cancelAnimationFrame(rAFRef.current);
    }

    rAFRef.current = requestAnimationFrame(() => {
      if (!previewRef.current) return;
      const rect = previewRef.current.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      previewRef.current.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(6px)`;
    });
  };

  const handlePointerLeave = () => {
    if (rAFRef.current) {
      cancelAnimationFrame(rAFRef.current);
      rAFRef.current = null;
    }
    if (previewRef.current) {
      previewRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
    }
  };

  const whatsappUrl = `https://wa.me/573177371301?text=${encodeURIComponent(
    'Hola Juan Pablo, estuve viendo el caso de Maranatha en tu portafolio y quiero cotizar una plataforma web de alto rendimiento para mi empresa.'
  )}`;

  return (
    <section 
      id="proyectos" 
      data-ambient-theme="platinum"
      className="relative py-28 sm:py-36 lg:py-44 xl:py-48 bg-transparent text-slate-100"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* ENCABEZADO EDITORIAL DEL BLOQUE: EVIDENCIA REAL           */}
        {/* ========================================================= */}
        <div id="proyectos-header" className="max-w-3xl mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.03em] text-white leading-[1.08]">
            Casos de estudio donde la técnica{' '}
            <span className="text-white">genera ventas.</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Sistemas web reales, con clientes reales y en vivo. No diseño pantallas decorativas: construyo plataformas rápidas pensadas para posicionar en Google y convertir visitas en cotizaciones todos los días.
          </p>
        </div>

        {/* ========================================================= */}
        {/* CASO 01: MARANATHA PAPELERÍA CREATIVA (CASO INSIGNIA)     */}
        {/* ========================================================= */}
        <div className="space-y-12 sm:space-y-16">
          
          <GlowingEdgeCard mode="dark" glowColor="cyan" className="overflow-hidden">
            <article className="p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Columna Izquierda: Arquitectura del Caso y Métricas Reales */}
                <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
                  <div>
                    {/* Metadatos funcionales sin cápsulas */}
                    <div className="flex items-center gap-3 text-xs font-mono text-slate-400 mb-3">
                      <span className="text-cyan-400 font-bold">CASO 01</span>
                      <span className="text-white/20">/</span>
                      <span>CALI, COLOMBIA</span>
                      <span className="text-white/20">/</span>
                      <span className="text-emerald-400 font-semibold">100/100 EN GOOGLE</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
                      Maranatha Papelería Creativa
                    </h3>
                    
                    <p className="text-sm sm:text-base text-slate-300 mt-2 font-medium">
                      Catálogo digital de productos y sistema de cotizaciones directas a WhatsApp.
                    </p>

                    {/* Navegación por pestañas de análisis técnico */}
                    <div className="mt-6 pt-5 border-t border-white/[0.08]">
                      <div className="flex border-b border-white/[0.08] gap-4 sm:gap-6 text-xs font-mono mb-4">
                        <button
                          type="button"
                          onClick={() => setActiveTab('reto')}
                          className={`pb-2.5 transition-all text-left ${
                            activeTab === 'reto'
                              ? 'text-white font-bold border-b-2 border-rose-400'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          01. EL RETO
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('ingenieria')}
                          className={`pb-2.5 transition-all text-left ${
                            activeTab === 'ingenieria'
                              ? 'text-white font-bold border-b-2 border-cyan-400'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          02. LA INGENIERÍA
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('impacto')}
                          className={`pb-2.5 transition-all text-left ${
                            activeTab === 'impacto'
                              ? 'text-white font-bold border-b-2 border-emerald-400'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          03. EL IMPACTO
                        </button>
                      </div>

                      {/* Contenido dinámico según pestaña activa */}
                      <div className="min-h-[140px] text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {activeTab === 'reto' && (
                          <div className="space-y-2 animate-fadeIn">
                            <p>
                              Maranatha dependía casi exclusivamente del «voz a voz». En temporadas bajas, cuando las compras locales caen, los ingresos se veían fuertemente afectados por no tener un canal para captar clientes nuevos.
                            </p>
                            <p className="text-slate-400">
                              Además, cuando alguien pedía información por WhatsApp, le enviaban un catálogo en PDF de más de 40 MB que casi nadie descargaba en su celular, perdiendo ventas en el momento decisivo.
                            </p>
                          </div>
                        )}

                        {activeTab === 'ingenieria' && (
                          <div className="space-y-2 animate-fadeIn">
                            <p>
                              Desarrollé un catálogo digital ultrarrápido en React 19 optimizado para teléfonos móviles. Cero plantillas lentas o WordPress: carga en menos de 1.5s en redes 4G y permite explorar decenas de referencias en segundos sin descargas pesadas.
                            </p>
                            <p className="text-slate-400">
                              Implementé un buscador interactivo instantáneo y un sistema de cotización directa que envía la referencia exacta a WhatsApp con un solo toque, lista para facturar.
                            </p>
                          </div>
                        )}

                        {activeTab === 'impacto' && (
                          <div className="space-y-2 animate-fadeIn">
                            <p>
                              Posicioné el sitio web en el <strong className="text-white">puesto #1 de Google y Google Maps en Cali</strong> para las búsquedas clave del sector, superando a competidores tradicionales de la ciudad.
                            </p>
                            <p className="text-slate-400">
                              Hoy la web atrae compradores corporativos y particulares de forma automática todos los días, estabilizando las ventas incluso en los meses más lentos del año.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Grid de Métricas Clave Auditadas con micro-etiquetas */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-5 border-t border-white/[0.08]">
                    <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="text-[10px] sm:text-xs font-mono text-slate-400 mb-1">VELOCIDAD</div>
                      <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-sans tracking-tight text-emerald-400">
                        &lt; 1.5s
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                        Apertura en celulares
                      </div>
                    </div>

                    <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="text-[10px] sm:text-xs font-mono text-slate-400 mb-1">CONVERSIÓN</div>
                      <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-sans tracking-tight text-white">
                        1 Clic
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                        Directo a WhatsApp
                      </div>
                    </div>

                    <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="text-[10px] sm:text-xs font-mono text-slate-400 mb-1">GOOGLE</div>
                      <div className="text-lg sm:text-xl lg:text-2xl font-extrabold font-sans tracking-tight text-cyan-400">
                        #1 en Cali
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                        Búsqueda orgánica
                      </div>
                    </div>
                  </div>

                  {/* Acciones y Enlaces Externos Reales */}
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <a
                      href="https://maranathapapeleria.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-200 active:scale-[0.97] text-slate-950 text-xs sm:text-sm font-bold tracking-wide transition-all duration-150 shadow-md shadow-white/10 group/btn"
                    >
                      <span>Ver Sitio Web en Vivo</span>
                      <span className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
                    </a>

                    <a
                      href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fmaranathapapeleria.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] active:scale-[0.98] text-slate-300 hover:text-white border border-white/10 text-xs font-sans font-medium transition-all duration-150"
                    >
                      <span>Auditar en PageSpeed (100/100)</span>
                      <span className="text-slate-500">↗</span>
                    </a>
                  </div>
                </div>

                {/* Columna Derecha: Mockup Visual con Inspector de Navegador y Micro-Tilt 3D */}
                <div className="lg:col-span-6">
                  <div 
                    ref={previewRef}
                    onPointerMove={isFinePointer ? handlePointerMove : undefined}
                    onPointerLeave={isFinePointer ? handlePointerLeave : undefined}
                    className="transition-transform duration-300 ease-out will-change-transform"
                  >
                    <a
                      href="https://maranathapapeleria.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/preview block relative rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/40 bg-[#060709] shadow-2xl transition-all duration-300 cursor-pointer"
                      aria-label="Abrir sitio web de Maranatha Papelería Creativa en una nueva pestaña"
                    >
                      {/* Barra de Navegador / Inspector Minimalista */}
                      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.08] text-xs font-mono select-none">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        </div>

                        <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                          <svg className="w-3 h-3 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                          <span className="text-slate-300 font-mono">maranathapapeleria.com</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>100/100</span>
                        </div>
                      </div>

                      {/* Contenedor de la Imagen con Zoom Suave y Overlay Elegante */}
                      <div className="aspect-[1440/1000] w-full overflow-hidden relative bg-[#060709]">
                        <img 
                          src="/projects/maranatha-hero.webp" 
                          alt="Catálogo web interactivo desarrollado para Maranatha Papelería Creativa en Cali"
                          width={1440}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain object-center transition-all duration-700 ease-out group-hover/preview:scale-[1.03] group-hover/preview:brightness-[0.7]"
                        />
                        
                        {/* Viñeta sutil de profundidad */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060709]/70 via-transparent to-transparent pointer-events-none" />

                        {/* Overlay de Inspección Awwwards (Emerge en hover) */}
                        <div className="absolute inset-0 flex flex-col justify-between p-6 pointer-events-none opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300">
                          <div className="flex justify-between text-white/40 font-mono text-xs">
                            <span>+</span>
                            <span>+</span>
                          </div>

                          <div className="flex flex-col items-center justify-center transform translate-y-3 group-hover/preview:translate-y-0 transition-transform duration-300">
                            <div className="px-5 py-2.5 rounded-xl bg-white text-slate-950 font-bold text-xs tracking-wide shadow-2xl flex items-center gap-2">
                              <span>Explorar catálogo en vivo</span>
                              <span className="text-sm">↗</span>
                            </div>
                            <span className="text-[11px] font-mono text-slate-300 mt-2.5 tracking-wider">
                              React 19 · Vite · Cloudflare Pages
                            </span>
                          </div>

                          <div className="flex justify-between text-white/40 font-mono text-xs">
                            <span>+</span>
                            <span>+</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

              </div>
            </article>
          </GlowingEdgeCard>

          {/* ======================================================= */}
          {/* EL ESTÁNDAR DE INGENIERÍA: GARANTÍAS DE ENTREGA         */}
          {/* ======================================================= */}
          <GlowingEdgeCard mode="dark" glowColor="emerald" className="overflow-hidden">
            <div className="p-8 sm:p-10 lg:p-12 relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      Construido como un activo para tu negocio, no como un gasto que caduca.
                    </h3>

                    <p className="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                      Muchas empresas pagan millones por páginas armadas sobre plantillas pesadas que se desconfiguran a los pocos meses o exigen pagar mensualidades eternas para no caerse. Mi estándar es diferente: entrego plataformas ultrarrápidas, 100% tuyas y diseñadas para durar sin depender de nadie. Tres garantías innegociables:
                    </p>
                  </div>

                  {/* 3 Pilares del Estándar */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/[0.06] text-xs">
                    <div className="space-y-1.5">
                      <span className="font-sans text-white font-bold tracking-wider block">01 · CERO PLUGINS LENTOS</span>
                      <p className="text-slate-400 leading-relaxed">
                        Estructurado desde cero para tu negocio. Cero temas inflados de terceros que vuelven lenta la navegación.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-sans text-white font-bold tracking-wider block">02 · VELOCIDAD BLINDADA</span>
                      <p className="text-slate-400 leading-relaxed">
                        El 53% de las visitas abandonan páginas lentas. Tu web abrirá al instante en cualquier teléfono con red 4G.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-sans text-white font-bold tracking-wider block">03 · PROPIEDAD TOTAL</span>
                      <p className="text-slate-400 leading-relaxed">
                        El código, el dominio y los accesos son de tu empresa. Cero mensualidades forzadas de mantenimiento.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha: Llamado a la Acción Directo */}
                <div className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end space-y-4 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-6 lg:pt-0 lg:pl-8">
                  <div className="lg:text-right">
                    <span className="text-xs font-sans font-medium text-slate-400 uppercase tracking-wider block mb-1">
                      Próxima Entrega Disponible
                    </span>
                    <p className="text-sm font-semibold text-white">
                      Plazo de 14 a 21 días para lanzamiento
                    </p>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white hover:bg-slate-100 active:scale-[0.97] text-slate-950 font-bold text-xs sm:text-sm tracking-wide transition-all duration-150 shadow-[0_0_24px_rgba(255,255,255,0.2)] hover:shadow-[0_0_32px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>Cotizar mi proyecto en WhatsApp</span>
                    <svg className="w-4 h-4 text-slate-950 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>

                  <p className="text-[11px] text-slate-400 lg:text-right">
                    Comunicación directa con Juan Pablo Chacón · Sin intermediarios
                  </p>
                </div>

              </div>
            </div>
          </GlowingEdgeCard>

        </div>

      </div>
    </section>
  );
};
