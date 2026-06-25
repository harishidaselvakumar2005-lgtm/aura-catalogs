/* ==========================================
   Aura Dedicated Cart View
   ========================================== */
import { store } from '../store.js';
import { getProductSVG } from '../assets/productImages.js';

export default class CartView {
  async render() {
    const cartItems = store.cart;
    const total = store.getCartTotal();

    if (cartItems.length === 0) {
      return `
        <div style="padding: 100px 0; text-align: center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 24px; color: var(--text-muted);"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
          <h2>Your bag is empty</h2>
          <p style="color: var(--text-secondary); margin-top: 10px;">You haven't added any design objects to your bag yet.</p>
          <a href="#/catalog" class="btn btn-primary" style="margin-top: 24px;">Explore Catalog</a>
        </div>
      `;
    }

    return `
      <h1 style="font-size: 36px; margin-bottom: 32px;">Shopping Bag</h1>

      <div class="cart-page-layout">
        <!-- Cart Items List -->
        <div class="cart-page-items">
          ${cartItems.map(item => {
            const product = item.product;
            return `
              <div class="cart-item" data-id="${product.id}" data-color="${item.color}" style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px; display: flex; align-items: center; gap: 24px;">
                <div class="cart-item-img-wrap" style="width: 100px; height: 100px; flex-shrink: 0;">
                  ${getProductSVG(product.image, item.color)}
                </div>
                <div style="flex-grow: 1;">
                  <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">${product.category}</span>
                  <h3 style="font-size: 18px; font-weight: 600; margin: 4px 0 8px 0;"><a href="#/product/${product.id}">${product.title}</a></h3>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 13px; color: var(--text-secondary);">Selected Finish:</span>
                    <span style="background: ${item.color}; display: inline-block; width: 12px; height: 12px; border-radius: 50%; border: 1px solid var(--border-hover);" title="${item.color}"></span>
                  </div>
                </div>
                
                <!-- Quantity & Price details -->
                <div style="display: flex; align-items: center; gap: 40px;">
                  <div class="cart-item-qty">
                    <button class="qty-btn qty-minus" aria-label="Decrease quantity">−</button>
                    <span class="qty-val" style="width: 24px;">${item.quantity}</span>
                    <button class="qty-btn qty-plus" aria-label="Increase quantity">+</button>
                  </div>
                  
                  <div style="text-align: right; min-width: 80px;">
                    <div style="font-size: 18px; font-weight: 700;">$${product.price * item.quantity}</div>
                    <div style="font-size: 12px; color: var(--text-muted);">$${product.price} each</div>
                  </div>

                  <button class="cart-item-remove btn-icon" style="color: var(--text-muted); border-radius: 50%;" aria-label="Remove object">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Summary Side Card -->
        <aside class="cart-summary-card">
          <h2 class="summary-title">Order Summary</h2>
          
          <div class="summary-row">
            <span>Subtotal</span>
            <span>$${total}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span style="color: var(--success); font-weight: 500;">Free</span>
          </div>
          <div class="summary-row">
            <span>Estimated Tax</span>
            <span>$0.00</span>
          </div>
          
          <div class="summary-row total">
            <span>Order Total</span>
            <span>$${total}</span>
          </div>

          <button id="cart-page-checkout" class="btn btn-primary" style="width: 100%; margin-top: 16px; padding: 14px;">
            Secure Checkout
          </button>
          
          <div style="text-align: center; margin-top: 16px; font-size: 12px; color: var(--text-muted); display: flex; align-items: center; justify-content: center; gap: 6px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            SSL Encrypted Connection
          </div>
        </aside>
      </div>
    `;
  }

  init() {
    const listEl = document.querySelector('.cart-page-items');
    const checkoutBtn = document.getElementById('cart-page-checkout');

    if (!listEl) return;

    // Handle interactive quantity adjustments
    listEl.addEventListener('click', async (e) => {
      const target = e.target;
      const itemEl = target.closest('.cart-item');
      if (!itemEl) return;

      const id = parseInt(itemEl.dataset.id);
      const color = itemEl.dataset.color;

      // Minus
      if (target.classList.contains('qty-minus') || target.closest('.qty-minus')) {
        store.updateCartQty(id, color, -1);
        import('../router.js').then(({ router }) => router.route());
      }

      // Plus
      if (target.classList.contains('qty-plus') || target.closest('.qty-plus')) {
        store.updateCartQty(id, color, 1);
        import('../router.js').then(({ router }) => router.route());
      }

      // Remove
      if (target.classList.contains('cart-item-remove') || target.closest('.cart-item-remove')) {
        store.removeFromCart(id, color);
        import('../router.js').then(({ router }) => router.route());
      }
    });

    // Checkout
    checkoutBtn?.addEventListener('click', async () => {
      const { toast } = await import('../components/Toast.js');
      toast.show('Checkout completed! Thank you for ordering.', 'success');
      store.clearCart();
      import('../router.js').then(({ router }) => router.route());
    });
  }
}
