/* NyttSyn – homepage sections (runs before theme boot, so carousels/reveals pick these up) */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { ic, esc, kr } = NS;

/* ---------- product grids ---------- */
$('[data-grid="best"]').innerHTML = ['preikestolen', 'lysefjord', 'sola', 'kjerag'].map(id => NS.card(NS.byId(id))).join('');
$('[data-grid="look"]').innerHTML = ['sola', 'ulsnes', 'hafrsfjord', 'revtangen'].map(id => NS.card(NS.byId(id), { feat: false })).join('');

/* look hotspot card */
$$('[data-look]').forEach(s => { const p = NS.byId(s.dataset.look); s.insertAdjacentHTML('beforeend', `<a class="spot__card" href="product.html?id=${p.id}"><img src="${p.img[0]}" alt=""><span><b>${esc(p.name)}</b><span>${kr(p.price)}</span></span></a>`); });

/* ---------- featured product + compare ---------- */
const fp = $('[data-featured]'); NS.renderPDP(fp, NS.byId(fp.dataset.featured));
const cmp = $('[data-compare]'); NS.renderCompare(cmp, cmp.dataset.compare.split(','));

/* ---------- marquees: duplicate content for seamless loop ---------- */
$$('[data-marquee]').forEach(t => { t.innerHTML += t.innerHTML; t.innerHTML += t.innerHTML; });

/* ---------- feed (reels) ---------- */
const feed = [['feed-1', 'sola', '12.4k'], ['feed-2', 'lysefjord', '8.1k'], ['feed-3', 'ulsnes', '21k'], ['card-2', 'preikestolen', '5.6k'], ['card-1', 'kjerag', '9.9k'], ['feed-2', 'madla', '3.2k']];
$('[data-feed]').innerHTML = feed.map(([v, id, views], i) => { const p = NS.byId(id); return `<div class="reel">
  <video data-auto muted loop playsinline preload="none" poster="${NS.media}${v}.jpg" data-src="${NS.media}${v}.mp4"></video>
  <span class="reel__views">${ic('play','icon-sm')} ${views}</span><button class="reel__mute" aria-label="Sound">${ic('vol')}</button>
  <div class="reel__prod"><img src="${p.img[0]}" alt=""><span><b>${esc(p.name)}</b><span>${kr(p.price)}</span></span><button class="pcard__act" data-qv="${p.id}" aria-label="Quick view">${ic('bag')}</button></div></div>`; }).join('');
$$('.reel__mute').forEach(b => b.addEventListener('click', () => { const v = b.parentElement.querySelector('video'); v.muted = !v.muted; b.innerHTML = ic(v.muted ? 'vol' : 'volon'); }));

/* ---------- social ---------- */
$('[data-social]').innerHTML = Array.from({ length: 8 }, (_, i) => `<a class="social-tile" href="#"><img src="${NS.media}social-${i + 1}.jpg" alt="" loading="lazy">${ic('ig')}</a>`).join('');

/* ---------- bundle builder ---------- */
const bundleIds = ['lysefjord', 'preikestolen', 'kjerag', 'sola', 'eiganes', 'ulsnes', 'hillevag', 'madla', 'storhaug', 'hafrsfjord'];
const pick = [];
const MAX = 2, OFF = .2;
$('[data-bundle-list]').innerHTML = bundleIds.map(id => { const p = NS.byId(id); return `<div class="pcard bundle__card" data-pid="${p.id}">
  <a class="pcard__media" href="product.html?id=${p.id}"><img class="main" src="${p.img[0]}" alt="${esc(p.name)}" loading="lazy"><img class="alt" src="${p.img[1]}" alt="" loading="lazy">
  <div class="pcard__feat"><div>${p.feat.concat(p.feat).map(f => `<span>${f}</span>`).join('')}</div></div></a>
  <div class="pcard__body"><span class="pcard__vendor">${esc(p.vendor)}</span><a class="pcard__title" href="product.html?id=${p.id}">${esc(p.name)}</a><div class="price">${p.compare ? `<s>${kr(p.compare)}</s><span class="sale">${kr(p.price)}</span>` : kr(p.price)}</div></div>
  <select class="bundle__select" aria-label="Colour">${p.colors.map(c => `<option>${c}</option>`).join('')}</select>
  <button class="btn btn--sm bundle__add" data-bundle="${p.id}">${ic('plus','icon-sm')} Add</button></div>`; }).join('');
