// ─── SHARED LAYOUT ─────────────────────────────────────────────────────────
// logoPath – relative to the calling page (root pages use 'images/...',
//            wanilia sub-pages use '../images/...')

function getNavHTML(logoPath, waniliaLogoPath) {
  const isWanilia = window.location.pathname.includes('/wanilia/');
  return `
  <div class="brand-switch" aria-label="Wybór marki">
    <span>Nasze jedno gospodarstwo, dwie marki:</span>
    <a href="${isWanilia ? '../index.html' : 'index.html'}" ${!isWanilia ? 'aria-current="page"' : ''}>🐝 Pasieka</a>
    <a class="wanilia-link" href="${isWanilia ? 'index.html' : 'wanilia/index.html'}" ${isWanilia ? 'aria-current="page"' : ''}>🎂 Wanilia i Migdały</a>
  </div>
  <nav class="nav" id="main-nav" aria-label="Nawigacja naszej Pasieki Dobra Pszczoła">
    <div class="nav-inner">

      <a href="${isWanilia ? '../index.html' : 'index.html'}" class="nav-logo">
        <img src="${logoPath}" alt="Pasieka Dobra Pszczoła – logo"
             style="height:52px;width:auto;object-fit:contain;">
        <span class="nav-brand-name">Pasieka Dobra Pszczoła<small>Miody • Perła 2023</small></span>
      </a>

      <ul class="nav-links" id="nav-links">
        <li><a href="${isWanilia ? '../index.html' : 'index.html'}">Strona główna</a></li>
        <li><a href="${isWanilia ? '../o-nas.html' : 'o-nas.html'}">O nas</a></li>
        <li><a href="${isWanilia ? '../nagrody.html' : 'nagrody.html'}">Nagrody</a></li>
        <li><a href="${isWanilia ? '../sklep.html' : 'sklep.html'}">Katalog 🍯</a></li>
        <li><a href="${isWanilia ? 'kontakt.html' : 'kontakt.html'}">Kontakt</a></li>
      </ul>

      <div style="display:flex;align-items:center;gap:10px;">
        <button class="nav-cart" id="nav-cart-btn" aria-label="Lista produktów" title="Twoja lista produktów">
          🛒
          <span class="cart-badge" id="cart-badge-nav">0</span>
        </button>
        <button class="hamburger" id="hamburger" aria-label="Menu">☰</button>
      </div>

    </div>
  </nav>


  <style>
    .mobile-callbar{display:none}
    @media (max-width:860px){
      .mobile-callbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:999;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,251,243,.97);border-top:1px solid rgba(120,80,20,.25);box-shadow:0 -4px 18px rgba(60,40,0,.15)}
      .mobile-callbar a{flex:1;text-align:center;padding:13px 8px;border-radius:12px;font-weight:800;text-decoration:none;font-size:1rem}
      .mobile-callbar .call{background:#7a4a12;color:#fff}
      .mobile-callbar .buy{background:#e9b949;color:#3a2703}
      body{padding-bottom:76px}
    }
  </style>
  <div class="mobile-callbar" aria-label="Szybki kontakt">
    <a class="call" href="tel:${isWanilia ? '533863133' : '609239345'}">📞 Zadzwoń do nas</a>
    <a class="buy" href="${isWanilia ? 'oferta.html' : 'sklep.html'}">${isWanilia ? '🎂 Zamów wypieki' : '🍯 Kup miód'}</a>
  </div>
  <!-- Cart Drawer -->
  <div class="cart-overlay" id="cart-overlay"></div>
  <div class="cart-drawer" id="cart-drawer">
    <div class="cart-header">
      <h2>📝 Twoja lista</h2>
      <button class="cart-close" id="cart-close-btn" aria-label="Zamknij koszyk">×</button>
    </div>
    <div class="cart-items" id="cart-items-list"></div>
    <div class="cart-footer">
      <div class="cart-total-row">
        <strong>Wartość poglądowa:</strong>
        <span class="total-price" id="cart-total-price">0,00 zł</span>
      </div>
      <p style="font-size:0.78rem;color:#9a7a5a;text-align:center;margin-bottom:12px;">
        Sprzedaż internetowa będzie dostępna wkrótce.<br>Zadzwoń do nas lub napisz - zamówienia przyjmujemy telefonicznie i e-mailowo.
      </p>
      <button class="btn-checkout" id="cart-checkout-btn" type="button" disabled aria-disabled="true">Sprzedaż internetowa wkrótce</button>
      <a class="btn-secondary cart-order-link" href="${isWanilia ? '../jak-kupic.html' : 'jak-kupic.html'}">Jak zamówić teraz →</a>
    </div>
  </div>
  `;
}

