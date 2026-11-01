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

    // Canvases fuera de pantalla para composición y bokeh cinematográfico
    const cityBokehCanvas = document.createElement('canvas');
    let cityRendered = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const createPrng = (seed: number) => {
      let s = seed;
      return () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
      };
    };

    /**
     * Pre-renderiza la ciudad nocturna como BOKEH ATMOSFÉRICO CINEMATOGRÁFICO:
     * - Siluetas arquitectónicas puras con gradientes de vidrio y acero nocturno.
     * - Discos de bokeh desenfocados (orbes de luz cálida, cian y esmeralda).
     * - Destellos verticales y faros de antena.
     * - Máscara suave en el tercio izquierdo para proteger la legibilidad de la tipografía.
     */
    const renderCityOffscreen = (w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const canvasW = Math.floor(w * dpr);
      const canvasH = Math.floor(h * dpr);
      const isMobile = w < 1024;
      const horizonY = isMobile ? Math.floor(canvasH * 0.82) : Math.floor(canvasH * 0.74);

      cityBokehCanvas.width = canvasW;
      cityBokehCanvas.height = canvasH;
      const cCtx = cityBokehCanvas.getContext('2d');
      if (!cCtx) return;

      cCtx.clearRect(0, 0, canvasW, canvasH);
      const rand = createPrng(88);

      // 1. Siluetas de Rascacielos Lejanos (Capa de fondo)
      const startX = isMobile ? Math.floor(canvasW * 0.10) : Math.floor(canvasW * 0.32);
      let curX = startX;
      while (curX < canvasW + 60 * dpr) {
        const bW = (65 + rand() * 95) * dpr;
        const bH = (180 + rand() * 320) * dpr;
        const topY = horizonY - bH;

        // Gradiente vertical de torre: de azul medianoche superior a obsidiana en la base
        const towerGrad = cCtx.createLinearGradient(0, topY, 0, horizonY);
        towerGrad.addColorStop(0, 'rgba(16, 26, 44, 0.75)');
        towerGrad.addColorStop(0.6, 'rgba(11, 18, 32, 0.60)');
        towerGrad.addColorStop(1, 'rgba(7, 11, 20, 0.40)');
        cCtx.fillStyle = towerGrad;
        cCtx.fillRect(curX, topY, bW, bH);

        // Aguja o remate tenue
        if (rand() < 0.45) {
          const needleX = curX + bW / 2;
          const needleH = (30 + rand() * 50) * dpr;
          cCtx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          cCtx.lineWidth = 1.5 * dpr;
          cCtx.beginPath();
          cCtx.moveTo(needleX, topY);
          cCtx.lineTo(needleX, topY - needleH);
          cCtx.stroke();
        }

        curX += bW - (12 + rand() * 18) * dpr;
      }

      // 2. Grandes Rascacielos Modernos (Capa Media con volumen arquitectónico)
      const towers = isMobile ? [
        { xPct: 0.22, w: 120, h: 320, crown: 'spire', seed: 101 },
        { xPct: 0.48, w: 140, h: 370, crown: 'angled', seed: 202 },
        { xPct: 0.75, w: 160, h: 410, crown: 'antenna', seed: 303 },
        { xPct: 0.92, w: 130, h: 340, crown: 'stepped', seed: 404 },
      ] : [
        { xPct: 0.42, w: 150, h: 440, crown: 'stepped', seed: 501 },
        { xPct: 0.54, w: 190, h: 540, crown: 'angled', seed: 502 },
        { xPct: 0.67, w: 230, h: 620, crown: 'antenna', seed: 503 }, // Torre insignia
        { xPct: 0.80, w: 185, h: 510, crown: 'spire', seed: 504 },
        { xPct: 0.92, w: 165, h: 460, crown: 'angled', seed: 505 },
      ];

      towers.forEach(t => {
        const tW = t.w * dpr;
        const tH = t.h * dpr;
        const tx = Math.floor(canvasW * t.xPct - tW / 2);
        const topY = horizonY - tH;

        // Volumen de cristal y hormigón
        const bodyGrad = cCtx.createLinearGradient(tx, 0, tx + tW, 0);
        bodyGrad.addColorStop(0, 'rgba(13, 21, 39, 0.88)');
        bodyGrad.addColorStop(0.5, 'rgba(20, 32, 58, 0.82)');
        bodyGrad.addColorStop(1, 'rgba(10, 16, 30, 0.92)');
        cCtx.fillStyle = bodyGrad;
        cCtx.fillRect(tx, topY, tW, tH);

        // Borde arquitectónico de luz lateral
        cCtx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        cCtx.lineWidth = 1.2 * dpr;
        cCtx.strokeRect(tx, topY, tW, tH);

        // Remates arquitectónicos
        if (t.crown === 'antenna') {
          const antX = tx + tW / 2;
          const antH = 85 * dpr;
          cCtx.strokeStyle = 'rgba(148, 163, 184, 0.65)';
          cCtx.lineWidth = 2 * dpr;
          cCtx.beginPath();
          cCtx.moveTo(antX, topY);
          cCtx.lineTo(antX, topY - antH);
          cCtx.stroke();

          // Faro de antena esmeralda
          cCtx.fillStyle = '#10b981';
          cCtx.beginPath();
          cCtx.arc(antX, topY - antH, 3.5 * dpr, 0, Math.PI * 2);
          cCtx.fill();
        } else if (t.crown === 'spire') {
          cCtx.fillStyle = 'rgba(20, 32, 58, 0.85)';
          cCtx.beginPath();
          cCtx.moveTo(tx, topY);
          cCtx.lineTo(tx + tW / 2, topY - 45 * dpr);
          cCtx.lineTo(tx + tW, topY);
          cCtx.closePath();
          cCtx.fill();
        } else if (t.crown === 'angled') {
          cCtx.fillStyle = 'rgba(22, 35, 64, 0.85)';
          cCtx.beginPath();
          cCtx.moveTo(tx, topY);
          cCtx.lineTo(tx + tW, topY - 32 * dpr);
          cCtx.lineTo(tx + tW, topY);
          cCtx.closePath();
          cCtx.fill();
        }
      });

      // 3. Bokeh Discs de Luces de Ciudad (Orbes desenfocados orgánicos)
      // Simula auténticas luces nocturnas captadas por un lente luminoso de cine
      const bokehPoints = 75;
      for (let i = 0; i < bokehPoints; i++) {
        const bx = (startX + rand() * (canvasW - startX + 40 * dpr));
        const by = horizonY - (25 + rand() * 460) * dpr;
        const bRadius = (3.5 + rand() * 14) * dpr;
        const colorType = rand();

        let bColor = 'rgba(254, 243, 199, 0.35)'; // Marfil cálido (luces de oficina)
        if (colorType < 0.40) {
          bColor = 'rgba(56, 189, 248, 0.30)'; // Azul cian moderno
        } else if (colorType < 0.65) {
          bColor = 'rgba(16, 185, 129, 0.40)'; // Verde esmeralda de la fotografía
        } else if (colorType < 0.85) {
          bColor = 'rgba(251, 191, 36, 0.32)'; // Ámbar suave
        }

        const bGrad = cCtx.createRadialGradient(bx, by, 0, bx, by, bRadius);
        bGrad.addColorStop(0, bColor);
        bGrad.addColorStop(0.7, bColor.replace(/[\d\.]+\)$/, '0.12)'));
        bGrad.addColorStop(1, 'rgba(0,0,0,0)');

        cCtx.fillStyle = bGrad;
        cCtx.beginPath();
        cCtx.arc(bx, by, bRadius, 0, Math.PI * 2);
        cCtx.fill();
      }

      // 4. Silueta de Parque y Árboles en el horizonte (base de la foto de referencia)
      let treeX = startX + 20 * dpr;
      while (treeX < canvasW + 40 * dpr) {
        const tW = (70 + rand() * 70) * dpr;
        const tH = (55 + rand() * 50) * dpr;
        const tY = horizonY - tH / 2;

        cCtx.fillStyle = 'rgba(8, 14, 22, 0.92)';
        cCtx.beginPath();
        cCtx.ellipse(treeX, tY, tW / 2, tH / 2, 0, 0, Math.PI * 2);
        cCtx.fill();
        treeX += (38 + rand() * 32) * dpr;
      }

      // Base del suelo
      cCtx.fillStyle = '#070b14';
      cCtx.fillRect(0, horizonY - 2 * dpr, canvasW, canvasH - horizonY + 2 * dpr);

      // 5. Máscara de Difusión Suave hacia la izquierda (Para proteger al 100% los textos)
      cCtx.globalCompositeOperation = 'destination-in';
      if (!isMobile) {
        const fadeGrad = cCtx.createLinearGradient(canvasW * 0.28, 0, canvasW * 0.50, 0);
        fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
        cCtx.fillStyle = fadeGrad;
        cCtx.fillRect(0, 0, canvasW, canvasH);
      } else {
        const fadeGrad = cCtx.createLinearGradient(0, canvasH * 0.50, 0, canvasH * 0.70);
        fadeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        fadeGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
        cCtx.fillStyle = fadeGrad;
        cCtx.fillRect(0, 0, canvasW, canvasH);
      }
      cCtx.globalCompositeOperation = 'source-over';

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

      // 1. Bóveda Nocturna Profunda (#070b14)
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, width, height);

      const isMobile = width < 1024;
      const mouseDx = (mouseX - 0.5) * 45;
      const mouseDy = (mouseY - 0.5) * 20;

      // Persistencia Atmosférica Continua: La ciudad siempre está presente en el fondo (como el logo 3D)
      // En Hero: 0.38 de opacidad; durante el scroll por el resto de secciones: se mantiene suave en 0.26
      const cityAmbientAlpha = 0.38 - Math.min(scrollProgress * 0.12, 0.12);

      if (cityRendered) {
        // 2. Halo Atmosférico Cian Nocturno (Cielo sobre la metrópolis)
        const skyGlowX = isMobile ? width * 0.5 : width * 0.70 + mouseDx * 0.2;
        const skyGlowY = height * 0.46 + mouseDy * 0.2;
        const skyGlowR = Math.max(width * 0.55, 540);
        const skyGlow = ctx.createRadialGradient(
          skyGlowX, skyGlowY, 30,
          skyGlowX, skyGlowY, skyGlowR
        );
        skyGlow.addColorStop(0, 'rgba(14, 116, 144, 0.11)');
        skyGlow.addColorStop(0.48, 'rgba(10, 25, 47, 0.05)');
        skyGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = skyGlow;
        ctx.fillRect(0, 0, width, height);

        // 3. Pintado de la Ciudad con Desenfoque Cinematográfico Suave (Segundo Plano Total)
        ctx.save();
        try {
          if (!isMobile && 'filter' in ctx) {
            ctx.filter = 'blur(22px)';
          }
        } catch (_) {}

        ctx.globalAlpha = cityAmbientAlpha;
        // Paralaje vertical continuo a lo largo de toda la página
        const parallaxY = mouseDy * 0.20 - (scrollProgress * 150);
        ctx.drawImage(cityBokehCanvas, mouseDx * 0.30, parallaxY, width, height);

        try {
          if (!isMobile && 'filter' in ctx) {
            ctx.filter = 'none';
          }
        } catch (_) {}
        ctx.restore();

        // 4. Resplandor de Césped Verde Esmeralda Nocturno (Base del horizonte inspirada en la foto)
        const turfGlowX = isMobile ? width * 0.5 : width * 0.72 + mouseDx * 0.35;
        const turfGlowY = height * 0.88 - (scrollProgress * 110);
        const turfGlowR = Math.max(width * 0.50, 480);
        const turfGlow = ctx.createRadialGradient(
          turfGlowX, turfGlowY, 20,
          turfGlowX, turfGlowY, turfGlowR
        );
        turfGlow.addColorStop(0, 'rgba(16, 185, 129, 0.18)');
        turfGlow.addColorStop(0.35, 'rgba(16, 185, 129, 0.07)');
        turfGlow.addColorStop(0.70, 'rgba(14, 116, 144, 0.02)');
        turfGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = turfGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 5. Scrim Editorial en la mitad izquierda para garantizar contraste absoluto en textos
      if (!isMobile) {
        const textVignette = ctx.createLinearGradient(0, 0, width * 0.55, 0);
        textVignette.addColorStop(0, 'rgba(7, 11, 20, 0.90)');
        textVignette.addColorStop(0.65, 'rgba(7, 11, 20, 0.65)');
        textVignette.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = textVignette;
        ctx.fillRect(0, 0, width * 0.60, height);
      } else {
        const textVignette = ctx.createLinearGradient(0, 0, 0, height * 0.65);
        textVignette.addColorStop(0, 'rgba(7, 11, 20, 0.88)');
        textVignette.addColorStop(0.70, 'rgba(7, 11, 20, 0.50)');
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
