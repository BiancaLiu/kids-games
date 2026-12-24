/* 【petroom/petroom.js】寵物房：立體房間、用品模型、寵物動作 */
/* ===== 寵物房（立體）：小寵物吃喝玩，用品可以用手拖來拖去 ===== */
const PRPETS = ['ham', 'rabbit', 'hedgehog', 'turtle', 'parrot'];
const PRC = 7, PRR = 5, PWH = 96;
const PR_WALLS = ['#cfeeff', '#ffe1ec', '#e4f7d6', '#fff2c4', '#e6dcff'], PR_FLOORS = ['#efd087', '#cfe9b8', '#f6d6e0', '#cfe3ff', '#e9e2d6'];
const PR_DEF = {
 bowl: [1, 4],
 bottle: [0, 1],
 wheel: [5, 0],
 hideout: [4, 3],
 tunnel: [2, 4],
 ladder: [2, 0],
 hamball: [3, 2],
 swing: [6, 2],
 seesaw: [1, 2],
 bridge: [3, 4],
 sandbath: [5, 4],
 castle: [6, 0],
 tent: [0, 3],
 pool: [6, 4],
 perch: [4, 0],
 hambed: [1, 0],
 hamsofa: [3, 0],
 hammock: [4, 2],
 hamslide: [5, 2],
 hammaze: [2, 2],
 hamcar: [1, 3],
 hampiano: [0, 0]
};
// 每個動作：[圖, 中文, 英文, 要用的東西]
const ACTS = {
 eat: ['😋', '吃東西', 'Eat', 'bowl'],
 drink: ['💧', '喝水', 'Drink', 'bottle'],
 run: ['🏃', '跑步', 'Run', 'wheel'],
 sleep: ['😴', '睡覺', 'Sleep', 'hideout'],
 roll: ['⚪', '滾來滾去', 'Roll', 'hamball'],
 climb: ['🧗', '爬上去', 'Climb', 'ladder'],
 hide: ['🙈', '躲起來', 'Hide', 'tunnel'],
 swing: ['🎠', '盪鞦韆', 'Swing', 'swing'],
 seesaw: ['⚖️', '玩翹翹板', 'Seesaw', 'seesaw'],
 cross: ['🚶', '過橋', 'Cross the bridge', 'bridge'],
 dig: ['⛏️', '挖沙', 'Dig', 'sandbath'],
 explore: ['🏰', '探險', 'Explore', 'castle'],
 rest: ['⛺', '休息', 'Rest', 'tent'],
 swim: ['🏊', '游泳', 'Swim', 'pool'],
 jump: ['🦘', '跳上去', 'Jump', 'perch'],
 hnap: ['🛏️', '睡午覺', 'Take a nap', 'hambed'],
 hsit: ['🛋️', '坐沙發', 'Sit on the sofa', 'hamsofa'],
 hrelax: ['🪢', '躺吊床', 'Relax in the hammock', 'hammock'],
 hslide: ['🛝', '溜滑梯', 'Go down the slide', 'hamslide'],
 hmaze: ['🧩', '走迷宮', 'Do the maze', 'hammaze'],
 hdrive: ['🚗', '開車車', 'Drive the car', 'hamcar'],
 hplay: ['🎹', '彈鋼琴', 'Play the piano', 'hampiano']
};
const GEAR_ACT = Object.fromEntries(Object.entries(ACTS).map(([k, a]) => [a[3], k]));
// 寵物站在用品的哪裡：[dx, dy, 高度]
const SPOT = {
 bowl: [.95, .8, 0],
 bottle: [.55, .7, 0],
 wheel: [.5, .55, 16],
 hideout: [.5, .55, 0],
 tunnel: [.08, .5, 0],
 ladder: [.5, .7, 0],
 hamball: [.5, .5, 6],
 swing: [.5, .5, 22],
 seesaw: [.18, .5, 20],
 bridge: [.02, .5, 0],
 sandbath: [.5, .5, 12],
 castle: [.5, .95, 0],
 tent: [.5, .75, 0],
 pool: [.5, .5, 6],
 perch: [.5, .8, 0],
 hambed: [.95, .6, 0],
 hamsofa: [.95, .5, 0],
 hammock: [.5, .95, 0],
 hamslide: [.08, .5, 0],
 hammaze: [.75, .97, 0],
 hamcar: [.5, .97, 0],
 hampiano: [.97, .5, 0]
};
let prBusy = false, prTimer = null, prGen = 0, prSel = 0, PRV = { W: 0, H: 0 }, prPets = [];
const PG = { ox: PRR * 32 + 18, oy: PWH + 18 + 34 }; // 和房子同一套斜角格子（TW 64、PAD 18）
const wait = ms => new Promise(r => setTimeout(r, ms));
/* ===== 每種寵物有自己的房間場景 ===== */
// [圖, 中文, 英文, 牆, 地板, 牆上的裝飾 [面 L左牆/B後牆, 位置, 高度, 圖, 大小], 地上的裝飾 [x, y, 圖, 大小]]
const PR_ROOMS = {
  ham: ['\uE0B0', '三線鼠小屋', 'Hamster house', '#ffe7c2', '#f3dca2', [['B', 1.3, 62, '🌻', 30], ['B', 3.6, 66, '🌰', 22], ['B', 5.8, 62, '🌻', 30], ['L', 1.4, 60, '🧀', 24], ['L', 3.6, 62, '🌾', 26]], [[.4, 4.6, '🌰', 16], [6.6, .5, '🌾', 18]]],
  rabbit: ['🐇', '兔子草原', 'Bunny meadow', '#cdeeff', '#bfe6a0', [['B', 1.2, 78, '☁️', 30], ['B', 3.5, 70, '🌈', 34], ['B', 5.9, 80, '☁️', 26], ['L', 1.5, 74, '☁️', 24], ['L', 3.8, 40, '🌷', 24]], [[.4, 4.6, '🌼', 18], [6.6, 4.6, '🥕', 18], [3.4, .4, '🌱', 16], [.5, .5, '🌼', 16]]],
  hedgehog: ['🦔', '刺蝟森林', 'Hedgehog forest', '#d3ecc6', '#d9b98a', [['B', 1, 58, '🌲', 40], ['B', 3.4, 64, '🌳', 40], ['B', 6, 58, '🌲', 40], ['L', 1.5, 56, '🌲', 36], ['L', 3.9, 40, '🍄', 24]], [[.5, 4.5, '🍂', 18], [6.5, 4.5, '🍁', 18], [3.5, .4, '🍄', 18], [2.2, 2.6, '🍂', 14], [5.2, 1.6, '🍂', 14]]],
  turtle: ['🐢', '烏龜池塘', 'Turtle pond', '#c9f0ff', '#f3e3b0', [['B', 1.2, 60, '🌿', 30], ['B', 3.5, 70, '🫧', 24], ['B', 5.8, 60, '🐟', 26], ['L', 1.6, 66, '🫧', 22], ['L', 3.8, 56, '🌿', 28]], [[.4, 4.6, '🪨', 18], [6.6, .4, '🪨', 16], [6.6, 4.6, '🐚', 16]], 'pond'],
  parrot: ['🦜', '鸚鵡叢林', 'Parrot jungle', '#d8f5d0', '#cfe9b8', [['B', 1, 60, '🌴', 42], ['B', 3.5, 72, '🌺', 26], ['B', 6, 60, '🌴', 42], ['L', 1.5, 70, '🍃', 26], ['L', 3.8, 62, '🌺', 26]], [[.4, 4.6, '🌺', 16], [6.6, 4.6, '🍌', 16]]],
  cat: ['🐈', '貓咪小窩', 'Cat corner', '#ffe1ec', '#e9e2d6', [['B', 3.5, 64, '🪟', 40], ['B', 1.2, 66, '🐟', 22], ['B', 5.9, 60, '🧶', 24], ['L', 1.5, 64, '🖼️', 28], ['L', 3.8, 40, '🪴', 26]], [[.5, 4.5, '🧶', 16], [6.5, 4.5, '🐾', 16]]],
  dog: ['🐕', '狗狗庭院', 'Dog yard', '#d4ecff', '#bfe6a0', [['B', 1.1, 56, '🌳', 40], ['B', 3.5, 72, '☀️', 28], ['B', 6, 56, '🌳', 40], ['L', 1.6, 44, '🛖', 40], ['L', 3.9, 70, '☁️', 26]], [[.5, 4.5, '🦴', 18], [6.5, 4.5, '🌼', 16], [3.5, .5, '🐾', 14]], 'fence']
};
const PR_TYPES = Object.keys(PR_ROOMS);
let prRoom = null;
function prPickRoom(w) { if (prRoom && PR_ROOMS[prRoom]) return prRoom; const own = PR_TYPES.find(t => w.animals.some(a => a.k === t)); return (prRoom = own || 'ham'); }
const prGearIn = (w, k) => [w.petroom || []].concat(Object.values(w.prRooms || {}).map(r => r.items || [])).some(L => L.some(o => (typeof o === 'string' ? o : o.k) === k));
const prRoomName = w => { prPickRoom(w); return (PR_ROOMS[prRoom] || PR_ROOMS.ham)[1]; };
function prAddGear(w, k) { prPickRoom(w); const L = prList(w).slice(); if (!L.some(o => (typeof o === 'string' ? o : o.k) === k)) { L.push(k); prSet(w, L); } }
function prRepair(w) { // 帳本記得有買、存檔裡卻不見的用品（例如另一台電腦的舊存檔蓋掉了），補回來放進現在這間
  const L = Object.values(ledger());
  for (const g of HAMGEAR) { const k = g[0]; if (w.things[k] > 0) continue; if (L.some(e => (e.why === 'shop' || e.why === 'market') && e.ref === k)) { w.things[k] = 1; if (!prGearIn(w, k)) prAddGear(w, k); } }
}
function prList(w) { prPickRoom(w); if (prRoom === 'ham') return w.petroom || []; return ((w.prRooms || {})[prRoom] || {}).items || []; }
function prSet(w, list) { prPickRoom(w); if (prRoom === 'ham') { w.petroom = list; return; } w.prRooms = w.prRooms || {}; w.prRooms[prRoom] = Object.assign(w.prRooms[prRoom] || {}, { items: list }); }
function prStyleOf(w) { prPickRoom(w); const R = PR_ROOMS[prRoom], st = prRoom === 'ham' ? (w.prStyle || {}) : ((w.prRooms || {})[prRoom] || {}); return { wall: st.wall || R[3], floor: st.floor || R[4] }; }
function prSetStyle(w, k, v) { prPickRoom(w); if (prRoom === 'ham') { w.prStyle = w.prStyle || {}; w.prStyle[k] = v; return; } w.prRooms = w.prRooms || {}; w.prRooms[prRoom] = Object.assign(w.prRooms[prRoom] || {}, { [k]: v }); }
function prScene() {
  const R = PR_ROOMS[prRoom]; let s = '<g class="prscene" pointer-events="none">';
  if (R[7] === 'pond') s += poly([P(.2, 2.4, .5), P(2.6, 2.4, .5), P(2.6, 4.8, .5), P(.2, 4.8, .5)], 'rgba(90,180,240,.55)', 'stroke="#fff" stroke-width="2" rx="8"') + `<text x="${P(1.4, 3.6, 2)[0].toFixed(1)}" y="${P(1.4, 3.6, 2)[1].toFixed(1)}" font-size="16" text-anchor="middle">🌊</text>`;
  if (R[7] === 'fence') { for (let i = .3; i < PRC; i += .55) s += ln(P(i, 0, 0), P(i, 0, 46), '#fff8ec', 7); s += ln(P(0, 0, 36), P(PRC, 0, 36), '#fff8ec', 5); s += ln(P(0, 0, 14), P(PRC, 0, 14), '#fff8ec', 5); }
  for (const [pl, a, z, e, fs] of R[5]) { const p = pl === 'B' ? P(a, 0, z) : P(0, a, z); s += `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" font-size="${fs}" text-anchor="middle" opacity=".95">${e}</text>`; }
  for (const [x, y, e, fs] of R[6]) { const p = P(x, y, 1); s += `<text x="${p[0].toFixed(1)}" y="${(p[1] + fs * .35).toFixed(1)}" font-size="${fs}" text-anchor="middle">${e}</text>`; }
  return s + '</g>';
}
function prTabs(w) {
  return `<div class="prtabs" role="tablist">${PR_TYPES.map(t => { const R = PR_ROOMS[t], n = w.animals.filter(a => a.k === t).length; return `<button role="tab" class="prtab${t === prRoom ? ' on' : ''}${n ? '' : ' none'}" data-prroom="${t}" aria-selected="${t === prRoom}"><b>${R[0]}</b>${esc(R[2])}<small class="zb">${R[1]}${n ? ` ×${n}` : ''}</small></button>`; }).join('')}</div>`;
}

