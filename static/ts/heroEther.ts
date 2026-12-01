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
}

/** Rasterize a compact developer workspace into particle targets once at startup. */
function buildWebsiteTargets(totalCount: number): LayoutTarget[] {
  const canvas = document.createElement('canvas');
  canvas.width = 1440; canvas.height = 760;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  if (!ctx) throw new Error('Unable to create workspace particle targets');
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(235,242,255,.75)';
  ctx.fillStyle = 'rgba(235,242,255,.86)';
  ctx.font = '16px monospace'; ctx.textBaseline = 'middle';
  const line = (x1: number, y1: number, x2: number, y2: number): void => {
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  };
  const text = (value: string, x: number, y: number, alpha = .8): void => {
    ctx.fillStyle = `rgba(235,242,255,${alpha})`; ctx.fillText(value,x,y);
  };

  // One dominant editor: a genuine project tree, indented code and terminal.
  ctx.strokeRect(255, 70, 900, 620);
  line(255, 115, 1155, 115); line(465, 115, 465, 485); line(255, 485, 1155, 485);
  line(255, 530, 1155, 530);
  for (const x of [276, 293, 310]) {ctx.beginPath(); ctx.arc(x, 92, 3, 0, Math.PI*2); ctx.fill();}
  text('PSEUDOCODE / WORKSPACE', 344, 92, .8);
  text('main  /  app.tsx', 900, 92, .6);
  text('EXPLORER', 277, 145, .72);
  const files = ['v  pseudocode', '   v  src', '      >  components', '      >  api', '      #  app.tsx', '      #  styles.css', '   >  assets', '   #  config.ts'];
  files.forEach((item, i) => text(item, 277, 179 + i * 30, i === 4 ? 1 : .65));
  text('app.tsx  *', 490, 145, .95);
  text('typescript   UTF-8', 945, 145, .55);
  line(475, 164, 1135, 164);
  // Active file and editor guides are deliberately low contrast.
  ctx.strokeStyle = 'rgba(255,201,40,.55)';
  line(278, 294, 435, 294); line(490, 163, 580, 163);
  ctx.strokeStyle = 'rgba(235,242,255,.25)';
  line(548, 260, 548, 407); line(567, 285, 567, 380);
  ctx.strokeStyle = 'rgba(235,242,255,.75)';
  const code = [
    "01   import { createApp } from './core';",
    "02   import { experience } from './design';",
    '03',
    '04   const studio = createApp({',
    "05     name: 'PSEUDOCODE',",
    '06     craft: experience,',
    '07     build: ideas => digital(ideas)',
    '08   });',
    '09',
    '10   studio.launch();',
  ];
  code.forEach((item,i) => text(item, 490, 190 + i * 27, i === 4 ? 1 : .78));
  text('TERMINAL   OUTPUT   DEBUG', 277, 508, .7);
  text('> npm run build', 278, 557, .95);
  text('  compiling components ...', 278, 589, .7);
  text('  build complete  /  ready to deploy', 278, 621, .82);
  text('> git status', 278, 653, .95);
  text('branch main  /  clean', 665, 653, .60);
  // These two small particle groups blink independently in the shader.
  ctx.fillStyle = 'rgba(255,255,255,.95)';
  ctx.fillRect(744, 422, 4, 19); ctx.fillRect(404, 643, 4, 19);

  // Two supporting panels, set behind the editor: live preview and git state.
  ctx.strokeStyle = 'rgba(215,225,240,.62)';
  ctx.strokeRect(1188, 124, 222, 218); line(1188, 157, 1410, 157);
  text('LIVE PREVIEW', 1204, 142, .75);
  text('localhost:3000', 1208, 178, .55);
  line(1208, 191, 1388, 191); text('BUILD / CREATE', 1208, 213, .85);
  line(1208, 235, 1348, 235); line(1208, 250, 1368, 250);
  ctx.strokeRect(1208, 269, 75, 25); text('VIEW', 1215, 281, .8);
  line(1305, 281, 1388, 281); text('LIVE', 1208, 319, .7);
  ctx.strokeRect(1198, 392, 212, 190); line(1198, 425, 1410, 425);
  text('SOURCE CONTROL', 1210, 409, .75);
  text('main  *', 1210, 449, .95);
  text('+ app.tsx', 1210, 480, .7);
  text('+ styles.css', 1210, 510, .7);
  text('> commit ready', 1210, 539, .85);
  text('build passing', 1210, 564, .72);
  line(1155, 237, 1188, 237); line(1155, 493, 1198, 493);

  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const samples: LayoutTarget[] = [];
  // Two-pixel sampling keeps code strokes legible without adding draw calls.
  for (let y = 70; y < 692; y += 2) {
    for (let x = 254; x < 1412; x += 2) {
      const alpha = pixels[(y * canvas.width + x) * 4 + 3] / 255;
      if (alpha < .12) continue;
      const satellite = x >= 1180 ? 1 : 0;
      samples.push({x: (x - 705) / 300, y: (380 - y) / 300,
        z: satellite ? -.16 : 0, brightness: .48 + alpha * .5, isSatellite: satellite});
    }
  }
  if (!samples.length) throw new Error('Workspace particle target is empty');
  return Array.from({length: totalCount}, (_, i) => samples[Math.floor((i + .5) * samples.length / totalCount)]);
}

