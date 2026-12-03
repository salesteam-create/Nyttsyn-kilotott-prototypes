/* NyttSyn prototype – shared theme behaviour (vanilla JS, no deps) */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const kr = NS.kr;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
NS.$ = $; NS.$$ = $$; NS.esc = esc;

/* ---------------- icons ---------------- */
const P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  bag:'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  arrow:'<path d="M7 17 17 7M8 7h9v9"/>',
  right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  chevr:'<path d="m9 6 6 6-6 6"/>',
  chevl:'<path d="m15 6-6 6 6 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
  truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  ret:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  chat:'<path d="M4 5h16v11H8l-4 4V5Z"/>',
  check:'<path d="m5 12 4.5 4.5L19 7"/>',
  pin:'<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14c1.2-1 2.8-1 4 0M3 14l1-6h2M21 14l-1-6h-2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  eyecheck:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><path d="m9.5 12 1.8 1.8 3.4-3.6"/>',
  shield:'<path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
  gift:'<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9S10.5 4 8 4.5 7 9 12 9Zm0 0s1.5-5 4-4.5S17 9 12 9Z"/>',
  note:'<path d="M5 4h10l4 4v12H5z"/><path d="M8 12h8M8 16h5"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/>',
  q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.6-.8 1.1v.5M12 17h.01"/>',
  ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',
  fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z"/>',
  tt:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 3 2.5 5 5.5 5"/>',
  yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3V9Z"/>',
  play:'<path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  vol:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l4 6M21 9l-4 6"/>',
  volon:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  grid2:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  grid3:'<path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z"/>',
  grid4:'<path d="M3 4h3v16H3zM8 4h3v16H8zM13 4h3v16h-3zM18 4h3v16h-3z"/>',
  filter:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  compare:'<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  phone:'<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  ruler:'<path d="M3 16 16 3l5 5L8 21z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/>',
  feather:'<path d="M20 4C10 4 6 10 6 18M6 18l-2 2M6 18h7c4 0 7-6 7-14"/>',
  car:'<path d="M5 17h14M6 17v2M18 17v2M4 13l2-6h12l2 6v4H4v-4ZM4 13h16"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4ZM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4Z"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>'
};
const ic = (n, c = '') => `<svg class="icon ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
NS.ic = ic;

/* ---------------- state (localStorage) ---------------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('ns_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('ns_' + k, JSON.stringify(v)); } catch {} }
};
NS.cart = store.get('cart', []);
NS.wish = store.get('wish', []);
NS.recent = store.get('recent', []);
const FREE_SHIP = 1500;

/* ---------------- shared markup ---------------- */
const shopLinks = [
  ['All eyewear','collection.html'],['Optical','collection.html?type=optical'],['Sunglasses','collection.html?type=sun'],
  ['Prescription sunglasses','collection.html?type=sun&rx=1'],['Eye care','collection.html?type=care'],['New in','collection.html?sort=new'],['Sale','collection.html?sale=1']
];
const shapeLinks = ['Round','Square','Rectangle','Browline'];
const clinicLinks = [
  ['Eye exam','index.html#clinic'],['Neuro-optometry','index.html#clinic'],['Vision & learning','index.html#clinic'],
  ['Children & myopia','index.html#clinic'],['Vision therapy','index.html#clinic'],['Strabismus & amblyopia','index.html#clinic']
];
const eyeLinks = [['Contact lenses','index.html#clinic'],['Scleral lenses','index.html#clinic'],['Ortho-K','index.html#clinic'],['Dry eyes','index.html#clinic'],['AMD','index.html#clinic']];

function megaShop() {
  const picks = ['lysefjord','preikestolen','kjerag','ulsnes'].map(NS.byId);
  return `<div class="mega"><div class="mega__inner">
    <div class="mega__col"><h4>Shop</h4><ul>${shopLinks.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul>
      <h4 style="margin-top:2.6rem">Shape</h4><ul>${shapeLinks.map(s=>`<li><a href="collection.html?shape=${encodeURIComponent(s)}">${s}</a></li>`).join('')}</ul></div>
    <div class="mega__trio">${[['Men','collection.html',NS.media+'cat-men.jpg'],['Women','collection.html',NS.media+'cat-women.jpg'],['Children','collection.html',NS.media+'cat-kids.jpg']].map(([t,h,i])=>`
      <a class="mega__promo" href="${h}"><img src="${i}" alt="" loading="lazy"><div><span class="eyebrow">Shop</span><h3>${t}</h3><span class="btn btn--light btn--sm">Shop now ${ic('arrow','icon-arrow')}</span></div></a>`).join('')}</div>
    <a class="mega__promo" href="collection.html?type=sun&rx=1"><img src="${NS.media}promo-sun.jpg" alt="" loading="lazy"><div><span class="eyebrow">New</span><h3>Prescription sunglasses</h3><span class="btn btn--light btn--sm">Shop now ${ic('arrow','icon-arrow')}</span></div></a>
  </div></div>`;
}
function megaClinic() {
  const cards = [
    ['Eye exam','Thorough, never rushed',NS.clinic+'exam-phoropter.jpg'],
    ['Neuro-optometry','Headaches, reading, balance',NS.clinic+'exam-slitlamp.jpg'],
    ['Contact lenses','Soft, scleral, Ortho-K',NS.clinic+'scleral-lens.jpg'],
    ['Children','Vision and myopia',NS.clinic+'myopia-glasses.jpg']];
  return `<div class="mega"><div class="mega__inner" style="grid-template-columns:22rem 22rem 1fr">
    <div class="mega__col"><h4>Exams</h4><ul>${clinicLinks.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
    <div class="mega__col"><h4>Eye health & lenses</h4><ul>${eyeLinks.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul>
      <a class="btn btn--green btn--sm" style="margin-top:2.4rem" href="${NS.booking}" target="_blank" rel="noopener">${ic('cal')} Book now</a></div>
    <div class="mega__cats">${cards.map(([t,s,i])=>`<a class="mega__cat" href="index.html#clinic"><img src="${i}" alt="" loading="lazy"><div><b>${t}</b><span>${s} ${ic('arrow','icon-sm')}</span></div></a>`).join('')}</div>
  </div></div>`;
}

const MODE = document.body.dataset.mode === 'shop' ? 'shop' : 'clinic';
NS.mode = MODE;
const svcUrl = slug => `service.html?s=${slug}`;
const groups = () => (NS.content && NS.content.groups) || [];
const svcIn = g => ((NS.content && NS.content.services) || []).filter(x => x.group === g);
function megaServices() {
  const cols = groups().map(g => `<div class="mega__col"><h4>${esc(g.name)}</h4><ul>${svcIn(g.id).map(x => `<li><a href="${svcUrl(x.slug)}" data-mslug="${x.slug}">${esc(x.nav_label || x.name)}</a></li>`).join('')}</ul></div>`).join('');
  return `<div class="mega"><div class="mega__inner mega__inner--svc">
    <div class="mega__svc">${cols}</div>
    <a class="mega__promo" data-mpromo href="${NS.booking}" target="_blank" rel="noopener"><img src="${NS.clinic}exam-trial-frame.jpg" alt="" loading="lazy"><img class="mega__promo-alt" alt="" aria-hidden="true"><div><span class="eyebrow">Not sure where to start?</span><h3>Book an eye health exam</h3><span class="btn btn--light btn--sm"><span>Book now</span> ${ic('arrow','icon-arrow')}</span></div></a>
  </div></div>`;
}
/* services mega menu: the promo card previews the hovered service, and returns to the default when nothing is hovered.
   Shopify: each menu link carries the service metaobject's image + group; same card markup. */
(() => {
  let pre = false;
  const T = s => (NS.t ? NS.t(s) : s);
  const def = promo => { if (!promo._def) { const q = k => promo.querySelector(k).textContent; promo._def = { href: promo.getAttribute('href'), ey: q('.eyebrow'), h: q('h3'), bt: q('.btn>span') }; } };
  document.addEventListener('ns:ready', () => document.querySelectorAll('[data-mpromo]').forEach(def)); /* capture the English defaults before the language switcher runs */
  document.addEventListener('ns:lang', () => document.querySelectorAll('[data-mpromo]').forEach(p => { p._slug = undefined; swap(p, null); }));
  const swap = (promo, slug) => {
    const alt = promo.querySelector('.mega__promo-alt'), ey = promo.querySelector('.eyebrow'), h = promo.querySelector('h3'), bt = promo.querySelector('.btn>span');
    def(promo);
    if (promo._slug === slug) return; promo._slug = slug;
    if (!slug) { const d = promo._def; promo.classList.remove('is-alt'); promo.href = d.href; promo.target = '_blank'; ey.textContent = T(d.ey); h.textContent = T(d.h); bt.textContent = T(d.bt); return; }
    const x = ((NS.content && NS.content.services) || []).find(v => v.slug === slug); if (!x) return;
    const src = NS.svcImg ? NS.svcImg(slug) : '';
    if (src) { if (promo.classList.contains('is-alt') && alt.getAttribute('src') !== src) { promo.classList.remove('is-alt'); void alt.offsetWidth; } alt.src = src; promo.classList.add('is-alt'); }
    promo.href = svcUrl(slug); promo.removeAttribute('target');
    ey.textContent = T((groups().find(g => g.id === x.group) || {}).name || ''); h.textContent = T(x.name); bt.textContent = T('Learn more');
  };
  document.addEventListener('mouseover', e => {
    const mega = e.target.closest('.mega__inner--svc'); if (!mega) return;
    const promo = mega.querySelector('[data-mpromo]'); if (!promo) return;
    if (!pre && NS.svcImg) { pre = true; mega.querySelectorAll('[data-mslug]').forEach(a => { const i = new Image(); i.src = NS.svcImg(a.dataset.mslug); }); }
    const a = e.target.closest('[data-mslug]');
    if (a) swap(promo, a.dataset.mslug); else if (!e.target.closest('[data-mpromo]')) swap(promo, null);
  });
  document.addEventListener('mouseout', e => {
    const mega = e.target.closest('.mega__inner--svc'); if (!mega || (e.relatedTarget && mega.contains(e.relatedTarget))) return;
    const promo = mega.querySelector('[data-mpromo]'); promo && swap(promo, null);
  });
})();
function megaInfo() {
  const links = [['Knowledge', 'knowledge.html#knowledge'], ['Blog', 'knowledge.html#blog'], ['FAQ', 'knowledge.html#faq']];
  return `<div class="mega mega--small"><div class="mega__inner mega__inner--small"><div class="mega__col"><ul>${links.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div></div></div>`;
}
function headerHTML() {
  const shop = MODE === 'shop';
  const announce = shop
    ? [`${ic('truck','icon-sm')} Free shipping over 1,500 kr`, `${ic('ret','icon-sm')} 30-day returns on frames`, `${ic('sun','icon-sm')} Prescription sunglasses <a class="announce__pill" href="collection.html?type=sun&rx=1">Shop</a>`]
    : [`${ic('eyecheck','icon-sm')} Eye exams available this week <a class="announce__pill" href="${NS.booking}" target="_blank" rel="noopener">Book</a>`, `${ic('pin','icon-sm')} Kvitsøygata 10, Stavanger · Free parking outside`, `${ic('clock','icon-sm')} Thorough exams. Always time.`];
  const nav = shop ? `
      <div class="nav__item"><a class="nav__link" href="collection.html">Eyewear ${ic('chev')}</a>${megaShop()}</div>
      <div class="nav__item"><a class="nav__link" href="collection.html?type=sun">Sunglasses</a></div>
      <div class="nav__item"><a class="nav__link" href="collection.html?type=care">Eye care</a></div>
      <div class="nav__item"><a class="nav__link" href="${NS.booking}" target="_blank" rel="noopener">Order lenses</a></div>
      <div class="nav__item"><a class="nav__link" href="collection.html?sale=1">Sale <span class="nav__tag">-20%</span></a></div>` : `
      <div class="nav__item"><a class="nav__link" href="index.html#services">Services ${ic('chev')}</a>${megaServices()}</div>
      <div class="nav__item"><a class="nav__link" href="about.html">About</a></div>
      <div class="nav__item"><a class="nav__link" href="knowledge.html">Knowledge ${ic('chev')}</a>${megaInfo()}</div>
      <div class="nav__item"><a class="nav__link" href="prices.html">Prices</a></div>
      <div class="nav__item"><a class="nav__link" href="contact.html">Contact</a></div>`;
  const portal = shop
    ? `<a class="portal portal--back" href="index.html">${ic('left','icon-sm')} <span>NyttSyn Clinic</span></a>`
    : `<a class="portal" href="shop.html">${ic('bag','icon-sm')} <span>Shop</span></a>`;
  return `
  <div class="announce"><div class="container">
    <div class="announce__social"><a href="#" aria-label="Instagram">${ic('ig')}</a><a href="#" aria-label="Facebook">${ic('fb')}</a></div>
    <div class="announce__msg"><div class="announce__track">${announce.map((m, i) => `<div class="announce__item${i ? '' : ' is-active'}">${m}</div>`).join('')}</div></div>
    <div class="announce__links">${shop ? '<a href="shop.html#faq">Help</a><a href="mailto:info@nyttsyn.no">Contact</a>' : '<a href="tel:+4793210600">+47 932 10 600</a><a href="shop.html">Shop</a>'}</div>
  </div></div>
  <header class="header header--${MODE}" id="header"><div class="container header__inner">
    <a class="logo" href="${shop ? 'shop.html' : 'index.html'}" aria-label="NyttSyn ${shop ? 'Shop' : 'home'}"><img src="assets/brand/lockup-dark.png" alt="NyttSyn">${shop ? '<span class="logo__tag">Shop</span>' : ''}</a>
    <nav class="nav" aria-label="Main menu">${nav}</nav>
    <button class="hicon burger" data-open="mmenu" aria-label="Menu">${ic('menu')}</button>
    <div class="header__actions">
      <button class="hicon" data-open="search" aria-label="Search">${ic('search')}</button>
      ${shop ? `<button class="hicon hicon--hide-m" data-wish-open aria-label="Wishlist">${ic('heart')}<span class="hicon__count" data-wish-count>0</span></button>` : ''}
      ${shop ? `<button class="hicon" data-open="cart" aria-label="Cart">${ic('bag')}<span class="hicon__count" data-cart-count>0</span></button>` : ''}
      ${portal}
      ${shop ? '' : `<a class="btn btn--green btn--sm header__book" href="${NS.booking}" target="_blank" rel="noopener">${ic('cal')} Book eye exam</a>`}
    </div>
  </div></header>`;
}

function footerHTML() {
  const days = [['Mon','09–15'],['Tue','09–17'],['Wed','09–19'],['Thu','09–17'],['Fri','09–17'],['Sat','10–14'],['Sun','Closed']];
  const t = (new Date().getDay() + 6) % 7;
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__news footer__brand">
          <img src="assets/brand/logo-light.png" alt="NyttSyn">
          <h4>Newsletter</h4>
          <p>${MODE === 'shop' ? 'New arrivals and offers, a few times a month.' : 'Eye health tips and clinic news, a few times a year.'}</p>
          <form class="newsletter" data-news><input type="email" required placeholder="Email address" aria-label="Email"><button class="btn btn--light btn--sm">Subscribe</button></form>
          <div class="footer__social"><a href="#" aria-label="Instagram">${ic('ig')}</a><a href="#" aria-label="Facebook">${ic('fb')}</a><a href="#" aria-label="TikTok">${ic('tt')}</a><a href="#" aria-label="YouTube">${ic('yt')}</a></div>
        </div>
        ${MODE === 'shop' ? `<div><h4>Shop</h4><ul><li><a href="shop.html">Shop home</a></li>${shopLinks.slice(0, 5).map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
        <div><h4>Help</h4><ul><li><a href="shop.html#faq">FAQ</a></li><li><a href="shop.html#faq">Delivery &amp; returns</a></li><li><a href="mailto:info@nyttsyn.no">Contact</a></li><li><a href="index.html">NyttSyn Clinic</a></li></ul></div>` : `<div><h4>Services</h4><ul>${groups().map(g => `<li><a href="index.html#services">${esc(g.name)}</a></li>`).join('')}<li><a href="${NS.booking}" target="_blank" rel="noopener">Book an exam</a></li></ul></div>
        <div><h4>NyttSyn</h4><ul><li><a href="about.html">About</a></li><li><a href="knowledge.html">Knowledge</a></li><li><a href="knowledge.html#faq">FAQ</a></li><li><a href="prices.html">Prices</a></li><li><a href="contact.html">Contact</a></li><li><a href="shop.html">Shop</a></li></ul></div>`}
        <div><h4>Visit</h4><ul>
          <li style="display:flex;gap:.8rem">${ic('pin','icon-sm')}<span>Kvitsøygata 10, 3rd floor<br>4014 Stavanger</span></li>
          <li style="display:flex;gap:.8rem">${ic('phone','icon-sm')}<a href="tel:+4793210600">+47 932 10 600</a></li>
          <li style="display:flex;gap:.8rem">${ic('mail','icon-sm')}<a href="mailto:info@nyttsyn.no">info@nyttsyn.no</a></li>
          <li style="display:flex;gap:.8rem">${ic('car','icon-sm')}<span>Free parking outside</span></li></ul></div>
        <div><h4>Opening hours</h4><ul class="fhours">${days.map(([d,h],i)=>`<li class="${i===t?'today':''}"><span>${d}</span><span>${h}</span></li>`).join('')}</ul></div>
      </div>
      <div class="footer__bottom"><span>© 2026 NyttSyn</span><span style="opacity:.6">Prototype by KILOWOTT</span>
        <div class="pay"><span>VISA</span><span>MC</span><span>Vipps</span><span>Klarna</span><span>Apple Pay</span></div></div>
    </div>
    
  </footer>`;
}

function chromeHTML() {
  const cols = [['Optical','collection.html?type=optical',NS.media+'cat-optical.jpg'],['Sunglasses','collection.html?type=sun',NS.media+'cat-sun.jpg'],['New in','collection.html?sort=new',NS.media+'cat-women.jpg']];
  return `
  <div class="overlay" data-close></div>
  <aside class="drawer" id="cart" aria-label="Cart">
    <div class="drawer__head"><h3>Cart <span data-cart-count2 style="color:var(--ink-2);font-size:1.6rem"></span></h3><button class="x-btn" data-close aria-label="Close">${ic('x')}</button></div>
    <div class="drawer__body">
      <div class="coupon">Code <b>NYTTSYN10</b>: 10% off your first order</div>
      <div class="ship" data-ship></div>
      <div data-cart-items></div>
      <div class="cart-empty" data-cart-empty>${ic('bag')}<h4>Your cart is empty</h4><a class="btn" href="collection.html">Continue shopping</a>
        <div class="cart-cols">${cols.map(([t,h,i])=>`<a href="${h}"><div class="media"><img src="${i}" alt="" loading="lazy"></div><span>${t}</span></a>`).join('')}</div></div>
      <div class="upsell" data-upsell></div>
    </div>
    <div class="drawer__foot" data-cart-foot>
      <div class="cart-tools"><button class="cart-tool" data-panel="note">${ic('note')} Note</button><button class="cart-tool" data-panel="gift">${ic('gift')} Gift</button><button class="cart-tool" data-panel="coupon">${ic('tag')} Discount</button></div>
      <label class="cart-check"><input type="checkbox" data-case checked> Add free case and cloth</label>
      <div class="cart-sub"><span>Subtotal</span><b data-cart-total>0 kr</b></div>
      <p class="cart-note-txt">Incl. VAT. Shipping at checkout.</p>
      <div class="cart-btns"><a class="btn btn--outline" href="#">View cart</a><button class="btn" data-checkout>Checkout ${ic('lock','icon-sm')}</button></div>
      <div class="cart-panel" data-panel-box>
        <h5 data-panel-title>Note</h5><div data-panel-body></div>
        <div class="row"><button class="btn btn--outline btn--sm" data-panel-close>Cancel</button><button class="btn btn--sm" data-panel-save>Save</button></div>
      </div>
    </div>
  </aside>
  <aside class="drawer drawer--left mmenu" id="mmenu" aria-label="Menu">
    <div class="drawer__head"><img src="assets/brand/lockup-dark.png" alt="NyttSyn" style="height:3.2rem"><button class="x-btn" data-close aria-label="Close">${ic('x')}</button></div>
    <div class="drawer__body">
      ${(() => {
        const clinicPane = `<div class="mmenu__group"><b>Services</b>${groups().map(g => `<details><summary>${esc(g.name)} ${ic('chev','icon-sm')}</summary>${svcIn(g.id).map(x => `<a href="${svcUrl(x.slug)}">${esc(x.nav_label || x.name)}</a>`).join('')}</details>`).join('')}</div>
          <a href="about.html">About ${ic('chevr','icon-sm')}</a><a href="knowledge.html">Knowledge ${ic('chevr','icon-sm')}</a><a href="prices.html">Prices ${ic('chevr','icon-sm')}</a><a href="contact.html">Contact ${ic('chevr','icon-sm')}</a>`;
        const shopPane = `<a href="shop.html">Shop home ${ic('chevr','icon-sm')}</a>${shopLinks.map(([t,h]) => `<a href="${h}">${t} ${ic('chevr','icon-sm')}</a>`).join('')}`;
        return MODE === 'shop' ? `<div class="mmenu__pane on">${shopPane}<a href="index.html">${ic('left','icon-sm')} NyttSyn Clinic</a></div>` : `<div class="mmenu__pane on"><a class="mshop" href="shop.html"><img src="assets/media/cat-optical.jpg" alt="" loading="lazy"><span class="mshop__txt"><small>${ic('bag','icon-sm')} NyttSyn Shop</small><b>Glasses, lenses &amp; eye care</b></span><span class="mshop__go">${ic('arrow','icon-sm')}</span></a>${clinicPane}</div>`;
      })()}
    </div>
    <div class="mmenu__foot">${MODE === 'shop' ? `<a class="btn btn--green btn--block" href="collection.html">${ic('bag')} Shop all eyewear</a>` : `<a class="btn btn--green btn--block" href="${NS.booking}" target="_blank" rel="noopener">${ic('cal')} Book eye exam</a>`}<a class="btn btn--outline btn--block" href="tel:+4793210600">${ic('phone')} +47 932 10 600</a></div>
  </aside>
  <div class="search" id="search" role="dialog" aria-label="Search">
    <div class="search__bar">${ic('search')}<input type="search" placeholder="${MODE === 'shop' ? 'Search eyewear and eye care' : 'Search symptoms or services'}" data-search-input aria-label="Search"><button class="x-btn" data-close aria-label="Close">${ic('x')}</button></div>
    <div class="search__body">
      <h4>Popular</h4>
      <div class="search__tags">${(MODE === 'shop' ? ['Sunglasses','Round','Titanium','Gold','Eye drops'] : ['Headaches','Dry eyes','Children','Reading','Contact lenses']).map(t=>`<button class="pill" data-tag="${t}">${t}</button>`).join('')}</div>
      <h4 data-search-h>Most popular</h4>
      <div class="search__res" data-search-res></div>
    </div>
  </div>
  <div class="modal" id="qv" role="dialog" aria-label="Quick view"><button class="x-btn modal__x" data-close aria-label="Close">${ic('x')}</button><div data-qv-body></div></div>
  <div class="popup" id="popup" role="dialog" aria-label="Welcome offer">
    <button class="x-btn" data-close aria-label="Close">${ic('x')}</button>
    <div class="popup__media"><img src="${NS.media}hero-optical.jpg" alt=""></div>
    <div class="popup__body"><span class="eyebrow" style="opacity:.75">Welcome</span>
      <h3>10% off your first pair</h3>
      <ul><li>${ic('check')} All frames and sunglasses</li><li>${ic('check')} Free fitting by an optician</li></ul>
      <form class="newsletter" data-news><input type="email" required placeholder="Din e-postadresse" aria-label="E-post"><button class="btn btn--light btn--sm">Get code</button></form>
      <button class="popup__skip" data-close>No thanks</button></div>
  </div>
  <div class="sidetab" id="sidetab"><button class="x" aria-label="Hide">${ic('x')}</button><button class="t" data-open="popup">10% off</button></div>
  ${MODE === 'shop' ? '' : `<a class="btn btn--green book-fab" href="${NS.booking}" target="_blank" rel="noopener">${ic('cal')} Book</a>`}
  <button class="totop" aria-label="Back to top"><svg class="ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22"/></svg>${ic('up')}</button>
  <div class="toast" id="toast">${ic('check')}<span></span></div>`;
}

/* ---------------- product card ---------------- */
NS.card = (p, opts = {}) => {
  const price = p.compare ? `<s>${kr(p.compare)}</s> <b class="sale">${kr(p.price)}</b>` : `<b>${kr(p.price)}</b>`;
  const sw = p.colors.map((c, i) => `<button class="sw ${i ? '' : 'is-active'}" style="--c:${NS.colors[c]}" title="${c}" aria-label="${c}"></button>`).join('');
  return `<div class="pcard" data-pid="${p.id}">
    <a class="pcard__media" href="product.html?id=${p.id}"><img class="main" src="${p.img[0]}" alt="${esc(p.name)}" loading="lazy"></a>
    <div class="bcard">
      <span class="bcard__vendor">${esc(p.vendor)}</span>
      <div class="bcard__row"><a class="bcard__name" href="product.html?id=${p.id}">${esc(p.name)}</a><span class="bcard__price">${price}</span></div>
      <div class="bcard__row"><div class="swatches" role="radiogroup" aria-label="Colour">${sw}</div>
        <button class="btn btn--xs bundle__add" data-add="${p.id}">${ic('plus','icon-sm')} Add</button></div>
    </div>
  </div>`;
};

/* ---------------- cart ---------------- */
function saveCart() { store.set('cart', NS.cart); renderCart(); }
NS.addToCart = (id, o = {}) => {
  const p = NS.byId(id); if (!p) return;
  const color = o.color || p.colors[0] || '';
  const lens = o.lens || NS.lensOptions[p.type][0];
  const key = [id, color, lens.id, o.rx || ''].join('|');
  const ex = NS.cart.find(i => i.key === key);
  if (ex) ex.qty += o.qty || 1;
  else NS.cart.push({ key, id, color, lens: { id: lens.id, name: lens.name, price: lens.price }, rx: o.rx || '', qty: o.qty || 1 });
  saveCart();
  $$('[data-cart-count]').forEach(e => { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); });
  if (o.silent) return;
  openPanel('cart');
};
function lineTotal(i) { const p = NS.byId(i.id); return (p.price + (i.lens?.price || 0)) * i.qty; }
function renderCart() {
  const count = NS.cart.reduce((a, i) => a + i.qty, 0);
  const total = NS.cart.reduce((a, i) => a + lineTotal(i), 0);
  $$('[data-cart-count]').forEach(e => e.textContent = count);
  $$('[data-cart-count2]').forEach(e => e.textContent = count ? `(${count})` : '');
  const list = $('[data-cart-items]'); if (!list) return;
  list.innerHTML = NS.cart.map((i, k) => {
    const p = NS.byId(i.id);
    return `<div class="citem"><a class="citem__img" href="product.html?id=${p.id}"><img src="${p.img[0]}" alt=""></a>
      <div class="citem__info"><b>${esc(p.name)}</b><small>${p.type === 'care' ? 'Eye care' : `${esc(i.color)} · ${esc(i.lens.name)}${i.lens.price ? ' (+' + kr(i.lens.price) + ')' : ''}`}</small>${i.rx ? `<small>${esc(i.rx)}</small>` : ''}
        <div class="citem__row"><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Decrease">${ic('minus','icon-sm')}</button><input value="${i.qty}" readonly aria-label="Quantity"><button data-q="${k}" data-d="1" aria-label="Increase">${ic('plus','icon-sm')}</button></div><b>${kr(lineTotal(i))}</b></div>
        <button class="citem__rm" data-rm="${k}">Remove</button></div></div>`;
  }).join('');
  $('[data-cart-empty]').style.display = count ? 'none' : '';
  $('[data-cart-foot]').style.display = count ? '' : 'none';
  $('[data-cart-total]').textContent = kr(total);
  const left = Math.max(0, FREE_SHIP - total), pct = Math.min(100, total / FREE_SHIP * 100);
  $('[data-ship]').innerHTML = count ? `<p>${left ? `<b>${kr(left)}</b> away from <b>free shipping</b>` : `${ic('check','icon-sm')} You get <b>free shipping</b>`}</p><div class="ship__bar"><i style="width:${pct}%"></i><em style="left:${pct}%">${ic('truck')}</em></div>` : '';
  const ups = $('[data-upsell]');
  if (count) {
    const inCart = NS.cart.map(i => i.id);
    const recs = NS.products.filter(p => p.type === 'care' && !inCart.includes(p.id)).slice(0, 3);
    ups.innerHTML = `<h5>Care for your eyes &amp; glasses</h5>` + recs.map(p => `<div class="upsell__item"><img src="${p.img[0]}" alt=""><div><b>${esc(p.name)}</b>${kr(p.price)}</div><button class="btn btn--xs btn--outline" data-add="${p.id}" data-silent>Add</button></div>`).join('');
  } else ups.innerHTML = '';
}

/* ---------------- wishlist ---------------- */
function toggleWish(id, btn) {
  const i = NS.wish.indexOf(id);
  if (i > -1) NS.wish.splice(i, 1); else NS.wish.push(id);
  store.set('wish', NS.wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('is-on', NS.wish.includes(id)));
  $$('[data-wish-count]').forEach(e => e.textContent = NS.wish.length);
  toast(i > -1 ? 'Removed from wishlist' : 'Added to wishlist');
}

/* ---------------- panels ---------------- */
let openId = null;
function openPanel(id) {
  closePanel(true);
  const el = document.getElementById(id); if (!el) return;
  el.classList.add('on'); openId = id;
  if (id !== 'search') $('.overlay').classList.add('on');
  else $('.overlay').classList.add('on');
  document.body.classList.add('lock');
  if (id === 'search') setTimeout(() => $('[data-search-input]').focus(), 300);
}
function closePanel(silent) {
  $$('.drawer.on,.search.on,.modal.on,.popup.on,.filters.on').forEach(e => e.classList.remove('on'));
  $('.overlay')?.classList.remove('on');
  document.body.classList.remove('lock');
  $('[data-panel-box]')?.classList.remove('on');
  openId = null;
}
NS.openPanel = openPanel; NS.closePanel = closePanel;

function toast(msg) {
  const t = $('#toast'); if (!t) return;
  t.querySelector('span').textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2400);
}
NS.toast = toast;

/* ---------------- quick view ---------------- */
function quickView(id) {
  const p = NS.byId(id); if (!p) return;
  const lensSet = NS.lensOptions[p.type];
  $('[data-qv-body]').innerHTML = `<div class="qv">
    <div class="qv__media"><img src="${p.img[0]}" alt="${esc(p.name)}" data-qv-main>
      <div class="qv__thumbs">${p.img.map((s, i) => `<button class="${i ? '' : 'is-active'}" data-qv-img="${s}"><img src="${s}" alt=""></button>`).join('')}</div></div>
    <div class="qv__info pinfo">
      <span class="pinfo__vendor">${esc(p.vendor)}</span>
      <h2 class="pinfo__title">${esc(p.name)}</h2>
      <div class="pinfo__rating"><span class="stars">★★★★★</span> ${p.rating} · ${p.reviews} reviews</div>
      <div class="price">${p.compare ? `<s>${kr(p.compare)}</s><span class="sale">${kr(p.price)}</span>` : kr(p.price)}</div>
      <p class="pinfo__desc">${esc(p.desc)}</p>
      <div class="opt"><div class="opt__label"><span>Colour: <b data-qv-color>${p.colors[0]}</b></span></div>
        <div class="swatches">${p.colors.map((c, i) => `<button class="sw ${i ? '' : 'is-active'}" style="--c:${NS.colors[c]}" data-qv-sw="${c}" aria-label="${c}"></button>`).join('')}</div></div>
      <div class="opt"><div class="opt__label"><span>Lenses</span></div>
        <div class="pills">${lensSet.map((l, i) => `<button class="pill ${i ? '' : 'is-active'}" data-qv-lens="${l.id}">${l.name}${l.price ? ' +' + kr(l.price) : ''}</button>`).join('')}</div></div>
      <div class="buy"><div class="qty"><button data-qv-q="-1" aria-label="Decrease">${ic('minus','icon-sm')}</button><input value="1" data-qv-qty aria-label="Quantity"><button data-qv-q="1" aria-label="Increase">${ic('plus','icon-sm')}</button></div>
        <button class="btn" data-qv-add="${p.id}">Add to cart</button><button class="btn-wish ${NS.wish.includes(p.id)?'is-on':''}" data-wish="${p.id}" aria-label="Wishlist">${ic('heart')}</button></div>
      <a class="link-u" href="product.html?id=${p.id}" style="font-size:1.4rem;font-weight:500">Full details →</a>
    </div></div>`;
  openPanel('qv');
}

/* ---------------- search ---------------- */
function renderSearch(q = '') {
  q = q.trim().toLowerCase();
  const res = $('[data-search-res]'), h = $('[data-search-h]');
  let list = MODE === 'shop' ? NS.products : [];
  if (q && MODE === 'shop') list = NS.products.filter(p => [p.name, p.shape, p.material, p.type === 'sun' ? 'sunglasses sun' : p.type === 'care' ? 'eye care cleaning drops case' : 'optical glasses', p.colors.join(' '), p.feat.join(' ')].join(' ').toLowerCase().includes(q));
  const svc = q && MODE !== 'shop' ? ((NS.content && NS.content.services) || []).filter(s => [s.name, s.summary, (s.for_whom || []).join(' ')].join(' ').toLowerCase().includes(q)) : [];
  h.textContent = q ? `${list.length + svc.length} results for “${q}”` : (MODE === 'shop' ? 'Most popular' : 'Try a symptom or service');
  res.innerHTML = svc.slice(0, 6).map(s => `<a class="mega__card" href="service.html?s=${s.slug}"><div class="media"><img src="${NS.svcImg ? NS.svcImg(s.slug) : ''}" alt=""></div><b>${esc(s.name)}</b><span>Clinic service</span></a>`).join('') +
    list.slice(0, q ? 12 : 6).map(p => `<a class="mega__card" href="product.html?id=${p.id}"><div class="media"><img src="${p.img[0]}" alt=""></div><b>${esc(p.name)}</b><span>${kr(p.price)}</span></a>`).join('') +
    (q && !list.length && !svc.length ? `<p class="search__empty">No results.</p>` : '');
}

/* ---------------- carousels ---------------- */
NS.initCarousels = (root = document) => {
  $$('.carousel', root).forEach(c => {
    if (c._init) return; c._init = 1;
    const t = $('.carousel__track', c), prev = $('.carousel__arrow--prev', c), next = $('.carousel__arrow--next', c), bar = $('.carousel__progress i', c);
    const step = () => (t.firstElementChild?.getBoundingClientRect().width || 300) + parseFloat(getComputedStyle(t).columnGap || 20);
    prev && prev.addEventListener('click', () => t.scrollBy({ left: -step() }));
    next && next.addEventListener('click', () => t.scrollBy({ left: step() }));
    const upd = () => {
      const max = t.scrollWidth - t.clientWidth;
      if (prev) prev.disabled = t.scrollLeft < 4;
      if (next) next.disabled = t.scrollLeft > max - 4;
      if (bar) { const w = Math.max(12, t.clientWidth / t.scrollWidth * 100); bar.style.width = w + '%'; bar.style.transform = `translateX(${max ? t.scrollLeft / max * (100 / w * 100 - 100) : 0}%)`; }
    };
    t.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    // drag to scroll (desktop)
    let down = false, sx = 0, sl = 0, moved = false;
    t.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; t.style.scrollSnapType = 'none'; t.style.scrollBehavior = 'auto'; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 5) moved = true; t.scrollLeft = sl - d; });
    addEventListener('pointerup', () => { if (!down) return; down = false; t.style.scrollSnapType = ''; t.style.scrollBehavior = ''; });
    t.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    if (c.dataset.autoplay) {
      let timer = setInterval(() => { const max = t.scrollWidth - t.clientWidth; if (t.scrollLeft >= max - 4) t.scrollTo({ left: 0 }); else t.scrollBy({ left: step() }); }, +c.dataset.autoplay);
      c.addEventListener('mouseenter', () => clearInterval(timer));
    }
  });
};

