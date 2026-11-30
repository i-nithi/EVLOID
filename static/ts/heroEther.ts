import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/** Liquid Architecture: one low-resolution ping-pong flow field drives all geometry. */
export function createHeroEther(scene:THREE.Scene,camera:THREE.OrthographicCamera,renderer:THREE.WebGLRenderer,hero:HTMLElement) {
  const group=new THREE.Group();group.quaternion.copy(camera.quaternion);scene.add(group);
  const back=new THREE.Vector3(0,0,1).applyQuaternion(camera.quaternion);group.position.copy(back).multiplyScalar(-1.8);
  const lowerPower=(navigator.hardwareConcurrency||4)<8;
  const size=new THREE.Vector2(lowerPower?160:192,lowerPower?100:120);
  function target():THREE.WebGLRenderTarget{return new THREE.WebGLRenderTarget(size.x,size.y,{type:THREE.UnsignedByteType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false});}
  let read=target(),write=target();
  const simulationScene=new THREE.Scene(),simulationCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const simulationMaterial=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{
    uPrevious:{value:read.texture},uTexel:{value:new THREE.Vector2(1/size.x,1/size.y)},uDt:{value:.016},uAspect:{value:1},
    uMouse:{value:new THREE.Vector2(.5,.5)},uForce:{value:new THREE.Vector2()},uInk:{value:0},uRadius:{value:.25},uInitialize:{value:1}
  },vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
    precision highp float;
    varying vec2 vUv;uniform sampler2D uPrevious;uniform vec2 uTexel,uMouse,uForce;uniform float uDt,uAspect,uInk,uRadius,uInitialize;
    vec2 velocity(vec2 uv){return (texture2D(uPrevious,clamp(uv,0.,1.)).rg-vec2(.5019608))*2.;}
    void main(){
      if(uInitialize>.5){gl_FragColor=vec4(.5019608,.5019608,0.,1.);return;}
      vec2 v=velocity(vUv);
      vec2 advected=clamp(vUv-v*uDt*.19,0.,1.);
      vec4 old=texture2D(uPrevious,advected);
      v=(old.rg-vec2(.5019608))*2.;
      vec2 l=velocity(vUv-vec2(uTexel.x,0.)),r=velocity(vUv+vec2(uTexel.x,0.));
      vec2 b=velocity(vUv-vec2(0.,uTexel.y)),t=velocity(vUv+vec2(0.,uTexel.y));
      v=mix(v,(l+r+b+t)*.25,.08);
      // Local divergence relaxation and curl keep the advected field smooth and swirling.
      float divergence=(r.x-l.x+t.y-b.y)*.5;
      v-=vec2(r.x-l.x,t.y-b.y)*.08+vec2(divergence)*.025;
      float curl=(r.y-l.y-t.x+b.x)*.5;
      v+=vec2(-v.y,v.x)*curl*.18;
      vec2 d=vUv-uMouse;d.x*=uAspect;
      float influence=exp(-dot(d,d)/max(uRadius*uRadius,.0001)*2.2);
      vec2 tangent=vec2(-d.y,d.x);
      v+=(uForce*1.35+tangent*length(uForce)*1.8)*influence;
      v*=exp(-uDt*1.12);
      float density=old.b*exp(-uDt*.68);
      density=mix(density,(texture2D(uPrevious,vUv+vec2(uTexel.x,0.)).b+texture2D(uPrevious,vUv-vec2(uTexel.x,0.)).b+texture2D(uPrevious,vUv+vec2(0.,uTexel.y)).b+texture2D(uPrevious,vUv-vec2(0.,uTexel.y)).b)*.25,.035);
      density=clamp(density+influence*uInk,0.,1.);
      gl_FragColor=vec4(clamp(v*.5+vec2(.5019608),0.,1.),density,1.);
    }`
  });
  const quadGeometry=new THREE.PlaneGeometry(2,2);simulationScene.add(new THREE.Mesh(quadGeometry,simulationMaterial));
  function initialize():void{const prior=renderer.getRenderTarget();simulationMaterial.uniforms.uInitialize.value=1;renderer.setRenderTarget(read);renderer.render(simulationScene,simulationCamera);renderer.setRenderTarget(write);renderer.render(simulationScene,simulationCamera);renderer.setRenderTarget(prior);simulationMaterial.uniforms.uInitialize.value=0;}
  initialize();
  const fieldGeometry=new THREE.PlaneGeometry(1,1);
  const fieldMaterial=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uFlow:{value:read.texture},uFade:{value:0}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform sampler2D uFlow;uniform float uFade;void main(){vec4 f=texture2D(uFlow,vUv);float d=smoothstep(.025,.7,f.b);vec3 forest=vec3(.11,.21,.176);gl_FragColor=vec4(forest,d*.075*uFade);}`});
  const field=new THREE.Mesh(fieldGeometry,fieldMaterial);field.position.z=-35;group.add(field);
  const mobile=matchMedia('(max-width: 900px)').matches,columns=mobile?25:38,rows=mobile?16:24,count=columns*rows;
  const geometry=new RoundedBoxGeometry(1,1,1,2,.09),coords=new Float32Array(count*2),randoms=new Float32Array(count*3);
  function hash(n:number):number{const v=Math.sin(n*127.17+42.7)*43758.5453;return v-Math.floor(v);}
  for(let i=0;i<count;i++){const slot=(i*487)%count,col=slot%columns,row=Math.floor(slot/columns);coords[i*2]=(col+.5+(hash(i*3)-.5)*.34)/columns;coords[i*2+1]=(row+.5+(hash(i*3+1)-.5)*.34)/rows;randoms[i*3]=hash(i*3+2);randoms[i*3+1]=hash(i*3+3);randoms[i*3+2]=hash(i*3+4);}
  geometry.setAttribute('iFlowUv',new THREE.InstancedBufferAttribute(coords,2));geometry.setAttribute('iRandom',new THREE.InstancedBufferAttribute(randoms,3));
  const material=new THREE.MeshStandardMaterial({color:0x34363b,metalness:.82,roughness:.32,emissive:0x1c362d,emissiveIntensity:.13,transparent:true,opacity:.70,depthWrite:false});
  const uniforms={uFlow:{value:read.texture},uPixel:{value:new THREE.Vector2(1,1)},uClock:{value:0},uFade:{value:0},uAvoidA:{value:new THREE.Vector4()},uAvoidB:{value:new THREE.Vector4()},uAvoidC:{value:new THREE.Vector4()},uAvoidD:{value:new THREE.Vector4()}};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      attribute vec2 iFlowUv;attribute vec3 iRandom;uniform sampler2D uFlow;uniform vec2 uPixel;uniform float uClock;uniform vec4 uAvoidA,uAvoidB,uAvoidC,uAvoidD;varying float vMatter;varying float vMetalEdge;
      float avoidRect(vec2 uv,vec4 box){vec2 a=smoothstep(box.xy-vec2(.045),box.xy+vec2(.025),uv);vec2 b=1.-smoothstep(box.zw-vec2(.025),box.zw+vec2(.045),uv);return a.x*a.y*b.x*b.y;}
      mat3 turn(float a){float c=cos(a),s=sin(a);return mat3(c,-s,0.,s,c,0.,0.,0.,1.);}`);
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
      vec4 liquid=texture2D(uFlow,iFlowUv);vec2 flow=(liquid.rg-vec2(.5019608))*2.;
      float threshold=.12+iRandom.x*.30;
      float emergence=smoothstep(threshold,threshold+.25,liquid.b);
      float protected=max(avoidRect(iFlowUv,uAvoidA),max(max(avoidRect(iFlowUv,uAvoidB),avoidRect(iFlowUv,uAvoidC)),avoidRect(iFlowUv,uAvoidD)));
      emergence*=1.-protected*.9;vMatter=emergence;
      vec3 edge=abs(position);float second=min(max(edge.x,edge.y),max(min(edge.x,edge.y),edge.z));vMetalEdge=smoothstep(.40,.49,second);
      float blockSize=mix(12.,38.,iRandom.y)*emergence;
      vec3 transformed=position*vec3(blockSize,blockSize*mix(.64,1.18,iRandom.z),blockSize*mix(.65,1.3,iRandom.x));
      transformed=turn((iRandom.z-.5)*.25+flow.x*.7)*transformed;
      transformed.xy+=flow*uPixel*vec2(.018,.018);
      transformed.z+=emergence*(7.+iRandom.y*25.);
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vMatter; varying float vMetalEdge;uniform float uFade;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n diffuseColor.a*=vMatter*uFade; if(diffuseColor.a<0.012) discard;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,vec3(.71,.60,.44),vMetalEdge*.12);\n#include <opaque_fragment>');
  };
  material.customProgramCacheKey=()=> 'liquid-architecture-v1';
  const cubes=new THREE.InstancedMesh(geometry,material,count);cubes.frustumCulled=false;cubes.instanceMatrix.setUsage(THREE.StaticDrawUsage);group.add(cubes);
  let width=1,height=1,viewWidth=1,viewHeight=1,lastInput=0,expiry=0,hadPointer=false,lastX=0,lastY=0;
  const point=new THREE.Vector2(.5,.5),force=new THREE.Vector2();let ink=0;
  const dummy=new THREE.Object3D();let slowFrames=0,fastFrames=0;
  function resize(w:number,h:number,worldWidth:number,worldHeight:number):void{
    width=w;height=h;viewWidth=worldWidth;viewHeight=worldHeight;group.scale.setScalar(worldWidth/w);field.scale.set(w,h,1);
    for(let i=0;i<count;i++){dummy.position.set((coords[i*2]-.5)*w,(coords[i*2+1]-.5)*h,0);dummy.rotation.set(.20+randoms[i*3]*.3,.30+randoms[i*3+1]*.45,0);dummy.scale.setScalar(1);dummy.updateMatrix();cubes.setMatrixAt(i,dummy.matrix);}cubes.instanceMatrix.needsUpdate=true;
    uniforms.uPixel.value.set(w,h);
    updateMasks();
    simulationMaterial.uniforms.uAspect.value=w/h;simulationMaterial.uniforms.uRadius.value=Math.min(.7,370/h);
  }
  function updateMasks():void{
    const parent=hero.getBoundingClientRect();
    for(const [key,selector] of [['uAvoidA','.hero__tagline'],['uAvoidB','.hero__copy'],['uAvoidC','.hero__actions'],['uAvoidD','.hero__eyebrow']] as const){
      const box=hero.querySelector<HTMLElement>(selector)?.getBoundingClientRect();
      if(box)uniforms[key].value.set((box.left-parent.left)/width,1-(box.bottom-parent.top)/height,(box.right-parent.left)/width,1-(box.top-parent.top)/height);
    }
  }
  function move(event:PointerEvent,rect:DOMRect):void{
    const x=THREE.MathUtils.clamp((event.clientX-rect.left)/rect.width,0,1),y=THREE.MathUtils.clamp(1-(event.clientY-rect.top)/rect.height,0,1);
    const now=performance.now(),dt=Math.max(16,now-lastInput);
    if(now>expiry){initialize();updateMasks();force.set(0,0);ink=0;hadPointer=false;}
    if(hadPointer){const dx=(x-lastX),dy=(y-lastY),speed=Math.min(1,Math.hypot(dx*rect.width,dy*rect.height)/dt*1.5);
      force.x=THREE.MathUtils.clamp(force.x+dx*1.1,-.35,.35);force.y=THREE.MathUtils.clamp(force.y+dy*1.1,-.35,.35);ink=Math.min(.65,ink+.04+speed*.32);
    }else{ink=.04;hadPointer=true;}
    point.set(x,y);lastX=x;lastY=y;lastInput=now;expiry=now+3400;group.visible=true;
  }
  function leave():void{hadPointer=false;}
  function update(delta:number,time:number):boolean{
    if(time>expiry){group.visible=false;return false;}
    const dt=Math.max(.008,Math.min(delta||.016,.05)),u=simulationMaterial.uniforms;
    if(delta>.035){slowFrames++;fastFrames=0;}else{fastFrames++;slowFrames=Math.max(0,slowFrames-1);}
    if(slowFrames>24){cubes.count=Math.max(Math.floor(count*.6),Math.floor(cubes.count*.85));slowFrames=0;}
    if(fastFrames>180){cubes.count=Math.min(count,cubes.count+Math.ceil(count*.1));fastFrames=0;}
    const fade=THREE.MathUtils.clamp((expiry-time)/700,0,1);uniforms.uFade.value=fade;fieldMaterial.uniforms.uFade.value=fade;
    u.uPrevious.value=read.texture;u.uDt.value=dt;u.uMouse.value.copy(point);u.uForce.value.copy(force);u.uInk.value=ink;
    const prior=renderer.getRenderTarget();renderer.setRenderTarget(write);renderer.render(simulationScene,simulationCamera);renderer.setRenderTarget(prior);
    const swap=read;read=write;write=swap;uniforms.uFlow.value=read.texture;fieldMaterial.uniforms.uFlow.value=read.texture;uniforms.uClock.value=time*.001;
    force.set(0,0);ink=0;return true;
  }
  group.visible=false;
  return {resize,move,leave,update,dispose(){scene.remove(group);quadGeometry.dispose();simulationMaterial.dispose();read.dispose();write.dispose();fieldGeometry.dispose();fieldMaterial.dispose();geometry.dispose();material.dispose();}};
}
