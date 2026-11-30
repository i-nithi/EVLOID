import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Adjust these values to tune the existing interaction without changing the hero.
export const LIQUID_ARCHITECTURE_CONFIG = {
  sensitivity: 0.45,          // Cursor force and responsiveness, relative to the original effect.
  interactionRadiusPx: 220,   // Approximate radius in CSS pixels.
  dissipation: 4.8,           // Per-second velocity decay; larger values settle faster.
  trailLifetimeMs: 700,       // The surface is fully gone this long after the last movement.
  cubeSpacingPx: 1.5,         // Gap between the neighboring cube footprints in CSS pixels.
  displacementStrength: 1.7,  // Multiplier for the height variation of the wave.
} as const;

/** Liquid Architecture: one low-resolution ping-pong flow field drives all geometry. */
export function createHeroEther(scene:THREE.Scene,camera:THREE.OrthographicCamera,renderer:THREE.WebGLRenderer,hero:HTMLElement) {
  const group=new THREE.Group();group.quaternion.copy(camera.quaternion);group.rotateX(.5);scene.add(group);
  const back=new THREE.Vector3(0,0,1).applyQuaternion(camera.quaternion);group.position.copy(back).multiplyScalar(-1.8);
  const lowerPower=(navigator.hardwareConcurrency||4)<8;
  const size=new THREE.Vector2(lowerPower?160:192,lowerPower?100:120);
  function target():THREE.WebGLRenderTarget{return new THREE.WebGLRenderTarget(size.x,size.y,{type:THREE.UnsignedByteType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false});}
  let read=target(),write=target();
  const simulationScene=new THREE.Scene(),simulationCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const simulationMaterial=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{
    uPrevious:{value:read.texture},uTexel:{value:new THREE.Vector2(1/size.x,1/size.y)},uDt:{value:.016},uAspect:{value:1},
    uMouse:{value:new THREE.Vector2(.5,.5)},uForce:{value:new THREE.Vector2()},uInk:{value:0},uRadius:{value:.25},uInitialize:{value:1},uDissipation:{value:LIQUID_ARCHITECTURE_CONFIG.dissipation}
  },vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
    precision highp float;
    varying vec2 vUv;uniform sampler2D uPrevious;uniform vec2 uTexel,uMouse,uForce;uniform float uDt,uAspect,uInk,uRadius,uInitialize,uDissipation;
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
      v*=exp(-uDt*uDissipation);
      float density=old.b*exp(-uDt*uDissipation*.55);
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
  // Every instance owns the same adjacent footprint for its entire lifetime.
  const columns=lowerPower?36:44,rows=lowerPower?23:28,count=columns*rows;
  const geometry=new RoundedBoxGeometry(1,1,1,1,.04),coords=new Float32Array(count*2);
  for(let i=0;i<count;i++){const col=i%columns,row=Math.floor(i/columns);coords[i*2]=(col+.5)/columns;coords[i*2+1]=(row+.5)/rows;}
  geometry.setAttribute('iFlowUv',new THREE.InstancedBufferAttribute(coords,2));
  const material=new THREE.MeshStandardMaterial({color:0x34363b,metalness:.82,roughness:.34,emissive:0x1c362d,emissiveIntensity:.12,transparent:true,opacity:.65,depthWrite:false});
  const uniforms={uFlow:{value:read.texture},uCell:{value:new THREE.Vector2(1,1)},uFlowTexel:{value:new THREE.Vector2(1/size.x,1/size.y)},uFade:{value:0},uSpacing:{value:LIQUID_ARCHITECTURE_CONFIG.cubeSpacingPx},uDisplacement:{value:LIQUID_ARCHITECTURE_CONFIG.displacementStrength}};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      attribute vec2 iFlowUv;uniform sampler2D uFlow;uniform vec2 uCell,uFlowTexel;uniform float uSpacing,uDisplacement;varying float vMatter;varying float vMetalEdge;varying float vTopFace;`);
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
      vec4 liquid=texture2D(uFlow,iFlowUv);
      vec2 stepX=vec2(uFlowTexel.x*2.,0.),stepY=vec2(0.,uFlowTexel.y*2.);
      float density=(liquid.b*4.+texture2D(uFlow,iFlowUv-stepX).b+texture2D(uFlow,iFlowUv+stepX).b+texture2D(uFlow,iFlowUv-stepY).b+texture2D(uFlow,iFlowUv+stepY).b)/8.;
      vec2 flow=(liquid.rg-vec2(.5019608))*2.;
      float formation=smoothstep(.008,.15,density);
      vMatter=formation;
      vec3 edge=abs(position);float second=min(max(edge.x,edge.y),max(min(edge.x,edge.y),edge.z));vMetalEdge=smoothstep(.40,.49,second);
      vTopFace=smoothstep(.3,.9,normal.z);
      float wave=clamp(density+length(flow)*.65,0.,1.);
      float elevation=1.0+formation*(14.+wave*85.*uDisplacement);
      vec3 transformed=position*vec3(max(1.,uCell.x-uSpacing),max(1.,uCell.y-uSpacing),elevation);
      transformed.z+=elevation*.5;
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vMatter; varying float vMetalEdge;varying float vTopFace;uniform float uFade;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n diffuseColor.a*=vMatter*uFade; if(diffuseColor.a<0.012) discard;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight*=mix(.62,1.35,vTopFace);outgoingLight=mix(outgoingLight,vec3(.71,.60,.44),vMetalEdge*.12);\n#include <opaque_fragment>');
  };
  material.customProgramCacheKey=()=> 'liquid-architecture-connected-v1';
  const cubes=new THREE.InstancedMesh(geometry,material,count);cubes.frustumCulled=false;cubes.instanceMatrix.setUsage(THREE.StaticDrawUsage);group.add(cubes);
  let width=1,height=1,viewWidth=1,viewHeight=1,lastInput=0,expiry=0,hadPointer=false,lastX=0,lastY=0;
  const point=new THREE.Vector2(.5,.5),force=new THREE.Vector2();let ink=0;
  const dummy=new THREE.Object3D();
  function resize(w:number,h:number,worldWidth:number,worldHeight:number):void{
    width=w;height=h;viewWidth=worldWidth;viewHeight=worldHeight;group.scale.setScalar(worldWidth/w);const surfaceHeight=h/Math.cos(.5);field.scale.set(w,surfaceHeight,1);
    for(let i=0;i<count;i++){dummy.position.set((coords[i*2]-.5)*w,(coords[i*2+1]-.5)*surfaceHeight,0);dummy.updateMatrix();cubes.setMatrixAt(i,dummy.matrix);}cubes.instanceMatrix.needsUpdate=true;
    uniforms.uCell.value.set(w/columns,surfaceHeight/rows);
    simulationMaterial.uniforms.uAspect.value=w/h;simulationMaterial.uniforms.uRadius.value=Math.min(.7,LIQUID_ARCHITECTURE_CONFIG.interactionRadiusPx/h);
  }
  function move(event:PointerEvent,rect:DOMRect):void{
    const x=THREE.MathUtils.clamp((event.clientX-rect.left)/rect.width,0,1),y=THREE.MathUtils.clamp(1-(event.clientY-rect.top)/rect.height,0,1);
    const now=performance.now(),dt=Math.max(16,now-lastInput);
    if(now>expiry){initialize();force.set(0,0);ink=0;hadPointer=false;}
    if(hadPointer){const dx=(x-lastX),dy=(y-lastY),speed=Math.min(1,Math.hypot(dx*rect.width,dy*rect.height)/dt*1.5);
      force.x=THREE.MathUtils.clamp(force.x+dx*1.1*LIQUID_ARCHITECTURE_CONFIG.sensitivity,-.35,.35);force.y=THREE.MathUtils.clamp(force.y+dy*1.1*LIQUID_ARCHITECTURE_CONFIG.sensitivity,-.35,.35);ink=Math.min(.65,ink+.04+speed*.32);
    }else{ink=.06;hadPointer=true;}
    point.set(x,y);lastX=x;lastY=y;lastInput=now;expiry=now+LIQUID_ARCHITECTURE_CONFIG.trailLifetimeMs;group.visible=true;
  }
  function leave():void{hadPointer=false;}
  function update(delta:number,time:number):boolean{
    if(time>expiry){group.visible=false;return false;}
    const dt=Math.max(.008,Math.min(delta||.016,.05)),u=simulationMaterial.uniforms;
    const fade=THREE.MathUtils.clamp((expiry-time)/250,0,1);uniforms.uFade.value=fade;fieldMaterial.uniforms.uFade.value=fade;
    u.uPrevious.value=read.texture;u.uDt.value=dt;u.uMouse.value.copy(point);u.uForce.value.copy(force);u.uInk.value=ink;
    const prior=renderer.getRenderTarget();renderer.setRenderTarget(write);renderer.render(simulationScene,simulationCamera);renderer.setRenderTarget(prior);
    const swap=read;read=write;write=swap;uniforms.uFlow.value=read.texture;fieldMaterial.uniforms.uFlow.value=read.texture;
    force.set(0,0);ink=0;return true;
  }
  group.visible=false;
  return {resize,move,leave,update,dispose(){scene.remove(group);quadGeometry.dispose();simulationMaterial.dispose();read.dispose();write.dispose();fieldGeometry.dispose();fieldMaterial.dispose();geometry.dispose();material.dispose();}};
}
