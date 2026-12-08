/* ==========================================================================
   EVLOID — TypeScript Interaction & Motion Layer
   ========================================================================== */

import gsap from "gsap";
import { submitInquiry } from "./contactSubmission";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { initLiquidNav } from "./liquidNav";
import { initTeamSection } from "./teamSection";
import { initMobileLabScroll, initMobileScroll } from "./mobileScroll";
import { initNearViewport, isMobilePerformanceTarget, updateMobilePinAnchoring, removeMobilePinAnchoring } from "./mobilePerformance";
import type { PromiseHeroController } from "./promiseHero";

const onDomReady = (callback: () => void): void => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback, { once: true });
  } else {
    callback();
  }
};

gsap.registerPlugin(ScrollTrigger, SplitText);
// Ignore mobile browser-chrome height changes, but keep desktop refresh behaviour.
const mobileTouchViewport = window.matchMedia('(max-width: 900px)');
const syncMobileResizePolicy = (): void => ScrollTrigger.config({ ignoreMobileResize: mobileTouchViewport.matches, autoRefreshEvents: mobileTouchViewport.matches ? 'visibilitychange,DOMContentLoaded,load' : 'visibilitychange,DOMContentLoaded,load,resize' });
syncMobileResizePolicy();
mobileTouchViewport.addEventListener('change', syncMobileResizePolicy);

interface ContactPayload {
  name: string;
  email: string;
  project_type: string;
  description: string;
}

const PROJECT_DISPLAY_NAMES: Record<string, string> = {
  "rajamanickam-chit-fund": "Rajamanickam Chit Funds",
  "zsi-yogesh": "ZSI Portfolio",
  "kaiforge": "KaiForge",
  "neuroshield": "NeuroShield",
  "mfalmion": "Mfalmion",
};

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let heroSculptureController: PromiseHeroController | null = null;

/** Reveal the actual wrapped lines, updating the split when fonts or width change. */
function initHeroCopyReveal(copy: HTMLElement): void {
  let started = false;
  let split: SplitText;
  split = SplitText.create(copy, {
    type: 'lines',
    mask: 'lines',
    // The paragraph already exposes its own semantic text. SplitText's default
    // auto label is invalid on a native paragraph and made the accessibility
    // tree fail the prohibited-ARIA audit.
    aria: 'none',
    autoSplit: true,
    onSplit(instance) {
      instance.lines.forEach((line) => { if (line.parentElement) line.parentElement.style.overflow = 'hidden'; });
      if (started) {
        gsap.set(instance.lines, { clearProps: 'transform,opacity' });
      } else {
        gsap.set(instance.lines, { yPercent: 100, opacity: 0 });
      }
    },
  });
  const reveal = (): void => {
    if (started) return;
    started = true;
    gsap.to(split.lines, { yPercent: 0, opacity: 1, duration: .8, stagger: .135, ease: 'power3.out', clearProps: 'transform,opacity' });
  };
  if (!('IntersectionObserver' in window)) { reveal(); return; }
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) { observer.disconnect(); reveal(); }
  }, { threshold: .1 });
  observer.observe(copy);
}

/**
 * Coordinates the optional first-visit intro video handoff, WebGL sculpture
 * materialization, staggered masked headline reveal, and scroll exit.
 */
