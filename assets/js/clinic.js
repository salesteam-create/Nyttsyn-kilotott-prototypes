/* NyttSyn clinic pages: homepage, service template, about, contact, knowledge.
   All content comes from NS.content (assets/js/content.js), built from nyttsyn.no.
   Shopify mapping: each block below corresponds to an OS 2.0 section; services = metaobjects. */
(() => {
const { ic, esc } = NS;
const C = NS.content || { services: [], groups: [], clinic: {} };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = {
  'oyehelseunderskelse': NS.clinic + 'exam-phoropter.jpg', 'nevrooptometri': NS.clinic + 'exam-slitlamp.jpg',
  'learevansker': NS.clinic + 'reading-glasses.jpg', 'barn': NS.media + 'svc-children.jpg',
  'nevrooptometrisk-rehabilitering-stavanger': NS.clinic + 'exam-autorefractor.jpg', 'vt-synterapi': NS.clinic + 'eye-prism.jpg',
  'binokular-amblyopi-behandling-stavanger': NS.media + 'svc-amblyopia.jpg', 'behandling-av-skjeling': NS.clinic + 'eye-closeup.jpg',
  'optometrisk-fototerapi-syntonics': NS.clinic + 'exam-trial-frame.jpg', 'torre-oyne': NS.clinic + 'dry-eye-rub.jpg',
  'amd': NS.clinic + 'amd-reading.jpg', 'linser': NS.clinic + 'contact-lens.jpg', 'sklerale-linser': NS.clinic + 'scleral-lens.jpg',
  'myopikontroll': NS.clinic + 'myopia-glasses.jpg', 'nattlinser-orthok': NS.media + 'card-3.jpg'
};
const bySlug = s => C.services.find(x => x.slug === s || x.source === s);
NS.svcImg = s => { const x = bySlug(s); return IMG[x ? x.source : s] || NS.clinic + 'exam-phoropter.jpg'; };
const url = x => `service.html?s=${x.slug}`;
const groupName = id => (C.groups.find(g => g.id === id) || {}).name || '';
const BK = (C.clinic && C.clinic.booking) || NS.booking;
const book = (label = 'Book eye exam', cls = 'btn btn--green') => `<a class="${cls}" href="${BK}" target="_blank" rel="noopener">${ic('cal')} ${esc(label)}</a>`;
const card = x => `<a class="scard" href="${url(x)}"><div class="scard__img"><img src="${NS.svcImg(x.slug)}" alt="" loading="lazy"></div>
  <div class="scard__body"><small>${esc(groupName(x.group))}</small><h3>${esc(x.name)}</h3><span class="scard__more">Learn more ${ic('right')}</span></div></a>`;
const hoursHTML = () => { const t = (new Date().getDay() + 6) % 7; return `<ul class="hours">${(C.clinic.hours || []).map(([d, h], i) => `<li class="${i === t ? 'today' : ''}"><span>${esc(d)}</span><span>${esc(h)}</span></li>`).join('')}</ul>`; };

/* ---------- shared blocks ---------- */
function renderServices(root) {
  const tabs = $('[data-svc-tabs]', root), grid = $('[data-svc-grid]', root); if (!grid) return;
  const all = [{ id: 'all', name: 'All services' }].concat(C.groups);
  tabs.innerHTML = all.map((g, i) => `<button class="pill${i ? '' : ' is-active'}" data-g="${g.id}">${esc(g.name)} <em>${g.id === 'all' ? C.services.length : C.services.filter(x => x.group === g.id).length}</em></button>`).join('');
  const ccard = x => `<a class="ccard" href="${url(x)}"><div class="ccard__in"><img src="${NS.svcImg(x.slug)}" alt="" loading="lazy"><div class="ccard__txt"><small class="ccard__grp">${esc(groupName(x.group))}</small><span class="ccard__name">${esc(x.name)}</span><span class="ccard__btn">Learn more</span></div></div></a>`;
  const tilt = () => $$('.ccard', grid).forEach(c => { const inner = $('.ccard__in', c);
    c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      inner.style.transition = 'transform .12s linear'; inner.style.transform = `rotateX(${(-y * 16).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg) scale(.95)`; });
    c.addEventListener('mouseleave', () => { inner.style.transition = ''; inner.style.transform = ''; }); });
  const show = id => { grid.innerHTML = C.services.filter(x => id === 'all' || x.group === id).map(ccard).join(''); tilt();
    grid.style.scrollBehavior = 'auto'; grid.scrollLeft = 0; grid.style.scrollBehavior = ''; grid.dispatchEvent(new Event('scroll')); };
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; $$('[data-g]', tabs).forEach(x => x.classList.toggle('is-active', x === b)); show(b.dataset.g); });
  show('all');
  const after = $('[data-svc-after]', root);
  (after || grid).insertAdjacentHTML(after ? 'beforeend' : 'afterend', `<div class="ainudge-wrap">${aiNudge()}</div>`);
}

