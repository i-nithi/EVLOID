import * as THREE from 'three';
import { isEarthLand } from './earthLand';

export interface HeroSceneController {
  start(): void;
  resize(width: number, height: number): void;
  setPointer(x: number, y: number): void;
  setScrollProgress(progress: number): void;
  update(delta: number): void;
  dispose(): void;
}

interface LayoutTarget {
  x: number;
  y: number;
  z: number;
  brightness: number;
  isSatellite: number;
  style?: number;
  content?: boolean;
}

/** Samples points along a 3D rectangle border or filled bar for the browser UI targets. */
function pushRectOutline(
  out: LayoutTarget[],
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  count: number,
  brightness: number,
  isSatellite: number,
): void {
  const perimeter = 2 * (w + h);
  for (let i = 0; i < count; i += 1) {
    const t = ((i + Math.random() * 0.65) / count) * perimeter;
    let x = 0;
    let y = 0;
    if (t < w) {
      x = -w / 2 + t;
      y = h / 2;
    } else if (t < w + h) {
      x = w / 2;
      y = h / 2 - (t - w);
    } else if (t < 2 * w + h) {
      x = w / 2 - (t - w - h);
      y = -h / 2;
    } else {
      x = -w / 2;
      y = -h / 2 + (t - 2 * w - h);
    }
    out.push({ x: cx + x, y: cy + y, z: cz, brightness, isSatellite });
  }
}

function pushRectFill(
  out: LayoutTarget[],
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  count: number,
  brightness: number,
  isSatellite: number,
): void {
  for (let i = 0; i < count; i += 1) {
    out.push({
      x: cx + (Math.random() - 0.5) * w,
      y: cy + (Math.random() - 0.5) * h,
      z: cz + (Math.random() - 0.5) * 0.012,
      brightness,
      isSatellite,
    });
  }
}

function pushLineSegment(
  out: LayoutTarget[],
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  count: number,
  brightness: number,
  isSatellite: number,
): void {
  for (let i = 0; i < count; i += 1) {
    const t = (i + Math.random() * 0.5) / count;
    out.push({
      x: x0 + (x1 - x0) * t,
      y: y0 + (y1 - y0) * t,
      z: z0 + (z1 - z0) * t,
      brightness,
      isSatellite,
    });
  }
}

