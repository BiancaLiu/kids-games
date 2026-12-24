/* 【town/map.js】城市地圖：路、走路、縮放、聖誕老公公、和朋友一起玩 */
/* ===== 小鎮大地圖（城市版）：彎彎的街道、河和橋；可以縮放看整張地圖；點地方用頭像動物走過去，轉彎會說英文；聖誕老公公送禮物；看到其他小朋友 ===== */
const TMW = 1200, TMH = 2000;
const TJ = [[144,153],[576,111],[1056,181],[108,598],[396,500],[732,445],[1086,639],[264,903],[600,848],[948,959],[96,1279],[408,1265],[780,1307],[1116,1237],[216,1654],[564,1682],[924,1626],[132,1890],[600,1904],[1068,1863]];
const TE = [
 [0,1,30],
 [1,2,-40],
 [3,4,-30],
 [4,5,40],
 [5,6,-30],
 [7,8,30],
 [8,9,-40],
 [10,11,-30],
 [11,12,40],
 [12,13,-30],
 [14,15,30],
 [15,16,-40],
 [17,18,-30],
 [18,19,30],
 [0,3,40],
 [1,4,-40],
 [2,6,-40],
 [3,7,-30],
 [4,8,40],
 [5,8,-30],
 [6,9,40],
 [7,11,-40],
 [8,12,30],
 [9,12,-30],
 [9,13,30],
 [10,14,-30],
 [11,15,40],
 [12,16,-40],
 [13,16,30],
 [14,17,-30],
 [15,18,30],
 [16,19,-40],
 [3,10,30],
 [6,13,-40],
 [7,10,-20]
];
const TSLOT = [
 [204,226,0],
 [832,981,6],
 [351,584,18],
 [505,572,3],
 [288,1596,10],
 [136,1697,29],
 [704,790,6],
 [1140,226,16],
 [918,218,1],
 [656,1383,8],
 [1137,1337,28],
 [391,969,5],
 [775,1702,11],
 [634,183,1],
 [484,1212,8],
 [109,1509,25],
 [944,462,4],
 [642,1731,11],
 [204,82,0],
 [193,1334,7],
 [576,700,18],
 [523,426,3],
 [277,1741,10],
 [1089,1721,31],
 [702,938,6],
 [1010,324,16],
 [218,623,2],
 [885,1347,9],
 [1068,1463,28],
 [458,813,5],
 [733,1832,13],
 [777,193,1],
 [510,1366,8],
 [247,1468,25],
 [913,610,4],
 [599,1593,11],
 [345,221,0],
 [290,1184,7],
 [1048,862,20],
 [816,401,4],
 [419,1757,10],
 [159,958,32],
 [843,830,6],
 [156,820,17],
 [174,485,2],
 [938,1185,9],
 [1011,1595,28],
 [535,943,5],
 [876,1822,13],
 [919,71,1],
 [620,1236,8],
 [385,1462,26],
 [320,830,5],
 [743,1561,11],
 [347,76,0],
 [331,1329,7],
 [61,1375,25],
 [786,545,4],
 [427,1613,10]
]; // 第 i 格（TOWN[i]）蓋在地圖哪裡：[x, y, 門口在哪條路]
const TTREE = [
 [85,44,0],
 [118,52,0],
 [487,45,0],
 [631,34,0],
 [775,36,0],
 [1031,36,1],
 [1095,30,1],
 [483,80,0],
 [999,76,0],
 [1136,138,0],
 [83,169,0],
 [28,226,0],
 [440,214,0],
 [27,331,1],
 [165,313,1],
 [208,314,1],
 [569,310,0],
 [162,370,0],
 [713,357,0],
 [1142,372,1],
 [23,398,0],
 [393,402,1],
 [617,402,0],
 [664,419,1],
 [18,457,0],
 [312,465,1],
 [40,497,0],
 [613,558,1],
 [1044,533,1],
 [594,606,0],
 [41,642,1],
 [17,695,0],
 [303,679,0],
 [723,674,0],
 [769,674,0],
 [818,688,0],
 [1002,674,0],
 [1138,672,0],
 [342,745,0],
 [867,739,0],
 [914,739,1],
 [944,783,0],
 [42,865,0],
 [27,909,1],
 [1050,1005,1],
 [40,1150,1],
 [985,1295,0],
 [765,1432,1],
 [28,1466,0],
 [536,1460,1],
 [917,1451,0],
 [28,1506,0],
 [619,1505,1],
 [1138,1599,1],
 [32,1657,1],
 [871,1707,0],
 [45,1751,1],
 [31,1780,0],
 [109,1801,0],
 [82,1837,1],
 [294,1829,1],
 [1000,1819,0],
 [33,1890,0],
 [1129,1866,1],
 [19,1924,0],
 [91,1923,0],
 [248,1934,0],
 [991,1933,0],
 [1042,1937,0],
 [1074,1912,1],
 [1125,1922,0],
 [214,1979,1],
 [250,1965,0],
 [361,1982,0],
 [406,1985,0],
 [446,1959,0],
 [595,1974,1],
 [628,1965,1],
 [705,1974,1],
 [766,1974,0],
 [812,1972,0],
 [863,1977,0],
 [913,1972,1],
 [1091,1983,1]
];
const TRIVER = [[0,1075],[240,1110],[500,1060],[750,1110],[990,1070],[1200,1095]], TLAKE = [300,360,80,55];
const tmR3 = v => Math.round(v * 1000) / 1000;
let tmTok = 0, tmLastSay = 0, tmSantaRaf = 0, tmGifts = [], tmFriends = {}, tmPresUnsub = null, tmBot = null, tmZ = 0, tmFit = true;
const TM_DIR = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] };
const TM_SAY = {
  left: ['Turn left!', '左轉！', 'tm_left'], right: ['Turn right!', '右轉！', 'tm_right'], back: ['Turn around!', '向後轉！', 'tm_back'], straight: ['Go straight!', '直直走！', 'tm_straight'],
  noroad: ['No road there!', '那邊沒有路喔', 'tm_noroad'], corner: ['Walk to the corner first.', '先走到路口喔', 'tm_corner'], hi: ['Hi, friend!', '嗨，朋友！', 'tm_hi'],
  hoho: ['Ho ho ho! Merry Christmas!', '呵呵呵！聖誕快樂！', 'santa_hohoho'], gift: ['Merry Christmas! Here is a present for you.', '聖誕快樂！這是送你的禮物。', 'santa_gift'], nogift: ['Santa will bring more presents tomorrow.', '聖誕老公公明天會再送禮物喔', 'santa_tomorrow']
};
function isXmas() { const f = get('kg_xmas', ''); if (f === 'on') return true; if (f === 'off') return false; const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 6); }
/* --- 路網：每條路是一條彎彎的曲線，路口把路接起來 --- */
let TME = null, TADJ = null, TDOOR = [];
function tmBuild() {
  if (TME) return TME;
  TME = TE.map(([a, b, bend]) => {
    const A = TJ[a], B = TJ[b], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), c = [mx - dy / L * bend, my + dx / L * bend];
    const n = Math.max(8, Math.ceil(L / 18)), p = [], cum = [0];
    for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; p.push([u * u * A[0] + 2 * u * t * c[0] + t * t * B[0], u * u * A[1] + 2 * u * t * c[1] + t * t * B[1]]); }
    for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return { a, b, p, cum, len: cum[cum.length - 1] };
  });
  TADJ = TJ.map(() => []); TME.forEach((e, i) => { TADJ[e.a].push(i); TADJ[e.b].push(i); });
  TDOOR = TSLOT.map(([x, y, e]) => ({ e, s: tmProj(TME[e], x, y)[1] }));
  return TME;
}
function tmAt(e, s) { s = Math.max(0, Math.min(e.len, s)); let i = 1; while (i < e.cum.length - 1 && e.cum[i] < s) i++; const t = (s - e.cum[i - 1]) / (e.cum[i] - e.cum[i - 1] || 1), A = e.p[i - 1], B = e.p[i]; return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, Math.atan2(B[1] - A[1], B[0] - A[0])]; }
function tmProj(e, x, y) { let best = [1e9, 0]; for (let i = 1; i < e.p.length; i++) { const A = e.p[i - 1], B = e.p[i], dx = B[0] - A[0], dy = B[1] - A[1], L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / L2)), d = Math.hypot(x - A[0] - dx * t, y - A[1] - dy * t); if (d < best[0]) best = [d, e.cum[i - 1] + t * Math.sqrt(L2)]; } return best; }
function tmNearRoad(x, y) { tmBuild(); let best = null; TME.forEach((e, i) => { const [d, s] = tmProj(e, x, y); if (!best || d < best.d) best = { d, e: i, s }; }); return best; }
const tmXY = p => (p.x != null ? [p.x, p.y] : tmAt(tmBuild()[p.e], p.s));
const tmSlot = i => TSLOT[i] || [TMW / 2, TMH / 2, 0];
function tmFixPos(p) { tmBuild(); if (!p || !(p.e >= 0 && p.e < TME.length) || !isFinite(p.s)) { const d = TDOOR[0]; return { e: d.e, s: d.s, d: 'S' }; } return { e: p.e, s: Math.max(0, Math.min(TME[p.e].len, p.s)), d: TM_DIR[p.d] ? p.d : 'S' }; }
let tmKid = null;
/* 從 A 走到 B：在路網上找最短的路（Dijkstra），回傳一段一段的路 */
function tmRoute(A, B) {
  const E = tmBuild();
  if (A.e === B.e) return [{ e: A.e, s0: A.s, s1: B.s }];
  const ea = E[A.e], eb = E[B.e], dist = TJ.map(() => Infinity), prev = TJ.map(() => null), done = TJ.map(() => false);
  dist[ea.a] = A.s; prev[ea.a] = 'A'; if (ea.len - A.s < dist[ea.b]) { dist[ea.b] = ea.len - A.s; prev[ea.b] = 'A'; }
  for (;;) {
    let u = -1; for (let j = 0; j < TJ.length; j++) if (!done[j] && dist[j] < Infinity && (u < 0 || dist[j] < dist[u])) u = j; if (u < 0) break; done[u] = true;
    for (const ei of TADJ[u]) { const e = E[ei], v = e.a === u ? e.b : e.a, d = dist[u] + e.len; if (d < dist[v] - 1e-6) { dist[v] = d; prev[v] = { j: u, e: ei }; } }
  }
  const ca = dist[eb.a] + B.s, cb = dist[eb.b] + eb.len - B.s, end = ca <= cb ? eb.a : eb.b;
  const js = []; let k = end; while (k !== 'A' && k != null && typeof k === 'number') { js.unshift(k); const pv = prev[k]; k = pv === 'A' ? 'A' : pv && pv.j; }
  const segs = [{ e: A.e, s0: A.s, s1: js[0] === ea.a ? 0 : ea.len }];
  for (let i = 1; i < js.length; i++) { const pv = prev[js[i]], e = E[pv.e]; segs.push({ e: pv.e, s0: e.a === js[i - 1] ? 0 : e.len, s1: e.a === js[i - 1] ? e.len : 0 }); }
  segs.push({ e: B.e, s0: end === eb.a ? 0 : eb.len, s1: B.s });
  return segs.filter((g, i) => Math.abs(g.s1 - g.s0) > .5 || i === segs.length - 1);
}
const tmDirOfAng = an => { const c = Math.cos(an), s = Math.sin(an); return Math.abs(c) >= Math.abs(s) ? (c > 0 ? 'E' : 'W') : (s > 0 ? 'S' : 'N'); };
function tmTurn(from, to) { if (!from || from === to) return 'straight'; const a = TM_DIR[from], b = TM_DIR[to]; if (a[0] * b[0] + a[1] * b[1] < 0) return 'back'; return a[0] * b[1] - a[1] * b[0] > 0 ? 'right' : 'left'; }
function tmTurnAng(a1, a2) { let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) < .7) return 'straight'; if (Math.abs(d) > 2.5) return 'back'; return d > 0 ? 'right' : 'left'; }
function tmBubble(el, en, zh, ms = 1700) {
  if (!el) return; let b = el.querySelector('.tbub'); if (!b) { b = document.createElement('span'); b.className = 'tbub'; el.appendChild(b); }
  b.innerHTML = `${esc(en)}${zh ? `<small>${esc(zh)}</small>` : ''}`; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
  clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), ms);
}
function tmSpeak(k, el) { const s = TM_SAY[k]; if (!s) return; tmLastSay = Date.now(); tmBubble(el || $('tkid'), s[0], s[1]); speak(s[0], s[2]); }
function tmFace(el, d) { if (!el) return; el.classList.toggle('flip', d === 'E'); el.dataset.d = d; }
function tmSaveKid() { tmKid = { e: tmKid.e, s: tmR3(tmKid.s), d: tmKid.d }; put('kg_tkid2', tmKid); tmPresSend(); tmNear(); }
const tmPlace = (el, p) => { if (!el) return; const [x, y] = tmXY(p); el.style.left = x.toFixed(1) + 'px'; el.style.top = y.toFixed(1) + 'px'; };
/* 走路：比以前快很多（再遠也大約 2 秒走到），轉彎時說英文但不停下來 */
async function tmWalk(target, sayTurns = true) {
  const tok = ++tmTok, el = $('tkid'); if (!el) return false; const E = tmBuild();
  const segs = tmRoute(tmKid, target), L = segs.reduce((n, g) => n + Math.abs(g.s1 - g.s0), 0);
  if (L < 2) { tmKid = { e: target.e, s: target.s, d: tmKid.d }; tmPlace(el, tmKid); tmSaveKid(); return tok === tmTok; }
  const dur = Math.min(2300, Math.max(350, L / .75)), v = L / dur;
  el.classList.add('walk'); $('tnear').innerHTML = '';
  let lastAng = null;
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i], e = E[g.e], len = Math.abs(g.s1 - g.s0); if (len < .5) continue;
    const dir = g.s1 > g.s0 ? 1 : -1, ang0 = tmAt(e, g.s0 + dir * Math.min(12, len))[2] + (dir < 0 ? Math.PI : 0);
    if (sayTurns && lastAng != null && Date.now() - tmLastSay > 1300) { const tn = tmTurnAng(lastAng, ang0); if (tn === 'left' || tn === 'right') tmSpeak(tn); }
    const T = Math.max(40, len / v), t0 = performance.now();
    const ok = await new Promise(res => {
      const step = now => {
        if (tok !== tmTok || !$('tkid')) return res(false);
        const t = Math.min(1, (now - t0) / T), s = g.s0 + (g.s1 - g.s0) * t, at = tmAt(e, s), an = at[2] + (dir < 0 ? Math.PI : 0);
        tmKid.e = g.e; tmKid.s = s; const d = tmDirOfAng(an); if (d !== tmKid.d) { tmKid.d = d; tmFace(el, d); }
        el.style.left = at[0].toFixed(1) + 'px'; el.style.top = at[1].toFixed(1) + 'px'; tmFollow(at[0], at[1]);
        if (t < 1) requestAnimationFrame(step); else res(true);
      }; requestAnimationFrame(step);
    });
    if (!ok) { el.classList.remove('walk'); tmSaveKid(); return false; }
    lastAng = tmAt(e, g.s1 - dir * Math.min(12, len))[2] + (dir < 0 ? Math.PI : 0);
  }
  tmKid.e = target.e; tmKid.s = target.s;
  el.classList.remove('walk'); tmSaveKid(); return true;
}
function tmDoorOf(i) { tmBuild(); const d = TDOOR[i] || TDOOR[0]; return { e: d.e, s: d.s }; }
function tmCellName(t) { const tag = t.querySelector('.tag'); if (!tag) return ['', '']; const zh = tag.querySelector('.zb'); return [tag.firstChild ? tag.firstChild.textContent.trim() : '', zh ? zh.textContent.trim() : '']; }
function tmCellKey(t) { if (t.dataset.shop) return 'shop_' + t.dataset.shop; if (t.dataset.place) return t.dataset.place; return ''; }
async function tmGoCell(t) {
  const i = [...$('town').children].indexOf(t); if (i < 0) return;
  if (!await tmWalk(tmDoorOf(i))) return;
  const [en, zh] = tmCellName(t), key = tmCellKey(t); tmFace($('tkid'), 'S'); tmBubble($('tkid'), en, zh, 1200);
  if (key && (t.dataset.shop || t.dataset.place)) speak(en, key);
  await wait(450); if ($('townView').hidden) return; townAct(t);
}
function tmGoPoint(x, y) {
  const g = tmGifts.find(q => { const [gx, gy] = tmXY(q); return Math.hypot(gx - x, gy - y) < 40; }); if (g) return tmGetGift(g.id);
  const r = tmNearRoad(x, y); if (!r || r.d > 160) return;
  S.tap(); tmWalk({ e: r.e, s: r.s });
}
/* 箭頭：沿著路走到下一個門口或路口；在路口就選最接近箭頭方向的那條路 */
function tmStops(ei) { const e = tmBuild()[ei], out = [0, e.len]; TDOOR.forEach((d, i) => { if (d.e === ei && i < $('town').children.length) out.push(d.s); }); return out.sort((a, b) => a - b); }
async function tmStep(d) {
  const el = $('tkid'); if (!el) return; const E = tmBuild(), k = tmKid, v = TM_DIR[d];
  const opts = [], e0 = E[k.e];
  const atJ = k.s < 3 ? e0.a : k.s > e0.len - 3 ? e0.b : -1;
  const look = (ei, from, dir) => { const e = E[ei], a = tmAt(e, from + dir * Math.min(30, e.len))[2] + (dir < 0 ? Math.PI : 0); return [Math.cos(a) * v[0] + Math.sin(a) * v[1], a]; };
  if (atJ >= 0) for (const ei of TADJ[atJ]) { const e = E[ei], from = e.a === atJ ? 0 : e.len, dir = from === 0 ? 1 : -1, [dot, a] = look(ei, from, dir); opts.push({ ei, from, dir, dot, a }); }
  else for (const dir of [1, -1]) { const [dot, a] = look(k.e, k.s, dir); opts.push({ ei: k.e, from: k.s, dir, dot, a }); }
  opts.sort((p, q) => q.dot - p.dot); const o = opts[0];
  if (!o || o.dot < .3) { S.no(); return tmSpeak('noroad'); }
  const st = tmStops(o.ei), to = o.dir > 0 ? st.find(s => s > o.from + 2) : [...st].reverse().find(s => s < o.from - 2);
  if (to == null) { S.no(); return tmSpeak('noroad'); }
  const nd = tmDirOfAng(o.a), turn = tmTurn(k.d, nd); S.tap();
  if (turn !== 'straight' || Date.now() - tmLastSay > 2500) tmSpeak(turn);
  tmKid = { e: o.ei, s: o.from, d: nd }; tmFace(el, nd); await tmWalk({ e: o.ei, s: to }, false);
}
function tmNear() {
  const box = $('tnear'); if (!box || !tmKid) return; const cells = [...$('town').children], [kx, ky] = tmXY(tmKid), out = [];
  cells.forEach((t, i) => { const dd = TDOOR[i]; if (!dd) return; const [x, y] = tmXY(dd), d = Math.hypot(x - kx, y - ky); if (d < 75) out.push([d, i, t]); });
  out.sort((a, b) => a[0] - b[0]);
  box.innerHTML = out.slice(0, 2).map(([, i, t]) => { const [en, zh] = tmCellName(t), e = (t.querySelector('b') || {}).textContent || '🏠'; return `<button class="btn small" data-near="${i}">🚪 ${esc(e)} ${esc(en)} <span class="zh">${esc(zh)}</span></button>`; }).join('');
}
/* 走路的是自己的頭像動物（登入時選的那隻），沒有登入就用小狗 */
function tmAvatar() {
  const kids = get('cloud_kids', []) || [], id = get('cloud_kid', ''), k = (Array.isArray(kids) && kids.find(x => x && x.id === id)) || (id && get('cloud_doc_' + id, null));
  const e = k && k.emoji ? String(k.emoji) : '🐶'; return e === '🐹' ? '\uE0B0' : e;
}
/* --- 畫地圖（地面、河、湖、橋、路、樹、廣場），只要畫一次 --- */
function tmDrawMap() {
  const E = tmBuild(), xm = isXmas(), P = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const rv = []; for (let i = 0; i < TRIVER.length - 1; i++) for (let k = 0; k < 12; k++) { const t = k / 12, a = TRIVER[i], b = TRIVER[i + 1], y = a[1] + (b[1] - a[1]) * t + Math.sin((a[0] + (b[0] - a[0]) * t) / 70) * 8; rv.push([a[0] + (b[0] - a[0]) * t, y]); } rv.push(TRIVER[TRIVER.length - 1]);
  const nearR = (x, y) => rv.some(p => Math.hypot(p[0] - x, p[1] - y) < 50);
  let s = `<svg viewBox="0 0 ${TMW} ${TMH}" width="${TMW}" height="${TMH}" aria-hidden="true"><rect width="${TMW}" height="${TMH}" fill="${xm ? '#eef4f8' : '#bfe3a0'}"/>`;
  s += `<rect x="40" y="1180" width="300" height="250" rx="60" fill="${xm ? '#e3ecf2' : '#a9d68a'}" opacity=".7"/><rect x="760" y="40" width="380" height="220" rx="70" fill="${xm ? '#e3ecf2' : '#d4e9b5'}" opacity=".8"/>`;
  s += `<polyline points="${P(rv)}" fill="none" stroke="#4fa9d8" stroke-width="92" stroke-linejoin="round"/><polyline points="${P(rv)}" fill="none" stroke="#7fd0f5" stroke-width="70" stroke-linejoin="round"/>`;
  s += `<ellipse cx="${TLAKE[0]}" cy="${TLAKE[1]}" rx="${TLAKE[2] + 6}" ry="${TLAKE[3] + 6}" fill="#4fa9d8"/><ellipse cx="${TLAKE[0]}" cy="${TLAKE[1]}" rx="${TLAKE[2]}" ry="${TLAKE[3]}" fill="${xm ? '#cfe8f7' : '#7fd0f5'}"/><text x="${TLAKE[0] - 20}" y="${TLAKE[1] + 12}" font-size="30">🦆</text>`;
  TSLOT.forEach(([x, y], i) => { if (i >= TOWN.length) return; const [dx, dy] = tmXY(TDOOR[i]); s += `<line x1="${dx.toFixed(1)}" y1="${dy.toFixed(1)}" x2="${x}" y2="${y}" stroke="#e9e1cc" stroke-width="18" stroke-linecap="round"/>`; });
  for (const e of E) { const br = e.p.filter(p => nearR(p[0], p[1])); if (br.length > 1) s += `<polyline points="${P(br)}" fill="none" stroke="#8d6e63" stroke-width="64" stroke-linecap="butt"/>`; }
  for (const e of E) s += `<polyline points="${P(e.p)}" fill="none" stroke="#e9e1cc" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const e of E) s += `<polyline points="${P(e.p)}" fill="none" stroke="${xm ? '#a7aeb8' : '#8d8f97'}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const e of E) s += `<polyline points="${P(e.p)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-dasharray="14 12"/>`;
  const pl = TJ[8]; s += `<circle cx="${pl[0]}" cy="${pl[1]}" r="52" fill="#e9e1cc"/><circle cx="${pl[0]}" cy="${pl[1]}" r="30" fill="#7fd0f5" stroke="#fff" stroke-width="5"/><text x="${pl[0] - 17}" y="${pl[1] + 11}" font-size="32">⛲</text>`;
  TTREE.forEach(([x, y, k], n) => { s += `<text x="${x - 17}" y="${y + 14}" font-size="34">${xm && n % 3 === 0 ? '🎄' : k ? '🌲' : '🌳'}</text>`; });
  if (xm) for (let n = 0; n < 260; n++) s += `<circle cx="${((n * 97) % 1000) / 1000 * TMW}" cy="${((n * 61) % 1000) / 1000 * TMH}" r="${1.5 + n % 3}" fill="#fff" opacity=".8"/>`;
  $('troads').innerHTML = s + '</svg>';
}
/* --- 縮放：一開始看到整張地圖；＋－、兩根手指捏、或 Ctrl＋滾輪都可以放大縮小 --- */
// 「整張地圖」＝地圖填滿整個寬度（寬螢幕不再只佔左邊一條），比畫面高的部分上下捲動
const tmFitZ = () => { const v = $('tview'); return v ? v.clientWidth / TMW : .3; };
function tmZoom(z, cx, cy) {
  const v = $('tview'), sz = $('tsizer'), w = $('tmapwrap'); if (!v || !sz) return; const f = tmFitZ();
  z = Math.max(f, Math.min(1.4, z)); const old = tmZ || f;
  if (cx == null) { cx = v.clientWidth / 2; cy = v.clientHeight / 2; }
  const wx = (v.scrollLeft + cx) / old, wy = (v.scrollTop + cy) / old;
  tmZ = z; tmFit = z <= f + 1e-3;
  sz.style.width = (TMW * z) + 'px'; sz.style.height = (TMH * z) + 'px'; w.style.transform = `scale(${z})`;
  const k = Math.max(1, Math.min(2.6, .62 / z)); w.style.setProperty('--k', k.toFixed(3));
  $('tbox').classList.toggle('far', z < .5);
  v.scrollLeft = wx * z - cx; v.scrollTop = wy * z - cy;
  $('tzfit').hidden = tmFit; if ($('tzhint')) $('tzhint').hidden = !tmFit;
}
function tmFollow(x, y) {
  const v = $('tview'); if (!v) return; const z = tmZ, sx = x * z - v.scrollLeft, sy = y * z - v.scrollTop, m = .2;
  if (sx < v.clientWidth * m || sx > v.clientWidth * (1 - m)) v.scrollLeft += (sx - v.clientWidth / 2) * .12;
  if (sy < v.clientHeight * m || sy > v.clientHeight * (1 - m)) v.scrollTop += (sy - v.clientHeight / 2) * .12;
}
function tmCenterOn(x, y) { const v = $('tview'); if (!v) return; v.scrollLeft = x * tmZ - v.clientWidth / 2; v.scrollTop = y * tmZ - v.clientHeight / 2; }
(function tmZoomUi() {
  const v = $('tview'); if (!v) return; let pinch = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const w = $('tmapwrap'), mid = (t, r) => [(t[0].clientX + t[1].clientX) / 2 - r.left, (t[0].clientY + t[1].clientY) / 2 - r.top];
  const pinchEnd = () => { if (!pinch) return; const p = pinch; pinch = null; w.style.transformOrigin = ''; w.style.transform = `scale(${p.z0})`; w.style.willChange = '';
    if (p.z == null) return; const f = tmFitZ(), z = Math.max(f, Math.min(1.4, p.z)); tmZoom(z, p.c[0], p.c[1]); v.scrollLeft = p.wx * tmZ - p.c[0]; v.scrollTop = p.wy * tmZ - p.c[1]; };
  v.addEventListener('touchstart', e => { if (e.touches.length === 2) { const r = v.getBoundingClientRect(), c = mid(e.touches, r), z0 = tmZ || tmFitZ(); pinch = { d: dist(e.touches), z0, z: null, c, sl: v.scrollLeft, st: v.scrollTop, wx: (v.scrollLeft + c[0]) / z0, wy: (v.scrollTop + c[1]) / z0 }; w.style.willChange = 'transform'; } }, { passive: true });
  v.addEventListener('touchmove', e => { if (!pinch || e.touches.length !== 2) return; e.preventDefault(); const r = v.getBoundingClientRect(), c = mid(e.touches, r), f = tmFitZ();
    const z = Math.max(f * .85, Math.min(1.6, pinch.z0 * dist(e.touches) / pinch.d)); pinch.z = z; pinch.c = c;
    const tx = c[0] + pinch.sl - pinch.wx * z, ty = c[1] + pinch.st - pinch.wy * z; w.style.transformOrigin = '0 0'; w.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z.toFixed(4)})`; }, { passive: false });
  v.addEventListener('touchend', e => { if (e.touches.length < 2) pinchEnd(); });
  v.addEventListener('touchcancel', pinchEnd);
  v.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const r = v.getBoundingClientRect(); tmZoom(tmZ * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  $('tzoom').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; S.tap();
    if (b.dataset.z === 'in') { if (tmFit && tmKid) { const [x, y] = tmXY(tmKid); tmZoom(Math.max(tmZ * 1.6, .55)); tmCenterOn(x, y); } else tmZoom(tmZ * 1.4); }
    else if (b.dataset.z === 'out') tmZoom(tmZ / 1.4); else tmZoom(0);
  });
})();
function tmAfter() {
  const xm = isXmas(); $('v-house').classList.toggle('xmas', xm);
  $('xban').hidden = !xm;
  if (xm) { const d = new Date(), y = d.getMonth() === 11 ? d.getFullYear() : d.getFullYear() - 1, left = Math.ceil((new Date(y, 11, 25) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); $('xban').innerHTML = `🎄 Merry Christmas! <span class="zh">聖誕快樂！</span> ${left > 0 ? `<small>${left} day${left > 1 ? 's' : ''} to Christmas <span class="zh">再 ${left} 天就是聖誕節</span></small>` : ''}<small>🎅 Santa is giving presents on the street. Tap a 🎁! <span class="zh">聖誕老公公在街上送禮物，點 🎁 去拿！</span></small>`; }
  tmBuild(); if (!tmKid) tmKid = tmFixPos(get('kg_tkid2', null));
  tmDrawMap();
  requestAnimationFrame(() => {
    tmZoom(tmFit ? 0 : tmZ); if (tmKid) { const [x, y] = tmXY(tmKid); tmCenterOn(x, y); }
    let lay = $('tlayer'); lay.querySelectorAll('.tkid,.tgift').forEach(x => x.remove());
    lay.insertAdjacentHTML('beforeend', `<span class="tkid" id="tkid"><i>${esc(tmAvatar())}</i><em>Me <span class="zh">我</span></em></span>`);
    tmPlace($('tkid'), tmKid); tmFace($('tkid'), tmKid.d); tmNear();
    tmGifts.forEach(tmDrawGift); Object.keys(tmFriends).forEach(id => tmDrawFriend(tmFriends[id]));
    tmSantaStart(); tmPresStart();
  });
}
window.addEventListener('resize', () => { if (!$('townView') || $('townView').hidden || $('v-house').hidden) return; tmZoom(tmFit ? 0 : tmZ); });
$('tpad').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.step) return tmStep(b.dataset.step);
  if (b.dataset.near != null) { S.tap(); const t = $('town').children[+b.dataset.near]; if (t) tmGoCell(t); }
});
$('tlayer').addEventListener('click', e => {
  const s = e.target.closest('.tsanta'); if (s) { S.tap(); return tmSpeak('hoho', s); }
  const g = e.target.closest('.tgift'); if (g) return tmGetGift(g.dataset.id);
  const f = e.target.closest('.tfriend'); if (f) { S.tap(); const fr = Object.values(tmFriends).find(x => x.cid === f.dataset.cid); tmBubble($('tkid'), `Hi, ${fr ? fr.name : 'friend'}!`, '嗨！'); speak('Hi, friend!', 'tm_hi'); tmPresSend('hi'); }
});

