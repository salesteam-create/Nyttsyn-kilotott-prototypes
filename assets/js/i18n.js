/* NyttSyn prototype – language switcher (EN / NO).
   Translates interface text by exact string match on text nodes and a few attributes.
   Product names/brands stay as they are. */
(() => {
  window.NS = window.NS || {};
  const NO = {
    'Eyewear':'Briller','Sunglasses':'Solbriller','Clinic':'Klinikk','Eye care':'Øyepleie','Sale':'Salg','Contact lenses':'Kontaktlinser',
    'Book eye exam':'Bestill synstest','Book now':'Bestill time','Book':'Bestill','Shop now':'Handle nå','Shop':'Butikk','Learn more':'Les mer',
    'Eye exams available this week':'Ledige synstester denne uken','Free shipping over 1,500 kr':'Fri frakt over 1 500 kr',
    'New: prescription sunglasses':'Nyhet: solbriller med styrke','The clinic':'Klinikken','Help':'Hjelp',
    'All eyewear':'Alle briller','Optical':'Optiske briller','Prescription sunglasses':'Solbriller med styrke','New in':'Nyheter',
    'Most popular':'Mest populære','Shape':'Form','Round':'Rund','Square':'Kvadratisk','Rectangle':'Rektangulær','Browline':'Browline',
    'Exams':'Undersøkelser','Eye health & lenses':'Øyehelse og linser','Eye exam':'Synsundersøkelse','Neuro-optometry':'Nevrooptometri',
    'Vision & learning':'Syn og læring','Children & myopia':'Barn og myopi','Vision therapy':'Synsterapi','Strabismus & amblyopia':'Skjeling og amblyopi',
    'Scleral lenses':'Sklerale linser','Dry eyes':'Tørre øyne','Men':'Herre','Women':'Dame','Children':'Barn','New':'Nyhet',
    'Optician & eyewear · Stavanger':'Optiker og briller · Stavanger','See better.':'Se bedre.','Live better.':'Lev bedre.',
    'Eye care specialists with a curated eyewear shop.':'Spesialister på øyehelse, med en kuratert brillebutikk.',
    'Shop eyewear':'Handle briller','Eye exams & neuro-optometry':'Synstest og nevrooptometri','Frames & sunglasses, Rx ready':'Innfatninger og solbriller, med styrke',
    'Drops, cleaning & cases':'Dråper, rens og etui','16+ years of clinical experience':'Over 16 års klinisk erfaring',
    'Your vision is more than a number.':'Synet ditt er mer enn et tall.','Thorough eye exams. Always time.':'Grundige synsundersøkelser. Alltid god tid.',
    'Our clinic':'Vår klinikk','New collection':'Ny kolleksjon','Frames made for your eyes.':'Innfatninger laget for dine øyne.','Shop optical':'Handle briller',
    'How can we help?':'Hva kan vi hjelpe deg med?','Rx sunglasses':'Solbriller med styrke','Featured collection':'Utvalgt kolleksjon',
    'Designed for sight':'Designet for synet','Light frames. Precise lenses.':'Lette innfatninger. Presise glass.','Explore':'Utforsk',
    'More than an eye test':'Mer enn en synstest','We look at how your eyes and brain work together.':'Vi ser på hvordan øynene og hjernen samarbeider.',
    'years of experience':'års erfaring','Neuro-optometry specialist':'Spesialist i nevrooptometri','Always time for you':'Alltid tid til deg',
    'Build your bundle':'Sett sammen pakken din','Pick any 3 frames, save 20%.':'Velg 3 innfatninger, spar 20 %.','Your bundle':'Din pakke',
    '3 frames · 20% off':'3 innfatninger · 20 % rabatt','Total':'Totalt','Add bundle to cart':'Legg pakken i handlekurven','Add':'Legg til','Added':'Lagt til',
    'Limited time':'Tidsbegrenset','Days':'Dager','Hours':'Timer','Minutes':'Minutter','Seconds':'Sekunder',
    'Your eyes deserve':'Øynene dine fortjener','a closer look':'en nærmere titt','Precise measurement':'Presis måling',
    'Each eye tested lens by lens.':'Hvert øye testes glass for glass.','Specialist optometrist':'Spesialist-optiker','Time for you':'Tid til deg',
    'Best sellers':'Bestselgere','View all':'Se alle','This month':'Denne måneden','Eye exam + new glasses':'Synstest + nye briller',
    'Exam fee deducted when you buy glasses.':'Prisen for synstesten trekkes fra når du kjøper briller.',
    'Exams & treatment':'Undersøkelser og behandling','See available times':'Se ledige timer','Eye health':'Øyehelse','Lenses':'Linser',
    'Reading & focus':'Lesing og fokus','Shop the feed':'Handle fra feeden','Frequently asked questions':'Ofte stilte spørsmål',
    'Answers about ordering glasses and visiting the clinic.':'Svar om å bestille briller og besøke klinikken.','Still looking for an answer?':'Finner du ikke svaret?',
    'Our opticians reply within a day.':'Optikerne våre svarer innen en dag.','Contact us':'Kontakt oss',
    'Can I order prescription glasses online?':'Kan jeg bestille briller med styrke på nett?','How long does delivery take?':'Hvor lang er leveringstiden?',
    'Can I return my glasses?':'Kan jeg returnere brillene?','Purchased: ':'Kjøpt: ',
    'Newsletter':'Nyhetsbrev','10% off your first order.':'10 % rabatt på første bestilling.','Subscribe':'Meld på','Visit':'Besøk oss',
    'Shipping':'Frakt','Returns':'Retur','Terms':'Vilkår','Privacy':'Personvern','Cart':'Handlekurv','Subtotal':'Delsum','Checkout':'Til kassen',
    'View cart':'Se handlekurv','Your cart is empty':'Handlekurven er tom','Continue shopping':'Fortsett å handle','Note':'Notat','Gift':'Gave','Discount':'Rabatt',
    'Remove':'Fjern','Care for your eyes & glasses':'Pleie for øyne og briller','Add to cart':'Legg i handlekurv','Colour':'Farge',
    'Details':'Detaljer','Specs':'Spesifikasjoner','Shipping & returns':'Frakt og retur','You may also like':'Du vil kanskje også like',
    'Recently viewed':'Nylig sett','Filter':'Filtrer','Type':'Type','Material':'Materiale','Price':'Pris','Offers':'Tilbud','On sale':'På salg',
    'Most popular ':'Mest populære','Load more':'Last inn flere','products':'produkter','Home':'Hjem','10% off':'10 % rabatt','No thanks':'Nei takk',
    'Get code':'Få kode','Welcome':'Velkommen','10% off your first pair':'10 % på dine første briller','Search eyewear or services':'Søk etter briller eller tjenester',
    'Popular':'Populært','Need an eye exam?':'Trenger du synstest?','Need a new prescription?':'Trenger du ny styrke?','Free fitting in store':'Gratis tilpasning i butikken',
    'Made for long':'Laget for lange','summer days':'sommerdager','Sharp in the city':'Skarp i byen','Built for the':'Laget for','outdoors':'friluftsliv',
    'Polarised. UV400. Rx available.':'Polarisert. UV400. Fås med styrke.','Light frames for every day.':'Lette innfatninger for hverdagen.',
    'Sports lenses with your prescription.':'Sportsglass med din styrke.','Shop sunglasses':'Handle solbriller','Talk to an optician':'Snakk med en optiker',
    'Frame only':'Kun innfatning','Single vision':'Enkeltstyrke','Progressive':'Progressive glass','Screen & office':'Data- og kontorglass','Included':'Inkludert',
    'Prototype by KILOWOTT':'Prototype av KILOWOTT','Our services':'Våre tjenester','Clinical services':'Kliniske tjenester','Led by a specialist optometrist · 16+ years':'Ledet av en spesialist-optiker · over 16 år','Shop all eyewear':'Se alle briller','Shop eye care':'Handle øyepleie','Eye health exam':'Øyehelseundersøkelse','Myopia control':'Myopikontroll','Dry eyes & AMD':'Tørre øyne og AMD','Contact & scleral lenses':'Kontakt- og sklerale linser','Optical frames':'Innfatninger','Therapy':'Terapi','Shop & products':'Butikk og produkter','Exams':'Undersøkelser','Treatments':'Behandlinger','All':'Alle','Exam':'Undersøkelse','Treatment':'Behandling','Vision & learning':'Syn og læring',"Children's eye exam":'Synstest for barn','Neuro-optometric rehabilitation':'Nevrooptometrisk rehabilitering','Amblyopia':'Amblyopi','Strabismus':'Skjeling','Contact lens fitting':'Kontaktlinsetilpasning','Ortho-K night lenses':'Nattlinser (Ortho-K)','Order contact lenses':'Bestill linser','Eye care products':'Øyepleieprodukter','Order':'Bestill'
  };
  Object.assign(NO, NS.I18N_NO || {});
  const RX = (NS.I18N_NO_RX || []).map(([a, b]) => [new RegExp(a), b]);
  const cap = x => x ? x[0].toUpperCase() + x.slice(1) : x;
  const L = x => x && (NO[x] || (NO[cap(x)] && NO[cap(x)].toLowerCase()));
  const tr = key => { if (NO[key]) return NO[key]; for (const [re, rep] of RX) if (re.test(key)) return key.replace(re, (...m) => rep.replace(/\$(\d)/g, (_, i) => L(m[i]) || m[i] || '')); return null; };
  NS.t = s => (lang === 'no' && s && tr(s.trim())) || s;
  const css = '/* language switcher */\n.lang{position:relative}\n.lang__btn{display:flex;align-items:center;gap:.5rem;height:4rem;padding:0 1.1rem;border-radius:99px;font-size:1.3rem;font-weight:600;transition:background .25s}\n.lang__btn:hover,.lang.open .lang__btn{background:var(--bg-soft)}\n.lang__btn .icon{width:1.9rem;height:1.9rem}\n.lang__menu{position:absolute;right:0;top:calc(100% + .8rem);min-width:17rem;background:#fff;border:1px solid var(--line);border-radius:var(--radius-sm);box-shadow:0 20px 40px -20px rgba(0,0,0,.25);padding:.6rem;opacity:0;visibility:hidden;transform:translateY(6px);transition:.25s var(--ease-out);z-index:70}\n.lang.open .lang__menu{opacity:1;visibility:visible;transform:none}\n.lang__menu button{width:100%;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.2rem;border-radius:.8rem;font-size:1.4rem}\n.lang__menu button:hover{background:var(--bg-soft)}\n.lang__menu button.is-on{font-weight:600}\n.lang__menu button.is-on small{color:var(--ink)}\n.lang__menu small{font-size:1.15rem;color:var(--ink-2);font-weight:600}\n@media (max-width:990px){.lang__btn span{display:none}.lang__btn{padding:0 .8rem}}';
  if (!document.getElementById('ns-lang-css')) { const st = document.createElement('style'); st.id = 'ns-lang-css'; st.textContent = css; document.head.appendChild(st); }
  const LANG_KEY = 'ns_lang';
  let lang = 'en'; try { lang = localStorage.getItem(LANG_KEY) || 'en'; } catch {}
  const orig = new WeakMap();
  const SKIP = 'script,style,svg,textarea,input,noscript';
  let title0 = null;
  const apply = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && !n.parentElement.closest(SKIP) && n.nodeValue.trim() ? 1 : 2 });
    let n; while ((n = w.nextNode())) {
      /* remember the English source; if a script changed the text since we last wrote it, that is the new source */
      let rec = orig.get(n); if (!rec || n.nodeValue !== rec.out) { rec = { src: n.nodeValue, out: n.nodeValue }; orig.set(n, rec); }
      const src = rec.src, key = src.trim();
      const t = lang === 'no' ? tr(key) : null;
      const v = t ? src.replace(key, t) : src;
      rec.out = v; if (n.nodeValue !== v) n.nodeValue = v;
    }
    root.querySelectorAll?.('[placeholder]').forEach(el => { if (!el.dataset.ph) el.dataset.ph = el.placeholder; const v = (lang === 'no' && tr(el.dataset.ph)) || el.dataset.ph; if (el.placeholder !== v) el.placeholder = v; });
    root.querySelectorAll?.('[aria-label]').forEach(el => { if (!el.dataset.al) el.dataset.al = el.getAttribute('aria-label'); const v = (lang === 'no' && tr(el.dataset.al)) || el.dataset.al; if (el.getAttribute('aria-label') !== v) el.setAttribute('aria-label', v); });
    if (title0 === null) title0 = document.title;
    const tt = (lang === 'no' && tr(title0)) || title0; if (document.title !== tt) document.title = tt;
  };
  const ui = () => {
    const acts = document.querySelector('.header__actions'); if (!acts || acts.querySelector('.lang')) return;
    acts.insertAdjacentHTML('afterbegin', `<div class="lang"><button class="lang__btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Language"><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg><span data-lang-label></span></button>
      <ul class="lang__menu" role="listbox"><li><button role="option" data-lang="en"><span>English</span><small>EN</small></button></li><li><button role="option" data-lang="no"><span>Norsk</span><small>NO</small></button></li></ul></div>`);
    const box = acts.querySelector('.lang'), btn = box.querySelector('.lang__btn');
    /* small phones: the header globe is hidden, so the mobile menu carries the same switch */
    const foot = document.querySelector('.mmenu__foot');
    if (foot && !foot.querySelector('.mlang')) foot.insertAdjacentHTML('afterbegin', '<div class="mlang" role="group" aria-label="Language"><button type="button" data-lang="en">English</button><button type="button" data-lang="no">Norsk</button></div>');
    const sync = () => { box.querySelector('[data-lang-label]').textContent = lang.toUpperCase(); document.querySelectorAll('.lang [data-lang], .mlang [data-lang]').forEach(b => b.classList.toggle('is-on', b.dataset.lang === lang)); document.documentElement.lang = lang === 'no' ? 'nb' : 'en'; };
    btn.addEventListener('click', e => { e.stopPropagation(); const o = !box.classList.contains('open'); box.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); });
    document.querySelectorAll('.lang [data-lang], .mlang [data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem(LANG_KEY, lang); } catch {} box.classList.remove('open'); sync(); apply(document.body); document.dispatchEvent(new CustomEvent('ns:lang', { detail: lang })); }));
    document.addEventListener('click', () => box.classList.remove('open'));
    sync();
  };
  let booted = false;
  const boot = () => {
    if (booted) return; booted = true;
    ui(); apply(document.body);
    // re-translate content that scripts render later (cart, cards, quick view, search)
    let t = 0; new MutationObserver(() => { if (lang === 'en' || t) return; t = requestAnimationFrame(() => { t = 0; apply(document.body); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  document.addEventListener('ns:ready', boot);
  if (document.querySelector('.header__actions')) boot();
})();
