/* ==========================================
   Aura Cohesive Application Bundle
   (Bypasses CORS restrictions and Windows Registry MIME-type blocks)
   ========================================== */

(function () {
  'use strict';

  // Global namespace container
  const App = {
    store: null,
    router: null,
    assets: {},
    components: {},
    views: {}
  };

  /* ==========================================
     1. Vector Graphic Assets (SVGs)
     ========================================== */
  App.assets.getProductSVG = function (imageKey, activeColor = '#3B72FE') {
    const color = activeColor || '#3B72FE';
    
    const svgs = {
      halo_lamp: `
        <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="50" fill="${color}" opacity="0.15" filter="blur(15px)" />
          <rect x="70" y="165" width="60" height="8" rx="4" fill="currentColor" opacity="0.8" />
          <path d="M100,165 L100,140" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
          <circle cx="100" cy="90" r="45" fill="none" stroke="currentColor" stroke-width="5" />
          <circle cx="100" cy="90" r="40" fill="none" stroke="${color}" stroke-width="8" opacity="0.8" style="filter: drop-shadow(0 0 8px ${color});" />
          <circle cx="100" cy="90" r="30" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.9" />
          <circle cx="100" cy="161" r="3" fill="${color}" />
        </svg>
      `,
      keyboard: `
        <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="65" width="150" height="70" rx="8" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="4" />
          <rect x="30" y="70" width="140" height="60" rx="6" fill="currentColor" opacity="0.15" />
          <rect x="36" y="76" width="10" height="8" rx="2" fill="${color}" />
          <rect x="50" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="64" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="78" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="92" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="106" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="120" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="134" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="148" y="76" width="16" height="8" rx="2" fill="currentColor" opacity="0.6" />
          <rect x="36" y="88" width="14" height="8" rx="2" fill="currentColor" opacity="0.6" />
          <rect x="54" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="68" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="82" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="96" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="110" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="124" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="138" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="152" y="88" width="12" height="8" rx="2" fill="currentColor" opacity="0.6" />
          <rect x="36" y="100" width="18" height="8" rx="2" fill="currentColor" opacity="0.6" />
          <rect x="58" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="72" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="86" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="100" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="114" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="128" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="142" y="100" width="22" height="8" rx="2" fill="${color}" />
          <rect x="36" y="112" width="14" height="8" rx="2" fill="currentColor" opacity="0.6" />
          <rect x="54" y="112" width="12" height="8" rx="2" fill="currentColor" opacity="0.5" />
          <rect x="70" y="112" width="60" height="8" rx="2" fill="currentColor" opacity="0.3" stroke="${color}" stroke-width="1" />
          <rect x="134" y="112" width="10" height="8" rx="2" fill="currentColor" opacity="0.5" />
          <rect x="148" y="112" width="16" height="8" rx="2" fill="currentColor" opacity="0.6" />
        </svg>
      `,
      speaker: `
        <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="40" width="120" height="120" rx="16" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="4" />
          <rect x="45" y="45" width="110" height="110" rx="12" fill="currentColor" opacity="0.05" />
          <rect x="54" y="54" width="92" height="92" rx="8" fill="currentColor" opacity="0.8" />
          <circle cx="100" cy="100" r="32" fill="none" stroke="${color}" stroke-width="2" opacity="0.5" />
          <circle cx="100" cy="108" r="24" fill="currentColor" opacity="0.4" stroke="${color}" stroke-width="3" />
          <circle cx="100" cy="108" r="8" fill="currentColor" opacity="0.9" />
          <circle cx="100" cy="72" r="10" fill="currentColor" opacity="0.4" stroke="currentColor" stroke-width="2" />
          <circle cx="100" cy="72" r="3" fill="currentColor" opacity="0.9" />
          <circle cx="132" cy="64" r="2.5" fill="${color}" style="filter: drop-shadow(0 0 3px ${color});" />
        </svg>
      `,
      vase: `
        <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M100,40 C85,40 82,60 82,75 C82,90 60,110 60,135 C60,165 78,165 100,165 C122,165 140,165 140,135 C140,110 118,90 118,75 C118,60 115,40 100,40 Z" fill="${color}" opacity="0.25" stroke="currentColor" stroke-width="3" />
          <ellipse cx="100" cy="40" rx="18" ry="4" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2.5" />
          <path d="M68,120 Q100,128 132,120" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3" />
          <path d="M62,135 Q100,144 138,135" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3" />
          <path d="M68,150 Q100,158 132,150" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3" />
          <path d="M82,75 C82,90 60,110 60,135 C60,145 78,143 100,143 C122,143 140,145 140,135 C140,110 118,90 118,75 Z" fill="${color}" opacity="0.4" />
        </svg>
      `,
      chair: `
        <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M70,160 L50,180 M130,160 L150,180" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
          <path d="M100,150 L100,170 M80,170 L120,170" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
          <path d="M50,110 C50,145 70,155 100,155 C130,155 150,145 150,110 C150,95 145,90 140,85 C142,65 135,45 100,45 C65,45 58,65 60,85 C55,90 50,95 50,110 Z" fill="none" stroke="currentColor" stroke-width="3" />
          <rect x="75" y="52" width="50" height="25" rx="8" fill="${color}" opacity="0.8" stroke="currentColor" stroke-width="2" />
          <path d="M68,85 C68,85 75,115 100,115 C125,115 132,85 132,85 Z" fill="${color}" opacity="0.9" stroke="currentColor" stroke-width="2" />
          <rect x="56" y="115" width="88" height="28" rx="10" fill="${color}" stroke="currentColor" stroke-width="2" />
          <path d="M48,105 Q42,95 52,95 L62,98" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          <path d="M152,105 Q158,95 148,95 L138,98" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
        </svg>
      `,
      watch: `
        <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="84" y="20" width="32" height="160" rx="8" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.5" />
          <rect x="88" y="25" width="24" height="150" rx="4" fill="${color}" opacity="0.6" />
          <circle cx="100" cy="100" r="48" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="4.5" />
          <circle cx="100" cy="100" r="42" fill="currentColor" opacity="0.85" />
          <circle cx="100" cy="100" r="32" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.3" stroke-dasharray="4,4" />
          <circle cx="100" cy="64" r="2" fill="currentColor" />
          <circle cx="100" cy="136" r="2" fill="currentColor" />
          <circle cx="64" cy="100" r="2" fill="currentColor" />
          <circle cx="136" cy="100" r="2" fill="currentColor" />
          <line x1="100" y1="100" x2="100" y2="78" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
          <line x1="100" y1="100" x2="118" y2="100" stroke="${color}" stroke-width="2" stroke-linecap="round" />
          <circle cx="100" cy="100" r="4" fill="#FFFFFF" />
          <path d="M110,120 Q100,125 90,120" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.8" />
          <text x="100" y="115" font-family="'Outfit', sans-serif" font-size="7" fill="currentColor" font-weight="700" text-anchor="middle" opacity="0.5">CHRONOS</text>
        </svg>
      `
    };
    return svgs[imageKey] || `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="${color}"/></svg>`;
  };


  /* ==========================================
     2. Store / State Management
     ========================================== */
  const PRODUCTS = [
    {
      id: 1,
      title: 'Halo Smart Glow Lamp',
      category: 'lighting',
      price: 129,
      rating: 4.8,
      reviews: 18,
      image: 'halo_lamp',
      badge: 'Best Seller',
      colors: ['#3B72FE', '#E0E0E0', '#FF5C5C'],
      description: 'An elegant lighting sculpture that syncs with your circadian rhythm. Featuring 16 million colors, touch-less gesture controls, and a solid anodized aluminum stand.',
      specs: {
        'Dimensions': '12cm x 34cm x 8cm',
        'Power Source': 'USB-C (18W)',
        'Connectivity': 'Bluetooth 5.0 & Wi-Fi',
        'Material': 'Aviation-grade Aluminum, Diffused PMMA'
      }
    },
    {
      id: 2,
      title: 'Aero 75 Mechanical Keyboard',
      category: 'workspace',
      price: 189,
      rating: 4.9,
      reviews: 42,
      image: 'keyboard',
      badge: 'Premium',
      colors: ['#282A36', '#E2E8F0'],
      description: 'A tactile masterpiece engineered for typing enthusiasts. Outfitted with pre-lubed linear silent switches, hot-swappable sockets, and double-shot PBT keycaps.',
      specs: {
        'Layout': '75% ANSI layout (84 keys)',
        'Switches': 'Gateron Silent Black (Linear)',
        'Battery': '4000mAh (Up to 200 hours)',
        'Backlight': 'South-facing RGB (18 modes)'
      }
    },
    {
      id: 3,
      title: 'Sona Walnut Audio Speaker',
      category: 'audio',
      price: 249,
      rating: 4.7,
      reviews: 31,
      image: 'speaker',
      badge: 'Hi-Fi',
      colors: ['#8B5A2B', '#111111'],
      description: 'Studio-grade audio wrapped in a handcrafted black walnut enclosure. Custom dual drivers offer a full sound stage with deep, distortion-free bass.',
      specs: {
        'Frequency Response': '45Hz - 20kHz',
        'Output Power': '50W RMS',
        'Inputs': 'Bluetooth 5.2, AUX 3.5mm, Optical',
        'Cabinet': 'Hand-sanded Natural Walnut Veneer'
      }
    },
    {
      id: 4,
      title: 'Modus Monolith Vase',
      category: 'decor',
      price: 75,
      rating: 4.5,
      reviews: 14,
      image: 'vase',
      badge: 'Limited',
      colors: ['#D7C4B7', '#5C5046'],
      description: 'Sculptural ceramic vase with a textured matte clay finish. Each item is individually wheel-thrown and wood-fired to achieve a unique organic gradient.',
      specs: {
        'Height': '26cm',
        'Weight': '1.2 kg',
        'Material': 'Coarse Stoneware Clay',
        'Finish': 'Wood-fired Matte Glaze'
      }
    },
    {
      id: 5,
      title: 'Nero Lounge Chair',
      category: 'furniture',
      price: 649,
      rating: 4.8,
      reviews: 26,
      image: 'chair',
      badge: 'Designer',
      colors: ['#1A1A1A', '#EAE6DF'],
      description: 'An iconic relaxation piece featuring a low-slung contoured seat. Crafted with premium full-grain leather cushions and a bent walnut plywood shell.',
      specs: {
        'Dimensions': '85cm x 85cm x 80cm',
        'Frame': 'Molded Plywood (7-ply Walnut)',
        'Upholstery': 'Premium Full-Grain Aniline Leather',
        'Base': 'Die-cast black painted aluminum'
      }
    },
    {
      id: 6,
      title: 'Chronos Horizon Smartwatch',
      category: 'accessories',
      price: 299,
      rating: 4.6,
      reviews: 58,
      image: 'watch',
      badge: 'New',
      colors: ['#0A0A0A', '#4A5D4E', '#B3B3B3'],
      description: 'A hybrid smartwatch featuring a matte titanium body and a dual-layer power display. Tracks health vitals, sleeping stages, and activities with high-precision GPS.',
      specs: {
        'Display': '1.4" AMOLED + FSTN Screen',
        'Battery Life': 'Up to 3 days (Smart), 30 days (Essential)',
        'Water Resistance': '5 ATM (Swim proof)',
        'Case Material': 'Grade 5 Titanium Alloy'
      }
    }
  ];

  class Store {
    constructor() {
      this.products = PRODUCTS;
      this.cart = this.loadCart();
      this.theme = localStorage.getItem('aura-theme') || 'dark';
      this.telemetryLogs = [];
      this.subscribers = new Set();
      this.log('Store', 'Initialized state store successfully');
    }

    loadCart() {
      try {
        const saved = localStorage.getItem('aura-cart');
        return saved ? JSON.parse(saved) : [];
      } catch (e) {
        return [];
      }
    }

    saveCart() {
      localStorage.setItem('aura-cart', JSON.stringify(this.cart));
      this.notify();
    }

    getCartTotal() {
      return this.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }

    getCartCount() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    addToCart(productId, quantity = 1, color = null) {
      const product = this.products.find(p => p.id === productId);
      if (!product) return;
      const selectedColor = color || product.colors[0];
      const existingIdx = this.cart.findIndex(
        item => item.product.id === productId && item.color === selectedColor
      );
      if (existingIdx > -1) {
        this.cart[existingIdx].quantity += quantity;
      } else {
        this.cart.push({ product, quantity, color: selectedColor });
      }
      this.log('Cart', `Added ${product.title} (${selectedColor}) x${quantity}`);
      this.saveCart();
    }

    updateCartQty(productId, color, delta) {
      const idx = this.cart.findIndex(
        item => item.product.id === productId && item.color === color
      );
      if (idx === -1) return;
      this.cart[idx].quantity += delta;
      if (this.cart[idx].quantity <= 0) {
        this.cart.splice(idx, 1);
        this.log('Cart', `Removed product ID ${productId}`);
      } else {
        this.log('Cart', `Updated product ID ${productId} qty by ${delta}`);
      }
      this.saveCart();
    }

    removeFromCart(productId, color) {
      this.cart = this.cart.filter(
        item => !(item.product.id === productId && item.color === color)
      );
      this.log('Cart', `Removed product ID ${productId} from cart`);
      this.saveCart();
    }

    clearCart() {
      this.cart = [];
      this.log('Cart', 'Cleared all items in cart');
      this.saveCart();
    }

    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('aura-theme', this.theme);
      this.applyTheme();
      this.log('Theme', `Switched theme to: ${this.theme}`);
      this.notify();
    }

    applyTheme() {
      document.body.classList.toggle('light-theme', this.theme === 'light');
    }

    subscribe(fn) {
      this.subscribers.add(fn);
      return () => this.subscribers.delete(fn);
    }

    notify() {
      this.subscribers.forEach(fn => fn(this));
    }

    log(source, message) {
      const timestamp = new Date().toLocaleTimeString();
      this.telemetryLogs.push({ timestamp, source, message });
      if (this.telemetryLogs.length > 50) this.telemetryLogs.shift();
      this.notify();
    }

    getLogs() {
      return this.telemetryLogs;
    }
  }

  App.store = new Store();


  /* ==========================================
     3. Global UI Components
     ========================================== */
  App.components.Navbar = {
    render() {
      const cartCount = App.store.getCartCount();
      const themeIcon = App.store.theme === 'dark'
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
    },
    init() {
      document.getElementById('theme-toggle')?.addEventListener('click', () => {
        App.store.toggleTheme();
      });

      document.getElementById('cart-toggle')?.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('toggle-cart-drawer'));
      });

      this.unsubscribe = App.store.subscribe((state) => {
        const badge = document.getElementById('nav-cart-badge');
        if (badge) {
          const count = state.getCartCount();
          badge.textContent = count;
          badge.classList.toggle('has-items', count > 0);
        }
      });
    }
  };

  App.components.CartDrawer = {
    render() {
      return `
        <div id="cart-drawer-overlay" class="cart-drawer-overlay">
          <div class="cart-drawer">
            <div class="cart-header">
              <h3 class="cart-title">Your Cart</h3>
              <button id="cart-close" class="cart-close-btn" aria-label="Close Cart">&times;</button>
            </div>
            <div id="cart-drawer-body" class="cart-body"></div>
            <div id="cart-drawer-footer" class="cart-footer"></div>
          </div>
        </div>
      `;
    },
    init() {
      const overlay = document.getElementById('cart-drawer-overlay');
      const closeBtn = document.getElementById('cart-close');
      if (!overlay) return;

      const toggleDrawer = () => {
        overlay.classList.toggle('active');
        if (overlay.classList.contains('active')) {
          this.updateDrawerContent();
        }
      };

      document.addEventListener('toggle-cart-drawer', toggleDrawer);
      closeBtn?.addEventListener('click', toggleDrawer);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) toggleDrawer();
      });

      const bodyEl = document.getElementById('cart-drawer-body');
      bodyEl?.addEventListener('click', (e) => {
        const target = e.target;
        const itemEl = target.closest('.cart-item');
        if (!itemEl) return;
        const id = parseInt(itemEl.dataset.id);
        const color = itemEl.dataset.color;

        if (target.classList.contains('qty-minus') || target.closest('.qty-minus')) {
          App.store.updateCartQty(id, color, -1);
        }
        if (target.classList.contains('qty-plus') || target.closest('.qty-plus')) {
          App.store.updateCartQty(id, color, 1);
        }
        if (target.classList.contains('cart-item-remove') || target.closest('.cart-item-remove')) {
          App.store.removeFromCart(id, color);
        }
      });

      this.unsubscribe = App.store.subscribe(() => {
        if (overlay.classList.contains('active')) {
          this.updateDrawerContent();
        }
      });

      this.updateDrawerContent();
    },
    updateDrawerContent() {
      const bodyEl = document.getElementById('cart-drawer-body');
      const footerEl = document.getElementById('cart-drawer-footer');
      if (!bodyEl || !footerEl) return;

      const cartItems = App.store.cart;

      if (cartItems.length === 0) {
        bodyEl.innerHTML = `
          <div class="cart-empty">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            <p>Your bag is empty.</p>
            <a href="#/catalog" class="btn btn-secondary">Browse Objects</a>
          </div>
        `;
        footerEl.style.display = 'none';
        return;
      }

      footerEl.style.display = 'block';

      bodyEl.innerHTML = `
        <div class="cart-items-list">
          ${cartItems.map(item => {
            const product = item.product;
            return `
              <div class="cart-item" data-id="${product.id}" data-color="${item.color}">
                <div class="cart-item-img-wrap">
                  ${App.assets.getProductSVG(product.image, item.color)}
                </div>
                <div class="cart-item-details">
                  <div>
                    <h4 class="cart-item-title">${product.title}</h4>
                    <div class="cart-item-cat">${product.category} / <span style="background: ${item.color}; display: inline-block; width: 8px; height: 8px; border-radius: 50%; border: 1px solid var(--border-hover);"></span></div>
                  </div>
                  <div class="cart-item-bottom">
                    <div class="cart-item-qty">
                      <button class="qty-btn qty-minus">−</button>
                      <span class="qty-val">${item.quantity}</span>
                      <button class="qty-btn qty-plus">+</button>
                    </div>
                    <span class="cart-item-price">$${product.price * item.quantity}</span>
                  </div>
                  <button class="cart-item-remove">Remove</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      footerEl.innerHTML = `
        <div class="cart-total-row">
          <span class="cart-total-label">Subtotal</span>
          <span class="cart-total-price">$${App.store.getCartTotal()}</span>
        </div>
        <div class="cart-actions">
          <button id="checkout-btn" class="btn btn-primary">Proceed to Checkout</button>
          <button id="clear-cart-btn" class="btn btn-secondary" style="margin-top: 4px;">Clear Cart</button>
        </div>
      `;

      document.getElementById('checkout-btn')?.addEventListener('click', () => {
        App.components.Toast.show('Checkout completed! Thank you for ordering.', 'success');
        App.store.clearCart();
        document.getElementById('cart-drawer-overlay').classList.remove('active');
      });

      document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
        App.store.clearCart();
      });
    }
  };

  App.components.Footer = {
    render() {
      return `
        <footer class="footer">
          <div class="container footer-container">
            <div class="footer-copy">
              <span style="font-weight: 700; color: var(--text-primary);">AURA</span>
              <span>&copy; ${new Date().getFullYear()} Aura Inc. All rights reserved. | Developed by Harishida</span>
            </div>
            <ul class="footer-links">
              <li><a href="#/" class="footer-link">Home</a></li>
              <li><a href="#/catalog" class="footer-link">Catalog</a></li>
              <li><a href="#/architecture" class="footer-link">Architecture</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" class="footer-link">GitHub</a></li>
            </ul>
          </div>
        </footer>
      `;
    }
  };

  App.components.Toast = {
    render() {
      return `<div id="toast-container" class="toast-container"></div>`;
    },
    show(message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toastEl = document.createElement('div');
      toastEl.className = `toast toast-${type}`;
      const icon = type === 'success'
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--error)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`;

      toastEl.innerHTML = `${icon}<span class="toast-message">${message}</span>`;
      container.appendChild(toastEl);

      setTimeout(() => {
        toastEl.classList.add('toast-out');
        toastEl.addEventListener('animationend', () => {
          toastEl.remove();
        });
      }, 3000);
    }
  };


  /* ==========================================
     4. App Views
     ========================================== */

  // 4.1 Home View
  class HomeView {
    async render() {
      const featured = [...App.store.products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
      const hero = App.store.products[0];

      return `
        <section class="hero">
          <div>
            <span class="hero-subtitle">Artisanal & Engineered</span>
            <h1 class="hero-title">Designed for the <span class="text-gradient">Modern Mind</span></h1>
            <p class="hero-description">
              A meticulously curated catalog of premium workspace objects, acoustic structures, and smart lighting that elevate your everyday atmosphere.
            </p>
            <div class="hero-actions">
              <a href="#/catalog" class="btn btn-primary">Explore Catalog</a>
              <a href="#/architecture" class="btn btn-secondary">System Arch</a>
            </div>
          </div>
          <div class="hero-img-wrap">
            <div class="hero-glow"></div>
            <div class="hero-img">
              ${App.assets.getProductSVG(hero.image, '#3B72FE')}
            </div>
          </div>
        </section>

        <section class="home-section">
          <div class="section-header">
            <h2 class="section-title">Shop by Category</h2>
          </div>
          <div class="category-grid">
            <a href="#/catalog?category=lighting" class="category-card">
              <div class="category-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              </div>
              <h3 class="category-title">Smart Lighting</h3>
              <span class="category-count">1 Object</span>
            </a>
            <a href="#/catalog?category=workspace" class="category-card">
              <div class="category-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="12" x="2" y="4" rx="2"/><path d="M6 12h12"/><path d="M12 4v8"/></svg>
              </div>
              <h3 class="category-title">Workspace</h3>
              <span class="category-count">1 Object</span>
            </a>
            <a href="#/catalog?category=audio" class="category-card">
              <div class="category-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="13" r="3"/><path d="M12 7h.01"/></svg>
              </div>
              <h3 class="category-title">Acoustics</h3>
              <span class="category-count">1 Object</span>
            </a>
            <a href="#/catalog?category=decor" class="category-card">
              <div class="category-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.886H3.894l5.018 3.646L7 18.418l5-3.636 5 3.636-1.912-5.886 5.018-3.646h-6.194L12 3Z"/></svg>
              </div>
              <h3 class="category-title">Decor</h3>
              <span class="category-count">1 Object</span>
            </a>
          </div>
        </section>

        <section class="home-section">
          <div class="section-header">
            <h2 class="section-title">Featured Objects</h2>
            <a href="#/catalog" class="btn btn-secondary">View All</a>
          </div>
          <div class="products-grid">
            ${featured.map(product => `
              <div class="product-card">
                <a href="#/product/${product.id}" class="product-card-image-wrap">
                  <span class="product-card-badge">${product.badge}</span>
                  <div class="product-card-image">
                    ${App.assets.getProductSVG(product.image, product.colors[0])}
                  </div>
                </a>
                <div class="product-card-info">
                  <span class="product-card-cat">${product.category}</span>
                  <h3 class="product-card-title">
                    <a href="#/product/${product.id}">${product.title}</a>
                  </h3>
                  <div class="product-card-bottom">
                    <span class="product-card-price">$${product.price}</span>
                    <button class="product-card-add-btn add-to-cart-quick" data-id="${product.id}" aria-label="Add to cart">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }
    init() {
      document.querySelectorAll('.add-to-cart-quick').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const id = parseInt(btn.dataset.id);
          const product = App.store.products.find(p => p.id === id);
          if (product) {
            App.store.addToCart(id, 1, product.colors[0]);
            App.components.Toast.show(`${product.title} added to cart!`, 'success');
          }
        });
      });
    }
  }
  App.views.HomeView = HomeView;

  // 4.2 Catalog View
  class CatalogView {
    constructor() {
      this.searchQuery = '';
      this.selectedCategories = [];
      this.minPrice = 0;
      this.maxPrice = 1000;
      this.sortBy = 'rating-desc';
    }
    async render() {
      const hashParts = window.location.hash.split('?');
      const queryString = hashParts[1] || '';
      const params = new URLSearchParams(queryString);
      const catQuery = params.get('category');
      if (catQuery && App.store.products.some(p => p.category === catQuery)) {
        this.selectedCategories = [catQuery];
      }

      const categories = [...new Set(App.store.products.map(p => p.category))];

      return `
        <div class="search-bar-wrap">
          <div class="search-input-container">
            <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" id="catalog-search" class="search-input" placeholder="Search curated objects..." value="${this.searchQuery}">
          </div>
        </div>

        <div class="catalog-layout">
          <aside class="filters-sidebar">
            <div class="filter-section">
              <h4 class="filter-title">Categories</h4>
              <ul class="filter-list">
                ${categories.map(cat => `
                  <li class="filter-item">
                    <label>
                      <input type="checkbox" class="category-filter" value="${cat}" ${this.selectedCategories.includes(cat) ? 'checked' : ''}>
                      <span style="text-transform: capitalize;">${cat}</span>
                    </label>
                  </li>
                `).join('')}
              </ul>
            </div>
            <div class="filter-section">
              <h4 class="filter-title">Price Range</h4>
              <div class="price-range-inputs">
                <input type="number" id="price-min" placeholder="Min" min="0" value="${this.minPrice}">
                <span style="color: var(--text-muted);">—</span>
                <input type="number" id="price-max" placeholder="Max" min="0" value="${this.maxPrice}">
              </div>
            </div>
            <button id="reset-filters" class="btn btn-secondary" style="width: 100%; font-size: 13px; padding: 10px;">Reset Filters</button>
          </aside>

          <div>
            <div class="catalog-header">
              <span id="results-count" class="results-count">Showing all products</span>
              <select id="catalog-sort" class="sort-select">
                <option value="rating-desc" ${this.sortBy === 'rating-desc' ? 'selected' : ''}>Featured / Top Rated</option>
                <option value="price-asc" ${this.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price-desc" ${this.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
              </select>
            </div>
            <div id="catalog-grid" class="products-grid"></div>
          </div>
        </div>
      `;
    }
    init() {
      const searchInput = document.getElementById('catalog-search');
      const catCheckboxes = document.querySelectorAll('.category-filter');
      const minPriceInput = document.getElementById('price-min');
      const maxPriceInput = document.getElementById('price-max');
      const sortSelect = document.getElementById('catalog-sort');
      const resetBtn = document.getElementById('reset-filters');

      searchInput?.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.filterProducts();
      });

      catCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
          this.selectedCategories = Array.from(catCheckboxes).filter(c => c.checked).map(c => c.value);
          this.filterProducts();
        });
      });

      const onPriceChange = () => {
        this.minPrice = parseFloat(minPriceInput.value) || 0;
        this.maxPrice = parseFloat(maxPriceInput.value) || 1000;
        this.filterProducts();
      };
      minPriceInput?.addEventListener('input', onPriceChange);
      maxPriceInput?.addEventListener('input', onPriceChange);

      sortSelect?.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.filterProducts();
      });

      resetBtn?.addEventListener('click', () => {
        this.searchQuery = '';
        this.selectedCategories = [];
        this.minPrice = 0;
        this.maxPrice = 1000;
        this.sortBy = 'rating-desc';
        if (searchInput) searchInput.value = '';
        catCheckboxes.forEach(cb => cb.checked = false);
        if (minPriceInput) minPriceInput.value = 0;
        if (maxPriceInput) maxPriceInput.value = 1000;
        if (sortSelect) sortSelect.value = 'rating-desc';
        window.location.hash = '#/catalog';
        this.filterProducts();
      });

      document.getElementById('catalog-grid')?.addEventListener('click', (e) => {
        const addBtn = e.target.closest('.add-to-cart-quick');
        if (!addBtn) return;
        e.preventDefault();
        const id = parseInt(addBtn.dataset.id);
        const product = App.store.products.find(p => p.id === id);
        if (product) {
          App.store.addToCart(id, 1, product.colors[0]);
          App.components.Toast.show(`${product.title} added to cart!`, 'success');
        }
      });

      this.filterProducts();
    }
    filterProducts() {
      const gridEl = document.getElementById('catalog-grid');
      const countEl = document.getElementById('results-count');
      if (!gridEl) return;

      App.store.log('Catalog', `Filtering catalog: search="${this.searchQuery}"`);

      let list = App.store.products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(this.searchQuery) || product.description.toLowerCase().includes(this.searchQuery);
        const matchesCategory = this.selectedCategories.length === 0 || this.selectedCategories.includes(product.category);
        const matchesPrice = product.price >= this.minPrice && product.price <= this.maxPrice;
        return matchesSearch && matchesCategory && matchesPrice;
      });

      if (this.sortBy === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (this.sortBy === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else {
        list.sort((a, b) => b.rating - a.rating);
      }

      if (countEl) countEl.textContent = `${list.length} Objects Found`;

      if (list.length === 0) {
        gridEl.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--text-secondary);">
            <p>No objects match your filters.</p>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = list.map(product => `
        <div class="product-card">
          <a href="#/product/${product.id}" class="product-card-image-wrap">
            <span class="product-card-badge">${product.badge}</span>
            <div class="product-card-image">
              ${App.assets.getProductSVG(product.image, product.colors[0])}
            </div>
          </a>
          <div class="product-card-info">
            <span class="product-card-cat">${product.category}</span>
            <h3 class="product-card-title">
              <a href="#/product/${product.id}">${product.title}</a>
            </h3>
            <div class="product-card-bottom">
              <span class="product-card-price">$${product.price}</span>
              <button class="product-card-add-btn add-to-cart-quick" data-id="${product.id}">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }
  App.views.CatalogView = CatalogView;

  // 4.3 Product Detail View
  class ProductDetailView {
    constructor(params) {
      this.productId = parseInt(params.id);
      this.product = App.store.products.find(p => p.id === this.productId);
      if (this.product) this.selectedColor = this.product.colors[0];
    }
    async render() {
      if (!this.product) {
        return `
          <div style="padding: 100px 0; text-align: center;">
            <h2>Object Not Found</h2>
            <a href="#/catalog" class="btn btn-primary" style="margin-top: 24px;">Return to Catalog</a>
          </div>
        `;
      }
      const p = this.product;
      const stars = Array(5).fill(0).map((_, i) => `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${i < Math.floor(p.rating) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2Z"/></svg>`).join('');

      return `
        <div style="margin-bottom: 24px;">
          <a href="#/catalog" class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">Back to Catalog</a>
        </div>
        <div class="detail-layout">
          <div class="product-gallery">
            <div id="main-image-viewport" class="main-image-wrap">
              ${App.assets.getProductSVG(p.image, this.selectedColor)}
            </div>
          </div>
          <div class="product-info-panel">
            <span class="product-detail-cat">${p.category}</span>
            <h1 class="product-detail-title">${p.title}</h1>
            <div class="product-rating">
              <div class="rating-stars">${stars}</div>
              <span class="rating-text">${p.rating} (${p.reviews} reviews)</span>
            </div>
            <div class="product-detail-price">$${p.price}</div>
            <p class="product-detail-desc">${p.description}</p>
            
            <div class="product-option-section">
              <h4 class="option-title">Finish / Color</h4>
              <div class="option-colors">
                ${p.colors.map(c => `<button class="color-dot ${c === this.selectedColor ? 'active' : ''}" style="background-color: ${c};" data-color="${c}"></button>`).join('')}
              </div>
            </div>

            <div class="product-option-section" style="margin-bottom: 40px;">
              <h4 class="option-title">Specifications</h4>
              <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: var(--text-secondary);">
                <tbody>
                  ${Object.entries(p.specs).map(([k, v]) => `<tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 10px 0; font-weight: 500; color: var(--text-primary);">${k}</td><td style="padding: 10px 0; text-align: right;">${v}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div class="buy-actions">
              <button id="add-to-cart-detail" class="btn btn-primary">Add to Bag</button>
            </div>
          </div>
        </div>
      `;
    }
    init() {
      if (!this.product) return;
      const viewport = document.getElementById('main-image-viewport');
      const dots = document.querySelectorAll('.color-dot');

      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          dots.forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
          this.selectedColor = dot.dataset.color;
          if (viewport) viewport.innerHTML = App.assets.getProductSVG(this.product.image, this.selectedColor);
        });
      });

      document.getElementById('add-to-cart-detail')?.addEventListener('click', () => {
        App.store.addToCart(this.product.id, 1, this.selectedColor);
        App.components.Toast.show(`${this.product.title} added!`, 'success');
        document.dispatchEvent(new CustomEvent('toggle-cart-drawer'));
      });
    }
  }
  App.views.ProductDetailView = ProductDetailView;

  // 4.4 Cart View
  class CartView {
    async render() {
      const items = App.store.cart;
      const total = App.store.getCartTotal();

      if (items.length === 0) {
        return `
          <div style="padding: 100px 0; text-align: center;">
            <h2>Your bag is empty</h2>
            <a href="#/catalog" class="btn btn-primary" style="margin-top: 24px;">Explore Catalog</a>
          </div>
        `;
      }
      return `
        <h1 style="font-size: 36px; margin-bottom: 32px;">Shopping Bag</h1>
        <div class="cart-page-layout">
          <div class="cart-page-items">
            ${items.map(item => `
              <div class="cart-item" data-id="${item.product.id}" data-color="${item.color}" style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px; display: flex; align-items: center; gap: 24px;">
                <div style="width: 100px; height: 100px;">
                  ${App.assets.getProductSVG(item.product.image, item.color)}
                </div>
                <div style="flex-grow: 1;">
                  <span style="font-size: 11px; color: var(--text-muted); text-transform: uppercase;">${item.product.category}</span>
                  <h3><a href="#/product/${item.product.id}">${item.product.title}</a></h3>
                  <span style="background: ${item.color}; display: inline-block; width: 12px; height: 12px; border-radius: 50%; border: 1px solid var(--border-hover);"></span>
                </div>
                <div style="display: flex; align-items: center; gap: 40px;">
                  <div class="cart-item-qty">
                    <button class="qty-btn qty-minus">−</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn qty-plus">+</button>
                  </div>
                  <div style="text-align: right; min-width: 80px;">
                    <div style="font-size: 18px; font-weight: 700;">$${item.product.price * item.quantity}</div>
                  </div>
                  <button class="cart-item-remove btn-icon">Remove</button>
                </div>
              </div>
            `).join('')}
          </div>
          <aside class="cart-summary-card">
            <h2>Order Summary</h2>
            <div class="summary-row"><span>Subtotal</span><span>$${total}</span></div>
            <div class="summary-row"><span>Shipping</span><span style="color: var(--success);">Free</span></div>
            <div class="summary-row total"><span>Order Total</span><span>$${total}</span></div>
            <button id="cart-page-checkout" class="btn btn-primary" style="width: 100%;">Checkout</button>
          </aside>
        </div>
      `;
    }
    init() {
      const list = document.querySelector('.cart-page-items');
      list?.addEventListener('click', (e) => {
        const target = e.target;
        const itemEl = target.closest('.cart-item');
        if (!itemEl) return;
        const id = parseInt(itemEl.dataset.id);
        const color = itemEl.dataset.color;

        if (target.classList.contains('qty-minus')) {
          App.store.updateCartQty(id, color, -1);
          App.router.route();
        }
        if (target.classList.contains('qty-plus')) {
          App.store.updateCartQty(id, color, 1);
          App.router.route();
        }
        if (target.classList.contains('cart-item-remove') || target.closest('.cart-item-remove')) {
          App.store.removeFromCart(id, color);
          App.router.route();
        }
      });
      document.getElementById('cart-page-checkout')?.addEventListener('click', () => {
        App.components.Toast.show('Order completed!', 'success');
        App.store.clearCart();
        App.router.route();
      });
    }
  }
  App.views.CartView = CartView;

  // 4.5 Architecture Telemetry View
  class ArchitectureView {
    async render() {
      const logs = App.store.getLogs();
      return `
        <div style="margin-bottom: 32px;">
          <span style="font-size: 13px; font-weight: 700; color: var(--accent-primary); text-transform: uppercase;">Internal Telemetry</span>
          <h1>System Architecture</h1>
        </div>
        <div class="arch-grid">
          <div class="arch-card">
            <h3>Router & State Logs</h3>
            <div id="telemetry-console" class="arch-log-console">
              ${logs.map(l => `<div class="arch-log-line"><span class="arch-log-time">[${l.timestamp}]</span><span style="color: var(--accent-primary);">${l.source}:</span><span>${l.message}</span></div>`).join('')}
            </div>
          </div>
          <div class="arch-card">
            <h3>Single Page Application Dataflow</h3>
            <div class="flowchart-container">
              <div class="flowchart-node">Browser Hash URL</div>
              <div class="flowchart-arrow">&darr;</div>
              <div class="flowchart-node active">Hash Router (router.js)</div>
              <div class="flowchart-arrow">&darr;</div>
              <div class="flowchart-node">Views Renderers</div>
              <div class="flowchart-arrow">&darr;</div>
              <div class="flowchart-node active">Central Store</div>
              <div class="flowchart-arrow">&darr;</div>
              <div class="flowchart-node">DOM Root (#app)</div>
            </div>
          </div>
        </div>
      `;
    }
    init() {
      const el = document.getElementById('telemetry-console');
      if (el) el.scrollTop = el.scrollHeight;

      this.unsubscribe = App.store.subscribe((state) => {
        const consoleEl = document.getElementById('telemetry-console');
        if (consoleEl) {
          consoleEl.innerHTML = state.getLogs().map(l => `<div class="arch-log-line"><span class="arch-log-time">[${l.timestamp}]</span><span style="color: var(--accent-primary);">${l.source}:</span><span>${l.message}</span></div>`).join('');
          consoleEl.scrollTop = consoleEl.scrollHeight;
        }
      });
    }
  }
  App.views.ArchitectureView = ArchitectureView;


  /* ==========================================
     5. Unified Hash Router
     ========================================== */
  const routes = {
    '/': { viewClass: App.views.HomeView, title: 'Aura — Curated Design Objects' },
    '/catalog': { viewClass: App.views.CatalogView, title: 'Catalog — Aura' },
    '/product/:id': { viewClass: App.views.ProductDetailView, title: 'Product — Aura' },
    '/cart': { viewClass: App.views.CartView, title: 'Cart — Aura' },
    '/architecture': { viewClass: App.views.ArchitectureView, title: 'Architecture Dashboard — Aura' }
  };

  function matchRoute(path) {
    const pathParts = path.split('/').filter(Boolean);
    for (const routePath of Object.keys(routes)) {
      const routeParts = routePath.split('/').filter(Boolean);
      if (pathParts.length !== routeParts.length) continue;
      const params = {};
      let matches = true;
      for (let i = 0; i < routeParts.length; i++) {
        if (routeParts[i].startsWith(':')) {
          params[routeParts[i].slice(1)] = pathParts[i];
        } else if (routeParts[i] !== pathParts[i]) {
          matches = false;
          break;
        }
      }
      if (matches) return { route: routes[routePath], params };
    }
    return { route: routes['/'], params: {} };
  }

  class Router {
    constructor() {
      window.addEventListener('hashchange', () => this.route());
    }
    async route() {
      // Parse clean hash
      let hash = window.location.hash.slice(1) || '/';
      // Remove query parameters from route matching
      let cleanHash = hash.split('?')[0];
      if (!cleanHash.startsWith('/')) cleanHash = '/' + cleanHash;

      const match = matchRoute(cleanHash);
      App.store.log('Router', `Routed to: #${cleanHash}`);
      document.title = match.route.title;

      const appEl = document.getElementById('app');
      if (!appEl) return;

      appEl.classList.add('fade-out');
      await new Promise(r => setTimeout(r, 150));

      try {
        const viewInstance = new match.route.viewClass(match.params);
        
        // Inject layouts
        appEl.innerHTML = `
          ${App.components.Navbar.render()}
          <main>
            <div class="container">
              ${await viewInstance.render()}
            </div>
          </main>
          ${App.components.Footer.render()}
          ${App.components.CartDrawer.render()}
          ${App.components.Toast.render()}
        `;

        // Init layout controllers
        App.components.Navbar.init();
        App.components.CartDrawer.init();
        viewInstance.init?.();

        this.updateActiveLinks(cleanHash);
      } catch (err) {
        console.error(err);
        appEl.innerHTML = `<div style="padding: 100px; text-align: center;"><h2>Load Error</h2><a href="#/">Return Home</a></div>`;
      }

      appEl.classList.remove('fade-out');
      window.scrollTo(0, 0);
    }
    updateActiveLinks(currentPath) {
      document.querySelectorAll('.nav-link').forEach(link => {
        let linkPath = link.getAttribute('href').replace('#', '') || '/';
        if (!linkPath.startsWith('/')) linkPath = '/' + linkPath;
        const isActive = linkPath === currentPath || (currentPath.startsWith(linkPath) && linkPath !== '/');
        link.classList.toggle('active', isActive);
      });
    }
  }

  App.router = new Router();


  /* ==========================================
     6. Bootstrap Launcher
     ========================================== */
  App.store.applyTheme();
  
  if (!window.location.hash) {
    window.location.hash = '#/';
  }

  const runRoute = () => {
    App.store.log('System', 'Launching router lifecycle');
    App.router.route();
  };

  document.addEventListener('DOMContentLoaded', runRoute);
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    runRoute();
  }

})();
