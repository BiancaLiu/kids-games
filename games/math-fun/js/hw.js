/* 【hw.js】手寫：在格子裡寫數字，由這台裝置自己認（一個很小的神經網路，15～30 KB），筆跡不會傳出去，也不會存起來。
   認字的權重在 hw-weights.js；訓練資料和做法寫在 README.md。 */
{
const { $, esc, S, cfg, setCfg } = MF;
/* ---------- 認一個數字 ---------- */
const N = 28; let net = null;
function load() {
  if (net) return net; const Q = window.MFHW, o = {};
  for (const k in Q) if (k[0] === 'w') { const b = atob(Q[k].d), a = new Float32Array(b.length); for (let i = 0; i < b.length; i++) a[i] = (b.charCodeAt(i) << 24 >> 24) * Q[k].s; o[k] = { a, n: Q[k].n }; } else o[k] = Q[k];
  return net = o;
}
function raster(strokes, w = 2.4) { // 筆畫 → 28×28 的小圖（跟訓練時同一套算法）
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const s of strokes) for (const p of s) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const k = 20 / Math.max(x1 - x0, y1 - y0, 1e-6), seg = []; let cx = 0, cy = 0, L = 0;
  for (const s of strokes) { const q = s.map(p => [(p[0] - x0) * k, (p[1] - y0) * k]); if (q.length === 1) q.push([q[0][0] + .01, q[0][1] + .01]);
    for (let i = 1; i < q.length; i++) { const [a, b] = [q[i - 1], q[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-6) continue; seg.push([a[0], a[1], b[0], b[1]]); cx += (a[0] + b[0]) / 2 * l; cy += (a[1] + b[1]) / 2 * l; L += l; } }
  const dx = 14 - cx / Math.max(L, 1e-6), dy = 14 - cy / Math.max(L, 1e-6), im = new Float32Array(N * N).fill(99);
  for (const s of seg) { const ax = s[0] + dx, ay = s[1] + dy, bx = s[2] + dx - ax, by = s[3] + dy - ay, l2 = bx * bx + by * by;
    const X0 = Math.max(0, Math.floor(Math.min(ax, ax + bx) - 3)), X1 = Math.min(N - 1, Math.ceil(Math.max(ax, ax + bx) + 3)), Y0 = Math.max(0, Math.floor(Math.min(ay, ay + by) - 3)), Y1 = Math.min(N - 1, Math.ceil(Math.max(ay, ay + by) + 3));
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + .5 - ax, py = y + .5 - ay, t = Math.max(0, Math.min(1, (px * bx + py * by) / l2)), d = Math.hypot(px - bx * t, py - by * t); if (d < im[y * N + x]) im[y * N + x] = d; } }
  for (let i = 0; i < im.length; i++) im[i] = Math.max(0, Math.min(1, w / 2 - im[i] + .5)); return im;
}
function conv(x, h, w, ci, W, B) { // 3×3 卷積（邊補 0）＋ReLU＋2×2 取最大
  const co = B.length, a = W.a, y = new Float32Array(h * w * co);
  for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) { const o = (i * w + j) * co; for (let c = 0; c < co; c++) y[o + c] = B[c];
    for (let p = 0; p < 3; p++) { const ii = i + p - 1; if (ii < 0 || ii >= h) continue; for (let q = 0; q < 3; q++) { const jj = j + q - 1; if (jj < 0 || jj >= w) continue;
      for (let d = 0; d < ci; d++) { const v = x[(ii * w + jj) * ci + d]; if (!v) continue; let k = ((p * 3 + q) * ci + d) * co; for (let c = 0; c < co; c++) y[o + c] += v * a[k++]; } } } }
  const H = h >> 1, Wd = w >> 1, z = new Float32Array(H * Wd * co);
  for (let i = 0; i < H; i++) for (let j = 0; j < Wd; j++) for (let c = 0; c < co; c++) { let m = 0; for (let p = 0; p < 2; p++) for (let q = 0; q < 2; q++) m = Math.max(m, y[((i * 2 + p) * w + j * 2 + q) * co + c]); z[(i * Wd + j) * co + c] = m; }
  return z;
}
function infer(im) {
  const P = load(); let x = im, h = 28, ci = 1; for (let i = 0; i < 3; i++) { x = conv(x, h, h, ci, P['w' + i], P['b' + i]); h >>= 1; ci = P['b' + i].length; }
  const o = P.b3.slice(), a = P.w3.a; for (let i = 0; i < x.length; i++) if (x[i]) for (let c = 0; c < 11; c++) o[c] += x[i] * a[i * 11 + c];
  const m = Math.max(...o), e = o.map(v => Math.exp(v - m)), t = e.reduce((p, q) => p + q); return e.map(v => v / t);
}
/* 回傳 { d: 數字或 null（看不清楚）, sure, top: 前三個可能 } */
function read(strokes, box) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const s of strokes) for (const p of s) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const p = infer(raster(strokes)), top = p.slice(0, 10).map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(v => v[1]);
  const tiny = box && Math.max(x1 - x0, y1 - y0) < box * .16; const v = p[top[0]];
  if (tiny || p[10] > .5 || v < .45) return { d: null, sure: false, top, p };
  return { d: top[0], sure: v >= .75, top, p };
}

