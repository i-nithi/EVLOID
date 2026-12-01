import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import {adaptiveMobilePixelRatio, isMobilePerformanceTarget} from './mobilePerformance';

/** The device and its controls are loaded from the authored Blender model. */
export function initMorena(): void {
  const panel=document.querySelector<HTMLElement>('[data-morena]');
  const host=panel?.querySelector<HTMLElement>('[data-morena-model]');
  if(!panel || !host) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const title=panel.querySelector<HTMLElement>('#morena-title');
  const tagline=panel.querySelector<HTMLElement>('.morena-tagline');
  const divider=panel.querySelector<HTMLElement>('.morena-divider');
  const info=panel.querySelector<HTMLElement>('[data-morena-info]');
  let renderer:THREE.WebGLRenderer;
  try {renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});} catch{return;}
  const mobileQuality=isMobilePerformanceTarget();
  const sampleFrame=mobileQuality?adaptiveMobilePixelRatio(ratio=>renderer.setPixelRatio(ratio)):null;
  if(!mobileQuality)renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;host.appendChild(renderer.domElement);
  const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera();camera.up.set(0,0,-1);
  scene.add(new THREE.HemisphereLight(0xfff6eb,0x6e5b50,2.5));
  const key=new THREE.DirectionalLight(0xfff8ec,3);key.position.set(-3,5,-6);scene.add(key);
  const fill=new THREE.DirectionalLight(0xffffff,1.5);fill.position.set(4,5,2);scene.add(fill);
  const rim=new THREE.DirectionalLight(0xffd7ac,1.1);rim.position.set(1,-4,-3);scene.add(rim);
  const pivot=new THREE.Group();scene.add(pivot);
  let visible=false,loaded=false,entered=false,activated=reduced,raf=0;
  let targetX=0,targetY=0,currentX=0,currentY=0;
  let modelSize=new THREE.Vector3(4,1,2);
  let button:THREE.Object3D|undefined, pad:THREE.Object3D|undefined, graphics:THREE.Object3D|undefined;
  let sweep:THREE.Object3D|undefined, wave:THREE.Object3D|undefined, status:THREE.Object3D|undefined;
  let screenMaterials:THREE.MeshStandardMaterial[]=[];
  let lastDraw=0;
  const requestRender=():void=>{if(visible&&!document.hidden&&!raf)raf=requestAnimationFrame(render);};
  function render(time:number):void{
    raf=0;if(!visible||document.hidden)return;
    sampleFrame?.(time);
    if(mobileQuality && activated && time-lastDraw<30){requestRender();return;}
    lastDraw=time;
    currentX+=(targetX-currentX)*.07;currentY+=(targetY-currentY)*.07;
    pivot.rotation.z=currentX; pivot.rotation.x=currentY;
    if(activated&&!reduced){
      const t=time*.001;
      if(sweep){const angle=Math.sin(t*.65)*.5, cx=-1.18,cz=-.05;sweep.rotation.y=angle;sweep.position.x=cx-(Math.cos(angle)*cx+Math.sin(angle)*cz);sweep.position.z=cz-(-Math.sin(angle)*cx+Math.cos(angle)*cz);}
      if(wave)wave.scale.z=1+Math.sin(t*2.3)*.06;
      if(status)status.scale.setScalar(1+Math.sin(t*2)*.045);
    }
    renderer.render(scene,camera);
    if((activated&&!reduced)||Math.abs(targetX-currentX)>.0003||Math.abs(targetY-currentY)>.0003)requestRender();
  }
  function resize():void{
    const w=Math.max(1,host!.clientWidth),h=Math.max(1,host!.clientHeight),aspect=w/h;
    renderer.setSize(w,h,false);const span=Math.max(modelSize.z*1.38,modelSize.x*1.1/aspect,1);
    camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2;camera.updateProjectionMatrix();requestRender();
  }
  function press(object:THREE.Object3D|undefined):void{
    if(!object||reduced)return;
    const original=object.userData.restY as number;
    gsap.timeline({onUpdate:requestRender}).to(object.position,{y:original-.055,duration:.12,ease:'power2.in'}).to(object.position,{y:original,duration:.35,ease:'power2.out'});
  }
  function enter():void{
    if(entered||!visible||!loaded)return;entered=true;
    if(reduced){activated=true;if(graphics)graphics.visible=true;requestRender();return;}
    if(graphics)graphics.visible=false;
    const colors=screenMaterials.map(m=>m.color.clone());screenMaterials.forEach(m=>m.color.set('#61513b'));
    const timeline=gsap.timeline({onUpdate:requestRender});
    if(title)timeline.fromTo(title,{yPercent:110},{yPercent:0,duration:.65,ease:'power3.out'},0);
    timeline.fromTo(pivot.position,{z:.25},{z:0,duration:1,ease:'power3.out'},.15);
    timeline.fromTo(pivot.rotation,{y:.14},{y:0,duration:1,ease:'power3.out'},.15);
    timeline.call(()=>press(button),[],.8);
    timeline.call(()=>{if(graphics)graphics.visible=true;activated=true;screenMaterials.forEach((m,i)=>gsap.to(m.color,{r:colors[i].r,g:colors[i].g,b:colors[i].b,duration:.4,onUpdate:requestRender}));},[],1.13);
    if(tagline)timeline.fromTo(tagline,{yPercent:110},{yPercent:0,duration:.45,ease:'power3.out'},1.4);
    if(divider)timeline.fromTo(divider,{scaleX:0},{scaleX:1,duration:.45,ease:'power2.out'},1.58);
    if(info)timeline.fromTo(info,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:'power2.out'},1.75);
  }
  new GLTFLoader().load('/static/models/morena/morena_complete.glb',gltf=>{
    const model=gltf.scene,bounds=new THREE.Box3().setFromObject(model),center=bounds.getCenter(new THREE.Vector3());modelSize=bounds.getSize(new THREE.Vector3());
    model.position.sub(center);pivot.add(model);
    // A small repeatable bump map restores the subtle moulded-plastic grain in WebGL.
    const pixels=new Uint8Array(128*128);let seed=1701;
    for(let i=0;i<pixels.length;i++){seed=(seed*1664525+1013904223)>>>0;pixels[i]=110+(seed>>>27);}
    const grain=new THREE.DataTexture(pixels,128,128,THREE.RedFormat);grain.wrapS=grain.wrapT=THREE.RepeatWrapping;grain.repeat.set(4,4);grain.magFilter=THREE.LinearFilter;grain.minFilter=THREE.LinearFilter;grain.needsUpdate=true;
    model.traverse(object=>{if(!(object instanceof THREE.Mesh)||!object.geometry.attributes.uv)return;const materials=Array.isArray(object.material)?object.material:[object.material];materials.forEach(material=>{if(material instanceof THREE.MeshStandardMaterial && material.name.includes('Bone matte')){material.bumpMap=grain;material.bumpScale=.003;material.needsUpdate=true;}});});
    button=model.getObjectByName('Action_Button');pad=model.getObjectByName('Directional_Pad');graphics=model.getObjectByName('Screen_Graphics');sweep=model.getObjectByName('Radar_Sweep');wave=model.getObjectByName('Waveform');status=model.getObjectByName('Status_Indicator');
    for(const item of [button,pad])if(item)item.userData.restY=item.position.y;
    for(const name of ['Display_Surface','Display_Glass']){const object=model.getObjectByName(name);if(object instanceof THREE.Mesh){const material=(object.material as THREE.MeshStandardMaterial).clone();object.material=material;screenMaterials.push(material);}}
    camera.position.set(-3.8,8,-1.8);camera.lookAt(0,0,0);
    loaded=true;host.classList.add('has-webgl');resize();enter();requestRender();
  },undefined,()=>{renderer.domElement.remove();renderer.dispose();});
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.3;if(visible){enter();requestRender();}else if(raf){cancelAnimationFrame(raf);raf=0;}},{threshold:[0,.3,.5]});observer.observe(panel);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else if(!document.hidden)requestRender();});
  new ResizeObserver(resize).observe(host);resize();
  if(!reduced&&matchMedia('(pointer:fine)').matches){panel.addEventListener('pointermove',event=>{if(!entered)return;const r=panel.getBoundingClientRect();targetX=THREE.MathUtils.clamp(((event.clientX-r.left)/r.width-.5)*.1047,-.0524,.0524);targetY=THREE.MathUtils.clamp(((event.clientY-r.top)/r.height-.5)*.1047,-.0524,.0524);requestRender();});panel.addEventListener('pointerleave',()=>{targetX=0;targetY=0;requestRender();});host.addEventListener('pointerdown',event=>{const r=host.getBoundingClientRect();press((event.clientX-r.left)/r.width>.7?button:pad);});}
}
