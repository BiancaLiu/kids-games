/* 【house/xmas.js】聖誕大房子：擺設模型和氣氛 */
/* ===== 聖誕大房子：立體聖誕擺設和房間氣氛 ===== */
let XM = false;
const XHANG = new Set(['stocking', 'jbell', 'xwreath', 'snowflake', 'mittens', 'xbow']);
const xc = (p, r, f, o = '') => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${f}" ${o}/>`;
const XBULB = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab'];
function xStar(cx, cy, r, f, o = '') { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${f}" stroke="#e0a800" stroke-width="1" ${o}/>`; }
function xStock(ox, oy, c = '#d32f2f') { return `<path d="M${ox - 6} ${oy}h12v18q0 9-9 9h-9q-6 0-4-6q2-4 6-4h4z" fill="${c}" stroke="rgba(80,0,0,.4)"/><rect x="${ox - 8}" y="${oy - 6}" width="16" height="7" rx="3" fill="#fff"/><circle cx="${ox}" cy="${oy + 10}" r="2" fill="#ffd740"/>`; }
function xBells(ox, oy) { const bell = (x, y, r) => `<path d="M${x - 7} ${y}q0-13 7-13q7 0 7 13l3 3h-20z" fill="#ffc107" stroke="#c79100" transform="rotate(${r} ${x} ${y - 6})"/><circle cx="${x}" cy="${y + 5}" r="2.4" fill="#c79100" transform="rotate(${r} ${x} ${y - 6})"/>`; return `<path d="M${ox - 9} ${oy - 18}l-8 -5l2 8zM${ox + 9} ${oy - 18}l8 -5l-2 8z" fill="#2e7d32"/>` + bell(ox - 6, oy, 12) + bell(ox + 6, oy, -12) + `<circle cx="${ox - 4}" cy="${oy - 19}" r="5" fill="#d32f2f"/><circle cx="${ox + 4}" cy="${oy - 19}" r="5" fill="#d32f2f"/><circle cx="${ox}" cy="${oy - 18}" r="3" fill="#b71c1c"/>`; }
function xWreath(ox, oy, r = 15) { let s = `<circle cx="${ox}" cy="${oy}" r="${r}" fill="none" stroke="#1b5e20" stroke-width="${r * .62}"/><circle cx="${ox}" cy="${oy}" r="${r}" fill="none" stroke="#43a047" stroke-width="${r * .3}" stroke-dasharray="3 4"/>`; for (let i = 0; i < 7; i++) { const a = i * 0.9; s += `<circle cx="${(ox + r * Math.cos(a)).toFixed(1)}" cy="${(oy + r * Math.sin(a)).toFixed(1)}" r="2.2" fill="${i % 2 ? '#ffd740' : '#e53935'}"/>`; } return s + `<path d="M${ox} ${oy + r}l-8 -5v10zM${ox} ${oy + r}l8 -5v10z" fill="#d32f2f"/><path d="M${ox - 2} ${oy + r}l-4 10M${ox + 2} ${oy + r}l4 10" stroke="#d32f2f" stroke-width="3"/>`; }
function xFlake(ox, oy, r = 10) { let s = ''; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x2 = ox + r * Math.cos(a), y2 = oy + r * Math.sin(a); s += `<line x1="${ox}" y1="${oy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="1.6" fill="#fff"/>`; } return `<g stroke="#fff" stroke-width="2.4" stroke-linecap="round" style="filter:drop-shadow(0 0 2px #7fc8ff)">${s}</g>`; }
// 掛在牆上的位置（沒有靠牆就回傳 null）
const xWallPt = (x, y, z) => y === 0 ? P(x + .5, 0, z) : x === 0 ? P(0, y + .5, z) : null;
function xHung(id, x, y, inf, sh, em, B) {
  const w = xWallPt(x, y, 78);
  if (w) {
    const top = xWallPt(x, y, 112), str = id === 'snowflake' || id === 'xbow' ? `<line x1="${top[0]}" y1="${top[1]}" x2="${w[0]}" y2="${w[1] - 12}" stroke="#c9a227" stroke-width="1.5"/>` : '';
    if (id === 'stocking') return xStock(w[0], w[1] - 8) + `<circle cx="${w[0]}" cy="${w[1] - 16}" r="2.5" fill="#8d6e63"/>`;
    if (id === 'jbell') return xBells(w[0], w[1]);
    if (id === 'xwreath') return xWreath(w[0], w[1] - 6, 17);
    if (id === 'snowflake') return str + xFlake(w[0], w[1], 12);
    return str + `<text x="${w[0]}" y="${w[1] + 8}" font-size="28" text-anchor="middle">${inf.e}</text>`;
  }
  // 不靠牆：放在小木架上
  const p = P(x + .5, y + .5, 64);
  const stand = sh(.24) + B(.4, .6, .4, .6, 0, 4, '#8d6e63') + B(.47, .53, .47, .53, 4, 66, '#a1887f') + B(.3, .7, .47, .53, 62, 66, '#a1887f');
  if (id === 'stocking') return stand + xStock(p[0] + 6, p[1] + 6);
  if (id === 'jbell') return stand + xBells(p[0], p[1] + 16);
  if (id === 'xwreath') return stand + xWreath(p[0], p[1] + 14, 15);
  if (id === 'snowflake') return stand + xFlake(p[0], p[1] + 16, 12);
  return stand + `<text x="${p[0]}" y="${p[1] + 26}" font-size="26" text-anchor="middle">${inf.e}</text>`;
}
function xGift(B, a, b, c, d, z0, z1, col, rib) { const mx = (a + b) / 2, my = (c + d) / 2; return B(a, b, c, d, z0, z1, col) + B(mx - .03, mx + .03, c - .005, d + .005, z0, z1 + .6, rib) + B(a - .005, b + .005, my - .03, my + .03, z0, z1 + .6, rib); }
const XGC = [['#e53935', '#ffd740'], ['#1e88e5', '#ffffff'], ['#43a047', '#e53935'], ['#8e24aa', '#ffd740'], ['#ffb300', '#c62828'], ['#ffffff', '#e53935']];
function xBow(p) { return `<path d="M${p[0]} ${p[1]}q-10 -9 -11 0q1 7 11 0zM${p[0]} ${p[1]}q10 -9 11 0q-1 7 -11 0z" fill="#fff59d" stroke="#c79100"/><circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#ffd740"/>`; }
// 全身的聖誕老公公（自己畫的）：cx 是中間，fy 是腳底，h 是整個人的高度
function xSanta(cx, fy, h) {
  const u = h / 100, X = v => (cx + v * u).toFixed(1), Y = v => (fy - v * u).toFixed(1), R = v => (v * u).toFixed(1);
  let s = `<g class="xsanta">`;
  s += `<rect x="${X(-15)}" y="${Y(11)}" width="${R(13)}" height="${R(11)}" rx="${R(4)}" fill="#212121"/><rect x="${X(2)}" y="${Y(11)}" width="${R(13)}" height="${R(11)}" rx="${R(4)}" fill="#212121"/>`;
  s += `<rect x="${X(-13)}" y="${Y(32)}" width="${R(11)}" height="${R(23)}" fill="#c62828"/><rect x="${X(2)}" y="${Y(32)}" width="${R(11)}" height="${R(23)}" fill="#c62828"/>`;
  s += `<rect x="${X(-14)}" y="${Y(13)}" width="${R(12)}" height="${R(4)}" rx="${R(2)}" fill="#fafafa"/><rect x="${X(2)}" y="${Y(13)}" width="${R(12)}" height="${R(4)}" rx="${R(2)}" fill="#fafafa"/>`;
  s += `<path d="M${X(-15)} ${Y(68)}Q${X(0)} ${Y(73)} ${X(15)} ${Y(68)}L${X(21)} ${Y(30)}Q${X(0)} ${Y(26)} ${X(-21)} ${Y(30)}Z" fill="#e53935"/>`;
  s += `<path d="M${X(-21)} ${Y(30)}Q${X(0)} ${Y(26)} ${X(21)} ${Y(30)}L${X(21)} ${Y(36)}Q${X(0)} ${Y(32)} ${X(-21)} ${Y(36)}Z" fill="#fafafa"/><rect x="${X(-3)}" y="${Y(66)}" width="${R(6)}" height="${R(32)}" fill="#fafafa"/>`;
  s += `<rect x="${X(-19)}" y="${Y(50)}" width="${R(38)}" height="${R(6)}" fill="#212121"/><rect x="${X(-5)}" y="${Y(51)}" width="${R(10)}" height="${R(8)}" rx="${R(1)}" fill="none" stroke="#ffd740" stroke-width="${R(2)}"/>`;
  s += `<path d="M${X(-15)} ${Y(66)}Q${X(-27)} ${Y(56)} ${X(-24)} ${Y(42)}" fill="none" stroke="#e53935" stroke-width="${R(9)}" stroke-linecap="round"/><path d="M${X(15)} ${Y(66)}Q${X(27)} ${Y(56)} ${X(24)} ${Y(42)}" fill="none" stroke="#e53935" stroke-width="${R(9)}" stroke-linecap="round"/>`;
  s += `<rect x="${X(-29)}" y="${Y(44)}" width="${R(10)}" height="${R(4)}" rx="${R(2)}" fill="#fafafa"/><rect x="${X(19)}" y="${Y(44)}" width="${R(10)}" height="${R(4)}" rx="${R(2)}" fill="#fafafa"/>`;
  s += `<circle cx="${X(-24)}" cy="${Y(37)}" r="${R(5)}" fill="#212121"/><circle cx="${X(24)}" cy="${Y(37)}" r="${R(5)}" fill="#212121"/>`;
  s += `<circle cx="${X(0)}" cy="${Y(80)}" r="${R(12)}" fill="#ffcc9e"/>`;
  s += `<path d="M${X(-12)} ${Y(80)}Q${X(-14)} ${Y(60)} ${X(0)} ${Y(56)}Q${X(14)} ${Y(60)} ${X(12)} ${Y(80)}Q${X(6)} ${Y(74)} ${X(0)} ${Y(76)}Q${X(-6)} ${Y(74)} ${X(-12)} ${Y(80)}Z" fill="#fafafa" stroke="#e0e0e0" stroke-width="${R(.6)}"/>`;
  s += `<path d="M${X(0)} ${Y(77)}q${R(-4)} ${R(-3)} ${R(-8)} ${R(1)}M${X(0)} ${Y(77)}q${R(4)} ${R(-3)} ${R(8)} ${R(1)}" stroke="#eeeeee" stroke-width="${R(3)}" fill="none" stroke-linecap="round"/><circle cx="${X(0)}" cy="${Y(79)}" r="${R(2.4)}" fill="#ef8a80"/>`;
  s += `<circle cx="${X(-4.5)}" cy="${Y(83)}" r="${R(1.6)}" fill="#3e2723"/><circle cx="${X(4.5)}" cy="${Y(83)}" r="${R(1.6)}" fill="#3e2723"/><circle cx="${X(-8)}" cy="${Y(79)}" r="${R(2.2)}" fill="#ffab91" opacity=".7"/><circle cx="${X(8)}" cy="${Y(79)}" r="${R(2.2)}" fill="#ffab91" opacity=".7"/>`;
  s += `<path d="M${X(-13)} ${Y(88)}Q${X(-6)} ${Y(104)} ${X(10)} ${Y(103)}L${X(18)} ${Y(94)}Q${X(8)} ${Y(96)} ${X(13)} ${Y(88)}Z" fill="#e53935"/><circle cx="${X(18)}" cy="${Y(94)}" r="${R(4)}" fill="#fafafa"/>`;
  s += `<rect x="${X(-14)}" y="${Y(91)}" width="${R(28)}" height="${R(6)}" rx="${R(3)}" fill="#fafafa"/>`;
  return s + `</g>`;
}
const xSantaSvg = (w, h) => `<svg viewBox="0 0 60 110" width="${w}" height="${h}" aria-hidden="true" style="vertical-align:middle">${xSanta(30, 108, 104)}</svg>`;
const XMOD = {
  xtree: (B, sh, em, x, y) => {
    const c = P(x + .5, y + .5), cx = c[0], cy = c[1];
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${TW * .46}" ry="${TH * .46}" fill="#fff"/><ellipse cx="${cx}" cy="${cy}" rx="${TW * .41}" ry="${TH * .41}" fill="#c62828"/>` + B(.45, .55, .45, .55, 0, 16, '#6d4c41');
    const T = [[14, 64, 34], [44, 92, 28], [72, 118, 21], [98, 140, 14]];
    let k = 0;
    for (const [zb, zt, r] of T) {
      const yb = cy - zb, yt = cy - zt;
      s += `<path d="M${cx - r} ${yb}L${cx} ${yt}L${cx + r} ${yb}Q${cx} ${yb + r * .5} ${cx - r} ${yb}Z" fill="#1b5e20"/><path d="M${cx - r} ${yb}L${cx} ${yt}L${cx - r * .1} ${yb + r * .48}Q${cx - r * .7} ${yb + r * .3} ${cx - r} ${yb}Z" fill="#2e7d32"/>`;
      s += `<path d="M${cx - r * .8} ${yb - 3}Q${cx} ${yb + r * .35} ${cx + r * .85} ${yb - 6}" fill="none" stroke="#ffd740" stroke-width="2" stroke-dasharray="1 3" stroke-linecap="round"/>`;
      for (let i = 0; i < 4; i++) { const t = (i + .5) / 4, ox = cx - r * .8 + r * 1.6 * t, oy = yb - 2 + Math.sin(t * Math.PI) * r * .3 - (i % 2) * 8; s += `<circle class="twk" style="animation-delay:-${(k * .37) % 2}s" cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="${i % 2 ? 2.2 : 3.6}" fill="${XBULB[k % 5]}"/>`; k++; }
    }
    const tp = cy - 146;
    return s + `<circle class="twk slow" cx="${cx}" cy="${tp}" r="16" fill="rgba(255,236,130,.55)"/>` + xStar(cx, tp, 11, '#ffd740');
  },
  present: (B, sh, em, x, y) => { const [a, b] = XGC[(x * 3 + y * 5) % XGC.length], [c, d] = XGC[(x * 3 + y * 5 + 2) % XGC.length], [e, f] = XGC[(x + y * 2 + 4) % XGC.length];
    return sh(.34) + xGift(B, .1, .58, .12, .6, 0, 24, a, b) + xGift(B, .2, .48, .22, .5, 24, 38, e, f) + xBow(P(x + .34, y + .36, 39)) + xGift(B, .5, .9, .5, .9, 0, 17, c, d) + xBow(P(x + .7, y + .7, 18)); },
  snowman: (B, sh, em, x, y) => { const c = P(x + .5, y + .5), cx = c[0], cy = c[1];
    const ball = (z, r) => xc([cx, cy - z], r, '#fdfdfd', 'stroke="#cfd8dc"') + `<ellipse cx="${cx + r * .35}" cy="${cy - z + r * .2}" rx="${r * .55}" ry="${r * .7}" fill="#e3ecf3" opacity=".8"/>`;
    return sh(.32) + ball(16, 17) + ball(42, 13) + `<rect x="${cx - 12}" y="${cy - 54}" width="24" height="6" rx="3" fill="#e53935"/><rect x="${cx + 4}" y="${cy - 52}" width="6" height="14" rx="2" fill="#c62828"/>` + ball(62, 10)
      + xc([cx - 4, cy - 64], 1.6, '#263238') + xc([cx + 4, cy - 64], 1.6, '#263238') + `<path d="M${cx} ${cy - 61}l10 2l-10 2z" fill="#ff8f00"/>` + xc([cx, cy - 44], 1.8, '#263238') + xc([cx, cy - 37], 1.8, '#263238') + xc([cx, cy - 22], 2, '#263238')
      + `<rect x="${cx - 12}" y="${cy - 73}" width="24" height="4" rx="1" fill="#263238"/><rect x="${cx - 8}" y="${cy - 89}" width="16" height="17" rx="2" fill="#37474f"/><rect x="${cx - 8}" y="${cy - 78}" width="16" height="3" fill="#e53935"/>`; },
  fireplace: (B, sh, em, x, y) => {
    const br = '#b5523b', F = (a, b, c, d) => poly([P(x + a, y + .52, c), P(x + b, y + .52, c), P(x + b, y + .52, d), P(x + a, y + .52, d)], '#2b1a12');
    let s = `<ellipse class="twk slow" cx="${P(x + .5, y + 1.05)[0]}" cy="${P(x + .5, y + 1.05)[1]}" rx="${TW * .9}" ry="${TH * .9}" fill="rgba(255,152,0,.28)"/>` + B(-.25, 1.25, .02, .52, 0, 76, br, { l: '#c0634b', r: '#93402d', t: '#a9483a' });
    for (let z = 10; z < 76; z += 11) { const a = P(x - .25, y + .52, z), b = P(x + 1.25, y + .52, z); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(255,230,210,.45)" stroke-width="1"/>`; }
    s += F(.05, .95, 0, 52);
    const f0 = P(x + .5, y + .52, 0), fs = 1.5;
    s += `<rect x="${f0[0] - 12}" y="${f0[1] - 7}" width="24" height="5" rx="2" fill="#5d4037" transform="rotate(-8 ${f0[0]} ${f0[1]})"/><g transform="translate(${f0[0]} ${f0[1]}) scale(1.15) translate(${-f0[0]} ${-f0[1]})"><g class="flk"><path d="M${f0[0] - 12} ${f0[1] - 6}q-2 -16 6 -24q0 10 5 12q2 -14 8 -20q2 14 6 18q4 -6 2 -12q8 8 4 26z" fill="#ff9800"/><path d="M${f0[0] - 6} ${f0[1] - 6}q0 -10 5 -14q1 6 4 6q2 -6 4 -8q4 8 1 16z" fill="#ffeb3b"/></g></g>`;
    s += B(-.32, 1.32, 0, .62, 76, 84, '#f5f5f5', { l: '#e0e0e0', r: '#bdbdbd' });
    const g0 = P(x - .32, y + .62, 80), g1 = P(x + 1.32, y + .62, 80);
    s += `<path d="M${g0[0]} ${g0[1]}Q${(g0[0] + g1[0]) / 2} ${(g0[1] + g1[1]) / 2 + 12} ${g1[0]} ${g1[1]}" fill="none" stroke="#1e6b34" stroke-width="6" stroke-linecap="round"/>`;
    for (let i = 1; i < 6; i++) { const t = i / 6, px = g0[0] + (g1[0] - g0[0]) * t, py = g0[1] + (g1[1] - g0[1]) * t + Math.sin(t * Math.PI) * 6; s += `<circle class="twk" style="animation-delay:-${i * .4}s" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.6" fill="${XBULB[i % 5]}"/>`; }
    [-.05, .5, 1.05].forEach((t, i) => { const q = P(x + t, y + .62, 74); s += xStock(q[0], q[1] + 8, ['#d32f2f', '#2e7d32', '#1565c0'][i]); });
    const cdl = P(x - .1, y + .3, 84), cdr = P(x + 1.1, y + .3, 84);
    return s + [cdl, cdr].map(q => `<rect x="${q[0] - 2.5}" y="${q[1] - 16}" width="5" height="16" fill="#fff" stroke="#e53935"/><ellipse class="twk" cx="${q[0]}" cy="${q[1] - 20}" rx="2.5" ry="4" fill="#ffca28"/>`).join('');
  },
  xcandle: (B, sh, em, x, y) => { const c = P(x + .5, y + .5);
    let s = sh(.3) + B(.25, .75, .25, .75, 0, 26, '#8d6e63', { t: '#a1887f' }) + `<ellipse cx="${P(x + .5, y + .5, 27)[0]}" cy="${P(x + .5, y + .5, 27)[1]}" rx="18" ry="8" fill="#2e7d32"/>`;
    [[.38, .5, 22, '#e53935'], [.5, .38, 30, '#fafafa'], [.62, .55, 18, '#e53935']].forEach(([a, b, h, col]) => { const q = P(x + a, y + b, 27); s += `<rect x="${q[0] - 3}" y="${q[1] - h}" width="6" height="${h}" rx="1" fill="${col}" stroke="rgba(0,0,0,.2)"/><circle class="twk slow" cx="${q[0]}" cy="${q[1] - h - 5}" r="9" fill="rgba(255,213,79,.35)"/><ellipse class="flk" cx="${q[0]}" cy="${q[1] - h - 5}" rx="2.6" ry="5" fill="#ffb300"/>`; });
    return s + xc(P(x + .32, y + .66, 28), 2.5, '#e53935') + xc(P(x + .7, y + .32, 28), 2.5, '#e53935'); },
  xstar: (B, sh, em, x, y) => { const q = P(x + .5, y + .5, 82); return sh(.24) + B(.36, .64, .36, .64, 0, 5, '#9e9e9e') + B(.47, .53, .47, .53, 5, 72, '#bdbdbd') + `<circle class="twk slow" cx="${q[0]}" cy="${q[1]}" r="22" fill="rgba(255,236,130,.5)"/>` + xStar(q[0], q[1], 14, '#ffd740'); },
  sled: (B, sh, em, x, y) => { const a = P(x + .1, y + .85, 0), b = P(x + .95, y + .85, 0), c2 = P(x + .1, y + .25, 0), d = P(x + .95, y + .25, 0);
    const run = (p, q) => `<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}q8 -2 6 -12" fill="none" stroke="#b0bec5" stroke-width="3" stroke-linecap="round"/>`;
    return sh(.4) + run(c2, d) + B(.2, .3, .3, .8, 0, 10, '#6d4c41') + B(.75, .85, .3, .8, 0, 10, '#6d4c41') + B(.1, .95, .25, .85, 10, 16, '#c62828', { t: '#e53935' }) + B(.1, .2, .25, .85, 16, 28, '#c62828') + run(a, b) + xGift(B, .45, .8, .35, .7, 16, 34, '#1e88e5', '#fff') + xBow(P(x + .62, y + .52, 35)); },
  ginghouse: (B, sh, em, x, y) => { let s = sh(.34) + B(.15, .85, .15, .85, 0, 6, '#eceff1', { t: '#ffffff' }) + B(.28, .72, .3, .7, 6, 30, '#b5651d', { l: '#c47a33', r: '#9c5518' });
    s += poly([P(x + .72, y + .3, 30), P(x + .72, y + .7, 30), P(x + .72, y + .5, 46)], '#9c5518', EDGE);
    s += poly([P(x + .24, y + .26, 30), P(x + .76, y + .26, 30), P(x + .76, y + .5, 48), P(x + .24, y + .5, 48)], '#fafafa', EDGE) + poly([P(x + .24, y + .5, 48), P(x + .76, y + .5, 48), P(x + .76, y + .74, 30), P(x + .24, y + .74, 30)], '#ffffff', EDGE);
    const dr = P(x + .5, y + .7, 0); s += `<rect x="${dr[0] - 4}" y="${dr[1] - 20}" width="8" height="12" rx="4" fill="#5d4037"/>`;
    [[.35, .62, '#e53935'], [.5, .58, '#43a047'], [.65, .62, '#ffd740'], [.42, .68, '#1e88e5'], [.58, .68, '#e53935']].forEach(([a, b, col]) => { s += xc(P(x + a, y + b, 40), 2.4, col); });
    const w = P(x + .72, y + .5, 18); return s + `<rect x="${w[0] - 4}" y="${w[1] - 4}" width="8" height="7" fill="#fff59d" stroke="#fff"/>` + `<path d="M${P(x + .28, y + .72, 6)[0]} ${P(x + .28, y + .72, 6)[1]}l3 6l3 -6l3 6l3 -6" stroke="#fff" stroke-width="2" fill="none"/>`; },
  xtrain: (B, sh, em, x, y) => { const c = P(x + .5, y + .5);
    let s = `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${TW * .44}" ry="${TH * .44}" fill="none" stroke="#795548" stroke-width="5" stroke-dasharray="2 4"/><ellipse cx="${c[0]}" cy="${c[1]}" rx="${TW * .44}" ry="${TH * .44}" fill="none" stroke="#9e9e9e" stroke-width="1.5"/>`;
    s += B(.62, .86, .55, .75, 0, 14, '#1e88e5') + B(.36, .6, .62, .82, 0, 14, '#43a047') + B(.08, .34, .66, .86, 0, 12, '#e53935') + B(.08, .2, .66, .86, 12, 24, '#e53935') + B(.26, .32, .72, .8, 12, 22, '#263238');
    const sm = P(x + .29, y + .76, 30); return s + `<circle class="twk slow" cx="${sm[0]}" cy="${sm[1]}" r="5" fill="#eceff1"/><circle class="twk slow" style="animation-delay:-.8s" cx="${sm[0] - 6}" cy="${sm[1] - 7}" r="4" fill="#eceff1"/>`; },
  xcookies: (B, sh, em, x, y) => { const t = P(x + .5, y + .5, 26); return sh(.28) + B(.46, .54, .46, .54, 0, 22, '#8d6e63') + B(.25, .75, .25, .75, 22, 26, '#a1887f', { t: '#bcaaa4' }) + `<ellipse cx="${t[0] - 6}" cy="${t[1]}" rx="13" ry="6" fill="#fff" stroke="#e0e0e0"/>` + xc([t[0] - 10, t[1] - 2], 4, '#c68642') + xc([t[0] - 3, t[1] - 1], 4, '#d2914f') + xc([t[0] - 6, t[1] - 5], 4, '#c68642') + `<rect x="${t[0] + 8}" y="${t[1] - 16}" width="8" height="15" rx="2" fill="#fff" stroke="#cfd8dc"/>` + `<text x="${t[0] + 2}" y="${t[1] - 18}" font-size="11">💌</text>`; },
  xfeast: (B, sh, em, x, y) => { let s = [[.12, .15], [.82, .15], [.12, .8], [.82, .8]].map(([a, b]) => B(a, a + .06, b, b + .06, 0, 30, '#6d4c41')).join('') + B(.05, .95, .08, .92, 30, 35, '#c62828', { t: '#d32f2f' }) + B(.38, .62, .08, .92, 35, 35.6, '#fff');
    const m = P(x + .5, y + .5, 36), pl = (q) => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="9" ry="4.5" fill="#fff" stroke="#e0e0e0"/>`;
    s += pl(P(x + .2, y + .25, 36)) + pl(P(x + .8, y + .75, 36)) + pl(P(x + .2, y + .75, 36)) + pl(P(x + .8, y + .25, 36));
    s += `<ellipse cx="${m[0]}" cy="${m[1]}" rx="17" ry="8" fill="#eceff1" stroke="#bdbdbd"/>`;
    s += (x + y) % 2 ? `<ellipse cx="${m[0]}" cy="${m[1] - 6}" rx="13" ry="9" fill="#bf7a30"/><ellipse cx="${m[0] - 3}" cy="${m[1] - 9}" rx="6" ry="3" fill="#d9a05b"/><path d="M${m[0] + 10} ${m[1] - 8}l7 -5M${m[0] - 10} ${m[1] - 8}l-7 -5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
      : `<rect x="${m[0] - 11}" y="${m[1] - 16}" width="22" height="14" rx="3" fill="#6d4c41"/><path d="M${m[0] - 11} ${m[1] - 14}q5 5 11 0q6 5 11 0v-2h-22z" fill="#fff"/><circle cx="${m[0] - 4}" cy="${m[1] - 18}" r="2.4" fill="#e53935"/><circle cx="${m[0] + 4}" cy="${m[1] - 18}" r="2.4" fill="#e53935"/><path d="M${m[0]} ${m[1] - 19}l-3 -4h6z" fill="#2e7d32"/>`;
    const cd = P(x + .5, y + .2, 36); return s + `<rect x="${cd[0] - 2}" y="${cd[1] - 14}" width="4" height="14" fill="#fff"/><ellipse class="flk" cx="${cd[0]}" cy="${cd[1] - 17}" rx="2" ry="4" fill="#ffb300"/>`; },
  poinsettia: (B, sh, em, x, y) => { let s = sh(.28) + B(.32, .68, .32, .68, 0, 18, '#c62828', { t: '#8d4a2b' }) + B(.31, .69, .31, .69, 12, 15, '#ffd740'); const q = P(x + .5, y + .5, 30);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; s += `<ellipse cx="${(q[0] + 11 * Math.cos(a)).toFixed(1)}" cy="${(q[1] + 7 * Math.sin(a)).toFixed(1)}" rx="10" ry="4.5" fill="#2e7d32" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(q[0] + 11 * Math.cos(a)).toFixed(1)} ${(q[1] + 7 * Math.sin(a)).toFixed(1)})"/>`; }
    for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7, cx = q[0] + 8 * Math.cos(a), cy = q[1] - 4 + 5 * Math.sin(a); s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="8" ry="3.6" fill="${i % 2 ? '#e53935' : '#d32f2f'}" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`; }
    return s + xc([q[0], q[1] - 4], 2.2, '#ffd740') + xc([q[0] + 3, q[1] - 3], 1.6, '#ffd740') + xc([q[0] - 3, q[1] - 2], 1.6, '#ffd740'); },
  xcake: (B, sh, em, x, y) => { const q = P(x + .5, y + .5, 22); return sh(.26) + B(.4, .6, .4, .6, 0, 18, '#e0e0e0') + B(.25, .75, .25, .75, 18, 21, '#fafafa') + `<rect x="${q[0] - 12}" y="${q[1] - 14}" width="24" height="14" rx="4" fill="#fff8e1" stroke="#e0c9a6"/><path d="M${q[0] - 12} ${q[1] - 10}h24" stroke="#e53935" stroke-width="3"/>` + xc([q[0] - 4, q[1] - 16], 2.5, '#e53935') + xc([q[0] + 4, q[1] - 16], 2.5, '#e53935') + `<path d="M${q[0]} ${q[1] - 17}l-4 -5h8z" fill="#2e7d32"/>`; },
  santadoll: (B, sh, em, x, y) => { const c = P(x + .5, y + .5); return sh(.3) + xSanta(c[0], c[1] + 4, 72); },
  fig_santa: (B, sh, em, x, y) => { const c = P(x + .5, y + .5); return sh(.26) + B(.32, .68, .32, .68, 0, 8, '#8d6e63', { t: '#a1887f' }) + xSanta(c[0], c[1] - 6, 54); },
  reindeer: (B, sh, em) => sh(.3) + em('🦌', 0, 50),
};
// 聖誕房裡的家具換成紅綠色
const XRE = { sofa: [['#5b8def', '#b71c1c'], ['#8fb3f5', '#e53935']], chair: [['#e5533d', '#2e7d32']], rug: [['#e57373', '#1b5e20'], ['#ffd54f', '#c62828'], ['#4fc3f7', '#ffffff']], bed: [['#ff8fab', '#c62828'], ['#f7f7fb', '#ffffff']] };
// 房間：燈串、花圈、窗外下雪、暖暖的光
function xRoomWalls(C, R, nWin) {
  let s = '<defs><radialGradient id="xmglow"><stop offset="0" stop-color="rgba(255,190,90,.55)"/><stop offset="1" stop-color="rgba(255,190,90,0)"/></radialGradient></defs>';
  // 牆下半部的紅色護牆板和白線
  s += poly([P(0, 0, 8), P(0, R, 8), P(0, R, 30), P(0, 0, 30)], 'rgba(198,40,40,.22)') + poly([P(0, 0, 8), P(C, 0, 8), P(C, 0, 30), P(0, 0, 30)], 'rgba(198,40,40,.18)');
  const ln = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#fff" stroke-width="3"/>`;
  s += ln(P(0, R, 31), P(0, 0, 31)) + ln(P(0, 0, 31), P(C, 0, 31));
  // 窗戶：夜空和下雪
  const wins = [];
  for (let i = 0; i < nWin; i++) { const c = C * (i + 1) / (nWin + 1); wins.push([P(c - .48, 0, 51), P(c + .48, 0, 51), P(c + .48, 0, 93), P(c - .48, 0, 93), P(c, 0, 72)]); }
  const lc = R * .3; wins.push([P(0, lc - .43, 51), P(0, lc + .43, 51), P(0, lc + .43, 93), P(0, lc - .43, 93), P(0, lc, 72)]);
  wins.forEach((q, i) => {
    s += `<clipPath id="xw${i}"><polygon points="${pts(q.slice(0, 4))}"/></clipPath><polygon points="${pts(q.slice(0, 4))}" fill="#1f2f5c"/><g clip-path="url(#xw${i})">`;
    for (let k = 0; k < 7; k++) { const fx = q[3][0] + (q[2][0] - q[3][0]) * ((k * 37 % 100) / 100), fy = q[3][1] + (q[2][1] - q[3][1]) * ((k * 37 % 100) / 100); s += `<circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="${1.4 + k % 2}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 ${-8 - k * 4};${(k % 3) - 1} ${48 - k * 4}" dur="${3 + k % 3}s" repeatCount="indefinite"/></circle>`; }
    s += `<polygon points="${pts([q[0], q[1], [q[1][0], q[1][1] - 7], [q[0][0], q[0][1] - 9]])}" fill="#f5f9ff"/></g>`;
    s += xWreath(q[4][0], q[4][1] - 2, 9);
  });
  // 牆頂的燈串
  const A = [], step = .75;
  for (let t = R; t > 0.01; t -= step) A.push([0, t]); A.push([0, 0]); for (let t = step; t <= C + .01; t += step) A.push([t, 0]);
  let d = '', bulbs = '', k = 0;
  for (let i = 0; i < A.length; i++) { const p = P(A[i][0], A[i][1], WHT - 6); if (!i) { d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`; continue; }
    const m = P((A[i][0] + A[i - 1][0]) / 2, (A[i][1] + A[i - 1][1]) / 2, WHT - 22); d += `Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    const bm = P((A[i][0] + A[i - 1][0]) / 2, (A[i][1] + A[i - 1][1]) / 2, WHT - 14); bulbs += `<circle class="twk" style="animation-delay:-${(k * .53) % 2.4}s" cx="${bm[0].toFixed(1)}" cy="${(bm[1] + 3).toFixed(1)}" r="4" fill="${XBULB[k % 5]}"/>`; k++;
    if (i % 3 === 0) bulbs += `<path d="M${p[0]} ${p[1] + 2}l-6 -4v8zM${p[0]} ${p[1] + 2}l6 -4v8z" fill="#d32f2f"/>`; }
  s += `<path d="${d}" fill="none" stroke="#1e6b34" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#43a047" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>` + bulbs;
  return s;
}
function xGlows(list) { return list.filter(o => ['s:xtree', 's:fireplace', 's:xcandle', 's:xstar'].includes(o.it.k)).map(o => { const p = P(o.it.x + .5, o.it.y + .5); return `<ellipse class="twk slow" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${TW * 1.5}" ry="${TH * 1.5}" fill="url(#xmglow)"/>`; }).join(''); }