/** Preserve the original panel silhouettes while filling each with clipped UI. */
function buildWebsiteTargets(totalCount: number): LayoutTarget[] {
  const targets: LayoutTarget[] = [];
  const n = (base: number): number => Math.max(4, Math.round(base * totalCount / 6000));
  pushRectOutline(targets, 0, 0, 0, 2.72, 1.72, n(520), 1, 0);
  pushRectOutline(targets, -1.94, -.10, .26, .66, 1.12, n(220), .94, 1);
  pushRectOutline(targets, 1.96, .26, .22, .88, .64, n(210), .94, 1);
  pushRectOutline(targets, 1.72, -.56, .34, .68, .42, n(150), .90, 1);
  pushLineSegment(targets, -1.36, .05, .02, -1.61, -.02, .24, n(45), .78, 1);
  pushLineSegment(targets, -1.36, -.34, .02, -1.61, -.42, .26, n(35), .78, 1);
  pushLineSegment(targets, 1.36, .28, .02, 1.52, .26, .20, n(42), .78, 1);
  pushLineSegment(targets, 1.24, -.48, .04, 1.38, -.54, .32, n(38), .74, 1);

  type Panel = {cx:number; cy:number; cz:number; w:number; h:number; satellite:number; share:number; kind:'editor'|'database'|'preview'|'terminal'};
  const panels: Panel[] = [
    {cx:0,cy:0,cz:.015,w:2.72,h:1.72,satellite:0,share:.49,kind:'editor'},
    {cx:-1.94,cy:-.10,cz:.275,w:.66,h:1.12,satellite:1,share:.22,kind:'database'},
    {cx:1.96,cy:.26,cz:.235,w:.88,h:.64,satellite:1,share:.16,kind:'preview'},
    {cx:1.72,cy:-.56,cz:.355,w:.68,h:.42,satellite:1,share:.13,kind:'terminal'},
  ];
  const remaining = totalCount - targets.length;
  const light = '#e6eef8', blue = '#80b9ff', gold = '#ffcb5a', green = '#9cdbb1', cursor = '#ff3030', folder = '#f090ff', log = '#30ff30', preview = '#3090ff';
  panels.forEach((panel, panelIndex) => {
    const canvas = document.createElement('canvas');
    canvas.width = 800; canvas.height = Math.round(800 * panel.h / panel.w);
    const c = canvas.getContext('2d', {willReadFrequently:true});
    if (!c) throw new Error('Unable to create workspace particle targets');
    const w = canvas.width, h = canvas.height;
    c.save(); c.beginPath(); c.rect(14,14,w-28,h-28); c.clip();
    c.textBaseline = 'middle'; c.font = '20px monospace';
    const text = (str:string,x:number,y:number,color = light):void => {c.fillStyle=color;c.fillText(str,x,y);};
    const line = (x1:number,y1:number,x2:number,y2:number,color = light):void => {c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();};
    if (panel.kind === 'editor') {
      text('CODE / EVLOID', 32, 34, light); text('main  •', 660, 34, gold);
      line(22,68,w-22,68); text('app.tsx  *', 35, 95, gold); text('TypeScript', 620, 95, blue);
      line(22,112,w-22,112,'#8a8a8a');
      const rows: Array<[string,string,string]> = [
        ['01  ', 'import ', "{ createApp } from './core';"],
        ['02  ', 'import ', "{ build } from './studio';"],
        ['03  ', '', ''],
        ['04  ', 'const ', 'project = createApp({'],
        ['05  ', '  name: ', "'EVLOID',"],
        ['06  ', '  craft: ', "'digital experiences',"],
        ['07  ', '  launch: ', '() => build()'],
        ['08  ', '', '});'],
        ['09  ', '', ''],
        ['10  ', '', 'project.launch();'],
      ];
      rows.forEach(([num,keyword,rest], i) => { const y=132+i*31; text(num,35,y,'#8a8a8a'); text(keyword,85,y,blue); text(rest,85+c.measureText(keyword).width,y,i===4||i===5?green:light); });
      text('|', 289, 411, cursor); text('Ln 10   TypeScript', 510, h-25, '#8a8a8a');
    } else if (panel.kind === 'database') {
      c.font='31px monospace'; text('SQL / DATABASE',34,42,gold); line(25,85,w-25,85);
      text('evloid_db',34,132,blue);
      line(34,162,720,162,'#8a8a8a');
      const query = ['SELECT', '  project, status', 'FROM projects', "WHERE active = true;", '', 'RESULTS', 'id   project    status', '01   website    live', '02   api        ready'];
      query.forEach((row,i) => text(row,34,208+i*65,i===0||i===2||i===3?blue:i===5?gold:i>=7?green:light));
      line(34,570,720,570,'#8a8a8a');
      text('connected  •',34,860,preview);
    } else if (panel.kind === 'preview') {
      c.font='25px monospace'; text('LIVE PREVIEW',30,34,gold); line(20,65,w-20,65);
      text('localhost:3000',34,92,blue); line(28,115,w-28,115);
      c.font='900 25px Orbitron, monospace'; text('EVLOID',55,155,light);
      c.font='25px monospace'; text('BUILD SOMETHING',55,208,preview);
      line(55,244,600,244,'#8a8a8a'); line(55,268,520,268,'#8a8a8a');
      c.strokeStyle=gold;c.strokeRect(55,305,230,48);text('EXPLORE',80,329,gold);
      text('LIVE  •', 610, h-28, preview);
    } else {
      c.font='28px monospace'; text('GIT / DEPLOY',30,42,gold); line(20,75,w-20,75);
      text('> npm run build',34,120,light); text('  compiling...',34,165,log);
      text('> git push origin main',34,210,light); text('  deploy successful',34,255,green);
      text('> _',34,300,cursor);
    }
    c.restore();
    const data = c.getImageData(0,0,w,h).data;
    const pixels: LayoutTarget[] = [];
    for(let y=14;y<h-14;y+=2) for(let x=14;x<w-14;x+=2) {
      const offset=(y*w+x)*4, alpha=data[offset+3]/255;
      if(alpha<.18)continue;
      const r=data[offset], g=data[offset+1], b=data[offset+2];
      const style = r>230&&g<90&&b<90 ? 4 : g>220&&r<90 ? 6 : r>180&&b>180&&g<180 ? 5 : b>220&&r<100 ? 7 : r>230&&g>150&&b<130 ? 2 : g>170&&r<190&&b<200 ? 3 : b>220&&r<180 ? 1 : 0;
      pixels.push({x:panel.cx+(x/w-.5)*panel.w,y:panel.cy+(.5-y/h)*panel.h,z:panel.cz,brightness:.70+alpha*.3,isSatellite:panel.satellite,style,content:true});
    }
    if (!pixels.length) throw new Error('Workspace panel particle target is empty');
    const count = panelIndex===panels.length-1 ? totalCount-targets.length : Math.floor(remaining*panel.share);
    for(let i=0;i<count;i+=1) targets.push(pixels[Math.floor((i+.5)*pixels.length/count)]);
  });
  return targets;
}

