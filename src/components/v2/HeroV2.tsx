import React, { useRef, useEffect } from 'react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const HeroV2: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  // Física 3D reactiva de grado Awwwards: inclinación angular suave + luz volumétrica reactiva
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !window.matchMedia('(pointer: fine)').matches) return;

    let targetRotateX = 0;
    let targetRotateY = 0;
    let targetTranslateX = 0;
    let targetTranslateY = 0;
    let targetGlowX = 0;
    let targetGlowY = 0;
    let targetSheenX = 50;
    let targetSheenY = 50;

    let currentRotateX = 0;
    let currentRotateY = 0;
    let currentTranslateX = 0;
    let currentTranslateY = 0;
    let currentGlowX = 0;
    let currentGlowY = 0;
    let currentSheenX = 50;
    let currentSheenY = 50;
    let rAFId: number;
    let isRunning = false;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalizado respecto a la ventana con clamp elíptico seguro (Cero reflows)
      const rawX = (e.clientX / window.innerWidth) - 0.5;
      const rawY = (e.clientY / window.innerHeight) - 0.5;
      const normX = Math.max(-0.5, Math.min(0.5, rawX));
      const normY = Math.max(-0.5, Math.min(0.5, rawY));

      // Rotación 3D precisa (calibrada para elegancia sobria Awwwards: máx ~5.5deg)
      targetRotateX = -normY * 8.5;
      targetRotateY = normX * 10.5;

      // Desplazamiento sutil de masa física
      targetTranslateX = normX * 16;
      targetTranslateY = normY * 12;

      // Luz volumétrica ambiental en oposición sutil
      targetGlowX = -normX * 28;
      targetGlowY = -normY * 22;

      // Reflejo especular sobre el cristal (0% a 100%)
      targetSheenX = (normX + 0.5) * 100;
      targetSheenY = (normY + 0.5) * 100;
    };

    const handleMouseLeave = () => {
      targetRotateX = 0;
      targetRotateY = 0;
      targetTranslateX = 0;
      targetTranslateY = 0;
      targetGlowX = 0;
      targetGlowY = 0;
      targetSheenX = 50;
      targetSheenY = 50;
    };

    const updatePhysics = () => {
      const ease = 0.055;
      currentRotateX += (targetRotateX - currentRotateX) * ease;
      currentRotateY += (targetRotateY - currentRotateY) * ease;
      currentTranslateX += (targetTranslateX - currentTranslateX) * ease;
      currentTranslateY += (targetTranslateY - currentTranslateY) * ease;
      currentGlowX += (targetGlowX - currentGlowX) * ease;
      currentGlowY += (targetGlowY - currentGlowY) * ease;
      currentSheenX += (targetSheenX - currentSheenX) * ease;
      currentSheenY += (targetSheenY - currentSheenY) * ease;

      const rx = Number(currentRotateX.toFixed(2));
      const ry = Number(currentRotateY.toFixed(2));
      const tx = Number(currentTranslateX.toFixed(1));
      const ty = Number(currentTranslateY.toFixed(1));

      if (stage) {
        stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      if (glowRef.current) {
        const gx = Number(currentGlowX.toFixed(1));
        const gy = Number(currentGlowY.toFixed(1));
        glowRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      }

      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle 650px at ${currentSheenX.toFixed(1)}% ${currentSheenY.toFixed(1)}%, rgba(255,255,255,0.08) 0%, rgba(167,139,250,0.03) 35%, transparent 75%)`;
      }

      const isConverged =
        Math.abs(currentRotateX - targetRotateX) < 0.02 &&
        Math.abs(currentRotateY - targetRotateY) < 0.02 &&
        Math.abs(currentTranslateX - targetTranslateX) < 0.05 &&
        Math.abs(currentTranslateY - targetTranslateY) < 0.05;

      if (!isConverged) {
        rAFId = requestAnimationFrame(updatePhysics);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rAFId = requestAnimationFrame(updatePhysics);
      }
    };

    const handleMouseMoveWrapped = (e: MouseEvent) => {
      handleMouseMove(e);
      startLoop();
    };

    const handleMouseLeaveWrapped = () => {
      handleMouseLeave();
      startLoop();
    };

    window.addEventListener('mousemove', handleMouseMoveWrapped, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeaveWrapped);

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveWrapped);
      window.removeEventListener('mouseleave', handleMouseLeaveWrapped);
      cancelAnimationFrame(rAFId);
    };
  }, []);

  return (
    <section id="hero" data-ambient-theme="cyan" className="relative min-h-screen pt-32 pb-16 lg:pt-[8.5rem] lg:pb-24 xl:pb-28 bg-transparent text-slate-100 flex flex-col justify-center">

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        
        {/* ========================================================= */}
        {/* GRID PRINCIPAL: TEXTO EDITORIAL (IZQ) + PRODUCTO LIBRE (DER) */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
          
          {/* --------------------------------------------------------- */}
          {/* COLUMNA IZQUIERDA: COPYWRITING BASADO EN KEYWORD RESEARCH */}
          {/* --------------------------------------------------------- */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-6 lg:space-y-7">
            
            {/* Titular H1 Monumental Preservando estructura y proporción */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] 2xl:text-[4.75rem] font-extrabold tracking-[-0.04em] text-white leading-[1.03]">
              Diseño de páginas web en Cali{' '}
              <br />
              <span className="text-cyan-400 inline-block">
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
                <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">↗</span>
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

            {/* Fila de Pilares Reales (Unificados cromáticamente para máxima sobriedad) */}
            <div className="pt-6 sm:pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-6 sm:gap-8">
              <div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-cyan-400 tracking-tight">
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
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-cyan-400 tracking-tight">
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
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-cyan-400 tracking-tight">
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
          {/* COLUMNA DERECHA: AUTORÍA DIRECTA + ESCENARIO 3D INTERACTIVO */}
          {/* --------------------------------------------------------- */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex flex-col justify-center items-center lg:items-end [perspective:1400px]">
            
            {/* Halo de luz volumétrica reactiva (se desplaza en oposición sutil al tilt) */}
            <div 
              ref={glowRef}
              aria-hidden="true" 
              className="absolute -inset-10 bg-gradient-to-tr from-violet-600/[0.16] via-cyan-500/[0.10] to-transparent blur-[45px] md:blur-[105px] rounded-full pointer-events-none will-change-transform" 
            />

            {/* Escenario con física 3D real y preservación de capas de profundidad */}
            <div 
              ref={stageRef}
              className="relative w-full max-w-[760px] lg:max-w-[840px] xl:max-w-[920px] 2xl:max-w-[980px] will-change-transform [transform-style:preserve-3d] select-none"
            >
              {/* Micro-ficha de autoría humana (Capa Z frontal: translateZ 26px) */}
              <div className="mb-3.5 flex items-center justify-between gap-3 px-1 [transform:translateZ(26px)] will-change-transform">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src="/juan-pablo-chacon.jpg"
                      alt="Juan Pablo Chacón - Desarrollador Web"
                      width={38}
                      height={38}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-white/20 shadow-md"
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

                {/* Referencia contextual al proyecto real mostrado */}
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-sans text-slate-400 tracking-normal">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400/80" />
                  <span>Caso real: Maranatha</span>
                </div>
              </div>

              {/* Contenedor del dispositivo con sheen especular de cristal (translateZ 0px) */}
              <div className="relative [transform:translateZ(0px)] group/stage">
                <div 
                  ref={sheenRef}
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none rounded-2xl z-10 transition-opacity duration-300 opacity-90"
                />

                <picture>
                  {/* Móvil optimizado (Pantallas hasta 768px / smartphones Retina) */}
                  <source 
                    media="(max-width: 768px)"
                    type="image/webp" 
                    srcSet="/hero-showcase-mobile.webp" 
                    width="720"
                    height="405"
                  />
                  {/* Escritorio y pantallas grandes (Desktop / Retina 2x) */}
                  <source 
                    media="(min-width: 769px)"
                    type="image/webp" 
                    srcSet="/hero-showcase-desktop.webp 1x, /hero-showcase.webp 2x" 
                    width="840"
                    height="473"
                  />
                  <img
                    src="/hero-showcase-mobile.webp"
                    alt="Sitio web y catálogo interactivo para Maranatha Papelería en Cali optimizado para vender en laptop y celular por Juan Pablo Chacón"
                    className="w-full h-auto object-contain cursor-default transition-all duration-300 ease-out md:drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)] md:[filter:drop-shadow(0px_10px_25px_rgba(167,139,250,0.18))_drop-shadow(0px_25px_50px_rgba(0,0,0,0.85))] group-hover/stage:md:[filter:drop-shadow(0px_16px_35px_rgba(167,139,250,0.28))_drop-shadow(0px_32px_65px_rgba(0,0,0,0.95))]"
                    style={{
                      imageRendering: 'auto',
                      WebkitBackfaceVisibility: 'hidden',
                      aspectRatio: '840 / 473',
                    }}
                    width="840"
                    height="473"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onLoad={() => {
                      (window as any).__heroLoaded = true;
                      window.dispatchEvent(new Event('hero-loaded'));
                    }}
                  />
                </picture>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
