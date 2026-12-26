/* 【house/play.js】房子裡面：畫房間、佈置、走路、玩家具 */
function drawItem(it, inf) {
  const x = it.x, y = it.y, t = it.k[0], id = it.k.slice(2);
  const B = (a, b, c, d, z0, z1, col, o) => box(x + a, x + b, y + c, y + d, z0, z1, col, o);
  const sh = (r = .3) => { const p = P(x + .5, y + .5); return `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${TW * r}" ry="${TH * r}" fill="rgba(70,40,15,.2)"/>`; };
  const em = (e, z, size) => { const p = P(x + .5, y + .5, z); return `<text x="${p[0].toFixed(1)}" y="${(p[1] + size * .1).toFixed(1)}" font-size="${size}" text-anchor="middle">${e}</text>`; };
  if (t === 'f' && MODELS[id]) { const m = XM && XRE[id] && Object.fromEntries(XRE[id]); return MODELS[id](m ? (a, b, c, d, z0, z1, col, o) => B(a, b, c, d, z0, z1, m[col] || col, o) : B, sh, em, x, y); }
  if (t === 's' && XHANG.has(id)) return xHung(id, x, y, inf, sh, em, B);
  if (t === 's' && XMOD[id]) return XMOD[id](B, sh, em, x, y);
  if (t === 'a') {
    if (!inf.img) return sh() + em('🖼️', 0, 36);
    const pic = (o, X) => `<g transform="matrix(${X[0].toFixed(2)} ${X[1].toFixed(2)} 0 46 ${o[0].toFixed(1)} ${o[1].toFixed(1)})"><rect x="-.07" y="-.09" width="1.14" height="1.18" fill="#8a5a2b"/><image href="${esc(inf.img)}" x="0" y="0" width="1" height="1" preserveAspectRatio="none"/></g>`;
    if (y === 0) return pic(P(x + .12, 0, 100), [.76 * TW / 2, .76 * TH / 2]);
    if (x === 0) return pic(P(0, y + .88, 100), [.76 * TW / 2, -.76 * TH / 2]);
    const p = P(x + .5, y + .5);
    return sh(.26) + `<path d="M${p[0] - 14} ${p[1]}L${p[0] - 4} ${p[1] - 60}M${p[0] + 14} ${p[1]}L${p[0] + 4} ${p[1] - 60}" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>`
      + `<rect x="${p[0] - 27}" y="${p[1] - 76}" width="54" height="42" fill="#8a5a2b" rx="2"/><image href="${esc(inf.img)}" x="${p[0] - 23}" y="${p[1] - 72}" width="46" height="34" preserveAspectRatio="xMidYMid slice"/>`;
  }
  if (t === 't') return sh(.3) + B(.28, .72, .28, .72, 0, 14, '#efe4d0') + em(inf.e, 14, 34);
  if (t === 'c' || t === 'g') return sh(.3) + B(.24, .76, .24, .76, 0, 12, '#c79a5b', { t: '#d9b27a' }) + (inf.ico ? (() => { const q = P(x + .5, y + .5, 8); return `<svg x="${(q[0] - 15).toFixed(1)}" y="${(q[1] - 24).toFixed(1)}" width="30" height="30" viewBox="0 0 40 40">${inf.ico}</svg>`; })() : em(inf.e, 8, 30));
  if (t === 'd') return sh(.32) + B(.2, .8, .2, .8, 0, 18, '#fffaf3', { l: '#efe2d2', r: '#dccab5' }) + em(inf.e, 17, 32);
  if (t === 's') return sh(.3) + B(.26, .74, .26, .74, 0, 10, '#f3e3ff') + em(inf.e, 10, 32);
  if (t === 'p') return sh(.3) + em(inf.e, 0, 46) + (inf.happy ? em('💕', 46, 18) : '');
  return sh() + em(inf.e, 0, 40);
}
const isWallArt = (it, inf) => it.k[0] === 'a' && inf && inf.img && (it.x === 0 || it.y === 0);
const walkable = it => { if (it.k === 'f:rug') return true; if (it.k[0] === 's' && XHANG.has(it.k.slice(2)) && (it.x === 0 || it.y === 0)) return true; return it.k[0] === 'a' && (it.x === 0 || it.y === 0) && !!itemInfo(it.k).img; };
function renderRoom() {
  const w = world(), h = w.houses[RH]; if (!h) return; const H = HOUSE[h.size], C = H.cols, R = H.rows;
  G = { ox: R * TW / 2 + PAD, oy: WHT + PAD };
  const VW = (C + R) * TW / 2 + PAD * 2, VH = WHT + (C + R) * TH / 2 + PAD * 2 + 14, wall = h.wall, floor = h.floor;
  if (RF >= H.floors) RF = 0;
  XM = h.ready === 'xmas';
  if (H.floors > 1) { let moved = false; for (const it of h.items) if (it.x === C - 1 && it.y === 0) { const f = it.f || 0; const used = new Set(h.items.filter(o => (o.f || 0) === f).map(o => o.x + ',' + o.y)); outer: for (let y = R - 1; y >= 0; y--) for (let x = C - 1; x >= 0; x--) if (!(x === C - 1 && y === 0) && !used.has(x + ',' + y)) { it.x = x; it.y = y; moved = true; break outer; } } if (moved) saveWorld(w); }
  $('roomName').innerHTML = `My ${H.en.toLowerCase()} ・ Floor ${RF + 1} <span class="zh">我的${H.n}・${RF + 1} 樓</span>`;
  $('floorBtns').innerHTML = H.floors > 1 ? Array.from({ length: H.floors }, (_, i) => `<button data-floorto="${i}" aria-pressed="${i === RF}">Floor ${i + 1} <span class="zh">${i + 1} 樓</span></button>`).join('') : '';
  let s = `<svg viewBox="0 0 ${VW} ${VH}" id="roomSvg" style="width:${H.w}%;margin:0 auto" aria-label="Room. Tap the floor or things.">`;
  s += poly([P(0, R, 0), P(C, R, 0), P(C, R, -12), P(0, R, -12)], shade(floor, -.35)) + poly([P(C, 0, 0), P(C, R, 0), P(C, R, -12), P(C, 0, -12)], shade(floor, -.48));
  s += poly([P(0, 0, 0), P(0, R, 0), P(0, R, WHT), P(0, 0, WHT)], shade(wall, -.13)) + poly([P(0, 0, 0), P(C, 0, 0), P(C, 0, WHT), P(0, 0, WHT)], wall);
  s += poly([P(0, 0, 0), P(0, R, 0), P(0, R, 8), P(0, 0, 8)], shade(wall, -.42)) + poly([P(0, 0, 0), P(C, 0, 0), P(C, 0, 8), P(0, 0, 8)], shade(wall, -.34));
  const winR = (a, b, z0, z1) => poly([P(a, 0, z0), P(b, 0, z0), P(b, 0, z1), P(a, 0, z1)], '#fff', EDGE) + poly([P(a + .07, 0, z0 + 5), P(b - .07, 0, z0 + 5), P(b - .07, 0, z1 - 5), P(a + .07, 0, z1 - 5)], '#bfe6ff') + `<line x1="${P((a + b) / 2, 0, z0 + 5)[0]}" y1="${P((a + b) / 2, 0, z0 + 5)[1]}" x2="${P((a + b) / 2, 0, z1 - 5)[0]}" y2="${P((a + b) / 2, 0, z1 - 5)[1]}" stroke="#fff" stroke-width="3"/>`;
  const winL = (a, b, z0, z1) => poly([P(0, a, z0), P(0, b, z0), P(0, b, z1), P(0, a, z1)], '#f3f3f3', EDGE) + poly([P(0, a + .07, z0 + 5), P(0, b - .07, z0 + 5), P(0, b - .07, z1 - 5), P(0, a + .07, z1 - 5)], '#a9dbfb');
  for (let i = 0; i < h.size; i++) { const c = C * (i + 1) / (h.size + 1); s += winR(c - .55, c + .55, 46, 98); }
  s += winL(R * .3 - .5, R * .3 + .5, 46, 98);
  if (XM) s += xRoomWalls(C, R, h.size);
  if (!RF) s += poly([P(0, R - 1.3, 0), P(0, R - .35, 0), P(0, R - .35, 84), P(0, R - 1.3, 84)], '#8a5a2b', EDGE) + `<circle cx="${P(0, R - .5, 40)[0]}" cy="${P(0, R - .5, 40)[1]}" r="3" fill="#ffd23f"/>`;
  s += `<polyline points="${pts([P(0, R, WHT), P(0, 0, WHT), P(C, 0, WHT)])}" fill="none" stroke="${shade(wall, -.45)}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><line x1="${P(0, 0)[0]}" y1="${P(0, 0)[1]}" x2="${P(0, 0, WHT)[0]}" y2="${P(0, 0, WHT)[1]}" stroke="${shade(wall, -.3)}" stroke-width="2"/>`;
  for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) s += `<polygon class="tile" data-x="${x}" data-y="${y}" points="${pts([P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)])}" fill="${(x + y) % 2 ? floor : shade(floor, -.07)}" stroke="rgba(70,40,15,.1)"/>`;
  const list = h.items.filter(it => onF(it) && it.x < C && it.y < R).map(it => ({ it, inf: itemInfo(it.k) })).filter(o => o.inf);
  if (XM) s += xGlows(list);
  for (const o of list.filter(o => isWallArt(o.it, o.inf))) s += `<g class="it" data-i="${h.items.indexOf(o.it)}" data-x="${o.it.x}" data-y="${o.it.y}" data-d="-1">${drawItem(o.it, o.inf)}</g>`;
  const flat = list.filter(o => o.it.k === 'f:rug'), rest = list.filter(o => !isWallArt(o.it, o.inf) && o.it.k !== 'f:rug').sort((a, b) => (a.it.x + a.it.y) - (b.it.x + b.it.y) || a.it.x - b.it.x);
  for (const o of flat) s += `<g class="it" data-i="${h.items.indexOf(o.it)}" data-x="${o.it.x}" data-y="${o.it.y}" data-d="-1">${drawItem(o.it, o.inf)}</g>`;
  if (H.floors > 1) rest.push({ stairs: true, it: { x: C - 1, y: 0 } }), rest.sort((a, b) => (a.it.x + a.it.y) - (b.it.x + b.it.y) || a.it.x - b.it.x);
  for (const o of rest) s += o.stairs ? `<g class="it" data-stairs="1" data-x="${C - 1}" data-y="0" data-d="${C - 1}">${drawStairs(C - 1, H.floors)}</g>` : `<g class="it" data-i="${h.items.indexOf(o.it)}" data-x="${o.it.x}" data-y="${o.it.y}" data-d="${o.it.x + o.it.y}">${litGlow(o.it)}${drawItem(o.it, o.inf)}</g>`;
  if (mode === 'visit') {
    if (kidPos.x >= C || kidPos.y >= R || blockedAt(h, kidPos.x, kidPos.y)) kidPos = freeStart(h, C, R);
    const p = P(kidPos.x + .5, kidPos.y + .5);
    s += `<g id="kidG" style="transform:translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)"><ellipse rx="15" ry="7" fill="rgba(70,40,15,.24)"/><text class="kt" y="5" font-size="46" text-anchor="middle">🧒</text></g>`;
  }
  $('room').innerHTML = s + '</svg>';
  $('room').classList.toggle('decoing', mode === 'deco'); $('room').classList.toggle('xm', XM);
  if (mode === 'deco') dragify($('roomSvg'), '.it[data-i]', houseDrop);
  if (mode === 'visit') sortKid();
  $('modeDeco').className = 'btn small' + (mode === 'deco' ? '' : ' ghost'); $('modeVisit').className = 'btn small' + (mode === 'visit' ? '' : ' ghost');
  $('decoBar').hidden = mode !== 'deco';
  { const [te, tz] = mode === 'visit' ? ['Tap the floor to walk. Tap furniture to use it and hear an English sentence.', '點地板走過去；點家具，小朋友會走過去用它，還會說英文句子'] : sel === 'rm' ? ['Tap the thing to take away.', '點要拿走的東西'] : sel ? ['Tap the floor to put it there.', '點地板把它放上去'] : ['Hold and drag things to move them. Pick something below, then tap the floor to add it.', '按住房間裡的東西拖一拖可以換位置；從下面選一樣東西再點地板可以擺新的']; $('roomTip').innerHTML = esc(te) + `<span class="zb">${tz}</span>`; }
  renderPal();
  $('wallSw').innerHTML = WALLS.map(c => `<button class="sw" style="background:${c}" data-wall="${c}" aria-pressed="${c === h.wall}" aria-label="Wall color"></button>`).join('');
  $('floorSw').innerHTML = FLOORS.map(c => `<button class="sw" style="background:${c}" data-floor="${c}" aria-pressed="${c === h.floor}" aria-label="Floor color"></button>`).join('');
}
function blockedAt(h, x, y) { return h.items.some(it => onF(it) && it.x === x && it.y === y && !walkable(it)); }
function drawStairs(x, n) {
  let s = ''; const up = RF < n - 1;
  for (let k = 4; k >= 0; k--) s += box(x + .08, x + .92, 1 - (k + 1) * .2, 1 - k * .2, 0, (k + 1) * 20, '#c98d55', { t: '#e0aa70' });
  const a = P(x + .92, .9, 30), b = P(x + .92, .1, 112);
  s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/>`;
  const t = P(x + .5, .5, 112); s += `<text x="${t[0]}" y="${t[1]}" font-size="22" text-anchor="middle">${up ? '⬆️' : '⬇️'}</text>`;
  return s;
}
function goFloor(n) { const w = world(), h = w.houses[RH]; RF = n; S.ok(); toast(`Floor ${n + 1}|到 ${n + 1} 樓了`); if (mode === 'visit') kidPos = { x: HOUSE[h.size].cols - 1, y: 0 }; walking++; renderRoom(); }
$('floorBtns').onclick = e => { const b = e.target.closest('[data-floorto]'); if (b && +b.dataset.floorto !== RF) goFloor(+b.dataset.floorto); };
function freeStart(h, C, R) {
  const tries = [[0, R - 1], [1, R - 1], [0, R - 2], [1, R - 2]]; for (const [x, y] of tries) if (x < C && y >= 0 && !blockedAt(h, x, y)) return { x, y };
  for (let y = R - 1; y >= 0; y--) for (let x = 0; x < C; x++) if (!blockedAt(h, x, y)) return { x, y };
  return { x: 0, y: R - 1 };
}
function sortKid() {
  const g = $('kidG'); if (!g) return; const svg = g.parentNode, d = kidPos.x + kidPos.y;
  const after = [...svg.querySelectorAll('.it')].find(e => +e.dataset.d > d || (+e.dataset.d === d && +e.dataset.x > kidPos.x));
  if (after) { if (g.nextSibling !== after) svg.insertBefore(g, after); } else if (svg.lastChild !== g) svg.appendChild(g);
  void getComputedStyle(g).transform;
}
function route(h, C, R, from, goals) {
  const key = (x, y) => x + ',' + y, prev = { [key(from.x, from.y)]: null }, q = [from], goal = new Set(goals.map(g => key(g.x, g.y)));
  while (q.length) {
    const c = q.shift(); if (goal.has(key(c.x, c.y))) { const path = []; let k = key(c.x, c.y); while (prev[k]) { const [x, y] = k.split(',').map(Number); path.unshift({ x, y }); k = prev[k]; } return path; }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = c.x + dx, ny = c.y + dy, k = key(nx, ny); if (nx < 0 || ny < 0 || nx >= C || ny >= R || k in prev || blockedAt(h, nx, ny)) continue; prev[k] = key(c.x, c.y); q.push({ x: nx, y: ny }); }
  }
  return null;
}
function walk(path, done) {
  const my = ++walking; let i = 0;
  const step = () => {
    if (my !== walking) return; const g = $('kidG'); if (!g) return;
    sortKid(); if (i >= path.length) { done && done(); return; }
    kidPos = path[i++]; const p = P(kidPos.x + .5, kidPos.y + .5); g.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; setTimeout(step, 270);
  };
  step();
}
function bounceAt(x, y) { const el = $('room').querySelector(`.it[data-x="${x}"][data-y="${y}"]`); if (el) { el.classList.remove('bounce'); void el.getBoundingClientRect(); el.classList.add('bounce'); } }
function renderPal() {
  const b = bag(), w = world(), used = placedCounts();
  $('palTabs').innerHTML = [
 ['f', '🛋️ Furniture <span class="zh">家具</span>'],
 ['t', '👑 Treasures <span class="zh">寶藏</span>'],
 ['c', '🧺 Harvest <span class="zh">收成</span>'],
 ['d', '🍽️ Dishes <span class="zh">料理</span>'],
 ['p', '🐾 Pets <span class="zh">寵物</span>'],
 ['s', '🛍️ Bought <span class="zh">買的</span>'],
 ['a', '🖼️ My art <span class="zh">我的畫</span>']
].map(([k, n]) => `<button data-tab="${k}" aria-pressed="${k === palTab}">${n}</button>`).join('');
  let items = [];
  if (palTab === 'f') items = FURN.map(f => ({ k: 'f:' + f[0], e: f[1], n: f[2] }));
  if (palTab === 't') items = TREASURES.filter(t => b.tr[t[0]]).map(t => ({ k: 't:' + t[0], e: t[1], n: t[2] }));
  if (palTab === 'c') items = CROPS.filter(c => w.basket[c[0]]).map(c => ({ k: 'c:' + c[0], e: cropE(c[0], c[1]), n: c[2] })).concat(PRODUCTS.filter(p => w.pantry[p[0]]).map(p => ({ k: 'g:' + p[0], e: seaIco(p[0]) ? kcE(p[0], p[1]) : p[1], n: p[2] })));
  if (palTab === 'd') items = RECIPES.filter(r => w.dishes[r[0]]).map(r => ({ k: 'd:' + r[0], e: r[1], n: r[2] }));
  if (palTab === 'p') items = w.animals.filter(a => find(ANIMALS, a.k)[4] === 'pet').map(a => { const A = find(ANIMALS, a.k); return { k: 'p:' + a.id, e: A[1], n: A[2] }; });
  if (palTab === 's') items = THINGS.filter(t => w.things[t[0]]).map(t => ({ k: 's:' + t[0], e: t[1], n: t[2] }));
  if (palTab === 'a') items = arts().slice(-12).reverse().map(a => ({ k: 'a:' + a.id, img: a.img, n: '我的畫' }));
  items.forEach(it => { const own = ownOf(it.k); if (own !== Infinity) it.left = own - (used[it.k] || 0); });
  const empty = {
 t: 'No treasures yet. Open a chest!<span class="zb">還沒有寶藏，去開寶箱吧</span>',
 c: 'Your basket is empty. Harvest on the farm!<span class="zb">菜籃是空的，去農場採收吧</span>',
 d: 'No dishes yet. Try cooking in the kitchen!<span class="zb">還沒有料理，去廚房做做看</span>',
 p: 'No pets yet. Visit the ranch or the pet shop!<span class="zb">還沒有寵物，去牧場或小鎮寵物店看看</span>',
 s: 'Nothing bought yet. Visit the shops in town!<span class="zb">還沒有買東西，去小鎮的商店逛逛吧</span>',
 a: 'Your art book is empty. Draw a picture!<span class="zb">畫冊是空的，去畫一張吧</span>'
}[palTab];
  $('pal').innerHTML = `<button data-k="rm" aria-pressed="${sel === 'rm'}">🧹<small>Remove</small></button>` + (items.length ? items.map(it => `<button data-k="${esc(it.k)}" aria-pressed="${sel === it.k}" ${it.left != null && it.left <= 0 ? 'disabled style="opacity:.4"' : ''}>${it.img ? `<img src="${esc(it.img)}" alt="">` : it.e}<small>${esc(enName(it))}</small>${it.left != null ? `<span class="n">${Math.max(0, it.left)}</span>` : ''}</button>`).join('') : `<span style="align-self:center;font-weight:700;color:var(--soft);padding:0 8px">${empty}</span>`);
}
$('palTabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { palTab = b.dataset.tab; sel = null; renderRoom(); } };
$('pal').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; S.tap(); sel = sel === b.dataset.k ? null : b.dataset.k; renderRoom(); };
$('wallSw').onclick = e => { const b = e.target.closest('[data-wall]'); if (!b) return; const w = world(); w.houses[RH].wall = b.dataset.wall; saveWorld(w); renderRoom(); };
$('floorSw').onclick = e => { const b = e.target.closest('[data-floor]'); if (!b) return; const w = world(); w.houses[RH].floor = b.dataset.floor; saveWorld(w); renderRoom(); };
$('modeDeco').onclick = () => { mode = 'deco'; walking++; renderRoom(); };
$('modeVisit').onclick = () => { mode = 'visit'; sel = null; const w = world(), h = w.houses[RH], H = HOUSE[h.size]; kidPos = freeStart(h, H.cols, H.rows); renderRoom(); toast('Tap furniture to play and hear English!|點家具，小朋友會走過去玩，還會說英文'); };
$('roomBack').onclick = () => { walking++; $('say').hidden = true; $('townView').hidden = false; $('roomView').hidden = true; renderTown(); };
$('room').onclick = e => {
  if (Date.now() < noClick) return;
  const c = e.target.closest('[data-x]'); if (!c) return; const x = +c.dataset.x, y = +c.dataset.y;
  const w = world(), h = w.houses[RH], H = HOUSE[h.size], at = h.items.findIndex(it => onF(it) && it.x === x && it.y === y && !(it.k === 'f:rug' && h.items.some(o => o !== it && onF(o) && o.x === x && o.y === y)));
  if (isStairs(h, x, y)) {
    const next = RF < H.floors - 1 ? RF + 1 : RF - 1;
    if (mode === 'visit') { const p = route(h, H.cols, H.rows, kidPos, [{ x, y }]); S.tap(); $('say').hidden = true; walk(p || [], () => goFloor(next)); }
    else if (sel && sel !== 'rm') { S.no(); toast('Those are the stairs. Pick another spot.|這裡是樓梯，換一個地方擺'); }
    else goFloor(next);
    return;
  }
  if (mode === 'visit') {
    const it = at >= 0 ? h.items[at] : null;
    if (!it || walkable(it) && it.k[0] !== 'a') {
      const p = route(h, H.cols, H.rows, kidPos, [{ x, y }]); S.tap(); $('say').hidden = true;
      walk(p || [{ x, y }], it ? () => { bounceAt(x, y); playWith(it, x, y); } : null); return;
    }
    const near = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(([dx, dy]) => ({ x: x + dx, y: y + dy })).filter(p => p.x >= 0 && p.y >= 0 && p.x < H.cols && p.y < H.rows && !blockedAt(h, p.x, p.y));
    const here = near.some(p => p.x === kidPos.x && p.y === kidPos.y) || (kidPos.x === x && kidPos.y === y);
    const path = here ? [] : (near.length ? route(h, H.cols, H.rows, kidPos, near) : null);
    S.tap(); $('say').hidden = true;
    walk(path || [], () => { bounceAt(x, y); playWith(it, x, y); });
    return;
  }
  if (sel === 'rm') { if (at >= 0) { h.items.splice(at, 1); saveWorld(w); S.tap(); renderRoom(); } return; }
  if (!sel) { if (at >= 0) { bounceAt(x, y); teach(itemInfo(h.items[at].k)); } else toast('Pick something below first.|先從下面選一樣東西'); return; }
  const own = ownOf(sel); if (own !== Infinity && (placedCounts()[sel] || 0) - (at >= 0 && h.items[at].k === sel ? 1 : 0) >= own) { S.no(); return toast('You used them all.|這個已經擺完了'); }
  if (sel[0] === 'p') { for (const hh of w.houses) hh.items = hh.items.filter(it => it.k !== sel); }
  const j = h.items.findIndex(it => onF(it) && it.x === x && it.y === y && (sel === 'f:rug' ? it.k === 'f:rug' : it.k !== 'f:rug')); if (j >= 0) h.items.splice(j, 1);
  h.items.push(RF ? { k: sel, x, y, f: RF } : { k: sel, x, y }); saveWorld(w); S.tap(); renderRoom(); bounceAt(x, y);
};

/* --- 房子裡可以玩：小朋友走過去用家具，還會說英文句子 --- */
const PLAY = {
 bed: ['💤', '在床上睡覺', 'Sleep in the bed', 30],
 sofa: ['😌', '坐在沙發上', 'Sit on the sofa', 24],
 chair: ['🪑', '坐在椅子上', 'Sit on the chair', 26],
 lamp: ['💡', '打開檯燈', 'Turn on the lamp'],
 tv: ['📺', '看電視', 'Watch TV'],
 piano: ['🎵', '彈鋼琴', 'Play the piano'],
 books: ['📖', '看書', 'Read a book'],
 plant: ['💧', '幫盆栽澆水', 'Water the plant'],
 bear: ['💕', '抱抱小熊', 'Hug the teddy bear'],
 bath: ['🫧', '洗澡', 'Take a bath', 22],
 clock: ['⏰', '看時鐘', 'Look at the clock'],
 mirror: ['✨', '照鏡子', 'Look in the mirror'],
 table: ['😋', '在桌子吃飯', 'Eat at the table'],
 rug: ['🤸', '在地毯上打滾', 'Roll on the rug', 2],
 fish: ['🫧', '餵小魚', 'Feed the fish'],
 balloon: ['🎈', '玩氣球', 'Play with the balloon'],
 cake: ['🕯️', '吹蠟燭', 'Blow out the candles'],
 gift: ['🎉', '打開禮物', 'Open the gift']
};
const LIT = new Set(), litKey = (x, y) => RH + ':' + RF + ':' + x + ',' + y;
function litGlow(it) { if (it.k !== 'f:lamp' || !LIT.has(litKey(it.x, it.y))) return ''; const p = P(it.x + .5, it.y + .5), t = P(it.x + .5, it.y + .5, 62); return `<ellipse class="lit-glow" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${TW * 1.3}" ry="${TH * 1.3}" fill="rgba(255,226,110,.35)"/><circle class="lit-glow" cx="${t[0].toFixed(1)}" cy="${t[1].toFixed(1)}" r="26" fill="rgba(255,240,150,.45)"/>`; }
function roomFx(txt, x, y, z = 0) {
  const svg = $('roomSvg'), room = $('room'); if (!svg) return; const vb = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), R0 = room.getBoundingClientRect(), p = P(x, y, z);
  const s = document.createElement('span'); s.className = 'rfx'; s.textContent = txt; s.style.left = (r.left - R0.left + p[0] / vb.width * r.width) + 'px'; s.style.top = (r.top - R0.top + p[1] / vb.height * r.height) + 'px'; room.appendChild(s); setTimeout(() => s.remove(), 1600);
}
async function playWith(it, x, y) {
  const id = it.k.slice(2), pl = it.k[0] === 'f' && PLAY[id];
  if (!pl) { teach(itemInfo(it.k)); return; }
  const my = walking, off = id === 'lamp' && LIT.has(litKey(x, y)), key = off ? 'lampoff' : id, [fx, zh, en, seat] = off ? ['🌙', '關掉檯燈', 'Turn off the lamp'] : pl;
  teach({ e: fx, n: zh, en, sor: 'do_' + key });
  const g = $('kidG'), svg = $('roomSvg'), el = svg && svg.querySelector(`.it[data-x="${x}"][data-y="${y}"]:not([data-d="-1"])`) || svg && svg.querySelector(`.it[data-x="${x}"][data-y="${y}"]`);
  const alive = () => my === walking && $('kidG') === g;
  if (id === 'lamp') { if (off) LIT.delete(litKey(x, y)); else LIT.add(litKey(x, y)); renderRoom(); S.ok(); return roomFx(fx, x + .5, y + .5, 80); }
  if (!g) return; g.classList.add('act');
  if (seat != null) { const p = P(x + .5, y + .5, seat); svg.appendChild(g); g.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; }
  if (id === 'piano') beep([[523, .22], [587, .22], [659, .22], [523, .22], [659, .22], [698, .22], [784, .45]]);
  if (id === 'tv' && el) el.classList.add('flick');
  if (['gift', 'balloon'].includes(id)) confetti([fx, '✨', '⭐']);
  if (id === 'cake') { roomFx('🕯️', x + .5, y + .5, 50); await wait(900); if (!alive()) return; roomFx('💨', x + .5, y + .5, 50); await wait(500); confetti(['🎂', '🎉', '✨']); }
  for (let n = 0; n < 3; n++) { if (!alive()) return; roomFx(fx, x + .5 + (n - 1) * .25, y + .5, 60 + n * 8); await wait(650); }
  if (!alive()) { if (el) el.classList.remove('flick'); return; }
  g.classList.remove('act'); if (el) el.classList.remove('flick');
  if (seat != null) { const p = P(kidPos.x + .5, kidPos.y + .5); g.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; sortKid(); }
  S.ok();
}
function houseDrop(g, dx, dy) {
  const w = world(), h = w.houses[RH], H = HOUSE[h.size], it = h.items[+g.dataset.i]; if (!it) return renderRoom();
  const c = P(it.x + .5, it.y + .5), t = tileAt(c[0] + dx, c[1] + dy);
  if (t.x < 0 || t.y < 0 || t.x >= H.cols || t.y >= H.rows) { S.no(); toast('Put it on the room floor.|要放在房間的地板上喔'); return renderRoom(); }
  if (isStairs(h, t.x, t.y)) { S.no(); toast('Those are the stairs. Pick another spot.|這裡是樓梯，換一個地方擺'); return renderRoom(); }
  const rug = it.k === 'f:rug', other = h.items.find(o => o !== it && onF(o) && o.x === t.x && o.y === t.y && (o.k === 'f:rug') === rug);
  if (other) { other.x = it.x; other.y = it.y; }
  const lk = litKey(it.x, it.y); if (LIT.has(lk)) { LIT.delete(lk); LIT.add(litKey(t.x, t.y)); }
  it.x = t.x; it.y = t.y; saveWorld(w); S.tap(); renderRoom(); bounceAt(t.x, t.y);
}