function getFooterHTML(logoPath) {
  const isWanilia = window.location.pathname.includes('/wanilia/');
  const base = isWanilia ? '../' : '';
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="${logoPath}" alt="Pasieka Dobra Pszczoła"
             style="height:80px;width:auto;object-fit:contain;margin-bottom:16px;
                    background:rgba(255,255,255,0.08);border-radius:12px;padding:8px;">
        <p>Jesteśmy Małgorzata i Rafał Zacharscy i prowadzimy rodzinną pasiekę.<br>
           Naturalny miód z serca Puszczy Iłżeckiej.</p>
        <div class="footer-social" style="margin-top:20px;">
          <a href="https://www.facebook.com/pasiekadobrapszczola/" target="_blank" rel="noopener" title="Facebook Pasieki" aria-label="Facebook Pasieki Dobra Pszczoła" style="font-style:normal;font-weight:900;font-size:1rem;">f</a>
          <a href="https://facebook.com/profile.php?id=100063479624807" target="_blank" rel="noopener" title="Facebook Wanilii i Migdałów" aria-label="Facebook Wanilii i Migdałów" style="font-style:normal;font-weight:900;font-size:1rem;">f</a>
          <a href="tel:609239345" title="Zadzwoń">📞</a>
          <a href="mailto:dobrapszczola@o2.pl" title="Email">✉</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Nasza pasieka</h4>
        <a href="${base}index.html">Strona główna</a>
        <a href="${base}o-nas.html">O nas</a>
        <a href="${base}nagrody.html">Nagrody</a>
        <a href="${base}sklep.html">Katalog produktów</a>
        <a href="${base}jak-kupic.html">Jak kupić</a>
        <a href="${base}warsztaty-degustacje.html">Warsztaty i degustacje</a>
        <a href="${base}zestawy-wspolpraca.html">Zestawy i współpraca</a>
        <a href="${base}faq.html">FAQ</a>
        <a href="${base}galeria.html">Galeria</a>
        <a href="${base}wydarzenia.html">Wydarzenia</a>
        <a href="${base}mowia-o-nas.html">Mówią o nas</a>
        <a href="${base}kontakt.html">Kontakt</a>
      </div>
      <div class="footer-col">
        <h4>Nasze miody</h4>
        <a href="${base}sklep.html#sezonowe">Miód wielokwiatowy wiosenny</a>
        <a href="${base}sklep.html#produkt-spadziowy">Miód spadziowy iglasty</a>
        <a href="${base}sklep.html#produkt-gryczany">Miód gryczany</a>
        <a href="${base}sklep.html#produkt-lipowy">Miód lipowy</a>
        <a href="${base}sklep.html#sezonowe">Pyłek pszczeli</a>
        <a href="${base}sklep.html#produkt-pierzga">Pierzga pszczela</a>
      </div>
      <div class="footer-col">
        <h4>Kontakt z nami</h4>
        <p>📍 Małyszyn Dolny 20<br>27-220 Mirzec<br>woj. świętokrzyskie</p>
        <a href="tel:609239345">📞 609 239 345</a>
        <a href="mailto:dobrapszczola@o2.pl">✉ dobrapszczola@o2.pl</a>
        <a href="${base}wanilia/index.html" style="margin-top:12px;color:#f0c0e0 !important;">🎂 Wanilia i Migdały</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Małgorzata i Rafał Zacharscy, Pasieka Dobra Pszczoła • Małyszyn Dolny • Miody z sercem ze Świętokrzyskiego</span>
      <div class="footer-certs">
        <span class="cert-badge">🏆 Perła 2023</span>
        <span class="cert-badge">🍽 Dziedzictwo Kulinarne Świętokrzyskie</span>
        <span class="cert-badge">🌿 Natura 2000</span>
      </div>
    </div>
  </footer>
  `;
}

function getCheckoutModalHTML() {
  // Sprzedaż internetowa jest wyłączona do czasu uruchomienia sklepu.
  // Kod Stripe/koszyka zostaje w repozytorium; aby włączyć checkout,
  // ustaw ONLINE_SALES_ENABLED=true w js/main.js i przywróć formularz płatności.
  return `
  <div class="checkout-overlay" id="checkout-overlay" role="dialog" aria-modal="true" aria-labelledby="sale-soon-title">
    <div class="checkout-modal sale-soon-modal">
      <span class="perla-badge">Wkrótce</span>
      <h2 id="sale-soon-title">Sprzedaż internetowa będzie dostępna wkrótce</h2>
      <p class="subtitle">Na razie zamówienia przyjmujemy telefonicznie i e-mailowo - zadzwoń do nas albo napisz. Płatność online nie jest jeszcze aktywna.</p>
      <div class="sale-soon-actions">
        <a class="btn-primary" href="tel:609239345">📞 Pasieka: 609 239 345</a>
        <a class="btn-secondary" href="mailto:dobrapszczola@o2.pl">✉ dobrapszczola@o2.pl</a>
        <button type="button" class="btn-secondary" onclick="closeCheckout()">Zamknij</button>
      </div>
    </div>
  </div>
  `;
}
