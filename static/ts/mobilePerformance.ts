/** Rendering budget for the touch-sized layouts, leaving desktop untouched. */
export const isMobilePerformanceTarget = (): boolean => matchMedia('(max-width: 900px) and (pointer: coarse)').matches;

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

/** Start off-screen model scenes shortly before their panel enters the viewport. */
export function initNearViewport(selector: string, init: () => void): void {
  const panel = document.querySelector<HTMLElement>(selector);
  if (!isMobilePerformanceTarget() || !panel || !('IntersectionObserver' in window)) { init(); return; }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    init();
  }, {rootMargin: '100% 100%'});
  observer.observe(panel);
}
