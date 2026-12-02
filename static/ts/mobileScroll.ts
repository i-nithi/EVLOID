import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Mobile pins use CSS sticky; scrolling and momentum remain entirely native. */
export function initMobileScroll(setHeroProgress: (progress: number) => void): void {
  const media = matchMedia('(max-width: 900px) and (prefers-reduced-motion: no-preference)');
  let dispose: (() => void) | undefined;
  let resizeTimer = 0;

  const setup = (): void => {
    dispose?.();
    dispose = undefined;
    if (!media.matches) return;
    const hero = document.querySelector<HTMLElement>('#hero');
    const section = document.querySelector<HTMLElement>('.proof');
    const stage = section?.querySelector<HTMLElement>('[data-proof-stage]');
    const panel = section?.querySelector<HTMLElement>('[data-proof-panel]');
    const label = section?.querySelector<HTMLElement>('[data-proof-label]');
    if (!section || !stage || !panel || !label) return;

    const wrap = (element: HTMLElement, name: string): HTMLElement => {
      const wrapper = document.createElement('div');
      wrapper.className = name;
      element.before(wrapper);
      wrapper.append(element);
      return wrapper;
    };
    const unwrap = (wrapper: HTMLElement, element: HTMLElement): void => { wrapper.before(element); wrapper.remove(); };
    const workWrap = wrap(stage, 'mobile-scroll-work');
    const projects = Array.from(section.querySelectorAll<HTMLElement>('[data-project]'));
    const frames = Array.from(section.querySelectorAll<HTMLElement>('.proof-frame'));
    const backgrounds = Array.from(section.querySelectorAll<HTMLElement>('.proof-background'));
    const buttons = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-proof-nav]'));
    const counter = section.querySelector<HTMLElement>('[data-proof-count]');
    const progressBar = section.querySelector<HTMLElement>('[data-proof-progress]');
    const backgroundLayer = section.querySelector<HTMLElement>('.proof-backgrounds');
    const film = section.querySelector<HTMLElement>('.proof-film');
    const left = projects[0]?.querySelector<HTMLElement>('.proof-project__left');
    const right = projects[0]?.querySelector<HTMLElement>('.proof-project__right');
    const bottom = section.querySelector<HTMLElement>('.proof-bottom');
    const heroContent = hero?.querySelector<HTMLElement>('.hero__content');
    const heroStage = hero?.querySelector<HTMLElement>('.hero__stage');
    const heroWordmark = hero?.querySelector<HTMLElement>('.hero__wordmark-mask');
    const heroScroll = hero?.querySelector<HTMLElement>('.hero__scroll');
    section.classList.add('is-cinematic');
    document.body.classList.add('has-spatial-work');
    workWrap.style.setProperty('--mobile-scroll-pages', String(projects.length));
    // Native anchor navigation is only initiated by an explicit project-control tap.
    const anchors = buttons.map((button, i) => {
      const target = document.createElement('span');
      target.id = `mobile-project-stop-${i}`;
      target.className = 'mobile-project-stop';
      target.style.top = `calc(${i} * 100svh)`;
      workWrap.append(target);
      const link = document.createElement('a');
      link.className = button.className;
      link.innerHTML = button.innerHTML;
      link.href = `#${target.id}`;
      const name = button.getAttribute('aria-label');
      if (name) link.setAttribute('aria-label', name);
      button.replaceWith(link);
      return {button, link, target};
    });

    let active = -1;
    let frame = 0;
    const clamp = (n: number, max: number): number => Math.max(0, Math.min(max, n));
    const render = (): void => {
      frame = 0;
      // Read all geometry before writing transforms, and never alter scroll position.
      const unit = workWrap.clientHeight / projects.length;
      if (!unit) return;
      const workPosition = clamp(-workWrap.getBoundingClientRect().top / unit, projects.length - 1);
      const index = Math.min(projects.length - 1, Math.round(workPosition));
      if (index !== active) {
        active = index;
        section.classList.toggle('proof--light-background', projects[index]?.id === 'project-rajamanickam-chit-fund');
        projects.forEach((project, i) => { project.classList.toggle('is-active', i === index); project.setAttribute('aria-hidden', String(i !== index)); project.inert = i !== index; gsap.set(project,{opacity:i === index ? 1 : 0,y:i === index ? 0 : 12}); });
        anchors.forEach(({link}, i) => { link.classList.toggle('is-active',i === index); if (i === index) link.setAttribute('aria-current','true'); else link.removeAttribute('aria-current'); });
        if (counter) counter.textContent = String(index + 1).padStart(2,'0');
        if (progressBar) progressBar.style.width = `${(index + 1) / projects.length * 100}%`;
      }
      frames.forEach((element,i) => {
        const delta = i - workPosition, distance = Math.abs(delta);
        gsap.set(element,{xPercent:0,yPercent:-50,y:delta * unit * (delta > 0 ? .29 : .38),scale:Math.max(.42,1-distance*.52),opacity:Math.max(0,1-distance*.55)*Math.min(1,Math.max(0,2-distance)),zIndex:Math.round(10-distance*5)});
      });
      backgrounds.forEach((bg,i) => {bg.style.opacity = String(Math.max(0,1-Math.abs(i-workPosition)));});
    };
    const schedule = (): void => { if (!frame) frame = requestAnimationFrame(render); };
    window.addEventListener('scroll', schedule, {passive:true});
    render();
    dispose = () => {
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      setHeroProgress(0);
      anchors.forEach(({button,link,target}) => {link.replaceWith(button); target.remove();});
      projects.forEach(p => {p.inert=false;p.removeAttribute('aria-hidden');p.classList.remove('is-active');gsap.set(p,{clearProps:'all'});});
      gsap.set([section,panel,label,backgroundLayer,film,left,right,bottom,...frames,...backgrounds,heroContent,heroStage,heroWordmark,heroScroll].filter(Boolean),{clearProps:'all'});
      section.classList.remove('is-cinematic','proof--light-background'); document.body.classList.remove('has-spatial-work');
      unwrap(workWrap,stage);
    };
  };
  setup();
  // Rebuild on all viewport changes: mobile browser chrome, rotation, loaded
  // fonts and images can all change the available width or pinned height.
  const refreshLayout = (): void => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => { setup(); ScrollTrigger.refresh(); }, 200);
  };
  window.addEventListener('resize', refreshLayout, {passive:true});
  window.visualViewport?.addEventListener('resize', refreshLayout, {passive:true});
  window.addEventListener('load', refreshLayout, {once:true});
  document.fonts?.addEventListener('loadingdone', refreshLayout);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', refreshLayout);
}

