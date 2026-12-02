/* NyttSyn – collection page: filtering, sorting, grid switch, load more */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { ic, esc, kr } = NS;
const q = new URLSearchParams(location.search);
const f = { type: q.get('type') ? [q.get('type')] : [], shape: q.get('shape') ? [q.get('shape')] : [], material: [], color: [], max: 4000, sale: q.get('sale') === '1', wish: q.get('wish') === '1' };
let sort = q.get('sort') || 'pop', shown = 9, cols = 3;

const heads = {
  care: ['Eye care', 'Cleaning, protection and comfort for eyes and lenses.', 'hero-optical.jpg'],
  optical: ['Optical', 'With or without prescription.', 'hero-optical.jpg'],
  sun: [q.get('rx') ? 'Prescription sunglasses' : 'Sunglasses', 'UV400. All available with prescription.', 'hero-sun.jpg']
};
const setHead = () => {
  let [t, s, img] = f.type.length === 1 ? heads[f.type[0]] : ['All eyewear', 'Frames and sunglasses, fitted by our opticians.', 'hero-optical.jpg'];
  if (f.sale) t = 'Sale'; if (f.wish) t = 'Wishlist';
  $('[data-title]').textContent = t; $('[data-crumb]').textContent = t; $('[data-sub]').textContent = s; $('[data-hero-img]').src = NS.media + img;
  document.title = t + ' – NyttSyn';
};

/* category pills */
const cats = [['All', null, 'p01-a.jpg'], ['Optical', 'optical', 'p03-a.jpg'], ['Sunglasses', 'sun', 'p10-a.jpg'], ['Eye care', 'care', 'care-01.jpg?v=1']];
const renderCats = () => $('[data-cats]').innerHTML = cats.map(([t, v, i]) => `<button class="coll-cat ${(v ? f.type.length === 1 && f.type[0] === v : !f.type.length) ? 'is-active' : ''}" data-cat="${v || ''}"><img src="${NS.media + i}" alt="">${t}</button>`).join('') +
  `<a class="coll-cat" href="${NS.booking}" target="_blank" rel="noopener"><img src="${NS.clinic}exam-phoropter.jpg" alt="">Need an eye exam?</a>`;

/* filters */
const uniq = k => [...new Set(NS.products.flatMap(p => [].concat(p[k])).filter(Boolean))];
const count = (k, v) => NS.products.filter(p => [].concat(p[k]).includes(v)).length;
const group = (title, key, vals, label = v => v) => `<div class="fgroup"><button class="fgroup__h">${title} ${ic('chev')}</button><div class="fgroup__b">${vals.map(v => `<label class="fcheck"><input type="checkbox" data-f="${key}" value="${v}" ${f[key].includes(v) ? 'checked' : ''}> ${label(v)} <em>${count(key, v)}</em></label>`).join('')}</div></div>`;
const renderFilters = () => {
  $('[data-filters]').innerHTML = `<div class="drawer__head" style="padding:0 0 1.6rem;border:0"><h3 style="font-size:2rem">Filter</h3><button class="x-btn filter-toggle" data-filter-close aria-label="Close">${ic('x')}</button></div>
    ${group('Type', 'type', ['optical', 'sun', 'care'], v => ({ sun: 'Sunglasses', care: 'Eye care', optical: 'Optical' })[v])}
    ${group('Shape', 'shape', uniq('shape'))}
    ${group('Material', 'material', uniq('material'))}
    <div class="fgroup"><button class="fgroup__h">Colour ${ic('chev')}</button><div class="fgroup__b"><div class="fswatches">${uniq('colors').map(c => `<button class="sw ${f.color.includes(c) ? 'is-active' : ''}" style="--c:${NS.colors[c]}" data-fc="${c}" title="${c}" aria-label="${c}"></button>`).join('')}</div></div></div>
    <div class="fgroup"><button class="fgroup__h">Price ${ic('chev')}</button><div class="fgroup__b frange"><input type="range" min="1500" max="4000" step="100" value="${f.max}" data-fmax aria-label="Max price"><div><span>1,500 kr</span><span data-fmaxv>Up to ${kr(f.max)}</span></div></div></div>
    <div class="fgroup"><button class="fgroup__h">Offers ${ic('chev')}</button><div class="fgroup__b"><label class="fcheck"><input type="checkbox" data-fsale ${f.sale ? 'checked' : ''}> On sale <em>${NS.products.filter(p => p.compare).length}</em></label></div></div>
    <div class="coll-banner" style="margin-top:2.4rem;min-height:30rem"><img src="${NS.clinic}exam-trial-frame.jpg" alt=""><span class="eyebrow">Clinic</span><h3>Not sure of your prescription?</h3><a class="btn btn--light btn--sm" href="${NS.booking}" target="_blank" rel="noopener">Book eye exam</a></div>`;
};