function buildWireframeLines(): { geometry: THREE.BufferGeometry; satelliteGeometry: THREE.BufferGeometry } {
  const mainVerts: number[] = [];
  const satVerts: number[] = [];

  const addRect = (arr: number[], cx: number, cy: number, cz: number, w: number, h: number): void => {
    const x0 = cx - w / 2;
    const x1 = cx + w / 2;
    const y0 = cy - h / 2;
    const y1 = cy + h / 2;
    arr.push(
      x0, y1, cz, x1, y1, cz,
      x1, y1, cz, x1, y0, cz,
      x1, y0, cz, x0, y0, cz,
      x0, y0, cz, x0, y1, cz,
    );
  };

  // Main browser outer frame & top bar
  addRect(mainVerts, 0, 0, 0, 2.72, 1.72);
  mainVerts.push(-1.36, 0.68, 0, 1.36, 0.68, 0);

  // Satellite frames & subtle connectivity lines
  addRect(satVerts, -1.94, -0.10, 0.26, 0.66, 1.12);
  satVerts.push(-2.27, 0.30, 0.26, -1.61, 0.30, 0.26);

  addRect(satVerts, 1.96, 0.26, 0.22, 0.88, 0.64);
  satVerts.push(1.52, 0.46, 0.22, 2.40, 0.46, 0.22);

  addRect(satVerts, 1.72, -0.56, 0.34, 0.68, 0.42);

  // Connecting lines from central browser to satellite nodes
  satVerts.push(
    -1.36, 0.05, 0.02, -1.61, -0.02, 0.24,
    -1.36, -0.34, 0.02, -1.61, -0.42, 0.26,
    1.36, 0.28, 0.02, 1.52, 0.26, 0.20,
    1.24, -0.48, 0.04, 1.38, -0.54, 0.32,
  );

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(mainVerts, 3));

  const satelliteGeometry = new THREE.BufferGeometry();
  satelliteGeometry.setAttribute('position', new THREE.Float32BufferAttribute(satVerts, 3));

  return { geometry, satelliteGeometry };
}

/**
 * Builds the 4-phase looping 3D Globe-to-Website particle & wireframe system.
 */
