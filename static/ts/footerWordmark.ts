import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/** Render the DSA-style layered sculpture only while its footer is visible. */
export function initFooterWordmark(): void {
  const host = document.querySelector<HTMLElement>('[data-footer-wordmark]');
  if (!host || !('IntersectionObserver' in window)) return;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false, started = false, ready = false, frame = 0;
  // A slight resting angle reveals the separated plates while keeping the face readable.
  const restX = -.13, restY = .10;
  let targetX = restX, targetY = restY, currentX = restX, currentY = restY;
  let renderer: THREE.WebGLRenderer | undefined;
  let scene: THREE.Scene, camera: THREE.OrthographicCamera, pivot: THREE.Group;
  let dimensions = new THREE.Vector3(1, 1, 1);
  let renderedWidth = 0, renderedHeight = 0;
  const requestRender = (): void => { if (ready && visible && !document.hidden && !frame) frame = requestAnimationFrame(render); };
  function render(): void {
    frame = 0;
    if (!renderer || !visible || document.hidden) return;
    currentX += (targetX-currentX)*.09; currentY += (targetY-currentY)*.09;
    pivot.rotation.z = currentX; pivot.rotation.x = currentY;
    renderer.render(scene,camera);
    host?.classList.add('has-footer-webgl');
    if (Math.abs(targetX-currentX)>.0002 || Math.abs(targetY-currentY)>.0002) requestRender();
  }
  function resize(): void {
    if (!renderer || !host) return;
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height) return;
    if (width !== renderedWidth || height !== renderedHeight) {
      renderer.setSize(width,height,false);
      renderedWidth = width; renderedHeight = height;
    }
    const aspect=width/height;
    const span=Math.max(dimensions.z/.73, dimensions.x/(aspect*.93));
    camera.left=-span*aspect/2; camera.right=span*aspect/2;
    camera.top=span/2; camera.bottom=-span/2; camera.updateProjectionMatrix();
    requestRender();
  }
  function start(): void {
    if (started || !host) return;
    started=true;
    try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'}); }
    catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, finePointer ? 1.5 : 1));
    renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.25;
    renderer.domElement.className='site-footer__wordmark-canvas';
    // Keep the canvas out of layout even if an older stylesheet is cached.
    host.style.position='relative';
    Object.assign(renderer.domElement.style, {position:'absolute', inset:'0', width:'100%', height:'100%', pointerEvents:'none', display:'block'});
    renderer.domElement.setAttribute('aria-hidden','true');
    host.appendChild(renderer.domElement);
    renderer.domElement.addEventListener('webglcontextlost', () => {host.classList.remove('has-footer-webgl'); ready=false; if(frame){cancelAnimationFrame(frame);frame=0;}});
    scene=new THREE.Scene(); camera=new THREE.OrthographicCamera(); camera.up.set(0,0,-1);
    camera.position.set(0,10,0); camera.lookAt(0,0,0);
    scene.add(new THREE.HemisphereLight(0xffffff,0x888888,2));
    const key=new THREE.DirectionalLight(0xffffff,2.5); key.position.set(-3,6,-4); scene.add(key);
    const fill=new THREE.DirectionalLight(0xffffff,1.1); fill.position.set(5,4,3); scene.add(fill);
    const rim=new THREE.DirectionalLight(0xffffff,1.3); rim.position.set(1,-4,-3); scene.add(rim);
    pivot=new THREE.Group(); scene.add(pivot);
    new GLTFLoader().load('/static/models/evloid/footer-wordmark.glb', gltf => {
      if (!renderer || !host) return;
      const model=gltf.scene;
      const bounds=new THREE.Box3().setFromObject(model);
      dimensions=bounds.getSize(new THREE.Vector3());
      model.position.sub(bounds.getCenter(new THREE.Vector3()));
      pivot.add(model); ready=true; resize();
      requestRender();
    }, undefined, () => { renderer?.domElement.remove(); renderer?.dispose(); renderer=undefined; });
    new ResizeObserver(resize).observe(host);
    if (finePointer && !reduced) {
      host.addEventListener('pointermove', event => {
        const r=host.getBoundingClientRect();
        targetX=THREE.MathUtils.clamp(restX + ((event.clientX-r.left)/r.width-.5)*.40,-.33,.07);
        targetY=THREE.MathUtils.clamp(restY + ((event.clientY-r.top)/r.height-.5)*.24,-.02,.22);
        requestRender();
      }, {passive:true});
      host.addEventListener('pointerleave', () => {targetX=restX;targetY=restY;requestRender();});
    }
  }
  new IntersectionObserver(entries => {
    visible=entries[0].isIntersecting;
    if (visible) { start(); requestRender(); }
    else if (frame) {cancelAnimationFrame(frame);frame=0;}
  }, {threshold:0}).observe(host);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame) {cancelAnimationFrame(frame);frame=0;}
    else requestRender();
  });
}