/* ---------- 可以寫字的格子 ----------
   Ink(root, cells, opt)：cells = [{ el, key }]；每格一個數字，筆畫寫超出格子沒關係，看它大部分在哪一格。
   右下角的小字是「我看到的數字」，點一下可以自己改；也可以切換成按數字鍵。 */
class Ink {
  constructor(root, cells, opt = {}) {
    this.root = root; this.opt = opt; this.cells = cells; this.v = {}; this.ink = {}; this.st = {}; this.tm = {}; this.lock = false; this.sel = null;
    root.classList.add('ink'); this.cv = document.createElement('canvas'); this.cv.className = 'inkcv'; root.appendChild(this.cv); this.map = new Map(cells.map(c => [c.key, c]));
    for (const c of cells) this.wire(c); this.size(); this.ro = new ResizeObserver(() => { this.size(); this.draw(); }); this.ro.observe(root); this.mode();
  }
  mode() { const k = cfg().pad === 'key'; this.key = k; this.root.classList.toggle('bykey', k); if (this.kp) { this.kp.remove(); this.kp = null; } if (k) this.keypad(); else { this.pickSel(null); } }
  size() { const r = this.root, d = Math.min(3, window.devicePixelRatio || 1); this.W = r.clientWidth; this.H = r.scrollHeight; const w = Math.round(this.W * d), h = Math.round(this.H * d); this.d = d; if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } this.cv.style.width = this.W + 'px'; this.cv.style.height = this.H + 'px'; }
  at(e) { const r = this.cv.getBoundingClientRect(); return [(e.clientX - r.left) * this.W / Math.max(1, r.width), (e.clientY - r.top) * this.H / Math.max(1, r.height)]; }
  rect(c) { const a = c.el.getBoundingClientRect(), b = this.cv.getBoundingClientRect(), k = this.W / Math.max(1, b.width); return { x: (a.left - b.left) * k, y: (a.top - b.top) * k, w: a.width * k, h: a.height * k }; }
  wire(c) {
    const el = c.el; el.classList.add('hc'); el.tabIndex = 0; el.setAttribute('role', 'textbox'); el.setAttribute('aria-label', c.name || '寫數字的格子'); el.insertAdjacentHTML('beforeend', '<span class="rd" hidden></span>');
    let cur = null, id = null;
    el.addEventListener('pointerdown', e => {
      if (this.lock || el.classList.contains('off')) return; if (this.key) { this.pickSel(c.key); return; } if (id != null) return; if (e.pointerType === 'mouse' && e.button) return;
      e.preventDefault(); this.close(); id = e.pointerId; try { el.setPointerCapture(id); } catch (x) {} cur = [this.at(e)]; this.live = cur; Object.values(this.tm).forEach(clearTimeout); this.focus && this.focus(c.key);
    });
    el.addEventListener('pointermove', e => { if (e.pointerId !== id || !cur) return; e.preventDefault(); for (const q of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const p = this.at(q), l = cur[cur.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 1.2) { cur.push(p); this.line(l, p); } } });
    const up = e => { if (e.pointerId !== id) return; id = null; const s = cur; cur = null; this.live = null; if (!s) return; let len = 0; for (let i = 1; i < s.length; i++) len += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
      if (len < 7) { this.draw(); if (e.type === 'pointerup' && !(this.ink[c.key] && this.busy(c.key))) this.menu(c.key); else this.later(c.key); return; } this.stroke(s, c); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', e => { if (this.lock || el.classList.contains('off')) return; if (/^[0-9]$/.test(e.key)) { this.set(c.key, +e.key); this.next(c.key); e.preventDefault(); } else if (e.key === 'Backspace' || e.key === 'Delete') { this.set(c.key, null); e.preventDefault(); } });
    el.addEventListener('focus', () => { if (this.key) this.pickSel(c.key); });
  }
  busy(k) { return this.st[k] && this.st[k].t && Date.now() - this.st[k].t < 700; }
  stroke(s, from) { // 這一筆大部分在哪一格
    let best = from.key, bn = -1; for (const c of this.cells) { if (c.el.classList.contains('off')) continue; const r = this.rect(c); const n = s.filter(p => p[0] >= r.x && p[0] < r.x + r.w && p[1] >= r.y && p[1] < r.y + r.h).length; if (n > bn) { bn = n; best = c.key; } }
    if (s.length && this.ink[from.key] && best !== from.key && bn < s.length * .8) best = from.key;
    if (this.v[best] != null && !this.ink[best]) this.set(best, null, 1);
    (this.ink[best] = this.ink[best] || []).push(s); this.st[best] = { t: Date.now() }; this.draw(); this.later(best);
  }
  later(k) { Object.keys(this.ink).forEach(j => { if (this.ink[j] && this.ink[j].length && this.v[j] === undefined || j === k) { clearTimeout(this.tm[j]); this.tm[j] = setTimeout(() => this.recog(j), 620); } }); }
  recog(k) { clearTimeout(this.tm[k]); const s = this.ink[k]; if (!s || !s.length) return; const c = this.map.get(k), r = this.rect(c), g = read(s, r.h); this.v[k] = g.d; this.st[k] = Object.assign({ t: 0 }, g); this.badge(k); this.draw(); this.opt.on && this.opt.on(k); }
  flush() { for (const k in this.ink) if (this.ink[k] && this.ink[k].length && (this.v[k] === undefined || this.st[k].t)) this.recog(k); }
  badge(k) { const c = this.map.get(k), b = c.el.querySelector('.rd'), v = this.v[k], has = this.ink[k] && this.ink[k].length, g = this.st[k] || {}; c.el.classList.toggle('typed', v != null && !has); c.el.classList.toggle('unsure', !!has && (v == null || g.sure === false)); c.el.classList.remove('bad', 'good'); b.hidden = v == null && !has; b.textContent = v == null ? '?' : v; c.el.setAttribute('aria-label', (c.name || '寫數字的格子') + (v == null ? '，空的' : '，寫了 ' + v)); }
  set(k, v, silent) { delete this.ink[k]; clearTimeout(this.tm[k]); if (v == null) delete this.v[k]; else this.v[k] = v; this.st[k] = { sure: true }; this.badge(k); this.draw(); if (!silent && this.opt.on) this.opt.on(k); }
  /* 點格子：選數字、清掉重寫 */
  menu(k) { if (this.lock) return; this.close(); const c = this.map.get(k), g = this.st[k] || {}, has = this.v[k] != null || this.ink[k]; const m = document.createElement('div'); m.className = 'hwmenu';
    m.innerHTML = `<p>${has ? this.v[k] == null ? '這個字我看不清楚，你寫的是？' : `我看到 <b>${this.v[k]}</b>，不對的話點一個改` : '也可以點數字'}</p><div>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button type="button" data-d="${d}" class="${has && g.top && g.sure === false && g.top.slice(0, 2).includes(d) ? 'like' : ''}">${d}</button>`).join('')}</div>${has ? '<button type="button" class="wipe" data-d="x">🧽 擦掉重寫</button>' : ''}`;
    m.onpointerdown = e => e.stopPropagation(); m.onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; S.tap(); this.close(); if (b.dataset.d === 'x') this.set(k, null); else if (this.ink[k]) { this.v[k] = +b.dataset.d; this.st[k] = { sure: true }; this.badge(k); this.opt.on && this.opt.on(k); } else this.set(k, +b.dataset.d); };
    document.body.appendChild(m); const r = c.el.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight; let x = r.left + r.width / 2 - w / 2, y = r.bottom + 8; if (y + h > innerHeight - 6) y = r.top - h - 8; if (y < 6) y = Math.max(6, innerHeight - h - 6);
    m.style.left = Math.max(6, Math.min(innerWidth - w - 6, x)) + 'px'; m.style.top = y + 'px'; this.m = m; this.off = e => { if (!m.contains(e.target)) this.close(); }; setTimeout(() => addEventListener('pointerdown', this.off, true), 0); }
  close() { if (this.m) { this.m.remove(); this.m = null; removeEventListener('pointerdown', this.off, true); } }
  /* 按數字鍵 */
  keypad() { const k = document.createElement('div'); k.className = 'keypad'; k.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(d => `<button type="button" data-d="${d}" aria-label="${d === '⌫' ? '擦掉' : d}">${d}</button>`).join(''); k.onclick = e => { const b = e.target.closest('[data-d]'); if (!b || this.lock) return; const s = this.sel || (this.cells.find(c => this.v[c.key] == null && !c.el.classList.contains('off')) || {}).key; if (!s) return; S.tap(); if (b.dataset.d === '⌫') { this.set(s, null); this.pickSel(s); } else { this.set(s, +b.dataset.d); this.next(s); } };
    (this.opt.pad || this.root.parentNode).appendChild(k); this.kp = k; const f = this.cells.find(c => !c.el.classList.contains('off')); if (f) this.pickSel(f.key); }
  pickSel(k) { this.sel = k; for (const c of this.cells) c.el.classList.toggle('sel', c.key === k); }
  next(k) { const o = this.opt.order || this.cells.map(c => c.key), i = o.indexOf(k); const n = o.slice(i + 1).find(x => this.map.get(x) && !this.map.get(x).el.classList.contains('off') && this.v[x] == null); if (this.key) this.pickSel(n || k); }
  ctx(col) { const g = this.cv.getContext('2d'); g.setTransform(this.d, 0, 0, this.d, 0, 0); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = col || '#2447b3'; g.lineWidth = 4.2; return g; }
  line(a, b) { const g = this.ctx(); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  draw() { const g = this.ctx(); g.clearRect(0, 0, this.W, this.H); for (const k in this.ink) for (const s of this.ink[k] || []) this.path(g, s); if (this.live) this.path(g, this.live); }
  path(g, s) { g.beginPath(); g.moveTo(...s[0]); if (s.length === 1) g.lineTo(s[0][0] + .1, s[0][1]); for (let i = 1; i < s.length - 1; i++) g.quadraticCurveTo(...s[i], (s[i][0] + s[i + 1][0]) / 2, (s[i][1] + s[i + 1][1]) / 2); if (s.length > 1) g.lineTo(...s[s.length - 1]); g.stroke(); }
  val(k) { return this.v[k] == null ? null : this.v[k]; }
  has(k) { return this.v[k] != null || !!(this.ink[k] && this.ink[k].length); }
  /* 按「好了」以前：有看不清楚的字就先問，不要直接算錯 */
  unclear() { this.flush(); return this.cells.map(c => c.key).find(k => this.ink[k] && (this.v[k] == null || (this.st[k] && this.st[k].sure === false))) || null; }
  askUnclear() { const k = this.unclear(); if (!k) return false; this.map.get(k).el.scrollIntoView({ block: 'nearest' }); this.menu(k); return true; }
  freeze(on = true) { this.lock = on; this.root.classList.toggle('frozen', on); this.close(); if (this.kp) this.kp.hidden = on; }
  destroy() { this.close(); this.ro.disconnect(); Object.values(this.tm).forEach(clearTimeout); }
}
Object.assign(MF, { Ink, hwRead: read, hwInfer: infer, hwRaster: raster });
}