/** A self-contained mobile-only scroll-to-horizontal Lab exhibition. */
export function initMobileLabScroll(): void {
  const media = matchMedia('(max-width: 900px) and (prefers-reduced-motion: no-preference)');
  let dispose: (() => void) | undefined;
  let resizeTimer = 0;

  const setup = (): void => {
    dispose?.();
    dispose = undefined;
    if (!media.matches) return;
    const lab = document.querySelector<HTMLElement>('[data-lab]');
    const viewport = lab?.querySelector<HTMLElement>('[data-lab-window]');
    const track = lab?.querySelector<HTMLElement>('[data-lab-track]');
    const panels = lab ? Array.from(lab.querySelectorAll<HTMLElement>('[data-lab-panel]')) : [];
    const progressBar = lab?.querySelector<HTMLElement>('[data-lab-progress]');
    const indicator = lab?.querySelector<HTMLElement>('.lab-progress > span:first-child');
    if (!lab || !viewport || !track || panels.length < 2) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'mobile-scroll-lab';
    viewport.before(wrapper);
    wrapper.append(viewport);
    lab.classList.add('is-mobile-cinematic');
    track.style.setProperty('--lab-panels', String(panels.length));

    let frame = 0;
    const clamp = (value: number): number => Math.max(0, Math.min(1, value));
    const measure = (): number => {
      const travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      wrapper.style.height = `${viewport.offsetHeight + travel}px`;
      return travel;
    };
    const render = (): void => {
      frame = 0;
      const travel = measure();
      const progress = travel ? clamp(-wrapper.getBoundingClientRect().top / travel) : 0;
      track.style.transform = `translate3d(${-travel * progress}px,0,0)`;
      const room = Math.min(panels.length - 1, Math.round(progress * (panels.length - 1)));
      if (indicator) indicator.textContent = `${String(room + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
      if (progressBar) progressBar.style.transform = `scaleX(${.25 + progress * .75})`;
      lab.classList.toggle('mobile-room-light', room >= 2);
    };
    const schedule = (): void => { if (!frame) frame = requestAnimationFrame(render); };
    window.addEventListener('scroll', schedule, {passive: true});
    render();

    dispose = () => {
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      wrapper.style.removeProperty('height');
      wrapper.before(viewport);
      wrapper.remove();
      track.style.removeProperty('--lab-panels');
      track.style.removeProperty('transform');
      progressBar?.style.removeProperty('transform');
      lab.classList.remove('is-mobile-cinematic', 'mobile-room-light');
      if (indicator) indicator.textContent = '01 / 04';
    };
  };

  setup();
  const refresh = (): void => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(setup, 150);
  };
  window.addEventListener('resize', refresh, {passive: true});
  window.visualViewport?.addEventListener('resize', refresh, {passive: true});
  window.addEventListener('load', refresh, {once: true});
  document.fonts?.addEventListener('loadingdone', refresh);
  media.addEventListener('change', refresh);
}
