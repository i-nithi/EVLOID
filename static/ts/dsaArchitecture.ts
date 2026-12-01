import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import {adaptiveMobilePixelRatio, isMobilePerformanceTarget} from './mobilePerformance';

/** Animated architectural wordmark, isolated to the DSA exhibition panel. */
export function initDsaArchitecture(): void {
  const panel = document.querySelector<HTMLElement>('[data-dsa]');
  const host = panel?.querySelector<HTMLElement>('[data-dsa-model]');
  if (!panel || !host) return;
  const tagline = panel.querySelector<HTMLElement>('.dsa-tagline');
  const divider = panel.querySelector<HTMLElement>('.dsa-divider');
  const info = panel.querySelector<HTMLElement>('[data-dsa-info]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
  } catch { return; }
  const sampleFrame=isMobilePerformanceTarget()?adaptiveMobilePixelRatio(ratio=>renderer.setPixelRatio(ratio)):null;
  if(!sampleFrame) renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera();
  camera.up.set(0,0,-1);
  scene.add(new THREE.HemisphereLight(0xfff2e2, 0x62554a, 2.0));
  const key = new THREE.DirectionalLight(0xfff1e0, 3.1); key.position.set(-3,5,7); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 1.6); fill.position.set(5,4,2); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffcf9e, 1.5); rim.position.set(1,-4,4); scene.add(rim);
  const pivot = new THREE.Group(); scene.add(pivot);
  let visible = false, entered = false, loaded = false, frame = 0;
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  let size = new THREE.Vector3(2,1,1);
  const requestRender = (): void => { if (visible && !document.hidden && !frame) frame = requestAnimationFrame(render); };
  function render(time:number): void {
    frame = 0;
    if (!visible || document.hidden) return;
    sampleFrame?.(time);
    currentX += (targetX-currentX)*.08; currentY += (targetY-currentY)*.08;
    pivot.rotation.x = currentY; pivot.rotation.z = currentX;
    renderer.render(scene,camera);
    if (Math.abs(targetX-currentX)>.0003 || Math.abs(targetY-currentY)>.0003) requestRender();
  }
  function resize(): void {
    const width = Math.max(1,host!.clientWidth), height = Math.max(1,host!.clientHeight);
    renderer.setSize(width,height,false);
    const aspect = width/height;
    const span = Math.max(size.z*1.5, size.x*1.3/aspect, 1);
    camera.left=-span*aspect/2; camera.right=span*aspect/2; camera.top=span/2; camera.bottom=-span/2;
    camera.updateProjectionMatrix(); requestRender();
  }
  function enter(): void {
    if (entered || !visible || !loaded) return;
    entered=true;
    if (reduced) {requestRender(); return;}
    const slabs: THREE.Object3D[] = [];
    pivot.traverse(object => {if (/^[DSA]_Layer_\d\d$/.test(object.name)) slabs.push(object);});
    slabs.sort((a,b) => 'DSA'.indexOf(a.name[0])-'DSA'.indexOf(b.name[0]) || a.name.localeCompare(b.name));
    const originals=slabs.map(object => ({object, position:object.position.clone(), rotation:object.rotation.clone()}));
    const timeline=gsap.timeline({onUpdate:requestRender});
    originals.forEach(({object,position}, i) => {
      object.position.y=position.y - (i%14)*.017;
      timeline.to(object.position,{y:position.y,duration:.85,ease:'power3.inOut'}, .05 + Math.floor(i/14)*.17 + (i%14)*.018);
    });
    if(tagline) timeline.fromTo(tagline,{yPercent:110},{yPercent:0,duration:.48,ease:'power3.out'},1.25);
    if(divider) timeline.fromTo(divider,{scaleX:0},{scaleX:1,duration:.45,ease:'power2.out'},1.48);
    if(info) timeline.fromTo(info,{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:'power2.out'},1.63);
  }
  new GLTFLoader().load('/static/models/dsa/dsa_complete.glb', gltf => {
    const model=gltf.scene;
    const bounds=new THREE.Box3().setFromObject(model);
    const center=bounds.getCenter(new THREE.Vector3()); size=bounds.getSize(new THREE.Vector3());
    model.position.sub(center); pivot.add(model);
    camera.position.set(-3.2,8,-1.2); camera.lookAt(0,0,0);
    loaded=true; host.classList.add('has-webgl'); resize(); enter(); requestRender();
  }, undefined, () => {renderer.domElement.remove(); renderer.dispose();});
  const observer = new IntersectionObserver(entries => {
    visible=entries[0].isIntersecting && entries[0].intersectionRatio>=.3;
    if (visible) {enter(); requestRender();}
    else if(frame){cancelAnimationFrame(frame);frame=0;}
  }, {threshold:[0,.3,.5]});
  observer.observe(panel);
  document.addEventListener('visibilitychange', () => {if(document.hidden && frame){cancelAnimationFrame(frame);frame=0;}else if(!document.hidden)requestRender();});
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(host); resize();
  if (!reduced && matchMedia('(pointer:fine)').matches) {
    panel.addEventListener('pointermove', event => {
      if (!entered) return;
      const rect=panel.getBoundingClientRect();
      targetX=THREE.MathUtils.clamp(((event.clientX-rect.left)/rect.width-.5)*.1047,-.0524,.0524);
      targetY=THREE.MathUtils.clamp(((event.clientY-rect.top)/rect.height-.5)*.1047,-.0524,.0524);
      requestRender();
    });
    panel.addEventListener('pointerleave', () => {targetX=0;targetY=0;requestRender();});
  }
}
