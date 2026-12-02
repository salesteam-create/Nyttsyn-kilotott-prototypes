/* NyttSyn – homepage sections (runs before theme boot, so carousels/reveals pick these up) */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { ic, esc, kr } = NS;

/* ---------- product grids ---------- */
$('[data-grid="best"]').innerHTML = ['preikestolen', 'lysefjord', 'sola', 'kjerag'].map(id => NS.card(NS.byId(id))).join('');
const lookEl = $('[data-grid="look"]'); if (lookEl) lookEl.innerHTML = ['sola', 'ulsnes', 'hafrsfjord', 'revtangen'].map(id => NS.card(NS.byId(id), { feat: false })).join('');

/* look hotspot card */
$$('[data-look]').forEach(s => { const p = NS.byId(s.dataset.look); s.insertAdjacentHTML('beforeend', `<a class="spot__card" href="product.html?id=${p.id}"><img src="${p.img[0]}" alt=""><span><b>${esc(p.name)}</b><span>${kr(p.price)}</span></span></a>`); });

/* ---------- featured product + compare ---------- */
const fp = $('[data-featured]'); if (fp) NS.renderPDP(fp, NS.byId(fp.dataset.featured));
const cmp = $('[data-compare]'); if (cmp) NS.renderCompare(cmp, cmp.dataset.compare.split(','));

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
const socialEl = $('[data-social]'); if (socialEl) socialEl.innerHTML = Array.from({ length: 8 }, (_, i) => `<a class="social-tile" href="#"><img src="${NS.media}social-${i + 1}.jpg" alt="" loading="lazy">${ic('ig')}</a>`).join('');

