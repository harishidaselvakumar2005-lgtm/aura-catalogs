/* ==========================================
   Aura Home View
   ========================================== */
import { store } from '../store.js';
import { getProductSVG } from '../assets/productImages.js';

export default class HomeView {
  async render() {
    // Get top 3 rated products
    const featuredProducts = [...store.products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

    const heroProduct = store.products[0]; // Halo lamp

    return `
      <!-- Hero Banner -->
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
            ${getProductSVG(heroProduct.image, '#3B72FE')}
          </div>
        </div>
      </section>

      <!-- Category Section -->
      <section class="home-section">
        <div class="section-header">
          <h2 class="section-title">Shop by Category</h2>
        </div>
        <div class="category-grid">
          <a href="#/catalog?category=lighting" class="category-card">
            <div class="category-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            </div>
            <h3 class="category-title">Smart Lighting</h3>
            <span class="category-count">1 Object</span>
          </a>
          
          <a href="#/catalog?category=workspace" class="category-card">
            <div class="category-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="4" rx="2"/><path d="M6 12h12"/><path d="M12 4v8"/></svg>
            </div>
            <h3 class="category-title">Workspace</h3>
            <span class="category-count">1 Object</span>
          </a>

          <a href="#/catalog?category=audio" class="category-card">
            <div class="category-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="12" cy="13" r="3"/><path d="M12 7h.01"/></svg>
            </div>
            <h3 class="category-title">Acoustics</h3>
            <span class="category-count">1 Object</span>
          </a>

          <a href="#/catalog?category=decor" class="category-card">
            <div class="category-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.886H3.894l5.018 3.646L7 18.418l5-3.636 5 3.636-1.912-5.886 5.018-3.646h-6.194L12 3Z"/></svg>
            </div>
            <h3 class="category-title">Decor</h3>
            <span class="category-count">1 Object</span>
          </a>
        </div>
      </section>

      <!-- Featured Grid -->
      <section class="home-section">
        <div class="section-header">
          <h2 class="section-title">Featured Objects</h2>
          <a href="#/catalog" class="btn btn-secondary">View All</a>
        </div>
        
        <div class="products-grid">
          ${featuredProducts.map(product => `
            <div class="product-card">
              <a href="#/product/${product.id}" class="product-card-image-wrap">
                <span class="product-card-badge">${product.badge}</span>
                <div class="product-card-image">
                  ${getProductSVG(product.image, product.colors[0])}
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
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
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
    // Quick add to cart buttons
    const addBtns = document.querySelectorAll('.add-to-cart-quick');
    addBtns.forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const id = parseInt(btn.dataset.id);
        const product = store.products.find(p => p.id === id);
        
        if (product) {
          store.addToCart(id, 1, product.colors[0]);
          
          // Trigger dynamic toast
          const { toast } = await import('../components/Toast.js');
          toast.show(`${product.title} added to cart!`, 'success');
        }
      });
    });
  }
}