function initHeroAndIntroExperience(): void {
  const root=document.documentElement;
  const splash=document.getElementById('intro-splash');
  const video=document.getElementById('intro-video') as HTMLVideoElement|null;
  const hero=document.getElementById('hero');
  const canvas=document.getElementById('hero-canvas') as HTMLCanvasElement|null;
  if(!hero)return;
  const reduced=prefersReducedMotion();
  let sculpture:PromiseHeroController|null=null;
  // The hero copy is deliberately independent from the decorative WebGL scene.
  // Loading Three.js after the first frame eliminates its parsing/scene-build work
  // from the LCP path without removing the cinematic effect.
  if (canvas) {
    const loadScene = async (): Promise<void> => {
      try {
        const { detectGlobeTier } = await import('./mobilePerformance');
        const tier = detectGlobeTier(canvas);
        if (tier === 'webgl') {
          const { initPromiseHero } = await import('./promiseHero');
          sculpture = initPromiseHero(canvas, hero, reduced);
        } else {
          const { initHeroGlobe2D } = await import('./heroGlobe2d');
          sculpture = initHeroGlobe2D(canvas, hero, reduced || tier === 'static');
        }
        heroSculptureController = sculpture;
        if (played) sculpture.start();
      } catch {
        canvas.style.display = 'none';
        hero.classList.add('promise-webgl-unavailable');
      }
    };
    const scheduleIdle = (window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number }).requestIdleCallback;
    // Let the visible hero copy paint before constructing the decorative globe.
    if (scheduleIdle) scheduleIdle(() => { void loadScene(); }, { timeout: 1800 });
    else window.setTimeout(() => { void loadScene(); }, 1200);
  }
  const stage=hero.querySelector<HTMLElement>('.hero__stage');
  const heroCopy=hero.querySelector<HTMLElement>('.hero__copy');
  // Essential copy and navigation remain visible from the first HTML paint.
  // Only the decorative stage is introduced by the cinematic timeline.
  if(!reduced && stage) gsap.set(stage,{opacity:0});
  let played=false;
  const begin=():void=>{
    if(played)return;played=true;
    if(reduced){root.classList.remove('intro-active');return;}
    const tl=gsap.timeline({defaults:{ease:'power3.out'}});
    if(stage)tl.to(stage,{opacity:1,duration:.85},0);
    tl.call(()=>sculpture?.start(),[],.05);
    if(heroCopy)tl.call(()=>initHeroCopyReveal(heroCopy),[],.1);
  };
  let finished=false,timer=0;
  const finish=async ():Promise<void>=>{
    if(finished)return;finished=true;if(timer)clearTimeout(timer);
    // Do not wait for visual WebGL assets before revealing meaningful content.
    if(!reduced&&splash&&root.classList.contains('intro-active')){
      gsap.to(splash,{opacity:0,duration:.4,ease:'sine.inOut',onComplete:()=>{video?.pause();root.classList.remove('intro-active');splash.style.opacity='';begin();}});
    }else{root.classList.remove('intro-active');begin();}
  };
  if(!reduced&&root.classList.contains('intro-active')&&splash&&video){
    const src=video.dataset.src;if(src&&!video.getAttribute('src'))video.src=src;
    video.muted=true;video.playsInline=true;
    video.addEventListener('ended',()=>{void finish();},{once:true});
    video.addEventListener('error',()=>{void finish();},{once:true});
    video.addEventListener('loadedmetadata',()=>{if(timer)clearTimeout(timer);timer=window.setTimeout(()=>{void finish();},Number.isFinite(video.duration)&&video.duration>0?Math.ceil(video.duration*1000)+1500:8000);},{once:true});
    timer=window.setTimeout(()=>{void finish();},8000);
    const play=video.play();if(play&&typeof play.catch==='function')play.catch(()=>{void finish();});
  }else void finish();
}

/**
 * Refined magnetic attraction on key studio buttons and brand mark.
 */
function initMagneticControls(): void {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
  for (const el of targets) {
    const moveX = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

    el.addEventListener("pointermove", (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
      moveX(offsetX);
      moveY(offsetY);
    });

    el.addEventListener("pointerleave", () => {
      moveX(0);
      moveY(0);
    });
  }
}

function initScrollProgressAndNav(): void {
  const progressBar = document.getElementById("scroll-progress");
  const masthead = document.getElementById("masthead");
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
  const mobileQuality = isMobilePerformanceTarget();

  const updateScrollUI = (): void => {
    if (masthead) {
      masthead.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    if (progressBar && !mobileQuality) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  const pageRoutes: Record<string, string> = {hero: "/", work: "/projects/", services: "/services/", founder: "/team/", contact: "/contact/"};
  if (window.location.pathname !== "/") {
    navLinks.forEach(link => link.classList.toggle("is-active", link.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "")));
  }
  if (window.location.pathname === "/" && sections.length && navLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute("id");
          const route = pageRoutes[id || ""];
          if (route && window.location.pathname !== route) {
            // Reflect the visible homepage section without navigating or adding
            // a browser history entry for every scroll gesture.
            window.history.replaceState(window.history.state, "", route);
          }
          for (const link of navLinks) {
            link.classList.toggle("is-active", link.getAttribute("href") === route);
          }
        }
      },
      { rootMargin: "-42% 0px -48% 0px" },
    );

    for (const section of sections) {
      observer.observe(section);
    }
  }
}

