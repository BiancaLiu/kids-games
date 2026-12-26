/* 【mj.js】台灣 16 張麻將：規則、算台、電腦對手。只算分數。
   牌的編號：0～8 一到九萬、9～17 筒、18～26 條、27～30 東南西北、31 中、32 發、33 白、34～41 春夏秋冬梅蘭竹菊。
   胡牌：五組（順子、刻子或槓）加一對。沒有要求最少幾台。台數表在 TAI，各家規則不同，這裡取最常見的。 */
(function (root) {
const NUM = '一二三四五六七八九', NAME = [...[...NUM].map(x => x + '萬'), ...[...NUM].map(x => x + '筒'), ...[...NUM].map(x => x + '條'), '東風', '南風', '西風', '北風', '紅中', '發財', '白板', '春', '夏', '秋', '冬', '梅', '蘭', '竹', '菊'], WIND = '東南西北', KEEP = 16, BASE = 3;
const isF = t => t >= 34, isZ = t => t >= 27 && t < 34, suit = t => t / 9 | 0;
const TAI = { dealer: ['莊家', 1], streak: ['連莊', 2], zimo: ['自摸', 1], clean: ['門清', 1], cleanzimo: ['門清自摸', 3], single: ['獨聽', 1], round: ['圈風', 1], seat: ['門風', 1], dragon: ['三元牌', 1], flower: ['正花', 1], fkan: ['花槓', 1], kanhu: ['槓上開花', 1], last: ['海底撈月', 1], river: ['河底撈魚', 1], rob: ['搶槓', 1], ping: ['平胡', 2], beg: ['全求人', 2], an3: ['三暗刻', 2], an4: ['四暗刻', 5], an5: ['五暗刻', 8], pong: ['碰碰胡', 4], half: ['混一色', 4], full: ['清一色', 8], honor: ['字一色', 16], d3s: ['小三元', 4], d3b: ['大三元', 8], w4s: ['小四喜', 8], w4b: ['大四喜', 16], heaven: ['天胡', 24], earth: ['地胡', 16], eight: ['八仙過海', 8] };
const cnt = h => { const c = new Uint8Array(34); for (const t of h) c[t]++; return c; };

/* ---------- 離聽牌還差幾步（0 是聽牌、-1 是胡了） ----------
   每一門先算好「有幾組、幾個搭子、有沒有一對」的所有組合，再合起來 */
const memo = new Map();
function part(c, z) { // 回傳 [有沒有眼][幾組] = 最多幾個搭子（-1 是不可能）
  let k = 0; for (let i = 0; i < c.length; i++) k = k * 5 + c[i]; if (z) k += 5e6; const old = memo.get(k); if (old) return old; const R = [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1]], n = c.length;
  (function go(i, m, p, e) {
    while (i < n && !c[i]) i++; if (i >= n) { if (m < 6 && p > R[e][m]) R[e][m] = p; return; }
    if (c[i] > 2) { c[i] -= 3; go(i, m + 1, p, e); c[i] += 3; } if (!z && i < n - 2 && c[i + 1] && c[i + 2]) { c[i]--; c[i + 1]--; c[i + 2]--; go(i, m + 1, p, e); c[i]++; c[i + 1]++; c[i + 2]++; }
    if (c[i] > 1) { c[i] -= 2; if (!e) go(i, m, p, 1); go(i, m, p + 1, e); c[i] += 2; } if (!z) { if (i < n - 1 && c[i + 1]) { c[i]--; c[i + 1]--; go(i, m, p + 1, e); c[i]++; c[i + 1]++; } if (i < n - 2 && c[i + 2]) { c[i]--; c[i + 2]--; go(i, m, p + 1, e); c[i]++; c[i + 2]++; } }
    c[i]--; go(i, m, p, e); c[i]++;
  })(0, 0, 0, 0); memo.set(k, R); return R;
}
function away(c, need) { // c：34 種各幾張；need：手上還要湊幾組
  let S = [[0, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1]]; for (let g = 0; g < 4; g++) { const P = part(Array.from(c.subarray(g * 9, g === 3 ? 34 : g * 9 + 9)), g === 3), T = [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1]]; for (let e = 0; e < 2; e++) for (let m = 0; m < 6; m++) { if (S[e][m] < 0) continue; for (let f = 0; e + f < 2; f++) for (let k = 0; m + k < 6; k++) if (P[f][k] >= 0) T[e + f][m + k] = Math.max(T[e + f][m + k], S[e][m] + P[f][k]); } S = T; }
  let b = 99; for (let e = 0; e < 2; e++) for (let m = 0; m <= need; m++) if (S[e][m] >= 0) b = Math.min(b, 2 * need - 2 * m - Math.min(S[e][m], need - m) - e); return b;
}
const win = (h, need) => h.length === need * 3 + 2 && away(cnt(h), need) < 0;
/* 差一張時，哪些牌來了就胡 */
const waits = (h, need) => { const c = cnt(h), o = []; for (let t = 0; t < 34; t++) { if (c[t] > 3) continue; c[t]++; if (away(c, need) < 0) o.push(t); c[t]--; } return o; };
/* 所有拆法：[[組…], 眼]，組是 ['s', 起點] 或 ['k', 牌] */
function splits(h, need) { const c = cnt(h), out = []; for (let e = 0; e < 34; e++) { if (c[e] < 2) continue; c[e] -= 2; (function go(i, L) { while (i < 34 && !c[i]) i++; if (i >= 34) { if (L.length === need) out.push([L.slice(), e]); return; } if (c[i] > 2) { c[i] -= 3; L.push(['k', i]); go(i, L); L.pop(); c[i] += 3; } if (i < 27 && i % 9 < 7 && c[i + 1] && c[i + 2]) { c[i]--; c[i + 1]--; c[i + 2]--; L.push(['s', i]); go(i, L); L.pop(); c[i]++; c[i + 1]++; c[i + 2]++; } })(0, []); c[e] += 2; } return out; }