/* ---------------- countdowns ---------------- */
NS.initCountdowns = () => {
  $$('[data-countdown]').forEach(el => {
    const days = +el.dataset.countdown || 3;
    const end = Date.now() + days * 864e5 + 3600e3 * 5 + 60e3 * 47;
    const lab = el.dataset.short ? ['Days','Hrs','Min','Sec'] : ['Days','Hours','Minutes','Seconds'];
    el.classList.add('cd');
    el.innerHTML = lab.map(l => `<div class="cd__u"><b>00</b><small>${l}</small></div>`).join('');
    const b = $$('b', el);
    const tick = () => { let s = Math.max(0, Math.floor((end - Date.now()) / 1000)); const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60]; v.forEach((n, i) => { const t = String(n).padStart(2, '0'); if (b[i].textContent !== t) b[i].textContent = t; }); };
    tick(); setInterval(tick, 1000);
  });
};

/* ---------------- reveal ---------------- */
NS.initReveal = () => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
};

/* lazy autoplay videos only while visible */
NS.initVideos = () => {
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (v.dataset.src && !v.src) { v.src = v.dataset.src; } v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' });
  $$('video[data-auto]').forEach(v => { v.muted = true; v.playsInline = true; io.observe(v); });
};

/* ---------------- hotspots / accordion ---------------- */
NS.initSpots = () => {
  /* hotspot cards: keep the card inside its image frame (flip below the dot near the top, shift sideways near the edges) */
  const placeSpot = sp => {
    const card = sp.querySelector('.spot__card'); if (!card) return;
    const frame = sp.closest('.hs__stage') || sp.offsetParent || sp.parentElement; if (!frame) return;
    sp.style.setProperty('--dx', '0px'); sp.classList.remove('spot--below');
    const f = frame.getBoundingClientRect(), b = sp.getBoundingClientRect(), cw = card.offsetWidth, ch = card.offsetHeight, gap = 12;
    const cx = b.left + b.width / 2;
    if (b.top - f.top < ch + 22 && f.bottom - b.bottom > ch + 22) sp.classList.add('spot--below');
    const left = cx - cw / 2, min = f.left + gap, max = f.right - gap - cw;
    const dx = max < min ? (f.left + f.width / 2 - cw / 2) - left : Math.min(Math.max(left, min), max) - left;
    sp.style.setProperty('--dx', Math.round(dx) + 'px');
  };
  $$('.spot').forEach(sp => sp.addEventListener('mouseenter', () => placeSpot(sp)));
  $$('.spot__btn').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const s = b.closest('.spot'); const was = s.classList.contains('open'); $$('.spot.open').forEach(x => x.classList.remove('open')); if (!was) { placeSpot(s); s.classList.add('open'); } }));
  addEventListener('resize', () => $$('.spot.open').forEach(placeSpot));
  document.addEventListener('click', () => $$('.spot.open').forEach(x => x.classList.remove('open')));
};
NS.initAcc = () => {
  $$('.acc__q').forEach(q => q.addEventListener('click', () => { const a = q.closest('.acc'); const list = a.parentElement; const was = a.classList.contains('open'); $$('.acc.open', list).forEach(x => x.classList.remove('open')); if (!was) a.classList.add('open'); q.setAttribute('aria-expanded', !was); }));
};

