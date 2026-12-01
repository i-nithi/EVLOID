import gsap from 'gsap';
import {isMobilePerformanceTarget} from './mobilePerformance';

/** Navigation glass stays in HTML so it remains readable and accessible. */
export function initLiquidNav(): void {
  const nav = document.getElementById('masthead');
  const glass = nav?.querySelector<HTMLElement>('.masthead__glass');
  const ripple = nav?.querySelector<HTMLElement>('.masthead__ripple');
  const links = nav?.querySelector<HTMLElement>('.nav-links');
  const droplet = nav?.querySelector<HTMLElement>('.nav-droplet');
  if (!nav || !glass || !ripple || !links || !droplet) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touchMobile = isMobilePerformanceTarget();
  let positioned = false;
  let move: gsap.core.Tween | null = null;
  const updateDroplet = (): void => {
    const active = links.querySelector<HTMLElement>('a.is-active');
    if (!active || !links.offsetWidth) { gsap.set(droplet,{opacity:0}); positioned=false; return; }
    const x = active.offsetLeft, width=active.offsetWidth;
    if (reduced || !positioned) {gsap.set(droplet,{x,width,opacity:1}); positioned=true; return;}
    move?.kill();
    move=gsap.to(droplet,{x,width,opacity:1,duration:.55,ease:'power3.inOut',overwrite:true});
    gsap.fromTo(droplet,{scaleX:1.07},{scaleX:1,duration:.7,ease:'elastic.out(1, .75)',overwrite:'auto'});
  };
  const linkObserver = new MutationObserver(updateDroplet);
  links.querySelectorAll('a').forEach(link => linkObserver.observe(link,{attributes:true,attributeFilter:['class']}));
  new ResizeObserver(updateDroplet).observe(links);
  updateDroplet();

  // Compare the visible area under the island, so a half-screen project only
  // changes contrast once it occupies most of the capsule.
  const lightPanel = document.querySelector<HTMLElement>('.lab-panel--dsa');
  const work = document.querySelector<HTMLElement>('.proof');
  let scheduled = 0, contrastTimer = 0, lastContrast = 0, lastY=scrollY, lastTime=performance.now(), lastVelocity=0;
  const updateContrast = (): void => {
    scheduled=0;
    lastContrast=performance.now();
    const box=nav.getBoundingClientRect(), midY=box.top+box.height/2;
    const rect=lightPanel?.getBoundingClientRect();
    const samples=[.2,.5,.8].map(t=>box.left+box.width*t);
    const within = rect && midY>=rect.top && midY<=rect.bottom ? samples.filter(x=>x>=rect.left && x<=rect.right).length : 0;
    const workRect=work?.getBoundingClientRect();
    const lightWork=Boolean(work?.classList.contains('proof--light-background') && workRect && midY>=workRect.top && midY<=workRect.bottom);
    const lightSamples = samples.filter(x => {
      const elements = document.elementsFromPoint(x, midY);
      for (const element of elements) {
        if (nav.contains(element) || element === nav || element.closest('.mobile-drawer, .glow-cursor-layer, .scroll-progress')) continue;
        const match = getComputedStyle(element).backgroundColor.match(/[\d.]+/g)?.map(Number);
        if (!match || match.length < 3 || (match.length > 3 && match[3] < .8)) continue;
        return .2126*match[0] + .7152*match[1] + .0722*match[2] > 165;
      }
      return false;
    }).length;
    nav.classList.toggle('is-light', within>=2 || lightWork || lightSamples>=2);
  };
  const schedule = (): void => {
    if (scheduled || contrastTimer) return;
    const delay = touchMobile ? Math.max(0, 140 - (performance.now() - lastContrast)) : 0;
    if (delay) contrastTimer = window.setTimeout(() => {contrastTimer=0; scheduled=requestAnimationFrame(updateContrast);}, delay);
    else scheduled=requestAnimationFrame(updateContrast);
  };
  window.addEventListener('resize',()=>{updateDroplet();schedule();},{passive:true});
  window.addEventListener('scroll',()=>{
    schedule();
    if(reduced || touchMobile) return;
    const now=performance.now(), elapsed=Math.max(16,now-lastTime);
    const velocity=Math.min(1,Math.abs(scrollY-lastY)/elapsed/3);
    lastY=scrollY;lastTime=now;
    if(Math.abs(velocity-lastVelocity)>.06){
      lastVelocity=velocity;
      gsap.to(glass,{scaleX:1+velocity*.009,scaleY:1-velocity*.006,duration:.35,ease:'power2.out',overwrite:'auto',onComplete:()=>{lastVelocity=0;gsap.to(glass,{scaleX:1,scaleY:1,duration:.65,ease:'power2.out',overwrite:'auto'});}});
    }
  },{passive:true});
  if(work) new MutationObserver(schedule).observe(work,{attributes:true,attributeFilter:['class']});
  schedule();
  if(reduced || touchMobile) return;
  nav.addEventListener('pointermove',event=>{
    const rect=nav.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width, y=(event.clientY-rect.top)/rect.height;
    gsap.to(glass,{'--glass-x':`${x*100}%`,'--glass-y':`${y*100}%`,x:(x-.5)*2,y:(y-.5)*1.5,duration:.55,ease:'power3.out',overwrite:'auto'});
  });
  nav.addEventListener('pointerleave',()=>gsap.to(glass,{'--glass-x':'50%','--glass-y':'50%',x:0,y:0,duration:.8,ease:'power3.out',overwrite:'auto'}));
  nav.addEventListener('pointerdown',()=>{
    gsap.fromTo(ripple,{scale:.15,opacity:.55},{scale:2.4,opacity:0,duration:.7,ease:'power2.out',overwrite:true});
    gsap.fromTo(glass,{scaleX:.992,scaleY:.96},{scaleX:1,scaleY:1,duration:.65,ease:'elastic.out(1, .8)',overwrite:'auto'});
  });
}
