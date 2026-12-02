/* NyttSyn – product detail renderer (used by product page + homepage featured product) */
(() => {
const { ic, esc, kr } = NS;
const opts = (from, to, step, fmt) => { let o = ''; for (let v = from; v <= to + 1e-9; v += step) { const t = fmt(v); o += `<option${Math.abs(v) < 1e-9 ? ' selected' : ''}>${t}</option>`; } return o; };
const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(2);

NS.renderPDP = (el, p, { full = false } = {}) => {
  const lenses = NS.lensOptions[p.type];
  const imgs = [p.img[0], p.img[1]];
  const H = full ? 'h1' : 'h2';
  el.innerHTML = `<div class="fp">
    <div class="gallery reveal">
      <div class="gallery__thumbs">${imgs.map((s, i) => `<button class="gallery__thumb ${i ? '' : 'is-active'}" data-g="${i}" aria-label="Bilde ${i + 1}"><img src="${s}" alt=""></button>`).join('')}</div>
      <div class="gallery__main" data-zoom>
        ${imgs.map((s, i) => `<img src="${s}" alt="${esc(p.name)} bilde ${i + 1}" style="opacity:${i ? 0 : 1}" data-gi="${i}">`).join('')}
        ${p.badge === 'sale' ? `<span class="badge badge--sale" style="left:1.6rem;right:auto;top:1.6rem">-${Math.round((1 - p.price / p.compare) * 100)}%</span>` : p.badge === 'new' ? `<span class="badge" style="left:1.6rem;right:auto;top:1.6rem">Nyhet</span>` : ''}
        <div class="gallery__nav"><button class="circle-btn circle-btn--dark" data-gstep="-1" aria-label="Forrige">${ic('chevl')}</button><button class="circle-btn circle-btn--dark" data-gstep="1" aria-label="Neste">${ic('chevr')}</button></div>
      </div>
    </div>
    <div class="pinfo reveal reveal-d1">
      <span class="pinfo__vendor">${esc(p.vendor)} · ${p.type === 'sun' ? 'Solbriller' : 'Optiske briller'}</span>
      <${H} class="pinfo__title">${esc(p.name)}</${H}>
      <div class="pinfo__rating"><span class="stars">★★★★★</span>${p.rating} · ${p.reviews} omtaler</div>
      <div class="price" data-pprice></div>
      <p class="pinfo__desc">${esc(p.desc)}</p>
      ${p.badge === 'sale' ? `<div class="deal"><div class="deal__l"><b>Ikke gå glipp av tilbudet</b><span class="deal__code">SOL20 <button data-copy="SOL20">Kopier</button></span></div><div data-countdown="2" data-short="1" class="cd--dark cd--sm"></div></div>` : ''}
      ${full ? `<div class="vto">${ic('camera')}<div><b>Prøv virtuelt</b>Se hvordan ${esc(p.name)} sitter på deg</div><button class="btn btn--xs btn--outline" data-vto>Start</button></div>` : ''}
      <div class="opt"><div class="opt__label"><span>Farge: <b data-pcolor>${p.colors[0]}</b></span></div>
        <div class="swatches">${p.colors.map((c, i) => `<button class="sw ${i ? '' : 'is-active'}" style="--c:${NS.colors[c]}" data-pcsw="${c}" aria-label="${c}"></button>`).join('')}</div></div>
      ${full ? `<div class="opt"><div class="opt__label"><span>Størrelse: <b>${p.size}</b></span><a href="#" data-sizeguide>Størrelsesguide</a></div>
        <div class="size-guide" data-sg hidden><div><b>${p.size.split('-')[0]}</b><small>Glassbredde mm</small></div><div><b>${p.size.split('-')[1]}</b><small>Bro mm</small></div><div><b>${p.size.split('-')[2]}</b><small>Stang mm</small></div></div></div>` : ''}
      <div class="opt"><div class="opt__label"><span>Velg glass</span><a href="#" data-lensinfo>Hjelp meg å velge</a></div>
        <div class="lens-opts">${lenses.map((l, i) => `<button class="lens ${i ? '' : 'is-active'}" data-lens="${l.id}"><span class="lens__radio"></span><span class="lens__txt"><b>${l.name}</b><small>${l.desc}</small></span><span class="lens__price">${l.price ? '+' + kr(l.price) : 'Inkludert'}</span></button>`).join('')}</div>
        <div class="rx" data-rx>
          <div class="rx__tabs"><button class="pill is-active" data-rxt="0">Skriv inn styrke</button><button class="pill" data-rxt="1">Last opp resept</button><button class="pill" data-rxt="2">Jeg trenger synstest</button></div>
          <div class="rx__pane on">
            <div class="rx__grid"><span></span><span>SPH</span><span>CYL</span><span>Akse</span>
              <span>H (OD)</span><select aria-label="Høyre SPH">${opts(-8, 6, .25, sgn)}</select><select aria-label="Høyre CYL">${opts(-4, 0, .25, sgn)}</select><select aria-label="Høyre akse">${opts(0, 180, 5, v => v + '°')}</select>
              <span>V (OS)</span><select aria-label="Venstre SPH">${opts(-8, 6, .25, sgn)}</select><select aria-label="Venstre CYL">${opts(-4, 0, .25, sgn)}</select><select aria-label="Venstre akse">${opts(0, 180, 5, v => v + '°')}</select>
              <span>PD</span><select aria-label="Pupilleavstand" style="grid-column:span 3">${opts(54, 74, .5, v => v.toFixed(1) + ' mm').replace('<option>63.0 mm', '<option selected>63.0 mm')}</select></div>
            <p class="rx__note">${ic('shield','icon-sm')} En optiker hos NyttSyn kontrollerer alle styrker før glassene slipes.</p>
          </div>
          <div class="rx__pane"><label class="rx__upload">${ic('upload')}<br><b>Last opp resept</b> (PDF eller bilde)<br>eller send den til info@nyttsyn.no<input type="file" hidden></label></div>
          <div class="rx__pane"><div class="rx__book">${ic('eyecheck')}<p>Bestill synsundersøkelse hos oss. Vi legger styrken inn i bestillingen etter timen.</p><a class="btn btn--light btn--xs" href="${NS.booking}" target="_blank" rel="noopener">Bestill</a></div></div>
        </div>
      </div>
      <div class="stock"><i></i> På lager: kun <b>&nbsp;6&nbsp;</b> igjen <span class="stock__bar"><span></span></span></div>
      <div class="buy">
        <div class="qty"><button data-pq="-1" aria-label="Færre">${ic('minus','icon-sm')}</button><input value="1" data-pqty aria-label="Antall"><button data-pq="1" aria-label="Flere">${ic('plus','icon-sm')}</button></div>
        <button class="btn" data-padd>Legg i handlekurv · <span data-pbtn></span></button>
        <button class="btn-wish ${NS.wish.includes(p.id) ? 'is-on' : ''}" data-wish="${p.id}" aria-label="Ønskeliste">${ic('heart')}</button>
      </div>
      <div class="pickup">${ic('check')}<div>Kan hentes i <b>NyttSyn, Kvitsøygata 10</b><small>Vanligvis klar innen 24 timer (uten styrke)</small><a href="#" data-pickup>Se åpningstider</a></div></div>
      <div class="ptrust"><span>${ic('truck')} Fri frakt over 1 500 kr</span><span>${ic('ret')} 30 dagers åpent kjøp</span><span>${ic('award')} 2 års garanti</span></div>
      <div class="pextra"><button data-ask>${ic('q','icon-sm')} Spør en optiker</button><button data-share>${ic('share','icon-sm')} Del</button>${full ? '' : `<a href="product.html?id=${p.id}">${ic('arrow','icon-sm')} Se alle detaljer</a>`}</div>
    </div>
  </div>`;

  /* behaviour */
  const $ = s => el.querySelector(s), $$ = s => [...el.querySelectorAll(s)];
  let gi = 0;
  const showImg = i => { gi = (i + imgs.length) % imgs.length; $$('[data-gi]').forEach(m => m.style.opacity = +m.dataset.gi === gi ? 1 : 0); $$('[data-g]').forEach(t => t.classList.toggle('is-active', +t.dataset.g === gi)); };
  const state = { color: p.colors[0], lens: lenses[0] };
  const upd = () => {
    const total = p.price + state.lens.price;
    $('[data-pprice]').innerHTML = (p.compare ? `<s>${kr(p.compare)}</s><span class="sale">${kr(p.price)}</span>` : kr(p.price)) + (state.lens.price ? `<span style="font-size:1.4rem;color:var(--ink-2);font-family:var(--body);letter-spacing:0">+ glass ${kr(state.lens.price)}</span>` : '');
    $('[data-pbtn]').textContent = kr(total * (+$('[data-pqty]').value || 1));
    const needsRx = !['frame', 'plano'].includes(state.lens.id);
    $('[data-rx]').classList.toggle('on', needsRx);
    document.dispatchEvent(new CustomEvent('ns:pdp', { detail: { p, total } }));
  };
  el.addEventListener('click', e => {
    const t = e.target.closest('button,a'); if (!t || !el.contains(t)) return;
    if (t.dataset.g !== undefined) showImg(+t.dataset.g);
    else if (t.dataset.gstep) showImg(gi + +t.dataset.gstep);
    else if (t.dataset.pcsw) { state.color = t.dataset.pcsw; $$('[data-pcsw]').forEach(b => b.classList.toggle('is-active', b === t)); $('[data-pcolor]').textContent = state.color; showImg(gi ? 0 : 1); }
    else if (t.dataset.lens) { state.lens = lenses.find(l => l.id === t.dataset.lens); $$('[data-lens]').forEach(b => b.classList.toggle('is-active', b === t)); upd(); }
    else if (t.dataset.rxt) { $$('[data-rxt]').forEach(b => b.classList.toggle('is-active', b === t)); $$('.rx__pane').forEach((pn, i) => pn.classList.toggle('on', i === +t.dataset.rxt)); }
    else if (t.dataset.pq) { const q = $('[data-pqty]'); q.value = Math.max(1, (+q.value || 1) + +t.dataset.pq); upd(); }
    else if (t.hasAttribute('data-padd')) {
      let rx = '';
      if (!['frame', 'plano'].includes(state.lens.id)) {
        const tab = +$('[data-rxt].is-active').dataset.rxt;
        if (tab === 0) { const s = $$('.rx__grid select').map(x => x.value); rx = `H ${s[0]} / ${s[1]} · V ${s[3]} / ${s[4]} · PD ${s[6]}`; }
        else rx = tab === 1 ? 'Resept lastes opp' : 'Styrke fra synsundersøkelse hos NyttSyn';
      }
      NS.addToCart(p.id, { color: state.color, lens: state.lens, qty: +$('[data-pqty]').value || 1, rx });
    }
    else if (t.dataset.copy) { e.preventDefault(); navigator.clipboard?.writeText(t.dataset.copy); t.textContent = 'Kopiert'; NS.toast('Rabattkoden er kopiert'); }
    else if (t.hasAttribute('data-sizeguide')) { e.preventDefault(); const sg = $('[data-sg]'); sg.hidden = !sg.hidden; }
    else if (t.hasAttribute('data-lensinfo')) { e.preventDefault(); NS.toast('Usikker? Velg «Jeg trenger synstest», så hjelper optikeren deg'); }
    else if (t.hasAttribute('data-vto')) NS.toast('Prototype: virtuell prøving kobles til i neste fase');
    else if (t.hasAttribute('data-ask')) location.href = 'mailto:info@nyttsyn.no?subject=' + encodeURIComponent('Spørsmål om ' + p.name);
    else if (t.hasAttribute('data-share')) { navigator.share ? navigator.share({ title: p.name, url: location.origin + location.pathname.replace(/[^/]*$/, '') + 'product.html?id=' + p.id }).catch(() => {}) : (navigator.clipboard?.writeText(location.href), NS.toast('Lenken er kopiert')); }
    else if (t.hasAttribute('data-pickup')) { e.preventDefault(); NS.toast('Man 9–15 · Tir–Fre 9–17 (ons til 19) · Lør 10–14'); }
  });
  $('[data-pqty]').addEventListener('input', upd);
  // hover zoom
  const z = $('[data-zoom]');
  z.addEventListener('mousemove', e => { if (e.target.closest('button')) return; const r = z.getBoundingClientRect(); z.classList.add('zooming'); $$('[data-gi]').forEach(m => m.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`); });
  z.addEventListener('mouseleave', () => z.classList.remove('zooming'));
  upd();
};

/* comparison table */
NS.renderCompare = (el, ids) => {
  const ps = ids.map(NS.byId).filter(Boolean);
  el.style.setProperty('--n', ps.length);
  el.innerHTML = ps.map(p => `<div class="cmp__col">
    <a class="cmp__img" href="product.html?id=${p.id}"><img src="${p.img[0]}" alt="${esc(p.name)}" loading="lazy"></a>
    <a class="cmp__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
    <div class="price">${p.compare ? `<s>${kr(p.compare)}</s><span class="sale">${kr(p.price)}</span>` : kr(p.price)}</div>
    <div class="cmp__row"><small>Farger</small><div class="swatches" style="margin:0">${p.colors.map(c => `<span class="sw" style="--c:${NS.colors[c]}" title="${c}"></span>`).join('')}</div></div>
    <div class="cmp__row"><small>Materiale</small>${ic('check')}${p.material}</div>
    <div class="cmp__row"><small>Vekt</small>${ic('feather')}${p.weight}</div>
    <div class="cmp__row"><small>Form og størrelse</small>${p.shape} · ${p.size}</div>
    <div class="cmp__row"><small>Passer ansiktsform</small>${p.face.join(', ')}</div>
    <a class="btn btn--outline btn--sm" href="product.html?id=${p.id}" style="margin-top:2rem">Se detaljer ${ic('arrow','icon-arrow')}</a>
  </div>`).join('');
};
})();
