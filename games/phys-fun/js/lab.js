/* 【lab.js】實驗桌：畫布（座標固定 360 寬，自動放大）、滑桿、選項、按鈕、讀數、目標。
   單元的 sim() 回傳 { H 高度, c 控制值, ctl 控制項, step(dt) 往前算, draw(g) 畫, out() 讀數, drag(x,y,狀態) 拖拉 }
   ctl：['a','角度',10,80,1,'度'] 滑桿；['m','材料',[['w','木頭'],…]] 選項；['!go','發射'] 按鈕（呼叫 s.go()） */
{
const { $, $$, S } = PF;
const TH = { // 三個階段的顏色：國小玩具箱、國中實驗桌、高中黑板
  e: { bg: '#cdeefb', ink: '#2b2a33', soft: '#5c6474', line: '#8fb9cc', a: '#e8503a', b: '#2f78d0', c: '#1f9e86', d: '#ffc21a', e: '#8b5fd0', face: '#ffffff', wood: '#d79a55', gnd: '#79b84d' },
  j: { bg: '#fbfbf8', ink: '#23272e', soft: '#626a75', line: '#c5cbd2', a: '#dd4a1f', b: '#1d64b8', c: '#0d8070', d: '#e6a100', e: '#7a4bc2', face: '#ffffff', wood: '#cf9a5f', gnd: '#4a5059' },
  s: { bg: '#1f4a3c', ink: '#f6f4e8', soft: '#b9cfc2', line: '#5d8575', a: '#ff9c7a', b: '#9fd4ff', c: '#a8e6a1', d: '#ffe27a', e: '#e2b8ff', face: '#2a5a4a', wood: '#c99b66', gnd: '#8fae9f' }
};
TH.x = TH.s;
function pen(c, P) { // 畫圖小工具
  const g = { c, P, W: 360 };
  g.line = (x1, y1, x2, y2, col = P.ink, w = 2, dash) => { c.beginPath(); c.setLineDash(dash || []); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); c.setLineDash([]); };
  g.circ = (x, y, r, fill, st, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = w; c.stroke(); } };
  g.rect = (x, y, w, h, fill, r = 0, st, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.stroke(); } };
  g.poly = (p, fill, st, w = 2, open) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (!open) c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); } };
  g.curve = (p, col, w = 2, dash) => { c.setLineDash(dash || []); g.poly(p, null, col, w, 1); c.setLineDash([]); };
  g.txt = (s, x, y, size = 13, col = P.ink, al = 'center', wt = 600) => { c.font = `${wt} ${size}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
  g.tag = (s, x, y, col = P.ink, size = 12) => { c.font = `600 ${size}px "Noto Sans TC","PingFang TC",sans-serif`; const w = c.measureText(s).width + 10; x = Math.max(w / 2 + 2, Math.min(358 - w / 2, x)); g.rect(x - w / 2, y - size * .75, w, size * 1.5, P.face, 5); g.txt(s, x, y, size, col); };
  g.arrow = (x1, y1, x2, y2, col = P.a, lab, w = 3) => { const d = Math.hypot(x2 - x1, y2 - y1); if (d < 2) return; const a = Math.atan2(y2 - y1, x2 - x1), k = Math.min(10, d * .6); g.line(x1, y1, x2 - Math.cos(a) * k * .7, y2 - Math.sin(a) * k * .7, col, w); g.poly([[x2, y2], [x2 - k * Math.cos(a - .45), y2 - k * Math.sin(a - .45)], [x2 - k * Math.cos(a + .45), y2 - k * Math.sin(a + .45)]], col); if (lab) g.tag(lab, x2 + Math.cos(a) * 16, y2 + Math.sin(a) * 13, col); };
  g.spring = (x1, y1, x2, y2, col = P.ink, n = 9, r = 7) => { const d = Math.hypot(x2 - x1, y2 - y1) || 1, u = [(x2 - x1) / d, (y2 - y1) / d], p = [[x1, y1]]; for (let i = 0; i <= n * 2; i++) { const t = .08 + .84 * i / (n * 2), k = i % 2 ? r : -r; p.push([x1 + u[0] * d * t - u[1] * k, y1 + u[1] * d * t + u[0] * k]); } p.push([x2, y2]); g.curve(p, col, 2); };
  g.rot = (x, y, a, f) => { c.save(); c.translate(x, y); c.rotate(a); f(); c.restore(); };
  g.clip = (x, y, w, h, f) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); f(); c.restore(); };
  g.ground = (y, col = P.gnd) => { g.rect(0, y, 360, 400, col); };
  /* 圖表：o = {x,y,w,h, xr:[小,大], yr:[小,大], xl, yl, s:[[點, 顏色, 虛線?],…], dot:[[x,y,色]], xt, yt 刻度} */
  g.graph = o => {
    const X = v => o.x + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * o.w, Y = v => o.y + o.h - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * o.h;
    g.rect(o.x, o.y, o.w, o.h, P.face); for (const v of o.xt || []) { g.line(X(v), o.y, X(v), o.y + o.h, P.line, .7); g.txt(String(v).replace('-', '−'), X(v), o.y + o.h + 9, 11, P.soft); } for (const v of o.yt || []) { g.line(o.x, Y(v), o.x + o.w, Y(v), P.line, .7); g.txt(String(v).replace('-', '−'), o.x - 4, Y(v), 11, P.soft, 'right'); }
    const y0 = o.yr[0] < 0 && o.yr[1] > 0 ? Y(0) : o.y + o.h; g.line(o.x, o.y, o.x, o.y + o.h, P.ink, 1.5); g.line(o.x, y0, o.x + o.w, y0, P.ink, 1.5);
    g.clip(o.x, o.y, o.w, o.h, () => { for (const [p, col, dash, w] of o.s || []) if (p.length > 1) g.curve(p.map(q => [X(q[0]), Y(q[1])]), col, w || 2.5, dash); });
    for (const [a, b, col, r] of o.dot || []) if (a >= o.xr[0] && a <= o.xr[1]) g.circ(X(a), Math.max(o.y, Math.min(o.y + o.h, Y(b))), r || 5, col, P.face, 1.5);
    if (o.yl) g.txt(o.yl, o.x + 5, o.y - 9, 12, P.ink, 'left'); if (o.xl) g.txt(o.xl, o.x + o.w, o.y + o.h + (o.xt ? 22 : 11), 12, P.ink, 'right'); return { X, Y };
  };
  return g;
}
const fmt = (v, st) => { const d = st >= 1 ? 0 : st >= .1 ? 1 : st >= .01 ? 2 : 3; return (+v).toFixed(d).replace('-', '−'); };
PF.fx = (v, d = 1) => (Math.abs(v) < .5 / 10 ** d ? 0 : +v).toFixed(d).replace('-', '−');
PF.TH = TH; PF.pen = pen;
PF.lab = (host, u, onGoal) => {
  const s = u.sim(), P = TH[u.st], goals = u.goals; let gi = 0, raf = 0, last = 0, dead = 0, hold = 0;
  host.innerHTML = `<div class="bench"><canvas id="cv" aria-label="${u.n}的模擬實驗"></canvas><div class="outs" id="outs" aria-live="off"></div></div><div class="ctl" id="ctl"></div>`;
  const cv = $('#cv', host), c = cv.getContext('2d'), g = pen(c, P); let sc = 1;
  function size() { const w = cv.parentNode.clientWidth || 360, d = Math.min(3, devicePixelRatio || 1); sc = w / 360; cv.style.height = s.H * sc + 'px'; cv.width = Math.round(w * d); cv.height = Math.round(s.H * sc * d); }
  const ro = new ResizeObserver(size); ro.observe(cv.parentNode); size();
  const ctl = $('#ctl', host);
  function build() {
    ctl.innerHTML = s.ctl.map((k, i) => {
      if (k[0][0] === '!') return `<button type="button" class="cb" data-b="${i}">${k[1]}</button>`;
      if (Array.isArray(k[2])) return `<div class="seg" role="group" aria-label="${k[1]}"><span>${k[1]}</span><div>${k[2].map(o => `<button type="button" data-o="${i}" data-v="${o[0]}" aria-pressed="${String(s.c[k[0]]) === String(o[0])}">${o[1]}</button>`).join('')}</div></div>`;
      return `<label class="sl"><span>${k[1]}</span><b data-n="${i}"></b><input type="range" id="r-${k[0]}" data-s="${i}" min="${k[2]}" max="${k[3]}" step="${k[4]}" value="${s.c[k[0]]}"></label>`;
    }).join(''); labels();
  }
  function labels() { $$('[data-n]', ctl).forEach(b => { const k = s.ctl[b.dataset.n]; b.textContent = (k[6] ? k[6](s.c[k[0]]) : fmt(s.c[k[0]], k[4])) + (k[5] ? ' ' + k[5] : ''); }); $$('[data-s]', ctl).forEach(i => { const v = s.c[s.ctl[i.dataset.s][0]]; if (+i.value !== +v) i.value = v; }); $$('[data-o]', ctl).forEach(b => b.setAttribute('aria-pressed', String(s.c[s.ctl[b.dataset.o][0]]) === b.dataset.v)); }
  const set = (k, v) => { s.c[k] = v; if (s.set) s.set(k); labels(); };
  ctl.oninput = e => { const i = e.target.dataset.s; if (i != null) set(s.ctl[i][0], +e.target.value); };
  ctl.onclick = e => { const o = e.target.closest('[data-o]'), b = e.target.closest('[data-b]'); if (o) { S.tap(); const k = s.ctl[o.dataset.o], raw = k[2].find(x => String(x[0]) === o.dataset.v)[0]; set(k[0], raw); } if (b) { S.tap(); s[s.ctl[b.dataset.b][0].slice(1)](); labels(); } };
  if (s.drag) {
    cv.style.touchAction = s.pan || 'none'; let on = 0; const at = (e, m) => { const r = cv.getBoundingClientRect(); return s.drag((e.clientX - r.left) / sc, (e.clientY - r.top) / sc, m); };
    cv.onpointerdown = e => { if (at(e, 0) !== false) { on = 1; try { cv.setPointerCapture(e.pointerId); } catch (x) {} labels(); } }; cv.onpointermove = e => { if (on) { at(e, 1); labels(); } }; cv.onpointerup = cv.onpointercancel = e => { if (on) { on = 0; at(e, 2); labels(); } };
  }
  let otxt = '';
  function paint() {
    const d = cv.width / 360; c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = P.bg; c.fillRect(0, 0, 360, s.H); s.draw(g);
    const o = s.out ? s.out() : [], h = o.map(x => `<span>${x[0]}<b>${x[1]}</b></span>`).join(''); if (h !== otxt) { $('#outs', host).innerHTML = h; otxt = h; }
  }
  function tick(t) {
    if (dead) return; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (s.step) for (let i = 0; i < (PF.fast || 1); i++) s.step(dt); paint();
    const G = goals[gi]; if (G && G.ok(s)) { hold += dt; if (hold >= (G.hold || .25)) { hold = 0; gi++; onGoal(gi - 1); } } else hold = 0;
    raf = requestAnimationFrame(tick);
  }
  build(); raf = requestAnimationFrame(tick);
  return { s, labels, get gi() { return gi; }, set gi(v) { gi = v; }, show() { const G = goals[gi]; if (G && G.sol) { G.sol(s); labels(); } }, destroy() { dead = 1; cancelAnimationFrame(raf); ro.disconnect(); if (s.off) s.off(); } };
};
/* 數值積分：讓模擬照公式一小步一小步算（四階 Runge-Kutta） */
PF.rk = (f, y, dt) => { const n = y.length, k1 = f(y), k2 = f(y.map((v, i) => v + dt / 2 * k1[i])), k3 = f(y.map((v, i) => v + dt / 2 * k2[i])), k4 = f(y.map((v, i) => v + dt * k3[i])); return y.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); };
/* 水波槽：src = [[x,y,振幅],…]，把每個點波源的圓形波加起來。nx×ny 格，lam 波長（座標單位） */
PF.tank = (src, lam, w, h, nx = 90) => { const ny = Math.round(nx * h / w), re = new Float32Array(nx * ny), im = new Float32Array(nx * ny), k = Math.PI * 2 / lam; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + .5) * w / nx, y = (j + .5) * h / ny; let a = 0, b = 0; for (const [sx, sy, A, f0 = 0] of src) { const r = Math.max(lam * .25, Math.hypot(x - sx, y - sy)), m = A / Math.sqrt(r / lam); a += m * Math.cos(k * r + f0); b += m * Math.sin(k * r + f0); } re[j * nx + i] = a; im[j * nx + i] = b; } return { nx, ny, w, h, re, im }; };
let tc = null;
PF.drawTank = (g, T, x0, y0, ph, gain, hi = [168, 226, 255], lo = [12, 60, 92]) => { if (typeof document === 'undefined' || !document.createElement) return; tc = tc || document.createElement('canvas'); if (tc.width !== T.nx || tc.height !== T.ny) { tc.width = T.nx; tc.height = T.ny; } const c = tc.getContext('2d'), I = c.createImageData(T.nx, T.ny), C = Math.cos(ph), S = Math.sin(ph); for (let i = 0; i < T.re.length; i++) { const v = Math.max(0, Math.min(1, .5 + gain * (T.re[i] * C + T.im[i] * S))); for (let q = 0; q < 3; q++) I.data[i * 4 + q] = lo[q] + (hi[q] - lo[q]) * v; I.data[i * 4 + 3] = 255; } c.putImageData(I, 0, 0); g.c.imageSmoothingEnabled = true; g.c.drawImage(tc, x0, y0, T.w, T.h); };
}
