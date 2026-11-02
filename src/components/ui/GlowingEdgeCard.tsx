import React, { useRef } from 'react';

export interface GlowingEdgeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: 'dark' | 'light';
  glowColor?: string;
  glowSens?: number;
  interactive?: boolean;
  children?: React.ReactNode;
}

function resolveSpotlightColors(color?: string) {
  if (!color) {
    return {
      border: 'rgba(255, 255, 255, 0.55)',
      surface: 'rgba(255, 255, 255, 0.04)',
    };
  }
  const lower = color.toLowerCase();
  if (lower.includes('rose') || lower.includes('349deg')) {
    return {
      border: 'rgba(251, 113, 133, 0.80)', // rose-400
      surface: 'rgba(244, 63, 94, 0.08)',  // rose-500
    };
  }
  if (lower.includes('cyan') || lower.includes('192deg') || lower.includes('sky') || lower.includes('blue')) {
    return {
      border: 'rgba(56, 189, 248, 0.85)', // sky-400 vívido
      surface: 'rgba(14, 165, 233, 0.09)', // sky-500
    };
  }
  if (lower.includes('emerald') || lower.includes('136deg') || lower.includes('green')) {
    return {
      border: 'rgba(52, 211, 153, 0.80)', // emerald-400
      surface: 'rgba(16, 185, 129, 0.08)', // emerald-500
    };
  }
  if (lower.includes('violet') || lower.includes('purple') || lower.includes('268deg')) {
    return {
      border: 'rgba(167, 139, 250, 0.80)', // violet-400
      surface: 'rgba(139, 92, 246, 0.08)', // violet-500
    };
  }
  if (lower.includes('amber') || lower.includes('yellow')) {
    return {
      border: 'rgba(251, 191, 36, 0.80)',
      surface: 'rgba(245, 158, 11, 0.08)',
    };
  }
  return {
    border: `hsl(${color} / 0.70)`,
    surface: `hsl(${color} / 0.08)`,
  };
}

/**
 * GlowingEdgeCard (Awwwards-grade Interactive Spotlight Card)
 * 
 * Filosofía Emil Kowalski / Design Engineering:
 * - Física háptica: elevación suave en hover (translateY -4px) con curva de resorte fuerte cubic-bezier(0.16, 1, 0.3, 1).
 * - Feedback táctil en press (:active): scale(0.99) y rebote sutil.
 * - Bisel iluminado (Spotlight Chamfer 1px) reactivo al cursor con requestAnimationFrame desacoplado (0 reflows).
 * - Compatible universalmente con mouse, trackpads de laptop y punteros de precisión.
 */
export const GlowingEdgeCard: React.FC<GlowingEdgeCardProps> = ({ 
  mode = 'dark', 
  className = '', 
  glowColor,
  interactive = true,
  children,
  style,
  ...props 
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rAFRef = useRef<number | null>(null);

  const { border: borderColor, surface: surfaceColor } = resolveSpotlightColors(glowColor);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current || e.pointerType === 'touch') return;
    rectRef.current = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current || e.pointerType === 'touch') return;
    
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rAFRef.current) return;

    rAFRef.current = requestAnimationFrame(() => {
      rAFRef.current = null;
      if (!cardRef.current) return;

      if (!rectRef.current) {
        rectRef.current = cardRef.current.getBoundingClientRect();
      }

      const rect = rectRef.current;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      cardRef.current.style.setProperty('--mouse-x', `${Math.round(x)}px`);
      cardRef.current.style.setProperty('--mouse-y', `${Math.round(y)}px`);
    });
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    if (rAFRef.current) {
      cancelAnimationFrame(rAFRef.current);
      rAFRef.current = null;
    }
    if (cardRef.current) {
      cardRef.current.style.setProperty('--spotlight-opacity', '0');
    }
  };

  return (
    <div 
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex flex-col rounded-2xl group transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-12px_rgba(0,0,0,0.85),0_0_36px_-4px_rgba(6,182,212,0.22)] active:translate-y-[-2px] active:scale-[0.99] cursor-default ${className}`}
      style={{
        '--mouse-x': '-999px',
        '--mouse-y': '-999px',
        '--spotlight-opacity': '0',
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {/* 1. Capa de Bisel Iluminado (Spotlight Border 1px) - Reactivo al cursor */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 z-10"
        style={{
          padding: '1px',
          background: `radial-gradient(420px circle at var(--mouse-x) var(--mouse-y), ${borderColor}, transparent 65%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          opacity: 'var(--spotlight-opacity)',
        }}
      />

      {/* Resplandor ambiental de superficie suave que sigue al cursor */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(520px circle at var(--mouse-x) var(--mouse-y), ${surfaceColor}, transparent 65%)`,
          opacity: 'var(--spotlight-opacity)',
        }}
      />
      
      {/* 2. Contenedor Interior: Superficie sólida oscura pura con borde base transparente/sutil */}
      <div className="relative z-10 w-full flex-1 flex flex-col rounded-[inherit] bg-[#070b14]/80 border border-white/[0.09] group-hover:border-cyan-400/35 group-hover:bg-[#070b14]/90 backdrop-blur-md transition-colors duration-250">
        {children}
      </div>
    </div>
  );
};

export default GlowingEdgeCard;