/* --- 聖誕老公公：坐雪橇沿著彎彎的路一直繞，偶爾在路口放禮物 --- */
const SANTA = { e: 0, s: 0, dir: 1, last: 0, drop: 0 };
function tmSantaStart() {
  cancelAnimationFrame(tmSantaRaf); const lay = $('tlayer'); if (!lay) return;
  if (!isXmas()) { lay.querySelectorAll('.tsanta,.tgift').forEach(x => x.remove()); tmGifts = []; return; }
  if (!$('tsanta')) lay.insertAdjacentHTML('beforeend', '<button class="tsanta" id="tsanta" aria-label="Santa Claus"><i>🦌🦌<svg class="tsl" viewBox="0 -10 64 66" aria-hidden="true"><path d="M6 22q0-12 9-12t9 12z" fill="#8d6e63"/>' + xSanta(36, 34, 40) + '<path d="M8 22h42q8 0 8 10v6H14q-6 0-6-8z" fill="#c62828" stroke="#ffd740" stroke-width="2"/><path d="M16 38v6M46 38v6" stroke="#ffd740" stroke-width="3"/><path d="M4 46h52q8 0 8-8" fill="none" stroke="#ffd740" stroke-width="3" stroke-linecap="round"/></svg></i></button>');
  const E = tmBuild(); SANTA.last = performance.now(); SANTA.drop = SANTA.drop || performance.now() + 6000;
  const tick = now => {
    const el = $('tsanta'); if (!el || $('townView').hidden || $('v-house').hidden) return;
    const dt = Math.min(100, now - SANTA.last); SANTA.last = now; let e = E[SANTA.e];
    SANTA.s += SANTA.dir * dt * .09;
    if (SANTA.s <= 0 || SANTA.s >= e.len) {
      const j = SANTA.s <= 0 ? e.a : e.b, opts = TADJ[j].filter(i => i !== SANTA.e), ni = opts.length ? opts[Math.floor(Math.random() * opts.length)] : SANTA.e, ne = E[ni];
      if (now > SANTA.drop) { SANTA.drop = now + 18000; tmDropGift({ e: SANTA.e, s: SANTA.s <= 0 ? 0 : e.len }); }
      SANTA.e = ni; SANTA.dir = ne.a === j ? 1 : -1; SANTA.s = SANTA.dir > 0 ? 0 : ne.len; e = ne;
    }
    const at = tmAt(e, SANTA.s); el.style.left = at[0].toFixed(1) + 'px'; el.style.top = at[1].toFixed(1) + 'px';
    el.classList.toggle('flip', Math.cos(at[2]) * SANTA.dir > 0);
    tmSantaRaf = requestAnimationFrame(tick);
  };
  tmSantaRaf = requestAnimationFrame(tick);
}
const santaDay = () => { const s = get('kg_santa', {}); return s.day === todayKey() ? s.n || 0 : 0; };
const SANTA_MAX = 5;
function tmDropGift(p) {
  if (tmGifts.length >= 3 || santaDay() + tmGifts.length >= SANTA_MAX) return;
  const [x, y] = tmXY(p), [kx, ky] = tmXY(tmKid); if (Math.hypot(x - kx, y - ky) < 30) return;
  if (tmGifts.some(q => { const [a, b] = tmXY(q); return Math.hypot(a - x, b - y) < 30; })) return;
  const g = { id: uid('g'), e: p.e, s: p.s };
  tmGifts.push(g); tmDrawGift(g); const el = $('gift_' + g.id); if (el) el.classList.add('drop');
}
function tmDrawGift(g) { const lay = $('tlayer'); if (!lay || $('gift_' + g.id)) return tmPlace($('gift_' + g.id), g); lay.insertAdjacentHTML('beforeend', `<button class="tgift" id="gift_${g.id}" data-id="${g.id}" aria-label="Present">🎁</button>`); tmPlace($('gift_' + g.id), g); }
let tmGiftBusy = false;
async function tmGetGift(id) {
  const g = tmGifts.find(q => q.id === id); if (!g || tmGiftBusy) return; S.tap();
  if (!await tmWalk({ e: g.e, s: g.s })) return;
  if (!tmGifts.includes(g)) return; tmGiftBusy = true;
  tmGifts = tmGifts.filter(q => q !== g); const el = $('gift_' + id); if (el) el.remove();
  if (santaDay() >= SANTA_MAX) { tmGiftBusy = false; return tmSpeak('nogift'); }
  put('kg_santa', { day: todayKey(), n: santaDay() + 1 });
  const pool = XMAS_GIFTS.map(k => THINGS.find(x => x[0] === k)).filter(Boolean);
  let html, inf = null;
  if (Math.random() < .55 || !pool.length) { const n = rnd(3, 10); addLed('santa', { coin: n }, id); html = `<div class="big">${xSantaSvg(46, 84)}🎁</div><p>Ho ho ho! Santa gave you ${n} coins!<span class="zb">聖誕老公公送你 ${n} 金幣！</span></p>`; confetti(['🎁', '💰', '❄️', '⭐']); }
  else { const it = pool[rnd(0, pool.length - 1)], w = world(); w.things = w.things || {}; w.things[it[0]] = (w.things[it[0]] || 0) + 1; saveWorld(w); inf = { e: it[1], n: it[2], en: it[3], sor: it[0] }; html = `<div class="big">${xSantaSvg(46, 84)} ${it[1]}</div><p>Ho ho ho! A present for you: ${esc(it[3])}!<span class="zb">聖誕老公公送你：${esc(it[2])}！可以擺進房子裡。</span></p>`; confetti(['🎁', it[1], '❄️']); }
  S.win(); speak(TM_SAY.gift[0], TM_SAY.gift[2]); paintBar();
  await dialog(html + `<p style="font-size:14px">Presents today: ${santaDay()} / ${SANTA_MAX}<span class="zb">今天拿到 ${santaDay()} / ${SANTA_MAX} 個禮物</span></p>`, [['Thank you, Santa! <span class="zb">謝謝聖誕老公公！</span>', 'blue']]);
  tmGiftBusy = false; if (inf) teach(inf);
}

