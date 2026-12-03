import type { PromiseHeroController } from './promiseHero';

/**
 * Lightweight Canvas 2D dotted globe (Tier 2 animated / Tier 3 static)
 * used when WebGL is unavailable or software-rendered.
 */
export function initHeroGlobe2D(
  canvas: HTMLCanvasElement,
  hero: HTMLElement,
  reduced: boolean,
): PromiseHeroController {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { ready: Promise.resolve(false), start() {}, setScrollProgress() {}, dispose() {} };
  }

  const N = 260;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: Array<{ x: number; y: number; z: number; accent: boolean }> = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
      accent: i % 19 === 0,
    });
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let running = false;
  let angle = 0.4;
  let scrollProgress = 0;
  let inView = true;

  const resize = (): void => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width || hero.clientWidth || 320);
    height = Math.max(1, rect.height || hero.clientHeight || 320);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };

  const draw = (): void => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const radius = Math.min(width, height) * 0.34;
    const cx = width * 0.5;
    const cy = height * 0.5 - scrollProgress * 40;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const tilt = 0.28;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    for (let i = 0; i < N; i++) {
      const p = points[i];
      const rx = p.x * cosA - p.z * sinA;
      const rz0 = p.x * sinA + p.z * cosA;
      const ry = p.y * cosT - rz0 * sinT;
      const rz = p.y * sinT + rz0 * cosT;
      const depth = (rz + 1) * 0.5;
      const alpha = 0.12 + depth * 0.72;
      const size = 1.0 + depth * 1.4;
      ctx.fillStyle = p.accent
        ? `rgba(255, 201, 0, ${alpha.toFixed(2)})`
        : `rgba(232, 232, 238, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx + rx * radius, cy + ry * radius, size, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const tick = (): void => {
    if (!running || !inView || document.visibilityState !== 'visible') {
      rafId = 0;
      return;
    }
    angle += 0.004;
    draw();
    rafId = requestAnimationFrame(tick);
  };

  const onVisibility = (): void => {
    if (document.visibilityState === 'visible' && running && inView && !reduced && !rafId) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView && running && !reduced && !rafId) {
          rafId = requestAnimationFrame(tick);
        }
      })
    : null;

  resize();
  draw();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  observer?.observe(hero);

  return {
    ready: Promise.resolve(true),
    start(): void {
      running = true;
      draw();
      if (!reduced && !rafId) rafId = requestAnimationFrame(tick);
    },
    setScrollProgress(value: number): void {
      scrollProgress = value;
      if (reduced || !rafId) draw();
    },
    dispose(): void {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
    },
  };
}
