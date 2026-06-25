/* ==========================================
   Aura Footer Component
   ========================================== */

class Footer {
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
}

export default new Footer();