/* ---------- 算台 ----------
   x = { h 手牌（含胡的那張）, m 吃碰槓, f 花, t 胡的牌, zimo, seat 0～3 門風, round 圈風, kan 槓上或補花, last 最後一張, rob, first 第一輪沒人吃碰, dealer 是不是莊 } → [[名字, 台, 幾個]…] */
function score(x) {
  const need = 5 - x.m.length, open = x.m.filter(m => m.k !== 'an').length, F = [], add = (L, k, n = 1) => L.push([TAI[k][0], TAI[k][1] * n]); const fl = x.f.filter(t => (t - 34) % 4 === x.seat).length; if (x.f.length === 8) { add(F, 'eight'); if (!x.h) return F; } if (fl) for (const t of x.f) if ((t - 34) % 4 === x.seat) F.push([`正花${NAME[t]}`, 1]); for (const a of [34, 38]) if ([0, 1, 2, 3].every(i => x.f.includes(a + i))) add(F, 'fkan');
  const rest = x.h.slice(); rest.splice(rest.lastIndexOf(x.t), 1); const W = waits(rest, need), one = W.length === 1, beg = need === 0 && open === 5 && !x.zimo; let best = null;
  for (const [L, e] of splits(x.h, need)) {
    const R = [], sets = L.map(([k, a]) => ({ k, a, hid: true })), used = !x.zimo && sets.some(s => s.k === 's' && x.t >= s.a && x.t <= s.a + 2 && suit(s.a) === suit(x.t)) || !x.zimo && e === x.t; if (!x.zimo && !used) { const s = sets.find(s => s.k === 'k' && s.a === x.t); if (s) s.hid = false; }
    for (const m of x.m) sets.push({ k: m.k === 'chi' ? 's' : 'k', a: m.a, hid: m.k === 'an' }); const K = sets.filter(s => s.k === 'k'), all = [...sets.map(s => s.a), e], has = t => K.some(s => s.a === t), S = new Set(all.filter(t => t < 27).map(suit)), z = all.some(t => t >= 27), an = K.filter(s => s.hid).length;
    const special = x.first && x.zimo && !x.m.length; if (special) add(R, x.dealer ? 'heaven' : 'earth'); else if (!open && x.zimo) add(R, 'cleanzimo'); else { if (x.zimo) add(R, 'zimo'); if (!open) add(R, 'clean'); }
    if (beg) add(R, 'beg'); else if (one) add(R, 'single'); if (x.kan && x.zimo) add(R, 'kanhu'); if (x.last) add(R, x.zimo ? 'last' : 'river'); if (x.rob) add(R, 'rob');
    const D = [31, 32, 33].filter(has), N = [27, 28, 29, 30].filter(has); if (D.length === 3) add(R, 'd3b'); else if (D.length === 2 && e > 30) add(R, 'd3s'); else for (const t of D) R.push([`三元牌${NAME[t]}`, 1]);
    if (N.length === 4) add(R, 'w4b'); else if (N.length === 3 && e > 26 && e < 31) add(R, 'w4s'); else { if (has(27 + x.round)) add(R, 'round'); if (has(27 + x.seat)) add(R, 'seat'); }
    if (K.length === 5) add(R, 'pong'); if (an > 2) add(R, 'an' + an); if (!S.size) add(R, 'honor'); else if (S.size === 1) add(R, z ? 'half' : 'full'); if (!K.length && !z && !x.f.length && !x.zimo && W.length > 1) add(R, 'ping');
    const v = R.reduce((a, r) => a + r[1], 0); if (!best || v > best.v) best = { v, R };
  }
  return best ? [...best.R, ...F] : F;
}
const sum = L => L.reduce((a, r) => a + r[1], 0);

