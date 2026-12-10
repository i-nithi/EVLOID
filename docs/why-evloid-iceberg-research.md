# Why EVLOID — iceberg scene research (phase one)

## Reference review and licence

The reviewed reference is `souranyp-stack/lost-at-sea` (cloned 10 December 2026). It is a React + TypeScript + Vite project. Its `package.json` identifies Three.js, Rapier 2D and GSAP. No `LICENSE`, `COPYING`, package licence field, or licence statement was present in the repository root or supplied documentation at review time. Therefore no reference source code, shaders, textures, imagery, audio, or other assets are reused in EVLOID. Its publicly described behaviour is treated only as research inspiration.

## What the reference actually uses

- `src/sank/SankEngine.ts` owns an imperative simulation loop outside React. It runs a fixed 60 Hz clock with accumulator/substeps.
- `src/engine/fluid/FlipFluid.ts` implements a CPU 2D FLIP/PIC particle fluid on a MAC grid, not a simple height-field shader. Its pressure solve, particle separation and fluid-obstacle interface permit breaking waves and spray.
- `src/engine/physics/Bodies.ts` uses Rapier 2D rigid bodies. Local fluid-level samples drive buoyancy; fluid-relative linear/angular drag and water displacement couple bodies and fluid.
- `src/engine/WindowManager.ts` samples real draggable-window position each frame, smooths and clamps velocity/acceleration, then adds the opposite acceleration as an inertial force in the tank frame. Its tilt changes effective gravity.
- `src/sank/PhoneMotion.ts` maps `devicemotion` axes by screen orientation, removes slowly varying gravity when necessary and requests iOS permission from a user gesture.
- `src/engine/render/AquaRenderer.ts` is a multipass Three.js renderer: environment/solids, refraction copies, particle density splat, blur and a composite shader. The documented effects include depth absorption, refraction, caustics, foam, meniscus and rays. It renders water with GLSL, but the fluid state itself is CPU simulation.
- The reference preallocates render targets at maximum size, caps pixel ratio, warms shaders, adapts quality and reduces solver work on touch devices. It uses 2D canvas for the wallpaper reflection.

## Proposed original EVLOID pipeline

The phase-one component is an isolated, lazy-loaded 2D visual study (`static/ts/icebergScene.ts`). It contains no borrowed code or assets. It validates the page’s layout, loading boundary and reduced-motion fallback only; it is not presented as the final physics scene.

For the production scene, use a separate Three.js dynamic import only when the scene enters the viewport:

1. Start with an original GPU height-field water simulation (ping-pong floating-point render targets) for responsive surface slosh. Feed pointer/container acceleration as impulses and boundary damping. Escalate to a particle/FLIP method only if overturning waves/spray are essential.
2. Use Rapier 3D for a low-poly hidden iceberg collision hull. Apply buoyancy from multiple submerged sample points, water-relative drag, restoring torque, angular damping and a capped fixed timestep. This gives stable heave, pitch and roll without making the render mesh a collider.
3. Render an authored iceberg mesh with physically based ice: transmission/thickness approximation, roughness variation, subsurface-tinted depth, normal detail and screen-space/environment reflections. Use an original HDR/environment or procedural lighting; do not use reference assets.
4. Render water in a dedicated pass with Fresnel reflection, refraction, depth/Beer–Lambert absorption and normal maps produced by the simulation. Composite foam only near shore/contact/large gradients.
5. Couple the visual surface and rigid body conservatively: sample height/normal/velocity at buoyancy probes, clamp impulses and use semi-implicit integration. The scene should feel plausible rather than claim scientific ocean accuracy.

## Input, permissions and browser limits

- Desktop: use pointer drag on the scene container and `getBoundingClientRect()` deltas; movement must be opt-in to that container, not page/window movement. Browser APIs cannot reliably expose OS window acceleration.
- Mobile: request `DeviceMotionEvent.requestPermission()` only after a tap on a clearly labelled control. Handle denial/unavailability with touch drag controls. Rotate acceleration by `screen.orientation.angle`, clamp spikes and respect `prefers-reduced-motion`.
- WebGL/WebGL2, float render-target support, GPU memory, device pixel ratio and battery differ materially between browsers. Provide a static poster fallback and pause when offscreen/hidden.
- iOS may gate motion and aggressively suspend animation; no behaviour should depend on permission being granted.

## Dependencies and performance budget

The existing site already includes Three.js and GSAP. Production would add `@dimforge/rapier3d-compat` only when the physics prototype proves necessary; it must be dynamically imported with the scene, never in the homepage entry bundle. Do not add the reference’s React/Vite, Rapier 2D or opentype dependencies for this feature.

Budget: one canvas; adaptive DPR (desktop maximum 1.5–2, lower on mobile); fixed physics at 60 Hz with capped catch-up; reduced simulation grid on touch; no render-target reallocation during resize; shared materials; instanced particles/foam; `IntersectionObserver` plus Page Visibility pause; shader warm-up after first paint; quality tiers based on timing and capabilities. Keep images and WebGL assets exclusive to `/why-evloid/`.
