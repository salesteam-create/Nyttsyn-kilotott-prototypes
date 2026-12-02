/* Specular buttons – one shared pointer tracker drives every button's edge light.
   Mirrors React Bits <SpecularButton /> defaults: idleIntensity .35, proximity 250px,
   light rests on the top-left corner and moves to the edge nearest the cursor. */
(() => {
  const SEL = '.btn,.ccard__btn,.hero__arrow,.cats__arrow,.circle-btn,.pill';
  const PROX = 250, IDLE = .35, REST = -45;
  const visible = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : (visible.delete(e.target), reset(e.target))), { rootMargin: '100px' });
  const seen = new WeakSet();
  const watch = root => { (root.matches?.(SEL) ? [root] : []).concat([...(root.querySelectorAll?.(SEL) || [])]).forEach(b => { if (!seen.has(b)) { seen.add(b); io.observe(b); } }); };
  const reset = b => { if (b._sb) { b.style.setProperty('--sb-lvl', IDLE); b.style.setProperty('--sb-a', unwrap(b, REST) + 'deg'); b._sb.on = false; } };
  // keep the angle continuous so the CSS transition never spins the long way round
  const unwrap = (b, a) => { const s = b._sb || (b._sb = { a: REST, on: false }); let d = a - s.a; d -= Math.round(d / 360) * 360; s.a += d; return s.a; };
  let px = -1e4, py = -1e4, raf = 0;
  const frame = () => {
    raf = 0;
    visible.forEach(b => {
      const r = b.getBoundingClientRect(); if (!r.width) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dist = Math.hypot(Math.max(Math.abs(px - cx) - r.width / 2, 0), Math.max(Math.abs(py - cy) - r.height / 2, 0));
      const t = Math.min(1, Math.max(0, 1 - dist / PROX)), near = t * t * (3 - 2 * t);
      if (near <= 0) { if (b._sb?.on) reset(b); return; }
      // angle measured clockwise from 12 o'clock, scaled by aspect so it lands on the nearest edge
      const dx = (px - cx) / (r.width / 2), dy = (py - cy) / (r.height / 2);
      const ang = Math.atan2(dx * r.width, -dy * r.height) * 180 / Math.PI;
      b.style.setProperty('--sb-a', unwrap(b, ang) + 'deg');
      b.style.setProperty('--sb-lvl', (IDLE + (1 - IDLE) * near).toFixed(3));
      b.style.setProperty('--sb-x', Math.max(0, Math.min(100, (px - r.left) / r.width * 100)).toFixed(1) + '%');
      b.style.setProperty('--sb-y', Math.max(0, Math.min(100, (py - r.top) / r.height * 100)).toFixed(1) + '%');
      b._sb.on = true;
    });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; queue(); }, { passive: true });
  addEventListener('scroll', queue, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { px = py = -1e4; queue(); });
  // press flash
  addEventListener('pointerdown', e => { const b = e.target.closest?.(SEL); if (!b) return; b.style.setProperty('--sb-lvl', 1.6); setTimeout(queue, 180); });
  const boot = () => { watch(document.body); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n)))).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
})();
