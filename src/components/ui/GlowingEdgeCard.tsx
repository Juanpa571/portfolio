import React, { useRef, useState, useEffect } from 'react';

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
      border: 'rgba(255, 255, 255, 0.45)',
      surface: 'rgba(255, 255, 255, 0.035)',
    };
  }
  const lower = color.toLowerCase();
  if (lower.includes('rose') || lower.includes('349deg')) {
    return {
      border: 'rgba(251, 113, 133, 0.60)', // rose-400
      surface: 'rgba(244, 63, 94, 0.05)',  // rose-500
    };
  }
  if (lower.includes('cyan') || lower.includes('192deg') || lower.includes('sky')) {
    return {
      border: 'rgba(52, 211, 153, 0.60)', // emerald-400
      surface: 'rgba(16, 185, 129, 0.05)', // emerald-500
    };
  }
  if (lower.includes('emerald') || lower.includes('136deg') || lower.includes('green')) {
    return {
      border: 'rgba(52, 211, 153, 0.60)', // emerald-400
      surface: 'rgba(16, 185, 129, 0.05)', // emerald-500
    };
  }
  if (lower.includes('violet') || lower.includes('purple') || lower.includes('268deg')) {
    return {
      border: 'rgba(167, 139, 250, 0.60)', // violet-400
      surface: 'rgba(139, 92, 246, 0.05)', // violet-500
    };
  }
  if (lower.includes('amber') || lower.includes('yellow')) {
    return {
      border: 'rgba(251, 191, 36, 0.60)',
      surface: 'rgba(245, 158, 11, 0.05)',
    };
  }
  return {
    border: `hsl(${color} / 0.55)`,
    surface: `hsl(${color} / 0.05)`,
  };
}

/**
 * GlowingEdgeCard (Awwwards-grade SpotlightCard)
 * 
 * Tarjeta interactiva de ingeniería visual.
 * Genera un bisel iluminado (spotlight chamfer) de 1px que sigue la posición del cursor
 * con un resplandor interno sutil sobre la superficie oscura.
 * 
 * - Desacoplado en requestAnimationFrame (0 layout thrashing, 0 reflows).
 * - Exclusivo para dispositivos con puntero fino (pointer: fine).
 * - Cero interferencia con la seleccionabilidad de texto (Anti-select-none compliant).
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
  const [isFinePointer, setIsFinePointer] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const { border: borderColor, surface: surfaceColor } = resolveSpotlightColors(glowColor);

  const handlePointerEnter = () => {
    if (!interactive || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    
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
      onPointerEnter={isFinePointer ? handlePointerEnter : undefined}
      onPointerMove={isFinePointer ? handlePointerMove : undefined}
      onPointerLeave={isFinePointer ? handlePointerLeave : undefined}
      className={`relative flex flex-col rounded-2xl group transition-colors duration-300 ${className}`}
      style={{
        '--mouse-x': '-999px',
        '--mouse-y': '-999px',
        '--spotlight-opacity': '0',
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {/* 1. Capa de Bisel Iluminado (Spotlight Border 1px) - Solo en dispositivos con puntero fino */}
      {isFinePointer && (
        <>
          {/* Borde reactivo con máscara 1px */}
          <div 
            aria-hidden="true"
            className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 z-10"
            style={{
              padding: '1px',
              background: `radial-gradient(380px circle at var(--mouse-x) var(--mouse-y), ${borderColor}, transparent 70%)`,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              opacity: 'var(--spotlight-opacity)',
            }}
          />

          {/* Resplandor ambiental de superficie suave */}
          <div 
            aria-hidden="true"
            className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 z-0"
            style={{
              background: `radial-gradient(480px circle at var(--mouse-x) var(--mouse-y), ${surfaceColor}, transparent 70%)`,
              opacity: 'var(--spotlight-opacity)',
            }}
          />
        </>
      )}
      
      {/* 2. Contenedor Interior: Superficie sólida oscura pura con borde base transparente/sutil */}
      <div className="relative z-10 w-full flex-1 flex flex-col rounded-[inherit] bg-[#070b14]/75 border border-white/[0.08] backdrop-blur-md">
        {children}
      </div>
    </div>
  );
};

export default GlowingEdgeCard;
