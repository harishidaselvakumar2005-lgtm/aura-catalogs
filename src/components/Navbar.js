/* ==========================================
   Aura Navbar Component
   ========================================== */
import { store } from '../store.js';

class Navbar {
  render() {
    const cartCount = store.getCartCount();
    const themeIcon = store.theme === 'dark' 
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

    return `
      <nav class="navbar">
        <div class="container navbar-container">
          <a href="#/" class="logo">
            <span class="logo-dot"></span>AURA
          </a>
          
          <ul class="nav-links">
            <li><a href="#/" class="nav-link">Home</a></li>
            <li><a href="#/catalog" class="nav-link">Catalog</a></li>
            <li><a href="#/architecture" class="nav-link">Architecture</a></li>
          </ul>

          <div class="nav-actions">
            <button id="theme-toggle" class="btn-icon" aria-label="Toggle Theme">
              ${themeIcon}
            </button>
            <button id="cart-toggle" class="btn-icon cart-btn" aria-label="Open Cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              <span id="nav-cart-badge" class="cart-badge ${cartCount > 0 ? 'has-items' : ''}">${cartCount}</span>
            </button>
          </div>
        </div>
      </nav>
    `;
  }

  init() {
    // Bind Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        store.toggleTheme();
      });
    }

    // Bind Cart Toggle Drawer
    const cartBtn = document.getElementById('cart-toggle');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('toggle-cart-drawer'));
      });
    }

    // Subscribe to store updates to dynamically adjust cart badge & theme icon
    this.unsubscribe = store.subscribe((state) => {
      const badge = document.getElementById('nav-cart-badge');
      if (badge) {
        const count = state.getCartCount();
        badge.textContent = count;
        if (count > 0) {
          badge.classList.add('has-items');
        } else {
          badge.classList.remove('has-items');
        }
      }
    });
  }
}

export default new Navbar();
