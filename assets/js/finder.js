/* NyttSyn symptom guide: chat-style search with live matching and an idle auto-demo.
   Shopify: custom section "Symptom guide"; keywords/conditions can live on the service metaobject. */
(() => {
const root = document.querySelector('[data-guide]'); if (!root || !window.NS || !NS.content) return;
const { ic, esc } = NS, C = NS.content, BK = (C.clinic && C.clinic.booking) || NS.booking;
const $ = (s, r = root) => r.querySelector(s);
const svc = slug => C.services.find(x => x.slug === slug);
const gname = id => (C.groups.find(g => g.id === id) || {}).name || '';

/* what the problem might be + words people actually use */
const KB = {
  'learning-related-vision': ['a learning-related vision problem, such as weak eye teaming, focusing or tracking',
    ['read', 'reading', 'skips lines', 'skip lines', 'loses place', 'lose my place', 'school', 'homework', 'letters', 'writing', 'dyslexia', 'concentrat', 'focus in class', 'adhd', 'words move', 'words blur']],
  'neuro-rehabilitation': ['visual problems after a concussion or brain injury',
    ['concussion', 'head injury', 'hit my head', 'whiplash', 'stroke', 'brain injury', 'tbi', 'dizzy', 'dizziness', 'busy places', 'shops make me', 'nausea', 'light sensitive', 'sensitive to light']],
  'neuro-optometric-exam': ['how your eyes and brain work together, often missed in a standard eye test',
    ['headache', 'migraine', 'tired eyes', 'eye strain', 'strain', 'screen', 'computer', 'test normal', 'tested normal', 'eyes are fine', 'motion sick', 'car sick', 'balance', 'hard to focus']],
  'amblyopia': ['amblyopia (lazy eye), where the brain favours one eye',
    ['lazy eye', 'amblyopia', 'patching', 'patch', 'weak eye', 'one eye weaker', 'one eye is weaker']],
  'strabismus': ['strabismus (squint), where the eyes do not point the same way',
    ['squint', 'eye turns', 'turns in', 'turns out', 'cross-eyed', 'crossed eyes', 'wandering eye', 'double vision', 'see double', 'double']],
  'vision-therapy': ['a binocular vision problem that can be trained',
    ['eye teaming', 'convergence', 'eye coordination', 'eye exercises', 'training', 'vision therapy', 'focusing problem']],
  'dry-eyes': ['dry eye disease, most often caused by blocked oil glands in the eyelids',
    ['dry', 'burn', 'burning', 'gritty', 'sandy', 'watery', 'water all', 'watering', 'itchy', 'red eyes', 'stinging', 'irritated', 'blephar', 'chalazion', 'sore eyes']],
  'amd': ['age-related macular degeneration (AMD), which affects your central vision',
    ['amd', 'macula', 'macular', 'degeneration', 'central vision', 'wavy', 'distorted', 'blank spot', 'dark spot']],
  'myopia-control': ['progressing short-sightedness (myopia)',
    ['stronger glasses', 'getting worse', 'short-sighted', 'shortsighted', 'nearsighted', 'myopia', 'cannot see the board', "can't see the board", 'see far']],
  'ortho-k': ['short-sightedness that can be corrected with night lenses',
    ['night lens', 'ortho-k', 'orthok', 'without glasses during the day', 'glasses-free', 'sport without glasses']],
  'scleral-lenses': ['an irregular cornea, such as keratoconus, that needs specialty lenses',
    ['keratoconus', 'scleral', 'cornea', "lenses won't work", 'lenses wont work', "contact lenses won't", 'can not wear lenses', "can't wear lenses", 'cannot wear lenses']],
  'contact-lenses': ['a need for well-fitted contact lenses',
    ['contact lens', 'contacts', 'lenses', 'daily lenses', 'multifocal lenses']],
  'syntonics': ['a visual system that may respond to light therapy',
    ['light therapy', 'phototherapy', 'syntonic', 'narrow field', 'tunnel vision']],
  'children': ['a vision issue that is common in children',
    ['child', 'kid', 'son', 'daughter', 'toddler', 'baby', 'my boy', 'my girl']],
  'eye-health-exam': ['a change in your vision or eye health that a full exam will clarify',
    ['eye check', 'eye test', 'check-up', 'checkup', 'blurry', 'blur', 'new glasses', 'prescription', 'glaucoma', 'cataract', 'eye pressure', 'been a while', 'long time', 'see near', 'see clearly']]
};
const match = q => {
  q = ' ' + q.toLowerCase().replace(/[’]/g, "'") + ' ';
  const scored = Object.entries(KB).map(([slug, [, kws]]) => {
    let sc = 0; kws.forEach(k => { if (q.includes(k)) sc += k.includes(' ') ? 3 : 2; });
    if (slug === 'children') sc *= .6;               // age is a modifier, not a problem
    return { slug, sc };
  }).filter(x => x.sc > 0 && svc(x.slug)).sort((a, b) => b.sc - a.sc);
  return scored;
};

/* ------- markup ------- */
const EX = (C.symptom_finder || []).map(f => f.symptom);
const quick = ['Headaches at the screen', 'My child skips lines', 'Dizzy since concussion', 'Dry, gritty eyes', 'Lazy eye', 'Stronger glasses every year'];
$('[data-guide-quick]').innerHTML = quick.map(t => `<button type="button" class="gq">${esc(t)}</button>`).join('');
const log = $('[data-guide-log]'), input = $('[data-guide-input]'), form = $('[data-guide-form]'), sug = $('[data-guide-sug]'), res = $('[data-guide-res]');
const scrollLog = () => log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
const bubble = (who, html) => { const d = document.createElement('div'); d.className = `gb gb--${who}`; d.innerHTML = who === 'bot' ? `<span class="gb__av"><img src="assets/brand/mark-dark.png" alt=""></span><div class="gb__t">${html}</div>` : `<div class="gb__t">${html}</div>`; log.append(d); scrollLog(); return d; };
const typing = () => bubble('bot', '<span class="gdots"><i></i><i></i><i></i></span>');

const card = (m, live) => {
  if (!m) { res.innerHTML = `<div class="gres__empty">${ic('search')}<b>Your recommendation appears here</b><p>Describe what you notice in your own words. We match it to the right exam or treatment as you type.</p></div>`; return; }
  const x = svc(m.slug), alt = m.alts.map(svc).filter(Boolean);
  res.classList.add('is-swap');
  setTimeout(() => {
    res.innerHTML = `<div class="gres__img"><img src="${NS.svcImg(x.slug)}" alt=""><span class="gres__badge">${live ? '<i class="gpulse"></i> Matching as you type' : ic('check', 'icon-sm') + ' Recommended for you'}</span></div>
      <div class="gres__body"><small>This could be linked to</small><p class="gres__cond">${esc(KB[x.slug][0])}</p>
        <div class="gres__svc"><span>${esc(gname(x.group))}</span><h3>${esc(x.name)}</h3><p>${esc(x.summary || '')}</p></div>
        ${alt.length ? `<div class="gres__alt"><small>Also worth a look</small>${alt.map(a => `<a href="service.html?s=${a.slug}">${esc(a.name)} ${ic('right', 'icon-sm')}</a>`).join('')}</div>` : ''}
        <div class="finder__acts"><a class="btn btn--green btn--sm" href="${BK}" target="_blank" rel="noopener">${ic('cal')} Book this</a><a class="btn btn--outline btn--sm" href="service.html?s=${x.slug}">Learn more ${ic('arrow', 'icon-arrow')}</a></div>
        <p class="gres__note">Guidance only, not a diagnosis. Your optometrist will confirm at the exam.</p></div>`;
    res.classList.remove('is-swap');
  }, 160);
};
const best = q => { const r = match(q); if (!r.length) return null; const top = r[0].slug === 'children' && r[1] ? r[1] : r[0]; return { slug: top.slug, alts: r.filter(x => x.slug !== top.slug).slice(0, 2).map(x => x.slug) }; };

/* live: suggestions + card while typing */
let lastLive = '';
const live = q => {
  const t = q.trim().toLowerCase();
  const hits = t.length > 1 ? EX.filter(e => e.toLowerCase().includes(t) || t.split(/\s+/).filter(w => w.length > 3).some(w => e.toLowerCase().includes(w))).slice(0, 4) : [];
  sug.innerHTML = hits.map(h => `<button type="button" class="gsug">${ic('search', 'icon-sm')}<span>${esc(h)}</span></button>`).join('');
  sug.hidden = !hits.length || !manual;
  const m = t.length > 2 ? best(t) : null;
  const key = m ? m.slug : '';
  if (key !== lastLive) { lastLive = key; if (m) card(m, true); }
};

/* send: chat exchange */
let busy = false;
const send = async q => {
  q = q.trim(); if (!q || busy) return; busy = true;
  sug.hidden = true; input.value = ''; bubble('user', esc(q));
  const t = typing(); await wait(900 + Math.random() * 500); t.remove();
  const m = best(q);
  if (m) {
    const x = svc(m.slug);
    bubble('bot', `Thanks for explaining. That could be linked to <b>${esc(KB[x.slug][0])}</b>.<br>I'd suggest our <a href="service.html?s=${x.slug}">${esc(x.name)}</a>${x.price && String(x.price).length < 24 ? ` <span class="gb__meta">${esc(String(x.price).split('·')[0].trim())}</span>` : ''}.`);
    card(m, false);
  } else {
    bubble('bot', `I'm not completely sure from that. A thorough <a href="service.html?s=eye-health-exam">Eye health exam</a> is the best place to start, or call us on <a href="tel:+4793210600">932 10 600</a>.`);
    card({ slug: 'eye-health-exam', alts: ['neuro-optometric-exam'] }, false);
  }
  lastLive = ''; busy = false;
};
const wait = ms => new Promise(r => setTimeout(r, ms));

/* auto demo until the visitor interacts */
let manual = false, demoOn = false, inView = false;
const stopDemo = () => { if (manual) return; manual = true; demoOn = false; root.classList.add('is-manual'); };
const demo = async () => {
  if (demoOn) return; demoOn = true; let i = 0;
  const lines = ['I get headaches after an hour at the screen', 'My son skips lines when he reads', "I've felt dizzy in busy shops since my concussion", 'My eyes feel dry and gritty every evening'];
  await wait(700);
  while (demoOn && !manual) {
    if (!inView) { await wait(400); continue; }
    const q = lines[i++ % lines.length];
    for (const ch of q) { if (manual) return; input.value += ch; live(input.value); await wait(38 + Math.random() * 40); }
    await wait(650); if (manual) return; await send(q); await wait(4200);
  }
};
new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) demo(); }, { threshold: .35 }).observe(root);

/* events */
['pointerdown', 'keydown', 'focusin'].forEach(ev => root.addEventListener(ev, e => { if (!e.isTrusted) return; if (!manual) { stopDemo(); input.value = ''; } }, true));
input.addEventListener('input', () => live(input.value));
form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
sug.addEventListener('click', e => { const b = e.target.closest('.gsug'); if (b) send(b.textContent); });
$('[data-guide-quick]').addEventListener('click', e => { const b = e.target.closest('.gq'); if (b) { stopDemo(); send(b.textContent); } });
document.addEventListener('click', e => { if (!e.target.closest('.guide__inputwrap')) sug.hidden = true; });

bubble('bot', "Hi, I'm the NyttSyn guide. Tell me what you're noticing with your eyes or vision, in your own words.");
card(null);
})();
