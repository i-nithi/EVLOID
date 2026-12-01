import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import {adaptiveMobilePixelRatio, isMobilePerformanceTarget} from './mobilePerformance';

/** A self-contained product stage for the Mfalmion panel. */
export function initRoyalGambit(): void {
  const panel = document.querySelector<HTMLElement>('[data-royal-gambit]');
  const host = panel?.querySelector<HTMLElement>('[data-gambit-canvas]');
  if (!panel || !host) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer: THREE.WebGLRenderer | null = null;
  let scene: THREE.Scene | null = null;
  let camera: THREE.OrthographicCamera | null = null;
  let ivory: THREE.Group | null = null;
  let obsidian: THREE.Group | null = null;
  let environment: THREE.Texture | null = null;
  let raf = 0;
  let visible = false;
  let entered = false;
  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let entrance: gsap.core.Timeline | null = null;
  let sampleFrame: ((time:number)=>void) | null = null;
  const state = {reveal: reduced ? 1 : 0, tilt: reduced ? 1 : 0};
  const title = panel.querySelector<HTMLElement>('.gambit-title-mask h3');
  const tagline = panel.querySelector<HTMLElement>('.gambit-tagline');
  const details = panel.querySelectorAll<HTMLElement>('.gambit-topline span, .gambit-details, .gambit-repository');

  const render = (time:number): void => {
    raf = 0;
    if (!visible || document.hidden || !renderer || !scene || !camera || !ivory || !obsidian) return;
    sampleFrame?.(time);
    smoothX += (pointerX - smoothX) * .07;
    smoothY += (pointerY - smoothY) * .07;
    const tilt = THREE.MathUtils.degToRad(28 * state.tilt);
    ivory.rotation.z = tilt + smoothX * .025;
    obsidian.rotation.z = -tilt + smoothX * .025;
    ivory.rotation.y = smoothX * .038;
    obsidian.rotation.y = smoothX * .038;
    ivory.rotation.x = smoothY * .025;
    obsidian.rotation.x = smoothY * .025;
    ivory.position.set(-.79 + smoothX * .035, -.12 + state.reveal * .12 + smoothY * .025, 0);
    obsidian.position.set(.79 + smoothX * .035, -.12 + state.reveal * .12 + smoothY * .025, 0);
    renderer.domElement.style.opacity = String(state.reveal);
    renderer.render(scene, camera);
    if (!reduced && (Math.abs(pointerX-smoothX) > .001 || Math.abs(pointerY-smoothY) > .001 || (entrance?.isActive() ?? false))) raf = requestAnimationFrame(render);
  };
  const requestRender = (): void => {if (visible && !document.hidden && !raf) raf = requestAnimationFrame(render);};

  const resize = (): void => {
    if (!renderer || !camera) return;
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    const aspect = width / height;
    const span = Math.max(6, 8 / aspect);
    camera.left = -span * aspect / 2;
    camera.right = span * aspect / 2;
    camera.top = span / 2;
    camera.bottom = -span / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    requestRender();
  };

  const enter = (): void => {
    visible = true;
    if (entered) {requestRender(); return;}
    entered = true;
    panel.classList.add('is-gambit-visible');
    if (reduced) {panel.classList.add('gambit-static'); requestRender(); return;}
    gsap.set(title, {yPercent: 110});
    gsap.set([tagline, ...details], {autoAlpha: 0, y: 12});
    entrance = gsap.timeline({defaults: {ease: 'power3.out'}, onUpdate: requestRender});
    entrance.to(title, {yPercent: 0, duration: .8}, 0)
      .to(state, {reveal: 1, tilt: 1, duration: 1.3}, .35)
      .to(tagline, {autoAlpha: 1, y: 0, duration: .5}, 1.23)
      .to(details, {autoAlpha: 1, y: 0, duration: .55, stagger: .07}, 1.52);
    requestRender();
  };

  const observer = new IntersectionObserver(entries => {
    visible = entries[0]?.intersectionRatio > .22;
    if (visible) enter();
    else {pointerX = 0; pointerY = 0;if(raf){cancelAnimationFrame(raf);raf=0;}}
  }, {threshold: [0, .22, .35]});
  observer.observe(panel);

  const pointerMove = (event: PointerEvent): void => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = panel.getBoundingClientRect();
    pointerX = THREE.MathUtils.clamp((event.clientX - box.left) / box.width * 2 - 1, -1, 1);
    pointerY = THREE.MathUtils.clamp((event.clientY - box.top) / box.height * 2 - 1, -1, 1);
    requestRender();
  };
  const pointerLeave = (): void => {pointerX = 0; pointerY = 0; requestRender();};
  if(matchMedia('(pointer:fine)').matches){panel.addEventListener('pointermove', pointerMove);panel.addEventListener('pointerleave', pointerLeave);}
  const onVisibility = ():void => {if(document.hidden && raf){cancelAnimationFrame(raf);raf=0;}else if(!document.hidden)requestRender();};
  document.addEventListener('visibilitychange',onVisibility);
  const resizeObserver = new ResizeObserver(resize);
  const dispose = (): void => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    resizeObserver.disconnect();
    panel.removeEventListener('pointermove', pointerMove);
    panel.removeEventListener('pointerleave', pointerLeave);
    document.removeEventListener('visibilitychange',onVisibility);
    entrance?.kill();
    for (const model of [ivory, obsidian]) model?.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) material.dispose();
    });
    environment?.dispose();
    renderer?.dispose();
    renderer?.domElement.remove();
    scene = null;
    ivory = null;
    obsidian = null;
  };
  window.addEventListener('pagehide', dispose, {once: true});

  try {
    renderer = new THREE.WebGLRenderer({alpha: true, antialias: true, powerPreference: 'high-performance'});
    if(isMobilePerformanceTarget()) sampleFrame=adaptiveMobilePixelRatio(ratio=>renderer?.setPixelRatio(ratio));
    else renderer.setPixelRatio(Math.min(devicePixelRatio || 1, matchMedia('(max-width: 600px)').matches ? 1.25 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .87;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    scene = new THREE.Scene();
    camera = new THREE.OrthographicCamera();
    camera.position.set(0, 2.15, 12);
    camera.lookAt(0, 2.15, 0);
    const pmrem = new THREE.PMREMGenerator(renderer);
    environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
    scene.environment = environment;
    pmrem.dispose();
    scene.add(new THREE.AmbientLight(0xffffff, .12));
    const key = new THREE.DirectionalLight(0xfff3e9, 1.9); key.position.set(-4, 5, 7); scene.add(key);
    const fill = new THREE.DirectionalLight(0xffe3be, .45); fill.position.set(4, 2, 5); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xc6a477, 2.35); rim.position.set(1, 5, -4); scene.add(rim);
    const loader = new GLTFLoader();
    Promise.all([
      loader.loadAsync('/static/models/mfalmion/bishop_ivory.glb'),
      loader.loadAsync('/static/models/mfalmion/bishop_obsidian.glb'),
    ]).then(([ivoryFile, obsidianFile]) => {
      if (!scene) return;
      ivory = ivoryFile.scene;
      obsidian = obsidianFile.scene;
      for (const model of [ivory, obsidian]) {
        model.traverse(object => {
          if (object instanceof THREE.Mesh) {
            object.frustumCulled = false;
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            for (const material of materials) {
              if (model !== ivory || !(material instanceof THREE.MeshStandardMaterial) || !material.name.startsWith('Royal ivory')) continue;
              material.envMapIntensity = .28;
              material.color.set('#e2d0bb');
              material.roughness = .22;
              material.needsUpdate = true;
            }
          }
        });
        scene.add(model);
      }
      host.classList.add('has-webgl');
      resize();
      requestRender();
    }).catch(() => {renderer?.dispose(); renderer?.domElement.remove(); renderer = null; host.classList.remove('has-webgl');});
    resizeObserver.observe(host);
    resize();
  } catch {
    renderer?.dispose(); renderer?.domElement.remove(); renderer = null;
    panel.classList.add('gambit-static');
  }
}
