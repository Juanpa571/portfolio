import React, { useEffect, useRef } from 'react';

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

    // Canvases fuera de pantalla pre-renderizados con máscara de difusión ya horneada
    const farSkylineCanvas = document.createElement('canvas');
    const nearSkylineCanvas = document.createElement('canvas');
    const parkCanvas = document.createElement('canvas');
    let skylineRendered = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const createPrng = (seed: number) => {
      let s = seed;
      return () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
      };
    };

    /**
     * Pre-renderiza la arquitectura nocturna con DIFUSIÓN TOTAL en la zona de texto:
     * - En escritorio: el skyline solo existe del centro hacia la derecha (x: 40% a 100%).
     *   Toda la mitad izquierda (detrás de las letras) se difumina y funde a negro azulado (#070b14).
     * - En móvil: el skyline se posiciona debajo del contenido (y: 60% a 100%) con difusión vertical superior.
     */
    const renderSkylineOffscreen = (w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const canvasW = Math.floor(w * dpr);
      const canvasH = Math.floor(h * dpr);
      const isMobile = w < 1024;
      const horizonY = isMobile ? Math.floor(canvasH * 0.78) : Math.floor(canvasH * 0.72);

      // Límites de la zona del skyline (Despejando por completo la zona de lectura del texto)
      const startX = isMobile ? 0 : Math.floor(canvasW * 0.38);

      // 1. Capa Lejana (Far Skyline)
      farSkylineCanvas.width = canvasW;
      farSkylineCanvas.height = canvasH;
      const farCtx = farSkylineCanvas.getContext('2d');
      if (farCtx) {
        farCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(42);
        let curX = startX;
        while (curX < canvasW + 80 * dpr) {
          const bW = (50 + rand() * 70) * dpr;
          const bH = (160 + rand() * 260) * dpr;
          const topY = horizonY - bH;

          farCtx.fillStyle = '#0a101d';
          farCtx.fillRect(curX, topY, bW, bH);
          farCtx.strokeStyle = 'rgba(28, 44, 72, 0.40)';
          farCtx.lineWidth = 1 * dpr;
          farCtx.strokeRect(curX, topY, bW, bH);

          const cols = Math.max(2, Math.floor(bW / (14 * dpr)));
          const rows = Math.max(4, Math.floor(bH / (16 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < 0.20) {
                const wx = curX + (8 + c * 12) * dpr;
                const wy = topY + (12 + r * 14) * dpr;
                if (wy < horizonY - 15 * dpr) {
                  const alpha = 0.12 + rand() * 0.28;
                  farCtx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
                  farCtx.fillRect(wx, wy, 3 * dpr, 4 * dpr);
                }
              }
            }
          }
          curX += bW - (8 + rand() * 16) * dpr;
        }

        // Aplicar máscara de difusión suave a la capa lejana
        farCtx.globalCompositeOperation = 'destination-in';
        if (!isMobile) {
          const fadeGrad = farCtx.createLinearGradient(canvasW * 0.34, 0, canvasW * 0.54, 0);
          fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
          farCtx.fillStyle = fadeGrad;
          farCtx.fillRect(0, 0, canvasW, canvasH);
        } else {
          const fadeGrad = farCtx.createLinearGradient(0, canvasH * 0.52, 0, canvasH * 0.72);
          fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
          farCtx.fillStyle = fadeGrad;
          farCtx.fillRect(0, 0, canvasW, canvasH);
        }
        farCtx.globalCompositeOperation = 'source-over';
      }

      // 2. Capa Cercana (Near Skyline: Torres Modernas concentradas en la derecha)
      nearSkylineCanvas.width = canvasW;
      nearSkylineCanvas.height = canvasH;
      const nearCtx = nearSkylineCanvas.getContext('2d');
      if (nearCtx) {
        nearCtx.clearRect(0, 0, canvasW, canvasH);
        
        // Rascacielos ubicados estratégicamente para no solapar la columna izquierda
        const towers = isMobile ? [
          { xPct: 0.18, w: 110, h: 280, crown: 'spire', litProb: 0.30, seed: 101 },
          { xPct: 0.42, w: 130, h: 330, crown: 'angled', litProb: 0.38, seed: 202 },
          { xPct: 0.68, w: 150, h: 360, crown: 'antenna', litProb: 0.42, seed: 303 },
          { xPct: 0.88, w: 120, h: 300, crown: 'stepped', litProb: 0.32, seed: 404 },
        ] : [
          { xPct: 0.46, w: 145, h: 420, crown: 'stepped', litProb: 0.32, seed: 501 },
          { xPct: 0.58, w: 185, h: 510, crown: 'angled', litProb: 0.40, seed: 502 },
          { xPct: 0.70, w: 220, h: 570, crown: 'antenna', litProb: 0.44, seed: 503 }, // Torre insignia
          { xPct: 0.82, w: 175, h: 480, crown: 'spire', litProb: 0.36, seed: 504 },
          { xPct: 0.93, w: 155, h: 420, crown: 'angled', litProb: 0.30, seed: 505 },
        ];

        towers.forEach(t => {
          const tW = t.w * dpr;
          const tH = t.h * dpr;
          const tx = Math.floor(canvasW * t.xPct - tW / 2);
          const topY = horizonY - tH;
          const rand = createPrng(t.seed);

          nearCtx.fillStyle = '#0d1527';
          nearCtx.fillRect(tx, topY, tW, tH);
          nearCtx.strokeStyle = 'rgba(51, 74, 110, 0.55)';
          nearCtx.lineWidth = 1 * dpr;
          nearCtx.strokeRect(tx, topY, tW, tH);

          if (t.crown === 'antenna') {
            const antX = tx + tW / 2;
            const antH = 75 * dpr;
            nearCtx.strokeStyle = 'rgba(100, 140, 180, 0.75)';
            nearCtx.lineWidth = 2 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(antX, topY);
            nearCtx.lineTo(antX, topY - antH);
            nearCtx.stroke();

            // Faro esmeralda nocturno
            nearCtx.fillStyle = '#10b981';
            nearCtx.beginPath();
            nearCtx.arc(antX, topY - antH, 3 * dpr, 0, Math.PI * 2);
            nearCtx.fill();
          } else if (t.crown === 'spire') {
            nearCtx.fillStyle = '#111b30';
            nearCtx.strokeStyle = 'rgba(51, 74, 110, 0.65)';
            nearCtx.lineWidth = 1 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW / 2, topY - 38 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
            nearCtx.stroke();
          } else if (t.crown === 'angled') {
            nearCtx.fillStyle = '#111b30';
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW, topY - 26 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
          } else if (t.crown === 'stepped') {
            nearCtx.fillStyle = '#101a2e';
            nearCtx.fillRect(tx + 18 * dpr, topY - 22 * dpr, tW - 36 * dpr, 22 * dpr);
            nearCtx.strokeStyle = 'rgba(51, 74, 110, 0.55)';
            nearCtx.strokeRect(tx + 18 * dpr, topY - 22 * dpr, tW - 36 * dpr, 22 * dpr);
          }

          // Ventanas de oficinas iluminadas
          const cols = Math.max(3, Math.floor((tW - 20 * dpr) / (15 * dpr)));
          const rows = Math.max(5, Math.floor((tH - 35 * dpr) / (17 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < t.litProb) {
                const wx = tx + (12 + c * 15) * dpr;
                const wy = topY + (18 + r * 17) * dpr;
                if (wy < horizonY - 18 * dpr) {
                  const isEmeraldGlow = rand() < 0.28;
                  if (isEmeraldGlow) {
                    const alpha = 0.55 + rand() * 0.40;
                    nearCtx.fillStyle = `rgba(52, 211, 153, ${alpha})`;
                  } else {
                    const alpha = 0.60 + rand() * 0.35;
                    nearCtx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
                  }
                  nearCtx.fillRect(wx, wy, 5 * dpr, 6.5 * dpr);
                }
              }
            }
          }
        });

        // Aplicar máscara de difusión suave a la capa cercana
        nearCtx.globalCompositeOperation = 'destination-in';
        if (!isMobile) {
          const fadeGrad = nearCtx.createLinearGradient(canvasW * 0.36, 0, canvasW * 0.56, 0);
          fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
          nearCtx.fillStyle = fadeGrad;
          nearCtx.fillRect(0, 0, canvasW, canvasH);
        } else {
          const fadeGrad = nearCtx.createLinearGradient(0, canvasH * 0.54, 0, canvasH * 0.74);
          fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
          nearCtx.fillStyle = fadeGrad;
          nearCtx.fillRect(0, 0, canvasW, canvasH);
        }
        nearCtx.globalCompositeOperation = 'source-over';
      }

      // 3. Capa Parque (Silueta de Árboles en el Horizonte)
      parkCanvas.width = canvasW;
      parkCanvas.height = canvasH;
      const parkCtx = parkCanvas.getContext('2d');
      if (parkCtx) {
        parkCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(99);
        let treeX = startX;
        while (treeX < canvasW + 60 * dpr) {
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

        // Difusión a la capa de árboles
        parkCtx.globalCompositeOperation = 'destination-in';
        if (!isMobile) {
          const fadeGrad = parkCtx.createLinearGradient(canvasW * 0.34, 0, canvasW * 0.52, 0);
          fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
          parkCtx.fillStyle = fadeGrad;
          parkCtx.fillRect(0, 0, canvasW, canvasH);
        } else {
          const fadeGrad = parkCtx.createLinearGradient(0, canvasH * 0.54, 0, canvasH * 0.74);
          fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
          parkCtx.fillStyle = fadeGrad;
          parkCtx.fillRect(0, 0, canvasW, canvasH);
        }
        parkCtx.globalCompositeOperation = 'source-over';
      }

      skylineRendered = true;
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

      renderSkylineOffscreen(width, height);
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

      // 1. Fondo Base: Bóveda Azul Noche Profundo (#070b14)
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, width, height);

      const isMobile = width < 1024;
      const mouseDx = (mouseX - 0.5) * 55;
      const mouseDy = (mouseY - 0.5) * 25;

      // Desvanecimiento suave del skyline al scrollear hacia abajo
      const skylineFade = Math.max(0, 1 - (currentScrollY / (height * 0.95)));

      if (skylineFade > 0 && skylineRendered) {
        // 2. Halo Atmosférico Nocturno sobre el área de la ciudad (Centro-derecha)
        const skyGlowX = isMobile ? width * 0.5 : width * 0.68 + mouseDx * 0.2;
        const skyGlowY = height * 0.45 + mouseDy * 0.2;
        const skyGlowR = Math.max(width * 0.55, 520);
        const skyGlow = ctx.createRadialGradient(
          skyGlowX, skyGlowY, 40,
          skyGlowX, skyGlowY, skyGlowR
        );
        skyGlow.addColorStop(0, 'rgba(14, 116, 144, 0.12)');
        skyGlow.addColorStop(0.50, 'rgba(10, 25, 47, 0.06)');
        skyGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = skyGlow;
        ctx.fillRect(0, 0, width, height);

        // 3. Pintado de Capa Lejana
        ctx.save();
        ctx.globalAlpha = 0.60 * skylineFade;
        ctx.drawImage(farSkylineCanvas, mouseDx * 0.20, mouseDy * 0.10 - (scrollProgress * 35), width, height);
        ctx.restore();

        // 4. Pintado de Capa Cercana (Rascacielos con ventanas iluminadas)
        ctx.save();
        ctx.globalAlpha = 0.85 * skylineFade;
        ctx.drawImage(nearSkylineCanvas, mouseDx * 0.45, mouseDy * 0.25 - (scrollProgress * 65), width, height);
        ctx.restore();

        // 5. Silueta de Parque y Árboles
        ctx.save();
        ctx.globalAlpha = 0.95 * skylineFade;
        ctx.drawImage(parkCanvas, mouseDx * 0.70, mouseDy * 0.40 - (scrollProgress * 85), width, height);
        ctx.restore();

        // 6. Resplandor de Césped Iluminado (Verdoso Nocturno) en el horizonte
        const turfGlowX = isMobile ? width * 0.5 : width * 0.70 + mouseDx * 0.4;
        const turfGlowY = height * 0.88 - (scrollProgress * 95);
        const turfGlowR = Math.max(width * 0.50, 480);
        const turfGlow = ctx.createRadialGradient(
          turfGlowX, turfGlowY, 20,
          turfGlowX, turfGlowY, turfGlowR
        );
        turfGlow.addColorStop(0, 'rgba(16, 185, 129, 0.20)');
        turfGlow.addColorStop(0.35, 'rgba(16, 185, 129, 0.08)');
        turfGlow.addColorStop(0.70, 'rgba(14, 116, 144, 0.02)');
        turfGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = turfGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 7. Scrim y Difusión Editorial Exclusiva en la Zona del Texto (Izquierda)
      // Garantiza un fondo 100% puro, aterciopelado y de máximo contraste detrás de los titulares
      if (!isMobile) {
        const textVignette = ctx.createLinearGradient(0, 0, width * 0.55, 0);
        textVignette.addColorStop(0, 'rgba(7, 11, 20, 0.92)');
        textVignette.addColorStop(0.65, 'rgba(7, 11, 20, 0.70)');
        textVignette.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = textVignette;
        ctx.fillRect(0, 0, width * 0.60, height);
      } else {
        const textVignette = ctx.createLinearGradient(0, 0, 0, height * 0.65);
        textVignette.addColorStop(0, 'rgba(7, 11, 20, 0.90)');
        textVignette.addColorStop(0.70, 'rgba(7, 11, 20, 0.55)');
        textVignette.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = textVignette;
        ctx.fillRect(0, 0, width, height * 0.70);
      }

      // Verificación de convergencia
      const scrollDelta = Math.abs(scrollProgress - targetScrollProgress);
      const mouseDelta = Math.abs(mouseX - targetMouseX) + Math.abs(mouseY - targetMouseY);
                       
      if (scrollDelta > 0.0005 || mouseDelta > 0.001) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        scrollProgress = targetScrollProgress;
        mouseX = targetMouseX;
        mouseY = targetMouseY;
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

    // Inicialización inmediata (cero bloqueo, el skyline se despliega fluidamente)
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
