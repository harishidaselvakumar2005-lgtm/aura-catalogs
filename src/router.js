/* ==========================================
   Aura Client-Side Hash Router
   ========================================== */
import { store } from './store.js';

// Route Definitions (paths correspond to hashes, e.g. #/catalog)
const routes = {
  '/': { viewName: 'HomeView', title: 'Aura — Curated Design Objects' },
  '/catalog': { viewName: 'CatalogView', title: 'Catalog — Aura' },
  '/product/:id': { viewName: 'ProductDetailView', title: 'Product — Aura' },
  '/cart': { viewName: 'CartView', title: 'Cart — Aura' },
  '/architecture': { viewName: 'ArchitectureView', title: 'Architecture Dashboard — Aura' }
};

// Route matching function supporting dynamic parameters (e.g. /product/:id)
function matchRoute(path) {
  const pathParts = path.split('/').filter(Boolean);
  
  for (const routePath of Object.keys(routes)) {
    const routeParts = routePath.split('/').filter(Boolean);
    if (pathParts.length !== routeParts.length) continue;

    const params = {};
    let isMatch = true;

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        const paramName = routeParts[i].slice(1);
        params[paramName] = pathParts[i];
      } else if (routeParts[i] !== pathParts[i]) {
        isMatch = false;
        break;
      }
    }

    if (isMatch) {
      return { route: routes[routePath], params };
    }
  }

  // Fallback to home
  return { route: routes['/'], params: {} };
}

class Router {
  constructor() {
    this.currentParams = {};
    this.currentPath = null;
    
    // Bind hashchange listener
    window.addEventListener('hashchange', () => this.route());
  }

  async navigateTo(url) {
    // If navigating via JS, we just change the hash
    window.location.hash = url.startsWith('#') ? url : '#' + url;
  }

  async route() {
    // Extract path from hash
    let path = window.location.hash.slice(1) || '/';
    if (!path.startsWith('/')) {
      path = '/' + path;
    }
    
    this.currentPath = path;
    const match = matchRoute(path);
    
    store.log('Router', `Navigating to hash: #${path}`);
    document.title = match.route.title;
    this.currentParams = match.params;

    // Load and render view
    const appEl = document.getElementById('app');
    if (!appEl) return;

    // Fade out transition
    appEl.classList.add('fade-out');
    
    // Wait for fade out animation (200ms)
    await new Promise(resolve => setTimeout(resolve, 200));

    try {
      // Import the view dynamically
      const module = await import(`./views/${match.route.viewName}.js`);
      const ViewClass = module.default;
      const viewInstance = new ViewClass(match.params);
      
      // Render layout components
      const navbarModule = await import('./components/Navbar.js');
      const footerModule = await import('./components/Footer.js');
      const cartDrawerModule = await import('./components/CartDrawer.js');
      const toastModule = await import('./components/Toast.js');

      const Navbar = navbarModule.default;
      const Footer = footerModule.default;
      const CartDrawer = cartDrawerModule.default;
      const ToastContainer = toastModule.ToastContainer;

      // Update innerHTML
      appEl.innerHTML = `
        ${Navbar.render()}
        <main>
          <div class="container">
            ${await viewInstance.render()}
          </div>
        </main>
        ${Footer.render()}
        ${CartDrawer.render()}
        ${ToastContainer.render()}
      `;

      // Mount components and view
      Navbar.init();
      CartDrawer.init();
      viewInstance.init?.();
      
      // Update links to show active status
      this.updateActiveLinks();

    } catch (err) {
      console.error(err);
      appEl.innerHTML = `
        <div style="padding: 100px; text-align: center;">
          <h2>Error loading page</h2>
          <p>${err.message}</p>
          <a href="#/" class="btn btn-primary" style="margin-top: 20px;">Return Home</a>
        </div>
      `;
    }

    // Fade in
    appEl.classList.remove('fade-out');
    window.scrollTo(0, 0);
  }

  updateActiveLinks() {
    let path = window.location.hash.slice(1) || '/';
    if (!path.startsWith('/')) {
      path = '/' + path;
    }

    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      // Normalize href to path format for comparison
      let linkPath = href.replace('#', '') || '/';
      if (!linkPath.startsWith('/')) linkPath = '/' + linkPath;

      if (linkPath === path || (path.startsWith(linkPath) && linkPath !== '/')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

export const router = new Router();
