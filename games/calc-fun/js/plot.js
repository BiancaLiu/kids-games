/* 【plot.js】座標圖。每次變動就整張重畫（SVG），手指放在圖上任何地方都能拖。
   new Plot(host, { x:[0,8], y:[0,6], sx:1, sy:1, xl:'時間', yl:'距離', draw(p){ return svg字串 }, drag(x,y,phase){} }) */
{
const { clamp, num } = CF;
let uid = 0;
CF.Plot = class {
  constructor(host, o) {
    this.o = Object.assign({ x: [0, 10], y: [0, 10], sx: 1, sy: 1, ratio: .7, grid: 1, max: 370 }, o); this.id = 'p' + ++uid; this.cap = CF.capH || 999;
    this.el = document.createElement('div'); this.el.className = 'plot' + (o.cls ? ' ' + o.cls : ''); host.append(this.el); this.el._p = this;
    if (o.drag || o.tap) { this.el.classList.toggle('can', !!o.drag); const pos = e => { const r = this.el.firstElementChild.getBoundingClientRect(); return [this.ix(e.clientX - r.left), this.iy(e.clientY - r.top)]; };
      if (o.drag) { this.el.tabIndex = 0; this.el.setAttribute('role', 'application'); this.el.setAttribute('aria-label', (o.label || '可以拖的圖') + '，用左右鍵也能移動');
        this.el.addEventListener('pointerdown', e => { e.preventDefault(); this.el.focus({ preventScroll: true }); try { this.el.setPointerCapture(e.pointerId); } catch (x) {} this.on = 1; o.drag(...pos(e), 'down'); this.draw(); });
        this.el.addEventListener('pointermove', e => { if (this.on) { o.drag(...pos(e), 'move'); this.draw(); } });
        const up = e => { if (this.on) { this.on = 0; o.drag(...pos(e), 'up'); this.draw(); } }; this.el.addEventListener('pointerup', up); this.el.addEventListener('pointercancel', () => { this.on = 0; });
        this.el.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (k && o.key) { e.preventDefault(); o.key(...k); this.draw(); } }); }
      if (o.tap) this.el.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t) o.tap(t.dataset.t); }); }
    this.ro = new ResizeObserver(() => { if (this.el.clientWidth !== this.w) this.draw(); }); this.ro.observe(this.el); this.draw();
  }
  destroy() { this.ro.disconnect(); this.el.remove(); }
  set(o) { Object.assign(this.o, o); this.draw(); }
  px(x) { const [a, b] = this.o.x; return this.l + (x - a) / (b - a) * this.iw; } py(y) { const [a, b] = this.o.y; return this.t + (b - y) / (b - a) * this.ih; }
  ix(p) { const [a, b] = this.o.x; return a + (p - this.l) / this.iw * (b - a); } iy(p) { const [a, b] = this.o.y; return b - (p - this.t) / this.ih * (b - a); }
  draw() {
    const o = this.o, w = this.w = this.el.clientWidth || 340, h = this.h = o.h || Math.round(Math.min(o.max, this.cap, w * o.ratio)); const bare = o.bare; this.l = bare ? 8 : o.l || 34; this.t = o.yl ? 26 : 12; this.iw = Math.max(20, w - this.l - (o.r || 14)); this.ih = Math.max(20, h - this.t - (bare ? 8 : o.xl ? 40 : 26));
    let g = ''; const [x0, x1] = o.x, [y0, y1] = o.y, X = v => this.px(v).toFixed(1), Y = v => this.py(v).toFixed(1);
    const ax = clamp(0, x0, x1), ay = clamp(0, y0, y1);
    if (o.grid) { for (let v = Math.ceil(x0 / o.sx - 1e-9) * o.sx; v <= x1 + 1e-9; v += o.sx) g += `<path class="gr" d="M${X(v)} ${Y(y0)}V${Y(y1)}"/>`; for (let v = Math.ceil(y0 / o.sy - 1e-9) * o.sy; v <= y1 + 1e-9; v += o.sy) g += `<path class="gr" d="M${X(x0)} ${Y(v)}H${X(x1)}"/>`; }
    if (!bare) {
      const lx = o.lx || o.sx, ly = o.ly || o.sy;
      for (let v = Math.ceil(x0 / lx - 1e-9) * lx; v <= x1 + 1e-9; v += lx) if (Math.abs(v) > 1e-9 || y0 >= 0 || o.tb) g += `<text class="tk" x="${X(v)}" y="${(o.tb ? +Y(y0) : +Y(ay)) + 17}" text-anchor="middle">${o.fx ? o.fx(v) : num(v)}</text>`;
      for (let v = Math.ceil(y0 / ly - 1e-9) * ly; v <= y1 + 1e-9; v += ly) if (Math.abs(v) > 1e-9) g += `<text class="tk" x="${+X(ax) - 7}" y="${+Y(v) + 4.5}" text-anchor="end">${o.fy ? o.fy(v) : num(v)}</text>`;
      g += `<path class="ax" d="M${X(x0)} ${Y(ay)}H${X(x1)}M${X(ax)} ${Y(y0)}V${Y(y1)}"/>`;
      if (o.xl) g += `<text class="al" x="${X(x1)}" y="${h - 5}" text-anchor="end">${o.xl}</text>`; if (o.yl) g += `<text class="al" x="4" y="15">${o.yl}</text>`;
    }
    this.el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><clipPath id="${this.id}"><rect x="${this.l}" y="${this.t - 2}" width="${this.iw}" height="${this.ih + 4}"/></clipPath></defs>${g}${o.draw ? o.draw(this) : ''}</svg>`;
  }
  clip(s) { return `<g clip-path="url(#${this.id})">${s}</g>`; }
  path(f, a = this.o.x[0], b = this.o.x[1], n = 120) { let d = '', pen = 0; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (!isFinite(y)) { pen = 0; continue; } d += `${pen ? 'L' : 'M'}${this.px(x).toFixed(1)} ${clamp(this.py(y), -4e3, 4e3).toFixed(1)}`; pen = 1; } return d; }
  fn(f, c = 'c1', a, b, n) { return this.clip(`<path class="ln ${c}" d="${this.path(f, a, b, n)}"/>`); }
  poly(P, c = 'c1') { return `<path class="ln ${c}" d="M${P.map(q => this.px(q[0]).toFixed(1) + ' ' + this.py(q[1]).toFixed(1)).join('L')}"/>`; }
  area(f, a, b, c = 'a2', g = () => 0, n = 80) { if (b === a) return ''; let d = '', e = ''; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += `${i ? 'L' : 'M'}${this.px(x).toFixed(1)} ${this.py(f(x)).toFixed(1)}`; e = `L${this.px(x).toFixed(1)} ${this.py(g(x)).toFixed(1)}` + e; } return this.clip(`<path class="ar ${c}" d="${d}${e}Z"/>`); }
  rect(x0, x1, y0, y1, c = 'a2', at = '') { const a = this.px(Math.min(x0, x1)), b = this.px(Math.max(x0, x1)), t = this.py(Math.max(y0, y1)), u = this.py(Math.min(y0, y1)); return `<rect class="ar ${c}" x="${a.toFixed(1)}" y="${t.toFixed(1)}" width="${(b - a).toFixed(1)}" height="${Math.max(0, u - t).toFixed(1)}" ${at}/>`; }
  seg(x0, y0, x1, y1, c = 'c3') { return `<path class="ln ${c}" d="M${this.px(x0).toFixed(1)} ${this.py(y0).toFixed(1)}L${this.px(x1).toFixed(1)} ${this.py(y1).toFixed(1)}"/>`; }
  line(x, y, m, c = 'c3') { const [a, b] = this.o.x; return this.clip(this.seg(a, y + m * (a - x), b, y + m * (b - x), c)); }
  dot(x, y, c = 'd1', r = 9) { return `<circle class="dt ${c}" cx="${this.px(x).toFixed(1)}" cy="${this.py(y).toFixed(1)}" r="${r}"/>`; }
  txt(x, y, s, c = '', dx = 0, dy = 0, an = 'middle') { return `<text class="lb ${c}" x="${(this.px(x) + dx).toFixed(1)}" y="${(this.py(y) + dy).toFixed(1)}" text-anchor="${an}">${s}</text>`; }
  /* 小滑坐在車上，車子的底就是切線的方向；看螢幕上的角度，所以兩軸比例不同也會貼著線 */
  cart(x, y, m, s = 1) { const a = Math.atan2(this.py(y + m) - this.py(y), this.px(x + 1) - this.px(x)) * 180 / Math.PI; return `<g transform="translate(${this.px(x).toFixed(1)} ${this.py(y).toFixed(1)}) rotate(${a.toFixed(1)}) scale(${s})">${CF.cartArt}</g>`; }
};
CF.slope = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
}