const prPetsOf = w => w.animals.filter(a => a.k === prPickRoom(w));
const hamsters = prPetsOf;
function cyl(cx, cy, r, z0, z1, side, top) {
  const a = P(cx, cy, z0), b = P(cx, cy, z1), rx = r * TW * .72, ry = rx / 2, f = n => n.toFixed(1);
  return `<path d="M${f(a[0] - rx)} ${f(a[1])}A${f(rx)} ${f(ry)} 0 0 0 ${f(a[0] + rx)} ${f(a[1])}L${f(b[0] + rx)} ${f(b[1])}A${f(rx)} ${f(ry)} 0 0 1 ${f(b[0] - rx)} ${f(b[1])}Z" fill="${side}" ${EDGE}/><ellipse cx="${f(b[0])}" cy="${f(b[1])}" rx="${f(rx)}" ry="${f(ry)}" fill="${top}" ${EDGE}/>`;
}
const ln = (a, b, c, wd) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`;
const WHEEL_IN = '<g class="rim"><circle cx="50" cy="50" r="42" fill="rgba(255,255,255,.35)" stroke="#5b8def" stroke-width="7"/><g stroke="#9bb8f5" stroke-width="3">' + [0, 30, 60, 90, 120, 150].map(d => `<line x1="${(50 + 40 * Math.cos(d * Math.PI / 180)).toFixed(1)}" y1="${(50 + 40 * Math.sin(d * Math.PI / 180)).toFixed(1)}" x2="${(50 - 40 * Math.cos(d * Math.PI / 180)).toFixed(1)}" y2="${(50 - 40 * Math.sin(d * Math.PI / 180)).toFixed(1)}"/>`).join('') + '</g></g><circle cx="50" cy="50" r="7" fill="#3a6fd8"/>';
const PR_MODELS = {
  bowl: (x, y, cx, cy) => cyl(cx, cy, .3, 0, 11, '#e5533d', '#ffb199') + cyl(cx, cy, .2, 11, 13, '#c98d55', '#d9a066'),
  bottle: (x, y, cx) => box(cx - .14, cx + .14, y + .05, y + .2, 0, 84, '#8e6a4a') + ln(P(cx, y + .36, 44), P(cx, y + .5, 30), '#9a9aa5', 4) + cyl(cx, y + .36, .15, 44, 92, 'rgba(110,180,250,.78)', '#cfeaff') + cyl(cx, y + .36, .07, 92, 98, '#3a9bd5', '#5fb8f0'),
  wheel: (x, y, cx, cy) => { const c = P(cx, cy, 44); return ln(P(cx - .34, cy, 0), P(cx, cy, 44), '#8e6a4a', 6) + ln(P(cx + .34, cy, 0), P(cx, cy, 44), '#8e6a4a', 6) + `<svg class="wsvg" x="${(c[0] - 44).toFixed(1)}" y="${(c[1] - 44).toFixed(1)}" width="88" height="88" viewBox="0 0 100 100" overflow="visible">${WHEEL_IN}</svg>`; },
  hideout: (x, y, cx, cy) => box(x + .12, x + .88, y + .15, y + .85, 0, 30, '#c98d55') + poly([P(x + .4, y + .85, 0), P(x + .62, y + .85, 0), P(x + .62, y + .85, 20), P(x + .4, y + .85, 20)], '#5a3a1a')
    + poly([P(x + .95, y + .08, 28), P(x + .95, y + .92, 28), P(x + .95, cy, 54)], '#c4473a', EDGE) + poly([P(x + .05, y + .92, 28), P(x + .95, y + .92, 28), P(x + .95, cy, 54), P(x + .05, cy, 54)], '#e5533d', EDGE),
  tunnel: (x, y, cx, cy) => { const a = P(x + .06, cy, 14), b = P(x + .94, cy, 14); return ln(a, b, 'rgba(124,201,91,.92)', 30) + ln(P(x + .3, cy, 14), P(x + .32, cy, 14), 'rgba(255,255,255,.55)', 30) + ln(P(x + .6, cy, 14), P(x + .62, cy, 14), 'rgba(255,255,255,.55)', 30) + `<ellipse cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" rx="9" ry="14" fill="#3d6b2a"/>`; },
  hamball: (x, y, cx, cy) => { const c = P(cx, cy, 20); return `<ellipse cx="${P(cx, cy)[0].toFixed(1)}" cy="${P(cx, cy)[1].toFixed(1)}" rx="18" ry="8" fill="rgba(70,40,15,.18)"/><g class="ballg"><circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="21" fill="rgba(180,220,255,.45)" stroke="#5b8def" stroke-width="3"/><path d="M${(c[0] - 21).toFixed(1)} ${c[1].toFixed(1)}h42" stroke="#5b8def" stroke-width="2"/><ellipse cx="${(c[0] - 8).toFixed(1)}" cy="${(c[1] - 9).toFixed(1)}" rx="6" ry="4" fill="#fff" opacity=".8"/></g>`; },
  ladder: (x, y, cx, cy) => { let s = box(x + .15, x + .85, y + .2, y + .8, 92, 98, '#c98d55') + box(x + .18, x + .26, cy - .05, cy + .05, 0, 92, '#a0683a') + box(x + .74, x + .82, cy - .05, cy + .05, 0, 92, '#a0683a'); for (let z = 14; z < 92; z += 16) s += ln(P(x + .24, cy + .05, z), P(x + .76, cy + .05, z), '#8a5a2b', 4); return s; },
  swing: (x, y, cx, cy) => { const top = P(cx, cy, 70); return box(x + .08, x + .16, cy - .04, cy + .04, 0, 72, '#8e6a4a') + box(x + .84, x + .92, cy - .04, cy + .04, 0, 72, '#8e6a4a') + ln(P(x + .12, cy, 72), P(x + .88, cy, 72), '#6b4423', 5) + `<g class="seat" style="transform-origin:${top[0].toFixed(1)}px ${top[1].toFixed(1)}px">${ln(P(x + .34, cy, 70), P(x + .34, cy, 20), '#555', 2)}${ln(P(x + .66, cy, 70), P(x + .66, cy, 20), '#555', 2)}${box(x + .3, x + .7, cy - .12, cy + .12, 16, 20, '#ff8fab')}</g>`; },
  seesaw: (x, y, cx, cy) => { const m = P(cx, cy, 16); return box(cx - .08, cx + .08, cy - .1, cy + .1, 0, 14, '#7a7a85') + `<g class="plank" style="transform-origin:${m[0].toFixed(1)}px ${m[1].toFixed(1)}px">${box(x + .04, x + .96, cy - .1, cy + .1, 14, 18, '#ffd23f')}${box(x + .04, x + .14, cy - .1, cy + .1, 18, 24, '#e5533d')}${box(x + .86, x + .96, cy - .1, cy + .1, 18, 24, '#3a9bd5')}</g>`; },
  bridge: (x, y) => { let s = ''; for (let i = 0; i < 6; i++) { const t = i / 5, px = x + .03 + t * .8, z = Math.sin(Math.PI * (t * .8 + .1)) * 28; s += box(px, px + .14, y + .22, y + .78, z, z + 5, i % 2 ? '#c98d55' : '#b57b45'); } return s + ln(P(x + .05, y + .22, 8), P(x + .5, y + .22, 40), '#8a5a2b', 3); },
  sandbath: (x, y) => box(x + .08, x + .92, y + .08, y + .92, 0, 12, '#e0a96d', { t: '#f6dc9c' }) + poly([P(x + .2, y + .2, 12.5), P(x + .8, y + .2, 12.5), P(x + .8, y + .8, 12.5), P(x + .2, y + .8, 12.5)], '#f0cf86') + [[.35, .4], [.6, .35], [.5, .65], [.7, .6]].map(([a, b]) => { const p = P(x + a, y + b, 13); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="#d4a95c"/>`; }).join(''),
  castle: (x, y) => { let s = box(x + .04, x + .3, y + .04, y + .3, 0, 70, '#b9b9c9'); s += box(x + .1, x + .9, y + .1, y + .9, 0, 46, '#d4d4e0'); for (const [a, b] of [[.12, .12], [.5, .12], [.12, .5], [.75, .5], [.5, .75]]) s += box(x + a, x + a + .12, y + b, y + b + .12, 46, 54, '#d4d4e0'); s += box(x + .04, x + .3, y + .7, y + .96, 0, 70, '#c4c4d4') + box(x + .7, x + .96, y + .04, y + .3, 0, 70, '#c4c4d4') + box(x + .7, x + .96, y + .7, y + .96, 0, 76, '#cacada'); s += poly([P(x + .42, y + .9, 0), P(x + .62, y + .9, 0), P(x + .62, y + .9, 26), P(x + .42, y + .9, 26)], '#5a3a1a'); const f = P(x + .83, y + .83, 76); return s + `<line x1="${f[0].toFixed(1)}" y1="${f[1].toFixed(1)}" x2="${f[0].toFixed(1)}" y2="${(f[1] - 26).toFixed(1)}" stroke="#555" stroke-width="2"/><path d="M${f[0].toFixed(1)} ${(f[1] - 26).toFixed(1)}l16 5l-16 5z" fill="#e5533d"/>`; },
  tent: (x, y, cx) => poly([P(cx, y + .08, 50), P(cx, y + .92, 50), P(x + .92, y + .92, 0), P(x + .92, y + .08, 0)], '#3cb44b', EDGE) + poly([P(x + .08, y + .92, 0), P(x + .92, y + .92, 0), P(cx, y + .92, 50)], '#7ad36b', EDGE) + poly([P(x + .34, y + .92, 0), P(x + .66, y + .92, 0), P(cx, y + .92, 30)], '#245f1e'),
  pool: (x, y) => box(x + .05, x + .95, y + .05, y + .95, 0, 12, '#f4f8fc', { l: '#dfe8f2', r: '#c9d6e4' }) + poly([P(x + .14, y + .14, 12.5), P(x + .86, y + .14, 12.5), P(x + .86, y + .86, 12.5), P(x + .14, y + .86, 12.5)], '#7fc8f8') + `<path class="wave" d="M${P(x + .25, y + .5, 13)[0].toFixed(1)} ${P(x + .25, y + .5, 13)[1].toFixed(1)}q6 -4 12 0t12 0" stroke="#fff" stroke-width="2" fill="none"/>`,
  perch: (x, y, cx, cy) => box(cx - .05, cx + .05, cy - .05, cy + .05, 0, 64, '#8a5a2b') + ln(P(x + .08, cy, 64), P(x + .92, cy, 64), '#8a5a2b', 6) + `<text x="${P(x + .85, cy, 70)[0].toFixed(1)}" y="${P(x + .85, cy, 70)[1].toFixed(1)}" font-size="20" text-anchor="middle">🌿</text><text x="${P(x + .15, cy, 70)[0].toFixed(1)}" y="${P(x + .15, cy, 70)[1].toFixed(1)}" font-size="18" text-anchor="middle">🌿</text>`,
  hambed: (x, y) => box(x + .1, x + .9, y + .15, y + .85, 0, 10, '#b07a4a') + box(x + .1, x + .2, y + .15, y + .85, 10, 36, '#a0683a') + box(x + .2, x + .88, y + .17, y + .83, 10, 17, '#f7f7fb') + box(x + .24, x + .4, y + .27, y + .73, 17, 23, '#ffffff') + box(x + .44, x + .88, y + .17, y + .83, 17, 20, '#ff8fab'),
  hamsofa: (x, y) => box(x + .12, x + .3, y + .15, y + .85, 0, 36, '#9b6bd6') + box(x + .3, x + .88, y + .15, y + .3, 0, 24, '#9b6bd6') + box(x + .3, x + .88, y + .3, y + .7, 0, 15, '#c4a3f0') + box(x + .3, x + .88, y + .7, y + .85, 0, 24, '#9b6bd6'),
  hammock: (x, y, cx, cy) => { const a = P(cx, y + .14, 46), m = P(cx, cy, 14), b = P(cx, y + .86, 46), f = n => n.toFixed(1), d = `M${f(a[0])} ${f(a[1])}Q${f(m[0])} ${f(m[1])} ${f(b[0])} ${f(b[1])}`; return box(cx - .04, cx + .04, y + .06, y + .14, 0, 52, '#8e6a4a') + `<path d="${d}" fill="none" stroke="#f4a261" stroke-width="11" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff3c4" stroke-width="4" stroke-dasharray="6 6"/>` + box(cx - .04, cx + .04, y + .86, y + .94, 0, 52, '#8e6a4a'); },
  hamslide: (x, y) => { let s = ''; for (const [a, b] of [[.1, .3], [.1, .64], [.34, .3], [.34, .64]]) s += box(x + a, x + a + .06, y + b, y + b + .06, 0, 42, '#8e6a4a'); for (let z = 10; z < 42; z += 10) s += ln(P(x + .1, y + .33, z), P(x + .1, y + .67, z), '#6b4423', 3); return s + box(x + .1, x + .4, y + .3, y + .7, 42, 47, '#ffd23f') + poly([P(x + .4, y + .32, 45), P(x + .4, y + .68, 45), P(x + .96, y + .68, 2), P(x + .96, y + .32, 2)], '#ff6b6b', EDGE) + ln(P(x + .4, y + .68, 51), P(x + .96, y + .68, 8), '#e5533d', 3) + ln(P(x + .4, y + .32, 51), P(x + .96, y + .32, 8), '#e5533d', 3); },
  hammaze: (x, y) => { const W = (x0, x1, y0, y1) => box(x + x0, x + x1, y + y0, y + y1, 4, 18, '#7cc95b'); const c = P(x + .2, y + .2, 8); return box(x + .05, x + .95, y + .05, y + .95, 0, 4, '#f3e3b0') + W(.05, .95, .05, .1) + W(.05, .1, .1, .95) + W(.3, .35, .1, .66) + `<text x="${c[0].toFixed(1)}" y="${c[1].toFixed(1)}" font-size="14" text-anchor="middle">🧀</text>` + W(.55, .6, .34, .9) + W(.6, .8, .34, .39) + W(.9, .95, .1, .7) + W(.1, .6, .9, .95); },
  hamcar: (x, y) => { const wh = (a, b) => { const p = P(x + a, y + b, 7); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7" fill="#333"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="#ccc"/>`; }; return wh(.28, .25) + wh(.72, .25) + box(x + .15, x + .85, y + .25, y + .75, 7, 22, '#e5533d') + box(x + .3, x + .66, y + .3, y + .7, 22, 36, '#9fd6ff', { t: '#e5533d' }) + wh(.28, .75) + wh(.72, .75) + ln(P(x + .85, y + .35, 16), P(x + .85, y + .4, 16), '#ffe066', 4) + ln(P(x + .85, y + .6, 16), P(x + .85, y + .65, 16), '#ffe066', 4); },
  hampiano: (x, y) => { let s = box(x + .15, x + .72, y + .15, y + .85, 0, 40, '#3a3a48') + box(x + .72, x + .92, y + .18, y + .82, 18, 24, '#f4f4f8'); for (let i = 0; i < 6; i++) { const b = y + .26 + i * .1; s += ln(P(x + .74, b, 24.5), P(x + .84, b, 24.5), '#222', 3); } const n = P(x + .4, y + .5, 52); return s + `<text x="${n[0].toFixed(1)}" y="${n[1].toFixed(1)}" font-size="16" text-anchor="middle">🎵</text>`; },
};
const gearInfo = k => { const g = HAMGEAR.find(x => x[0] === k); return g && { e: g[1], n: g[2], en: g[3], sor: k }; };
function prItems(w) {
  // 舊存檔是一串名字，改成有位置的 {k, x, y}
  const own = k => (w.things[k] || 0) > 0, used = new Set(); let list = [];
  for (const it of prList(w)) {
    const o = typeof it === 'string' ? { k: it } : it;
    if (!own(o.k) || list.some(z => z.k === o.k)) continue;
    if (o.k === 'bedding') { list.push({ k: 'bedding' }); continue; }
    list.push(o);
  }
  for (const o of list) if (o.k !== 'bedding' && o.x != null && !used.has(o.x + ',' + o.y) && o.x < PRC && o.y < PRR) used.add(o.x + ',' + o.y); else if (o.k !== 'bedding') o.x = null;
  for (const o of list) if (o.k !== 'bedding' && o.x == null) { const d = PR_DEF[o.k] || [0, 0]; let p = !used.has(d[0] + ',' + d[1]) ? d : null; if (!p) outer: for (let yy = 0; yy < PRR; yy++) for (let xx = 0; xx < PRC; xx++) if (!used.has(xx + ',' + yy)) { p = [xx, yy]; break outer; } if (!p) { o.gone = 1; continue; } o.x = p[0]; o.y = p[1]; used.add(p[0] + ',' + p[1]); }
  list = list.filter(o => !o.gone); prSet(w, list); return list;
}
const svgPt = (svg, e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = svg.getScreenCTM(); const r = pt.matrixTransform(m.inverse()); return [r.x, r.y]; };
const tileAt = (sx, sy) => { const a = 2 * (sx - G.ox) / TW, b = 2 * (sy - G.oy) / TH; return { x: Math.floor((a + b) / 2), y: Math.floor((b - a) / 2) }; };
let noClick = 0;
// 用手拖東西：按住拖動超過一點點就算拖曳，放開時換位置；只點一下就照原本的點擊
function dragify(svg, sel, onDrop) {
  let d = null;
  svg.addEventListener('pointerdown', e => { const g = e.target.closest(sel); if (!g || e.button > 0) return; d = { g, x0: e.clientX, y0: e.clientY, p0: svgPt(svg, e), on: false, id: e.pointerId }; });
  svg.addEventListener('pointermove', e => {
    if (!d) return; const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
    if (!d.on && Math.hypot(dx, dy) > 8) { d.on = true; d.g.classList.add('dragging'); try { svg.setPointerCapture(d.id); } catch (er) {} svg.appendChild(d.g); }
    if (d.on) { const p = svgPt(svg, e); d.g.setAttribute('transform', `translate(${(p[0] - d.p0[0]).toFixed(1)} ${(p[1] - d.p0[1]).toFixed(1)})`); e.preventDefault(); }
  });
  // iPad：手指按在東西上就先擋住捲動，不然 Safari 會先捲畫面、拖不動
  svg.addEventListener('touchmove', e => { if (d) e.preventDefault(); }, { passive: false });
  const end = e => { if (!d) return; const D = d; d = null; if (!D.on) return; noClick = Date.now() + 450; const p = svgPt(svg, e); onDrop(D.g, p[0] - D.p0[0], p[1] - D.p0[1]); };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', () => { if (d && d.on) { noClick = Date.now() + 450; d.g.removeAttribute('transform'); } d = null; });
}
function hamFoodList(w) {
  return HAMS.filter(x => x[5] === 'hf').concat(THINGS.filter(x => HAMFRUIT.includes(x[0]))).filter(x => w.things[x[0]] > 0).map(x => ({ k: 's:' + x[0], e: x[1], n: x[2], en: x[3], left: w.things[x[0]] }))
    .concat(CROPS.filter(c => w.basket[c[0]] > 0).map(c => ({ k: 'c:' + c[0], e: c[1], n: c[2], en: EN[c[0]], left: w.basket[c[0]] })));
}
function drawTank(w) {
  G = PG; const items = prItems(w), st = prStyleOf(w), wall = st.wall, floor = st.floor, bed = items.some(o => o.k === 'bedding');
  const VW = (PRC + PRR) * TW / 2 + PAD * 2, VH = PG.oy + (PRC + PRR) * TH / 2 + PAD + 10; PRV = { W: VW, H: VH };
  let s = `<svg viewBox="0 0 ${VW} ${VH}" id="tankSvg" aria-label="3D pet room. Hold and drag things to move them.">`;
  s += poly([P(0, PRR, 0), P(PRC, PRR, 0), P(PRC, PRR, -12), P(0, PRR, -12)], '#8a5a2b') + poly([P(PRC, 0, 0), P(PRC, PRR, 0), P(PRC, PRR, -12), P(PRC, 0, -12)], '#6b4423');
  s += poly([P(0, 0, 0), P(0, PRR, 0), P(0, PRR, PWH), P(0, 0, PWH)], wall, 'opacity=".75"') + poly([P(0, 0, 0), P(PRC, 0, 0), P(PRC, 0, PWH), P(0, 0, PWH)], shade(wall, .25), 'opacity=".8"');
  for (let i = 1; i < PRC; i++) s += ln(P(i, 0, 0), P(i, 0, PWH), 'rgba(255,255,255,.5)', 1.5);
  for (let i = 1; i < PRR; i++) s += ln(P(0, i, 0), P(0, i, PWH), 'rgba(255,255,255,.5)', 1.5);
  s += `<polyline points="${pts([P(0, PRR, PWH), P(0, 0, PWH), P(PRC, 0, PWH)])}" fill="none" stroke="#6b4423" stroke-width="5" stroke-linejoin="round"/>`;
  for (let y = 0; y < PRR; y++) for (let x = 0; x < PRC; x++) s += `<polygon class="ptile" data-tx="${x}" data-ty="${y}" points="${pts([P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)])}" fill="${(x + y) % 2 ? floor : shade(floor, -.06)}" stroke="rgba(70,40,15,.08)"/>`;
  s += prScene();
  if (bed) { let dots = ''; for (let i = 0; i < 70; i++) { const p = P(((i * 37) % 97) / 97 * PRC, ((i * 53) % 89) / 89 * PRR); dots += `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="5" ry="2.5" fill="#fbe9b5" opacity=".9"/>`; } s += `<g pointer-events="none">${dots}</g>`; }
  const gear = items.filter(o => o.k !== 'bedding').sort((a, b) => (a.x + a.y) - (b.x + b.y) || a.x - b.x);
  for (const o of gear) { const m = PR_MODELS[o.k]; if (!m) continue; const sh = P(o.x + .5, o.y + .5); s += `<g class="it pg pg-${o.k}" data-k="${o.k}" data-x="${o.x}" data-y="${o.y}" data-d="${o.x + o.y + 1}"><ellipse cx="${sh[0].toFixed(1)}" cy="${sh[1].toFixed(1)}" rx="${TW * .34}" ry="${TH * .34}" fill="rgba(70,40,15,.14)"/>${m(o.x, o.y, o.x + .5, o.y + .5)}</g>`; }
  const pets = prPetsOf(w).slice(0, 6); if (prSel >= pets.length) prSel = 0;
  prPets = pets.map((a, i) => { const old = prPets.find(q => q.id === a.id); return old && !old.busy ? { ...old, busy: false } : { id: a.id, k: a.k, x: 1.5 + (i * 1.3) % 4.6, y: 2.6 + (i % 2) * 1.2, z: 0, busy: false }; });
  prPets.forEach(q => { if (blockedP(items, q.x, q.y)) { const f = freeSpot(items); q.x = f.x; q.y = f.y; } });
  prPets.forEach((q, i) => { const A = find(ANIMALS, q.k), p = P(q.x, q.y, q.z); s += `<g class="pet${i === prSel ? ' sel' : ''}" data-pi="${i}" style="transform:translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)"><ellipse class="psh" rx="14" ry="6" fill="rgba(70,40,15,.22)"/><g class="pf"><g class="fl"><text y="6" font-size="${q.k === 'rabbit' || q.k === 'parrot' ? 38 : 34}" text-anchor="middle">${A[1]}</text></g></g>${i === prSel ? '<text class="crown" y="-34" font-size="15" text-anchor="middle">⭐</text>' : ''}</g>`; });
  s += poly([P(0, PRR, 0), P(PRC, PRR, 0), P(PRC, PRR, 26), P(0, PRR, 26)], 'rgba(190,230,255,.22)', 'pointer-events="none" stroke="rgba(255,255,255,.7)" stroke-width="1.5"') + poly([P(PRC, 0, 0), P(PRC, PRR, 0), P(PRC, PRR, 26), P(PRC, 0, 26)], 'rgba(170,215,245,.25)', 'pointer-events="none" stroke="rgba(255,255,255,.7)" stroke-width="1.5"');
  s += `<polyline points="${pts([P(0, PRR, 26), P(PRC, PRR, 26), P(PRC, 0, 26)])}" fill="none" stroke="#6b4423" stroke-width="4" stroke-linejoin="round" pointer-events="none"/>`;
  return s + '</svg>';
}
const blockedP = (items, x, y) => items.some(o => o.k !== 'bedding' && Math.floor(x) === o.x && Math.floor(y) === o.y);
function freeSpot(items) { for (let t = 0; t < 40; t++) { const x = rnd(0, PRC - 1), y = rnd(0, PRR - 1); if (!blockedP(items, x, y)) return { x: x + .5, y: y + .5 }; } return { x: .5, y: PRR - .5 }; }
function sortPets() {
  const svg = $('tankSvg'); if (!svg) return; const gs = [...svg.querySelectorAll('.pg')], front = svg.querySelector('polygon[pointer-events="none"]');
  prPets.forEach((q, i) => { const el = svg.querySelector(`.pet[data-pi="${i}"]`); if (!el) return; const d = q.x + q.y - (q.z > 10 ? .4 : 0); const after = gs.find(g => +g.dataset.d > d + .45 && !g.classList.contains('dragging')); const ref = after || front; if (el.nextSibling !== ref) svg.insertBefore(el, ref); });
}
function petGo(i, x, y, z = 0, ms) {
  const q = prPets[i], el = document.querySelector(`#tankSvg .pet[data-pi="${i}"]`); if (!q || !el) return 0;
  x = Math.max(.2, Math.min(PRC - .2, x)); y = Math.max(.2, Math.min(PRR - .2, y));
  G = PG; const dist = Math.hypot(x - q.x, y - q.y), t = ms || Math.max(500, Math.min(1800, dist * 420)) * (q.k === 'turtle' ? 1.8 : 1);
  const a = P(q.x, q.y), b = P(x, y); if (Math.abs(b[0] - a[0]) > 2) el.querySelector('.fl').classList.toggle('flip', b[0] > a[0]);
  q.x = x; q.y = y; q.z = z; const p = P(x, y, z);
  el.style.transition = `transform ${t}ms ease-in-out`; el.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`;
  el.classList.toggle('up', z > 4); const pf = el.querySelector('.pf'); pf.classList.add(q.k === 'parrot' && dist > .3 ? 'fly' : 'walk');
  setTimeout(() => { pf.classList.remove('walk', 'fly'); }, t); setTimeout(sortPets, t * .5); return t;
}
function prFx(txt, sx, sy) { const c = $('tank'); if (!c) return; const s = document.createElement('span'); s.className = 'prfx'; s.textContent = txt; s.style.left = (sx / PRV.W * 100) + '%'; s.style.top = (sy / PRV.H * 100) + '%'; c.appendChild(s); setTimeout(() => s.remove(), 1600); }
const fxAt = (txt, x, y, z = 0) => { G = PG; const p = P(x, y, z); prFx(txt, p[0], p[1]); };
function openPetRoom(keep) {
  const w = world(), w0 = JSON.stringify(w); prRepair(w); const items = prItems(w); if (JSON.stringify(w) !== w0) saveWorld(w); // 沒改東西就不存，免得舊的存檔變成「最新」
  const pets = prPetsOf(w), placed = items.map(o => o.k), owned = HAMGEAR.filter(g => w.things[g[0]] > 0), st = prStyleOf(w), RM = PR_ROOMS[prRoom], RA = find(ANIMALS, prRoom);
  prGen++; prBusy = false; clearTimeout(prTimer);
  const acts = Object.entries(ACTS).filter(([k, a]) => w.things[a[3]] > 0).map(([k, a]) => `<button class="btn small ${pets.length && placed.includes(a[3]) ? '' : 'ghost'}" data-act="${k}">${a[0]} ${a[1]} <small>${esc(a[2])}</small></button>`).join('');
  const chips = pets.slice(0, 6).map((a, i) => { const A = find(ANIMALS, a.k); return `<button class="pchip${i === prSel ? ' on' : ''}" data-pick="${i}">${A[1]} ${A[2]}</button>`; }).join('');
  const pal = owned.length ? owned.map(g => `<button class="${placed.includes(g[0]) ? 'on' : ''}" data-tog="${g[0]}"><b>${g[1]}</b>${esc(g[3])}<small>${placed.includes(g[0]) ? 'Tap to put away' : 'Tap to put in'}</small></button>`).join('') : '<span style="grid-column:1/-1;font-weight:700;color:var(--soft)">Nothing yet. Buy a wheel, bottle, bowl or castle at the pet shop!<span class="zb">還沒有東西。去寵物店買滾輪、水瓶、食盆、城堡吧</span></span>';
  showPlace(placeHead('\uE0B0', '寵物房', 'Pet room', 'petroom') + `<div id="petRoom">${prTabs(w)}<h3 class="prname">${RM[0]} ${esc(RM[2])} <span class="zh">${RM[1]}</span></h3><p class="lead">${pets.length ? 'This is your 3D pet room! <b>Hold and drag</b> things to move them. Tap a thing and your pet runs to play. Pick a star pet ⭐ above.<span class="zb">這是立體的寵物房！按住東西拖一拖可以換位置；點東西，寵物會跑過去玩。上面選一隻當主角 ⭐。</span>' : `Every pet has its own room. Set up this room, then bring home a ${esc(RA[7].toLowerCase())} from the pet shop.<span class="zb">每種寵物都有自己的房間。先把東西擺好，再去寵物店帶一隻${RA[2]}回來。</span>`}</p>`
    + (chips ? `<div class="pchips">${chips}</div>` : '')
    + `<div class="tank" id="tank">${drawTank(w)}${pets.length ? '' : `<div class="cage-empty">No ${esc(RA[7].toLowerCase())} yet <span class="zb">還沒有${RA[2]}</span><button class="btn small" data-go="petshop">🐾 Get one at the pet shop <span class="zb">去寵物店帶一隻回來</span></button></div>`}</div>`
    + `<div class="acts">${acts || '<span style="font-weight:700;color:var(--soft)">Buy pet things, and play actions show up here.<span class="zb">買了用品，這裡就會出現可以玩的動作</span></span>'}</div><div class="card" id="hamFood" hidden></div>`
    + `<h3>🧺 Pet room things <span class="zh">寵物房的東西</span></h3><div class="prpal">${pal}</div>`
    + `<div class="row" style="margin-top:10px"><span style="font-weight:700">Glass wall <span class="zh">玻璃牆</span></span><span class="row">${[...new Set([RM[3], ...PR_WALLS])].map(c => `<button class="sw" style="background:${c}" data-prwall="${c}" aria-pressed="${c === st.wall}" aria-label="Wall color"></button>`).join('')}</span></div>`
    + `<div class="row" style="margin-top:6px"><span style="font-weight:700">Floor <span class="zh">地板</span></span><span class="row">${[...new Set([RM[4], ...PR_FLOORS])].map(c => `<button class="sw" style="background:${c}" data-prfloor="${c}" aria-pressed="${c === st.floor}" aria-label="Floor color"></button>`).join('')}</span></div>`
    + `<p style="text-align:center;margin-top:12px"><button class="btn ghost small" data-go="petshop">🐾 Shop for more <span class="zh">去寵物店買更多</span></button></p></div>`, keep);
  const svg = $('tankSvg'); sortPets();
  svg.addEventListener('click', tankClick);
  dragify(svg, '.pg', (g, dx, dy) => {
    G = PG; const x = +g.dataset.x, y = +g.dataset.y, c = P(x + .5, y + .5), t = tileAt(c[0] + dx, c[1] + dy), w2 = world(), list = prItems(w2), it = list.find(o => o.k === g.dataset.k);
    if (prBusy) { toast('Your pet is playing. Move it in a moment.|寵物正在玩，等一下再搬'); return openPetRoom(true); }
    if (!it || t.x < 0 || t.y < 0 || t.x >= PRC || t.y >= PRR) { S.no(); toast('Put it on the pet room floor.|要放在寵物房的地板上喔'); return openPetRoom(true); }
    const other = list.find(o => o !== it && o.k !== 'bedding' && o.x === t.x && o.y === t.y); if (other) { other.x = it.x; other.y = it.y; }
    it.x = t.x; it.y = t.y; prSet(w2, list); saveWorld(w2); S.tap(); openPetRoom(true);
    const ng = document.querySelector(`#tankSvg .pg[data-k="${it.k}"]`); if (ng) { ng.classList.add('bounce'); }
  });
  if (pets.length) prWander();
}
function prWander() {
  clearTimeout(prTimer); const g = prGen;
  prTimer = setTimeout(() => {
    if (g !== prGen || !$('tankSvg')) return; const items = prItems(world());
    prPets.forEach((q, i) => { if (q.busy || (prBusy && i === prSel) || Math.random() < .3) return; const f = freeSpot(items); petGo(i, f.x + (Math.random() - .5) * .4, f.y + (Math.random() - .5) * .4, q.k === 'parrot' && Math.random() < .4 ? 30 : 0); });
    prWander();
  }, rnd(2600, 4200));
}
function tankClick(e) {
  if (Date.now() < noClick) return;
  const pet = e.target.closest('.pet'); if (pet) { S.tap(); const i = +pet.dataset.pi, q = prPets[i], A = find(ANIMALS, q.k); prSel = i; document.querySelectorAll('#tankSvg .pet').forEach(el => { el.classList.toggle('sel', +el.dataset.pi === i); const c = el.querySelector('.crown'); if (c) c.remove(); }); pet.insertAdjacentHTML('beforeend', '<text class="crown" y="-34" font-size="15" text-anchor="middle">⭐</text>'); document.querySelectorAll('.pchip').forEach(b => b.classList.toggle('on', +b.dataset.pick === i)); fxAt('💕', q.x, q.y, q.z + 40); return teach({ e: A[1], n: A[2], en: A[7], sor: A[0] }); }
  const g = e.target.closest('.pg'); if (g) { S.tap(); g.classList.remove('bounce'); void g.getBoundingClientRect(); g.classList.add('bounce'); const k = g.dataset.k, a = GEAR_ACT[k]; if (prPets.length && a && !prBusy) return hamAct(a); return teach(gearInfo(k)); }
  const t = e.target.closest('.ptile'); if (t && prPets.length && !prBusy) { S.tap(); petGo(prSel, +t.dataset.tx + .5, +t.dataset.ty + .5); }
}
async function petClick(b) {
  if (b.dataset.go) { S.tap(); return openShop(b.dataset.go); }
  if (b.dataset.pick != null) { S.tap(); prSel = +b.dataset.pick; const q = prPetsOf(world())[prSel], A = q && find(ANIMALS, q.k); openPetRoom(true); return A && teach({ e: A[1], n: A[2], en: A[7], sor: A[0] }); }
  if (b.dataset.prroom) { S.tap(); prRoom = b.dataset.prroom; prSel = 0; prPets = []; const R = PR_ROOMS[prRoom]; openPetRoom(true); return teach({ e: R[0], n: R[1], en: R[2], sor: 'pr_' + prRoom }); }
  if (b.dataset.prwall || b.dataset.prfloor) { S.tap(); const w = world(); if (b.dataset.prwall) prSetStyle(w, 'wall', b.dataset.prwall); else prSetStyle(w, 'floor', b.dataset.prfloor); saveWorld(w); return openPetRoom(true); }
  if (b.dataset.tog) {
    S.tap(); const w = world(), k = b.dataset.tog, list = prItems(w), i = list.findIndex(o => o.k === k);
    if (i >= 0) list.splice(i, 1); else if (k === 'bedding') list.push({ k }); else { const used = new Set(list.map(o => o.x + ',' + o.y)); if (used.size - (list.some(o => o.k === 'bedding') ? 1 : 0) >= PRC * PRR) { S.no(); return toast('The pet room is full. Put one thing away first.|寵物房放滿了，先收起一樣'); } list.push({ k }); }
    prSet(w, list); prItems(w); saveWorld(w); openPetRoom(true); return teach(gearInfo(k));
  }
  if (b.dataset.food) return hamEat(b.dataset.food);
  if (b.dataset.act) return hamAct(b.dataset.act);
}
async function hamAct(k) {
  const w = world(), a = ACTS[k], items = prItems(w);
  if (!prPetsOf(w).length) { S.no(); return toast('Get a pet from the pet shop first.|先去寵物店帶一隻小寵物回來'); }
  if (!items.some(o => o.k === a[3])) { S.no(); const g = HAMGEAR.find(x => x[0] === a[3]); return toast(`Put the ${g[3].toLowerCase()} in the pet room first${w.things[a[3]] ? '' : ' (buy it at the pet shop)'}.|要先把${g[2]}放進寵物房喔${w.things[a[3]] ? '' : '，去寵物店買'}`); }
  if (prBusy) return toast('Your pet is busy. Wait a moment.|寵物正在忙，等一下下');
  if (k === 'eat') {
    const list = hamFoodList(w), box = $('hamFood'); box.hidden = false; S.tap();
    box.innerHTML = `<h3>What food for your pet? <span class="zh">要給寵物吃什麼？</span></h3><div class="hamfoods">${list.length ? list.map(f => `<button data-food="${f.k}"><b>${f.e}</b>${esc(enName(f))} ×${f.left}<small class="zb">${f.n}</small></button>`).join('') : '<span style="font-weight:700;color:var(--soft)">No food yet. Buy seeds or hay at the pet shop, or grow vegetables.<span class="zb">還沒有吃的。去寵物店買葵花子、乾草，或去田地種菜</span></span>'}</div>`;
    return box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  S.tap(); await hamDo(k);
}
async function hamEat(k) {
  if (prBusy) return; const w = world(), t = k[0], id = k.slice(2), store = t === 'c' ? w.basket : w.things;
  if (!(store[id] > 0)) return; store[id]--; saveWorld(w); $('hamFood').hidden = true;
  const f = t === 'c' ? itemInfo(k) : (() => { const x = HAMS.concat(THINGS).find(y => y[0] === id); return { e: x[1], n: x[2], en: x[3], sor: id }; })();
  await hamDo('eat', f);
}
async function hamDo(k, food) {
  const i = prSel, q = prPets[i], el = document.querySelector(`#tankSvg .pet[data-pi="${i}"]`); if (!q || !el) return;
  const g = prGen, a = ACTS[k], it = prItems(world()).find(o => o.k === a[3]); if (!it) return;
  const gEl = document.querySelector(`#tankSvg .pg[data-k="${a[3]}"]`), pf = el.querySelector('.pf'), alive = () => g === prGen && $('tankSvg');
  const A = find(ANIMALS, q.k), [dx, dy, dz] = SPOT[a[3]], X = it.x + dx, Y = it.y + dy;
  prBusy = true; q.busy = true; $('tank').scrollIntoView({ behavior: 'smooth', block: 'center' });
  teach({ e: a[0], n: a[1], en: a[2], sor: k });
  const go = async (x, y, z, ms) => { const t = petGo(i, x, y, z, ms); await wait(t + 60); return alive(); };
  const done = msg => { pf.className = 'pf'; el.classList.remove('hid'); toast(msg); };
  if (!await go(X, Y, ['wheel', 'hamball', 'swing', 'sandbath', 'pool', 'seesaw'].includes(a[3]) ? dz : 0)) return;
  if (k === 'eat') {
    fxAt(food.e, it.x + .5, it.y + .5, 18); pf.classList.add('eat'); for (let n = 0; n < 4; n++) { await wait(500); if (!alive()) return; fxAt('✨', X, Y, 34); }
    pf.classList.remove('eat'); fxAt('😋', X, Y, 40); S.ok(); done(`Yum! The ${A[7].toLowerCase()} ate the ${enName(food).toLowerCase()}.|${A[2]}吃了${food.n}，好好吃！`); await wait(900); if (alive()) teach(food);
  } else if (k === 'drink') {
    pf.classList.add('drink'); for (let n = 0; n < 4; n++) { await wait(500); if (!alive()) return; fxAt('💧', it.x + .5, it.y + .5, 30); }
    S.ok(); done('Glug glug! All done drinking.|咕嚕咕嚕，喝飽了！');
  } else if (k === 'run') {
    gEl.classList.add('spin'); pf.classList.add('runfast'); for (let n = 0; n < 6; n++) { await wait(700); if (!alive()) return; if (n % 2) fxAt('💨', it.x, it.y + .5, 20); }
    gEl.classList.remove('spin'); S.win(); done('So many laps! Great running!|跑了好多圈，好厲害！'); await go(X + .2, Y + .5, 0);
  } else if (k === 'sleep') {
    el.classList.add('hid'); for (let n = 0; n < 4; n++) { await wait(800); if (!alive()) return; fxAt('💤', it.x + .6, it.y + .4, 60); }
    S.ok(); done('Good nap! Big stretch!|睡飽了，伸個懶腰～'); await go(X, Y + .45, 0);
  } else if (k === 'roll') {
    el.classList.add('hid'); const items = prItems(world()); G = PG; const base = P(it.x + .5, it.y + .5);
    for (let n = 0; n < 3; n++) { const f = freeSpot(items), p = P(f.x, f.y); gEl.classList.remove('bounce'); gEl.style.transition = 'transform 1.2s ease-in-out'; gEl.style.transform = `translate(${(p[0] - base[0]).toFixed(1)}px,${(p[1] - base[1]).toFixed(1)}px)`; gEl.classList.add('rolling'); petGo(i, f.x, f.y, 6, 1200); await wait(1300); if (!alive()) return; }
    gEl.style.transform = ''; gEl.classList.remove('rolling'); petGo(i, X, Y + .5, 0, 1200); await wait(1250); S.win(); done('Rolling around is fun!|滾來滾去，好好玩！');
  } else if (k === 'climb') {
    pf.classList.add('walk'); await go(it.x + .5, it.y + .5, 100, 1800); if (!alive()) return; pf.classList.remove('walk'); fxAt('🎉', it.x + .5, it.y + .5, 130); S.win(); await wait(900);
    if (!await go(X, Y, 0, 1600)) return; done('Climbed to the top!|爬到最上面了！');
  } else if (k === 'hide') {
    el.classList.add('hid'); await wait(300); await go(it.x + .95, it.y + .5, 0, 1300); if (!alive()) return; el.classList.remove('hid'); fxAt('👀', it.x + 1, it.y + .5, 40); S.ok(); done('Peekaboo, I found you!|躲貓貓，找到你了！'); await go(it.x + 1.3, it.y + .6, 0);
  } else if (k === 'swing') {
    gEl.classList.add('swinging'); pf.classList.add('swinging'); for (let n = 0; n < 4; n++) { await wait(700); if (!alive()) return; fxAt('🎵', it.x + .5, it.y + .5, 80); }
    gEl.classList.remove('swinging'); S.win(); done('Swinging so high!|盪得好高喔！'); await go(X, Y + .6, 0);
  } else if (k === 'seesaw') {
    gEl.classList.add('rocking'); pf.classList.add('bob'); for (let n = 0; n < 4; n++) { await wait(700); if (!alive()) return; fxAt(n % 2 ? '⬆️' : '⬇️', X, Y, 50); }
    gEl.classList.remove('rocking'); S.win(); done('Up and down on the seesaw!|翹翹板，上上下下！'); await go(X, Y + .6, 0);
  } else if (k === 'cross') {
    await go(it.x + .5, it.y + .5, 32, 1100); if (!alive()) return; fxAt('🌉', it.x + .5, it.y + .5, 60); await go(it.x + 1.05, it.y + .5, 0, 1100); if (!alive()) return; S.ok(); done('Crossed the bridge!|走過小橋了！');
  } else if (k === 'dig') {
    pf.classList.add('dig'); for (let n = 0; n < 5; n++) { await wait(500); if (!alive()) return; fxAt(n % 2 ? '🟡' : '✨', X + (Math.random() - .5) * .5, Y, 20); }
    S.ok(); done('Fun digging! Clean fur too!|挖沙挖得好開心，毛也變乾淨了！'); await go(X, Y + .6, 0);
  } else if (k === 'explore') {
    el.classList.add('hid'); await wait(900); if (!alive()) return; await go(it.x + .3, it.y + .3, 72, 300); if (!alive()) return; el.classList.remove('hid'); fxAt('🎉', it.x + .3, it.y + .3, 110); S.win(); await wait(1300); if (!alive()) return;
    el.classList.add('hid'); await wait(500); await go(X, Y, 0, 300); if (!alive()) return; el.classList.remove('hid'); done('Up the castle tower! What a view!|爬上城堡的高塔，看得好遠！');
  } else if (k === 'rest') {
    el.classList.add('hid'); for (let n = 0; n < 3; n++) { await wait(800); if (!alive()) return; fxAt('💤', it.x + .5, it.y + .5, 60); }
    S.ok(); done('A nice rest in the tent!|在帳篷裡休息好了！');
  } else if (k === 'swim') {
    pf.classList.add('swim'); for (let n = 0; n < 4; n++) { await wait(700); if (!alive()) return; fxAt('💦', X + (n % 2 ? .25 : -.25), Y, 20); }
    S.win(); done('Swimming is so cool!|游泳好涼快！'); await go(X, Y + .6, 0);
  } else if (k === 'jump') {
    await go(it.x + .3, it.y + .5, 66, 700); if (!alive()) return; fxAt('🎉', it.x + .3, it.y + .5, 100); S.win(); await wait(1400); if (!alive()) return; await go(X, Y, 0, 700); done('Jumped up on the perch!|跳上樹枝，好厲害！');
  } else if (k === 'hnap') {
    await go(it.x + .62, it.y + .5, 20, 900); if (!alive()) return; for (let n = 0; n < 4; n++) { await wait(800); if (!alive()) return; fxAt('💤', it.x + .6, it.y + .45, 60); }
    S.ok(); done('What a cozy nap in the little bed!|在小床上睡了個好覺！'); await go(X, Y, 0, 900);
  } else if (k === 'hsit') {
    await go(it.x + .6, it.y + .5, 16, 900); if (!alive()) return; pf.classList.add('bob'); for (let n = 0; n < 3; n++) { await wait(700); if (!alive()) return; fxAt(n % 2 ? '💕' : '😊', it.x + .6, it.y + .5, 56); }
    S.ok(); done('So comfy on the sofa!|坐沙發好舒服！'); await go(X, Y, 0, 900);
  } else if (k === 'hrelax') {
    await go(it.x + .5, it.y + .5, 20, 900); if (!alive()) return; pf.classList.add('swinging'); for (let n = 0; n < 4; n++) { await wait(700); if (!alive()) return; fxAt('🎵', it.x + .5, it.y + .5, 64); }
    S.win(); done('Rocking in the hammock!|在吊床上搖啊搖～'); await go(X, Y, 0, 900);
  } else if (k === 'hslide') {
    pf.classList.add('walk'); await go(it.x + .25, it.y + .5, 48, 1300); if (!alive()) return; pf.classList.remove('walk'); fxAt('🎉', it.x + .25, it.y + .5, 84); await wait(500); if (!alive()) return;
    await go(it.x + 1.1, it.y + .5, 0, 600); if (!alive()) return; fxAt('💨', it.x + 1, it.y + .5, 20); S.win(); done('Wheee! Down the slide!|咻～溜下來了！');
  } else if (k === 'hmaze') {
    for (const [a, b] of [[.75, .75], [.45, .75], [.45, .22], [.2, .22]]) { if (!await go(it.x + a, it.y + b, 4, 700)) return; }
    fxAt('🧀', it.x + .2, it.y + .22, 40); S.win(); done('You found the cheese! Great job!|走出迷宮找到起司了，好聰明！'); await wait(800); if (!alive()) return; await go(it.x + .45, it.y + .75, 4, 900); await go(X, Y, 0, 700);
  } else if (k === 'hdrive') {
    el.classList.add('hid'); const items = prItems(world()); G = PG; const base = P(it.x + .5, it.y + .5);
    for (let n = 0; n < 3; n++) { const f = freeSpot(items), p = P(f.x, f.y); gEl.classList.remove('bounce'); gEl.style.transition = 'transform 1.2s ease-in-out'; gEl.style.transform = `translate(${(p[0] - base[0]).toFixed(1)}px,${(p[1] - base[1]).toFixed(1)}px)`; petGo(i, f.x, f.y, 20, 1200); fxAt('💨', f.x, f.y, 20); await wait(1300); if (!alive()) return; }
    gEl.style.transform = ''; petGo(i, X, Y, 0, 1200); await wait(1250); S.win(); done('Beep beep! What a fun drive!|叭叭！開車兜風好好玩！');
  } else if (k === 'hplay') {
    pf.classList.add('bob'); for (let n = 0; n < 5; n++) { await wait(600); if (!alive()) return; S.tap(); fxAt(n % 2 ? '🎶' : '🎵', it.x + .6 + (Math.random() - .5) * .4, it.y + .5, 70); }
    S.win(); done('What a lovely song!|彈了一首好聽的歌！');
  } else if (PP_DO[k]) { if (!await PP_DO[k]({ i, q, el, it, gEl, pf, X, Y, go, done, alive, A })) return; }
  pf.className = 'pf'; el.classList.remove('hid'); ppActLog(k, A);
  const w = world(); const me = w.animals.find(x => x.id === q.id); if (me) me.joy = Date.now(); saveWorld(w);
  q.busy = false; prBusy = false; sortPets();
}