const renderBundle = () => {
  const slots = $('[data-bundle-slots]');
  slots.innerHTML = Array.from({ length: MAX }, (_, i) => { const it = pick[i]; if (!it) return `<div class="bslot"><div class="bslot__img"></div><div class="bslot__lines"><i></i><i></i></div></div>`; const p = NS.byId(it.id);
    return `<div class="bslot filled"><div class="bslot__img"><img src="${p.img[0]}" alt=""></div><div style="flex:1"><b>${esc(p.name)}</b><small>${esc(it.color)} · ${kr(p.price)}</small></div><button class="bslot__rm" data-brm="${i}" aria-label="Remove">${ic('x','icon-sm')}</button></div>`; }).join('');
  const sum = pick.reduce((a, i) => a + NS.byId(i.id).price, 0), full = pick.length === MAX;
  $('[data-bundle-bar]').style.transform = `scaleX(${pick.length / MAX})`;
  $('[data-bundle-was]').textContent = full ? kr(sum) : '';
  $('[data-bundle-total]').textContent = kr(Math.round(full ? sum * (1 - OFF) : sum));
  const b = $('[data-bundle-cart]'); b.disabled = !full; b.style.opacity = full ? 1 : .45;
  $$('[data-bundle]').forEach(btn => { const on = pick.some(i => i.id === btn.dataset.bundle); btn.classList.toggle('is-added', on); btn.innerHTML = on ? `${ic('check','icon-sm')} Added` : `${ic('plus','icon-sm')} Add`; });
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-bundle]'), r = e.target.closest('[data-brm]'), c = e.target.closest('[data-bundle-cart]');
  if (a) { const id = a.dataset.bundle; const ix = pick.findIndex(i => i.id === id); if (ix > -1) pick.splice(ix, 1); else { if (pick.length >= MAX) { NS.toast('Bundle full: remove one to swap'); return; } pick.push({ id, color: a.parentElement.querySelector('select').value }); } renderBundle(); }
  if (r) { pick.splice(+r.dataset.brm, 1); renderBundle(); }
  if (c && pick.length === MAX) { pick.forEach(i => NS.addToCart(i.id, { color: i.color, silent: true })); pick.length = 0; renderBundle(); NS.toast('Bundle added to cart (-20% at checkout)'); NS.openPanel('cart'); }
});
renderBundle();

/* ---------- FAQ tabs ---------- */
$$('[data-faq]').forEach(b => b.addEventListener('click', () => { $$('[data-faq]').forEach(x => x.classList.toggle('is-active', x === b)); $$('[data-faq-pane]').forEach(p => p.hidden = p.dataset.faqPane !== b.dataset.faq); }));

document.addEventListener('ns:ready', () => {
  /* ---------- hero slideshow ---------- */
  const hero = $('#hero'), slides = $$('.hero__slide', hero), dots = $$('.hero__dot', hero);
  let cur = 0, timer; const DUR = 7000;
  const go = i => {
    slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
    const old = slides[cur].querySelector('video'); old && old.pause();
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-active'); dots[cur].classList.remove('is-active'); void dots[cur].offsetWidth; dots[cur].classList.add('is-active');
    const v = slides[cur].querySelector('video'); if (v) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    hero.classList.toggle('is-light-nav', slides[cur].dataset.light === '1' && innerWidth > 990);
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR);
  };
  hero.style.setProperty('--dur', DUR + 'ms');
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $$('[data-hero]', hero).forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.hero)));
  let sx = 0; hero.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1)); });
  go(0);

  /* ---------- featured collection: scroll-driven collage + circle reveal ---------- */
  const fc = $('#fc'), imgs = $$('.fc__img', fc), circle = $('.fc__circle', fc), title = $('.fc__title', fc), reveal = $('.fc__reveal', fc);
  const drift = [[-1, -1], [1, -1.2], [-1.2, 1], [1, 1.1], [1.3, -.3], [-1.3, .6]];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const onFc = () => {
    const r = fc.getBoundingClientRect(), total = fc.offsetHeight - innerHeight;
    const p = clamp(-r.top / total);
    // stage 1 (0–.45): images float outward and fade; stage 2 (.35–.8): circle grows to full; stage 3 (.75–1): copy appears
    const s1 = ease(clamp(p / .5));
    imgs.forEach((im, i) => { const [dx, dy] = drift[i]; im.style.transform = `translate(${dx * s1 * 22}vw,${dy * s1 * 26}vh) scale(${1 - s1 * .15})`; im.style.opacity = 1 - clamp((p - .25) / .2); });
    const s2 = ease(clamp((p - .3) / .45));
    const vmax = Math.max(innerWidth, innerHeight) * 1.5;
    const base = Math.min(innerWidth, innerHeight) * .24;
    const size = base + (vmax - base) * s2;
    circle.style.width = circle.style.height = size + 'px';
    circle.style.transform = `translate(-50%,-50%) scale(${clamp(p / .22)})`;
    title.style.opacity = 1 - clamp((p - .3) / .15);
    const s3 = clamp((p - .72) / .15);
    reveal.style.opacity = s3; reveal.style.transform = `translateY(${(1 - s3) * 30}px)`; reveal.classList.toggle('on', s3 > .5);
  };
  addEventListener('scroll', onFc, { passive: true }); addEventListener('resize', onFc); onFc();

  /* ---------- scroll stack: scale down cards as next one covers ---------- */
  const items = $$('.stack__item');
  const onStack = () => items.forEach((it, i) => {
    const next = items[i + 1]; const card = it.firstElementChild;
    if (!next) return;
    const top = parseFloat(getComputedStyle(it).top);
    const d = next.getBoundingClientRect().top - top; const h = it.offsetHeight;
    const k = clamp(1 - d / h);
    card.style.transform = `scale(${1 - k * .06})`; card.style.filter = `brightness(${1 - k * .35})`;
  });
  addEventListener('scroll', onStack, { passive: true }); onStack();

  /* ---------- counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target, to = +el.dataset.count, dec = +el.dataset.dec || 0, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1600); el.textContent = (to * ease(k)).toFixed(dec) + (k === 1 && !dec ? '+' : ''); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); io.unobserve(el); }), { threshold: .6 });
  $$('[data-count]').forEach(el => io.observe(el));
});
})();

/* category cards: 3D tilt toward the cursor (Quantum style) */
document.querySelectorAll('.ccard').forEach(c => {
  const inner = c.querySelector('.ccard__in');
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    inner.style.transition = 'transform .12s linear';
    inner.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) scale(.97)`;
  });
  c.addEventListener('mouseleave', () => { inner.style.transition = ''; inner.style.transform = ''; });
});
