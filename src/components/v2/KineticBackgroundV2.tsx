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

    // Canvases con desenfoque óptico pre-renderizado (Bokeh refinado para lectura sin interferencia)
    const blurredFarCanvas = document.createElement('canvas');
    const blurredNearCanvas = document.createElement('canvas');
    const blurredParkCanvas = document.createElement('canvas');
    let cityRendered = false;

    // =========================================================================
    // 1. SISTEMA CELESTIAL MULTI-CAPA: FIRMAMENTO NOCTURNO DE ALTA PRECISIÓN
    // =========================================================================
    interface CelestialStar {
      xPct: number;
      yPct: number;
      radius: number;
      baseAlpha: number;
      freq1: number;
      freq2: number;
      phase1: number;
      phase2: number;
      color: string;
      isBright?: boolean;
    }
    const celestialStars: CelestialStar[] = [];

    const initCelestialStars = () => {
      celestialStars.length = 0;
      const rand = createPrng(4821);

      // A) CAPA PROFUNDA (Microestrellas lejanas / Polvo estelar cósmico): ~160 puntos
      const deepCount = 160;
      for (let i = 0; i < deepCount; i++) {
        const xPct = rand();
        const yPct = rand() * 0.96; // Distribución amplia por todo el firmamento (cero franjas vacías)
        const radius = 0.45 + rand() * 0.35; // Puntos ultrafinos (0.45px - 0.80px)
        const baseAlpha = 0.12 + rand() * 0.26;
        const freq1 = 0.4 + rand() * 0.8;
        const freq2 = 0.6 + rand() * 1.1;
        const phase1 = rand() * Math.PI * 2;
        const phase2 = rand() * Math.PI * 2;
        const cVal = rand();
        let color = 'rgba(255, 255, 255,';
        if (cVal < 0.20) color = 'rgba(224, 242, 254,'; // Cian hielo estelar
        else if (cVal < 0.32) color = 'rgba(254, 243, 199,'; // Ámbar estelar
        celestialStars.push({ xPct, yPct, radius, baseAlpha, freq1, freq2, phase1, phase2, color, isBright: false });
      }

      // B) CAPA MEDIA (Estrellas nítidas con titileo multi-frecuencia): ~65 puntos
      const midCount = 65;
      for (let i = 0; i < midCount; i++) {
        const xPct = rand();
        const yPct = rand() * 0.94;
        const radius = 0.85 + rand() * 0.45; // 0.85px - 1.30px
        const baseAlpha = 0.35 + rand() * 0.35;
        const freq1 = 0.8 + rand() * 1.4;
        const freq2 = 1.3 + rand() * 1.8;
        const phase1 = rand() * Math.PI * 2;
        const phase2 = rand() * Math.PI * 2;
        const cVal = rand();
        let color = 'rgba(255, 255, 255,';
        if (cVal < 0.25) color = 'rgba(186, 230, 253,'; // Azul cielo diamante
        else if (cVal < 0.40) color = 'rgba(253, 230, 138,'; // Cálido suave
        celestialStars.push({ xPct, yPct, radius, baseAlpha, freq1, freq2, phase1, phase2, color, isBright: false });
      }

      // C) CAPA PRINCIPAL (Estrellas de Navegación / Puntos de Luz de Alta Claridad): 15 estrellas
      const brightCoords = [
        { x: 0.12, y: 0.14 },
        { x: 0.24, y: 0.08 },
        { x: 0.38, y: 0.18 },
        { x: 0.52, y: 0.11 },
        { x: 0.67, y: 0.16 },
        { x: 0.78, y: 0.07 },
        { x: 0.86, y: 0.22 },
        { x: 0.94, y: 0.12 },
        { x: 0.18, y: 0.28 },
        { x: 0.61, y: 0.29 },
        { x: 0.82, y: 0.33 },
        { x: 0.28, y: 0.58 },
        { x: 0.45, y: 0.68 },
        { x: 0.72, y: 0.62 },
        { x: 0.88, y: 0.74 },
      ];
      brightCoords.forEach((pt, idx) => {
        const radius = 1.45 + (idx % 3) * 0.25; // 1.45px - 1.95px
        const baseAlpha = 0.65;
        const freq1 = 0.9 + (idx * 0.2) % 1.2;
        const freq2 = 1.7 + (idx * 0.3) % 1.5;
        const phase1 = (idx * 1.1) % (Math.PI * 2);
        const phase2 = (idx * 2.3) % (Math.PI * 2);
        const color = idx % 2 === 0 ? 'rgba(224, 242, 254,' : 'rgba(255, 255, 255,';
        celestialStars.push({ xPct: pt.x, yPct: pt.y, radius, baseAlpha, freq1, freq2, phase1, phase2, color, isBright: true });
      });
    };
    initCelestialStars();

    // =========================================================================
    // 2. MOTOR DE ESTRELLAS FUGACES (SHOOTING STAR ENGINE)
    // =========================================================================
    interface ActiveShootingStar {
      x: number;
      y: number;
      dx: number;
      dy: number;
      length: number;
      alpha: number;
      life: number;
      maxLife: number;
    }
    const shootingStars: ActiveShootingStar[] = [];
    let nextShootingStarTimestamp = performance.now() + 6000;

    const spawnShootingStar = (w: number, h: number) => {
      // Ángulo elegante de ~32 grados (descenso suave hacia la derecha)
      const angle = (30 + Math.random() * 8) * (Math.PI / 180);
      const speed = 12 + Math.random() * 6;
      const startX = Math.random() * (w * 0.65);
      const startY = Math.random() * (h * 0.38);
      const length = 75 + Math.random() * 45;
      const maxLife = 40 + Math.floor(Math.random() * 20);

      shootingStars.push({
        x: startX,
        y: startY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        length,
        alpha: 0,
        life: 0,
        maxLife,
      });
    };

    /**
     * Pre-renderiza la arquitectura nocturna de rascacielos con NÍTIDEZ TOTAL:
     * - Edificios reconocibles con cuadrículas de oficinas y ventanas iluminadas en paleta azul y cálida.
     * - Remates arquitectónicos iluminados, antenas con faros y agujas modernas.
     * - Horizonte bajo centrado: despeja encabezados y titulares del Hero.
     */
    const renderCityOffscreen = (w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const canvasW = Math.floor(w * dpr);
      const canvasH = Math.floor(h * dpr);
      const isMobile = w < 1024;
      // Horizonte bajo: sitúa la ciudad en la base de la pantalla
      const horizonY = isMobile ? Math.floor(canvasH * 0.92) : Math.floor(canvasH * 0.91);

      // =========================================================================
      // 1. CAPA LEJANA (Far Skyline: Panorama continuo y denso de rascacielos)
      // =========================================================================
      farSkylineCanvas.width = canvasW;
      farSkylineCanvas.height = canvasH;
      const farCtx = farSkylineCanvas.getContext('2d');
      if (farCtx) {
        farCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(52);
        let curX = -15 * dpr;
        while (curX < canvasW + 40 * dpr) {
          const bW = (45 + rand() * 55) * dpr;
          const bH = (70 + rand() * 125) * dpr;
          const topY = horizonY - bH;

          // Cuerpo del edificio
          farCtx.fillStyle = '#090f1b';
          farCtx.fillRect(curX, topY, bW, bH);
          farCtx.strokeStyle = 'rgba(30, 48, 78, 0.40)';
          farCtx.lineWidth = 1 * dpr;
          farCtx.strokeRect(curX, topY, bW, bH);

          // Ventanas tenues de fondo
          const cols = Math.max(2, Math.floor(bW / (11 * dpr)));
          const rows = Math.max(3, Math.floor(bH / (13 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < 0.24) {
                const wx = curX + (5 + c * 10) * dpr;
                const wy = topY + (8 + r * 12) * dpr;
                if (wy < horizonY - 10 * dpr) {
                  const alpha = 0.18 + rand() * 0.28;
                  const cRand = rand();
                  if (cRand < 0.45) {
                    farCtx.fillStyle = `rgba(56, 189, 248, ${alpha})`; // Azul cian
                  } else {
                    farCtx.fillStyle = `rgba(226, 232, 240, ${alpha})`; // Blanco tenue
                  }
                  farCtx.fillRect(wx, wy, 2.5 * dpr, 3.5 * dpr);
                }
              }
            }
          }
          curX += bW - (8 + rand() * 14) * dpr;
        }
      }

      // =========================================================================
      // 2. CAPA CERCANA (Near Skyline: Grandes Rascacielos con Acentos Azules)
      // =========================================================================
      nearSkylineCanvas.width = canvasW;
      nearSkylineCanvas.height = canvasH;
      const nearCtx = nearSkylineCanvas.getContext('2d');
      if (nearCtx) {
        nearCtx.clearRect(0, 0, canvasW, canvasH);
        
        // Torres corporativas proporcionadas: alturas calibradas para mantenerse en el tercio inferior
        const towers = isMobile ? [
          { xPct: 0.10, w: 75, h: 165, crown: 'angled', litProb: 0.26, seed: 101 },
          { xPct: 0.28, w: 90, h: 210, crown: 'antenna', litProb: 0.30, seed: 202 },
          { xPct: 0.50, w: 115, h: 245, crown: 'spire', litProb: 0.35, seed: 303 }, // Aguja central insignia
          { xPct: 0.72, w: 95, h: 215, crown: 'stepped', litProb: 0.30, seed: 404 },
          { xPct: 0.90, w: 80, h: 170, crown: 'angled', litProb: 0.26, seed: 505 },
        ] : [
          { xPct: 0.08, w: 105, h: 220, crown: 'angled', litProb: 0.26, seed: 401 },
          { xPct: 0.20, w: 125, h: 270, crown: 'stepped', litProb: 0.30, seed: 402 },
          { xPct: 0.33, w: 145, h: 320, crown: 'antenna', litProb: 0.35, seed: 403 },
          { xPct: 0.48, w: 165, h: 360, crown: 'spire', litProb: 0.38, seed: 404 },   // Torre insignia central
          { xPct: 0.58, w: 140, h: 300, crown: 'angled', litProb: 0.32, seed: 405 },
          { xPct: 0.69, w: 155, h: 335, crown: 'antenna', litProb: 0.36, seed: 406 }, // Torre con baliza roja
          { xPct: 0.80, w: 130, h: 280, crown: 'stepped', litProb: 0.30, seed: 407 },
          { xPct: 0.92, w: 110, h: 230, crown: 'angled', litProb: 0.26, seed: 408 },
        ];

        towers.forEach(t => {
          const tW = t.w * dpr;
          const tH = t.h * dpr;
          const tx = Math.floor(canvasW * t.xPct - tW / 2);
          const topY = horizonY - tH;
          const rand = createPrng(t.seed);

          // Fachada arquitectónica con gradiente de vidrio oscuro nocturno
          const facadeGrad = nearCtx.createLinearGradient(tx, 0, tx + tW, 0);
          facadeGrad.addColorStop(0, '#0a1120');
          facadeGrad.addColorStop(0.5, '#101a2e');
          facadeGrad.addColorStop(1, '#080d19');
          nearCtx.fillStyle = facadeGrad;
          nearCtx.fillRect(tx, topY, tW, tH);

          // Marco estructural fino
          nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.55)';
          nearCtx.lineWidth = 1 * dpr;
          nearCtx.strokeRect(tx, topY, tW, tH);

          // Remates arquitectónicos según tipo
          if (t.crown === 'antenna') {
            const antX = tx + tW / 2;
            const antH = 42 * dpr;
            nearCtx.strokeStyle = 'rgba(148, 163, 184, 0.85)';
            nearCtx.lineWidth = 2 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(antX, topY);
            nearCtx.lineTo(antX, topY - antH);
            nearCtx.stroke();

            // Baliza de navegación aérea
            nearCtx.fillStyle = '#ef4444';
            nearCtx.beginPath();
            nearCtx.arc(antX, topY - antH, 3.5 * dpr, 0, Math.PI * 2);
            nearCtx.fill();

            // Resplandor de la baliza
            const bGlow = nearCtx.createRadialGradient(antX, topY - antH, 1, antX, topY - antH, 12 * dpr);
            bGlow.addColorStop(0, 'rgba(239, 68, 68, 0.6)');
            bGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
            nearCtx.fillStyle = bGlow;
            nearCtx.beginPath();
            nearCtx.arc(antX, topY - antH, 12 * dpr, 0, Math.PI * 2);
            nearCtx.fill();
          } else if (t.crown === 'spire') {
            nearCtx.fillStyle = '#0e1729';
            nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.55)';
            nearCtx.lineWidth = 1 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW / 2, topY - 28 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
            nearCtx.stroke();

            // Faro cian en la punta de la torre insignia
            nearCtx.fillStyle = '#38bdf8';
            nearCtx.beginPath();
            nearCtx.arc(tx + tW / 2, topY - 28 * dpr, 3.0 * dpr, 0, Math.PI * 2);
            nearCtx.fill();

            const spGlow = nearCtx.createRadialGradient(tx + tW / 2, topY - 28 * dpr, 1, tx + tW / 2, topY - 28 * dpr, 14 * dpr);
            spGlow.addColorStop(0, 'rgba(56, 189, 248, 0.7)');
            spGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
            nearCtx.fillStyle = spGlow;
            nearCtx.beginPath();
            nearCtx.arc(tx + tW / 2, topY - 28 * dpr, 14 * dpr, 0, Math.PI * 2);
            nearCtx.fill();
          } else if (t.crown === 'angled') {
            nearCtx.fillStyle = '#0f182c';
            nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.60)';
            nearCtx.lineWidth = 1 * dpr;
            nearCtx.beginPath();
            nearCtx.moveTo(tx, topY);
            nearCtx.lineTo(tx + tW, topY - 28 * dpr);
            nearCtx.lineTo(tx + tW, topY);
            nearCtx.closePath();
            nearCtx.fill();
            nearCtx.stroke();
          } else if (t.crown === 'stepped') {
            nearCtx.fillStyle = '#0c1424';
            nearCtx.fillRect(tx + 18 * dpr, topY - 22 * dpr, tW - 36 * dpr, 22 * dpr);
            nearCtx.strokeStyle = 'rgba(56, 88, 130, 0.60)';
            nearCtx.strokeRect(tx + 18 * dpr, topY - 22 * dpr, tW - 36 * dpr, 22 * dpr);
          }

          // Matriz de oficinas iluminadas (Ventanas nítidas en azul cian, blanco y ámbar)
          const cols = Math.max(3, Math.floor((tW - 20 * dpr) / (14 * dpr)));
          const rows = Math.max(5, Math.floor((tH - 35 * dpr) / (16 * dpr)));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (rand() < t.litProb) {
                const wx = tx + (10 + c * 14) * dpr;
                const wy = topY + (16 + r * 16) * dpr;
                if (wy < horizonY - 18 * dpr) {
                  const colorSeed = rand();
                  if (colorSeed < 0.45) {
                    // Luz azul cian eléctrico / zafiro
                    nearCtx.fillStyle = `rgba(56, 189, 248, ${0.48 + rand() * 0.32})`;
                  } else if (colorSeed < 0.70) {
                    // Luz blanca/plata LED moderna
                    nearCtx.fillStyle = `rgba(241, 245, 249, ${0.48 + rand() * 0.28})`;
                  } else {
                    // Luz cálida marfil de oficina
                    nearCtx.fillStyle = `rgba(254, 243, 199, ${0.45 + rand() * 0.25})`;
                  }
                  nearCtx.fillRect(wx, wy, 3.5 * dpr, 4.5 * dpr);
                }
              }
            }
          }
        });
      }

      // =========================================================================
      // 3. CAPA PARQUE Y ÁRBOLES (Horizonte inferior que conecta con la silueta)
      // =========================================================================
      parkCanvas.width = canvasW;
      parkCanvas.height = canvasH;
      const parkCtx = parkCanvas.getContext('2d');
      if (parkCtx) {
        parkCtx.clearRect(0, 0, canvasW, canvasH);
        const rand = createPrng(88);
        let treeX = -10 * dpr;
        while (treeX < canvasW + 40 * dpr) {
          const tW = (65 + rand() * 65) * dpr;
          const tH = (48 + rand() * 42) * dpr;
          const tY = horizonY - tH / 2;

          parkCtx.fillStyle = '#050911';
          parkCtx.beginPath();
          parkCtx.ellipse(treeX, tY, tW / 2, tH / 2, 0, 0, Math.PI * 2);
          parkCtx.fill();
          treeX += (35 + rand() * 30) * dpr;
        }

        parkCtx.fillStyle = '#070b14';
        parkCtx.fillRect(0, horizonY - 2 * dpr, canvasW, canvasH - horizonY + 120 * dpr);
      }

      // =========================================================================
      // 4. PRE-COMPUTACIÓN DEL DESENFOQUE BOKEH (3.5px para legibilidad perfecta)
      // =========================================================================
      blurredFarCanvas.width = canvasW;
      blurredFarCanvas.height = canvasH;
      const bFarCtx = blurredFarCanvas.getContext('2d');
      if (bFarCtx) {
        bFarCtx.clearRect(0, 0, canvasW, canvasH);
        bFarCtx.filter = 'blur(5.5px)';
        bFarCtx.drawImage(farSkylineCanvas, 0, 0);
        bFarCtx.filter = 'none';
      }

      blurredNearCanvas.width = canvasW;
      blurredNearCanvas.height = canvasH;
      const bNearCtx = blurredNearCanvas.getContext('2d');
      if (bNearCtx) {
        bNearCtx.clearRect(0, 0, canvasW, canvasH);
        bNearCtx.filter = 'blur(3.5px)';
        bNearCtx.drawImage(nearSkylineCanvas, 0, 0);
        bNearCtx.filter = 'none';
      }

      blurredParkCanvas.width = canvasW;
      blurredParkCanvas.height = canvasH;
      const bParkCtx = blurredParkCanvas.getContext('2d');
      if (bParkCtx) {
        bParkCtx.clearRect(0, 0, canvasW, canvasH);
        bParkCtx.filter = 'blur(3.5px)';
        bParkCtx.drawImage(parkCanvas, 0, 0);
        bParkCtx.filter = 'none';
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

      const now = performance.now();
      const starTime = now * 0.001;

      // 1. Bóveda Azul Noche Profundo (#070b14)
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, width, height);

      const mouseDx = (mouseX - 0.5) * 45;
      const mouseDy = (mouseY - 0.5) * 20;

      // 1.1 Resplandor de la Vía Láctea / Polvo Cósmico Sutil (Nebulosa tenue en la bóveda)
      const cosmicNebula = ctx.createRadialGradient(
        width * 0.70, height * 0.28, 30,
        width * 0.70, height * 0.28, Math.max(width * 0.70, 550)
      );
      cosmicNebula.addColorStop(0, 'rgba(30, 58, 138, 0.07)');
      cosmicNebula.addColorStop(0.5, 'rgba(14, 165, 233, 0.028)');
      cosmicNebula.addColorStop(1, 'rgba(7, 11, 20, 0)');
      ctx.fillStyle = cosmicNebula;
      ctx.fillRect(0, 0, width, height);

      // Resplandor celestial secundario suave en el cuadrante inferior izquierdo
      const ambientNightSky = ctx.createRadialGradient(
        width * 0.25, height * 0.70, 30,
        width * 0.25, height * 0.70, Math.max(width * 0.65, 520)
      );
      ambientNightSky.addColorStop(0, 'rgba(14, 165, 233, 0.035)');
      ambientNightSky.addColorStop(0.5, 'rgba(30, 58, 138, 0.015)');
      ambientNightSky.addColorStop(1, 'rgba(7, 11, 20, 0)');
      ctx.fillStyle = ambientNightSky;
      ctx.fillRect(0, 0, width, height);

      // 1.2 Bóveda Estelar Multi-Capa con Titileo Orgánico
      const starParallaxX = mouseDx * 0.06;
      const starParallaxY = mouseDy * 0.06 - (scrollProgress * 40);

      for (let i = 0; i < celestialStars.length; i++) {
        const star = celestialStars[i];
        const sx = star.xPct * width + starParallaxX;
        const sy = star.yPct * height + starParallaxY;

        // Scintillation atmosférico multi-frecuencia (evita el parpadeo artificial de una sola onda)
        const wave1 = Math.sin(starTime * star.freq1 + star.phase1);
        const wave2 = Math.sin(starTime * star.freq2 + star.phase2);
        const twinkle = 0.40 + 0.38 * wave1 + 0.22 * wave2;
        const alpha = Math.max(0.08, star.baseAlpha * twinkle);

        ctx.fillStyle = `${star.color} ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Destello y difracción en cruz para estrellas principales de navegación
        if (star.isBright) {
          // Halo estelar suave
          ctx.fillStyle = `${star.color} ${alpha * 0.22})`;
          ctx.beginPath();
          ctx.arc(sx, sy, star.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();

          // Puntas de difracción astronómica en diamante cuando titila alto
          if (twinkle > 0.68) {
            const spikeIntensity = (twinkle - 0.68) / 0.32;
            const spikeLen = star.radius * (4.0 + spikeIntensity * 4.5);
            ctx.strokeStyle = `rgba(224, 242, 254, ${alpha * 0.40 * spikeIntensity})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(sx - spikeLen, sy);
            ctx.lineTo(sx + spikeLen, sy);
            ctx.moveTo(sx, sy - spikeLen);
            ctx.lineTo(sx, sy + spikeLen);
            ctx.stroke();
          }
        }
      }

      // 1.3 Estrellas Fugaces Ocasionales (Shooting Stars)
      if (now > nextShootingStarTimestamp) {
        spawnShootingStar(width, height);
        nextShootingStarTimestamp = now + 9000 + Math.random() * 8000;
      }

      for (let sIdx = shootingStars.length - 1; sIdx >= 0; sIdx--) {
        const s = shootingStars[sIdx];
        s.life++;
        s.x += s.dx;
        s.y += s.dy;

        // Curva de opacidad suave (fade-in en los primeros 12 frames, fade-out hasta el final)
        if (s.life < 12) {
          s.alpha = (s.life / 12) * 0.75;
        } else {
          s.alpha = Math.max(0, (1 - (s.life - 12) / (s.maxLife - 12)) * 0.75);
        }

        if (s.life >= s.maxLife || s.x > width + 100 || s.y > height + 100) {
          shootingStars.splice(sIdx, 1);
          continue;
        }

        // Trazado de la estela con gradiente luminoso cian a transparente
        const tailX = s.x - (s.dx / Math.hypot(s.dx, s.dy)) * s.length;
        const tailY = s.y - (s.dy / Math.hypot(s.dx, s.dy)) * s.length;

        const streakGrad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        streakGrad.addColorStop(0, `rgba(255, 255, 255, ${s.alpha})`);
        streakGrad.addColorStop(0.35, `rgba(56, 189, 248, ${s.alpha * 0.75})`);
        streakGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');

        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Cabeza brillante
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // =========================================================================
      // 2. TRANSICIÓN SEDOSA: HERO = NOCHE ESTRELLADA PURA -> SCROLL = CIUDAD
      // =========================================================================
      // En Hero (scroll <= 25px): Solo firmamento estrellado cósmico (cityAlpha = 0).
      // En Scroll (scroll > 25px): La ciudad nocturna emerge suavemente con curva smoothstep.
      const scrollThreshold = 25;
      const scrollRange = 340;
      const rawScrollProgress = Math.min(Math.max((currentScrollY - scrollThreshold) / scrollRange, 0), 1);
      // Curva smoothstep cúbica (3x^2 - 2x^3) para una revelación cinematográfica sin cortes
      const smoothProgress = rawScrollProgress * rawScrollProgress * (3 - 2 * rawScrollProgress);
      const cityAlpha = smoothProgress * 0.85;
      const glowFactor = smoothProgress;
      // Parallax vertical: la ciudad se eleva sutilmente (35px) desde el horizonte conforme avanza el scroll
      const cityRiseY = (1 - smoothProgress) * 35;

      if (cityRendered && cityAlpha > 0.005) {

        // 2.1 Halo Atmosférico Cian Nocturno Centrado y Calibrado
        const skyGlowX = width * 0.50 + mouseDx * 0.12;
        const skyGlowY = height * 0.65 + mouseDy * 0.10;
        const skyGlowR = Math.max(width * 0.60, 520);
        const skyGlow = ctx.createRadialGradient(
          skyGlowX, skyGlowY, 30,
          skyGlowX, skyGlowY, skyGlowR
        );
        skyGlow.addColorStop(0, `rgba(14, 165, 233, ${0.16 * glowFactor})`);
        skyGlow.addColorStop(0.45, `rgba(37, 99, 235, ${0.08 * glowFactor})`);
        skyGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = skyGlow;
        ctx.fillRect(0, 0, width, height);

        // 2.2 Pintado de Capa Lejana Difuminada (Bokeh atmosférico suave)
        ctx.save();
        ctx.globalAlpha = 0.55 * cityAlpha;
        ctx.drawImage(blurredFarCanvas, mouseDx * 0.10, mouseDy * 0.05 + cityRiseY - (scrollProgress * 15), width, height + 60);
        ctx.restore();

        // 2.3 Pintado de Capa Cercana Difuminada (Bokeh óptico de 3.5px que no interfiere con la lectura)
        ctx.save();
        ctx.globalAlpha = 0.75 * cityAlpha;
        ctx.drawImage(blurredNearCanvas, mouseDx * 0.22, mouseDy * 0.10 + cityRiseY - (scrollProgress * 26), width, height + 60);
        ctx.restore();

        // 2.4 Silueta de Parque y Árboles Difuminada
        ctx.save();
        ctx.globalAlpha = 0.85 * cityAlpha;
        ctx.drawImage(blurredParkCanvas, mouseDx * 0.35, mouseDy * 0.15 + cityRiseY - (scrollProgress * 36), width, height + 80);
        ctx.restore();

        // 2.5 Resplandor de Horizonte Urbano Azul Profundo en la base
        const turfGlowX = width * 0.50 + mouseDx * 0.15;
        const turfGlowY = height * 0.91 - (scrollProgress * 40);
        const turfGlowR = Math.max(width * 0.55, 480);
        const turfGlow = ctx.createRadialGradient(
          turfGlowX, turfGlowY, 20,
          turfGlowX, turfGlowY, turfGlowR
        );
        turfGlow.addColorStop(0, `rgba(14, 165, 233, ${0.18 * glowFactor})`);
        turfGlow.addColorStop(0.40, `rgba(37, 99, 235, ${0.08 * glowFactor})`);
        turfGlow.addColorStop(0.75, `rgba(30, 58, 138, ${0.02 * glowFactor})`);
        turfGlow.addColorStop(1, 'rgba(7, 11, 20, 0)');
        ctx.fillStyle = turfGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Viñeta Cenital Suave (Preserva la pureza del firmamento estrellado en la bóveda superior)
      const zenithVignette = ctx.createLinearGradient(0, 0, 0, height * 0.38);
      zenithVignette.addColorStop(0, 'rgba(7, 11, 20, 0.85)');
      zenithVignette.addColorStop(0.60, 'rgba(7, 11, 20, 0.35)');
      zenithVignette.addColorStop(1, 'rgba(7, 11, 20, 0)');
      ctx.fillStyle = zenithVignette;
      ctx.fillRect(0, 0, width, height);

      // Bucle de animación continuo para el titileo estelar orgánico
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