function buildWireframeLines(): { geometry: THREE.BufferGeometry; satelliteGeometry: THREE.BufferGeometry } {
  const main: number[] = [], satellites: number[] = [];
  const point = (x: number, y: number, z: number): number[] => [(x-705)/300, (380-y)/300, z];
  const line = (arr: number[], x1: number, y1: number, x2: number, y2: number, z = 0): void => {
    arr.push(...point(x1,y1,z), ...point(x2,y2,z));
  };
  const rect = (arr: number[], x: number, y: number, w: number, h: number, z = 0): void => {
    line(arr,x,y,x+w,y,z); line(arr,x+w,y,x+w,y+h,z);
    line(arr,x+w,y+h,x,y+h,z); line(arr,x,y+h,x,y,z);
  };
  rect(main,255,70,900,620); line(main,255,115,1155,115);
  line(main,465,115,465,485); line(main,255,485,1155,485); line(main,255,530,1155,530);
  rect(satellites,1188,124,222,218,-.16); line(satellites,1188,157,1410,157,-.16);
  rect(satellites,1198,392,212,190,-.16); line(satellites,1198,425,1410,425,-.16);
  line(satellites,1155,237,1188,237,-.16); line(satellites,1155,493,1198,493,-.16);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(main, 3));
  const satelliteGeometry = new THREE.BufferGeometry();
  satelliteGeometry.setAttribute('position', new THREE.Float32BufferAttribute(satellites, 3));
  return {geometry, satelliteGeometry};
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
  const dustCount = lowerPower ? 180 : 340;
  const globeRadius = 1.48;

  const websiteTargets = buildWebsiteTargets(particleCount);

  const globePositions = new Float32Array(particleCount * 3);
  const webPositions = new Float32Array(particleCount * 3);
  const seeds = new Float32Array(particleCount * 4);
  const roles = new Float32Array(particleCount * 2);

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

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uMorph: { value: 0 },
    uSwirl: { value: 0 },
    uSatellites: { value: 0 },
    uGlobeAngle: { value: -Math.PI / 4 },
    uWebTilt: { value: new THREE.Vector2(0, 0) },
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

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMorph;
      uniform float uSwirl;
      uniform float uSatellites;
      uniform float uGlobeAngle;
      uniform vec2 uWebTilt;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;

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
        vec3 viewNormal = normalize(normalMatrix * globePos);
        float facing = dot(viewNormal, normalize(-mvPosition.xyz));
        float front = smoothstep(0.0, 0.035, facing);
        float globeDepth = max(0.0, facing);
        float globeBright = aRole.x * front * mix(0.88, 1.0, globeDepth);
        float webBright = abs(aRole.y) * mix(1.0, uSatellites, isSatellite);
        // A quiet terminal shimmer and a slowly scanning editor line add life
        // without moving the code or increasing the number of draw calls.
        float terminal = 1.0 - smoothstep(-0.54, -0.26, aWebPos.y);
        float scanY = 0.45 - mod(uTime * 0.06, 0.95);
        float activeLine = exp(-abs(aWebPos.y - scanY) * 45.0) * (1.0 - terminal);
        webBright *= 0.95 + terminal * 0.05 * sin(uTime * 1.8 + aSeed.w * 6.28) + activeLine * 0.08;
        // Specific particle groups form the editor and terminal cursors. The
        // terminal's build and git rows alternate gently, as if receiving logs.
        vec2 ui = vec2(aWebPos.x * 300.0 + 705.0, 380.0 - aWebPos.y * 300.0);
        float cursorEditor = step(743.0, ui.x) * step(ui.x, 749.0) * step(421.0, ui.y) * step(ui.y, 442.0);
        float cursorTerminal = step(403.0, ui.x) * step(ui.x, 409.0) * step(642.0, ui.y) * step(ui.y, 663.0);
        float blink = 0.25 + 0.75 * step(0.0, sin(uTime * 3.2));
        webBright *= mix(1.0, blink, max(cursorEditor, cursorTerminal));
        float logRow = step(578.0, ui.y) * step(ui.y, 600.0) * step(ui.x, 650.0);
        webBright *= 1.0 - logRow * (0.08 + 0.08 * sin(uTime * 1.1));
        float previewPulse = step(1188.0, ui.x) * step(300.0, ui.y) * step(ui.y, 330.0);
        webBright *= 1.0 + previewPulse * 0.08 * sin(uTime * 1.3);
        float baseAlpha = mix(globeBright * 1.5, webBright, localMorph);

        float twinkle = 0.82 + 0.18 * sin(uTime * (1.6 + aSeed.w * 2.1) + aSeed.z * 25.0);
        vAlpha = clamp(baseAlpha * twinkle + arc * 0.16, 0.0, 1.0);
        vSilver = mix(globeDepth * 0.75, 0.85, localMorph);
        vSeed = aSeed.w;
        vGold = step(0.935, aSeed.z) * step(0.65, aRole.x) * localMorph;

        float baseSize = mix(12.0 + aRole.x * 8.2, 9.5 + abs(aRole.y) * 5.0, localMorph);
        gl_PointSize = clamp((baseSize + arc * 5.0 + vGold * 3.0) * uPixelRatio / max(1.0, -mvPosition.z), 1.4, 15.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      varying float vAlpha;
      varying float vSilver;
      varying float vSeed;
      varying float vGold;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 18.0);
        float halo = smoothstep(0.5, 0.05, d) * 0.50;
        float intensity = (core + halo) * vAlpha;

        vec3 pureWhite = vec3(1.0, 1.0, 1.0);
        vec3 coolSilver = vec3(0.76, 0.79, 0.84);
        vec3 accentGold = vec3(1.0, 0.788, 0.157);
        vec3 color = mix(coolSilver, pureWhite, clamp(core * 0.85 + vSilver * 0.25, 0.0, 1.0));
        color = mix(color, accentGold, vGold * (1.0 - core * 0.35));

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
    vertexShader: `uniform float uTime, uGlobeAngle, uPixelRatio, uMorph; varying float vVisible;
      mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { vec3 p = position; p.xz = rot2(uGlobeAngle) * p.xz;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float facing = dot(normalize(normalMatrix * p), normalize(-mv.xyz));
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

  // Ambient glittering orbital dust
  const dustPositions = new Float32Array(dustCount * 3);
  const dustSeeds = new Float32Array(dustCount * 2);
  for (let i = 0; i < dustCount; i += 1) {
    const r = 1.65 + Math.random() * 2.1;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.35;
    dustPositions[i * 3 + 1] = r * Math.cos(phi) * 0.88;
    dustPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.9;
    dustSeeds[i * 2] = Math.random();
    dustSeeds[i * 2 + 1] = Math.random();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('aDustSeed', new THREE.BufferAttribute(dustSeeds, 2));

  const dustMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: uniforms.uTime,
      uPixelRatio: uniforms.uPixelRatio,
    },
    vertexShader: /* glsl */ `
      attribute vec2 aDustSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vDustAlpha;

      void main() {
        vec3 pos = position;
        float phase = uTime * 0.28 + aDustSeed.x * 6.2831;
        pos.x += sin(phase) * 0.09;
        pos.y += cos(phase * 0.77 + aDustSeed.y * 4.0) * 0.08;
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        float glitter = pow(0.5 + 0.5 * sin(uTime * (1.8 + aDustSeed.y * 2.4) + aDustSeed.x * 19.0), 2.5);
        vDustAlpha = 0.12 + glitter * 0.45;
        gl_PointSize = clamp((6.5 + glitter * 4.5) * uPixelRatio / max(1.0, -mv.z), 1.0, 8.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying float vDustAlpha;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float glow = exp(-d * d * 16.0) * vDustAlpha;
        gl_FragColor = vec4(0.92, 0.94, 0.98, glow);
      }
    `,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  root.add(dust);

  // Subtle architectural wireframe overlays for browser windows & connectivity lines
  const { geometry: mainWireGeo, satelliteGeometry: satWireGeo } = buildWireframeLines();
  const mainWireMat = new THREE.LineBasicMaterial({
    color: 0xe5e8ee,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const satWireMat = new THREE.LineBasicMaterial({
    color: 0xc2c8d4,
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

  // The first mouse movement starts the repeating sequence. Until then the
  // globe remains in view; reduced-motion visitors keep the static globe.
  function start(): void {}
  const ease = (value: number): number => {
    const t = THREE.MathUtils.clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };

  function resize(width: number, height: number): void {
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.5 : 2);
    const aspect = width / Math.max(1, height);
    const fitScale = aspect < 0.72 ? 0.62 : aspect < 1.05 ? 0.78 : 1.0;
    root.scale.setScalar(fitScale);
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
