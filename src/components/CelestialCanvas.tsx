import { useEffect, useRef } from 'react';

export interface CelestialHandle {
  launchFireworks: (count?: number, originX?: number, originY?: number) => void;
  launchLantern: (xRatio?: number) => void;
  burstPetals: (count?: number, originX?: number, originY?: number) => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  speed: number;
  phase: number;
}

interface Cloud {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface Lantern {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  phase: number;
  color: string;
  alpha: number;
  burst: boolean;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface Crater {
  dx: number;
  dy: number;
  r: number;
  a: number;
}

const MOON_CRATERS: Crater[] = [
  { dx: -0.26, dy: -0.18, r: 0.22, a: 0.14 },
  { dx: 0.22, dy: -0.24, r: 0.18, a: 0.11 },
  { dx: -0.05, dy: 0.12, r: 0.28, a: 0.12 },
  { dx: 0.31, dy: 0.18, r: 0.15, a: 0.1 },
  { dx: -0.34, dy: 0.26, r: 0.12, a: 0.1 },
  { dx: 0.08, dy: -0.38, r: 0.09, a: 0.09 },
  { dx: -0.12, dy: -0.02, r: 0.07, a: 0.13 },
  { dx: 0.16, dy: 0.02, r: 0.06, a: 0.12 },
];

const FIREWORK_COLORS = ['#F2D89B', '#D4AF63', '#FBF7EF', '#E7B4A7', '#79B69E'];
const PETAL_COLORS = ['#FBF7EF', '#F6E8CC', '#F2D89B', '#E9C5BA'];

interface CelestialCanvasProps {
  onReady?: (handle: CelestialHandle) => void;
  moonScale?: number;
}

export function CelestialCanvas({ onReady, moonScale = 1 }: CelestialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const moonScaleRef = useRef(moonScale);
  moonScaleRef.current = moonScale;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    // Offscreen caches so we do not rebuild ~20 radial gradients every animation frame
    const moonCache = document.createElement('canvas');
    let moonCacheScale = 0;
    let moonCacheRadius = 0;
    const lanternSprite = document.createElement('canvas');
    lanternSprite.width = 64;
    lanternSprite.height = 64;
    const lsCtx = lanternSprite.getContext('2d');
    if (lsCtx) {
      const lg = lsCtx.createRadialGradient(32, 32, 1, 32, 32, 32);
      lg.addColorStop(0, 'rgba(255, 244, 210, 1)');
      lg.addColorStop(0.32, 'rgba(212, 175, 99, 0.45)');
      lg.addColorStop(1, 'rgba(212, 175, 99, 0)');
      lsCtx.fillStyle = lg;
      lsCtx.fillRect(0, 0, 64, 64);
    }
    let skyGlowCache: CanvasGradient | null = null;

    const rebuildMoonCache = (baseR: number) => {
      moonCacheScale = moonScaleRef.current;
      moonCacheRadius = baseR;
      const haloR = baseR * 3.6;
      const size = Math.ceil(haloR * 2);
      moonCache.width = size;
      moonCache.height = size;
      const mctx = moonCache.getContext('2d');
      if (!mctx) return;
      const mx = haloR;
      const my = haloR;

      const halo = mctx.createRadialGradient(mx, my, baseR * 0.65, mx, my, haloR);
      halo.addColorStop(0, 'rgba(242, 216, 155, 0.28)');
      halo.addColorStop(0.32, 'rgba(212, 175, 99, 0.12)');
      halo.addColorStop(0.68, 'rgba(15, 55, 42, 0.06)');
      halo.addColorStop(1, 'rgba(6, 17, 14, 0)');
      mctx.fillStyle = halo;
      mctx.beginPath();
      mctx.arc(mx, my, haloR, 0, Math.PI * 2);
      mctx.fill();

      mctx.save();
      mctx.beginPath();
      mctx.arc(mx, my, baseR, 0, Math.PI * 2);
      mctx.clip();

      const body = mctx.createRadialGradient(
        mx - baseR * 0.28,
        my - baseR * 0.28,
        baseR * 0.1,
        mx,
        my,
        baseR * 1.1
      );
      body.addColorStop(0, '#FFFDF6');
      body.addColorStop(0.42, '#F7EBD0');
      body.addColorStop(0.76, '#DFC896');
      body.addColorStop(1, '#9A8258');
      mctx.fillStyle = body;
      mctx.fillRect(mx - baseR, my - baseR, baseR * 2, baseR * 2);

      for (const c of MOON_CRATERS) {
        const cx = mx + c.dx * baseR;
        const cy = my + c.dy * baseR;
        const cr = c.r * baseR;
        const grad = mctx.createRadialGradient(cx - cr * 0.15, cy - cr * 0.15, cr * 0.1, cx, cy, cr);
        grad.addColorStop(0, `rgba(130, 108, 72, ${c.a})`);
        grad.addColorStop(0.75, `rgba(110, 92, 62, ${c.a * 0.55})`);
        grad.addColorStop(1, 'rgba(110, 92, 62, 0)');
        mctx.fillStyle = grad;
        mctx.beginPath();
        mctx.arc(cx, cy, cr, 0, Math.PI * 2);
        mctx.fill();
      }

      const shadow = mctx.createRadialGradient(
        mx - baseR * 0.35,
        my - baseR * 0.32,
        baseR * 0.72,
        mx,
        my,
        baseR * 1.12
      );
      shadow.addColorStop(0, 'rgba(6, 17, 14, 0)');
      shadow.addColorStop(0.82, 'rgba(10, 24, 19, 0.12)');
      shadow.addColorStop(1, 'rgba(6, 17, 14, 0.42)');
      mctx.fillStyle = shadow;
      mctx.fillRect(mx - baseR, my - baseR, baseR * 2, baseR * 2);
      mctx.restore();
    };

    const stars: Star[] = [];
    const clouds: Cloud[] = [];
    const shootingStars: ShootingStar[] = [];
    const lanterns: Lantern[] = [];
    const petals: Petal[] = [];
    const sparks: FireworkParticle[] = [];

    const initScene = () => {
      stars.length = 0;
      const starCount = Math.min(95, Math.floor((width * height) / 14000));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.85,
          r: 0.5 + Math.random() * 1.45,
          baseAlpha: 0.22 + Math.random() * 0.62,
          speed: 0.4 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
        });
      }

