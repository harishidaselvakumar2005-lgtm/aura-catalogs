/* ==========================================
   Aura Vector Graphic Assets (SVGs)
   ========================================== */

// Helper to map color hexes to readable variables or styles
export function getProductSVG(imageKey, activeColor = '#3B72FE') {
  // Safe color defaults
  const color = activeColor || '#3B72FE';
  
  const svgs = {
    halo_lamp: `
      <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Glow background -->
        <circle cx="100" cy="100" r="50" fill="${color}" opacity="0.15" filter="blur(15px)" />
        <!-- Lamp Base -->
        <rect x="70" y="165" width="60" height="8" rx="4" fill="currentColor" opacity="0.8" />
        <!-- Stem -->
        <path d="M100,165 L100,140" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
        <!-- Glowing Loop -->
        <circle cx="100" cy="90" r="45" fill="none" stroke="currentColor" stroke-width="5" />
        <circle cx="100" cy="90" r="40" fill="none" stroke="${color}" stroke-width="8" opacity="0.8" style="filter: drop-shadow(0 0 8px ${color});" />
        <circle cx="100" cy="90" r="30" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.9" />
        <!-- Accent details -->
        <circle cx="100" cy="161" r="3" fill="${color}" />
      </svg>
    `,
    keyboard: `
      <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Keyboard body -->
        <rect x="25" y="65" width="150" height="70" rx="8" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="4" />
        <rect x="30" y="70" width="140" height="60" rx="6" fill="currentColor" opacity="0.15" />
        <!-- Keys Grid -->
        <!-- Row 1 -->
        <rect x="36" y="76" width="10" height="8" rx="2" fill="${color}" />
        <rect x="50" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="64" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="78" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="92" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="106" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="120" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="134" y="76" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="148" y="76" width="16" height="8" rx="2" fill="currentColor" opacity="0.6" />
        
        <!-- Row 2 -->
        <rect x="36" y="88" width="14" height="8" rx="2" fill="currentColor" opacity="0.6" />
        <rect x="54" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="68" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="82" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="96" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="110" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="124" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="138" y="88" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="152" y="88" width="12" height="8" rx="2" fill="currentColor" opacity="0.6" />
        
        <!-- Row 3 -->
        <rect x="36" y="100" width="18" height="8" rx="2" fill="currentColor" opacity="0.6" />
        <rect x="58" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="72" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="86" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="100" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="114" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="128" y="100" width="10" height="8" rx="2" fill="currentColor" opacity="0.4" />
        <rect x="142" y="100" width="22" height="8" rx="2" fill="${color}" />
        
        <!-- Row 4 (Spacebar) -->
        <rect x="36" y="112" width="14" height="8" rx="2" fill="currentColor" opacity="0.6" />
        <rect x="54" y="112" width="12" height="8" rx="2" fill="currentColor" opacity="0.5" />
        <rect x="70" y="112" width="60" height="8" rx="2" fill="currentColor" opacity="0.3" stroke="${color}" stroke-width="1" />
        <rect x="134" y="112" width="10" height="8" rx="2" fill="currentColor" opacity="0.5" />
        <rect x="148" y="112" width="16" height="8" rx="2" fill="currentColor" opacity="0.6" />
      </svg>
    `,
    speaker: `
      <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Wooden Cabinet outer -->
        <rect x="40" y="40" width="120" height="120" rx="16" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="4" />
        <!-- Wooden grain color overlay -->
        <rect x="45" y="45" width="110" height="110" rx="12" fill="currentColor" opacity="0.05" />
        <!-- Inner face black -->
        <rect x="54" y="54" width="92" height="92" rx="8" fill="currentColor" opacity="0.8" />
        <!-- Active color dial border -->
        <circle cx="100" cy="100" r="32" fill="none" stroke="${color}" stroke-width="2" opacity="0.5" />
        <!-- Large Woofer -->
        <circle cx="100" cy="108" r="24" fill="currentColor" opacity="0.4" stroke="${color}" stroke-width="3" />
        <circle cx="100" cy="108" r="8" fill="currentColor" opacity="0.9" />
        <!-- Tweeter -->
        <circle cx="100" cy="72" r="10" fill="currentColor" opacity="0.4" stroke="currentColor" stroke-width="2" />
        <circle cx="100" cy="72" r="3" fill="currentColor" opacity="0.9" />
        <!-- Status indicator LED -->
        <circle cx="132" cy="64" r="2.5" fill="${color}" style="filter: drop-shadow(0 0 3px ${color});" />
      </svg>
    `,
    vase: `
      <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Clay Vase Silhouette -->
        <path d="M100,40 
                 C85,40 82,60 82,75 
                 C82,90 60,110 60,135 
                 C60,165 78,165 100,165 
                 C122,165 140,165 140,135 
                 C140,110 118,90 118,75 
                 C118,60 115,40 100,40 Z" 
              fill="${color}" opacity="0.25" stroke="currentColor" stroke-width="3" />
        <!-- Rim -->
        <ellipse cx="100" cy="40" rx="18" ry="4" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2.5" />
        <!-- Artistic hand-thrown rings -->
        <path d="M68,120 Q100,128 132,120" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3" />
        <path d="M62,135 Q100,144 138,135" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3" />
        <path d="M68,150 Q100,158 132,150" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3" />
        <!-- Glaze dip highlights -->
        <path d="M82,75 C82,90 60,110 60,135 C60,145 78,143 100,143 C122,143 140,145 140,135 C140,110 118,90 118,75 Z" fill="${color}" opacity="0.4" />
      </svg>
    `,
    chair: `
      <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Chair Base legs -->
        <path d="M70,160 L50,180 M130,160 L150,180" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
        <path d="M100,150 L100,170 M80,170 L120,170" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
        
        <!-- Plywood shell outline -->
        <path d="M50,110 C50,145 70,155 100,155 C130,155 150,145 150,110 C150,95 145,90 140,85 C142,65 135,45 100,45 C65,45 58,65 60,85 C55,90 50,95 50,110 Z" fill="none" stroke="currentColor" stroke-width="3" />
        
        <!-- Leather Cushions (Colored by active selection) -->
        <!-- Headrest -->
        <rect x="75" y="52" width="50" height="25" rx="8" fill="${color}" opacity="0.8" stroke="currentColor" stroke-width="2" />
        <!-- Backrest -->
        <path d="M68,85 C68,85 75,115 100,115 C125,115 132,85 132,85 Z" fill="${color}" opacity="0.9" stroke="currentColor" stroke-width="2" />
        <!-- Seat Cushion -->
        <rect x="56" y="115" width="88" height="28" rx="10" fill="${color}" stroke="currentColor" stroke-width="2" />
        
        <!-- Armrests -->
        <path d="M48,105 Q42,95 52,95 L62,98" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
        <path d="M152,105 Q158,95 148,95 L138,98" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      </svg>
    `,
    watch: `
      <svg class="product-svg" viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Watch Strap -->
        <rect x="84" y="20" width="32" height="160" rx="8" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.5" />
        <rect x="88" y="25" width="24" height="150" rx="4" fill="${color}" opacity="0.6" />
        
        <!-- Watch Case outer -->
        <circle cx="100" cy="100" r="48" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="4.5" />
        <!-- Dial face -->
        <circle cx="100" cy="100" r="42" fill="currentColor" opacity="0.85" />
        
        <!-- Watch Hands or Active glow interface -->
        <circle cx="100" cy="100" r="32" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.3" stroke-dasharray="4,4" />
        <!-- Hour markers -->
        <circle cx="100" cy="64" r="2" fill="currentColor" />
        <circle cx="100" cy="136" r="2" fill="currentColor" />
        <circle cx="64" cy="100" r="2" fill="currentColor" />
        <circle cx="136" cy="100" r="2" fill="currentColor" />
        
        <!-- Hands -->
        <line x1="100" y1="100" x2="100" y2="78" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
        <line x1="100" y1="100" x2="118" y2="100" stroke="${color}" stroke-width="2" stroke-linecap="round" />
        <circle cx="100" cy="100" r="4" fill="#FFFFFF" />
        
        <!-- Details -->
        <path d="M110,120 Q100,125 90,120" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.8" />
        <text x="100" y="115" font-family="'Outfit', sans-serif" font-size="7" fill="currentColor" font-weight="700" text-anchor="middle" opacity="0.5">CHRONOS</text>
      </svg>
    `
  };

  return svgs[imageKey] || `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="${color}"/></svg>`;
}
