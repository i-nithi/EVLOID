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