      clouds.length = 0;
      for (let i = 0; i < 4; i++) {
        clouds.push({
          x: Math.random() * width,
          y: height * (0.06 + Math.random() * 0.34),
          w: width * (0.28 + Math.random() * 0.24),
          h: 48 + Math.random() * 68,
          vx: 4 + Math.random() * 6,
          alpha: 0.03 + Math.random() * 0.03,
        });
      }

      lanterns.length = 0;
      for (let i = 0; i < (prefersReduced ? 3 : 8); i++) {
        lanterns.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 8,
          vy: -(12 + Math.random() * 14),
          size: 4 + Math.random() * 4.5,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.55 + Math.random() * 0.35,
          life: Math.random() * 30,
          maxLife: 36,
        });
      }

      petals.length = 0;
      for (let i = 0; i < (prefersReduced ? 6 : 16); i++) {
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: -8 + Math.random() * 16,
          vy: 14 + Math.random() * 18,
          size: 3.5 + Math.random() * 4.2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 1.1,
          phase: Math.random() * Math.PI * 2,
          color: PETAL_COLORS[i % PETAL_COLORS.length],
          alpha: 0.32 + Math.random() * 0.38,
          burst: false,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      skyGlowCache = ctx.createRadialGradient(
        width * 0.5,
        0,
        0,
        width * 0.5,
        0,
        Math.max(width, height) * 0.85
      );
      skyGlowCache.addColorStop(0, 'rgba(22, 54, 43, 0.48)');
      skyGlowCache.addColorStop(0.48, 'rgba(10, 26, 21, 0.22)');
      skyGlowCache.addColorStop(1, 'rgba(6, 17, 14, 0)');
      const baseR = Math.max(46, Math.min(width, height) * 0.088) * moonScaleRef.current;
      rebuildMoonCache(baseR);
      initScene();
    };

    resize();

    const spawnFirework = (originX?: number, originY?: number) => {
      if (prefersReduced) return;
      const cx = originX ?? width * (0.2 + Math.random() * 0.6);
      const cy = originY ?? height * (0.14 + Math.random() * 0.34);
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const secondary = '#FBF7EF';
      const count = 36;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = 42 + Math.random() * 110;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 1.35 + Math.random() * 0.75,
          size: 1.1 + Math.random() * 1.9,
          color: i % 3 === 0 ? secondary : color,
        });
      }
      if (sparks.length > 320) {
        sparks.splice(0, sparks.length - 320);
      }
    };

    const launchLantern = (xRatio?: number) => {
      lanterns.push({
        x: width * (xRatio ?? 0.25 + Math.random() * 0.5),
        y: height + 20,
        vx: (Math.random() - 0.5) * 14,
        vy: -(36 + Math.random() * 18),
        size: 6.5 + Math.random() * 3.5,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.96,
        life: 0,
        maxLife: 24,
      });
      if (lanterns.length > 28) lanterns.shift();
    };

    const burstPetals = (count = 24, originX?: number, originY?: number) => {
      if (prefersReduced) return;
      const ox = originX ?? width * 0.5;
      const oy = originY ?? height * 0.45;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 45 + Math.random() * 135;
        petals.push({
          x: ox + (Math.random() - 0.5) * 40,
          y: oy + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 45,
          size: 4.5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 3,
          phase: Math.random() * Math.PI * 2,
          color: PETAL_COLORS[i % PETAL_COLORS.length],
          alpha: 0.85,
          burst: true,
        });
      }
      if (petals.length > 70) petals.splice(16, petals.length - 70);
    };

    const handle: CelestialHandle = {
      launchFireworks: (count = 3, ox, oy) => {
        for (let i = 0; i < count; i++) {
          const id = window.setTimeout(() => {
            spawnFirework(
              ox !== undefined ? ox + (Math.random() - 0.5) * 180 : undefined,
              oy !== undefined ? oy + (Math.random() - 0.5) * 110 : undefined
            );
          }, i * 280);
          pendingTimeouts.push(id);
        }
      },
      launchLantern,
      burstPetals,
    };

    const pendingTimeouts: number[] = [];
    onReady?.(handle);

    // Gentle welcome firework on mount
    if (!prefersReduced) {
      pendingTimeouts.push(
        window.setTimeout(() => {
          spawnFirework(width * 0.3, height * 0.24);
        }, 700)
      );
      pendingTimeouts.push(
        window.setTimeout(() => {
          spawnFirework(width * 0.72, height * 0.2);
        }, 1250)
      );
    }

    const drawMoon = () => {
      const baseR = Math.max(46, Math.min(width, height) * 0.088) * moonScaleRef.current;
      if (Math.abs(moonScaleRef.current - moonCacheScale) > 0.01 || Math.abs(baseR - moonCacheRadius) > 2) {
        rebuildMoonCache(baseR);
      }
      const mx = width < 768 ? width * 0.78 : width * 0.5;
      const my = width < 768 ? Math.max(92, baseR * 1.45) : Math.max(108, baseR * 1.38);
      const half = moonCache.width / 2;
      ctx.drawImage(moonCache, mx - half, my - half);
    };

    const drawFrame = (t: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      if (skyGlowCache) {
        ctx.fillStyle = skyGlowCache;
        ctx.fillRect(0, 0, width, height);
      }

      // Stars
      for (const s of stars) {
        const twinkle = prefersReduced ? 1 : 0.65 + 0.35 * Math.sin(t * s.speed + s.phase);
        ctx.fillStyle = `rgba(251, 247, 239, ${s.baseAlpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pre-rendered Moon
      drawMoon();

      // Silky clouds (soft low-alpha ellipses)
      for (const cl of clouds) {
        if (!prefersReduced) {
          cl.x += cl.vx * dt;
          if (cl.x - cl.w > width) cl.x = -cl.w;
        }
        ctx.fillStyle = `rgba(242, 232, 212, ${cl.alpha * 0.65})`;
        ctx.beginPath();
        ctx.ellipse(cl.x, cl.y, cl.w * 0.55, cl.h * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rare shooting stars
      if (!prefersReduced && Math.random() < 0.0025 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * width * 0.65,
          y: Math.random() * height * 0.25,
          vx: 260 + Math.random() * 140,
          vy: 110 + Math.random() * 75,
          life: 0,
          maxLife: 1.05,
        });
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.life += dt;
        ss.x += ss.vx * dt;
        ss.y += ss.vy * dt;
        const p = ss.life / ss.maxLife;
        if (p >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }
        const alpha = Math.sin(p * Math.PI) * 0.72;
        const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 0.26, ss.y - ss.vy * 0.26);
        grad.addColorStop(0, `rgba(251, 247, 239, ${alpha})`);
        grad.addColorStop(1, 'rgba(212, 175, 99, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 0.26, ss.y - ss.vy * 0.26);
        ctx.stroke();
      }

      // Rising golden lanterns (sprite-accelerated glow)
      for (let i = lanterns.length - 1; i >= 0; i--) {
        const l = lanterns[i];
        if (!prefersReduced) {
          l.life += dt;
          l.x += (l.vx + Math.sin(t * 0.9 + l.phase) * 9) * dt;
          l.y += l.vy * dt;
          if (l.y < -40 || l.life > l.maxLife) {
            if (lanterns.length > 9) {
              lanterns.splice(i, 1);
              continue;
            }
            l.y = height + 30;
            l.x = Math.random() * width;
            l.life = 0;
          }
        }
        const glowR = l.size * 3.8;
        ctx.save();
        ctx.globalAlpha = l.alpha;
        ctx.drawImage(lanternSprite, l.x - glowR, l.y - glowR, glowR * 2, glowR * 2);
        ctx.restore();

        // Warm miniature lantern silhouette (cross-browser path)
        const lx = l.x - l.size * 0.52;
        const ly = l.y - l.size * 0.65;
        const lw = l.size * 1.04;
        const lh = l.size * 1.3;
        const lr = Math.min(3, lw / 2, lh / 2);
        ctx.fillStyle = `rgba(255, 246, 218, ${l.alpha})`;
        ctx.beginPath();
        ctx.moveTo(lx + lr, ly);
        ctx.lineTo(lx + lw - lr, ly);
        ctx.quadraticCurveTo(lx + lw, ly, lx + lw, ly + lr);
        ctx.lineTo(lx + lw, ly + lh - lr);
        ctx.quadraticCurveTo(lx + lw, ly + lh, lx + lw - lr, ly + lh);
        ctx.lineTo(lx + lr, ly + lh);
        ctx.quadraticCurveTo(lx, ly + lh, lx, ly + lh - lr);
        ctx.lineTo(lx, ly + lr);
        ctx.quadraticCurveTo(lx, ly, lx + lr, ly);
        ctx.closePath();
        ctx.fill();
      }

      // Delicate jasmine & rose petals
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        if (!prefersReduced) {
          p.x += (p.vx + Math.sin(t * 1.1 + p.phase) * 14) * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;
          if (p.burst) {
            p.vy += 42 * dt;
            p.vx *= 0.985;
            p.alpha -= 0.22 * dt;
            if (p.alpha <= 0.02 || p.y > height + 40) {
              petals.splice(i, 1);
              continue;
            }
          } else if (p.y > height + 30) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Elegant fireworks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.972;
        sp.vy = sp.vy * 0.972 + 28 * dt;
        const remain = 1 - sp.life / sp.maxLife;
        ctx.save();
        ctx.globalAlpha = remain * remain;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (0.4 + remain * 0.7), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let paused = document.hidden;

    const tick = (now: number) => {
      if (paused) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;
      drawFrame(elapsed, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, textarea, select, label, [role="dialog"]')) {
        return;
      }
      spawnFirework(e.clientX, e.clientY);
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('click', handlePointerClick);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('click', handlePointerClick);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      pendingTimeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [onReady]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