function initScrollReveals(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!targets.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    for (const el of targets) el.classList.add("is-revealed");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
  );

  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      el.classList.add("is-revealed");
    } else {
      observer.observe(el);
    }
  }
}

function initMobileMenu(): void {
  const toggle = document.getElementById("menu-toggle") as HTMLButtonElement | null;
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean): void => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("is-open", open);
    drawer.inert = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  const links = drawer.querySelectorAll<HTMLAnchorElement>("[data-drawer-link]");
  for (const link of links) {
    link.addEventListener("click", () => setOpen(false));
  }

  window.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initInteractiveWorkCards(): void {
  const filterTabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-work-filter]"));
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-work-card]"));
  const inspectButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-inspect-card]"));

  for (const tab of filterTabs) {
    tab.addEventListener("click", () => {
      const selectedGroup = tab.dataset.workFilter || "All";
      for (const btn of filterTabs) {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      }

      for (const card of cards) {
        const matches = selectedGroup === "All" || card.dataset.workGroup === selectedGroup;
        card.hidden = !matches;
      }
    });
  }

  for (const btn of inspectButtons) {
    btn.addEventListener("click", () => {
      const drawerId = btn.getAttribute("aria-controls");
      if (!drawerId) return;
      const drawer = document.getElementById(drawerId);
      const card = btn.closest<HTMLElement>("[data-work-card]");
      if (!drawer) return;

      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
      card?.classList.toggle("is-expanded", !expanded);
      btn.textContent = expanded ? "Inspect Details +" : "Hide Details −";
    });
  }
}

function initSkillsWorkbench(): void {
  const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-skill-filter]"));
  const skillButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-skill-item]"));

  const inspectorCat = document.getElementById("inspector-category");
  const inspectorName = document.getElementById("inspector-name");
  const inspectorFocus = document.getElementById("inspector-focus");
  const inspectorSummary = document.getElementById("inspector-summary");
  const inspectorProjects = document.getElementById("inspector-projects");

  if (!skillButtons.length) return;

  const selectSkill = (button: HTMLButtonElement): void => {
    for (const item of skillButtons) {
      const isTarget = item === button;
      item.classList.toggle("is-selected", isTarget);
      item.setAttribute("aria-selected", String(isTarget));
    }

    if (inspectorCat) inspectorCat.textContent = button.dataset.skillCategory || "";
    if (inspectorName) inspectorName.textContent = button.dataset.skillName || "";
    if (inspectorFocus) inspectorFocus.textContent = button.dataset.skillFocus || "";
    if (inspectorSummary) inspectorSummary.textContent = button.dataset.skillSummary || "";

    if (inspectorProjects) {
      const slugs = (button.dataset.skillProjects || "").split(",").filter(Boolean);
      inspectorProjects.innerHTML = "";
      for (const slug of slugs) {
        const chip = document.createElement("a");
        chip.href = `/projects/#project-${slug}`;
        chip.className = "skill-project-chip";
        chip.textContent = PROJECT_DISPLAY_NAMES[slug] || slug;
        inspectorProjects.appendChild(chip);
      }
    }
  };

  for (const btn of skillButtons) {
    btn.addEventListener("click", () => selectSkill(btn));
    btn.addEventListener("mouseenter", () => selectSkill(btn));
  }

  for (const filterBtn of filterButtons) {
    filterBtn.addEventListener("click", () => {
      const filter = filterBtn.dataset.skillFilter || "all";
      for (const tab of filterButtons) {
        const active = tab === filterBtn;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      }

      let firstVisible: HTMLButtonElement | null = null;
      for (const row of skillButtons) {
        const matches = filter === "all" || row.dataset.skillCategory === filter;
        row.hidden = !matches;
        if (matches && !firstVisible) firstVisible = row;
      }

      const currentSelected = skillButtons.find((b) => b.classList.contains("is-selected") && !b.hidden);
      if (!currentSelected && firstVisible) {
        selectSkill(firstVisible);
      }
    });
  }
}