/* "Try AI search" nudge: sends visitors to the symptom guide on the home page (optionally with their words).
   Shopify: small "AI search prompt" block, link = /#finder?ask=... */
const AI_SVG = '<svg class="ainudge__ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z"/><path d="M19 15c.25 1.6 1 2.4 2.5 2.6-1.5.3-2.3 1-2.5 2.6-.3-1.6-1-2.3-2.6-2.6 1.6-.2 2.3-1 2.6-2.6Z"/></svg>';
const aiHref = q => 'index.html' + (q ? '?ask=' + encodeURIComponent(q) : '') + '#finder';
const aiNudge = (title = 'Not sure which service you need?', text = 'Describe what you notice in your own words. Our AI search suggests where to start.', q = '') =>
  `<a class="ainudge" href="${aiHref(q)}" data-ai-link>${AI_SVG}<span class="ainudge__txt"><b>${esc(title)}</b><span>${esc(text)}</span></span><span class="ainudge__cta">Try AI search ${ic('arrow', 'icon-arrow')}</span></a>`;
NS.aiNudge = aiNudge;
function renderFinder(root) {
  const chips = $('[data-finder-chips]', root), res = $('[data-finder-res]', root); if (!chips) return;
  const list = (C.symptom_finder || []).filter(f => bySlug(f.slug));
  chips.innerHTML = list.map((f, i) => `<button class="finder__chip${i ? '' : ' is-on'}" data-i="${i}">${esc(f.symptom)}</button>`).join('');
  const show = i => { const x = bySlug(list[i].slug); res.classList.add('is-swap'); setTimeout(() => {
    res.innerHTML = `<img src="${NS.svcImg(x.slug)}" alt=""><div class="finder__body"><small>We recommend · ${esc(groupName(x.group))}</small><h3>${esc(x.name)}</h3><p>${esc(x.summary || '')}</p>
      <div class="finder__acts">${book('Book this', 'btn btn--green btn--sm')}<a class="btn btn--outline btn--sm" href="${url(x)}">Learn more ${ic('arrow','icon-arrow')}</a></div></div>`;
    res.classList.remove('is-swap'); }, 180); };
  chips.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; $$('[data-i]', chips).forEach(x => x.classList.toggle('is-on', x === b)); show(+b.dataset.i); });
  if (list.length) show(0);
}
function renderTestimonials(root) {
  const R = (C.testimonials || []).slice(0, 6); const el = $('[data-rv-stack]', root); if (!el || !R.length) return;
  const imgs = [NS.clinic + 'exam-slitlamp.jpg', NS.clinic + 'exam-trial-frame.jpg', NS.clinic + 'eye-closeup.jpg'];
  el.innerHTML = imgs.map((s, k) => `<div class="rv__card" data-k="${k}"><img src="${s}" alt=""></div>`).join('');
  const cards = [...el.children], q = $('[data-rv-quote]', root); let cur = 0, timer;
  const show = i => { cur = (i + R.length) % R.length; cards.forEach((c, k) => c.dataset.pos = (k - cur % 3 + 3) % 3);
    q.style.opacity = 0; setTimeout(() => { q.textContent = R[cur].quote; $('[data-rv-name]', root).textContent = R[cur].name; $('[data-rv-item]', root).textContent = 'Patient at NyttSyn'; q.style.opacity = 1; }, 200);
    const bar = $('[data-rv-bar]', root); bar.style.width = (100 / R.length) + '%'; bar.style.transform = `translateX(${cur * 100}%)`;
    clearTimeout(timer); timer = setTimeout(() => show(cur + 1), 7000); };
  $$('[data-rv]', root).forEach(b => b.addEventListener('click', () => show(cur + +b.dataset.rv)));
  show(0);
}
function renderFaq(el, list) { if (!el) return; el.innerHTML = list.map((f, i) => `<div class="acc${i ? '' : ' open'}"><button class="acc__q"><span class="pm"></span>${esc(f.q)}</button><div class="acc__a"><div><p>${esc(f.a)}</p></div></div></div>`).join(''); }
/* article cards: image per article (Shopify: article.image on blog cards) */
const KIMG = [['amblyopia', 'k-amblyopia'], ['concussion', 'k-concussion'], ['amd', 'b-amd-light'], ['eye patch', 'b-eye-patch'], ['migraine', 'b-migraine'], ['screen', 'b-screens'], ['dyslexia', 'b-dyslexia']];
const kImg = t => { t = t.toLowerCase(); const m = KIMG.find(([k]) => t.includes(k)); return 'assets/blog/' + (m ? m[1] : 'b-screens') + '.jpg'; };
const kDate = d => { const x = new Date(d); return isNaN(x) ? d : x.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
const kCard = k => `<a class="kcard kcard--img" href="${k.source_url || 'knowledge.html'}" target="_blank" rel="noopener">
  <div class="kcard__img"><img src="${kImg(k.title)}" alt="" loading="lazy"><span class="kcard__tag">${k.date ? 'Blog' : 'Guide'}</span></div>
  <div class="kcard__body"><small>${k.date ? esc(kDate(k.date)) : 'In-depth guide'}</small><h3>${esc(k.title)}</h3><span class="scard__more">Read article ${ic('right')}</span></div></a>`;
function renderKnowledge(el, n = 3) { if (!el) return; const list = (C.knowledge || []).concat(C.blog || []).slice(0, n);
  el.innerHTML = list.map(kCard).join(''); }
function fillContact() {
  $$('[data-hours]').forEach(el => el.innerHTML = hoursHTML());
  $$('[data-addr]').forEach(el => el.textContent = `${C.clinic.address || ''}${C.clinic.floor ? ', ' + C.clinic.floor : ''}`);
  $$('[data-parking]').forEach(el => el.textContent = C.clinic.parking || '');
}
function heroSlider() {
  const hero = $('#hero'); if (!hero) return;
  const slides = $$('.hero__slide', hero), dots = $$('.hero__dot', hero); let cur = 0, timer; const DUR = 7000;
  const go = i => { slides[cur].classList.remove('is-active'); dots[cur]?.classList.remove('is-active'); const ov = slides[cur].querySelector('video'); ov && ov.pause();
    cur = (i + slides.length) % slides.length; slides[cur].classList.add('is-active'); const d = dots[cur]; if (d) { void d.offsetWidth; d.classList.add('is-active'); }
    const v = slides[cur].querySelector('video'); if (v) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    hero.classList.toggle('is-light-nav', slides[cur].dataset.light === '1' && innerWidth > 990); clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR); };
  hero.style.setProperty('--dur', DUR + 'ms'); dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $$('[data-hero]', hero).forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.hero)));
  go(0);
}

