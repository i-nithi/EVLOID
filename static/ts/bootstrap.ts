/*
 * Critical-path bootstrap.
 *
 * The document already contains the complete semantic hero and navigation.
 * Keep this entry deliberately dependency-free so HTML and critical CSS can
 * paint before the interaction runtime, GSAP, or any WebGL code is fetched.
 */
const startApplication = (): void => {
  // Two frames establish a paint boundary; this is scheduling, not a timed
  // delay. The interactive runtime remains loaded immediately afterwards.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    void import('./main');
    // The launcher is fixed and visible from first paint. Initialise its small
    // interaction module independently of the larger animation runtime so a
    // visitor's first click is never lost while that runtime is loading.
    void import('./chat').then(({ initChat }) => initChat());
  }));
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApplication, { once: true });
} else {
  startApplication();
}
