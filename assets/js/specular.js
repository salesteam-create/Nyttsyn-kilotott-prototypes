/* Specular buttons – the React Bits <SpecularButton /> shader, ported to vanilla JS.
   One shared WebGL2 context renders each button's light, then the frame is copied
   onto a 2D canvas inside that button (avoids the browser's ~16 WebGL context limit).
   Only buttons near the cursor (or still settling) are redrawn. */
(() => {
  const SEL = '.btn,.ccard__btn,.hero__arrow,.cats__arrow,.circle-btn,.pill';
  const PAD = 24;
  const CFG = { intensity: 1.2, idleIntensity: .35, shineSize: 11, shineFade: 36, thickness: 1.3, glow: 1.1, proximity: 250 };

  const VERTEX = `#version 300 es
in vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.0,1.0);}`;
  const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCenter;uniform vec2 uHalf;uniform float uRadius;uniform float uPx;uniform float uSpot;uniform vec2 uEntry;
uniform vec3 uLineColor;uniform vec3 uBaseColor;uniform float uIntensity;uniform vec2 uWindow;uniform float uThickness;uniform float uGlow;
out vec4 outColor;
float roundedBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;}
float loopPosition(vec2 p,vec2 b,float r){vec2 inner=b-r;float arc=1.5707963*r;float quarter=inner.x+inner.y+arc;vec2 a=abs(p);vec2 q=a-inner;
 float s=q.x>0.0&&q.y>0.0?inner.y+atan(q.y,q.x)*r:(q.x>q.y?min(a.y,inner.y):inner.y+arc+inner.x-min(a.x,inner.x));
 if(p.x<0.0)s=p.y>=0.0?2.0*quarter-s:2.0*quarter+s;else if(p.y<0.0)s=4.0*quarter-s;return s/max(4.0*quarter,0.0001);}
float lobe(float position,float center){float gap=abs(fract(position-center+0.5)-0.5);return 1.0-smoothstep(uWindow.x,uWindow.x+uWindow.y,gap);}
void main(){vec2 p=gl_FragCoord.xy-uCenter;float d=roundedBox(p,uHalf,uRadius);float position=loopPosition(p,uHalf,uRadius);
 float key=lobe(position,uSpot);float back=lobe(position,uSpot+0.5);float streak=key+back*0.45;
 float width=max(uThickness*uPx*mix(1.0,max(key,back),0.6),0.35);
 float band=smoothstep(-width-0.6,-width+0.6,d)*(1.0-smoothstep(-0.6,0.6,d));
 float hair=smoothstep(-uPx-0.6,-uPx+0.6,d)*(1.0-smoothstep(-0.6,0.6,d));
 float inside=1.0-smoothstep(-0.6,0.6,d);vec2 pool=(p-uEntry)/(uHalf.y*vec2(1.6,1.1));
 float glow=streak*0.2*exp(-abs(d+width*0.5)/(5.0*uPx))+inside*0.08*exp(-dot(pool,pool));
 float light=clamp((band*streak+glow*uGlow)*uIntensity,0.0,1.0);vec4 base=vec4(uBaseColor,1.0)*hair*0.6;
 outColor=vec4(uLineColor,1.0)*light+base*(1.0-light);}`;
  const UNI = ['uCenter','uHalf','uRadius','uPx','uSpot','uEntry','uLineColor','uBaseColor','uIntensity','uWindow','uThickness','uGlow'];

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wrap = v => v - Math.floor(v);
  const loopPos = (x, y, hx, hy, r) => {
    const ix = hx - r, iy = hy - r, arc = Math.PI / 2 * r, q4 = ix + iy + arc, ax = Math.abs(x), ay = Math.abs(y), qx = ax - ix, qy = ay - iy;
    let s; if (qx > 0 && qy > 0) s = iy + Math.atan2(qy, qx) * r; else if (qx > qy) s = Math.min(ay, iy); else s = iy + arc + ix - Math.min(ax, ix);
    if (x < 0) s = y >= 0 ? 2 * q4 - s : 2 * q4 + s; else if (y < 0) s = 4 * q4 - s;
    return wrap(s / Math.max(4 * q4, 1e-4));
  };
  const rimPoint = (pos, hx, hy, r) => {
    const ix = hx - r, iy = hy - r, arc = Math.PI / 2 * r, q4 = ix + iy + arc; let s = wrap(pos) * 4 * q4, sx = 1, sy = 1;
    if (s > 3 * q4) { s = 4 * q4 - s; sy = -1; } else if (s > 2 * q4) { s -= 2 * q4; sx = -1; sy = -1; } else if (s > q4) { s = 2 * q4 - s; sx = -1; }
    let x = ix - (s - iy - arc), y = hy;
    if (s <= iy) { x = hx; y = s; } else if (s <= iy + arc) { const a = (s - iy) / Math.max(r, 1e-4); x = ix + Math.cos(a) * r; y = iy + Math.sin(a) * r; }
    return [x * sx, y * sy];
  };

  /* ---- shared GL ---- */
  const glc = document.createElement('canvas');
  const gl = glc.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
  if (!gl) return; // CSS fallback stays in place
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const prog = gl.createProgram(); const vs = sh(gl.VERTEX_SHADER, VERTEX), fs = sh(gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vs || !fs) return;
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.bindAttribLocation(prog, 0, 'aPosition'); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  const U = {}; UNI.forEach(n => U[n] = gl.getUniformLocation(prog, n));
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  document.documentElement.classList.add('sb-gl');

  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); const cache = new Map();
  const rgb = v => { v = (v || '#fff').trim(); if (cache.has(v)) return cache.get(v); probe.clearRect(0, 0, 1, 1); probe.fillStyle = '#000'; probe.fillStyle = v; probe.fillRect(0, 0, 1, 1); const d = probe.getImageData(0, 0, 1, 1).data; const c = [d[0] / 255, d[1] / 255, d[2] / 255]; cache.set(v, c); return c; };

  /* ---- per button ---- */
  const S = new Map(); const visible = new Set();
  const setup = b => {
    if (S.has(b)) return S.get(b);
    const cv = document.createElement('canvas'); cv.className = 'sb-light'; cv.setAttribute('aria-hidden', 'true'); b.prepend(cv);
    const st = { b, cv, ctx: cv.getContext('2d'), w: 1, h: 1, ratio: 1, r: 0, spot: 0, level: CFG.idleIntensity, press: 0, ready: false, line: [1, 1, 1], base: [.32, .32, .32] };
    S.set(b, st); measure(b); return st;
  };
  const measure = b => {
    const st = S.get(b); if (!st) return;
    st.w = Math.max(1, b.offsetWidth); st.h = Math.max(1, b.offsetHeight); st.ratio = Math.min(devicePixelRatio || 1, 2);
    st.cv.width = Math.round((st.w + PAD * 2) * st.ratio); st.cv.height = Math.round((st.h + PAD * 2) * st.ratio);
    const cs = getComputedStyle(b); st.r = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, st.w / 2, st.h / 2);
    st.line = rgb(cs.getPropertyValue('--sb-line')); st.base = rgb(cs.getPropertyValue('--sb-base-solid') || '#525252');
    if (!st.ready) { st.spot = restSpot(st); st.ready = true; }
    draw(st);
  };
  const restSpot = st => { const inset = st.r * (1 - Math.SQRT1_2); return loopPos(inset - st.w / 2, st.h / 2 - inset, st.w / 2, st.h / 2, st.r); };
  const draw = st => {
    if (!st.cv.isConnected) st.b.prepend(st.cv);
    const W = st.cv.width, H = st.cv.height; if (glc.width !== W) glc.width = W; if (glc.height !== H) glc.height = H;
    const sx = W / (st.w + PAD * 2), sy = H / (st.h + PAD * 2);
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(prog);
    gl.uniform2f(U.uCenter, (PAD + st.w / 2) * sx, (PAD + st.h / 2) * sy); gl.uniform2f(U.uHalf, st.w / 2 * sx, st.h / 2 * sy);
    gl.uniform1f(U.uRadius, st.r * sx); gl.uniform1f(U.uPx, st.ratio);
    const [rx, ry] = rimPoint(st.spot, st.w / 2, st.h / 2, st.r); const len = Math.max(Math.hypot(rx, ry), 1e-4); const pull = 1 - Math.min(.35 * (st.h / 2), len) / len;
    gl.uniform1f(U.uSpot, st.spot); gl.uniform2f(U.uEntry, rx * pull * sx, ry * pull * sy);
    gl.uniform3fv(U.uLineColor, st.line); gl.uniform3fv(U.uBaseColor, st.base);
    gl.uniform1f(U.uIntensity, CFG.intensity * (st.level + st.press * .8));
    gl.uniform2f(U.uWindow, CFG.shineSize / 360 + st.press * .06, CFG.shineFade / 360 + 1e-4);
    gl.uniform1f(U.uThickness, CFG.thickness); gl.uniform1f(U.uGlow, CFG.glow);
    gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
    st.ctx.clearRect(0, 0, W, H); st.ctx.drawImage(glc, 0, 0);
  };

  /* ---- animation ---- */
  const ptr = { x: 0, y: 0, known: false }; let raf = 0, last = 0;
  const aim = (b, st) => {
    if (!ptr.known) return null;
    const rect = b.getBoundingClientRect(), hx = st.w / 2, hy = st.h / 2;
    const x = ptr.x - rect.left - rect.width / 2, y = rect.top + rect.height / 2 - ptr.y;
    const dist = Math.hypot(Math.max(Math.abs(x) - hx, 0), Math.max(Math.abs(y) - hy, 0));
    const t = clamp(1 - dist / CFG.proximity, 0, 1), near = t * t * (3 - 2 * t); if (near <= 0) return null;
    const nearest = loopPos(x, y, hx, hy, st.r);
    if (dist > 0) return { spot: nearest, near };
    const depth = clamp(Math.min(hx - Math.abs(x), hy - Math.abs(y)) / (hy * .8), 0, 1);
    const sway = restSpot(st) - (x / hx) * .06 - (y / hy) * .02; const off = sway - nearest - Math.round(sway - nearest);
    return { spot: wrap(nearest + off * depth * depth * (3 - 2 * depth)), near };
  };
  const frame = now => {
    raf = 0; const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60; last = now; let busy = false;
    visible.forEach(b => {
      const st = S.get(b); if (!st) return;
      const tg = aim(b, st);
      let diff = (tg ? tg.spot : restSpot(st)) - st.spot; diff -= Math.round(diff);
      const lvl = CFG.idleIntensity + (1 - CFG.idleIntensity) * (tg ? tg.near : 0);
      const moving = Math.abs(diff) > 2e-4 || Math.abs(lvl - st.level) > 1e-3 || st.press > .002;
      if (!moving && !tg) return;
      st.spot = wrap(st.spot + diff * (1 - Math.exp(-dt * 8)));
      st.level += (lvl - st.level) * (1 - Math.exp(-dt * 7)); st.press *= Math.exp(-dt * 5);
      draw(st); if (moving) busy = true;
    });
    if (busy) raf = requestAnimationFrame(frame); else last = 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { visible.add(e.target); setup(e.target); } else visible.delete(e.target); }), { rootMargin: '150px' });
  const ro = new ResizeObserver(es => es.forEach(e => measure(e.target)));
  const seen = new WeakSet();
  const watch = root => { const list = (root.matches?.(SEL) ? [root] : []).concat([...(root.querySelectorAll?.(SEL) || [])]); list.forEach(b => { if (seen.has(b)) return; seen.add(b); io.observe(b); ro.observe(b); }); };

  addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.known = true; wake(); }, { passive: true });
  addEventListener('scroll', wake, { passive: true });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { ptr.known = false; wake(); } }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { ptr.known = false; wake(); });
  addEventListener('pointerdown', e => { const b = e.target.closest?.(SEL); const st = b && S.get(b); if (st) { st.press = 1; wake(); } });
  // colour changes on hover / active state (e.g. pills turning dark)
  document.addEventListener('click', () => setTimeout(() => visible.forEach(b => { const st = S.get(b); if (st) { const cs = getComputedStyle(b); st.line = rgb(cs.getPropertyValue('--sb-line')); st.base = rgb(cs.getPropertyValue('--sb-base-solid') || '#525252'); draw(st); } }), 50), true);

  const boot = () => { watch(document.body); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n)))).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
})();
