import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Mobile pins use CSS sticky; scrolling and momentum remain entirely native. */
export function initMobileScroll(setHeroProgress: (progress: number) => void): void {
  const media = matchMedia('(max-width: 900px) and (prefers-reduced-motion: no-preference)');
  let dispose: (() => void) | undefined;
  let resizeTimer = 0;

  const setupStandaloneTeam = (): (() => void) | undefined => {
    const carousel = document.querySelector<HTMLElement>('.team-carousel');
    const track = carousel?.querySelector<HTMLElement>('.team-grid');
    const members = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-team-card]')) : [];
    if (!carousel || !track || members.length < 2 || innerWidth > 760) return;
    const clearance = Math.max(80, Math.ceil((document.querySelector<HTMLElement>('.masthead')?.getBoundingClientRect().bottom || 76) + 4));
    carousel.style.setProperty('--team-nav-clearance', `${clearance}px`);
    carousel.classList.add('is-pinned-carousel');
    const wrapper = document.createElement('div'); wrapper.className = 'mobile-scroll-team';
    wrapper.style.setProperty('--team-nav-clearance', `${clearance}px`);
    carousel.before(wrapper); wrapper.append(carousel);
    let frame = 0;
    const measure = (): {distance: number; scrollDistance: number} => {
      const distance = Math.max(0, track.scrollWidth - carousel.clientWidth);
      wrapper.style.height = `${carousel.offsetHeight + distance}px`;
      return {distance, scrollDistance: Math.max(0, wrapper.offsetHeight - carousel.offsetHeight)};
    };
    const render = (): void => {
      frame = 0;
      const {distance, scrollDistance} = measure();
      if (!scrollDistance) return;
      const progress = Math.max(0, Math.min(1, (clearance - wrapper.getBoundingClientRect().top) / scrollDistance));
      track.style.transform = `translate3d(${-progress * distance}px,0,0)`;
    };
    const schedule = (): void => {if (!frame) frame = requestAnimationFrame(render);};
    window.addEventListener('scroll', schedule, {passive:true}); render();
    return () => {window.removeEventListener('scroll', schedule); cancelAnimationFrame(frame); wrapper.style.removeProperty('height'); wrapper.before(carousel); wrapper.remove(); track.style.removeProperty('transform'); carousel.style.removeProperty('--team-nav-clearance'); carousel.classList.remove('is-pinned-carousel');};
  };

  const setup = (): void => {
    dispose?.();
    dispose = undefined;
    if (!media.matches) return;
    const hero = document.querySelector<HTMLElement>('#hero');
    const section = document.querySelector<HTMLElement>('.proof');
    const stage = section?.querySelector<HTMLElement>('[data-proof-stage]');
    const panel = section?.querySelector<HTMLElement>('[data-proof-panel]');
    const label = section?.querySelector<HTMLElement>('[data-proof-label]');
    const lab = document.querySelector<HTMLElement>('[data-lab]');
    const labWindow = lab?.querySelector<HTMLElement>('[data-lab-window]');
    const labTrack = lab?.querySelector<HTMLElement>('[data-lab-track]');
    if (!section || !stage || !panel || !label || !lab || !labWindow || !labTrack) {
      if (!section && document.querySelector('.team-carousel')) dispose = setupStandaloneTeam();
      return;
    }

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

    const panels = Array.from(lab.querySelectorAll<HTMLElement>('.lab-panel'));
    const labProgress = lab.querySelector<HTMLElement>('[data-lab-progress]');
    const labIndicator = lab.querySelector<HTMLElement>('.lab-progress > span:first-child');
    const labWrap = panels.length > 1 ? wrap(labWindow, 'mobile-scroll-lab') : null;
    if (labWrap) lab.classList.add('is-mobile-cinematic');
    const carousel = document.querySelector<HTMLElement>('.team-carousel');
    const teamTrack = carousel?.querySelector<HTMLElement>('.team-grid');
    const members = teamTrack ? Array.from(teamTrack.querySelectorAll<HTMLElement>('[data-team-card]')) : [];
    let teamWrap: HTMLElement | null = null;
    let clearance = 80;
    if (carousel && teamTrack && members.length > 1 && innerWidth <= 760) {
      clearance = Math.max(80, Math.ceil((document.querySelector<HTMLElement>('.masthead')?.getBoundingClientRect().bottom || 76) + 4));
      carousel.style.setProperty('--team-nav-clearance', `${clearance}px`);
      carousel.classList.add('is-pinned-carousel');
      teamWrap = wrap(carousel, 'mobile-scroll-team');
      teamWrap.style.setProperty('--team-nav-clearance', `${clearance}px`);
    }
    let active = -1;
    let frame = 0;
    const clamp = (n: number, max: number): number => Math.max(0, Math.min(max, n));
    const measureHorizontal = (wrapper: HTMLElement, pinned: HTMLElement, track: HTMLElement): {distance: number; scrollDistance: number} => {
      const distance = Math.max(0, track.scrollWidth - pinned.clientWidth);
      // Sticky space is the pinned frame plus only the measured track travel.
      wrapper.style.height = `${pinned.offsetHeight + distance}px`;
      return {distance, scrollDistance: Math.max(0, wrapper.offsetHeight - pinned.offsetHeight)};
    };
    const render = (): void => {
      frame = 0;
      // Read all geometry before writing transforms, and never alter scroll position.
      const unit = workWrap.clientHeight / projects.length;
      if (!unit) return;
      const workPosition = clamp(-workWrap.getBoundingClientRect().top / unit, projects.length - 1);
      const labGeometry = labWrap ? measureHorizontal(labWrap, labWindow, labTrack) : null;
      const teamGeometry = teamWrap && teamTrack && carousel ? measureHorizontal(teamWrap, carousel, teamTrack) : null;
      const labProgressValue = labGeometry?.scrollDistance ? clamp(-labWrap!.getBoundingClientRect().top / labGeometry.scrollDistance, 1) : 0;
      const teamProgressValue = teamGeometry?.scrollDistance ? clamp((clearance - teamWrap!.getBoundingClientRect().top) / teamGeometry.scrollDistance, 1) : 0;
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
      if (labWrap) {
        labTrack.style.transform = `translate3d(${-(labGeometry?.distance ?? 0) * labProgressValue}px,0,0)`;
        const room = Math.round(labProgressValue * (panels.length - 1));
        if (labIndicator) labIndicator.textContent = `${String(room+1).padStart(2,'0')} / ${String(panels.length).padStart(2,'0')}`;
        lab.classList.toggle('mobile-room-light',room >= 2);
        if (labProgress) labProgress.style.transform = `scaleX(${.25 + labProgressValue * .75})`;
      }
      if (teamWrap && teamTrack) teamTrack.style.transform = `translate3d(${-(teamGeometry?.distance ?? 0) * teamProgressValue}px,0,0)`;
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
      if (labWrap) { labWrap.style.removeProperty('height'); unwrap(labWrap,labWindow); labTrack.style.removeProperty('transform'); labProgress?.style.removeProperty('transform'); lab.classList.remove('is-mobile-cinematic','mobile-room-light'); if (labIndicator) labIndicator.textContent='01 / 02'; }
      if (teamWrap && carousel && teamTrack) {teamWrap.style.removeProperty('height'); unwrap(teamWrap,carousel); teamTrack.style.removeProperty('transform'); carousel.style.removeProperty('--team-nav-clearance'); carousel.classList.remove('is-pinned-carousel');}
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
