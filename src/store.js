/* ==========================================
   Aura Central State Manager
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
    // State Initializers
    this.products = PRODUCTS;
    this.cart = this.loadCart();
    this.theme = localStorage.getItem('aura-theme') || 'dark';
    
    // Telemetry Logs for Architecture View
    this.telemetryLogs = [];
    this.log('Store', 'Initialized state store successfully');
    
    // Event Subscribers
    this.subscribers = new Set();
  }

  // Cart operations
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
    const existingIndex = this.cart.findIndex(
      item => item.product.id === productId && item.color === selectedColor
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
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

  // Theme Toggle
  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('aura-theme', this.theme);
    document.body.classList.toggle('light-theme', this.theme === 'light');
    this.log('Theme', `Switched theme to: ${this.theme}`);
    this.notify();
  }

  applyTheme() {
    document.body.classList.toggle('light-theme', this.theme === 'light');
  }

  // Pub/Sub pattern
  subscribe(fn) {
    this.subscribers.add(fn);
    return () => this.subscribers.delete(fn);
  }

  notify() {
    this.subscribers.forEach(fn => fn(this));
  }

  // Logger
  log(source, message) {
    const timestamp = new Date().toLocaleTimeString();
    this.telemetryLogs.push({ timestamp, source, message });
    if (this.telemetryLogs.length > 50) this.telemetryLogs.shift();
    // Dispatch a store change when logs update so the dashboard can refresh
    this.notify();
  }

  getLogs() {
    return this.telemetryLogs;
  }
}

export const store = new Store();