/* ---------- page: service ---------- */
function servicePage() {
  const root = $('[data-service]'); if (!root) return;
  const s = new URLSearchParams(location.search).get('s'); const x = bySlug(s) || C.services[0]; if (!x) return;
  document.title = `${x.name} – NyttSyn Stavanger`;
  const POOL = {
    'eye-health-exam': ['media/hotspot-exam.jpg', 'clinic/exam-slitlamp.jpg'],
    'neuro-optometric-exam': ['clinic/reading-glasses.jpg', 'clinic/nikola-phoropter.jpg'],
    'learning-related-vision': ['media/svc-children.jpg', 'clinic/eye-prism.jpg'],
    'children': ['media/cat-kids.jpg', 'clinic/exam-trial-frame.jpg'],
    'neuro-rehabilitation': ['clinic/nikola-phoropter.jpg', 'clinic/eye-prism.jpg'],
    'vision-therapy': ['media/svc-amblyopia.jpg', 'clinic/exam-trial-frame.jpg'],
    'amblyopia': ['media/cat-kids.jpg', 'clinic/eye-prism.jpg'],
    'strabismus': ['media/svc-children.jpg', 'clinic/exam-phoropter.jpg'],
    'syntonics': ['clinic/nikola-phoropter.jpg', 'clinic/exam-autorefractor.jpg'],
    'dry-eyes': ['media/hotspot-exam.jpg', 'clinic/exam-slitlamp.jpg'],
    'amd': ['clinic/exam-slitlamp.jpg', 'clinic/nikola-phoropter.jpg'],
    'contact-lenses': ['clinic/scleral-lens.jpg', 'clinic/exam-slitlamp.jpg'],
    'scleral-lenses': ['clinic/contact-lens.jpg', 'clinic/exam-slitlamp.jpg'],
    'myopia-control': ['media/cat-kids.jpg', 'clinic/contact-lens.jpg'],
    'ortho-k': ['media/svc-children.jpg', 'clinic/contact-lens.jpg']
  };
  const hero = NS.svcImg(x.slug);
  const imgs = (POOL[x.slug] || ['clinic/nikola-phoropter.jpg', 'clinic/exam-slitlamp.jpg']).map(f => 'assets/' + f).filter(f => f !== hero);
  while (imgs.length < 2) imgs.push(['assets/clinic/nikola-phoropter.jpg', 'assets/clinic/exam-phoropter.jpg'].find(f => f !== hero && !imgs.includes(f)));
  const steps = x.how_it_works || [], rel = (x.related || []).map(bySlug).filter(Boolean);
  const more = rel.length ? rel : C.services.filter(y => y.group === x.group && y.slug !== x.slug);
  root.innerHTML = `
  <div class="container">
    <nav class="crumbs crumbs--page" aria-label="Breadcrumbs"><a href="index.html">Home</a><span>/</span><a href="index.html#services">${esc(groupName(x.group))}</a><span>/</span><span>${esc(x.name)}</span></nav>
    <section class="phero">
      <div><span class="eyebrow-g">${esc(groupName(x.group))}</span><h1>${esc(x.headline || x.name)}</h1><p class="lead">${esc(x.summary || '')}</p>
        <div class="chips">${x.duration ? `<span class="chip">${ic('clock')} ${esc(x.duration)}</span>` : ''}${x.price ? `<span class="chip">${ic('tag')} ${esc(x.price)}</span>` : ''}<span class="chip">${ic('pin')} Stavanger</span></div>
        <div class="phero__acts">${book('Book an appointment')}<a class="btn btn--outline" href="tel:+4793210600">${ic('phone')} Call us</a></div></div>
      <div class="phero__img"><img src="${NS.svcImg(x.slug)}" alt="${esc(x.name)}"></div>
    </section>
  </div>
  ${(x.for_whom || []).length ? `<section class="section" style="padding-top:2rem"><div class="container svc-who svc-anim" data-motion>
    <div class="svc-frame svc-who__img"><div class="svc-pz"><img src="${imgs[0]}" alt="" loading="lazy"></div></div>
    <div class="svc-copy"><span class="eyebrow-g" data-a style="--i:0">Is this for you?</span><h2 class="h-lg" data-a style="--i:1">Who we help</h2><p class="lead" data-a style="--i:2">If any of these sound familiar, an assessment is a good first step.</p>
      <ul class="svc-checks">${x.for_whom.map((f, i) => `<li style="--i:${i + 3}">${ic('check')}<span>${esc(f)}</span></li>`).join('')}</ul>
      <div data-a style="--i:${x.for_whom.length + 3}">${book('Book an assessment', 'btn btn--green btn--sm')}</div></div></div></section>` : ''}
  ${steps.length ? `<section class="section"><div class="container"><div class="sec-head sec-head--left"><span class="eyebrow-g">How it works</span><h2 class="h-lg">What to expect</h2></div>
    <div class="hsteps" style="--n:${Math.min(steps.length, 4)}">${steps.map((st, i) => `<div class="hstep"><small>Step ${i + 1}</small><b>${esc(st.title)}</b><p>${esc(st.text)}</p></div>`).join('')}</div></div></section>` : ''}
  ${(x.facts || []).length ? `<section class="section-sm"><div class="container"><div class="svc-facts reveal" style="--n:${Math.min(x.facts.length, 3)}">
    <div class="svc-facts__head"><span class="eyebrow-g">Good to know</span><h2 class="h-md">${esc(x.name)} in short</h2></div>
    ${x.facts.slice(0, 3).map(f => `<div class="svc-fact">${ic('sparkle')}<p>${esc(f)}</p></div>`).join('')}</div></div></section>` : ''}
  ${(x.what_we_check_or_methods || []).length ? `<section class="section"><div class="container svc-meth svc-anim" data-motion>
    <div class="svc-copy"><span class="eyebrow-g" data-a style="--i:0">Methods</span><h2 class="h-lg" data-a style="--i:1">What we look at</h2><p class="lead" data-a style="--i:2">Modern equipment and proven methods, chosen for your needs.</p>
      <ol class="svc-meth__list">${x.what_we_check_or_methods.map((m, i) => `<li style="--i:${i + 3}"><span>${String(i + 1).padStart(2, '0')}</span><p>${esc(m)}</p></li>`).join('')}</ol></div>
    <div class="svc-frame svc-meth__img"><div class="svc-pz"><img src="${imgs[1]}" alt="" loading="lazy"></div></div></div></section>` : ''}
  ${(x.faq || []).length ? `<section class="section"><div class="container faq"><div class="faq__intro"><h2 class="h-lg">Questions about ${esc(x.name.toLowerCase())}</h2><p>Can't find your answer? We're happy to talk it through.</p><a class="btn btn--outline btn--sm" href="contact.html">Contact us</a></div><div data-svc-faq></div></div></section>` : ''}
  <section class="section"><div class="container"><div class="ctaband"><div><h2>Ready to find out what's going on?</h2><p>A thorough assessment, explained in plain language.</p></div><div class="ctaband__acts">${book('Book an appointment', 'btn btn--light')}<a class="btn btn--outline-light" href="contact.html#prices">See prices</a></div></div></div></section>
  <section class="section" style="padding-bottom:0"><div class="container">${aiNudge('Not sure this is the right service?', 'Tell our AI search what you notice and it points you to the right assessment.')}</div></section>
  ${more.length ? `<section class="section"><div class="container"><div class="sec-head sec-head--row"><h2 class="h-lg">Related services</h2><a class="btn btn--outline btn--sm" href="index.html#services">All services ${ic('arrow','icon-arrow')}</a></div><div class="svcgrid">${more.slice(0, 4).map(card).join('')}</div></div></section>` : ''}`;
  renderFaq($('[data-svc-faq]', root), x.faq || []);
}