export function createHeroScene(
  scene: THREE.Scene,
  reduced: boolean,
  mobileQuality: boolean,
): HeroSceneController {
  const root = new THREE.Group();
  scene.add(root);

  const lowerPower = mobileQuality || (navigator.hardwareConcurrency || 4) < 8;
  const particleCount = lowerPower ? 5400 : 10800;
  const dustCount = lowerPower ? 300 : 650;
  const globeRadius = 1.48;

  const websiteTargets = buildWebsiteTargets(particleCount);

  const globePositions = new Float32Array(particleCount * 3);
  const webPositions = new Float32Array(particleCount * 3);
  const seeds = new Float32Array(particleCount * 4);
  const roles = new Float32Array(particleCount * 2);
  const uiStyles = new Float32Array(particleCount);
  const uiContent = new Float32Array(particleCount);

  // Uniform Fibonacci samples are accepted only when the Natural Earth mask
  // says they are land. Subsampling the full candidate set keeps coverage even
  // across all latitudes instead of filling the budget from north to south.
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const candidateCount = particleCount * 8;
  const land: number[] = [];
  for (let i = 0; i < candidateCount; i += 1) {
    const y = 1 - 2 * ((i + 0.5) / candidateCount);
    const radial = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = goldenAngle * i;
    const nx = Math.cos(phi) * radial, nz = Math.sin(phi) * radial;
    const lat = Math.asin(y) * 180 / Math.PI;
    const lon = Math.atan2(nz, nx) * 180 / Math.PI;
    if (isEarthLand(lon, lat)) land.push(nx, y, nz);
  }
  const landCount = land.length / 3;
  for (let placed = 0; placed < particleCount; placed += 1) {
    const source = Math.floor((placed + 0.5) * landCount / particleCount) * 3;
    globePositions[placed * 3] = land[source] * globeRadius;
    globePositions[placed * 3 + 1] = land[source + 1] * globeRadius;
    globePositions[placed * 3 + 2] = land[source + 2] * globeRadius;

    const target = websiteTargets[placed];
    uiStyles[placed] = target.style || 0;
    uiContent[placed] = target.content ? 1 : 0;
    webPositions[placed * 3] = target.x;
    webPositions[placed * 3 + 1] = target.y;
    webPositions[placed * 3 + 2] = target.z;
    seeds[placed * 4] = Math.random();
    seeds[placed * 4 + 1] = Math.random();
    seeds[placed * 4 + 2] = Math.random();
    seeds[placed * 4 + 3] = Math.random();
    roles[placed * 2] = 0.9 + seeds[placed * 4 + 1] * 0.1;
    roles[placed * 2 + 1] = target.brightness * (target.isSatellite > 0.5 ? -1 : 1);
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(globePositions, 3));
  particleGeometry.setAttribute('aWebPos', new THREE.BufferAttribute(webPositions, 3));
  particleGeometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  particleGeometry.setAttribute('aRole', new THREE.BufferAttribute(roles, 2));
  particleGeometry.setAttribute('aUiStyle', new THREE.BufferAttribute(uiStyles, 1));
  particleGeometry.setAttribute('aUiContent', new THREE.BufferAttribute(uiContent, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uMorph: { value: 0 },
    uSwirl: { value: 0 },
    uSatellites: { value: 0 },
    uGlobeAngle: { value: -Math.PI / 4 },
    uGlobeYOffset: { value: 0 },
    uWebTilt: { value: new THREE.Vector2(0, 0) },
    uWorkspaceScale: { value: 1 },
  };

  const particleMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms,
    vertexShader: /* glsl */ `
      attribute vec3 aWebPos;
      attribute vec4 aSeed;
      attribute vec2 aRole;
      attribute float aUiStyle;
      attribute float aUiContent;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMorph;
      uniform float uSwirl;
      uniform float uSatellites;
      uniform float uGlobeAngle;
      uniform float uGlobeYOffset;
      uniform vec2 uWebTilt;
      uniform float uWorkspaceScale;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;
      varying float vUiStyle;
      varying float vUiContent;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        float stagger = aSeed.x;
        float localMorph = smoothstep(stagger * 0.22, 0.78 + stagger * 0.22, uMorph);
        float arc = sin(localMorph * 3.14159265);

        // Rotate only around the geographic north-south axis.
        vec3 globePos = position;
        globePos.xz = rot2(uGlobeAngle) * globePos.xz;
        vec3 globeNormal = globePos;
        globePos.y += uGlobeYOffset;

        // Ambient floating micro-drift on particles.
        float floatPhase = uTime * (0.45 + aSeed.y * 0.55) + aSeed.z * 6.2831;
        vec3 microDrift = vec3(
          sin(floatPhase),
          cos(floatPhase * 0.83 + aSeed.w * 3.14),
          sin(floatPhase * 0.67 - aSeed.x * 4.2)
        ) * (0.044 * arc);

        // Target website coordinates with gentle 3D inspection tilt in Phase 3.
        vec3 webPos = aWebPos;
        float isSatellite = aRole.y < 0.0 ? 1.0 : 0.0;
        if (isSatellite > 0.5) {
          float satScale = mix(0.65, 1.0, uSatellites);
          webPos *= satScale;
        }
        webPos *= uWorkspaceScale;
        webPos.xz = rot2(uWebTilt.x) * webPos.xz;
        webPos.yz = rot2(uWebTilt.y) * webPos.yz;

        // Swirling helical trajectory between globe and website interface.
        float swirlAngle = arc * uSwirl * (1.8 + aSeed.y * 2.2);
        vec3 midPos = mix(globePos, webPos, localMorph);
        midPos.xz = rot2(swirlAngle) * midPos.xz;
        float radialExpand = arc * abs(uSwirl) * (0.35 + aSeed.z * 0.72);
        vec3 swirlOut = normalize(midPos + vec3(0.001, 0.002, 0.001)) * radialExpand;
        swirlOut.y += sin(localMorph * 6.2831 + aSeed.w * 6.2831) * arc * 0.22;

        vec3 finalPos = midPos + swirlOut + microDrift;

        vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        // Depth-aware lighting & Phase 3 satellite fade.
        // Test the surface normal against the actual camera direction, including
        // perspective, so rear land never shows through oceans.
        vec3 viewNormal = normalize(normalMatrix * globeNormal);
        float facing = dot(viewNormal, normalize(-mvPosition.xyz));
        float front = smoothstep(0.0, 0.035, facing);
        float globeDepth = max(0.0, facing);
        float globeBright = aRole.x * front * mix(0.88, 1.0, globeDepth);
        float webBright = abs(aRole.y) * mix(1.0, uSatellites, isSatellite);
        // Animate content only. Frame and connector particles keep their positions.
        float cursor = 1.0 - step(.25, abs(aUiStyle - 4.0));
        float folder = 1.0 - step(.25, abs(aUiStyle - 5.0));
        float terminal = 1.0 - step(.25, abs(aUiStyle - 6.0));
        float preview = 1.0 - step(.25, abs(aUiStyle - 7.0));
        float syntax = 1.0 - step(.25, abs(aUiStyle - 1.0));
        float blink = mix(.18, 1.0, step(0.0, sin(uTime * 3.1)));
        float expansion = .7 + .3 * smoothstep(-.5,.5,sin(uTime * .8));
        float typing = .75 + .25 * smoothstep(-.6,.6,sin(uTime * 1.4 + aWebPos.x * 5.0));
        float codeLine = (1.0 - step(.028, abs(aWebPos.y + .537))) * step(-1.1, aWebPos.x) * step(aWebPos.x, -.37) * (1.0 - isSatellite);
        float typedTo = -1.1 + .73 * fract(uTime * .20);
        float typed = .3 + .7 * (1.0 - smoothstep(typedTo, typedTo + .04, aWebPos.x));
        webBright *= mix(1.0, typed, codeLine * (1.0 - cursor));
        webBright *= mix(1.0, blink, cursor) * mix(1.0, expansion, folder);
        webBright *= mix(1.0, .8 + .2 * sin(uTime * 1.3), terminal);
        webBright *= mix(1.0, .9 + .1 * sin(uTime * 1.5), preview) * mix(1.0, typing, syntax);
        webBright *= mix(1.0, .48, aUiContent);
        vUiContent = aUiContent * localMorph;
        vUiStyle = aUiStyle;
        float baseAlpha = mix(globeBright * 1.5, webBright, localMorph);

        float twinkle = 0.82 + 0.18 * sin(uTime * (1.6 + aSeed.w * 2.1) + aSeed.z * 25.0);
        vAlpha = clamp(baseAlpha * twinkle + arc * 0.16, 0.0, 1.0);
        vSilver = mix(globeDepth * 0.75, 0.85, localMorph);
        vSeed = aSeed.w;
        vGold = step(0.935, aSeed.z) * step(0.65, aRole.x) * localMorph;

        float baseSize = mix(12.0 + aRole.x * 8.2, 9.5 + abs(aRole.y) * 5.0, localMorph);
        gl_PointSize = clamp((baseSize + arc * 5.0 + vGold * 3.0) * mix(1.0, 1.4, vUiContent) * uPixelRatio / max(1.0, -mvPosition.z), 1.4, 15.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;
      varying float vUiStyle;
      varying float vUiContent;
      uniform float uMorph;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * mix(18.0, 6.5, vUiContent));
        float halo = smoothstep(0.5, 0.05, d) * mix(0.50, 0.20, vUiContent);
        float intensity = (core + halo) * vAlpha;

        vec3 pureWhite = vec3(0.949, 0.957, 0.945);
        vec3 coolSilver = vec3(0.76, 0.78, 0.76);
        vec3 accentGold = vec3(1.0, 0.788, 0.157);
        vec3 color = mix(coolSilver, pureWhite, clamp(core * 0.85 + vSilver * 0.25, 0.0, 1.0));
        color = mix(color, accentGold, vGold * (1.0 - core * 0.35));
        vec3 syntaxColor = color;
        if (vUiStyle > .5 && vUiStyle < 1.5) syntaxColor = vec3(.82,.85,.82);
        else if (vUiStyle > 1.5 && vUiStyle < 2.5) syntaxColor = vec3(1.0,.80,.35);
        else if (vUiStyle > 2.5 && vUiStyle < 3.5) syntaxColor = vec3(.84,.87,.84);
        color = mix(color, syntaxColor, uMorph * .65);

        gl_FragColor = vec4(color, clamp(intensity, 0.0, 1.0));
      }
    `,
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  root.add(particles);

  // One marker, fixed to Coimbatore's geographic latitude and longitude.
  const markerGeometry = new THREE.BufferGeometry();
  const lat = THREE.MathUtils.degToRad(11.0168), lon = THREE.MathUtils.degToRad(76.9558);
  markerGeometry.setAttribute('position', new THREE.Float32BufferAttribute([
    Math.cos(lat) * Math.cos(lon) * globeRadius * 1.012,
    Math.sin(lat) * globeRadius * 1.012,
    Math.cos(lat) * Math.sin(lon) * globeRadius * 1.012,
  ], 3));
  const markerMaterial = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms,
    vertexShader: `uniform float uTime, uGlobeAngle, uGlobeYOffset, uPixelRatio, uMorph; varying float vVisible;
      mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { vec3 p = position; p.xz = rot2(uGlobeAngle) * p.xz;
        vec3 globeNormal = p; p.y += uGlobeYOffset;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float facing = dot(normalize(normalMatrix * globeNormal), normalize(-mv.xyz));
        vVisible = smoothstep(0.0, 0.12, facing) * (1.0 - smoothstep(0.0, 0.3, uMorph)); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(105.0 * uPixelRatio / max(1.0, -mv.z), 12.0, 40.0); }`,
    fragmentShader: `uniform float uTime; varying float vVisible; void main() {
      float d = length(gl_PointCoord - vec2(0.5)); if (d > 0.5) discard;
      float pulse = 0.8 + 0.2 * sin(uTime * 2.2);
      float core = 1.0 - smoothstep(0.08, 0.15, d);
      float glow = exp(-d * 13.0) * 0.7;
      float wave = fract(uTime * 0.28); float ripple = exp(-pow((d - wave * 0.45) * 55.0, 2.0)) * (1.0 - wave) * 0.5;
      gl_FragColor = vec4(1.0, 0.025, 0.06, (core * pulse + glow + ripple) * vVisible);
    }`,
  });
  const marker = new THREE.Points(markerGeometry, markerMaterial);
  root.add(marker);

  // A separate screen-space layer keeps ambient stars evenly distributed at
  // every viewport size, independently of the globe and workspace transforms.
  const dustPositions = new Float32Array(dustCount * 3);
  const dustSeeds = new Float32Array(dustCount * 2);
  const columns = Math.ceil(Math.sqrt(dustCount * 1.7));
  const rows = Math.ceil(dustCount / columns);
  for (let i = 0; i < dustCount; i += 1) {
    const column = i % columns, row = Math.floor(i / columns);
    dustPositions[i * 3] = (column + Math.random()) / columns;
    dustPositions[i * 3 + 1] = (row + Math.random()) / rows;
    dustSeeds[i * 2] = Math.random();
    dustSeeds[i * 2 + 1] = Math.random();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('aDustSeed', new THREE.BufferAttribute(dustSeeds, 2));
  const dustMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    uniforms: {uTime: uniforms.uTime, uPixelRatio: uniforms.uPixelRatio},
    vertexShader: `attribute vec2 aDustSeed; uniform float uTime, uPixelRatio; varying float vDustAlpha;
      void main() {
        float phase = uTime * .15 + aDustSeed.x * 6.2831;
        vec2 p = position.xy + vec2(sin(phase), cos(phase * .8 + aDustSeed.y * 4.0)) * (.002 + .004 * aDustSeed.y);
        p = fract(p); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
        float twinkle = .5 + .5 * sin(uTime * (.65 + aDustSeed.y) + aDustSeed.x * 19.0);
        vDustAlpha = (.20 + .36 * pow(twinkle, 3.0)) * (.55 + .45 * aDustSeed.y);
        gl_PointSize = (1.1 + 1.5 * aDustSeed.y + step(.94, aDustSeed.x) * 2.0) * uPixelRatio;
      }`,
    fragmentShader: `precision highp float; varying float vDustAlpha;
      void main() { float d = length(gl_PointCoord - vec2(.5)); if (d > .5) discard;
        float glow = exp(-d * d * 12.0) * vDustAlpha;
        gl_FragColor = vec4(.949, .957, .945, glow); }`,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false; dust.renderOrder = -10; scene.add(dust);

  // Subtle architectural wireframe overlays for browser windows & connectivity lines
  const { geometry: mainWireGeo, satelliteGeometry: satWireGeo } = buildWireframeLines();
  const mainWireMat = new THREE.LineBasicMaterial({
    color: 0xf2f4f1,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const satWireMat = new THREE.LineBasicMaterial({
    color: 0xf2f4f1,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const wireGroup = new THREE.Group();
  const mainWire = new THREE.LineSegments(mainWireGeo, mainWireMat);
  const satWire = new THREE.LineSegments(satWireGeo, satWireMat);
  wireGroup.add(mainWire, satWire);
  root.add(wireGroup);

  const animState = {
    morph: 0,
    swirl: 0,
    wireframe: 0,
    satellites: 0,
  };

  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let scrollProgress = 0;
  let elapsed = 0;
  let cycleElapsed = 0;
  let cycleStarted = false;

  // Touch devices have no hover/mouse movement trigger. Begin their cycle
  // during the globe hold; desktop still starts on the first mouse movement.
  function start(): void {
    if (!reduced && !cycleStarted && matchMedia('(hover: none), (pointer: coarse)').matches) {
      cycleStarted = true;
      cycleElapsed = 8; // 2.5s transition + 3s workspace + 2.5s transition
    }
  }
  const ease = (value: number): number => {
    const t = THREE.MathUtils.clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };

  function resize(width: number, height: number): void {
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.5 : 2);
    const aspect = width / Math.max(1, height);
    const fitScale = aspect < 0.72 ? 0.62 : aspect < 1.05 ? 0.78 : 1.0;
    root.scale.setScalar(fitScale);
    // Aim for 70% of viewport height, while keeping the full four-panel
    // composition inside narrow screens. The Earth retains its original size.
    const cameraDistance = aspect < 0.72 ? 6.9 : aspect < 1.05 ? 6.0 : 5.35;
    const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(21)) * cameraDistance;
    // Move the globe above the name on mobile while keeping its top in view.
    const globeShift = Math.max(0, Math.min(viewHeight * .26, viewHeight * .46 - globeRadius * fitScale));
    // A small screen-space drop keeps the globe clear of the fixed navbar.
    const globeDrop = Math.min(45, Math.max(35, height * .05));
    uniforms.uGlobeYOffset.value = width <= 760
      ? Math.max(0, globeShift - viewHeight * globeDrop / Math.max(1, height)) / fitScale
      : 0;
    const heightScale = viewHeight * .70 / (1.72 * fitScale);
    // Perspective, parallax and the depth of the side panels need margin.
    const widthScale = viewHeight * aspect * .74 / (4.80 * fitScale);
    uniforms.uWorkspaceScale.value = Math.max(.1, Math.min(heightScale, widthScale, 1.55));
  }

  function setPointer(x: number, y: number): void {
    if (!reduced && !cycleStarted) { cycleStarted = true; cycleElapsed = 0; }
    pointerX = THREE.MathUtils.clamp(x, -1, 1);
    pointerY = THREE.MathUtils.clamp(y, -1, 1);
  }

  function setScrollProgress(progress: number): void {
    scrollProgress = THREE.MathUtils.clamp(progress, 0, 1);
  }

  function update(delta: number): void {
    if (!reduced) {
      elapsed += delta;
      if (cycleStarted) {
        // 2.5s transition → 3s code → 2.5s transition → 5s globe.
        const transition = 2.5, codeHold = 3, globeHold = 5;
        const cycleLength = transition * 2 + codeHold + globeHold;
        const t = cycleElapsed % cycleLength;
        const toCode = ease(t / transition);
        const toGlobe = ease((t - transition - codeHold) / transition);
        animState.morph = toCode * (1 - toGlobe);
        animState.wireframe = animState.morph;
        animState.satellites = animState.morph;
        const direction = t < transition + codeHold ? 1 : -1;
        animState.swirl = direction * Math.sin(animState.morph * Math.PI) * 0.8;
        cycleElapsed += delta;
      }
    }

    smoothPointerX += (pointerX - smoothPointerX) * 0.06;
    smoothPointerY += (pointerY - smoothPointerY) * 0.06;

    uniforms.uTime.value = elapsed;
    uniforms.uMorph.value = animState.morph;
    uniforms.uSwirl.value = animState.swirl;
    uniforms.uSatellites.value = animState.satellites;
    uniforms.uGlobeAngle.value = -Math.PI / 4 + Math.sin(elapsed * 0.16) * (Math.PI / 12);

    const webSwayX = Math.sin(elapsed * 0.45) * 0.18 * animState.morph + smoothPointerX * 0.16;
    const webSwayY = Math.cos(elapsed * 0.35) * 0.07 * animState.morph - smoothPointerY * 0.12;
    uniforms.uWebTilt.value.set(webSwayX, webSwayY);

    // Keep wireframe synchronized with the 3D website sway & parallax.
    wireGroup.rotation.set(webSwayY, webSwayX, 0);
    wireGroup.scale.setScalar(uniforms.uWorkspaceScale.value);
    mainWireMat.opacity = animState.wireframe * 0.34;
    satWireMat.opacity = animState.wireframe * animState.satellites * 0.28;
    const satScale = THREE.MathUtils.lerp(0.65, 1, animState.satellites);
    satWire.scale.setScalar(satScale);

    // Preserve the scroll transition without rotating the Earth’s axis.
    root.position.y = 0.08 + scrollProgress * 0.65;
    root.position.z = -scrollProgress * 2.2;
  }

  function dispose(): void {
    scene.remove(root);
    scene.remove(dust);
    markerGeometry.dispose();
    markerMaterial.dispose();
    particleGeometry.dispose();
    particleMaterial.dispose();
    dustGeo.dispose();
    dustMat.dispose();
    mainWireGeo.dispose();
    satWireGeo.dispose();
    mainWireMat.dispose();
    satWireMat.dispose();

  }

  return { start, resize, setPointer, setScrollProgress, update, dispose };
}