/* ---------------- boot ---------------- */
function boot() {
  const h = $('#site-header'); if (h) h.outerHTML = headerHTML();
  const f = $('#site-footer'); if (f) f.outerHTML = footerHTML();
  document.body.insertAdjacentHTML('beforeend', chromeHTML());
  renderCart(); renderSearch();
  $$('[data-wish-count]').forEach(e => e.textContent = NS.wish.length);

  // announcement rotator
  const items = $$('.announce__item'); let ai = 0;
  setInterval(() => { const cur = items[ai]; cur.classList.remove('is-active'); cur.classList.add('is-out'); ai = (ai + 1) % items.length; const nx = items[ai]; nx.classList.remove('is-out'); void nx.offsetWidth; nx.classList.add('is-active'); setTimeout(() => cur.classList.remove('is-out'), 700); }, 4200);

  // header shadow + back to top
  const header = $('#header'), totop = $('.totop'), ring = $('.totop circle');
  const onScroll = () => {
    const y = scrollY; header.classList.toggle('is-scrolled', y > 10);
    totop.classList.toggle('on', y > 700); const ft = $('.footer'), atFoot = ft && ft.getBoundingClientRect().top < innerHeight - 40; $('.book-fab')?.classList.toggle('on', y > innerHeight * .9 && !atFoot);
    const max = document.documentElement.scrollHeight - innerHeight; ring.style.strokeDashoffset = 138 - 138 * (y / max);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // delegated clicks
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open],[data-close],[data-add],[data-wish],[data-qv],[data-q],[data-rm],[data-qv-img],[data-qv-sw],[data-qv-lens],[data-qv-q],[data-qv-add],[data-tag],[data-panel],[data-panel-close],[data-panel-save],[data-checkout],[data-mtab],[data-wish-open],[data-close-nav],.sw');
    if (!t) return;
    if (t.matches('[data-open]')) { e.preventDefault(); openPanel(t.dataset.open); if (t.dataset.open === 'popup') $('#sidetab').classList.add('gone'); return; }
    if (t.matches('[data-close]')) { e.preventDefault(); closePanel(); return; }
    if (t.matches('[data-close-nav]')) { closePanel(); return; }
    if (t.matches('[data-add]')) { e.preventDefault(); NS.addToCart(t.dataset.add, { silent: t.hasAttribute('data-silent'), color: t.closest('.pcard')?.querySelector('.sw.is-active')?.title }); if (t.hasAttribute('data-silent')) toast('Added to cart'); return; }
    if (t.matches('[data-wish]')) { e.preventDefault(); toggleWish(t.dataset.wish); return; }
    if (t.matches('[data-wish-open]')) { location.href = 'collection.html?wish=1'; return; }
    if (t.matches('[data-qv]')) { e.preventDefault(); quickView(t.dataset.qv); return; }
    if (t.matches('[data-q]')) { const i = NS.cart[+t.dataset.q]; i.qty += +t.dataset.d; if (i.qty < 1) NS.cart.splice(+t.dataset.q, 1); saveCart(); return; }
    if (t.matches('[data-rm]')) { NS.cart.splice(+t.dataset.rm, 1); saveCart(); return; }
    if (t.matches('[data-qv-img]')) { $('[data-qv-main]').src = t.dataset.qvImg; $$('[data-qv-img]').forEach(b => b.classList.toggle('is-active', b === t)); return; }
    if (t.matches('[data-qv-sw]')) { $$('[data-qv-sw]').forEach(b => b.classList.toggle('is-active', b === t)); $('[data-qv-color]').textContent = t.dataset.qvSw; return; }
    if (t.matches('[data-qv-lens]')) { $$('[data-qv-lens]').forEach(b => b.classList.toggle('is-active', b === t)); return; }
    if (t.matches('[data-qv-q]')) { const q = $('[data-qv-qty]'); q.value = Math.max(1, (+q.value || 1) + +t.dataset.qvQ); return; }
    if (t.matches('[data-qv-add]')) {
      const p = NS.byId(t.dataset.qvAdd); const lid = $('[data-qv-lens].is-active').dataset.qvLens;
      NS.addToCart(p.id, { color: $('[data-qv-color]').textContent, lens: NS.lensOptions[p.type].find(l => l.id === lid), qty: +$('[data-qv-qty]').value || 1 }); return;
    }
    if (t.matches('[data-tag]')) { const i = $('[data-search-input]'); i.value = t.dataset.tag; renderSearch(i.value); return; }
    if (t.matches('[data-panel]')) {
      const map = { note: ['Order note', '<textarea rows="4"></textarea>'], gift: ['Gift wrap', '<label class="cart-check"><input type="checkbox" checked> Gift wrap (+49 kr)</label><textarea rows="2" placeholder="Message"></textarea>'], coupon: ['Discount code', '<input value="NYTTSYN10">'] };
      const [ti, bo] = map[t.dataset.panel]; $('[data-panel-title]').textContent = ti; $('[data-panel-body]').innerHTML = bo; $('[data-panel-box]').classList.add('on'); return;
    }
    if (t.matches('[data-panel-close]')) { $('[data-panel-box]').classList.remove('on'); return; }
    if (t.matches('[data-panel-save]')) { $('[data-panel-box]').classList.remove('on'); toast('Saved'); return; }
    if (t.matches('[data-checkout]')) { toast('Prototype: checkout not connected'); return; }
    if (t.matches('[data-mtab]')) { $$('[data-mtab]').forEach(b => b.classList.toggle('is-active', b === t)); $$('.mmenu__pane').forEach((p, i) => p.classList.toggle('on', i === +t.dataset.mtab)); return; }
    if (t.matches('.sw') && t.closest('.pcard')) {
      e.preventDefault(); const sws = $$('.sw', t.parentElement); sws.forEach(s => s.classList.toggle('is-active', s === t));
      const media = t.closest('.pcard').querySelector('.pcard__media'); media.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 400 });
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
  $('[data-search-input]').addEventListener('input', e => renderSearch(e.target.value));
  $$('[data-news]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.reset(); closePanel(); toast('Thanks! Check your inbox'); }));

  // side tab + popup (once per session)
  const st = $('#sidetab'); $('.x', st).addEventListener('click', () => st.classList.add('gone'));
  let seen = false; try { seen = !!sessionStorage.getItem('ns_popup'); } catch {}
  if (!seen && document.body.dataset.popup !== 'off') {
    setTimeout(() => { if (!openId) { openPanel('popup'); try { sessionStorage.setItem('ns_popup', 1); } catch {} } }, 9000);
  }

  NS.initCarousels(); NS.initCountdowns(); NS.initReveal(); NS.initVideos(); NS.initSpots(); NS.initAcc();
  document.dispatchEvent(new Event('ns:ready'));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
