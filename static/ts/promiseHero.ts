import * as THREE from 'three';
import { createHeroScene } from './heroEther';
import { adaptiveMobilePixelRatio, hasWebGLContext, isMobilePerformanceTarget } from './mobilePerformance';

export interface PromiseHeroController {
  ready: Promise<boolean>;
  start(): void;
  setScrollProgress(value: number): void;
  dispose(): void;
}

/**
 * Initializes the monochrome 3D Globe-to-Website particle hero canvas.
 */
export function initPromiseHero(
  canvas: HTMLCanvasElement,
  hero: HTMLElement,
  reduced: boolean,
): PromiseHeroController {
  if (!hasWebGLContext(canvas)) {
    return { ready: Promise.resolve(false), start() {}, setScrollProgress() {}, dispose() {} };
  }
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  const mobileQuality = isMobilePerformanceTarget();
  const sampleFrame = mobileQuality
    ? adaptiveMobilePixelRatio((ratio) => renderer.setPixelRatio(ratio))
    : null;

  renderer.setClearColor(0x050505, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
  camera.position.set(0, 0, 5.4);
  camera.lookAt(0, 0, 0);

  const heroScene = createHeroScene(scene, reduced, mobileQuality);

  let visible = true;
  let disposed = false;
  let frame = 0;
  let last = 0;

  const requestRender = (): void => {
    if (!frame && !disposed && visible && !document.hidden) {
      frame = requestAnimationFrame(render);
    }
  };

  function render(time: number): void {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    sampleFrame?.(time);

    const delta = last ? Math.min((time - last) / 1000, 0.05) : 0.016;
    last = time;

    heroScene.update(delta);
    renderer.render(scene, camera);

    if (!reduced) {
      requestRender();
    } else {
      last = 0;
    }
  }

  function resize(): void {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    const aspect = w / h;

    if (!mobileQuality) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 700 ? 1.25 : 1.75));
    }
    renderer.setSize(w, h, false);

    camera.aspect = aspect;
    // Pull camera back gently on portrait screens so the browser/globe fit cleanly.
    camera.position.z = aspect < 0.72 ? 6.9 : aspect < 1.05 ? 6.0 : 5.35;
    camera.updateProjectionMatrix();

    heroScene.resize(w, h);
    requestRender();
  }

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) {
        last = 0;
        requestRender();
      } else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    },
    { threshold: 0 },
  );
  observer.observe(hero);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const onVisibility = (): void => {
    if (!document.hidden) {
      last = 0;
      requestRender();
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  const onMove = (event: PointerEvent): void => {
    if (reduced || event.pointerType !== 'mouse') return;
    const b = hero.getBoundingClientRect();
    const nx = ((event.clientX - b.left) / Math.max(1, b.width) - 0.5) * 2;
    const ny = ((event.clientY - b.top) / Math.max(1, b.height) - 0.5) * 2;
    heroScene.setPointer(nx, ny);
    requestRender();
  };

  const onLeave = (): void => {
    heroScene.setPointer(0, 0);
    requestRender();
  };

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
  }

  hero.classList.add('has-promise-webgl');
  resize();

  return {
    ready: Promise.resolve(true),
    start(): void {
      if (!reduced) {
        heroScene.start();
        last = 0;
        requestRender();
      }
    },
    setScrollProgress(value: number): void {
      heroScene.setScrollProgress(value);
      requestRender();
    },
    dispose(): void {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      heroScene.dispose();
      renderer.dispose();
    },
  };
}
