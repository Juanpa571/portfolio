import React, { useEffect, useRef } from 'react';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const createPrng = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

export const KineticBackgroundV2: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    
    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let maxScroll = 1;
    let scrollProgress = 0;
    let targetScrollProgress = 0;
    let currentScrollY = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    // Canvases fuera de pantalla para capas de la ciudad (Cero reflows, máximo rendimiento)
    const farSkylineCanvas = document.createElement('canvas');
    const nearSkylineCanvas = document.createElement('canvas');
    const parkCanvas = document.createElement('canvas');
    let cityRendered = false;

    // Estructura y campo estelar determinista del cielo nocturno
    interface CelestialStar {
      xPct: number;
      yPct: number;
      radius: number;
      baseAlpha: number;
      freq: number;
      phase: number;
      color: string;
    }
    const celestialStars: CelestialStar[] = [];
    const initCelestialStars = () => {
      celestialStars.length = 0;
      const rand = createPrng(777);
      const starCount = 85;
      for (let i = 0; i < starCount; i++) {
        const xPct = rand();
        const yPct = rand() * 0.62; // Bóveda celeste superior
        const radius = 0.70 + rand() * 1.15; // Puntos finos y elegantes
        const baseAlpha = 0.28 + rand() * 0.58;
        const freq = 0.6 + rand() * 1.6;
        const phase = rand() * Math.PI * 2;
        const cVal = rand();
        let color = 'rgba(255, 255, 255,';
        if (cVal < 0.25) {
          color = 'rgba(224, 242, 254,'; // Diamante cian tenue
        } else if (cVal < 0.40) {
          color = 'rgba(254, 243, 199,'; // Marfil estelar cálido
        }
        celestialStars.push({ xPct, yPct, radius, baseAlpha, freq, phase, color });
      }
    };
    initCelestialStars();



    /**
     * Pre-renderiza la arquitectura nocturna de rascacielos con NÍTIDEZ TOTAL:
     * - Edificios reconocibles con cuadrículas de oficinas y ventanas iluminadas.
     * - Remates arquitectónicos iluminados, antenas con faros y agujas modernas.
     * - Desvanecimiento degradado hacia la izquierda para que el fondo detrás de las letras sea negro puro.
     */
    const renderCityOffscreen = (w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const canvasW = Math.floor(w * dpr);
      const canvasH = Math.floor(h * dpr);
      const isMobile = w < 1024;
      const horizonY = isMobile ? Math.floor(canvasH * 0.80) : Math.floor(canvasH * 0.74);

      // =========================================================================
      // 1. CAPA LEJANA (Far Skyline Centrado: panorama continuo de horizonte)
      // =========================================================================
      farSkylineCanvas.width = canvasW;
      farSkylineCanvas.height = canvasH;
      const farCtx = farSkylineCanvas.getContext('2d');
      if (farCtx) {
        farCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(42);
        let curX = -10 * dpr;
        while (curX < canvasW + 40 * dpr) {
          const bW = (50 + rand() * 70) * dpr;
          const bH = (170 + rand() * 280) * dpr;
          const topY = horizonY - bH;

          // Cuerpo del edificio
          farCtx.fillStyle = '#0a101d';
          farCtx.fillRect(curX, topY, bW, bH);
          farCtx.strokeStyle = 'rgba(30, 48, 78, 0.45)';
          farCtx.lineWidth = 1 * dpr;
          farCtx.strokeRect(curX, topY, bW, bH);

          // Ventanas tenues de fondo
          const cols = Math.max(2, Math.floor(bW / (13 * dpr)));
          const rows = Math.max(4, Math.floor(bH / (15 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < 0.24) {
                const wx = curX + (6 + c * 11) * dpr;
                const wy = topY + (10 + r * 13) * dpr;
                if (wy < horizonY - 14 * dpr) {
                  const alpha = 0.20 + rand() * 0.35;
                  farCtx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
                  farCtx.fillRect(wx, wy, 3 * dpr, 4 * dpr);
                }
              }
            }
          }
          curX += bW - (8 + rand() * 16) * dpr;
        }

// Capa lejana completa y continua en todo el ancho
      }

      // =========================================================================
      // 2. CAPA CERCANA (Near Skyline: Grandes Rascacielos Modernos con Ventanas Vivas)
      // =========================================================================
      nearSkylineCanvas.width = canvasW;
      nearSkylineCanvas.height = canvasH;
      const nearCtx = nearSkylineCanvas.getContext('2d');
      if (nearCtx) {
        nearCtx.clearRect(0, 0, canvasW, canvasH);
        
        // Torres corporativas modernas equilibradas y centradas en todo el ancho
        const towers = isMobile ? [
          { xPct: 0.12, w: 95, h: 280, crown: 'angled', litProb: 0.34, seed: 101 },
          { xPct: 0.28, w: 120, h: 360, crown: 'antenna', litProb: 0.42, seed: 202 },
          { xPct: 0.50, w: 155, h: 440, crown: 'spire', litProb: 0.48, seed: 303 }, // Aguja insignia central
          { xPct: 0.72, w: 130, h: 380, crown: 'stepped', litProb: 0.40, seed: 404 },
          { xPct: 0.88, w: 105, h: 300, crown: 'angled', litProb: 0.34, seed: 505 },
        ] : [
          { xPct: 0.08, w: 135, h: 410, crown: 'angled', litProb: 0.32, seed: 401 },
          { xPct: 0.20, w: 165, h: 480, crown: 'stepped', litProb: 0.38, seed: 402 },
          { xPct: 0.33, w: 195, h: 540, crown: 'antenna', litProb: 0.44, seed: 403 },
          { xPct: 0.48, w: 225, h: 630, crown: 'spire', litProb: 0.50, seed: 404 },   // Torre insignia central
          { xPct: 0.56, w: 175, h: 510, crown: 'angled', litProb: 0.40, seed: 405 },
          { xPct: 0.68, w: 210, h: 580, crown: 'antenna', litProb: 0.46, seed: 406 }, // Torre gemela con faro
          { xPct: 0.80, w: 175, h: 490, crown: 'stepped', litProb: 0.38, seed: 407 },
          { xPct: 0.92, w: 140, h: 420, crown: 'angled', litProb: 0.34, seed: 408 },
        ];

        towers.forEach(t => {
          const tW = t.w * dpr;
          const tH = t.h * dpr;
          const tx = Math.floor(canvasW * t.xPct - tW / 2);
          const topY = horizonY - tH;
          const rand = createPrng(t.seed);

          // Fachada arquitectónica con gradiente de vidrio oscuro
          const facadeGrad = nearCtx.createLinearGradient(tx, 0, tx + tW, 0);
          facadeGrad.addColorStop(0, '#0c1322');
          facadeGrad.addColorStop(0.5, '#121c32');
          facadeGrad.addColorStop(1, '#090f1c');
          nearCtx.fillStyle = facadeGrad;
          nearCtx.fillRect(tx, topY, tW, tH);

          // Marco estructural fino
          nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.55)';
          nearCtx.lineWidth = 1 * dpr;
          nearCtx.strokeRect(tx, topY, tW, tH);

          // Remates arquitectónicos según tipo
          if (t.crown === 'antenna') {
            const antX = tx + tW / 2;
            const antH = 80 * dpr;
            nearCtx.strokeStyle = 'rgba(148, 163, 184, 0.85)';
            nearCtx.lineWidth = 2 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(antX, topY);
            nearCtx.lineTo(antX, topY - antH);
            nearCtx.stroke();

            // Baliza roja y verde de navegación aérea
            nearCtx.fillStyle = '#ef4444';
            nearCtx.beginPath();
            nearCtx.arc(antX, topY - antH, 3.5 * dpr, 0, Math.PI * 2);
            nearCtx.fill();

            // Resplandor del faro
            const bGlow = nearCtx.createRadialGradient(antX, topY - antH, 1, antX, topY - antH, 12 * dpr);
            bGlow.addColorStop(0, 'rgba(239, 68, 68, 0.6)');
            bGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
            nearCtx.fillStyle = bGlow;
            nearCtx.beginPath();
            nearCtx.arc(antX, topY - antH, 12 * dpr, 0, Math.PI * 2);
            nearCtx.fill();
          } else if (t.crown === 'spire') {
            nearCtx.fillStyle = '#101a2e';
            nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.65)';
            nearCtx.lineWidth = 1 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW / 2, topY - 42 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
            nearCtx.stroke();

            // Faro esmeralda en la punta
            nearCtx.fillStyle = '#10b981';
            nearCtx.beginPath();
            nearCtx.arc(tx + tW / 2, topY - 42 * dpr, 3 * dpr, 0, Math.PI * 2);
            nearCtx.fill();
          } else if (t.crown === 'angled') {
            nearCtx.fillStyle = '#111b30';
            nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.65)';
            nearCtx.lineWidth = 1 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW, topY - 30 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
            nearCtx.stroke();
          } else if (t.crown === 'stepped') {
            nearCtx.fillStyle = '#0e1628';
            nearCtx.fillRect(tx + 20 * dpr, topY - 24 * dpr, tW - 40 * dpr, 24 * dpr);
            nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.60)';
            nearCtx.strokeRect(tx + 20 * dpr, topY - 24 * dpr, tW - 40 * dpr, 24 * dpr);
          }

          // Matriz de oficinas iluminadas (Ventanas nítidas)
          const cols = Math.max(3, Math.floor((tW - 20 * dpr) / (14 * dpr)));
          const rows = Math.max(5, Math.floor((tH - 35 * dpr) / (16 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < t.litProb) {
                const wx = tx + (10 + c * 14) * dpr;
                const wy = topY + (16 + r * 16) * dpr;
                if (wy < horizonY - 18 * dpr) {
                  const colorSeed = rand();
                  if (colorSeed < 0.28) {
                    // Luz verde esmeralda nocturna
                    nearCtx.fillStyle = `rgba(52, 211, 153, ${0.65 + rand() * 0.35})`;
                  } else if (colorSeed < 0.55) {
                    // Luz cálida marfil de oficina
                    nearCtx.fillStyle = `rgba(254, 243, 199, ${0.70 + rand() * 0.30})`;
                  } else {
                    // Luz blanca/cian moderna
                    nearCtx.fillStyle = `rgba(224, 242, 254, ${0.75 + rand() * 0.25})`;
                  }
                  nearCtx.fillRect(wx, wy, 4.5 * dpr, 5.5 * dpr);
                }
              }
            }
          }
        });