/* --- 一起玩：登入的小朋友在同一張地圖上看到彼此（雲端 town/main/players） --- */
function tmPresApi() { if (tmBot) return tmBot; try { const T = window.KGCloud && window.KGCloud.town; return T && T.me() ? T : null; } catch (e) { return null; } }
let tmPresT = 0, tmPresQ = null, tmPresLast = '';
/* 安全：小鎮暱稱（從清單選，不用帳號名字）、躲起來、不想看到他；位置最快每 2 秒送一次，沒移動就不送 */
const TM_NICKS = [['🐰', '快樂兔兔'], ['🐻', '小熊'], ['🐱', '小貓咪'], ['🐶', '小狗狗'], ['🐼', '熊貓'], ['🦊', '小狐狸'], ['🐧', '企鵝'], ['🐸', '青蛙'], ['🦁', '小獅子'], ['🐨', '無尾熊'], ['🐯', '小老虎'], ['🐥', '小雞']];
function tmNick() { let n = get('kg_tnick', null); if (!n || !TM_NICKS[n.i]) { n = { i: rnd(0, TM_NICKS.length - 1) }; put('kg_tnick', n); } return TM_NICKS[n.i]; }
const tmHidden = () => get('kg_thide', false) === true;
const tmBlocked = () => { const b = get('kg_tblock', []); return Array.isArray(b) ? b : []; };
function tmPresSend(say, force) {
  const T = tmPresApi(); if (!T || !tmKid) return; const [x, y] = tmXY(tmKid), nk = tmNick(), hide = tmHidden();
  const p = hide ? { hide: true } : { gx: x / 100, gy: y / 100, d: tmKid.d, say: say || '', nick: nk[1], emo: nk[0] }; // 位置用「世界座標 ÷ 100」送出
  const key = hide ? 'h' : [p.gx.toFixed(2), p.gy.toFixed(2), p.d, p.nick].join('|');
  if (hide && !force && tmPresLast === 'h') return;
  const go = () => { tmPresT = Date.now(); tmPresQ = null; tmPresLast = key; try { T.move(p); } catch (e) {} };
  clearTimeout(tmPresQ);
  if (!force && !say && key === tmPresLast && Date.now() - tmPresT < 55000) return; // 沒移動：只每 60 秒報一次平安
  if (say || force || Date.now() - tmPresT > 2000) go(); else tmPresQ = setTimeout(go, 2000);
}
function tmSafeUI() {
  const h = tmHidden(), nk = tmNick(), bl = tmBlocked(), box = $('tSafe'); if (!box) return;
  $('tHide').setAttribute('aria-pressed', h); $('tHide').innerHTML = h ? '👀 Show me <span class="zh">不躲了</span>' : '🙈 Hide me <span class="zh">躲起來</span>';
  const fr = Object.values(tmFriends);
  box.innerHTML = `<p>我的暱稱：<b>${nk[0]} ${esc(nk[1])}</b> <button class="btn ghost small" data-sf="nick">🔄 換一個</button></p>` +
    `<p>${h ? '🙈 你躲起來了，朋友看不到你。' : '朋友看得到你的暱稱和位置。'}</p>` +
    (fr.length ? `<p>不想看到他：</p>` + fr.map(f => `<button class="btn ghost small" data-sf="block" data-pid="${esc(f.pid)}">🚫 ${esc(f.emoji)} ${esc(f.name)}</button>`).join(' ') : '') +
    (bl.length ? `<p>不看的人（${bl.length}）：<button class="btn ghost small" data-sf="clear">↩️ 全部恢復</button></p>` : '');
}
document.addEventListener('click', e => {
  const b = e.target.closest('#tHide,#tSafeBtn,[data-sf]'); if (!b) return; S.tap();
  if (b.id === 'tHide') { put('kg_thide', !tmHidden()); tmPresLast = ''; tmPresSend('', true); }
  else if (b.id === 'tSafeBtn') { const bx = $('tSafe'); bx.hidden = !bx.hidden; }
  else if (b.dataset.sf === 'nick') { const n = get('kg_tnick', { i: 0 }); put('kg_tnick', { i: (n.i + 1) % TM_NICKS.length }); tmPresSend('', true); }
  else if (b.dataset.sf === 'block') { const bl = tmBlocked(); if (!bl.includes(b.dataset.pid)) bl.push(b.dataset.pid); put('kg_tblock', bl.slice(-100)); for (const cid of Object.keys(tmFriends)) if (tmFriends[cid].pid === b.dataset.pid) { const el = $('fr_' + cid); if (el) el.remove(); delete tmFriends[cid]; } }
  else if (b.dataset.sf === 'clear') put('kg_tblock', []);
  tmSafeUI();
});
function tmPresStart() {
  if (tmPresUnsub) return; const T = tmPresApi();
  if (!T) { clearTimeout(tmPresStart.t); tmPresStart.t = setTimeout(() => { if (!$('v-house').hidden && !$('townView').hidden) tmPresStart(); }, 5000); return; }
  const me = T.me(); tmPresSend();
  tmPresUnsub = T.join(list => {
    if (!list) return; const now = Date.now(), seen = new Set();
    for (const p of list) {
      if (!p || p.id === me.pid || now - (p.t || 0) > 180000 || tmBlocked().includes(p.id)) continue; const cid = String(p.id).replace(/[^a-z0-9]/gi, '').slice(-24); seen.add(cid);
      const old = tmFriends[cid], f = { cid, pid: p.id, name: String(p.name || 'Friend').slice(0, 20), emoji: String(p.emoji || '🐶').slice(0, 8).replace('🐹', '\uE0B0'), x: Math.max(0, Math.min(TMW, (+p.gx || 0) * 100)), y: Math.max(0, Math.min(TMH, (+p.gy || 0) * 100)), d: p.d || 'S', say: p.say || '', st: p.t || 0 };
      tmFriends[cid] = f; tmDrawFriend(f, old);
    }
    for (const cid of Object.keys(tmFriends)) if (!seen.has(cid)) { const el = $('fr_' + cid); if (el) el.remove(); delete tmFriends[cid]; }
    tmSafeUI();
    $('tfriends').innerHTML = Object.keys(tmFriends).length ? `👫 ${Object.values(tmFriends).map(f => esc(f.name)).join(', ')} ${Object.keys(tmFriends).length > 1 ? 'are' : 'is'} in town! <span class="zh">也在小鎮裡！點他們打招呼</span>` : '';
  });
  setInterval(() => { if (!$('v-house').hidden && !$('townView').hidden) tmPresSend(); }, 60000);
}
function tmDrawFriend(f, old) {
  const lay = $('tlayer'); if (!lay) return; let el = $('fr_' + f.cid);
  if (!el) { lay.insertAdjacentHTML('beforeend', `<button class="tfriend" id="fr_${f.cid}" data-cid="${f.cid}" aria-label="${esc(f.name)}"><i>${esc(f.emoji)}</i><em>${esc(f.name)}</em></button>`); el = $('fr_' + f.cid); el.style.transition = 'none'; tmPlace(el, f); void el.offsetWidth; el.style.transition = ''; }
  else tmPlace(el, f);
  el.classList.toggle('flip', f.d === 'E');
  if (f.say === 'hi' && (!old || old.st !== f.st)) tmBubble(el, `Hi! 👋`, '嗨！');
}
/* 大人試玩：假裝有一個朋友在玩（不用登入） */
function tmStartBot() {
  const list = [{ id: 'bot_1', name: '小美', emoji: '🐰', gx: 6, gy: 8, d: 'S', say: '', t: Date.now() }]; let cb = null;
  tmBot = { me: () => ({ pid: 'me_local' }), join: f => { cb = f; f(list); return () => {}; }, move: p => { if (p.say === 'hi') setTimeout(() => { list[0].say = 'hi'; list[0].t = Date.now(); cb && cb(list); }, 900); } };
  setInterval(() => { const b = list[0], E = tmBuild(), e = E[rnd(0, E.length - 1)], at = tmAt(e, Math.random() * e.len); b.gx = at[0] / 100; b.gy = at[1] / 100; b.d = ['E', 'W', 'S', 'N'][rnd(0, 3)]; b.say = ''; b.t = Date.now(); cb && cb(list); }, 3500);
  if (tmPresUnsub) { try { tmPresUnsub(); } catch (e) {} tmPresUnsub = null; }
}