/* ---------- 一局的流程 ----------
   s = { w 牌牆, k 槓了幾次, p:[{ h, m, f, d }], t 輪到誰, dl 莊家, st 連莊幾次, rd 圈風, ph 'dis' 該打牌 / 'claim' 等人吃碰, last {t, by}, dr 剛摸的牌, kan, n 打了幾張, call 有人吃碰過, over } */
function deal(rnd = Math.random, o = {}) {
  const w = []; for (let t = 0; t < 34; t++) for (let i = 0; i < 4; i++) w.push(t); for (let t = 34; t < 42; t++) w.push(t); for (let i = w.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [w[i], w[j]] = [w[j], w[i]]; }
  const s = { w, k: 0, p: [0, 1, 2, 3].map(() => ({ h: [], m: [], f: [], d: [] })), t: o.dl || 0, dl: o.dl || 0, st: o.st || 0, rd: o.rd || 0, ph: 'dis', last: null, dr: -1, kan: false, n: 0, call: false, over: null }; if (o.stack) s.w = w.splice(0, 0, ...o.stack) && w;
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) s.p[(s.dl + i) % 4].h.push(...s.w.splice(0, 4)); for (let i = 0; i < 4; i++) { const p = s.p[(s.dl + i) % 4]; for (let j = 0; j < p.h.length; j++) while (isF(p.h[j])) { p.f.push(p.h[j]); p.h[j] = s.w.pop(); } p.h.sort((a, b) => a - b); }
  take(s, s.dl); s.kan = false; return s;
}
const left = s => Math.max(0, s.w.length - KEEP - s.k), seat = (s, i) => (i - s.dl + 4) % 4;
function take(s, i, tail) { // 摸牌；摸到花就從牌尾補
  const p = s.p[i]; s.t = i; s.ph = 'dis'; s.kan = !!tail; if (left(s) <= 0) { s.over = { w: -1, why: 'empty' }; return; } let t = tail ? s.w.pop() : s.w.shift(); while (isF(t)) { p.f.push(t); if (p.f.length === 8) { s.over = { w: i, by: i, t: -1, tai: score({ h: null, m: [], f: p.f, seat: seat(s, i) }), why: 'eight' }; pay(s); return; } s.kan = true; t = s.w.pop(); } p.h.push(t); s.dr = t;
}
const ctx = (s, i, t, zimo, rob) => ({ h: zimo ? s.p[i].h : [...s.p[i].h, t], m: s.p[i].m, f: s.p[i].f, t, zimo, seat: seat(s, i), round: s.rd, kan: s.kan, last: left(s) === 0, rob, first: !s.call && !s.p[i].d.length && !s.p.some(p => p.m.length), dealer: i === s.dl });
/* 自己摸牌以後可以做什麼 */
function mine(s) { const p = s.p[s.t], c = cnt(p.h), o = { hu: win(p.h, 5 - p.m.length), an: [], add: [] }; if (left(s) > 0) { for (let t = 0; t < 34; t++) if (c[t] === 4) o.an.push(t); for (const m of p.m) if (m.k === 'pon' && c[m.a]) o.add.push(m.a); } return o; }
/* 別人打出 t，第 i 家可以做什麼 */
function claim(s, i) { const { t, by } = s.last, p = s.p[i], c = cnt(p.h), o = { hu: win([...p.h, t], 5 - p.m.length), pon: c[t] > 1, kan: c[t] > 2 && left(s) > 0, chi: [] }; if (left(s) <= 0) o.pon = false; else if ((by + 1) % 4 === i && t < 27) for (const a of [t - 2, t - 1, t]) if (a >= 0 && suit(a) === suit(t) && a % 9 < 7 && [a, a + 1, a + 2].every(x => x === t || c[x])) o.chi.push(a); return o; }
const cut = (p, t, n = 1) => { while (n--) p.h.splice(p.h.lastIndexOf(t), 1); };
function hu(s, i, t, rob) { const zimo = s.ph === 'dis' && !rob && s.t === i; s.over = { w: i, by: zimo ? i : s.last ? s.last.by : s.t, t, zimo, why: 'hu', tai: score(ctx(s, i, t, zimo, rob)) }; if (!zimo) s.p[i].h.push(t); pay(s); }
function pay(s) { const o = s.over, n = sum(o.tai), d = 1 + 2 * s.st, z = o.zimo || o.why === 'eight'; o.n = n; o.pts = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) { if (i === o.w || (!z && i !== o.by)) continue; const v = BASE + n + (i === s.dl || o.w === s.dl ? d : 0); o.pts[i] = -v; o.pts[o.w] += v; } o.d = o.w === s.dl || z || o.by === s.dl ? d : 0; }
function discard(s, t) { const p = s.p[s.t]; cut(p, t); p.h.sort((a, b) => a - b); p.d.push(t); s.last = { t, by: s.t }; s.dr = -1; s.kan = false; s.n++; s.ph = 'claim'; }
/* kind：'an' 暗槓、'add' 補槓（搶槓由外面先問）、'kan'、'pon'、'chi'（a 是順子最小那張） */
function meld(s, i, kind, a) {
  const p = s.p[i]; if (kind === 'an') { cut(p, a, 4); p.m.push({ k: 'an', a }); s.k++; s.call = true; p.h.sort((x, y) => x - y); return take(s, i, true); }
  if (kind === 'add') { cut(p, a); const m = p.m.find(m => m.k === 'pon' && m.a === a); m.k = 'kan'; s.k++; p.h.sort((x, y) => x - y); return take(s, i, true); }
  const { t, by } = s.last; s.p[by].d.pop(); s.call = true; if (kind === 'chi') for (const x of [a, a + 1, a + 2]) { if (x !== t) cut(p, x); } else cut(p, t, kind === 'kan' ? 3 : 2); p.m.push({ k: kind, a: kind === 'chi' ? a : t, t, by }); s.last = null; s.dr = -1; if (kind === 'kan') { s.k++; return take(s, i, true); } s.t = i; s.ph = 'dis';
}
const next = s => take(s, (s.last.by + 1) % 4);