/* service sections motion: reveal on enter, parallax while visible, ease back when passing.
   Shopify: drop-in for any image-with-text section (data-motion on the section wrapper). */
function svcMotion() {
  const els = $$('[data-motion]'); if (!els.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .22 });
  els.forEach(e => io.observe(e));
  let ticking = false;
  const update = () => {
    ticking = false; const vh = innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      const prog = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
      const out = Math.min(1, Math.max(0, (-r.top - r.height * .25) / (r.height * .6)));
      el.style.setProperty('--py', (prog * 7).toFixed(2) + '%');
      el.style.setProperty('--out', out.toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
}


/* price finder: search + category tabs + grouped two-column list.
   Shopify: section "Price list" with a price metaobject (name, price, note, duration, category). */
function priceFinder() {
  const root = $('[data-pfind]'); if (!root) return;
  const G = [
    { id: 'exams', name: 'Eye exams', d: 'Standard, health and neuro-optometric assessments.' },
    { id: 'treatments', name: 'Treatments', d: 'Dry eye, light therapy and eyelid care.' },
    { id: 'lenses', name: 'Contact lenses', d: 'Fitting and follow-up for all lens types.' },
    { id: 'glasses', name: 'Glasses', d: 'Fitting and adjustments in our workshop.' }];
  const rows = (C.prices || []).map(p => {
    const parts = (p.note || '').split(' · '); const last = parts[parts.length - 1] || '';
    const dur = /\b(min|hour|hours)\b/.test(last) ? parts.pop() : '';
    return { ...p, dur, desc: parts.join(' · ') };
  });
  const q = $('[data-pq]', root), clr = $('[data-pclear]', root), tabsEl = $('[data-ptabs]', root), out = $('[data-pout]', root);
  let tab = 'all';
  const count = id => rows.filter(r => id === 'all' || r.group === id).length;
  tabsEl.innerHTML = [{ id: 'all', name: 'All' }].concat(G).map(g => `<button type="button" role="tab" class="ptab" data-t="${g.id}">${esc(g.name)}<span>${count(g.id)}</span></button>`).join('');
  const hl = (t, term) => { const e = esc(t); if (!term) return e; const i = t.toLowerCase().indexOf(term); return i < 0 ? e : esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + term.length)) + '</mark>' + esc(t.slice(i + term.length)); };
  const row = (r, term) => `<div class="prow"><div class="prow__main"><h4>${hl(r.service, term)}</h4>${r.desc ? `<p>${hl(r.desc, term)}</p>` : ''}</div>
    <div class="prow__side">${r.dur ? `<span class="prow__dur">${ic('clock', 'icon-sm')}${esc(r.dur)}</span>` : ''}<b>${esc(r.price)}</b></div></div>`;
  const draw = () => {
    const term = q.value.trim().toLowerCase(); clr.hidden = !term;
    $$('.ptab', tabsEl).forEach(b => { const on = b.dataset.t === tab; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    const groups = G.filter(g => tab === 'all' || g.id === tab).map(g => ({ g, list: rows.filter(r => r.group === g.id && (!term || (r.service + ' ' + r.note).toLowerCase().includes(term))) })).filter(x => x.list.length);
    out.innerHTML = groups.length ? groups.map(({ g, list }) => `<section class="pgroup"><div class="pgroup__head"><h3>${esc(g.name)}</h3><p>${esc(g.d)}</p><span>${list.length} ${list.length === 1 ? 'service' : 'services'}</span></div><div class="pgroup__list">${list.map(r => row(r, term)).join('')}</div></section>`).join('')
      : `<div class="pempty">${ic('search')}<b>No match for "${esc(q.value.trim())}"</b><p>Try another word, or <a href="#" data-preset>show all prices</a>.</p></div>${aiNudge('Describing a symptom instead?', 'Our AI search understands everyday words and suggests the right service.', q.value.trim())}`;
  };
  tabsEl.addEventListener('click', e => { const b = e.target.closest('.ptab'); if (!b) return; tab = b.dataset.t; draw(); });
  q.addEventListener('input', () => { if (q.value.trim()) tab = 'all'; draw(); });
  clr.addEventListener('click', () => { q.value = ''; draw(); q.focus(); });
  out.addEventListener('click', e => { if (e.target.closest('[data-preset]')) { e.preventDefault(); q.value = ''; tab = 'all'; draw(); } });
  draw();
  root.insertAdjacentHTML('beforeend', `<div class="ainudge-wrap">${aiNudge('Not sure what to book?', 'Describe what you notice and our AI search suggests the right service and price.')}</div>`);
}


/* visit section: map / building photo toggle (Shopify: map embed + image block in a "Visit us" section) */
function visitMedia() {
  /* if the host blocks framed maps (CSP), fall back to the photo and an outbound map link */
  document.addEventListener('securitypolicyviolation', e => {
    if (!/google/.test(e.blockedURI || '')) return;
    $$('[data-vmedia]').forEach(m => { m.dataset.view = 'photo'; const t = $('.visit__toggle', m); if (t) t.innerHTML = `<a class="is-active" href="https://maps.google.com/?q=NyttSyn+Kvits%C3%B8ygata+10+Stavanger" target="_blank" rel="noopener">${ic('pin', 'icon-sm')} Open in Google Maps</a>`; });
  });
  $$('[data-vmedia]').forEach(m => m.addEventListener('click', e => {
    const b = e.target.closest('[data-v]'); if (!b) return; m.dataset.view = b.dataset.v;
    $$('[data-v]', m).forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); });
  }));
}


