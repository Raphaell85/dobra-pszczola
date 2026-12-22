// Shared Wanilia nav/footer helpers
// Usage: include this file, then call waniliaNav() and waniliaFooter()

function waniliaNav(activePage) {
  const pages = [
    { href: 'index.html',   label: 'Strona główna' },
    { href: 'oferta.html',  label: 'Oferta' },
    { href: 'nagrody.html', label: 'Nagrody' },
    { href: 'kontakt.html', label: 'Zamów 🎂' },
  ];
  const links = pages.map(p =>
    `<li><a href="${p.href}"${p.href === activePage ? ' class="active"' : ''}>${p.label}</a></li>`
  ).join('');
  return `
  <div class="brand-switch" aria-label="Wybór marki">
    <span>Prowadzimy jedno gospodarstwo i dwie marki:</span>
    <a href="../index.html">🐝 Pasieka</a>
    <a class="wanilia-link" href="index.html" aria-current="page">🎂 Wanilia i Migdały</a>
  </div>
  <nav class="nav nav-wanilia" id="main-nav" aria-label="Nasza nawigacja – Wanilia i Migdały">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <img src="images/logo-wanilia.png" alt="Wanilia i Migdały"
             style="height:46px;width:auto;object-fit:contain;
                    background:rgba(255,255,255,0.93);border-radius:10px;padding:5px 10px;">
        <span class="nav-brand-name">Wanilia i Migdały<small>Torty i ciasta • Perła 2025</small></span>
      </a>
      <ul class="nav-links" id="nav-links">
        ${links}
      </ul>
      <button class="hamburger" id="hamburger" style="color:#fff;">☰</button>
    </div>
  </nav>
  <style>
    .mobile-callbar{display:none}
    @media (max-width:860px){
      .mobile-callbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:999;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,245,249,.97);border-top:1px solid rgba(176,48,96,.25);box-shadow:0 -4px 18px rgba(80,0,40,.15)}
      .mobile-callbar a{flex:1;text-align:center;padding:13px 8px;border-radius:12px;font-weight:800;text-decoration:none;font-size:1rem}
      .mobile-callbar .call{background:#b03060;color:#fff}
      .mobile-callbar .buy{background:#f6c9dc;color:#5c1030}
      body{padding-bottom:76px}
    }
  </style>
  <div class="mobile-callbar" aria-label="Szybki kontakt">
    <a class="call" href="tel:533863133">📞 Zadzwoń do nas</a>
    <a class="buy" href="oferta.html">🎂 Zamów wypieki</a>
  </div>
`;
}

function waniliaFooter() {
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="images/logo-wanilia.png" alt="Wanilia i Migdały"
             style="height:56px;width:auto;background:#fff;border-radius:10px;padding:7px 14px;margin-bottom:14px;display:block;">
        <p>Jesteśmy Małgorzata i Rafał Zacharscy.<br>Pieczemy ciasta i torty oraz przygotowujemy<br>wyroby garmażeryjne z domowych receptur.</p>
        <p style="margin-top:10px;font-size:0.78rem;color:rgba(255,255,255,0.45);">RHD WNI: 26113513</p>
      </div>
      <div class="footer-col">
        <h4>Strony</h4>
        <a href="index.html">Strona główna</a>
        <a href="oferta.html">Oferta</a>
        <a href="galeria.html">Galeria</a>
        <a href="../wydarzenia.html">Wydarzenia</a>
        <a href="nagrody.html">Nagrody</a>
        <a href="kontakt.html">Kontakt / Zamów</a>
        <a href="../jak-kupic.html">Jak kupić</a>
        <a href="../warsztaty-degustacje.html">Warsztaty i degustacje</a>
        <a href="../zestawy-wspolpraca.html">Zestawy i współpraca</a>
        <a href="../faq.html">FAQ</a>
      </div>
      <div class="footer-col">
        <h4>Oferta</h4>
        <a href="oferta.html">Sernik w kratkę</a>
        <a href="oferta.html">Torty okolicznościowe</a>
        <a href="oferta.html">Ciasta domowe</a>
        <a href="oferta.html">Wyroby garmażeryjne</a>
        <a href="oferta.html">Chlebki pszenne</a>
      </div>
      <div class="footer-col">
        <h4>Kontakt</h4>
        <p>📍 Małyszyn Dolny 20<br>27-220 Mirzec<br>Gmina Mirzec</p>
        <a href="tel:533863133">📞 533 863 133</a>
        <a href="mailto:dobrapszczola@o2.pl">✉ dobrapszczola@o2.pl</a>
        <a href="https://facebook.com/profile.php?id=100063479624807" target="_blank" rel="noopener">📘 Nasz Facebook – Wanilia i Migdały</a>
        <a href="https://www.facebook.com/pasiekadobrapszczola/" target="_blank" rel="noopener">📘 Facebook naszej Pasieki</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 My, Małgorzata i Rafał Zacharscy – Wanilia i Migdały, Małyszyn Dolny</span>
      <div class="footer-certs">
        <span class="cert-badge" style="border-color:rgba(232,24,108,0.4);color:#f090c0;">🏆 Perła 2025</span>
        <span class="cert-badge" style="border-color:rgba(232,24,108,0.4);color:#f090c0;">🍽 Dziedzictwo Kulinarne</span>
        <a href="../index.html" style="text-decoration:none;"><span class="cert-badge" style="border-color:rgba(212,160,23,0.4);color:var(--gold-lt);">🐝 Pasieka Dobra Pszczoła</span></a>
      </div>
    </div>
  </footer>`;
}

function initWanilia() {
  document.getElementById('hamburger')?.addEventListener('click', () =>
    document.getElementById('nav-links')?.classList.toggle('open'));
  const obs = new IntersectionObserver(entries =>
    entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),
    {threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}
