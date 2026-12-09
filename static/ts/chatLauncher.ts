/** Select a curated palette from the visual environment behind the fixed launcher. */
export function initChatLauncherTheme(): void {
  const widget = document.querySelector<HTMLElement>('.chat-widget');
  const launcher = widget?.querySelector<HTMLButtonElement>('[data-chat-launcher]');
  if (!widget || !launcher) return;
  const palettes = new Set(['gold', 'silver', 'cyan', 'violet', 'copper', 'graphite']);
  const fallback: Record<string, string> = { services: 'gold', contact: 'gold', team: 'silver', projects: 'silver', labs: 'violet' };
  const heroActions = document.querySelector<HTMLElement>('.hero__actions');
  const abort = new AbortController();
  let timer = 0;
  let frame = 0;

  function update(): void {
    frame = 0;
    const bounds = launcher!.getBoundingClientRect();
    const x = Math.min(innerWidth - 1, Math.max(0, bounds.left + bounds.width / 2));
    const y = Math.min(innerHeight - 1, Math.max(0, bounds.top + bounds.height / 2));
    let section: HTMLElement | null = null;
    for (const element of document.elementsFromPoint(x, y)) {
      if (widget!.contains(element)) continue;
      const candidate = element.closest<HTMLElement>('[data-launcher-theme]');
      if (!candidate) continue;
      const style = getComputedStyle(candidate);
      if (style.visibility === 'hidden' || Number(style.opacity) < .1) continue;
      // Controls can sit above a themed panel; prefer its more specific
      // descendant over the parent section that contains both.
      if (!section || (section !== candidate && section.contains(candidate))) section = candidate;
    }
    const theme = section?.dataset.launcherTheme || fallback[document.body.dataset.page || ''] || 'gold';
    widget!.dataset.launcherTheme = palettes.has(theme) ? theme : 'gold';
    // Test the default position so lifting the launcher does not cause an
    // oscillation as the button moves away from an overlapping control.
    const obstacle = heroActions?.getBoundingClientRect();
    const normalBottom = innerHeight - (innerWidth <= 600 ? 16 : 26);
    const normalLeft = innerWidth - (innerWidth <= 600 ? 16 : 26) - bounds.width;
    const heroOverlap = !!obstacle && obstacle.width > 0 && obstacle.bottom > normalBottom - bounds.height - 8
      && obstacle.top < normalBottom + 8 && obstacle.right > normalLeft - 8 && obstacle.left < innerWidth - 16;
    widget!.toggleAttribute('data-launcher-lift', !!section?.closest('[data-launcher-lift]') || heroOverlap);
  }
  function schedule(): void {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { if (!frame) frame = requestAnimationFrame(update); }, 90);
  }
  const observer = new IntersectionObserver(schedule, { threshold: [0, .05, .5, 1] });
  document.querySelectorAll('[data-launcher-theme]').forEach(element => observer.observe(element));
  window.addEventListener('scroll', schedule, { passive: true, signal: abort.signal });
  window.addEventListener('resize', schedule, { passive: true, signal: abort.signal });
  document.addEventListener('transitionend', schedule, { signal: abort.signal });
  document.addEventListener('visibilitychange', () => {
    widget.classList.toggle('is-document-hidden', document.hidden);
    if (!document.hidden) schedule();
  }, { signal: abort.signal });
  window.addEventListener('pagehide', event => {
    if (event.persisted) return; // Keep observing when restored from the back-forward cache.
    observer.disconnect(); abort.abort(); clearTimeout(timer); cancelAnimationFrame(frame);
  }, { signal: abort.signal });
  window.addEventListener('pageshow', schedule, { signal: abort.signal });
  update();
}
