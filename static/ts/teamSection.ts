import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isMobilePerformanceTarget, updateMobilePinAnchoring, removeMobilePinAnchoring } from './mobilePerformance';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lightweight monochrome particle-wave canvas and staggered GSAP reveals
 * for the Meet Our Team section.
 */
export function initTeamSection(): void {
  const section = document.querySelector<HTMLElement>('.team-section');
  if (!section) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = isMobilePerformanceTarget();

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

  // On mobile, vertical scrolling drives a pinned, full-width card track.
  // Reduced-motion and no-JavaScript visitors retain the vertical card flow.
  const carousel = section.querySelector<HTMLElement>('.team-carousel');
  const track = carousel?.querySelector<HTMLElement>('.team-grid');
  const members = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-team-card]')) : [];
  if (carousel && track && members.length > 1) {
    const mobileCarouselMedia = gsap.matchMedia();
    const setupMobileCarousel = (): (() => void) | void => {
      // Keep short-screen fallback stable while browser chrome expands/collapses.
      if (window.innerHeight < 640) return;
      carousel.classList.add('is-pinned-carousel');
      const updateNavClearance = (): number => {
        const nav = document.querySelector<HTMLElement>('.masthead');
        const clearance = Math.max(80, Math.ceil((nav?.getBoundingClientRect().bottom || 76) + 4));
        carousel.style.setProperty('--team-nav-clearance', `${clearance}px`);
        if (carousel.parentElement?.classList.contains('pin-spacer')) carousel.parentElement.style.setProperty('--team-nav-clearance', `${clearance}px`);
        return clearance;
      };
      updateNavClearance();
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - carousel.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: carousel,
          start: () => `top ${updateNavClearance()}px`,
          end: () => `+=${window.innerHeight * (members.length - 1)}`,
          pin: true,
          scrub: true,
          onToggle: updateMobilePinAnchoring,
          onRefresh: () => { if (carousel.parentElement?.classList.contains('pin-spacer')) carousel.parentElement.classList.add('mobile-team-viewport-pin'); updateNavClearance(); },
          invalidateOnRefresh: true,
        },
      });
      return () => {
        removeMobilePinAnchoring(tween.scrollTrigger);
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, {clearProps: 'transform'});
        carousel.style.removeProperty('--team-nav-clearance');
        carousel.classList.remove('is-pinned-carousel');
      };
    };
    for (const orientation of ['portrait', 'landscape']) {
      mobileCarouselMedia.add(`(max-width: 760px) and (orientation: ${orientation}) and (prefers-reduced-motion: no-preference)`, setupMobileCarousel);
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