/* founder scroll story: circle -> portrait -> full-width banner, then the text card slides in */
function meetStory() {
  const sec = $('[data-mx]'); if (!sec) return;
  const media = $('.mx__media', sec), img = $('img', media), card = $('.mx__card', sec), cap = $('.mx__cap', sec);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fx = +img.dataset.fx || .5, fy = +img.dataset.fy || .5;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const lerp = (a, b, k) => a + (b - a) * k;
  const probe = document.createElement('div'); probe.className = 'container'; probe.style.cssText = 'height:0;visibility:hidden'; sec.appendChild(probe);
  let IW = 0, IH = 0, ticking = false;
  const frame = () => {
    ticking = false; if (!IW) return;
    const vw = innerWidth, vh = innerHeight, mob = vw < 750;
    const pad = parseFloat(getComputedStyle(probe).paddingLeft) || 16;
    const cw = probe.clientWidth - pad * 2;
    const r = sec.getBoundingClientRect();
    const p = reduce ? 1 : cl(-r.top / Math.max(1, r.height - vh));
    const p1 = ease(cl(p / .32)), p2 = ease(cl((p - .32) / .36)), p3 = ease(cl((p - .72) / .22));
    const top = mob ? 76 : 96, avail = vh - top - (mob ? 16 : 32);
    const c = mob ? 120 : 150;
    const pw = Math.min(mob ? vw * .66 : 400, avail * .8), ph = Math.min(pw * 1.27, avail);
    const fw = cw, fh = mob ? avail : Math.min(avail, fw * .56);
    const w = p < .32 ? lerp(c, pw, p1) : lerp(pw, fw, p2);
    let hgt = p < .32 ? lerp(c, ph, p1) : lerp(ph, fh, p2);
    const cardH = mob ? card.offsetHeight : 0;
    if (mob) hgt = lerp(hgt, Math.max(160, avail - cardH - 12), p3);
    const rad = p < .32 ? lerp(c / 2, 18, p1) : 18;
    media.style.width = w + 'px'; media.style.height = hgt + 'px'; media.style.borderRadius = rad + 'px';
    media.style.top = (mob && p3 > 0 ? lerp(top + (avail - fh) / 2, top, p3) : top + (avail - hgt) / 2) + 'px';
    /* image: cover the box, keep the face centred, then drift to its natural framing in the banner */
    const sc = Math.max(w / IW, hgt / IH) * lerp(1.18, 1, p < .32 ? p1 : 1) , iw = IW * sc, ih = IH * sc;
    const fxT = lerp(fx, mob ? fx : .5, p2), fyT = fy;
    let x = w / 2 - fx * iw, y = hgt / 2 - fy * ih;
    const xN = (w - iw) * (mob ? fxT : 0) , yN = (hgt - ih) * .5;
    x = lerp(x, mob ? x : 0, p2); y = lerp(y, yN, mob ? 0 : p2);
    x = cl(x, w - iw, 0); y = cl(y, hgt - ih, 0);
    img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate3d(${x}px,${y}px,0)`;
    cap.style.opacity = 1 - cl(p / .14); cap.style.top = (top + avail / 2 + c / 2 + 22) + 'px';
    card.style.opacity = mob ? cl((p3 - .45) / .55) : p3; card.style.transform = `translate3d(${mob ? 0 : (1 - p3) * 40}px,${mob ? (1 - p3) * 40 : 0}px,0)`;
    card.style.pointerEvents = p3 > .5 ? 'auto' : 'none';
    if (!mob) { card.style.top = (top + (avail - hgt) / 2 + hgt / 2) + 'px'; card.style.right = ((vw - w) / 2 + 28) + 'px'; card.style.left = 'auto'; card.style.bottom = 'auto'; }
    else { card.style.top = (top + avail - cardH) + 'px'; card.style.left = ((vw - w) / 2) + 'px'; card.style.right = ((vw - w) / 2) + 'px'; card.style.bottom = 'auto'; }
    sec.classList.toggle('is-open', p3 > .02);
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  const init = () => { IW = img.naturalWidth; IH = img.naturalHeight; sec.classList.add('is-ready'); frame(); };
  img.complete && img.naturalWidth ? init() : img.addEventListener('load', init);
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
}


/* hotspot section motion: inset card opens to full width, image settles, heading masks in, spots pop; heading lifts away on exit.
   Shopify: add data-hs-motion to the "image with hotspots" section wrapper. */
function hsMotion() {
  const el = $('[data-hs-motion]'); if (!el) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('is-in'); return; }
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); } }), { threshold: .25 }).observe(el);
  let ticking = false;
  const cl = v => Math.min(1, Math.max(0, v));
  const update = () => {
    ticking = false; const vh = innerHeight, r = el.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const enter = cl(1 - (r.top - 80) / (vh * .75));          /* 0 when just below fold, 1 when near top */
    const out = cl(-r.top / (r.height * .7));                  /* 0 at top, 1 when mostly scrolled past */
    el.style.setProperty('--hs-in', enter.toFixed(3));
    el.style.setProperty('--hs-out', out.toFixed(3));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
}


/* credentials: reveal + count-up + timeline draw */
function credMotion() {
  const el = $('[data-crd]'); if (!el) return;
  const run = () => { el.classList.add('is-in');
    $$('[data-count]', el).forEach(n => { const to = +n.dataset.count, t0 = performance.now(), d = 1400;
      const step = now => { const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3); n.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { $$('[data-count]', el).forEach(n => n.textContent = n.dataset.count); el.classList.add('is-in'); return; }
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { run(); io.disconnect(); } }), { threshold: .2 }).observe(el);
}

/* ---------- page: about ---------- */
function aboutPage() {
  const root = $('[data-about]'); if (!root) return; const c = C.clinic;
  $('[data-about-long]', root).innerHTML = (c.about_long || []).map(p => `<p>${esc(p)}</p>`).join('');
  const credEl = $('[data-cred]', root); if (credEl) credEl.innerHTML = (c.credentials || []).concat(c.education || []).map(t => `<li>${ic('award')}<span>${esc(t)}</span></li>`).join('');
  renderTestimonials(root);
}
/* ---------- page: contact ---------- */
function contactPage() {
  const el = $('[data-prices]'); if (el) el.innerHTML = (C.prices || []).map(p => `<tr><td>${esc(p.service)}${p.note ? `<small>${esc(p.note)}</small>` : ''}</td><td>${esc(p.price)}</td></tr>`).join('');
  priceFinder();
  const f = $('[data-cform]'); if (f) f.addEventListener('submit', e => { e.preventDefault(); f.reset(); NS.toast('Thanks! We will get back to you shortly.'); });
}
/* ---------- page: knowledge ---------- */
function knowledgePage() {
  const root = $('[data-khub]'); if (!root) return;
  const k = $('[data-k="knowledge"]', root), b = $('[data-k="blog"]', root);
  const cardsOf = list => list.map(kCard).join('');
  k.innerHTML = `<div class="kgrid">${cardsOf(C.knowledge || [])}</div>`; b.innerHTML = `<div class="kgrid">${cardsOf(C.blog || [])}</div>`;
  renderFaq($('[data-k="faq"]', root), C.faq || []);
  const tabs = $$('[data-ktab]', root);
  const show = id => { tabs.forEach(t => t.classList.toggle('is-active', t.dataset.ktab === id)); $$('.kpane', root).forEach(p => p.hidden = p.dataset.k !== id); };
  tabs.forEach(t => t.addEventListener('click', () => { show(t.dataset.ktab); history.replaceState(null, '', '#' + t.dataset.ktab); }));
  const h = location.hash.slice(1); show(['knowledge', 'blog', 'faq'].includes(h) ? h : 'knowledge');
}


/* trust marquee: steady premium drift, speeds up with scroll velocity, eases down on hover */
function trustMarquee() {
  const el = $('[data-tmq]'); if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tr = $('.tmq__track', el), base = tr.innerHTML;
  tr.innerHTML = base + base.replace(/class="tmq__i"/g, 'class="tmq__i" aria-hidden="true"');
  const BASE = 38;                         // px per second at rest
  let x = 0, boost = 0, cur = 1, hover = false, lastY = scrollY, t0 = performance.now(), visible = true;
  addEventListener('scroll', () => { const d = Math.abs(scrollY - lastY); lastY = scrollY; boost = Math.min(boost + d * 2.5, 200); }, { passive: true });
  el.addEventListener('pointerenter', () => hover = true); el.addEventListener('pointerleave', () => hover = false);
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(el);
  const loop = t => {
    const dt = Math.min(.05, (t - t0) / 1000); t0 = t;
    boost *= Math.pow(.02, dt);            // scroll boost decays smoothly
    cur += ((hover ? .18 : 1) - cur) * Math.min(1, dt * 3.5);
    if (visible) {
      x -= (BASE + boost) * cur * dt;
      const w = tr.scrollWidth / 2; if (-x >= w) x += w;
      tr.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- homepage ---------- */
function homePage() {
  const root = $('[data-home]'); if (!root) return;
  trustMarquee(); renderServices(root); renderTestimonials(root);
  renderFaq($('[data-home-faq]', root), (C.faq || []).slice(0, 5)); renderKnowledge($('[data-home-k]', root), 3);
  const sb = $('[data-shopband]', root);
  if (sb) sb.innerHTML = ['kjerag', 'preikestolen', 'hydra-drops'].map(NS.byId).filter(Boolean).map(p => `<a class="shopband__p" href="product.html?id=${p.id}"><img src="${p.img[0]}" alt="" loading="lazy"><div><b>${esc(p.name)}</b><br><span>${NS.kr(p.price)}</span></div></a>`).join('');
}

// render content before theme boot binds carousels/accordions/reveals
homePage(); servicePage(); svcMotion(); visitMedia(); meetStory(); hsMotion(); credMotion(); aboutPage(); contactPage(); knowledgePage(); fillContact();
if (document.querySelector('[data-home]')) document.addEventListener('ns:ready', heroSlider);
})();
