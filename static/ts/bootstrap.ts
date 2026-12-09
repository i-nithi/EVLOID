import { initChat } from './chat';
import { initChatLauncherTheme } from './chatLauncher';

/*
 * Critical-path bootstrap.
 *
 * The document already contains the complete semantic hero and navigation.
 * Keep this entry deliberately dependency-free so HTML and critical CSS can
 * paint before the interaction runtime, GSAP, or any WebGL code is fetched.
 */
const startApplication = (): void => {
  // The fixed launcher is immediately actionable. Keep its small controller in
  // the entry bundle so an early click cannot occur before a lazy chunk loads.
  initChat();
  initChatLauncherTheme();
  // Two frames establish a paint boundary; this is scheduling, not a timed
  // delay. The interactive runtime remains loaded immediately afterwards.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    void import('./main');
  }));
};

// This module is placed after the launcher markup. Initialise immediately so
// the first visible click is never lost in the DOMContentLoaded boundary.
startApplication();
