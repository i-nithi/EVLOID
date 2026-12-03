/** Rendering budget for the touch-sized layouts, leaving desktop untouched. */
export const isMobilePerformanceTarget = (): boolean => matchMedia('(max-width: 900px) and (pointer: coarse)').matches;

// Prevent the browser from compensating for resized pin spacers while a mobile
// panel is fixed; outside pinned scenes native scroll anchoring remains active.
const activeMobilePins = new Set<object>();
export function updateMobilePinAnchoring(pin: {isActive: boolean}): void {
  if (!isMobilePerformanceTarget()) return;
  if (pin.isActive) activeMobilePins.add(pin); else activeMobilePins.delete(pin);
  document.documentElement.classList.toggle('mobile-pin-active', activeMobilePins.size > 0);
}
export function removeMobilePinAnchoring(pin: object | undefined): void {
  if (!pin) return;
  activeMobilePins.delete(pin);
  document.documentElement.classList.toggle('mobile-pin-active', activeMobilePins.size > 0);
}

/** Lower resolution only after sustained slow rendered frames; never starts its own loop. */
export function adaptiveMobilePixelRatio(apply: (ratio: number) => void): (time: number) => void {
  let ratio = Math.min(window.devicePixelRatio || 1, 1);
  let previous = 0, slow = 0, samples = 0;
  apply(ratio);
  return (time: number): void => {
    const elapsed = time - previous;
    previous = time;
    if (elapsed <= 0 || elapsed > 200) { slow = 0; samples = 0; return; }
    samples++;
    if (elapsed > 28) slow++;
    if (samples >= 45) {
      if (slow / samples > .6 && ratio > .75) { ratio = .75; apply(ratio); }
      samples = 0; slow = 0;
    }
  };
}

/** Start model scenes shortly before their panel enters the viewport. */
export function initNearViewport(selector: string, init: () => void, rootMargin?: string): void {
  const panel = document.querySelector<HTMLElement>(selector);
  if (!panel || !('IntersectionObserver' in window)) { init(); return; }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    init();
  }, { rootMargin: rootMargin ?? (isMobilePerformanceTarget() ? '100% 100%' : '75% 0px') });
  observer.observe(panel);
}

/** Check whether a WebGL rendering context can be created without logging Three.js console errors. */
let cachedWebGLResult: boolean | null = null;
export function hasWebGLContext(canvas?: HTMLCanvasElement): boolean {
  if (cachedWebGLResult !== null) return cachedWebGLResult;
  try {
    const target = canvas ?? document.createElement('canvas');
    const gl = target.getContext('webgl2') || target.getContext('webgl');
    cachedWebGLResult = Boolean(gl);
    return cachedWebGLResult;
  } catch {
    cachedWebGLResult = false;
    return false;
  }
}

export type GlobeTier = 'webgl' | 'canvas2d' | 'static';
let cachedGlobeTier: GlobeTier | null = null;

/** Select adaptive globe rendering tier from genuine device capabilities and user motion preference. */
export function detectGlobeTier(canvas?: HTMLCanvasElement): GlobeTier {
  if (cachedGlobeTier !== null) return cachedGlobeTier;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cachedGlobeTier = 'static';
    return cachedGlobeTier;
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  if ((nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)) {
    cachedGlobeTier = 'canvas2d';
    return cachedGlobeTier;
  }
  try {
    const target = canvas ?? document.createElement('canvas');
    const gl = (target.getContext('webgl2') || target.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) {
      cachedWebGLResult = false;
      cachedGlobeTier = 'canvas2d';
      return cachedGlobeTier;
    }
    cachedWebGLResult = true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
    if (/swiftshader|llvmpipe|software|mesa offscreen/i.test(renderer)) {
      cachedGlobeTier = 'canvas2d';
      return cachedGlobeTier;
    }
    cachedGlobeTier = 'webgl';
    return cachedGlobeTier;
  } catch {
    cachedWebGLResult = false;
    cachedGlobeTier = 'canvas2d';
    return cachedGlobeTier;
  }
}