/* ---------- 電腦對手 ---------- */
const LV = [null, { slip: .5, call: .12, see: 0 }, { slip: .24, call: .3, see: 0 }, { slip: .11, call: .6, see: 1 }, { slip: .03, call: .9, see: 2 }, { slip: 0, call: 1, see: 3 }];
/* 看得到的牌：自己的、大家打出來的、吃碰出來的 */
function seen(s, i) { const c = cnt(s.p[i].h); s.p.forEach(p => { p.d.forEach(t => c[t]++); p.m.forEach(m => { if (m.k === 'chi') for (let j = 0; j < 3; j++) c[m.a + j]++; else c[m.a] += m.k === 'pon' ? 3 : 4; }); }); return c; }
/* 每一種打法：打掉以後還差幾步、有幾張牌能更進一步 */
function choices(h, need, vis) { const c = cnt(h), o = []; for (let t = 0; t < 34; t++) { if (!c[t]) continue; c[t]--; const a = away(c, need); let n = 0, kinds = 0; for (let x = 0; x < 34; x++) { if (c[x] > 3 || vis && vis[x] > 3) continue; if (x < 27 ? ![x - 2, x - 1, x, x + 1, x + 2].some(y => y >= 0 && y < 27 && suit(y) === suit(x) && c[y]) : !c[x]) continue; c[x]++; if (away(c, need) < a) { n += 4 - (vis ? vis[x] : c[x] - 1); kinds++; } c[x]--; } o.push({ t, a, n, kinds }); c[t]++; } return o; }
const lone = (c, t) => { if (t > 26) return c[t] > 1 ? 9 : t > 30 ? 1.5 : 1; let v = (c[t] - 1) * 6; for (const [d, w] of [[1, 4], [2, 2]]) for (const x of [t - d, t + d]) if (x >= 0 && x < 27 && suit(x) === suit(t)) v += c[x] ? w : .4; return v; };
/* 危險程度：三家看起來快胡時，生張和中間的牌比較危險 */
function risk(s, i, t, vis) { let v = 0; for (let j = 0; j < 4; j++) { if (j === i) continue; const p = s.p[j], hot = Math.min(1, p.m.length * .22 + s.n / 95); if (p.d.slice(-6).includes(t)) continue; const k = t > 26 ? (vis[t] > 2 ? .1 : vis[t] > 1 ? .5 : 1) : (t % 9 > 1 && t % 9 < 7 ? 1 : .7) * (vis[t] > 2 ? .5 : 1); v += hot * hot * k; } return v; }
function pick(s, i, lv, rnd) {
  const p = s.p[i], need = 5 - p.m.length, c = cnt(p.h), K = [...new Set(p.h)]; if (rnd() < lv.slip) return K.sort((a, b) => lone(c, a) + rnd() * 5 - lone(c, b) - rnd() * 5)[0]; const vis = lv.see ? seen(s, i) : null, C = choices(p.h, need, vis), a0 = Math.min(...C.map(x => x.a));
  let b = null; for (const x of C) { let v = -x.a * 100 + x.n * (lv.see > 1 ? 2 : 1) - lone(c, x.t) * .6 + rnd() * .3; if (lv.see > 2) { const far = a0 > 1 ? 34 : a0 > 0 ? 16 : 6; v -= risk(s, i, x.t, vis) * far; v += value(p, c, x.t) * (a0 > 0 ? 2.2 : 1); } if (!b || v > b.v) b = { v, t: x.t }; } return b.t;
}
/* 留下值錢的牌：三元牌、門風、圈風成對，或快要一色 */
function value(p, c, t) { let v = 0; if (t > 30 && c[t] > 1) v -= 2; const n = [0, 0, 0]; for (let i = 0; i < 27; i++) n[suit(i)] += c[i]; p.m.forEach(m => { if (m.a < 27) n[suit(m.a)] += 3; }); const k = n.indexOf(Math.max(...n)), off = n[0] + n[1] + n[2] - n[k]; if (off <= 5 && p.m.every(m => m.a > 26 || suit(m.a) === k)) v += t < 27 && suit(t) !== k ? 2 : t < 27 ? -1 : -.5; return v; }
function act(s, i, L, rnd = Math.random) { // 自己的回合：{ a:'hu' } / { a:'an'|'add', t } / { a:'dis', t }
  const lv = typeof L === 'object' ? L : LV[L], o = mine(s), p = s.p[i], need = 5 - p.m.length; if (o.hu) return { a: 'hu', t: s.dr }; const a = away(cnt(p.h), need);
  for (const t of o.an) { const h = p.h.filter(x => x !== t); if (away(cnt(h), need - 1) <= a && rnd() > lv.slip) return { a: 'an', t }; } for (const t of o.add) { const h = p.h.slice(); h.splice(h.indexOf(t), 1); if (away(cnt(h), need) <= a && rnd() > lv.slip) return { a: 'add', t }; } return { a: 'dis', t: pick(s, i, lv, rnd) };
}
function want(s, i, L, rnd = Math.random) { // 別人打牌：{ a:'hu'|'kan'|'pon'|'chi'|'no', t }
  const lv = typeof L === 'object' ? L : LV[L], o = claim(s, i), t = s.last.t, p = s.p[i], need = 5 - p.m.length; if (o.hu) return { a: 'hu' }; if (!o.pon && !o.chi.length || rnd() > lv.call) return { a: 'no' };
  const a = away(cnt(p.h), need), after = cutL => { const h = p.h.slice(); for (const x of cutL) h.splice(h.indexOf(x), 1); return Math.min(...choices(h, need - 1, null).map(x => x.a)); }, good = t > 30 || t === 27 + s.rd || t === 27 + seat(s, i);
  if (o.pon) { const b = after([t, t]); if (b < a || (good && b <= a)) return { a: o.kan && lv.see > 1 ? 'kan' : 'pon' }; } if (o.chi.length) { let b = 99, k = -1; for (const x of o.chi) { const v = after([x, x + 1, x + 2].filter(y => y !== t)); if (v < b) { b = v; k = x; } } if (b < a && (lv.see < 3 || a < 4 || p.m.length)) return { a: 'chi', t: k }; } return { a: 'no' };
}
/* 誰先拿：胡最大（同時胡，離打牌的人最近的先），再來碰和槓，最後吃 */
function settle(s, W) { const by = s.last.by, ord = [1, 2, 3].map(d => (by + d) % 4); for (const k of [['hu'], ['kan', 'pon'], ['chi']]) for (const i of ord) if (W[i] && k.includes(W[i].a)) return { i, ...W[i] }; return null; }

