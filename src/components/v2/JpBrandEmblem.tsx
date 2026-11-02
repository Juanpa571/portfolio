import React from 'react';

export interface JpBrandEmblemProps {
  className?: string;
  size?: number | string;
  variant?: '2d' | '3d';
  palette?: 'cyan' | 'titanium' | 'emerald';
}

/**
 * JpBrandEmblem
 * 
 * Sistema de Identidad Oficial JP Studios:
 * - '3d': Emblema monumental en cristal prismático y zafiro luminoso.
 * - '2d': Síntesis vectorial isométrica de alta precisión (J + P Fused Ribbon).
 *   Soporta paletas cromáticas:
 *   - 'cyan': Azul cian eléctrico a zafiro real (#00F0FF -> #06B6D4 -> #2563EB).
 *   - 'titanium': Titanio blanco reflectante y cristal puro (#FFFFFF -> #94A3B8 -> #334155).
 *   - 'emerald': Verde esmeralda nocturno (#34D399 -> #10B981 -> #047857).
 */
export const JpBrandEmblem: React.FC<JpBrandEmblemProps> = ({
  className = '',
  size = 32,
  variant = '2d',
  palette = 'cyan'
}) => {
  if (variant === '3d') {
    return (
      <img
        src="/jp-emblem-crystal.webp"
        alt="JP Studios Emblema Oficial"
        width={typeof size === 'number' ? size : undefined}
        height={typeof size === 'number' ? size : undefined}
        className={`object-contain ${className}`}
        style={{
          width: typeof size === 'number' ? `${size}px` : size,
          height: typeof size === 'number' ? `${size}px` : size,
        }}
      />
    );
  }

  // Generador de ID único para evitar colisiones si se renderizan múltiples instancias en la misma pantalla
  const gradId = `jp-${palette}-grad-${Math.random().toString(36).substr(2, 5)}`;
  const titId = `jp-titanium-grad-${Math.random().toString(36).substr(2, 5)}`;
  const glowId = `jp-glow-${Math.random().toString(36).substr(2, 5)}`;

  let mainGradStops = (
    <>
      <stop offset="0%" stopColor="#00F0FF" />
      <stop offset="50%" stopColor="#06B6D4" />
      <stop offset="100%" stopColor="#2563EB" />
    </>
  );
  let glowColor = '#06B6D4';

  if (palette === 'titanium') {
    mainGradStops = (
      <>
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#64748B" />
      </>
    );
    glowColor = 'rgba(255, 255, 255, 0.45)';
  } else if (palette === 'emerald') {
    mainGradStops = (
      <>
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="50%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </>
    );
    glowColor = '#10B981';
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="JP Studios Monograma"
    >
      <defs>
        {/* Gradiente Primario Seleccionado */}
        <linearGradient id={gradId} x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          {mainGradStops}
        </linearGradient>

        {/* Gradiente Titanio / Cristal Reflejado */}
        <linearGradient id={titId} x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        {/* Sombra sutil de profundidad isométrica */}
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor={glowColor} floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Trazado 1: El tallo vertical y gancho de la "J" (Columna Izquierda) */}
      <path
        d="M 42 16
           L 51 22
           L 51 78
           L 42 85
           L 24 74
           L 32 68
           L 42 74
           L 42 22
           Z"
        fill={`url(#${gradId})`}
      />

      {/* Bisel superior del tallo J */}
      <path
        d="M 42 16
           L 51 22
           L 42 27
           L 33 21
           Z"
        fill={`url(#${titId})`}
        opacity="0.9"
      />

      {/* Trazado 2: El loop y cinta isométrica de la "P" (Lóbulo Derecho) */}
      <path
        d="M 54 24
           L 78 40
           L 78 52
           L 62 64
           L 54 58
           L 54 24
           Z"
        fill={`url(#${gradId})`}
      />

      {/* Contorno interior / espacio negativo de la P (Paralelogramo isométrico) */}
      <path
        d="M 61 36
           L 71 44
           L 71 48
           L 61 55
           Z"
        fill="#070b14"
      />

      {/* Faceta superior reflectante de la P */}
      <path
        d="M 54 24
           L 78 40
           L 71 44
           L 54 32
           Z"
        fill={`url(#${titId})`}
        opacity="0.85"
      />

      {/* Gancho exterior de la J en perspectiva 30 grados */}
      <path
        d="M 24 74
           L 32 68
           L 32 54
           L 24 60
           Z"
        fill={`url(#${gradId})`}
        opacity="0.95"
      />
    </svg>
  );
};
