/* 【house/room.js】房子裡面：立體房間的畫法、家具模型 */
const NOSOR = new Set(['hibiscus','pushpin','sc_sanitizer','sc_dustpan','sc_dodgeball']);
let RH = null, RF = 0, palTab = 'f', sel = null, mode = 'deco', kidPos = { x: 0, y: 0 }, walking = 0;
const onF = it => (it.f || 0) === RF;
const isStairs = (h, x, y) => HOUSE[h.size].floors > 1 && x === HOUSE[h.size].cols - 1 && y === 0;
function placedCounts() { const n = {}; for (const h of world().houses) for (const it of h.items) n[it.k] = (n[it.k] || 0) + 1; return n; }
function itemInfo(k) {
  const t = k[0], id = k.slice(2); let f;
  if (t === 'f') { f = find(FURN, id) || find(LEGACY, id); return f && { e: f[1], n: f[2], en: EN[id], sor: id }; }
  if (t === 't') { f = find(TREASURES, id); return f && { e: f[1], n: f[2], en: EN[id], sor: id }; }
  if (t === 'c') { f = find(CROPS, id); return f && { e: f[1], ico: CROP_ICO[id], n: f[2], en: EN[id], sor: (typeof HARV !== 'undefined' && HARV[id]) || id }; }
  if (t === 'g') { f = find(PRODUCTS, id); return f && { e: f[1], ico: seaIco(id), n: f[2], en: EN[id], sor: id }; }
  if (t === 'd') { f = find(RECIPES, id); return f && { e: f[1], n: f[2], en: f[3], sor: id }; }
  if (t === 'p') { const a = world().animals.find(x => x.id === id), A = a && find(ANIMALS, a.k); return A && { e: A[1], n: A[2], en: A[7], sor: A[0], happy: a.joy && Date.now() - a.joy < JOY_MS }; }
  if (t === 's') { f = THINGS.find(x => x[0] === id); return f && { e: f[1], n: f[2], en: f[3], sor: id }; }
  if (t === 'a') { const a = arts().find(x => x.id === id); return { img: a ? a.img : null, e: '🖼️', n: '我的畫', en: 'My picture', sor: 'picture' }; }
}
function ownOf(k) {
  const t = k[0], id = k.slice(2), w = world();
  if (t === 't') return bag().tr[id] || 0;
  if (t === 'c') return w.basket[id] || 0;
  if (t === 'g') return w.pantry[id] || 0;
  if (t === 'd') return w.dishes[id] || 0;
  if (t === 'p') return w.animals.some(a => a.id === id) ? 1 : 0;
  if (t === 's') return w.things[id] || 0;
  return Infinity;
}
function enterHouse(i) {
  RH = i; RF = 0; mode = 'deco'; sel = null; walking++;
  $('townView').hidden = true; $('roomView').hidden = false; renderRoom(); window.scrollTo(0, 0);
}

/* --- 斜角立體房間（SVG）--- */
const TW = 64, TH = 32, WHT = 118, PAD = 18;
let G = { ox: 0, oy: 0 };
const P = (x, y, z = 0) => [G.ox + (x - y) * TW / 2, G.oy + (x + y) * TH / 2 - z];
const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const poly = (a, fill, extra = '') => `<polygon points="${pts(a)}" fill="${fill}" ${extra}/>`;
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16), m = v => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
  return '#' + ((1 << 24) | (m(n >> 16) << 16) | (m((n >> 8) & 255) << 8) | m(n & 255)).toString(16).slice(1);
}
const EDGE = 'stroke="rgba(70,40,15,.35)" stroke-width="1" stroke-linejoin="round"';
function box(x0, x1, y0, y1, z0, z1, c, o = {}) {
  return poly([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], o.l || shade(c, -.16), EDGE)
    + poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], o.r || shade(c, -.3), EDGE)
    + poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], o.t || c, EDGE);
}
const MODELS = {
  bed: B => B(.02, .1, .08, .92, 0, 46, '#a0683a') + B(.1, .95, .08, .92, 0, 14, '#b07a4a') + B(.12, .93, .1, .9, 14, 24, '#f7f7fb') + B(.14, .34, .2, .8, 24, 32, '#ffffff') + B(.4, .93, .1, .9, 24, 28, '#ff8fab'),
  sofa: B => B(.08, .3, .12, .88, 0, 44, '#5b8def') + B(.3, .92, .12, .28, 0, 30, '#5b8def') + B(.3, .92, .28, .72, 0, 20, '#8fb3f5') + B(.3, .92, .72, .88, 0, 30, '#5b8def'),
  table: B => [[.15, .15], [.78, .15], [.15, .78], [.78, .78]].map(([a, b]) => B(a, a + .07, b, b + .07, 0, 30, '#8a5a2b')).join('') + B(.1, .9, .1, .9, 30, 36, '#c98d55'),
  chair: B => [[.28, .28], [.66, .28], [.28, .66], [.66, .66]].map(([a, b]) => B(a, a + .06, b, b + .06, 0, 18, '#8a5a2b')).join('') + B(.25, .75, .25, .75, 18, 23, '#e5533d') + B(.25, .32, .25, .75, 23, 52, '#e5533d'),
  lamp: (B, sh) => sh(.22) + B(.38, .62, .38, .62, 0, 5, '#7a7a85') + B(.47, .53, .47, .53, 5, 52, '#a5a5b0') + B(.3, .7, .3, .7, 52, 72, '#ffd23f', { t: '#fff3b0' }),
  tv: B => B(.25, .7, .1, .9, 0, 24, '#6b4a2b') + B(.38, .48, .12, .88, 24, 66, '#2a2a33', { r: '#3b82c4' }),
  books: B => {
    let s = B(.12, .55, .06, .94, 0, 80, '#a0683a', { r: '#6b4423' }); const cs = ['#e5533d', '#3a7bd5', '#ffd23f', '#3cb44b', '#8e4ad8', '#ff8fab'];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const y0 = .12 + i * .16, z0 = 6 + r * 25, hgt = 15 + ((i + r) % 3) * 2; s += B(.5, .6, y0, y0 + .12, z0, z0 + hgt, cs[(i + r * 2) % cs.length]); }
    return s;
  },
  bath: (B, sh, em, x, y) => B(.05, .95, .15, .85, 0, 30, '#f4f8fc', { l: '#dfe8f2', r: '#c9d6e4' }) + poly([P(x + .14, y + .24, 30.5), P(x + .86, y + .24, 30.5), P(x + .86, y + .76, 30.5), P(x + .14, y + .76, 30.5)], '#8fd3ff') + em('🫧', 30, 20),
  rug: B => B(.04, .96, .04, .96, 0, 2, '#e57373') + B(.18, .82, .18, .82, 2, 3, '#ffd54f') + B(.34, .66, .34, .66, 3, 4, '#4fc3f7'),
  piano: B => B(.1, .5, .06, .94, 0, 58, '#2d2d36') + B(.5, .72, .08, .92, 0, 32, '#2d2d36') + B(.5, .72, .08, .92, 32, 35, '#fafafa', { r: '#dddddd' }) + B(.82, .98, .3, .7, 0, 16, '#2d2d36'),
  plant: (B, sh, em) => sh(.26) + B(.3, .7, .3, .7, 0, 20, '#c86b3c') + em('🌿', 18, 40),
  fish: (B, sh, em) => sh(.3) + em('🐠', 6, 26) + B(.2, .8, .2, .8, 0, 34, '#bfe9ff', { t: 'rgba(159,220,255,.55)', l: 'rgba(170,220,250,.45)', r: 'rgba(140,200,240,.5)' }),
};