/* ---------- 打完一局的建議 ----------
   log：你每次打牌前的記錄 { h, m 幾組吃碰槓, v 看得到的牌, t 打了什麼, by 這張有沒有放槍 }；miss：可以胡卻沒有胡 */
function advise(log, over, me, miss) {
  const T = [], G = [], N = t => NAME[t]; log.forEach((r, i) => {
    const need = 5 - r.m, C = choices(r.h, need, Uint8Array.from(r.v)), x = C.find(z => z.t === r.t), b = C.slice().sort((p, q) => p.a - q.a || q.n - p.n)[0]; if (!x) return;
    if (b.a < x.a) T.push({ i, v: 500 - b.a * 40 + (b.a === 0 ? 200 : 0), x: b.a === 0 ? `這時候打${N(b.t)}就聽牌了。` : `這時候打${N(b.t)}比較好，可以早一點聽牌。`, b: b.t });
    else if (b.n - x.n >= 8) T.push({ i, v: 100 + (b.n - x.n) * 6, x: `打${N(b.t)}的話，會有更多種牌可以幫你湊成一組。`, b: b.t }); else if (x.a === 0 && !G.some(g => g.ten)) G.push({ i, v: 60, ten: 1, x: i < 9 ? '你很快就聽牌了，做得好！' : '你聽牌了，很有耐心！' });
  });
  const L = log[log.length - 1]; if (over && over.why === 'hu' && over.w !== me && over.by === me && L) { const d = over.riv || [], safe = [...new Set(L.h)].find(t => t !== L.t && d.includes(t)); T.push({ i: log.length - 1, v: 650, x: safe != null ? `這張讓別人胡了。${N(safe)}是贏家剛剛打過的，打那張比較安全。` : '這張讓別人胡了。快結束的時候，多看看大家打過什麼牌。', b: safe }); }
  if (miss) T.push({ i: miss.i, v: 1000, x: '這時候你已經可以胡牌了，下次記得按胡！' }); if (over && over.w === me) G.push({ i: log.length - 1, v: 90, x: over.zimo ? '你自己摸到胡牌，太棒了！' : '別人打出你要的牌，你馬上胡了，看得很仔細！' });
  const best = (A, n) => { const o = []; for (const z of A.sort((p, q) => q.v - p.v)) { if (o.length >= n) break; if (o.some(y => Math.abs(y.i - z.i) < 3)) continue; o.push(z); } return o; }; return [...best(T, 3).map(z => ({ ...z, k: 'tip' })), ...best(G, 2).map(z => ({ ...z, k: 'good' }))].sort((a, b) => a.i - b.i);
}
root.MJ = { id: 'mj', NAME, WIND, NUM, TAI, KEEP, BASE, isF, isZ, suit, cnt, away, win, waits, splits, score, sum, deal, take, left, seat, mine, claim, discard, meld, next, hu, act, want, settle, choices, seen, advise, LV };
})(typeof self !== 'undefined' ? self : globalThis);
