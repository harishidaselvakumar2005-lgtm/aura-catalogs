/* ==========================================
   Aura Main Application Bootstrapper
   ========================================== */
import { store } from './store.js';
import { router } from './router.js';

// Apply the user's preferred theme color scheme on startup
store.applyTheme();

// Log system bootstrapping
store.log('System', 'Bootstrapping application components...');

// Set default hash on launch
if (!window.location.hash) {
  window.location.hash = '#/';
}

// Bind DOM loaded hook
document.addEventListener('DOMContentLoaded', () => {
  store.log('System', 'DOM ready, launching router lifecycle');
  router.route();
});

// For immediate routing (in case DOMContentLoaded already fired)
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  store.log('System', 'Application launched in hot state');
  router.route();
}