// Capa cercana completa y centrada en todo el panorama
      }

      // =========================================================================
      // 3. CAPA PARQUE Y ÁRBOLES (Horizonte inferior que conecta con la foto)
      // =========================================================================
      parkCanvas.width = canvasW;
      parkCanvas.height = canvasH;
      const parkCtx = parkCanvas.getContext('2d');
      if (parkCtx) {
        parkCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(99);
        let treeX = -10 * dpr;
        while (treeX < canvasW + 40 * dpr) {
          const tW = (65 + rand() * 65) * dpr;
          const tH = (50 + rand() * 45) * dpr;
          const tY = horizonY - tH / 2;

          parkCtx.fillStyle = '#060a12';
          parkCtx.beginPath();
          parkCtx.ellipse(treeX, tY, tW / 2, tH / 2, 0, 0, Math.PI * 2);
          parkCtx.fill();
          treeX += (35 + rand() * 30) * dpr;
        }

        parkCtx.fillStyle = '#070b14';
        parkCtx.fillRect(0, horizonY - 2 * dpr, canvasW, canvasH - horizonY + 2 * dpr);
      }

      cityRendered = true;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      renderCityOffscreen(width, height);
    };

    let isRunning = false;
    function requestTick() {
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    }

    let measureRAFId: number | null = null;
    function measureSections() {
      if (measureRAFId !== null) return;
      measureRAFId = requestAnimationFrame(() => {
        const bodyH = document.body ? document.body.clientHeight : 4000;
        maxScroll = Math.max(bodyH - height, 1);
        measureRAFId = null;
        requestTick();
      });
    }

    function handleScroll() {
      currentScrollY = window.scrollY || window.pageYOffset || 0;
      targetScrollProgress = Math.min(Math.max(currentScrollY / maxScroll, 0), 1);
      requestTick();
    }

    function onResize() {
      resize();
      measureSections();
      handleScroll();
      requestTick();
    }

    window.addEventListener('load', measureSections, { once: true, passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer) return;
      targetMouseX = e.clientX / width;
      targetMouseY = e.clientY / height;
      requestTick();
    };
    if (isFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    function render() {
      if (!ctx) return;
      if (document.hidden) {
        isRunning = false;
        return;
      }

      scrollProgress = lerp(scrollProgress, targetScrollProgress, 0.08);
      mouseX = lerp(mouseX, targetMouseX, 0.05);
      mouseY = lerp(mouseY, targetMouseY, 0.05);

      // 1. Bóveda Azul Noche Profundo (#070b14)
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, width, height);

      const mouseDx = (mouseX - 0.5) * 50;
      const mouseDy = (mouseY - 0.5) * 22;

      // 1.1 Bóveda Estelar (Estrellas finas que titilan suavemente en el cielo)
      const starTime = performance.now() * 0.001;
      const starParallaxX = mouseDx * 0.08;
      const starParallaxY = mouseDy * 0.08 - (scrollProgress * 45);

      for (let i = 0; i < celestialStars.length; i++) {
        const star = celestialStars[i];
        const sx = star.xPct * width + starParallaxX;
        const sy = star.yPct * height + starParallaxY;

        // Titileo armónico suave y orgánico
        const twinkle = 0.45 + 0.55 * Math.sin(starTime * star.freq + star.phase);
        const alpha = Math.max(0.1, star.baseAlpha * twinkle);

        ctx.fillStyle = `${star.color} ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Destello sutil para estrellas mayores
        if (star.radius > 1.4) {
          ctx.fillStyle = `${star.color} ${alpha * 0.25})`;
          ctx.beginPath();
          ctx.arc(sx, sy, star.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Hero Minimalista y Silencioso: la ciudad nocturna y el color emergen SOLO al hacer scroll hacia el body
      // En Hero (scroll < 100px): alpha = 0 (Negro obsidiana puro y minimalismo total para que el título sea el protagonista)
      // En Body (scroll >= 100px): florece gradualmente de 0.0 a 0.85 a medida que entras a Diagnóstico y Servicios
      const bodyScrollProgress = Math.min(Math.max((currentScrollY - 80) / 420, 0), 1);
      const cityAlpha = bodyScrollProgress * 0.85;

      if (cityRendered && cityAlpha > 0.005) {
        const glowFactor = cityAlpha / 0.85;

        // 2. Halo Atmosférico Cian Nocturno Centrado (Iluminación ambiental panorámica)
        const skyGlowX = width * 0.50 + mouseDx * 0.15;
        const skyGlowY = height * 0.50 + mouseDy * 0.15;
        const skyGlowR = Math.max(width * 0.65, 600);
        const skyGlow = ctx.createRadialGradient(
          skyGlowX, skyGlowY, 30,
          skyGlowX, skyGlowY, skyGlowR
        );
        skyGlow.addColorStop(0, `rgba(14, 116, 144, ${0.16 * glowFactor})`);
        skyGlow.addColorStop(0.50, `rgba(10, 25, 47, ${0.08 * glowFactor})`);
        skyGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = skyGlow;
        ctx.fillRect(0, 0, width, height);

        // 3. Pintado de Capa Lejana (Rascacielos tenues con paralaje suave)
        ctx.save();
        ctx.globalAlpha = 0.65 * cityAlpha;
        ctx.drawImage(farSkylineCanvas, mouseDx * 0.15, mouseDy * 0.08 - (scrollProgress * 35), width, height);
        ctx.restore();

        // 4. Pintado de Capa Cercana (Rascacielos nítidos con oficinas y ventanas vivas)
        ctx.save();
        ctx.globalAlpha = 0.90 * cityAlpha;
        ctx.drawImage(nearSkylineCanvas, mouseDx * 0.35, mouseDy * 0.18 - (scrollProgress * 65), width, height);
        ctx.restore();

        // 5. Silueta de Parque y Árboles
        ctx.save();
        ctx.globalAlpha = 0.95 * cityAlpha;
        ctx.drawImage(parkCanvas, mouseDx * 0.55, mouseDy * 0.28 - (scrollProgress * 85), width, height);
        ctx.restore();

        // 6. Resplandor de Césped Verde Esmeralda Centrado en el horizonte
        const turfGlowX = width * 0.50 + mouseDx * 0.20;
        const turfGlowY = height * 0.88 - (scrollProgress * 90);
        const turfGlowR = Math.max(width * 0.60, 550);
        const turfGlow = ctx.createRadialGradient(
          turfGlowX, turfGlowY, 20,
          turfGlowX, turfGlowY, turfGlowR
        );
        turfGlow.addColorStop(0, `rgba(16, 185, 129, ${0.24 * glowFactor})`);
        turfGlow.addColorStop(0.35, `rgba(16, 185, 129, ${0.10 * glowFactor})`);
        turfGlow.addColorStop(0.70, `rgba(14, 116, 144, ${0.03 * glowFactor})`);
        turfGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = turfGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 7. Viñeta Cenital Suave (Preserva la pureza del firmamento estrellado en la bóveda superior)
      const zenithVignette = ctx.createLinearGradient(0, 0, 0, height * 0.38);
      zenithVignette.addColorStop(0, 'rgba(7, 11, 20, 0.85)');
      zenithVignette.addColorStop(0.60, 'rgba(7, 11, 20, 0.35)');
      zenithVignette.addColorStop(1, 'rgba(7, 11, 20, 0)');
      ctx.fillStyle = zenithVignette;
      ctx.fillRect(0, 0, width, height * 0.38);

      // Bucle de animación continuo para el titileo estelar orgánico (se suspende automáticamente al cambiar de pestaña)
      if (!document.hidden) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        isRunning = false;
      }
    }

    let initialized = false;
    let fallbackTimeoutId: ReturnType<typeof setTimeout> | null = null;

    const initCanvas = () => {
      if (initialized) return;
      initialized = true;
      if (fallbackTimeoutId) clearTimeout(fallbackTimeoutId);

      resize();
      measureSections();
      handleScroll();
      requestTick();
    };

    requestAnimationFrame(initCanvas);
    if ((window as any).__heroLoaded) {
      initCanvas();
    } else {
      window.addEventListener('hero-loaded', initCanvas, { once: true });
    }

    const onVisibilityChange = () => {
      if (!document.hidden) requestTick();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (measureRAFId !== null) cancelAnimationFrame(measureRAFId);
      if (fallbackTimeoutId) clearTimeout(fallbackTimeoutId);
      window.removeEventListener('hero-loaded', initCanvas);
      window.removeEventListener('load', measureSections);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', handleScroll);
      if (isFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
