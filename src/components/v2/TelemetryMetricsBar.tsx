import React from 'react';
import { motion } from 'framer-motion';

export interface TelemetryMetricsBarProps {
  accentPalette?: 'cyan' | 'emerald';
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const metricVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT,
      delay: i * 0.1,
    },
  }),
};

export const TelemetryMetricsBar: React.FC<TelemetryMetricsBarProps> = ({ accentPalette = 'cyan' }) => {
  const accentClass = accentPalette === 'cyan' ? 'text-cyan-400' : 'text-emerald-400';

  const metrics = [
    {
      value: '24/7',
      label: 'Visibilidad en Google',
      desc: 'Tu negocio activo cuando buscan tus servicios',
    },
    {
      value: '1 Clic',
      label: 'Contacto Directo',
      desc: 'Rutas fáciles para llamadas y cotizaciones',
    },
    {
      value: '< 2.5s',
      label: 'Carga Rápida',
      desc: 'Navegación fluida en cualquier celular',
    },
  ];

  return (
    <section className="relative z-10 border-y border-white/[0.08] bg-white/[0.015] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-30px' }}
              variants={metricVariants}
              className="p-4 sm:p-5 -m-2 sm:-m-3 rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-white/[0.03] border border-transparent hover:border-white/10 group cursor-default"
            >
              <div className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${accentClass} tracking-tight font-sans transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] origin-left inline-block`}>
                {m.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-200 mt-1.5 transition-colors duration-200 group-hover:text-white">
                {m.label}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                {m.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
