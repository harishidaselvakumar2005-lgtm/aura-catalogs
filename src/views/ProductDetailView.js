/* ==========================================
   Aura Product Detail View
   ========================================== */
import { store } from '../store.js';
import { getProductSVG } from '../assets/productImages.js';

export default class ProductDetailView {
  constructor(params) {
    this.productId = parseInt(params.id);
    this.product = store.products.find(p => p.id === this.productId);
    
    // Set default active color
    if (this.product) {
      this.selectedColor = this.product.colors[0];
    }
  }

  async render() {
    if (!this.product) {
      return `
        <div style="padding: 100px 0; text-align: center;">
          <h2>Object Not Found</h2>
          <p style="color: var(--text-secondary); margin-top: 10px;">The requested design object does not exist or has been retired.</p>
          <a href="#/catalog" class="btn btn-primary" style="margin-top: 24px;">Return to Catalog</a>
        </div>
      `;
    }

    const p = this.product;
    const ratingStars = Array(5).fill(0).map((_, i) => {
      const fill = i < Math.floor(p.rating) ? 'currentColor' : 'none';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2Z"/></svg>`;
    }).join('');

    return `
      <div style="margin-bottom: 24px;">
        <a href="#/catalog" class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Back to Catalog
        </a>
      </div>

      <div class="detail-layout">
        <!-- Interactive Gallery -->
        <div class="product-gallery">
          <div id="main-image-viewport" class="main-image-wrap">
            ${getProductSVG(p.image, this.selectedColor)}
          </div>
        </div>

        <!-- Specs & Purchase controls -->
        <div class="product-info-panel">
          <span class="product-detail-cat">${p.category}</span>
          <h1 class="product-detail-title">${p.title}</h1>
          
          <div class="product-rating">
            <div class="rating-stars">${ratingStars}</div>
            <span class="rating-text">${p.rating} / 5.0 (${p.reviews} verified reviews)</span>
          </div>

          <div class="product-detail-price">$${p.price}</div>
          
          <p class="product-detail-desc">${p.description}</p>

          <!-- Color options selector -->
          <div class="product-option-section">
            <h4 class="option-title">Finish / Color</h4>
            <div class="option-colors">
              ${p.colors.map(color => `
                <button 
                  class="color-dot ${color === this.selectedColor ? 'active' : ''}" 
                  style="background-color: ${color};" 
                  data-color="${color}" 
                  aria-label="Select color ${color}">
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Specifications list -->
          <div class="product-option-section" style="margin-bottom: 40px;">
            <h4 class="option-title" style="margin-bottom: 16px;">Specifications</h4>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: var(--text-secondary);">
              <tbody>
                ${Object.entries(p.specs).map(([key, val]) => `
                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 10px 0; font-weight: 500; width: 40%; color: var(--text-primary);">${key}</td>
                    <td style="padding: 10px 0; text-align: right;">${val}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="buy-actions">
            <button id="add-to-cart-detail" class="btn btn-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    `;
  }

  init() {
    if (!this.product) return;

    const viewport = document.getElementById('main-image-viewport');
    const colorDots = document.querySelectorAll('.color-dot');
    const addToCartBtn = document.getElementById('add-to-cart-detail');

    // Handle interactive color switches
    colorDots.forEach(dot => {
      dot.addEventListener('click', () => {
        // Remove active class from old dots
        colorDots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');

        // Update selected color state
        this.selectedColor = dot.dataset.color;

        // Re-render only the SVG in the viewport with high efficiency
        if (viewport) {
          viewport.innerHTML = getProductSVG(this.product.image, this.selectedColor);
        }
        
        store.log('Catalog', `Product Detail: changed finish of ${this.product.title} to ${this.selectedColor}`);
      });
    });

    // Add to Cart Action
    addToCartBtn?.addEventListener('click', async () => {
      store.addToCart(this.product.id, 1, this.selectedColor);
      
      // Trigger dynamic toast
      const { toast } = await import('../components/Toast.js');
      toast.show(`${this.product.title} (${this.selectedColor}) added to cart!`, 'success');
      
      // Auto open cart drawer
      document.dispatchEvent(new CustomEvent('toggle-cart-drawer'));
    });
  }
}