function initServicesAndContactForm(): void {
  const contact = document.getElementById('contact');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (contact && !reducedMotion) {
    const revealItems = Array.from(contact.querySelectorAll<HTMLElement>('[data-contact-reveal]'));
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target as HTMLElement;
          window.setTimeout(() => item.classList.remove('contact-will-reveal'), (revealItems.indexOf(item) % 3) * 90);
          observer.unobserve(item);
        });
      }, { threshold: .12 });
      revealItems.forEach((item) => { item.classList.add('contact-will-reveal'); observer.observe(item); });
    }
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const button = document.getElementById('contact-submit');
      button?.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .07}px, ${(event.clientY - rect.top - rect.height / 2) * .12}px)`;
      });
      button?.addEventListener('pointerleave', () => { button.style.transform = ''; });
    }
  }
  const serviceMobile = window.matchMedia("(max-width: 640px)");
  const serviceToggles = Array.from(document.querySelectorAll<HTMLButtonElement>(".service-card__toggle"));
  const setServiceExpanded = (toggle: HTMLButtonElement, expanded: boolean): void => {
    toggle.setAttribute("aria-expanded", String(expanded));
    for (const id of (toggle.getAttribute("aria-controls") || "").split(" ")) {
      const detail = document.getElementById(id);
      if (detail) detail.hidden = !expanded;
    }
  };
  const syncServiceCards = (): void => {
    for (const toggle of serviceToggles) {
      toggle.closest(".service-card")?.classList.toggle("service-card--collapsible", serviceMobile.matches);
      setServiceExpanded(toggle, !serviceMobile.matches);
    }
  };
  for (const toggle of serviceToggles) {
    toggle.addEventListener("click", () => {
      const shouldExpand = toggle.getAttribute("aria-expanded") !== "true";
      for (const other of serviceToggles) setServiceExpanded(other, other === toggle && shouldExpand);
    });
  }
  syncServiceCards();
  serviceMobile.addEventListener("change", syncServiceCards);

  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const nameInput = document.getElementById("contact-name") as HTMLInputElement | null;
  const emailInput = document.getElementById("contact-email") as HTMLInputElement | null;
  const serviceOptions = Array.from(document.querySelectorAll<HTMLInputElement>('#contact-form input[name="project_type"]'));
  const descInput = document.getElementById("contact-description") as HTMLTextAreaElement | null;
  const descCount = document.getElementById("description-count");
  const submitBtn = document.getElementById("contact-submit") as HTMLButtonElement | null;
  const statusBanner = document.getElementById("form-status");

  // Preserve the selected package when navigating to the contact page.
  const selectedService = new URLSearchParams(window.location.search).get("service");
  const selectedOption = serviceOptions.find(input => input.value === selectedService);
  if (selectedOption) selectedOption.checked = true;

  // Service tier pre-fill
  const serviceTriggers = document.querySelectorAll<HTMLElement>("[data-select-service]");
  for (const trigger of serviceTriggers) {
    trigger.addEventListener("click", () => {
      const serviceTitle = trigger.dataset.selectService;
      const option = serviceOptions.find((input) => input.value === serviceTitle);
      if (option) option.checked = true;
      if (nameInput) {
        window.setTimeout(() => nameInput.focus(), 350);
      }
    });
  }

  // Copy contact value buttons
  const copyButtons = document.querySelectorAll<HTMLButtonElement>("[data-copy-text]");
  for (const btn of copyButtons) {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyText;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        // Clipboard access unavailable
      }
    });
  }

  if (!form || !nameInput || !emailInput || !serviceOptions.length || !descInput || !submitBtn || !statusBanner) {
    return;
  }

  const updateCounter = (): void => {
    if (descCount) {
      descCount.textContent = `${descInput.value.length} / 2500`;
    }
  };
  updateCounter();
  descInput.addEventListener("input", updateCounter);

  const setFieldError = (field: string, message: string): void => {
    const errEl = document.getElementById(`error-${field}`);
    if (errEl) errEl.textContent = message;
  };

  const clearErrors = (): void => {
    for (const field of ["name", "email", "project_type", "description"]) {
      setFieldError(field, "");
    }
    statusBanner.hidden = true;
    statusBanner.className = "form-status";
    statusBanner.textContent = "";
  };

  const showBanner = (kind: "success" | "error", text: string): void => {
    statusBanner.hidden = false;
    statusBanner.className = `form-status form-status--${kind}`;
    statusBanner.textContent = text;
  };

  const validateClient = (payload: ContactPayload): boolean => {
    let valid = true;
    if (payload.name.length < 2) {
      setFieldError("name", "Please enter at least 2 characters.");
      valid = false;
    }
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(payload.email)) {
      setFieldError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (!payload.project_type) {
      setFieldError("project_type", "Please select a service package.");
      valid = false;
    }
    if (payload.description.length < 15) {
      setFieldError("description", "Please describe your project in at least 15 characters.");
      valid = false;
    }
    return valid;
  };

  let submitting = false;
  const buttonLabel = submitBtn.querySelector<HTMLElement>('span');
  const originalButtonText = buttonLabel?.textContent || 'Send Project Inquiry';
  const botcheck = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
  form.addEventListener("submit", async (event: SubmitEvent) => {
    event.preventDefault();
    if (submitting) return;
    clearErrors();

    const payload: ContactPayload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      project_type: serviceOptions.find((input) => input.checked)?.value.trim() || '',
      description: descInput.value.trim(),
    };

    if (!validateClient(payload)) {
      showBanner("error", "Please fix the highlighted fields before sending.");
      return;
    }

    submitting = true;
    submitBtn.disabled = true;
    form.setAttribute('aria-busy', 'true');
    if (buttonLabel) buttonLabel.textContent = 'Sending...';
    try {
      const key = (window as Window & { EVLOID_WEB3FORMS_KEY?: string }).EVLOID_WEB3FORMS_KEY || '';
      await submitInquiry(key, payload, botcheck?.checked || false);
      form.reset();
      updateCounter();
      showBanner("success", "Every great creation starts somewhere. Yours starts here.");
    } catch {
      showBanner("error", "We couldn't send your inquiry. Please try again or use the contact details above.");
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      form.removeAttribute('aria-busy');
      if (buttonLabel) buttonLabel.textContent = originalButtonText;
    }
  });
}

onDomReady(() => {
  initHeroAndIntroExperience();
  initMagneticControls();
  initScrollProgressAndNav();
  initScrollReveals();
  initMobileMenu();
  initInteractiveWorkCards();
  initNearViewport('#services', initSkillsWorkbench, '35% 0px');
  initNearViewport('.team-section', initTeamSection, '35% 0px');
  initNearViewport('#services', initServicesAndContactForm, '35% 0px');
});

function initProofOfWork(): void {
  const section = document.querySelector<HTMLElement>('.proof');
  const stage = document.querySelector<HTMLElement>('[data-proof-stage]');
  const panel = document.querySelector<HTMLElement>('[data-proof-panel]');
  const exhibition = document.querySelector<HTMLElement>('[data-proof-exhibition]');
  const label = document.querySelector<HTMLElement>('[data-proof-label]');
  if (!section || !stage || !panel || !exhibition || !label) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const hero = document.querySelector<HTMLElement>('#hero');
    section.classList.add('is-cinematic');
    document.body.classList.add('has-spatial-work');
    const heroContent = hero?.querySelector<HTMLElement>('.hero__content');
    const heroStage = hero?.querySelector<HTMLElement>('.hero__stage');
    const heroWordmark = hero?.querySelector<HTMLElement>('.hero__wordmark-mask');
    const heroScroll = hero?.querySelector<HTMLElement>('.hero__scroll');
    const projects = gsap.utils.toArray<HTMLElement>('[data-project]', section);
    const frames = gsap.utils.toArray<HTMLElement>('.proof-frame', section);
    const backgrounds = gsap.utils.toArray<HTMLElement>('.proof-background', section);
    const backgroundLayer = section.querySelector<HTMLElement>('.proof-backgrounds');
    const film = section.querySelector<HTMLElement>('.proof-film');
    const firstLeft = projects[0]?.querySelector<HTMLElement>('.proof-project__left');
    const firstRight = projects[0]?.querySelector<HTMLElement>('.proof-project__right');
    const bottom = section.querySelector<HTMLElement>('.proof-bottom');
    const buttons = gsap.utils.toArray<HTMLButtonElement>('[data-proof-nav]', section);
    const counter = section.querySelector<HTMLElement>('[data-proof-count]');
    const progress = section.querySelector<HTMLElement>('[data-proof-progress]');
    const mobileQuality = isMobilePerformanceTarget();
    let active = -1;
    let frameTravel = window.innerHeight;
    const setActive = (index: number): void => {
      if (index === active) return;
      active = index;
      section.classList.toggle('proof--light-background', projects[index]?.id === 'project-rajamanickam-chit-fund');
      projects.forEach((project, i) => { project.classList.toggle('is-active', i === index); project.inert = i !== index; gsap.set(project, {opacity: i === index ? 1 : 0, y: i === index ? 0 : 12}); });
      buttons.forEach((button, i) => {button.classList.toggle('is-active', i === index); if(i === index) button.setAttribute('aria-current','true'); else button.removeAttribute('aria-current');});
      if(counter) counter.textContent = String(index + 1).padStart(2, '0');
      if(progress) progress.style.width = `${(index + 1) / projects.length * 100}%`;
    };
    // The project frame is centered before its first paint. The master timeline
    // reveals the existing showcase as one full-width surface rises over the hero.
    const positionFrames = (position: number): void => {
      frames.forEach((frame, i) => {
        const delta = i - position;
        const distance = Math.abs(delta);
        const neighboringVisibility = Math.max(0, 1 - distance * .55) * Math.min(1, Math.max(0, 2 - distance));
        gsap.set(frame, {
          xPercent: 0,
          yPercent: -50,
          y: delta * frameTravel * (delta > 0 ? .29 : .38),
          scale: Math.max(.42, 1 - distance * .52),
          opacity: neighboringVisibility,
          zIndex: Math.round(10 - distance * 5),
          ...(mobileQuality ? {} : {filter: `brightness(${Math.max(.54, 1 - distance * .46)}) saturate(${Math.max(.78, 1 - distance * .22)})`}),
        });
      });
    };
    positionFrames(0);
    backgrounds.forEach((bg, i) => gsap.set(bg, {opacity:i===0?1:0}));
    setActive(0);
    // Project navigation begins only after the architectural entry completes.
    const trigger = ScrollTrigger.create({trigger: stage, start:'top top', end: () => `+=${window.innerHeight * (projects.length - 1)}`, pin:true, scrub:true,
      onToggle: updateMobilePinAnchoring,
      onRefresh: () => { frameTravel = window.innerHeight; if (mobileQuality && stage.parentElement?.classList.contains('pin-spacer')) stage.parentElement.classList.add('mobile-full-viewport-pin'); },
      onUpdate(self) {
      const position = self.progress * (projects.length-1);
      const index = Math.min(projects.length-1, Math.round(position));
      setActive(index);
      positionFrames(position);
      backgrounds.forEach((bg,i) => gsap.set(bg,{opacity:Math.max(0,1-Math.abs(i-position))}));
    }});
    buttons.forEach((button,i) => {button.onclick = () => { window.scrollTo({top:trigger.start+(trigger.end-trigger.start)*i/(projects.length-1),behavior:'smooth'}); };});
    let resizeRefresh = 0;
    const refreshSpatialLayout = (): void => {
      window.clearTimeout(resizeRefresh);
      resizeRefresh = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    };
    if (!mobileQuality) window.addEventListener('resize', refreshSpatialLayout);
    ScrollTrigger.refresh();
    return () => {if (!mobileQuality) window.removeEventListener('resize', refreshSpatialLayout); window.clearTimeout(resizeRefresh); removeMobilePinAnchoring(trigger); trigger.kill(); heroSculptureController?.setScrollProgress(0); section.classList.remove('is-cinematic', 'proof--light-background'); document.body.classList.remove('has-spatial-work'); projects.forEach(p=>{p.inert=false;p.classList.remove('is-active');gsap.set(p,{clearProps:'all'});}); buttons.forEach(b=>{b.onclick=null;}); gsap.set([section,panel,exhibition,label,backgroundLayer,film,firstLeft,firstRight,bottom,...frames,...backgrounds,heroContent,heroStage,heroWordmark,heroScroll].filter(Boolean),{clearProps:'all'});};
  });
}
onDomReady(initProofOfWork);

// GSAP can revert the shared work context while orientation-specific pin
// contexts are rebuilt. Restore it only after a real viewport-width change.
let proofLayoutWidth = window.innerWidth;
let proofOrientationTimer = 0;
window.addEventListener('resize', () => {
  if (window.innerWidth === proofLayoutWidth) return;
  proofLayoutWidth = window.innerWidth;
  window.clearTimeout(proofOrientationTimer);
  proofOrientationTimer = window.setTimeout(() => {
    if (window.innerWidth > 900 && !prefersReducedMotion() && !document.querySelector('.proof.is-cinematic')) initProofOfWork();
  }, 200);
}, { passive: true });

function initEngineeringLab(): void {
  const lab = document.querySelector<HTMLElement>('[data-lab]');
  const viewport = lab?.querySelector<HTMLElement>('[data-lab-window]');
  const track = lab?.querySelector<HTMLElement>('[data-lab-track]');
  const progress = lab?.querySelector<HTMLElement>('[data-lab-progress]');
  if (!lab || !viewport || !track || !progress) return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const panels = Array.from(lab.querySelectorAll<HTMLElement>('[data-lab-panel]'));
    const scenes = lab.querySelectorAll<HTMLElement>('.lab-panel--mfalmion .lab-scene, .lab-panel--dsa .lab-scene, .lab-panel--morena .lab-scene');
    const introWords = lab.querySelectorAll<HTMLElement>('.lab-panel--intro .lab-intro__word');
    const indicator = lab.querySelector<HTMLElement>('.lab-progress > span:first-child');
    // The original two-viewport CSS track contained four half-width rooms,
    // while the controller only travelled one viewport. Measure the real
    // track instead so every full-width room has an equal scroll interval.
    const travel = (): number => Math.max(0, track.scrollWidth - viewport.clientWidth);
    const activePanel = (progressValue: number): number => Math.min(panels.length - 1, Math.round(progressValue * (panels.length - 1)));
    const timeline = gsap.timeline({
      defaults: {ease: 'none'},
      scrollTrigger: {
        trigger: viewport,
        start: 'top top',
        end: () => `+=${travel()}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -2,
        onUpdate(self) {
          progress.style.transform = `scaleX(${self.progress})`;
          if (indicator) indicator.textContent = `${String(activePanel(self.progress) + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
        },
      },
    });
    timeline.to(track, {x: () => -travel(), duration: 1}, 0);
    timeline.fromTo(scenes, {x: -24}, {x: 24, duration: 1}, 0);
    if (introWords[0]) timeline.to(introWords[0], {x: -10, duration: 1}, 0);
    if (introWords[1]) timeline.to(introWords[1], {x: 12, duration: 1}, 0);
    if (introWords[2]) timeline.to(introWords[2], {x: -6, duration: 1}, 0);

    const links = Array.from(lab.querySelectorAll<HTMLAnchorElement>('.lab-panel__copy a'));
    const magnetic: Array<{link: HTMLAnchorElement; move: (event: PointerEvent) => void; leave: () => void}> = [];
    if (window.matchMedia('(pointer: fine)').matches) {
      links.forEach(link => {
        const move = (event: PointerEvent): void => {
          const bounds = link.getBoundingClientRect();
          const x = (event.clientX - bounds.left - bounds.width / 2) * .12;
          const y = (event.clientY - bounds.top - bounds.height / 2) * .18;
          gsap.to(link, {x, y, duration: .3, ease: 'power2.out', overwrite: true});
        };
        const leave = (): void => { gsap.to(link, {x: 0, y: 0, duration: .4, ease: 'power2.out', overwrite: true}); };
        link.addEventListener('pointermove', move);
        link.addEventListener('pointerleave', leave);
        magnetic.push({link, move, leave});
      });
    }
    return () => {
      magnetic.forEach(({link, move, leave}) => {link.removeEventListener('pointermove', move); link.removeEventListener('pointerleave', leave);});
      timeline.scrollTrigger?.kill();
      timeline.kill();
      gsap.set([track, ...scenes, ...introWords, ...links], {clearProps: 'transform,clipPath'});
      progress.style.removeProperty('transform');
      if (indicator) indicator.textContent = `01 / ${String(panels.length).padStart(2, '0')}`;
    };
  });
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const intro = lab.querySelector<HTMLElement>('.lab-panel--intro');
    if (!intro) return;
    const words = intro.querySelectorAll<HTMLElement>('.lab-intro__word');
    const eyebrow = intro.querySelector<HTMLElement>('.lab-intro__eyebrow');
    const divider = intro.querySelector<HTMLElement>('.lab-intro__divider');
    const supporting = intro.querySelectorAll<HTMLElement>('.lab-intro__paragraph, .lab-intro__explore');
    const entrance = gsap.timeline({
      scrollTrigger: {trigger: intro, start: 'top 78%', toggleActions: 'play none none reverse'},
      defaults: {ease: 'power3.out'},
    });
    if (eyebrow) entrance.fromTo(eyebrow, {y: 10, opacity: 0}, {y: 0, opacity: 1, duration: .6}, 0);
    if (words[0]) entrance.fromTo(words[0], {yPercent: 110}, {yPercent: 0, duration: .85}, .15);
    if (words[1]) entrance.fromTo(words[1], {x: -14, opacity: 0}, {x: 0, opacity: 1, duration: .7}, .38);
    if (words[2]) entrance.fromTo(words[2], {yPercent: 110}, {yPercent: 0, duration: .9}, .48);
    if (divider) entrance.fromTo(divider, {scaleX: 0}, {scaleX: 1, duration: .65}, .9);
    entrance.fromTo(supporting, {y: 8, opacity: 0}, {y: 0, opacity: 1, duration: .6, stagger: .12}, 1.12);
    return () => {entrance.scrollTrigger?.kill(); entrance.kill(); gsap.set([...words, ...supporting, ...(eyebrow ? [eyebrow] : []), ...(divider ? [divider] : [])], {clearProps: 'transform,opacity'});};
  });
}
onDomReady(() => initNearViewport('[data-lab]', initEngineeringLab, '35% 0px'));
onDomReady(() => initNearViewport('[data-royal-gambit]', () => { void import('./royalGambit').then(({initRoyalGambit}) => initRoyalGambit()); }));
onDomReady(() => initNearViewport('[data-dsa]', () => { void import('./dsaArchitecture').then(({initDsaArchitecture}) => initDsaArchitecture()); }));
onDomReady(initLiquidNav);
onDomReady(() => initNearViewport('[data-morena]', () => { void import('./morena').then(({initMorena}) => initMorena()); }));

onDomReady(() => initMobileScroll(progress => heroSculptureController?.setScrollProgress(progress)));
onDomReady(() => initNearViewport('[data-lab]', initMobileLabScroll, '100% 0px'));

onDomReady(() => initNearViewport('[data-footer-wordmark]', () => { void import('./footerWordmark').then(({initFooterWordmark}) => initFooterWordmark()); }));
onDomReady(() => {
  const launcher = document.querySelector<HTMLButtonElement>('[data-chat-launcher]');
  if (!launcher) return;
  launcher.addEventListener('pointerenter', () => { void import('./chat'); }, { once: true });
  launcher.addEventListener('focus', () => { void import('./chat'); }, { once: true });
  launcher.addEventListener('click', () => {
    void import('./chat').then(({ initChat }) => { initChat(); launcher.click(); });
  }, { once: true });
});
