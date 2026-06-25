/* ==========================================
   Aura Cart Drawer Component
   ========================================== */
import { store } from '../store.js';
import { getProductSVG } from '../assets/productImages.js';

class CartDrawer {
  render() {
    return `
      <div id="cart-drawer-overlay" class="cart-drawer-overlay">
        <div class="cart-drawer">
          <div class="cart-header">
            <h3 class="cart-title">Your Cart</h3>
            <button id="cart-close" class="cart-close-btn" aria-label="Close Cart">&times;</button>
          </div>
          
          <div id="cart-drawer-body" class="cart-body">
            <!-- Rendered dynamically -->
          </div>

          <div id="cart-drawer-footer" class="cart-footer">
            <!-- Rendered dynamically -->
          </div>
        </div>
      </div>
    `;
  }

  init() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const closeBtn = document.getElementById('cart-close');

    if (!overlay) return;

    // Open/Close Actions
    const toggleDrawer = () => {
      overlay.classList.toggle('active');
      if (overlay.classList.contains('active')) {
        this.updateDrawerContent();
      }
    };

    document.addEventListener('toggle-cart-drawer', toggleDrawer);
    closeBtn?.addEventListener('click', toggleDrawer);
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) toggleDrawer();
    });

    // Delegate Click Actions in Drawer Body
    const bodyEl = document.getElementById('cart-drawer-body');
    bodyEl?.addEventListener('click', (e) => {
      const target = e.target;
      
      // Quantity Decrement
      if (target.classList.contains('qty-minus') || target.closest('.qty-minus')) {
        const itemEl = target.closest('.cart-item');
        const id = parseInt(itemEl.dataset.id);
        const color = itemEl.dataset.color;
        store.updateCartQty(id, color, -1);
      }
      
      // Quantity Increment
      if (target.classList.contains('qty-plus') || target.closest('.qty-plus')) {
        const itemEl = target.closest('.cart-item');
        const id = parseInt(itemEl.dataset.id);
        const color = itemEl.dataset.color;
        store.updateCartQty(id, color, 1);
      }

      // Remove Item
      if (target.classList.contains('cart-item-remove') || target.closest('.cart-item-remove')) {
        const itemEl = target.closest('.cart-item');
        const id = parseInt(itemEl.dataset.id);
        const color = itemEl.dataset.color;
        store.removeFromCart(id, color);
      }
    });

    // Subscribe to store updates to keep drawer sync'd
    this.unsubscribe = store.subscribe(() => {
      if (overlay.classList.contains('active')) {
        this.updateDrawerContent();
      }
    });

    // Initial content load
    this.updateDrawerContent();
  }

  updateDrawerContent() {
    const bodyEl = document.getElementById('cart-drawer-body');
    const footerEl = document.getElementById('cart-drawer-footer');
    if (!bodyEl || !footerEl) return;

    const cartItems = store.cart;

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

    // Render items list
    bodyEl.innerHTML = `
      <div class="cart-items-list">
        ${cartItems.map(item => {
          const product = item.product;
          return `
            <div class="cart-item" data-id="${product.id}" data-color="${item.color}">
              <div class="cart-item-img-wrap">
                ${getProductSVG(product.image, item.color)}
              </div>
              <div class="cart-item-details">
                <div>
                  <h4 class="cart-item-title">${product.title}</h4>
                  <div class="cart-item-cat">${product.category} / <span style="background: ${item.color}; display: inline-block; width: 8px; height: 8px; border-radius: 50%; border: 1px solid var(--border-hover);"></span></div>
                </div>
                <div class="cart-item-bottom">
                  <div class="cart-item-qty">
                    <button class="qty-btn qty-minus" aria-label="Decrease quantity">−</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn qty-plus" aria-label="Increase quantity">+</button>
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

    // Render footer total
    footerEl.innerHTML = `
      <div class="cart-total-row">
        <span class="cart-total-label">Subtotal</span>
        <span class="cart-total-price">$${store.getCartTotal()}</span>
      </div>
      <div class="cart-actions">
        <button id="checkout-btn" class="btn btn-primary">Proceed to Checkout</button>
        <button id="clear-cart-btn" class="btn btn-secondary" style="margin-top: 4px;">Clear Cart</button>
      </div>
    `;

    // Bind footer actions
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      import('./Toast.js').then(({ toast }) => {
        toast.show('Checkout completed! Thank you for ordering.', 'success');
        store.clearCart();
        document.getElementById('cart-drawer-overlay').classList.remove('active');
      });
    });

    document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
      store.clearCart();
    });
  }
}

export default new CartDrawer();
