import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {createHeroEther} from './heroEther';
import {adaptiveMobilePixelRatio, isMobilePerformanceTarget} from './mobilePerformance';

export interface PromiseHeroController {ready:Promise<boolean>;start():void;setScrollProgress(value:number):void;dispose():void;}

/** Both sculptures occupy the same transparent scene and share its studio lights. */
export function initPromiseHero(canvas:HTMLCanvasElement,hero:HTMLElement,reduced:boolean):PromiseHeroController {
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  const mobileQuality=isMobilePerformanceTarget();
  const sampleFrame=mobileQuality?adaptiveMobilePixelRatio(ratio=>renderer.setPixelRatio(ratio)):null;
  renderer.setClearColor(0,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera();camera.position.set(0,4.3,4);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const pmrem=new THREE.PMREMGenerator(renderer), room=new RoomEnvironment();const environment=pmrem.fromScene(room,.07).texture;scene.environment=environment;room.dispose();pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xffffff,0x777777,1.1));
  for(const [position,power] of [[[-3,5,4],2.5],[[4,2,3],1.15],[[0,3,-5],2]] as [number[],number][]){const light=new THREE.DirectionalLight(0xffffff,power);light.position.set(position[0],position[1],position[2]);if(power===2.5){light.castShadow=true;light.shadow.mapSize.set(512,512);light.shadow.camera.left=-5;light.shadow.camera.right=5;light.shadow.camera.top=5;light.shadow.camera.bottom=-5;light.shadow.camera.far=18;light.shadow.bias=-.0007;light.shadow.normalBias=.008;}scene.add(light);}
  const deviceMemory=(navigator as Navigator & {deviceMemory?:number}).deviceMemory;
  const allowEther=!reduced&&matchMedia('(hover: hover) and (pointer: fine)').matches&&(navigator.hardwareConcurrency||4)>=4&&(deviceMemory===undefined||deviceMemory>=4);
  const ether=allowEther?createHeroEther(scene,camera,renderer,hero):null;
  const pivot=new THREE.Group(),typePivot=new THREE.Group();scene.add(pivot,typePivot);
  // Letter meshes are authored in Blender's XY plane and imported as XZ by glTF.
  const typePlane=new THREE.Group();typePlane.rotation.x=Math.PI/2;typePivot.add(typePlane);typePivot.quaternion.copy(camera.quaternion);
  let model:THREE.Group|null=null,typeModel:THREE.Group|null=null,mixer:THREE.AnimationMixer|null=null,clips:THREE.AnimationClip[]=[];
  let plates:{mesh:THREE.Object3D;rest:THREE.Vector3;offset:number}[]=[];
  let visible=true,disposed=false,frame=0,last=0,elapsed=0,animating=false,started=false,pending=false,handsStarted=false;
  let targetX=0,targetY=0,currentX=0,currentY=0;
  const up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion),back=new THREE.Vector3(0,0,1).applyQuaternion(camera.quaternion);
  const requestRender=()=>{if(!frame&&!disposed&&visible&&!document.hidden)frame=requestAnimationFrame(render);};
  const smooth=(t:number)=>{t=THREE.MathUtils.clamp(t,0,1);return 1-Math.pow(1-t,3);};
  function render(time:number):void{
    frame=0;if(disposed||!visible||document.hidden)return;
    sampleFrame?.(time);
    const delta=last?Math.min((time-last)/1000,.1):0;last=time;
    if(animating){
      elapsed+=delta;
      for(const p of plates){const t=smooth((elapsed-p.offset)/.9);p.mesh.position.copy(p.rest);p.mesh.position.y+=(1-t)*.11;}
      if(elapsed>=1.0&&!handsStarted&&model&&mixer){handsStarted=true;model.visible=true;for(const clip of clips){const action=mixer.clipAction(clip);action.reset().setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();}mixer.update(0);}
      if(handsStarted&&mixer)mixer.update(delta);
      if(elapsed>=4.15)animating=false;
    }
    currentX+=(targetX-currentX)*.06;currentY+=(targetY-currentY)*.06;
    // Move the two physical sculptures together; never separate the hands.
    pivot.rotation.y=currentX;pivot.rotation.x=currentY;
    typePivot.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(currentY*.35,.075+currentX,0)));
    const etherActive=ether?.update(delta,time)||false;
    renderer.render(scene,camera);
    if(etherActive||animating||Math.abs(targetX-currentX)>.0002||Math.abs(targetY-currentY)>.0002)requestRender();else last=0;
  }
  function resize():void{
    const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),aspect=w/h;
    if(!mobileQuality)renderer.setPixelRatio(Math.min(devicePixelRatio||1,w<700?1.2:1.5));renderer.setSize(w,h,false);
    const viewWidth=w<600?1.7:w<950?2.4:Math.max(3,w/480),height=viewWidth/aspect;
    camera.left=-viewWidth/2;camera.right=viewWidth/2;camera.top=height/2;camera.bottom=-height/2;camera.updateProjectionMatrix();ether?.resize(w,h,viewWidth,height);
    const sculptY=w<600?.43:w<950?.445:.54;
    pivot.position.copy(up).multiplyScalar((.5-sculptY)*height);
    if(typeModel){
      const y=w<600?.205:w<950?.30:.35;
      typePivot.position.copy(up).multiplyScalar((.5-y)*height).addScaledVector(back,-.85);
      const bounds=new THREE.Box3().setFromObject(typeModel);const width=bounds.max.x-bounds.min.x;
      // Store intrinsic dimensions once; layout must not depend on current scale.
      const intrinsic=typeModel.userData.intrinsicWidth as number||width;
      typeModel.userData.intrinsicWidth=intrinsic;
      typeModel.scale.setScalar(viewWidth*(w<600?.87:.90)/intrinsic);
    }
    requestRender();
  }
  const loader=new GLTFLoader();
  const handsReady=new Promise<boolean>(resolve=>loader.load('/static/models/promise/promise_architectural.glb',gltf=>{
    if(disposed){resolve(false);return;}model=gltf.scene;model.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true;for(const material of (Array.isArray(o.material)?o.material:[o.material]))if(material instanceof THREE.MeshStandardMaterial){material.roughness=.38;material.envMapIntensity=.75;}}});
    const right=model.getObjectByName('Right_Arm');if(right?.parent){const correction=new THREE.Group();right.parent.add(correction);correction.position.set(-.05,.09,-.395);correction.add(right);}
    // Center the gesture, rather than the much longer forearms.
    model.position.set(0,0,0);pivot.add(model);clips=gltf.animations.filter(c=>c.name==='Left_ArmAction'||c.name==='Right_ArmAction');mixer=new THREE.AnimationMixer(model);
    clips.forEach(clip=>{const a=mixer!.clipAction(clip);a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true;a.play();});if(clips.length)mixer.update(Math.max(...clips.map(c=>c.duration)));
    model.visible=reduced||started;hero.classList.add('has-promise-webgl');resize();resolve(clips.length===2);
  },undefined,()=>{canvas.style.display='none';hero.classList.add('promise-webgl-unavailable');resolve(false);}));
  const typeReady=new Promise<boolean>(resolve=>loader.load('/static/models/promise-wordmark/pallindrome_layered.glb',gltf=>{
    if(disposed){resolve(false);return;}typeModel=gltf.scene;
    // Center in the imported model's own coordinates before orienting its plane.
    const box=new THREE.Box3().setFromObject(typeModel);const center=box.getCenter(new THREE.Vector3());
    typeModel.userData.intrinsicWidth=box.max.x-box.min.x;typeModel.position.sub(center);typePlane.add(typeModel);
    typeModel.traverse(o=>{if(o instanceof THREE.Mesh&&o.name.startsWith('Plate_')){const index=Number(o.name.split('_').at(-1))||1;plates.push({mesh:o,rest:o.position.clone(),offset:(index-1)*.022});const materials=Array.isArray(o.material)?o.material:[o.material];o.material=materials.map(material=>material instanceof THREE.MeshStandardMaterial&&material.metalness<.5?new THREE.MeshBasicMaterial({color:0x1c362d,toneMapped:false}):material);if(!Array.isArray((o as THREE.Mesh).geometry.groups)||o.geometry.groups.length===0)o.material=(o.material as THREE.Material[])[0];}});
    resize();resolve(plates.length>0);
  },undefined,()=>resolve(false)));
  const ready=Promise.all([handsReady,typeReady]).then(([hands,type])=>{if(hands&&type)hero.classList.add('has-architecture');if(pending)start();return hands;});
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){last=0;requestRender();}else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}},{threshold:0});observer.observe(hero);
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
  const onVisibility=()=>{if(!document.hidden){last=0;requestRender();}else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}};document.addEventListener('visibilitychange',onVisibility);
  const onMove=(event:PointerEvent)=>{if(reduced||event.pointerType!=='mouse')return;const b=hero.getBoundingClientRect();ether?.move(event,b);if(!animating){targetX=THREE.MathUtils.clamp(((event.clientX-b.left)/b.width-.5)*.035,-.0175,.0175);targetY=THREE.MathUtils.clamp(((event.clientY-b.top)/b.height-.5)*.035,-.0175,.0175);}requestRender();};
  const onLeave=()=>{ether?.leave();targetX=0;targetY=0;requestRender();};
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){hero.addEventListener('pointermove',onMove,{passive:true});hero.addEventListener('pointerleave',onLeave);}
  function start():void{if(reduced||started)return;if(!model||!mixer){pending=true;return;}started=true;pending=false;elapsed=0;handsStarted=false;model.visible=false;animating=true;last=0;requestRender();}
  return {ready,start,setScrollProgress(){},dispose(){disposed=true;if(frame)cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();document.removeEventListener('visibilitychange',onVisibility);hero.removeEventListener('pointermove',onMove);hero.removeEventListener('pointerleave',onLeave);for(const group of [model,typeModel])group?.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});ether?.dispose();environment.dispose();renderer.dispose();}};
}
