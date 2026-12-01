import * as THREE from 'three';
import gsap from 'gsap';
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

function buildWebsiteTargets(totalCount: number): LayoutTarget[] {
  const targets: LayoutTarget[] = [];
  const scale = totalCount / 6000;
  const n = (base: number): number => Math.max(4, Math.round(base * scale));

  // Main central floating browser window (2.7 x 1.72)
  pushRectOutline(targets, 0, 0, 0, 2.72, 1.72, n(520), 1.0, 0);
  // Chrome top bar + traffic dots + URL pill
  pushLineSegment(targets, -1.36, 0.68, 0, 1.36, 0.68, 0, n(150), 0.88, 0);
  pushRectFill(targets, -1.21, 0.77, 0.01, 0.032, 0.032, n(12), 1.0, 0);
  pushRectFill(targets, -1.14, 0.77, 0.01, 0.032, 0.032, n(12), 0.78, 0);
  pushRectFill(targets, -1.07, 0.77, 0.01, 0.032, 0.032, n(12), 0.6, 0);
  pushRectOutline(targets, 0.0, 0.77, 0.01, 0.86, 0.085, n(95), 0.72, 0);

  // Inner website navbar
  pushRectFill(targets, -1.04, 0.56, 0.02, 0.34, 0.045, n(55), 0.95, 0);
  pushRectFill(targets, 0.44, 0.56, 0.02, 0.16, 0.022, n(20), 0.65, 0);
  pushRectFill(targets, 0.68, 0.56, 0.02, 0.16, 0.022, n(20), 0.65, 0);
  pushRectFill(targets, 0.92, 0.56, 0.02, 0.16, 0.022, n(20), 0.65, 0);
  pushRectOutline(targets, 1.16, 0.56, 0.02, 0.18, 0.055, n(35), 0.9, 0);

  // Hero typography lines & CTA pills inside browser
  pushRectFill(targets, -0.74, 0.34, 0.04, 0.94, 0.085, n(240), 1.0, 0);
  pushRectFill(targets, -0.82, 0.21, 0.04, 0.78, 0.08, n(200), 0.92, 0);
  pushRectFill(targets, -0.86, 0.08, 0.03, 0.70, 0.026, n(70), 0.58, 0);
  pushRectFill(targets, -0.94, 0.02, 0.03, 0.54, 0.026, n(55), 0.52, 0);
  pushRectFill(targets, -1.03, -0.10, 0.05, 0.36, 0.085, n(110), 1.0, 0);
  pushRectOutline(targets, -0.60, -0.10, 0.05, 0.36, 0.085, n(75), 0.85, 0);

  // Editorial image showcase block on right half of browser
  pushRectOutline(targets, 0.66, 0.14, 0.05, 1.06, 0.62, n(240), 0.96, 0);
  // Subtle perspective/architectural raster inside image frame
  for (let row = 0; row < 7; row += 1) {
    const y = -0.11 + row * 0.084;
    pushLineSegment(targets, 0.19, y, 0.05, 1.13, y + (row % 2 === 0 ? 0.02 : -0.02), 0.05, n(28), 0.42, 0);
  }
  pushRectOutline(targets, 0.66, 0.14, 0.08, 0.42, 0.42, n(110), 0.95, 0);

  // Lower UI component cards row (3 modules)
  const cardXs = [-0.82, 0.0, 0.82];
  for (const cx of cardXs) {
    pushRectOutline(targets, cx, -0.49, 0.04, 0.74, 0.42, n(170), 0.88, 0);
    pushRectFill(targets, cx - 0.14, -0.37, 0.05, 0.32, 0.035, n(40), 0.92, 0);
    pushRectFill(targets, cx - 0.04, -0.46, 0.05, 0.52, 0.02, n(35), 0.54, 0);
    pushRectFill(targets, cx - 0.09, -0.53, 0.05, 0.42, 0.02, n(30), 0.48, 0);
    pushLineSegment(targets, cx - 0.28, -0.62, 0.05, cx + 0.28, -0.59, 0.05, n(26), 0.76, 0);
  }

  // Satellite 1 (Left floating mobile / UI panel)
  const leftSatX = -1.94;
  const leftSatY = -0.10;
  const leftSatZ = 0.26;
  pushRectOutline(targets, leftSatX, leftSatY, leftSatZ, 0.66, 1.12, n(220), 0.94, 1);
  pushLineSegment(targets, leftSatX - 0.33, leftSatY + 0.40, leftSatZ, leftSatX + 0.33, leftSatY + 0.40, leftSatZ, n(45), 0.78, 1);
  pushRectFill(targets, leftSatX, leftSatY + 0.22, leftSatZ + 0.02, 0.46, 0.18, n(95), 0.82, 1);
  pushRectFill(targets, leftSatX, leftSatY - 0.06, leftSatZ + 0.02, 0.46, 0.04, n(38), 0.64, 1);
  pushRectFill(targets, leftSatX - 0.06, leftSatY - 0.15, leftSatZ + 0.02, 0.34, 0.04, n(28), 0.52, 1);
  pushRectOutline(targets, leftSatX, leftSatY - 0.35, leftSatZ + 0.02, 0.46, 0.22, n(70), 0.86, 1);

  // Satellite 2 (Right floating mini browser / component card)
  const rightSatX = 1.96;
  const rightSatY = 0.26;
  const rightSatZ = 0.22;
  pushRectOutline(targets, rightSatX, rightSatY, rightSatZ, 0.88, 0.64, n(210), 0.94, 1);
  pushLineSegment(targets, rightSatX - 0.44, rightSatY + 0.20, rightSatZ, rightSatX + 0.44, rightSatY + 0.20, rightSatZ, n(55), 0.8, 1);
  pushRectFill(targets, rightSatX - 0.18, rightSatY + 0.02, rightSatZ + 0.02, 0.34, 0.20, n(85), 0.85, 1);
  pushRectFill(targets, rightSatX + 0.20, rightSatY + 0.06, rightSatZ + 0.02, 0.28, 0.04, n(32), 0.7, 1);
  pushRectFill(targets, rightSatX + 0.18, rightSatY - 0.03, rightSatZ + 0.02, 0.24, 0.04, n(28), 0.56, 1);
  pushLineSegment(targets, rightSatX - 0.34, rightSatY - 0.19, rightSatZ + 0.02, rightSatX + 0.34, rightSatY - 0.19, rightSatZ + 0.02, n(44), 0.72, 1);

  // Satellite 3 (Bottom-right micro code / API card)
  const codeSatX = 1.72;
  const codeSatY = -0.56;
  const codeSatZ = 0.34;
  pushRectOutline(targets, codeSatX, codeSatY, codeSatZ, 0.68, 0.42, n(150), 0.9, 1);
  pushRectFill(targets, codeSatX - 0.10, codeSatY + 0.08, codeSatZ + 0.02, 0.32, 0.03, n(26), 0.85, 1);
  pushRectFill(targets, codeSatX - 0.02, codeSatY - 0.01, codeSatZ + 0.02, 0.46, 0.028, n(32), 0.64, 1);
  pushRectFill(targets, codeSatX - 0.12, codeSatY - 0.10, codeSatZ + 0.02, 0.28, 0.028, n(24), 0.55, 1);

  // Connectivity particle bridges between central browser and satellite windows
  pushLineSegment(targets, -1.36, 0.05, 0.02, -1.61, -0.02, 0.24, n(45), 0.78, 1);
  pushLineSegment(targets, 1.36, 0.28, 0.02, 1.52, 0.26, 0.20, n(42), 0.78, 1);
  pushLineSegment(targets, 1.24, -0.48, 0.04, 1.38, -0.54, 0.32, n(38), 0.74, 1);

  // Fill any remaining budget as luminous floating particles around the interface
  while (targets.length < totalCount) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 1.3 + Math.random() * 1.45;
    targets.push({
      x: Math.cos(angle) * radius * 1.15,
      y: Math.sin(angle) * radius * 0.68,
      z: (Math.random() - 0.5) * 0.8,
      brightness: 0.35 + Math.random() * 0.45,
      isSatellite: Math.random() > 0.5 ? 1 : 0,
    });
  }

  return targets.slice(0, totalCount);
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
  addRect(mainVerts, 0, 0.77, 0.01, 0.86, 0.085);
  addRect(mainVerts, 1.16, 0.56, 0.02, 0.18, 0.055);
  addRect(mainVerts, -0.60, -0.10, 0.05, 0.36, 0.085);
  addRect(mainVerts, 0.66, 0.14, 0.05, 1.06, 0.62);
  addRect(mainVerts, 0.66, 0.14, 0.08, 0.42, 0.42);
  for (const cx of [-0.82, 0, 0.82]) {
    addRect(mainVerts, cx, -0.49, 0.04, 0.74, 0.42);
  }

  // Satellite frames & subtle connectivity lines
  addRect(satVerts, -1.94, -0.10, 0.26, 0.66, 1.12);
  satVerts.push(-2.27, 0.30, 0.26, -1.61, 0.30, 0.26);
  addRect(satVerts, -1.94, -0.45, 0.28, 0.46, 0.22);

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

