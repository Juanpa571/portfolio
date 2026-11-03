import React, { Suspense, lazy, useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MetaTags } from '../components/seo/MetaTags';
import { HeaderV2 } from '../components/v2/HeaderV2';
import { HeroV2 } from '../components/v2/HeroV2';
import { TelemetryMetricsBar } from '../components/v2/TelemetryMetricsBar';
import { KineticBackgroundV2 } from '../components/v2/KineticBackgroundV2';

// Importaciones dinámicas (Code Splitting) para componentes Below-the-Fold (Optimización TBT & LCP)
const PainDiagnosisV2 = lazy(() =>
  import('../components/v2/PainDiagnosisV2').then((m) => ({ default: m.PainDiagnosisV2 }))
);
const SpeedComparisonSimulator = lazy(() =>
  import('../components/v2/SpeedComparisonSimulator').then((m) => ({ default: m.SpeedComparisonSimulator }))
);
const ServicesV2 = lazy(() =>
  import('../components/v2/ServicesV2').then((m) => ({ default: m.ServicesV2 }))
);
const ProjectsV2 = lazy(() =>
  import('../components/v2/ProjectsV2').then((m) => ({ default: m.ProjectsV2 }))
);
const ProcessV2 = lazy(() =>
  import('../components/v2/ProcessV2').then((m) => ({ default: m.ProcessV2 }))
);
const FaqV2 = lazy(() =>
  import('../components/v2/FaqV2').then((m) => ({ default: m.FaqV2 }))
);
const ContactV2 = lazy(() =>
  import('../components/v2/ContactV2').then((m) => ({ default: m.ContactV2 }))
);
const FooterV2 = lazy(() =>
  import('../components/v2/FooterV2').then((m) => ({ default: m.FooterV2 }))
);

export const V2HomePage: React.FC = () => {
  const [showBelowFold, setShowBelowFold] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    // Si el usuario llega con ancla o ya scrolleó, montar inmediatamente
    if (typeof window !== 'undefined' && (window.scrollY > 20 || window.location.hash)) {
      setShowBelowFold(true);
      return;
    }

    const triggerMount = () => {
      setShowBelowFold(true);
    };

    window.addEventListener('scroll', triggerMount, { once: true, passive: true });
    window.addEventListener('touchstart', triggerMount, { once: true, passive: true });
    window.addEventListener('wheel', triggerMount, { once: true, passive: true });

    let idleId: any;
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleId = (window as any).requestIdleCallback(triggerMount, { timeout: 7000 });
    } else {
      idleId = setTimeout(triggerMount, 6000);
    }

    return () => {
      window.removeEventListener('scroll', triggerMount);
      window.removeEventListener('touchstart', triggerMount);
      window.removeEventListener('wheel', triggerMount);
      if (typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        (window as any).cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950 relative">
      <MetaTags
        title="Diseño Web Cali & Páginas Web para Vender | JP Studios"
        description="Estudio de diseño web en Cali y páginas para vender. Sitios web y catálogos de alta velocidad optimizados para posicionar en Google y captar clientes."
        canonicalUrl="https://jpchacon.com/"
      />
      
      {/* Indicador sutil de progreso de scroll en el borde superior */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-cyan-400 z-50 origin-left pointer-events-none select-none"
        style={{ scaleX }}
      />

      {/* Fondo Cinético Vivo (Above the Fold) */}
      <KineticBackgroundV2 />

      {/* Header Fijo con Monograma Azul Oficial */}
      <HeaderV2 logoPalette="cyan" />

      <main className="relative z-10 overflow-x-hidden">
        {/* Bloque 1: Hero Section Minimalista con altura 92vh (Visual Cliffhanger) */}
        <HeroV2 accentPalette="cyan" />

        {/* Barra de Telemetría Arquitectónica (Asoma sobre el pliegue 92vh como gancho visual orgánico) */}
        <TelemetryMetricsBar accentPalette="cyan" />

        {/* Componentes Below-the-Fold cargados en segundo plano / scroll para blindar LCP y TBT */}
        {showBelowFold && (
          <Suspense fallback={<div className="min-h-screen bg-transparent" />}>
            {/* Bloque 2: Diagnóstico y Agitación del Dolor Comercial */}
            <PainDiagnosisV2 accentPalette="cyan" />

            {/* Divisor Minimalista */}
            <div className="w-full border-t border-white/[0.08]" aria-hidden="true" />

            {/* Bloque Interactivo: Simulador Didáctico de Velocidad y Conversión */}
            <SpeedComparisonSimulator />

            {/* Divisor Minimalista */}
            <div className="w-full border-t border-white/[0.08]" aria-hidden="true" />

            {/* Bloque 3: Solución y Pilares del Servicio */}
            <ServicesV2 />

            {/* Divisor Minimalista */}
            <div className="w-full border-t border-white/[0.08]" aria-hidden="true" />

            {/* Bloque 4: Casos de Estudio & Prueba Empírica */}
            <ProjectsV2 />

            {/* Divisor Minimalista */}
            <div className="w-full border-t border-white/[0.08]" aria-hidden="true" />

            {/* Bloque 5: Metodología y Plazos de Entrega */}
            <ProcessV2 />

            {/* Divisor Minimalista */}
            <div className="w-full border-t border-white/[0.08]" aria-hidden="true" />

            {/* Bloque 6: Preguntas Frecuentes, Inversión & AEO */}
            <FaqV2 />

            {/* Divisor Minimalista */}
            <div className="w-full border-t border-white/[0.08]" aria-hidden="true" />

            {/* Bloque 7: Cotizador Interactivo de Cero Fricción & Cierre */}
            <ContactV2 />

            <FooterV2 />
          </Suspense>
        )}
      </main>
    </div>
  );
};
