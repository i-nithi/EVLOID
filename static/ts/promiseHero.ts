import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface PromiseHeroController {
  ready: Promise<boolean>;
  start(): void;
  setScrollProgress(value: number): void;
  dispose(): void;
}

/** The original GLB stays intact: its two authored arm clips share one mixer. */
export function initPromiseHero(canvas: HTMLCanvasElement, hero: HTMLElement, reduced: boolean): PromiseHeroController {
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1,1.5));renderer.setClearColor(0,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera();camera.position.set(0,4.3,4);camera.lookAt(0,0,0);
  const pmrem=new THREE.PMREMGenerator(renderer), environmentScene=new RoomEnvironment();
  const environment=pmrem.fromScene(environmentScene,.04).texture;scene.environment=environment;environmentScene.dispose();pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xffffff,0x777777,1.1));
  const key=new THREE.DirectionalLight(0xffffff,2.5);key.position.set(-3,5,4);scene.add(key);
  const fill=new THREE.DirectionalLight(0xffffff,1.15);fill.position.set(4,2,3);scene.add(fill);
  const rim=new THREE.DirectionalLight(0xffffff,2);rim.position.set(0,3,-5);scene.add(rim);
  const pivot=new THREE.Group();scene.add(pivot);
  let mixer:THREE.AnimationMixer|null=null,model:THREE.Group|null=null,clips:THREE.AnimationClip[]=[];
  let visible=true,disposed=false,animating=false,startRequested=false,frame=0,last=0,elapsed=0;
  let targetX=0,targetY=0,currentX=0,currentY=0;
  const requestRender=():void=>{if(!frame&&!disposed&&visible&&!document.hidden)frame=requestAnimationFrame(render);};
  function render(time:number):void{
    frame=0;if(disposed||!visible||document.hidden)return;
    const delta=last?Math.min((time-last)/1000,.5):0;last=time;
    if(animating&&mixer){mixer.update(delta);elapsed+=delta;if(elapsed>=Math.max(...clips.map(c=>c.duration)))animating=false;}
    currentX+=(targetX-currentX)*.06;currentY+=(targetY-currentY)*.06;
    pivot.rotation.y=currentX;pivot.rotation.x=currentY;
    renderer.render(scene,camera);
    if(animating||Math.abs(targetX-currentX)>.0002||Math.abs(targetY-currentY)>.0002)requestRender();else last=0;
  }
  function resize():void{
    const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),aspect=w/h;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1,w<700?1.2:1.5));renderer.setSize(w,h,false);
    // The mobile view intentionally crops only the outer forearms.
    const viewWidth=w<600?2.15:w<950?3.05:Math.max(3.9,w/370);
    const vertical=viewWidth/aspect;
    camera.left=-viewWidth/2;camera.right=viewWidth/2;camera.top=vertical/2;camera.bottom=-vertical/2;camera.updateProjectionMatrix();requestRender();
  }
  const ready=new Promise<boolean>(resolve=>{
    new GLTFLoader().load('/static/models/promise/promise_complete.glb',gltf=>{
      if(disposed){resolve(false);return;}
      model=gltf.scene;
      // The exported right skin carries an offset relative to the Blender scene.
      // Correct its parent space without changing the mesh or its authored clips.
      const rightArm=model.getObjectByName('Right_Arm');
      if(rightArm?.parent){const parent=rightArm.parent;const correction=new THREE.Group();parent.add(correction);correction.position.set(-.05,.09,-.395);correction.add(rightArm);}
      const box=new THREE.Box3().setFromObject(model);const center=box.getCenter(new THREE.Vector3());model.position.sub(center);pivot.add(model);
      clips=gltf.animations.filter(clip=>clip.name==='Left_ArmAction'||clip.name==='Right_ArmAction');
      mixer=new THREE.AnimationMixer(model);
      // Apply the authored final pose explicitly: the GLB's bind pose is not its settled pose.
      clips.forEach(clip=>{const action=mixer!.clipAction(clip);action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();});
      if(clips.length)mixer.update(Math.max(...clips.map(clip=>clip.duration)));
      hero.classList.add('has-promise-webgl');resize();requestRender();
      if(startRequested)startAnimation();
      resolve(clips.length===2);
    },undefined,()=>{canvas.style.display='none';resolve(false);});
  });
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){last=0;requestRender();}else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}},{threshold:0});observer.observe(hero);
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
  const onVisibility=():void=>{if(!document.hidden){last=0;requestRender();}else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}};
  document.addEventListener('visibilitychange',onVisibility);
  const onMove=(event:PointerEvent):void=>{if(reduced||animating||event.pointerType!=='mouse')return;const b=hero.getBoundingClientRect();targetX=THREE.MathUtils.clamp(((event.clientX-b.left)/b.width-.5)*.05,-.025,.025);targetY=THREE.MathUtils.clamp(((event.clientY-b.top)/b.height-.5)*.05,-.025,.025);requestRender();};
  const onLeave=():void=>{targetX=0;targetY=0;requestRender();};
  hero.addEventListener('pointermove',onMove,{passive:true});hero.addEventListener('pointerleave',onLeave);
  function startAnimation():void{if(reduced)return;if(!mixer){startRequested=true;return;}if(clips.length!==2)return;startRequested=false;elapsed=0;clips.forEach(clip=>{const action=mixer!.clipAction(clip);action.reset();action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();});mixer.update(0);animating=true;last=0;requestRender();}
  return {ready,start:startAnimation,setScrollProgress(){},dispose(){disposed=true;if(frame)cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();document.removeEventListener('visibilitychange',onVisibility);hero.removeEventListener('pointermove',onMove);hero.removeEventListener('pointerleave',onLeave);if(model)model.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});environment.dispose();renderer.dispose();}};
}
