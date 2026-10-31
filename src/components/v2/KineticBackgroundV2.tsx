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

    // Canvases fuera de pantalla para rendimiento extremo (pre-renderizado 0 reflows)
    const farSkylineCanvas = document.createElement('canvas');
    const nearSkylineCanvas = document.createElement('canvas');
    const parkCanvas = document.createElement('canvas');
    let skylineRendered = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    // Función pseudo-aleatoria determinista con semilla para evitar parpadeos
    const createPrng = (seed: number) => {
      let s = seed;
      return () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
      };
    };

    /**
     * Pre-renderiza la arquitectura de la ciudad moderna nocturna:
     * - Capa Lejana: Rascacielos tenues con luces discretas
     * - Capa Media/Cercana: Grandes torres corporativas con ventanas de oficinas iluminadas
     * - Capa Parque: Siluetas de árboles en el horizonte (atmósfera de la fotografía)
     */
    const renderSkylineOffscreen = (w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const canvasW = Math.floor(w * dpr);
      const canvasH = Math.floor(h * dpr);
      const horizonY = Math.floor(canvasH * 0.72);

      // 1. Capa Lejana (Far Skyline)
      farSkylineCanvas.width = canvasW;
      farSkylineCanvas.height = canvasH;
      const farCtx = farSkylineCanvas.getContext('2d');
      if (farCtx) {
        farCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(42);
        let curX = 0;
        while (curX < canvasW + 100 * dpr) {
          const bW = (50 + rand() * 70) * dpr;
          const bH = (160 + rand() * 260) * dpr;
          const topY = horizonY - bH;

          // Silueta arquitectónica tenue
          farCtx.fillStyle = '#0a101d';
          farCtx.fillRect(curX, topY, bW, bH);
          farCtx.strokeStyle = 'rgba(28, 44, 72, 0.45)';
          farCtx.lineWidth = 1 * dpr;
          farCtx.strokeRect(curX, topY, bW, bH);

          // Ventanas tenues
          const cols = Math.max(2, Math.floor(bW / (14 * dpr)));
          const rows = Math.max(4, Math.floor(bH / (16 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < 0.22) {
                const wx = curX + (8 + c * 12) * dpr;
                const wy = topY + (12 + r * 14) * dpr;
                if (wy < horizonY - 15 * dpr) {
                  const alpha = 0.15 + rand() * 0.35;
                  farCtx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
                  farCtx.fillRect(wx, wy, 3.5 * dpr, 4.5 * dpr);
                }
              }
            }
          }
          curX += bW - (10 + rand() * 18) * dpr;
        }
      }

      // 2. Capa Cercana (Near Skyline: Grandes Rascacielos con Ventanas de Oficinas)
      nearSkylineCanvas.width = canvasW;
      nearSkylineCanvas.height = canvasH;
      const nearCtx = nearSkylineCanvas.getContext('2d');
      if (nearCtx) {
        nearCtx.clearRect(0, 0, canvasW, canvasH);
        const towers = [
          { xPct: 0.12, w: 130, h: 420, crown: 'spire', litProb: 0.35, seed: 101 },
          { xPct: 0.24, w: 175, h: 480, crown: 'angled', litProb: 0.40, seed: 202 },
          { xPct: 0.36, w: 155, h: 410, crown: 'stepped', litProb: 0.30, seed: 303 },
          { xPct: 0.48, w: 210, h: 540, crown: 'antenna', litProb: 0.42, seed: 404 }, // Torre insignia central
          { xPct: 0.62, w: 165, h: 470, crown: 'angled', litProb: 0.36, seed: 505 },
          { xPct: 0.76, w: 185, h: 450, crown: 'flat', litProb: 0.32, seed: 606 },
          { xPct: 0.89, w: 140, h: 390, crown: 'spire', litProb: 0.28, seed: 707 },
        ];

        towers.forEach(t => {
          const tW = t.w * dpr;
          const tH = t.h * dpr;
          const tx = Math.floor(canvasW * t.xPct - tW / 2);
          const topY = horizonY - tH;
          const rand = createPrng(t.seed);

          // Fachada del rascacielos
          nearCtx.fillStyle = '#0d1527';
          nearCtx.fillRect(tx, topY, tW, tH);
          nearCtx.strokeStyle = 'rgba(51, 74, 110, 0.6)';
          nearCtx.lineWidth = 1 * dpr;
          nearCtx.strokeRect(tx, topY, tW, tH);

          // Remates y agujas arquitectónicas
          if (t.crown === 'antenna') {
            const antX = tx + tW / 2;
            const antH = 75 * dpr;
            nearCtx.strokeStyle = 'rgba(100, 140, 180, 0.7)';
            nearCtx.lineWidth = 2 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(antX, topY);
            nearCtx.lineTo(antX, topY - antH);
            nearCtx.stroke();

            // Faro / baliza luminosa esmeralda en la punta
            nearCtx.fillStyle = '#10b981';
            nearCtx.beginPath();
            nearCtx.arc(antX, topY - antH, 3 * dpr, 0, Math.PI * 2);
            nearCtx.fill();
          } else if (t.crown === 'spire') {
            nearCtx.fillStyle = '#111b30';
            nearCtx.strokeStyle = 'rgba(51, 74, 110, 0.7)';
            nearCtx.lineWidth = 1 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW / 2, topY - 40 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
            nearCtx.stroke();
          } else if (t.crown === 'angled') {
            nearCtx.fillStyle = '#111b30';
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW, topY - 28 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
          } else if (t.crown === 'stepped') {
            nearCtx.fillStyle = '#101a2e';
            nearCtx.fillRect(tx + 18 * dpr, topY - 24 * dpr, tW - 36 * dpr, 24 * dpr);
            nearCtx.strokeStyle = 'rgba(51, 74, 110, 0.6)';
            nearCtx.strokeRect(tx + 18 * dpr, topY - 24 * dpr, tW - 36 * dpr, 24 * dpr);
          }

          // Matriz geométrica de ventanas de oficinas
          const cols = Math.max(3, Math.floor((tW - 20 * dpr) / (15 * dpr)));
          const rows = Math.max(6, Math.floor((tH - 35 * dpr) / (17 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < t.litProb) {
                const wx = tx + (12 + c * 15) * dpr;
                const wy = topY + (18 + r * 17) * dpr;
                if (wy < horizonY - 20 * dpr) {
                  const isEmeraldGlow = rand() < 0.28;
                  if (isEmeraldGlow) {
                    const alpha = 0.55 + rand() * 0.40;
                    nearCtx.fillStyle = `rgba(52, 211, 153, ${alpha})`;
                  } else {
                    const alpha = 0.60 + rand() * 0.35;
                    nearCtx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
                  }
                  nearCtx.fillRect(wx, wy, 5.5 * dpr, 7 * dpr);
                }
              }
            }
          }
        });
      }

      // 3. Capa Parque (Silueta de Árboles en el Horizonte, como en la fotografía)
      parkCanvas.width = canvasW;
      parkCanvas.height = canvasH;
      const parkCtx = parkCanvas.getContext('2d');
      if (parkCtx) {
        parkCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(99);
        let treeX = 0;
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

        // Suelo base debajo del horizonte
        parkCtx.fillStyle = '#070b14';
        parkCtx.fillRect(0, horizonY - 2 * dpr, canvasW, canvasH - horizonY + 2 * dpr);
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

    let time = 0;

    function render() {
      if (!ctx) return;
      if (document.hidden) {
        isRunning = false;
        return;
      }

      time += 0.015;
      scrollProgress = lerp(scrollProgress, targetScrollProgress, 0.08);
      mouseX = lerp(mouseX, targetMouseX, 0.05);
      mouseY = lerp(mouseY, targetMouseY, 0.05);

      // 1. Fondo Base: Bóveda Azul Noche Profundo (#070b14)
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, width, height);

      // Desplazamiento por mouse (Paralaje)
      const mouseDx = (mouseX - 0.5) * 60;
      const mouseDy = (mouseY - 0.5) * 30;

      // Desvanecimiento suave del skyline al scrollear hacia abajo (fade out hacia secciones técnicas)
      const skylineFade = Math.max(0, 1 - (currentScrollY / (height * 0.95)));

      if (skylineFade > 0 && skylineRendered) {
        // 2. Halo Atmosférico Nocturno Central
        const skyGlow = ctx.createRadialGradient(
          width * 0.5 + mouseDx * 0.2, height * 0.45 + mouseDy * 0.2, 50,
          width * 0.5 + mouseDx * 0.2, height * 0.45 + mouseDy * 0.2, Math.max(width * 0.6, 600)
        );
        skyGlow.addColorStop(0, 'rgba(14, 116, 144, 0.12)');
        skyGlow.addColorStop(0.45, 'rgba(10, 25, 47, 0.08)');
        skyGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = skyGlow;
        ctx.fillRect(0, 0, width, height);

        // 3. Pintado de Capa Lejana (Far Skyline con paralaje sutil)
        ctx.save();
        ctx.globalAlpha = 0.65 * skylineFade;
        ctx.drawImage(farSkylineCanvas, mouseDx * 0.25, mouseDy * 0.15 - (scrollProgress * 40), width, height);
        ctx.restore();

        // 4. Pintado de Capa Cercana (Near Skyline: Rascacielos con paralaje medio)
        ctx.save();
        ctx.globalAlpha = 0.85 * skylineFade;
        ctx.drawImage(nearSkylineCanvas, mouseDx * 0.55, mouseDy * 0.30 - (scrollProgress * 70), width, height);
        ctx.restore();

        // 5. Silueta de Parque y Árboles (Horizonte inmediato)
        ctx.save();
        ctx.globalAlpha = 0.95 * skylineFade;
        ctx.drawImage(parkCanvas, mouseDx * 0.80, mouseDy * 0.45 - (scrollProgress * 90), width, height);
        ctx.restore();

        // 6. Resplandor de Césped Iluminado (Verdoso Nocturno) en la base inferior
        // Reproduce exactamente la luz del suelo de la fotografía de referencia
        const turfGlowY = height * 0.88 - (scrollProgress * 100);
        const turfGlowR = Math.max(width * 0.55, 550);
        const turfGlow = ctx.createRadialGradient(
          width * 0.5 + mouseDx * 0.5, turfGlowY, 20,
          width * 0.5 + mouseDx * 0.5, turfGlowY, turfGlowR
        );
        turfGlow.addColorStop(0, 'rgba(16, 185, 129, 0.18)');
        turfGlow.addColorStop(0.35, 'rgba(16, 185, 129, 0.08)');
        turfGlow.addColorStop(0.70, 'rgba(14, 116, 144, 0.03)');
        turfGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = turfGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 7. Scrim y Viñeta Editorial para Garantizar Contraste WCAG AA en Textos
      const scrim = ctx.createRadialGradient(
        width * 0.35, height * 0.5, width * 0.15,
        width * 0.35, height * 0.5, width * 0.85
      );
      scrim.addColorStop(0, 'rgba(7, 11, 20, 0.25)');
      scrim.addColorStop(0.5, 'rgba(7, 11, 20, 0.45)');
      scrim.addColorStop(1, 'rgba(7, 11, 20, 0.75)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);

      // Verificación de convergencia de animación (Ahorro total de CPU en reposo)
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

    if ((window as any).__heroLoaded) {
      initCanvas();
    } else {
      window.addEventListener('hero-loaded', initCanvas, { once: true });
      fallbackTimeoutId = setTimeout(initCanvas, 1200);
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
