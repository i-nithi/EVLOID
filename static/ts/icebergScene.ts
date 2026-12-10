/** Phase-one, isolated visual study; the production WebGL physics scene follows later. */
export function initIcebergScene(): void {
  const host = document.querySelector<HTMLElement>('[data-iceberg-scene]');
  const canvas = host?.querySelector<HTMLCanvasElement>('canvas'); const ctx = canvas?.getContext('2d');
  if (!host || !canvas || !ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = (now: number): void => {
    const r = host.getBoundingClientRect(), q = Math.min(devicePixelRatio || 1, 1.5), w = Math.max(1, r.width*q), h = Math.max(1, r.height*q), t = reduced ? 0 : now/1000, horizon = h*.48;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const sky = ctx.createLinearGradient(0,0,0,horizon); sky.addColorStop(0,'#071017'); sky.addColorStop(1,'#1f5862'); ctx.fillStyle=sky; ctx.fillRect(0,0,w,horizon);
    const sea = ctx.createLinearGradient(0,horizon,0,h); sea.addColorStop(0,'#123e4b'); sea.addColorStop(1,'#02090d'); ctx.fillStyle=sea; ctx.fillRect(0,horizon,w,h-horizon);
    ctx.strokeStyle='rgba(151,224,224,.13)'; ctx.lineWidth=q; ctx.beginPath(); for(let y=horizon;y<h;y+=Math.max(10,h/40)){const v=Math.sin(y*.12+t*2.2)*3;ctx.moveTo(0,y+v);ctx.lineTo(w,y-v);}ctx.stroke();
    const x=w*.52, top=h*.15, water=h*.56; ctx.beginPath();ctx.moveTo(x-w*.21,water);ctx.lineTo(x-w*.1,top+h*.14);ctx.lineTo(x+w*.02,top);ctx.lineTo(x+w*.21,water);ctx.closePath();const ice=ctx.createLinearGradient(x-w*.12,top,x+w*.2,water);ice.addColorStop(0,'#e8f7f1');ice.addColorStop(.42,'#9ec9ca');ice.addColorStop(1,'#4c8993');ctx.fillStyle=ice;ctx.fill();
    ctx.beginPath();ctx.moveTo(x+w*.02,top);ctx.lineTo(x+w*.21,water);ctx.lineTo(x+w*.08,water);ctx.lineTo(x-w*.02,top+h*.12);ctx.closePath();ctx.fillStyle='rgba(29,91,104,.65)';ctx.fill();
    if (!reduced) requestAnimationFrame(draw);
  }; draw(performance.now());
}
export function initEngineeringPassport(): void { const items=Array.from(document.querySelectorAll<HTMLElement>('.passport__list li')); items.forEach(item=>item.addEventListener('click',()=>{const open=!item.classList.contains('is-open');items.forEach(other=>other.classList.remove('is-open'));if(open)item.classList.add('is-open');})); }
