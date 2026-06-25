/* ==========================================
   Aura Catalog View
   ========================================== */
import { store } from '../store.js';
import { getProductSVG } from '../assets/productImages.js';

export default class CatalogView {
  constructor() {
    // Local filter state
    this.searchQuery = '';
    this.selectedCategories = [];
    this.minPrice = 0;
    this.maxPrice = 1000;
    this.sortBy = 'rating-desc'; // Default: high rating
  }

  async render() {
    // Read category from URL query string (within hash) if present
    const hashParts = window.location.hash.split('?');
    const queryString = hashParts[1] || '';
    const params = new URLSearchParams(queryString);
    const catQuery = params.get('category');
    if (catQuery && store.products.some(p => p.category === catQuery)) {
      this.selectedCategories = [catQuery];
    }

    const categories = [...new Set(store.products.map(p => p.category))];

    return `
      <div class="search-bar-wrap">
        <div class="search-input-container">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="catalog-search" class="search-input" placeholder="Search curated objects..." value="${this.searchQuery}">
        </div>
      </div>

      <div class="catalog-layout">
        <!-- Sidebar Filters -->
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

        <!-- Catalog Content -->
        <div>
          <div class="catalog-header">
            <span id="results-count" class="results-count">Showing all products</span>
            
            <select id="catalog-sort" class="sort-select">
              <option value="rating-desc" ${this.sortBy === 'rating-desc' ? 'selected' : ''}>Featured / Top Rated</option>
              <option value="price-asc" ${this.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-desc" ${this.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
            </select>
          </div>

          <div id="catalog-grid" class="products-grid">
            <!-- Filtered products list loaded here dynamically -->
          </div>
        </div>
      </div>
    `;
  }

  init() {
    // Bind Filter Events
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
        this.selectedCategories = Array.from(catCheckboxes)
          .filter(c => c.checked)
          .map(c => c.value);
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

      // Reset hash back to catalog quietly
      window.location.hash = '#/catalog';
      
      this.filterProducts();
    });

    // Delegate add-to-cart clicks in the product grid
    const gridEl = document.getElementById('catalog-grid');
    gridEl?.addEventListener('click', async (e) => {
      const addBtn = e.target.closest('.add-to-cart-quick');
      if (!addBtn) return;

      e.preventDefault();
      const id = parseInt(addBtn.dataset.id);
      const product = store.products.find(p => p.id === id);
      
      if (product) {
        store.addToCart(id, 1, product.colors[0]);
        const { toast } = await import('../components/Toast.js');
        toast.show(`${product.title} added to cart!`, 'success');
      }
    });

    // Perform initial filtering
    this.filterProducts();
  }

  filterProducts() {
    const gridEl = document.getElementById('catalog-grid');
    const countEl = document.getElementById('results-count');
    if (!gridEl) return;

    store.log('Catalog', `Filtering catalog: search="${this.searchQuery}" categories=[${this.selectedCategories.join(',')}] price=${this.minPrice}-${this.maxPrice}`);

    // Apply filtering
    let list = store.products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(this.searchQuery) ||
                            product.description.toLowerCase().includes(this.searchQuery);
      
      const matchesCategory = this.selectedCategories.length === 0 ||
                              this.selectedCategories.includes(product.category);
      
      const matchesPrice = product.price >= this.minPrice && product.price <= this.maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Apply sorting
    if (this.sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      // Default: high rating first
      list.sort((a, b) => b.rating - a.rating);
    }

    // Update count display
    if (countEl) {
      countEl.textContent = `${list.length} Objects Found`;
    }

    // Render list
    if (list.length === 0) {
      gridEl.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--text-secondary);">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 16px; opacity: 0.5;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <p>No objects match your current filter settings.</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = list.map(product => `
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
    `).join('');
  }
}
