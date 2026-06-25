/* ==========================================
   Aura Toast Notification Helper
   ========================================== */

export const ToastContainer = {
  render() {
    return `<div id="toast-container" class="toast-container"></div>`;
  }
};

class Toast {
  show(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Create toast element
    const toastEl = document.createElement('div');
    toastEl.className = `toast toast-${type}`;
    
    // Icon mapping
    const icon = type === 'success' 
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--error)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`;

    toastEl.innerHTML = `
      ${icon}
      <span class="toast-message">${message}</span>
    `;

    container.appendChild(toastEl);

    // Remove after 3s (animation handles transition)
    setTimeout(() => {
      toastEl.classList.add('toast-out');
      toastEl.addEventListener('animationend', () => {
        toastEl.remove();
      });
    }, 3000);
  }
}

export const toast = new Toast();
