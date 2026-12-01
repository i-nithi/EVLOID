import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface PromiseHeroController { ready: Promise<boolean>; start(): void; setScrollProgress(value: number): void; dispose(): void; }

/** Display the supplied Pseudocode model, with an image fallback for WebGL failures. */
export function initPromiseHero(canvas: HTMLCanvasElement, hero: HTMLElement, reduced: boolean): PromiseHeroController {
  const renderer = new THREE.WebGLRenderer({canvas, alpha: true, antialias: true});
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, .1, 100);
  camera.position.set(0, 15, 0); camera.up.set(0, 0, -1); camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 2));
  const light = new THREE.DirectionalLight(0xffffff, 2); light.position.set(-3, 8, -4); scene.add(light);
  const pivot = new THREE.Group(); scene.add(pivot);
  let model: THREE.Group | null = null, frame = 0, disposed = false;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.setSize(w, h, false);
    const aspect = w / h, height = Math.max(9.4, 9.8 / aspect);
    camera.left = -height * aspect / 2; camera.right = height * aspect / 2;
    camera.top = height / 2; camera.bottom = -height / 2; camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const ready = new Promise<boolean>(resolve => new GLTFLoader().load('/static/models/pseudocode.glb', gltf => {
    if (disposed) { resolve(false); return; }
    model = gltf.scene; const center = new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3());
    model.position.sub(center); pivot.add(model); hero.classList.add('has-promise-webgl'); resize(); resolve(true);
  }, undefined, () => { hero.classList.add('promise-webgl-unavailable'); resolve(false); }));
  const observer = new ResizeObserver(resize); observer.observe(canvas);
  const move = (event: PointerEvent) => {
    if (reduced || !model) return;
    const rect = canvas.getBoundingClientRect();
    pivot.rotation.z = ((event.clientX - rect.left) / rect.width - .5) * .045;
    cancelAnimationFrame(frame); frame = requestAnimationFrame(() => renderer.render(scene, camera));
  };
  hero.addEventListener('pointermove', move, {passive:true}); resize();
  return {ready, start() {}, setScrollProgress() {}, dispose() {
    disposed = true; cancelAnimationFrame(frame); observer.disconnect(); hero.removeEventListener('pointermove', move);
    model?.traverse(o => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); } });
    renderer.dispose();
  }};
}
