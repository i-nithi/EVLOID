import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isMobilePerformanceTarget } from './mobilePerformance';

gsap.registerPlugin(ScrollTrigger);

/** In-flow, touch-first carousel for contributor cards on phones only. */
function initMobileTeamCarousel(section: HTMLElement): void {
  const media = matchMedia('(max-width: 760px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let cleanup: (() => void) | undefined;

  const setup = (): void => {
    cleanup?.();
    cleanup = undefined;
    if (!media.matches) return;

    const carousel = section.querySelector<HTMLElement>('.team-carousel');
    const track = carousel?.querySelector<HTMLElement>('.team-grid');
    const cards = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-team-card]')) : [];
    const previous = carousel?.querySelector<HTMLButtonElement>('[data-team-carousel-prev]');
    const next = carousel?.querySelector<HTMLButtonElement>('[data-team-carousel-next]');
    const pagination = carousel?.querySelector<HTMLElement>('[data-team-carousel-pagination]');
    if (!carousel || !track || cards.length < 2 || !previous || !next || !pagination) return;

    let active = 0;
    let visible = false;
    let interacting = false;
    let timer = 0;
    let touchStartX: number | null = null;
    const dots = cards.map((card, index) => {
      const button = document.createElement('button');
      const name = card.querySelector<HTMLElement>('.team-card__name')?.textContent?.trim() || `Team member ${index + 1}`;
      button.type = 'button';
      button.setAttribute('aria-label', `Show ${name}`);
      button.addEventListener('click', () => go(index, true));
      pagination.append(button);
      return button;
    });

    const stopAutoplay = (): void => { window.clearTimeout(timer); timer = 0; };
    const scheduleAutoplay = (): void => {
      stopAutoplay();
      if (!visible || interacting || reducedMotion.matches) return;
      timer = window.setTimeout(() => go((active + 1) % cards.length), 5000);
    };
    const render = (): void => {
      track.style.transform = `translate3d(${-active * carousel.clientWidth}px, 0, 0)`;
      cards.forEach((card, index) => {
        const inactive = index !== active;
        card.setAttribute('aria-hidden', String(inactive));
        card.inert = inactive;
      });
      dots.forEach((dot, index) => {
        if (index === active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };
    const go = (index: number, manual = false): void => {
      active = (index + cards.length) % cards.length;
      render();
      if (manual) interacting = false;
      scheduleAutoplay();
    };
    const beginInteraction = (): void => { interacting = true; stopAutoplay(); };
    const endInteraction = (): void => { interacting = false; scheduleAutoplay(); };
    const onPrevious = (): void => go(active - 1, true);
    const onNext = (): void => go(active + 1, true);
    const onPointerDown = (event: PointerEvent): void => { if (event.pointerType === 'touch') { touchStartX = event.clientX; beginInteraction(); } };
    const onPointerUp = (event: PointerEvent): void => {
      if (touchStartX === null) return;
      const delta = event.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 42) go(active + (delta < 0 ? 1 : -1), true);
      else endInteraction();
    };
    const onPointerCancel = (): void => { touchStartX = null; endInteraction(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) scheduleAutoplay(); else stopAutoplay();
    }, {threshold: 0.2});
    const resizeObserver = new ResizeObserver(render);
    const onVisibilityChange = (): void => { if (document.hidden) stopAutoplay(); else scheduleAutoplay(); };

    previous.addEventListener('click', onPrevious);
    next.addEventListener('click', onNext);
    carousel.addEventListener('pointerdown', onPointerDown, {passive: true});
    carousel.addEventListener('pointerup', onPointerUp, {passive: true});
    carousel.addEventListener('pointercancel', onPointerCancel, {passive: true});
    document.addEventListener('visibilitychange', onVisibilityChange);
    observer.observe(carousel);
    resizeObserver.observe(carousel);
    render();

    cleanup = () => {
      stopAutoplay();
      observer.disconnect();
      resizeObserver.disconnect();
      previous.removeEventListener('click', onPrevious);
      next.removeEventListener('click', onNext);
      carousel.removeEventListener('pointerdown', onPointerDown);
      carousel.removeEventListener('pointerup', onPointerUp);
      carousel.removeEventListener('pointercancel', onPointerCancel);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      dots.forEach(dot => dot.remove());
      cards.forEach(card => { card.removeAttribute('aria-hidden'); card.inert = false; });
      track.style.removeProperty('transform');
    };
  };

  media.addEventListener('change', setup);
  reducedMotion.addEventListener('change', setup);
  setup();
}

/**
 * Lightweight monochrome particle-wave canvas and staggered GSAP reveals
 * for the Meet Our Team section.
 */
export function initTeamSection(): void {
  const section = document.querySelector<HTMLElement>('.team-section');
  if (!section) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = isMobilePerformanceTarget();
  initMobileTeamCarousel(section);

  // GSAP Entrance Animations
  if (!reduced) {
    const header = section.querySelector<HTMLElement>('[data-team-reveal]');
    const lead = section.querySelector<HTMLElement>('[data-team-lead]');
    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-team-card]'));

    if (header) {
      gsap.from(header, {
        opacity: 0,
        y: 22,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: header,
          start: 'top 86%',
          once: true,
        },
      });
    }

    if (lead) {
      gsap.from(lead, {
        opacity: 0,
        y: 36,
        scale: 0.985,
        duration: 0.92,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: lead,
          start: 'top 84%',
          once: true,
        },
      });
    }

    if (cards.length && !matchMedia('(max-width: 760px)').matches) {
      gsap.from(cards, {
        opacity: 0,
        y: 28,
        duration: 0.75,
        stagger: 0.14,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cards[0],
          start: 'top 86%',
          once: true,
        },
      });
    }
  }

  // Subtle Particle-Wave Background
  const canvas = section.querySelector<HTMLCanvasElement>('#team-wave-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const cols = mobile ? 20 : 32;
  const rows = mobile ? 10 : 14;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let visible = false;
  let frame = 0;
  let last = 0;
  let phase = 0;

  const resize = (): void => {
    const rect = section.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduced) drawFrame(0);
  };

  const drawFrame = (t: number): void => {
    ctx.clearRect(0, 0, width, height);

    const horizonY = height * 0.16;
    const spanY = height * 0.78;

    for (let r = 0; r < rows; r += 1) {
      const v = r / Math.max(1, rows - 1);
      const perspective = 0.48 + v * 0.62;
      const baseY = horizonY + Math.pow(v, 1.08) * spanY;
      const rowAlpha = Math.sin(v * Math.PI) * 0.28 + 0.04;

      for (let c = 0; c < cols; c += 1) {
        const u = c / Math.max(1, cols - 1);
        const spreadX = (u - 0.5) * width * (0.88 + v * 0.28) + width * 0.5;
        const wave1 = Math.sin(u * 5.2 + t * 0.65 + v * 2.4);
        const wave2 = Math.cos(u * 3.1 - t * 0.48 + v * 4.1);
        const yOffset = (wave1 * 16 + wave2 * 9) * perspective;
        const py = baseY + yOffset;

        const crest = Math.max(0, (wave1 + wave2) * 0.25 + 0.5);
        const alpha = rowAlpha * (0.45 + crest * 0.75);
        const radius = (0.85 + crest * 0.95) * perspective;

        ctx.fillStyle = `rgba(232, 236, 242, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(spreadX, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const tick = (now: number): void => {
    frame = 0;
    if (!visible || document.hidden || reduced) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    phase += dt;
    drawFrame(phase);
    frame = requestAnimationFrame(tick);
  };

  const requestTick = (): void => {
    if (!frame && visible && !document.hidden && !reduced) {
      frame = requestAnimationFrame(tick);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) {
        last = 0;
        if (reduced) drawFrame(0);
        else requestTick();
      } else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    },
    { threshold: 0 },
  );
  observer.observe(section);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(section);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && visible && !reduced) {
      last = 0;
      requestTick();
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  });

  resize();
}