/* ---------- bundle builder ---------- */
const bundleIds = ['hillevag', 'madla', 'storhaug', 'hafrsfjord', 'lysefjord', 'preikestolen', 'kjerag', 'sola', 'eiganes', 'ulsnes'];
const pick = [];
const MAX = 3, OFF = .2;
$('[data-bundle-list]').innerHTML = bundleIds.map(id => { const p = NS.byId(id); return `<div class="pcard bundle__card" data-pid="${p.id}">
  <a class="pcard__media" href="product.html?id=${p.id}"><img class="main" src="${p.img[0]}" alt="${esc(p.name)}" loading="lazy"><img class="alt" src="${p.img[1]}" alt="" loading="lazy"></a>
  <div class="bcard">
    <span class="bcard__vendor">${esc(p.vendor)}</span>
    <div class="bcard__row"><a class="bcard__name" href="product.html?id=${p.id}">${esc(p.name)}</a><span class="bcard__price">${p.compare ? `<s>${kr(p.compare)}</s> <b class="sale">${kr(p.price)}</b>` : `<b>${kr(p.price)}</b>`}</span></div>
    <div class="bcard__row"><div class="swatches" role="radiogroup" aria-label="Colour">${p.colors.map((c, i) => `<button class="sw ${i ? '' : 'is-active'}" style="--c:${NS.colors[c]}" data-c="${c}" title="${c}" aria-label="${c}"></button>`).join('')}</div>
      <button class="btn btn--xs bundle__add" data-bundle="${p.id}">${ic('plus','icon-sm')} Add</button></div>
  </div></div>`; }).join('');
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
  if (a) { const id = a.dataset.bundle; const ix = pick.findIndex(i => i.id === id); if (ix > -1) pick.splice(ix, 1); else { if (pick.length >= MAX) { NS.toast('Bundle full: remove one to swap'); return; } pick.push({ id, color: a.closest('.bundle__card').querySelector('.sw.is-active').dataset.c }); } renderBundle(); }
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

  /* ---------- featured collection (Quantum): pinned gradient, images rise through, title, circle opens ---------- */
  const fc = $('#fc'), fimgs = $$('.fc__img', fc), title = $('.fc__title', fc), layer = $('.fc__layer', fc), fvid = $('video', layer);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const TRAVEL = .26;               // share of the scroll each image spends crossing the screen
  const onFc = () => {
    const r = fc.getBoundingClientRect(), total = fc.offsetHeight - innerHeight;
    const p = clamp(-r.top / total);
    const H = innerHeight;
    fimgs.forEach(im => {
      const t = (p - +im.dataset.start) / TRAVEL;          // lifetime of this image: spawn → fade out
      if (t <= 0 || t >= 1) { im.style.opacity = 0; im.style.transform = 'translateY(40px) scale(.85)'; return; }
      const grow = ease(clamp(t / .35, 0, 1));
      const y = 40 - t * 120;                               // gentle upward drift around its own spot
      im.style.transform = `translateY(${y.toFixed(1)}px) scale(${(.85 + grow * .17).toFixed(3)})`;
      im.style.opacity = Math.min(1, t / .2, (1 - t) / .25).toFixed(3);
      im.style.filter = `blur(${((1 - grow) * 8).toFixed(1)}px)`;
    });
    // title fades in early, out as the circle starts
    title.style.opacity = Math.min(clamp((p - .03) / .08), 1 - clamp((p - .64) / .06)).toFixed(3);
    // circle: appears at .74 as a dot, opens to full screen by .94
    const c = clamp((p - .64) / .32), R = Math.hypot(innerWidth, H) / 2;
    const rad = p < .64 ? 0 : 24 + (R - 24) * ease(c);
    // circle → full-screen rectangle: grows from a round dot, corners straighten as it opens
    const e2 = ease(c), W2 = innerWidth, H2 = H;
    const side = 48 + (Math.max(W2, H2) - 48) * e2;
    const w = Math.min(W2, side), h = Math.min(H2, side);
    const ix = (W2 - w) / 2, iy = (H2 - h) / 2;
    const round = (Math.min(w, h) / 2) * Math.pow(1 - e2, 1.4);
    layer.style.clipPath = p < .64 ? 'inset(50% 50% 50% 50%)' : `inset(${iy.toFixed(1)}px ${ix.toFixed(1)}px ${iy.toFixed(1)}px ${ix.toFixed(1)}px round ${round.toFixed(1)}px)`;
    layer.querySelector('.fc__reveal').style.opacity = Math.min(1, Math.max(0, (e2 - .45) / .3)).toFixed(3);
    layer.style.visibility = rad > 0 ? 'visible' : 'hidden';
    const reveal = layer.querySelector('.fc__reveal');
    reveal.style.transform = `scale(${(1.25 - .25 * ease(c)).toFixed(3)})`;
    if (rad > 0 && fvid && fvid.paused) { if (!fvid.src && fvid.dataset.src) fvid.src = fvid.dataset.src; fvid.play().catch(() => {}); }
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
    inner.style.transform = `rotateX(${(-y * 16).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg) scale(.95)`;
  });
  c.addEventListener('mouseleave', () => { inner.style.transition = ''; inner.style.transform = ''; });
});

/* horizontal parallax cards: vertical scroll drives the track sideways */
(() => {
  const sec = document.getElementById('hs2'); if (!sec) return;
  const track = sec.querySelector('.hs2__track'), cards = [...track.children], sticky = sec.querySelector('.hs2__sticky');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const run = () => {
    const r = sec.getBoundingClientRect(), total = sec.offsetHeight - sticky.offsetHeight;
    const p = clamp((parseFloat(getComputedStyle(sticky).top) - r.top) / total);
    const cw = sticky.clientWidth - parseFloat(getComputedStyle(sticky).paddingLeft) * 2;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
    const base = 1;
    // last card grows to full width as it arrives
    const grow = ease(clamp((p - .62) / .38));
    cards.forEach((c, i) => c.style.width = (i === cards.length - 1 ? cw * (base + (1 - base) * grow) : cw * base) + 'px');
    const widths = cards.map(c => parseFloat(c.style.width));
    const span = widths.reduce((a, w) => a + w, 0) + gap * (cards.length - 1) - cw;
    const x = span * ease(p);
    track.style.transform = `translate3d(${-x}px,0,0)`;
    // parallax: images drift opposite to the card movement
    let left = -x;
    cards.forEach((c, i) => { const centre = left + widths[i] / 2 - cw / 2; const img = c.querySelector('img'); if (img) img.style.transform = `translate3d(${(-centre * .14).toFixed(1)}px,0,0)`; left += widths[i] + gap; });
  };
  addEventListener('scroll', run, { passive: true }); addEventListener('resize', run); run();
})();