const apply = () => {
  let list = NS.products.filter(p =>
    (!f.type.length || f.type.includes(p.type)) && (!f.shape.length || f.shape.includes(p.shape)) &&
    (!f.material.length || f.material.includes(p.material)) && (!f.color.length || p.colors.some(c => f.color.includes(c))) &&
    p.price <= f.max && (!f.sale || p.compare) && (!f.wish || NS.wish.includes(p.id)));
  const s = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, az: (a, b) => a.name.localeCompare(b.name, 'nb'), new: (a, b) => (b.badge === 'new') - (a.badge === 'new'), pop: (a, b) => b.reviews - a.reviews }[sort];
  list = list.slice().sort(s);
  $('[data-count]').textContent = `${list.length} products`;
  const res = $('[data-results]');
  res.style.setProperty('--cols', cols);
  const items = list.slice(0, shown).map(p => NS.card(p));
  if (items.length > 4 && !f.wish && !(f.type.length === 1 && f.type[0] === 'care')) items.splice(4, 0, `<div class="coll-banner"><img src="${NS.media}promo-sun.jpg" alt=""><span class="eyebrow">New</span><h3>Prescription sunglasses</h3><a class="btn btn--light btn--sm" href="collection.html?type=sun&rx=1">Shop now</a></div>`);
  res.innerHTML = items.join('') || `<div class="coll-empty" style="grid-column:1/-1"><h3 class="h-sm" style="margin-bottom:1rem">No results</h3><button class="btn btn--sm" style="margin-top:2rem" data-clear>Clear filters</button></div>`;
  const more = $('[data-more]');
  more.innerHTML = list.length > shown ? `<p>${Math.min(shown, list.length)} of ${list.length}</p><div class="bar"><i style="width:${shown / list.length * 100}%"></i></div><button class="btn btn--outline" data-loadmore>Load more</button>` : '';
  const act = [...f.type.map(v => ['type', v, ({ sun: 'Sunglasses', care: 'Eye care', optical: 'Optical' })[v]]), ...f.shape.map(v => ['shape', v, v]), ...f.material.map(v => ['material', v, v]), ...f.color.map(v => ['color', v, v])];
  if (f.max < 4000) act.push(['max', '', 'Under ' + kr(f.max)]); if (f.sale) act.push(['sale', '', 'On sale']);
  $('[data-active]').innerHTML = act.map(([k, v, t]) => `<button class="af" data-rmf="${k}" data-v="${esc(v)}">${esc(t)} ${ic('x')}</button>`).join('') + (act.length ? `<button class="af" data-clear style="background:none;text-decoration:underline">Clear all</button>` : '');
  res.querySelectorAll('.pcard').forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: Math.min(i, 8) * 40, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  setHead(); renderCats();
};

const grids = [[2, 'grid2'], [3, 'grid3'], [4, 'grid4']];
$('[data-gridsw]').innerHTML = grids.map(([n, i]) => `<button class="${n === cols ? 'is-active' : ''}" data-cols="${n}" aria-label="${n} columns">${ic(i)}</button>`).join('');
$('[data-sort]').value = sort;

renderFilters(); apply();

document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.f) { const a = f[t.dataset.f]; t.checked ? a.push(t.value) : a.splice(a.indexOf(t.value), 1); shown = 9; apply(); }
  if (t.hasAttribute('data-fsale')) { f.sale = t.checked; apply(); }
  if (t.hasAttribute('data-sort')) { sort = t.value; apply(); }
});
document.addEventListener('input', e => { if (e.target.hasAttribute('data-fmax')) { f.max = +e.target.value; $('[data-fmaxv]').textContent = 'Up to ' + kr(f.max); apply(); } });
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.classList.contains('fgroup__h')) t.parentElement.classList.toggle('closed');
  if (t.dataset.fc) { const c = t.dataset.fc, i = f.color.indexOf(c); i > -1 ? f.color.splice(i, 1) : f.color.push(c); t.classList.toggle('is-active'); apply(); }
  if (t.dataset.cat !== undefined) { f.type = t.dataset.cat ? [t.dataset.cat] : []; renderFilters(); apply(); }
  if (t.dataset.cols) { cols = +t.dataset.cols; $$('[data-cols]').forEach(b => b.classList.toggle('is-active', b === t)); apply(); }
  if (t.hasAttribute('data-loadmore')) { t.innerHTML = '<span style="opacity:.6">Loading…</span>'; setTimeout(() => { shown += 6; apply(); }, 450); }
  if (t.dataset.rmf) { const k = t.dataset.rmf; if (k === 'max') f.max = 4000; else if (k === 'sale') f.sale = false; else f[k].splice(f[k].indexOf(t.dataset.v), 1); renderFilters(); apply(); }
  if (t.hasAttribute('data-clear')) { Object.assign(f, { type: [], shape: [], material: [], color: [], max: 4000, sale: false, wish: false }); renderFilters(); apply(); }
  if (t.hasAttribute('data-filter-open')) { $('[data-filters]').classList.add('on'); $('.overlay').classList.add('on'); document.body.classList.add('lock'); }
  if (t.hasAttribute('data-filter-close')) NS.closePanel();
});
})();