function buildOrbitalRings(radius: number): THREE.Group {
  const rings = new THREE.Group();
  const specs = [
    { r: radius * 1.24, tiltX: 1.18, tiltZ: 0.34, opacity: 0.48, segments: 128, angles: [0.4, 3.6] },
    { r: radius * 1.40, tiltX: 1.42, tiltZ: -0.52, opacity: 0.35, segments: 128, angles: [1.5, 4.9] },
    { r: radius * 1.56, tiltX: 0.92, tiltZ: 0.88, opacity: 0.26, segments: 128, angles: [2.7] },
  ];

  for (const spec of specs) {
    const pts: number[] = [];
    for (let i = 0; i < spec.segments; i += 1) {
      const theta = (i / spec.segments) * Math.PI * 2;
      pts.push(Math.cos(theta) * spec.r, 0, Math.sin(theta) * spec.r);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    geo.setAttribute('aOrbit', new THREE.Float32BufferAttribute(Array.from({length: spec.segments}, (_, i) => i / spec.segments), 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {uOpacity: {value: spec.opacity}, uTime: {value: 0}},
      vertexShader: `attribute float aOrbit; varying float vOrbit; void main() { vOrbit = aOrbit; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uOpacity, uTime; varying float vOrbit; void main() {
        float distanceAlong = abs(fract(vOrbit - uTime * 0.025 + 0.5) - 0.5);
        float trail = exp(-distanceAlong * 24.0) * 0.55;
        gl_FragColor = vec4(vec3(0.82, 0.88, 0.98), uOpacity * (0.72 + trail));
      }`,
    });
    const loop = new THREE.LineLoop(geo, mat);
    loop.rotation.set(spec.tiltX, 0, spec.tiltZ);
    loop.userData.baseOpacity = spec.opacity;

    // Small glowing #FFC928 orbital nodes traveling along each silver ring.
    const nodeVerts: number[] = [];
    for (const a of spec.angles) {
      nodeVerts.push(Math.cos(a) * spec.r, 0, Math.sin(a) * spec.r);
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodeVerts, 3));
    const nodeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uOpacity: { value: 1 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        uniform float uPixelRatio;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(22.0 * uPixelRatio / max(1.0, -mv.z), 4.0, 11.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uOpacity;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float core = exp(-d * d * 24.0);
          float halo = smoothstep(0.5, 0.05, d) * 0.5;
          vec3 gold = mix(vec3(1.0, 0.788, 0.157), vec3(1.0), core * 0.65);
          gl_FragColor = vec4(gold, clamp((core + halo) * uOpacity, 0.0, 1.0));
        }
      `,
    });
    const nodes = new THREE.Points(nodeGeo, nodeMat);
    loop.add(nodes);

    rings.add(loop);
  }

  return rings;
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
    uGlobeAngle: { value: -1.0 },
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

        // Rotate globe smoothly around Y with slight axial tilt.
        vec3 globePos = position;
        globePos.xz = rot2(uGlobeAngle) * globePos.xz;
        globePos.yz = rot2(0.24) * globePos.yz;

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
        // pointer tilt and perspective, so rear land never shows through oceans.
        vec3 viewNormal = normalize(normalMatrix * globePos);
        float facing = dot(viewNormal, normalize(-mvPosition.xyz));
        float front = smoothstep(0.0, 0.035, facing);
        float globeDepth = max(0.0, facing);
        float globeBright = aRole.x * front * mix(0.88, 1.0, globeDepth);
        float webBright = abs(aRole.y) * mix(1.0, uSatellites, isSatellite);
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
      void main() { vec3 p = position; p.xz = rot2(uGlobeAngle) * p.xz; p.yz = rot2(0.24) * p.yz;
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

  // Fine silver orbital rings around the globe
  const orbitalRings = buildOrbitalRings(globeRadius);
  root.add(orbitalRings);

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
    rings: 1,
  };

  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let scrollProgress = 0;
  let elapsed = 0;
  let timeline: gsap.core.Timeline | null = null;

  function buildTimeline(): void {
    if (reduced || timeline) return;

    timeline = gsap.timeline({ repeat: -1 });

    // PHASE 1: Luminous Earth globe rotates with orbital rings (0s -> 4.4s)
    timeline.to(animState, { duration: 4.4, morph: 0 }, 0);

    // PHASE 2: Disintegration into swirling particles -> browser materialization (4.4s -> 9.2s)
    timeline.to(animState, { rings: 0, duration: 1.5, ease: 'power2.inOut' }, 4.4);
    timeline.to(animState, { morph: 1, duration: 4.5, ease: 'power2.inOut' }, 4.4);
    timeline.to(animState, { swirl: 1.0, duration: 2.25, ease: 'sine.out' }, 4.4);
    timeline.to(animState, { swirl: 0, duration: 2.25, ease: 'sine.in' }, 6.65);
    timeline.to(animState, { wireframe: 1, duration: 1.8, ease: 'power2.out' }, 7.3);

    // PHASE 3: Floating website interface + satellite UI modules + connectivity (9.2s -> 15.2s)
    timeline.to(animState, { satellites: 1, duration: 1.6, ease: 'power3.out' }, 9.1);

    // PHASE 4: Seamless disintegration back into the Earth globe (15.2s -> 20.0s)
    timeline.to(animState, { satellites: 0, duration: 1.15, ease: 'power2.in' }, 15.0);
    timeline.to(animState, { wireframe: 0, duration: 1.05, ease: 'power2.in' }, 15.1);
    timeline.to(animState, { morph: 0, duration: 4.3, ease: 'power2.inOut' }, 15.5);
    timeline.to(animState, { swirl: -0.9, duration: 2.15, ease: 'sine.out' }, 15.5);
    timeline.to(animState, { swirl: 0, duration: 2.15, ease: 'sine.in' }, 17.65);
    timeline.to(animState, { rings: 1, duration: 1.8, ease: 'power2.out' }, 18.0);
  }

  function start(): void {
    buildTimeline();
  }

  function resize(width: number, height: number): void {
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.5 : 2);
    const aspect = width / Math.max(1, height);
    const fitScale = aspect < 0.72 ? 0.62 : aspect < 1.05 ? 0.78 : 1.0;
    root.scale.setScalar(fitScale);
  }

  function setPointer(x: number, y: number): void {
    pointerX = THREE.MathUtils.clamp(x, -1, 1);
    pointerY = THREE.MathUtils.clamp(y, -1, 1);
  }

  function setScrollProgress(progress: number): void {
    scrollProgress = THREE.MathUtils.clamp(progress, 0, 1);
  }

  function update(delta: number): void {
    if (!reduced) {
      elapsed += delta;
    }

    smoothPointerX += (pointerX - smoothPointerX) * 0.06;
    smoothPointerY += (pointerY - smoothPointerY) * 0.06;

    uniforms.uTime.value = elapsed;
    uniforms.uMorph.value = animState.morph;
    uniforms.uSwirl.value = animState.swirl;
    uniforms.uSatellites.value = animState.satellites;
    uniforms.uGlobeAngle.value = -1.0 + elapsed * 0.10 + smoothPointerX * 0.18;

    const webSwayX = Math.sin(elapsed * 0.45) * 0.18 * animState.morph + smoothPointerX * 0.16;
    const webSwayY = Math.cos(elapsed * 0.35) * 0.07 * animState.morph - smoothPointerY * 0.12;
    uniforms.uWebTilt.value.set(webSwayX, webSwayY);

    // Keep wireframe synchronized with the 3D website sway & parallax.
    wireGroup.rotation.set(webSwayY, webSwayX, 0);
    mainWireMat.opacity = animState.wireframe * 0.34;
    satWireMat.opacity = animState.wireframe * animState.satellites * 0.28;
    const satScale = THREE.MathUtils.lerp(0.65, 1, animState.satellites);
    satWire.scale.setScalar(satScale);

    // Subtle orbital ring rotation & visibility.
    orbitalRings.visible = animState.rings > 0.01;
    orbitalRings.rotation.y = elapsed * 0.14;
    orbitalRings.children.forEach((child, index) => {
      const line = child as THREE.LineLoop;
      line.rotation.y = elapsed * (0.12 + index * 0.06) * (index % 2 === 0 ? 1 : -1);
      const mat = line.material as THREE.ShaderMaterial;
      mat.uniforms.uOpacity.value = (line.userData.baseOpacity as number) * animState.rings;
      mat.uniforms.uTime.value = elapsed;
      const nodes = line.children[0] as THREE.Points | undefined;
      if (nodes) {
        const nodeMat = nodes.material as THREE.ShaderMaterial;
        nodeMat.uniforms.uOpacity.value = animState.rings;
        nodeMat.uniforms.uPixelRatio.value = uniforms.uPixelRatio.value;
      }
    });

    // Subtle global parallax & scroll transition depth.
    root.rotation.y = smoothPointerX * 0.11;
    root.rotation.x = smoothPointerY * 0.07 - scrollProgress * 0.25;
    root.position.y = 0.08 + scrollProgress * 0.65;
    root.position.z = -scrollProgress * 2.2;
  }

  function dispose(): void {
    timeline?.kill();
    timeline = null;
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
    orbitalRings.children.forEach((child) => {
      const line = child as THREE.LineLoop;
      line.geometry.dispose();
      (line.material as THREE.Material).dispose();
      const nodes = line.children[0] as THREE.Points | undefined;
      if (nodes) {
        nodes.geometry.dispose();
        (nodes.material as THREE.Material).dispose();
      }
    });
  }

  return { start, resize, setPointer, setScrollProgress, update, dispose };
}
