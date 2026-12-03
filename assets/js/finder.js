/* NyttSyn symptom guide (minimal): one search bar, live matching, one short bot reply + compact result.
   Shopify: custom section "Symptom guide"; keywords/conditions can live on the service metaobject. */
(() => {
const root = document.querySelector('[data-guide]'); if (!root || !window.NS || !NS.content) return;
const { ic, esc } = NS, C = NS.content, BK = (C.clinic && C.clinic.booking) || NS.booking;
const $ = (s, r = root) => r.querySelector(s);
const svc = slug => C.services.find(x => x.slug === slug);
const gname = id => (C.groups.find(g => g.id === id) || {}).name || '';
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
    ['dry', 'eyes burn', 'burning eyes', 'eyes sting', 'eyes feel dry', 'burn', 'burning', 'gritty', 'sandy', 'watery', 'water all', 'watering', 'itchy', 'red eyes', 'stinging', 'irritated', 'blephar', 'chalazion', 'sore eyes']],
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
/* Norwegian phrases, so the guide understands questions typed in Norwegian */
const KB_NO = {
  'learning-related-vision': ['lesing', 'leser', 'hopper over linjer', 'hopper over linje', 'mister plassen', 'skole', 'lekser', 'bokstaver', 'skriving', 'dysleksi', 'konsentr', 'adhd', 'ordene flytter', 'ordene blir uklare'],
  'neuro-rehabilitation': ['hjernerystelse', 'hodeskade', 'slo hodet', 'nakkesleng', 'hjerneslag', 'hjerneskade', 'svimmel', 'svimmelhet', 'mye folk', 'butikker', 'kvalm', 'lyssensitiv', 'lysømfintlig', 'følsom for lys'],
  'neuro-optometric-exam': ['hodepine', 'migrene', 'slitne øyne', 'anstrengte øyne', 'anstrengelse', 'skjerm', 'pc', 'datamaskin', 'normal synstest', 'øynene er fine', 'reisesyk', 'bilsyk', 'balanse', 'vanskelig å fokusere'],
  'amblyopia': ['lat øye', 'amblyopi', 'lapp', 'svakt øye', 'ene øyet er svakere'],
  'strabismus': ['skjeling', 'skjeler', 'øyet går inn', 'øyet går ut', 'dobbeltsyn', 'ser dobbelt', 'dobbelt'],
  'vision-therapy': ['samsyn', 'konvergens', 'øyekoordinasjon', 'øyeøvelser', 'trening', 'synstrening', 'synsterapi', 'fokuseringsproblem'],
  'dry-eyes': ['tørr', 'tørre', 'svie', 'svir', 'brenner', 'brennende', 'grus', 'sand i øynene', 'renner', 'rennende', 'klør', 'kløe', 'røde øyne', 'irritert', 'blefaritt', 'chalazion', 'såre øyne'],
  'amd': ['amd', 'makula', 'makuladegenerasjon', 'sentralsyn', 'bølgete', 'forvrengt', 'blindflekk', 'mørk flekk'],
  'myopia-control': ['sterkere briller', 'blir verre', 'nærsynt', 'myopi', 'ser ikke tavla', 'ser ikke tavlen', 'se langt'],
  'ortho-k': ['nattlinse', 'nattlinser', 'ortho-k', 'uten briller på dagen', 'brillefri', 'sport uten briller'],
  'scleral-lenses': ['keratokonus', 'skleral', 'hornhinne', 'linser fungerer ikke', 'tåler ikke linser', 'kan ikke bruke linser'],
  'contact-lenses': ['kontaktlinse', 'kontaktlinser', 'linser', 'døgnlinser', 'multifokale linser'],
  'syntonics': ['lysterapi', 'fototerapi', 'syntonic', 'smalt synsfelt', 'tunnelsyn'],
  'children': ['barn', 'barnet', 'sønn', 'datter', 'smårolling', 'baby', 'gutten min', 'jenta mi'],
  'eye-health-exam': ['øyesjekk', 'synstest', 'kontroll', 'uklart', 'uskarpt', 'nye briller', 'styrke', 'glaukom', 'grønn stær', 'grå stær', 'katarakt', 'øyetrykk', 'lenge siden', 'se nært', 'se klart']
};
Object.entries(KB_NO).forEach(([k, v]) => KB[k] && KB[k][1].push(...v));
const T = s => (NS.t ? NS.t(s) : s);
const match = q => {
  q = ' ' + q.toLowerCase().replace(/[’]/g, "'") + ' ';
  return Object.entries(KB).map(([slug, [, kws]]) => {
    let sc = 0; kws.forEach(k => { if (q.includes(k)) sc += k.includes(' ') ? 3 : 2; });
    if (slug === 'children') sc *= .6;
    return { slug, sc };
  }).filter(x => x.sc > 0 && svc(x.slug)).sort((a, b) => b.sc - a.sc);
};
const best = q => { const r = match(q); if (!r.length) return null; return (r[0].slug === 'children' && r[1] ? r[1] : r[0]).slug; };

const quick = ['Screen headaches', 'Child skips lines', 'Dizzy after concussion', 'Dry, gritty eyes'];
const qEl = $('[data-guide-quick]'), input = $('[data-guide-input]'), form = $('[data-guide-form]'), out = $('[data-guide-out]');
qEl.innerHTML = quick.map(t => `<button type="button" class="gq">${esc(t)}</button>`).join('');
const wait = ms => new Promise(r => setTimeout(r, ms));

let token = 0;
const res = $('[data-guide-res]');
const bot = html => `<div class="ga__bot"><span class="ga__av"><img src="assets/brand/mark-dark.png" alt=""></span>${html}</div>`;
const empty = () => { res.innerHTML = `<div class="gres__empty">${ic('search')}<b>Your recommendation appears here</b><p>Type what you notice, or pick a common concern.</p></div>`; };
const answer = async (q, delay = 650) => {
  const my = ++token; q = q.trim();
  if (q.length < 3) { out.innerHTML = ''; return; }
  out.innerHTML = bot('<span class="gdots"><i></i><i></i><i></i></span>');
  await wait(delay); if (my !== token) return;
  const hit = best(q), slug = hit || 'eye-health-exam', x = svc(slug);
  out.innerHTML = bot(`<p>${hit ? `This could be linked to <b>${esc(KB[slug][0])}</b>.` : `Hard to say from that. A full eye health exam is the best place to start.`}</p>`);
  res.classList.add('is-swap');
  setTimeout(() => {
    res.innerHTML = `<div class="gres__img"><img src="${NS.svcImg(x.slug)}" alt=""><span class="gres__badge">${ic('check', 'icon-sm')} Recommended</span></div>
      <div class="gres__body"><small>${esc(gname(x.group))}</small><h3 class="gres__name">${esc(x.name)}</h3><p class="gres__sum">${esc(x.summary || '')}</p>
        <div class="finder__acts"><a class="btn btn--green btn--sm" href="${BK}" target="_blank" rel="noopener">${ic('cal')} Book</a><a class="btn btn--outline btn--sm" href="service.html?s=${x.slug}">Learn more ${ic('arrow', 'icon-arrow')}</a></div>
        <p class="gres__note">Guidance only, not a diagnosis.</p></div>`;
    res.classList.remove('is-swap');
  }, 160);
};
empty();

/* idle auto-demo: types into the bar until the visitor interacts */
let manual = false, inView = false, running = false;
const lines = ['I get headaches after an hour at the screen', 'My son skips lines when he reads', "I've felt dizzy since my concussion", 'My eyes feel dry and gritty'];
const demo = async () => {
  if (running) return; running = true; let i = 0;
  while (!manual) {
    if (!inView) { await wait(400); continue; }
    const q = T(lines[i++ % lines.length]); input.value = '';
    for (const ch of q) { if (manual) return; input.value += ch; await wait(40 + Math.random() * 35); }
    answer(q, 500); await wait(4200); if (manual) return;
    for (let n = input.value.length; n > 0; n--) { if (manual) return; input.value = input.value.slice(0, -1); await wait(14); }
  }
};
new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) demo(); }, { threshold: .4 }).observe(root);
const takeOver = () => { if (manual) return; manual = true; input.value = ''; out.innerHTML = ''; };
['pointerdown', 'keydown', 'focusin'].forEach(ev => root.addEventListener(ev, e => { if (e.isTrusted) takeOver(); }, true));

let deb;
input.addEventListener('input', () => { clearTimeout(deb); deb = setTimeout(() => answer(input.value, 450), 260); });
form.addEventListener('submit', e => { e.preventDefault(); clearTimeout(deb); answer(input.value, 300); });
/* arrivals from "Try AI search" links: ?ask=... prefills and answers; plain links focus the bar */
const arrive = q => {
  takeOver(); root.closest('section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => { input.focus({ preventScroll: true }); if (q) { input.value = q; answer(q, 500); } }, 650);
};
const ask = new URLSearchParams(location.search).get('ask');
if (ask || location.hash === '#finder') setTimeout(() => arrive(ask || ''), 300);
document.addEventListener('click', e => { const a = e.target.closest('[data-ai-link]'); if (!a) return;
  const u = new URL(a.href, location.href); if (u.pathname !== location.pathname) return;
  e.preventDefault(); history.replaceState(null, '', '#finder'); arrive(u.searchParams.get('ask') || ''); });
qEl.addEventListener('click', e => { const b = e.target.closest('.gq'); if (!b) return; takeOver(); input.value = b.textContent; answer(b.textContent, 450); });
})();