/* exams & treatment: pinned; vertical scroll moves the cards from first-in-view to last-at-right-edge */
(() => {
  const sec = document.getElementById('xcards'); if (!sec) return;
  const sticky = sec.querySelector('.xcards__sticky'), track = sec.querySelector('.xcards__track'), vp = sec.querySelector('.xcards__viewport');
  const run = () => {
    if (innerWidth <= 990) { track.style.transform = ''; return; }
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const r = sec.getBoundingClientRect(), total = sec.offsetHeight - sticky.offsetHeight;
    const p = Math.min(1, Math.max(0, (top - r.top) / total));
    const last = track.lastElementChild, gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const max = Math.max(0, last.offsetLeft + last.offsetWidth + gutter - vp.clientWidth);
    track.style.transform = `translate3d(${(-max * p).toFixed(1)}px,0,0)`;
  };
  addEventListener('scroll', run, { passive: true }); addEventListener('resize', run); run();
})();

/* reviews slider: front photo changes, back photos peek rotated */
(() => {
  const root = document.getElementById('reviews'); if (!root) return;
  const R = [
    { q: 'Finally a truly thorough eye exam. Great premises and a great selection of glasses. Highly recommended.', n: 'Ståle H.', i: ['Byhaug', 'byhaug'], img: 'assets/media/promo-card-optical.jpg?v=2' },
    { q: 'The most spectacular glasses I have ever had. I see with more clarity, brightness and colour than ever before.', n: 'Julian', i: ['Kjerag', 'kjerag'], img: 'assets/media/promo-card-sun.jpg' },
    { q: 'Thorough and patient with our daughter, walking her and us through every step. Modern, welcoming clinic.', n: 'Ryan S.', i: ["Children's eye exam", ''], img: 'assets/media/promo-card-exam.jpg' }
  ];
  const stack = root.querySelector('[data-rv-stack]');
  stack.innerHTML = R.map((r, k) => `<div class="rv__card" data-k="${k}"><img src="${r.img}" alt="" loading="lazy"></div>`).join('');
  const cards = [...stack.children], q = root.querySelector('[data-rv-quote]');
  let cur = 0, timer;
  const show = i => {
    cur = (i + R.length) % R.length; const r = R[cur];
    cards.forEach((c, k) => c.dataset.pos = (k - cur + R.length) % R.length);
    q.style.opacity = 0;
    setTimeout(() => {
      q.textContent = r.q; root.querySelector('[data-rv-name]').textContent = r.n;
      const it = root.querySelector('[data-rv-item]'); it.textContent = '';
      if (r.i[1]) { it.append('Purchased: '); const a = document.createElement('a'); a.href = 'product.html?id=' + r.i[1]; a.textContent = r.i[0]; it.append(a); } else it.textContent = r.i[0];
      q.style.opacity = 1;
    }, 200);
    const bar = root.querySelector('[data-rv-bar]'); bar.style.width = (100 / R.length) + '%'; bar.style.transform = `translateX(${cur * 100}%)`;
    clearTimeout(timer); timer = setTimeout(() => show(cur + 1), 7000);
  };
  root.querySelectorAll('[data-rv]').forEach(b => b.addEventListener('click', () => show(cur + +b.dataset.rv)));
  show(0);
})();
