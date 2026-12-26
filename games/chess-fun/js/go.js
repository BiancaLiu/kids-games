/* 【go.js】圍棋：吃子棋（7 路，先吃到 3 顆就贏）和圍地盤（9、13、19 路，數子；白棋多算：9 路 6 點半，13、19 路 7 點半）。
   規則：沒有氣就被提走、不能自己放到沒有氣的地方、不能讓整個盤面和以前一樣（打劫）、兩邊都停一手就結束。 */
(function (root) {
const PASS = 400, NEED = 3, GEO = {}, SIZE = { area: 9, a13: 13, a19: 19 }, komi = n => n > 9 ? 7.5 : 6.5;
function geo(n) { if (GEO[n]) return GEO[n]; const nb = [], dg = []; for (let i = 0; i < n * n; i++) { const r = (i / n) | 0, c = i % n, f = L => L.filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n).map(([a, b]) => a * n + b); nb.push(f([[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])); dg.push(f([[r - 1, c - 1], [r - 1, c + 1], [r + 1, c - 1], [r + 1, c + 1]])); } return GEO[n] = { nb, dg }; }
const start = md => SIZE[md] ? `area/${SIZE[md]}/${'.'.repeat(SIZE[md] ** 2)}/0/0/0 w` : `cap/7/${'.'.repeat(49)}/0/0/0 w`;
function fromFen(f) { const [x, t] = f.split(' '), [md, n, z, a, b, p] = x.split('/'), s = { md, n: +n, b: new Int8Array(n * n), t: t === 'b' ? -1 : 1, c: [+a, +b], ps: +p, st: [], hist: [] }; for (let i = 0; i < z.length; i++) s.b[i] = z[i] === 'x' ? 1 : z[i] === 'o' ? -1 : 0; s.hist.push(key(s)); return s; } // c：黑、白各吃了幾顆；ps：連續停了幾手
const key = s => Array.from(s.b, v => v > 0 ? 'x' : v < 0 ? 'o' : '.').join(''), toFen = s => `${s.md}/${s.n}/${key(s)}/${s.c[0]}/${s.c[1]}/${s.ps} ${s.t > 0 ? 'w' : 'b'}`;
/* 一塊相連的棋和它的氣。只要知道有沒有氣時，用 alive 比較快 */
function group(b, nb, i) { const v = b[i], G = [i], seen = new Set([i]), lib = new Set(); for (let h = 0; h < G.length; h++) for (const j of nb[G[h]]) { if (!b[j]) lib.add(j); else if (b[j] === v && !seen.has(j)) { seen.add(j); G.push(j); } } return { G, lib }; }
const MK = new Int32Array(361), Q = new Int32Array(361); let mk = 0;
function alive(b, nb, i) { const v = b[i]; mk++; let e = 1; Q[0] = i; MK[i] = mk; for (let h = 0; h < e; h++) for (const j of nb[Q[h]]) { if (!b[j]) return true; if (b[j] === v && MK[j] !== mk) { MK[j] = mk; Q[e++] = j; } } return false; }
/* 直接在棋盤上放一顆；回傳吃掉的棋，不能放回傳 null */
function drop(b, nb, i, me) { b[i] = me; let D = null; for (const j of nb[i]) if (b[j] === -me && !alive(b, nb, j)) { D = D || []; for (const x of group(b, nb, j).G) { b[x] = 0; D.push(x); } } if (!D && !alive(b, nb, i)) { b[i] = 0; return null; } return D || NONE; }
const NONE = [];
function tryAt(s, i) { if (s.b[i]) return 'full'; const { nb } = geo(s.n), D = drop(s.b, nb, i, s.t); if (!D) return 'dead'; const same = D.length && s.hist.includes(key(s)); s.b[i] = 0; for (const x of D) s.b[x] = -s.t; return same ? 'ko' : 'ok'; }
function legal(s) { if (over(s)) return []; const o = []; for (let i = 0; i < s.b.length; i++) if (tryAt(s, i) === 'ok') o.push(i); if (s.md === 'area' || !o.length) o.push(PASS); return o; }
function make(s, m) { if (m === PASS) { s.st.push(m, NONE, s.ps); s.ps++; } else { const D = drop(s.b, geo(s.n).nb, m, s.t); s.st.push(m, D, s.ps); s.c[s.t > 0 ? 0 : 1] += D.length; s.ps = 0; } s.hist.push(key(s)); s.t = -s.t; return true; }
function unmake(s) { s.t = -s.t; s.hist.pop(); s.ps = s.st.pop(); const D = s.st.pop(), m = s.st.pop(); if (m !== PASS) { s.b[m] = 0; for (const x of D) s.b[x] = -s.t; s.c[s.t > 0 ? 0 : 1] -= D.length; } }
const over = s => s.ps >= 2 || (s.md === 'cap' && (s.c[0] >= NEED || s.c[1] >= NEED));

/* ---------- 隨機下完：判斷死活、數地盤、電腦對手都用它 ---------- */
function eye(b, g, i, me) { for (const j of g.nb[i]) if (b[j] !== me) return false; let bad = 0; for (const j of g.dg[i]) if (b[j] === -me) bad++; return bad < (g.dg[i].length < 4 ? 1 : 2); }
const E = new Int32Array(361);
function playout(b, n, t, caps, md, rnd, first) { // 直接改 b；回傳黑方得分（圍地）或輸贏（吃子）
  const g = geo(n), nb = g.nb, N = n * n; let ps = 0, last = -1, ko = -1;
  for (let k = 0; k < N * 2 + 20 && ps < 2; k++) {
    let m = -1, D = null; if (last >= 0 && rnd() < .85) { // 先看剛放的那顆旁邊：能吃就吃，快被吃就逃
      let e = one(b, nb, last); if (e >= 0 && e !== ko) { D = drop(b, nb, e, t); if (D) m = e; } if (m < 0) for (const j of nb[last]) if (b[j] === t && (e = one(b, nb, j)) >= 0 && e !== ko) { D = drop(b, nb, e, t); if (D) { if (!D.length && one(b, nb, e) >= 0) { b[e] = 0; D = null; continue; } m = e; break; } }
    }
    if (m < 0) { let e = 0; for (let i = 0; i < N; i++) if (!b[i]) E[e++] = i; while (e) { const x = rnd() * e | 0, i = E[x]; E[x] = E[--e]; if (i === ko || eye(b, g, i, t)) continue; D = drop(b, nb, i, t); if (D) { m = i; break; } } }
    ko = -1; if (m < 0) { ps++; last = -1; } else { ps = 0; last = m; if (D.length === 1) { let own = false; for (const j of nb[m]) if (b[j] === t) own = true; if (!own) ko = D[0]; } if (md === 'cap' && D.length) { const c = t > 0 ? 0 : 1; caps[c] += D.length; if (caps[c] >= NEED) return t; } } t = -t;
  }
  if (md === 'cap') return Math.sign(caps[0] - caps[1]) * .5; return area(b, g);
}
function one(b, nb, i) { const v = b[i]; mk++; let e = 1, l = -1; Q[0] = i; MK[i] = mk; for (let h = 0; h < e; h++) for (const j of nb[Q[h]]) { if (!b[j]) { if (l >= 0 && l !== j) return -1; l = j; } else if (b[j] === v && MK[j] !== mk) { MK[j] = mk; Q[e++] = j; } } return l; } // 只剩一口氣就回傳那一格
function area(b, g, own) { let v = 0; const seen = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) { if (b[i]) { v += b[i]; if (own) own[i] = b[i]; continue; } if (seen[i]) continue; const R = [i]; seen[i] = 1; let a = 0, w = 0; for (let h = 0; h < R.length; h++) for (const j of g.nb[R[h]]) { if (b[j] > 0) a = 1; else if (b[j] < 0) w = 1; else if (!seen[j]) { seen[j] = 1; R.push(j); } } const z = a && !w ? 1 : w && !a ? -1 : 0; v += z * R.length; if (own) for (const j of R) own[j] = z; } return v; }
const mul = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function owner(s, k = 160) { const a = new Float64Array(s.b.length), r = mul(20261226), g = geo(s.n); for (let x = 0; x < k; x++) { const b = s.b.slice(), o = new Int8Array(b.length); playout(b, s.n, x & 1 ? s.t : -s.t, [0, 0], 'area', r); area(b, g, o); for (let i = 0; i < o.length; i++) a[i] += o[i] / k; } return a; }
/* 結束時：大家都看得出已經死掉的棋先拿走，再數 */
const memo = {}; function final(s) { const k = key(s); if (memo.k === k) return memo.v; const a = owner(s), g = geo(s.n), b = s.b.slice(), dead = [], seen = new Set(); for (let i = 0; i < b.length; i++) if (s.b[i] && !seen.has(i)) { const G = group(s.b, g.nb, i).G; G.forEach(x => seen.add(x)); const v = G.reduce((t, x) => t + a[x] * s.b[i], 0) / G.length; if (v < -.5) G.forEach(x => { b[x] = 0; dead.push(x); }); } const own = new Int8Array(b.length), v = area(b, g, own); let x = 0, o = 0; own.forEach(z => { if (z > 0) x++; else if (z < 0) o++; }); memo.k = k; return memo.v = { own, dead, x, o, v }; }
function result(s) { if (!over(s)) return null; if (s.md === 'cap') { const d = s.c[0] - s.c[1]; return { w: Math.sign(d), why: 'cap' }; } const f = final(s); return { w: f.x > f.o + komi(s.n) ? 1 : -1, why: 'area' }; }

/* ---------- 電腦對手：試很多種走法，每一種都隨機下到最後，看哪一步最常贏 ---------- */
const LV = [null, { po: 24, slip: .45, w: 40 }, { po: 70, slip: .12, w: 30 }, { po: 260, slip: .02 }, { po: 1100, slip: 0 }, { ms: 1500, slip: 0 }], now = () => (typeof performance !== 'undefined' ? performance : Date).now();
const s0n = f => +f.split('/')[1];
/* 大棋盤：不可能每一點都試，先照常識挑出像樣的點（占角、拆邊、吃子、逃跑、擋住、不走一線），再用隨機下完來比 */
function wise(s, L, raw) {
  const n = s.n, g = geo(n), b = s.b, me = s.t, last = s.hist.length > 1 ? (() => { const a = s.hist[s.hist.length - 2], c = s.hist[s.hist.length - 1]; for (let i = 0; i < c.length; i++) if (c[i] !== a[i] && c[i] !== '.') return i; return -1; })() : -1, st = b.reduce((a, v) => a + (v ? 1 : 0), 0), own = st > n * 2 ? owner(s, 24) : null, W = new Map();
  const dist = (i, j) => Math.max(Math.abs((i / n | 0) - (j / n | 0)), Math.abs(i % n - j % n)), S = []; for (let i = 0; i < b.length; i++) if (b[i]) S.push(i); const line = i => Math.min(i / n | 0, i % n, n - 1 - (i / n | 0), n - 1 - i % n) + 1;
  for (const m of L) {
    const r = m / n | 0, c = m % n, a = Math.min(r, n - 1 - r) + 1, d = Math.min(c, n - 1 - c) + 1, lo = Math.min(a, d), hi = Math.max(a, d); let v = 0, near = 99, foe = 99; for (const j of S) { const x = dist(m, j); if (b[j] === me) near = Math.min(near, x); else foe = Math.min(foe, x); } const close = Math.min(near, foe);
    if (close >= 4 && lo >= 3 && hi <= 4) v += 60 - (lo === hi && lo === 3 ? 12 : 0); // 空的角
    else if (st < n * 3.5 && (lo === 3 || lo === 4) && close >= 3) v += 26 + Math.min(close, 6) * 2; // 空的邊
    else if (st < n * 3.5 && lo === 3 && close === 2) v += 14; if (lo === 1) v -= st < n * 5 ? 40 : 4; else if (lo === 2 && st < n * 3) v -= 14; if (close > 3 && lo > 5) v -= 12;
    if (last >= 0) { const x = dist(m, last); if (x === 1) v += 12; else if (x === 2) v += 8; } let e = 0, f = 0; for (const j of g.nb[m]) { if (b[j] === me) f++; else if (b[j]) e++; } for (const j of g.dg[m]) if (b[j] === -me) e += .5; if (e && f) v += 10; if (f > 2) v -= 14;
    for (const j of g.nb[m]) if (b[j]) { const G = group(b, g.nb, j), k = G.lib.size, q = G.G.length; if (b[j] === me) { if (k === 1) v += 24 + q * 14; else if (k === 2) v += 6 + q * 2; } else if (k === 1) v += 30 + q * 16; else if (k === 2) v += 12 + q * 3; else if (k === 3) v += 4; }
    const D = drop(b, g.nb, m, me); if (D) { const l = group(b, g.nb, m), k = l.lib.size; if (!D.length && k === 1) v -= 30 + l.G.length * 14; else if (!D.length && k === 2 && l.G.length > 1) v -= 5; b[m] = 0; for (const x of D) b[x] = -me; }
    if (own) { const z = Math.abs(own[m]); v += z > .85 ? -30 : (1 - z) * 14; } W.set(m, v);
  }
  const A = [...W].sort((x, y) => y[1] - x[1]).slice(0, 40); if (raw) return new Map(A); const hi = A[0][1], lo = Math.min(hi - 30, A[A.length - 1][1]); return new Map(A.map(([m, v]) => [m, .25 + .5 * (v - lo) / (hi - lo)]));
}
function think(kind, q, rand) {
  const s = fromFen(q.fen), me = s.t, g = geo(s.n), hint = kind === 'hint', lv = hint ? { ms: q.ms || (s0n(q.fen) > 9 ? 1500 : 900), slip: 0 } : typeof q.lv === 'object' ? q.lv : LV[q.lv]; if (q.log && q.log.length) s.hist = q.log.map(z => z.key); const A = legal(s); if (!A.length) return null; let L = A.filter(m => m !== PASS && !eye(s.b, g, m, me)); if (!L.length) return { m: A.includes(PASS) ? PASS : A[0] };
  const st = s.b.reduce((a, v) => a + (v ? 1 : 0), 0); if (s.md === 'area' && st > s.n * 3) { const f = final(s), w = (f.x - f.o - komi(s.n)) * me > 0; if (s.ps && w && (hint || lv.po !== 24)) return { m: PASS, v: 1 }; const a = owner(s, 60); let open = 0; for (const m of L) if (Math.abs(a[m]) < .8) open++; if (!open) return { m: PASS, v: 0 }; if (lv.po !== 24) { const Z = L.filter(m => Math.abs(a[m]) < .93); if (Z.length) L = Z; } }
  if (s.n > 9 && st < s.n && lv.po !== 24) { const Z = [...wise(s, L, 1)].filter(x => x[1] >= 44).map(x => x[0]); if (Z.length) return { m: Z[rand() * Z.length | 0], v: .5 }; } // 先占空的角
  if (rand() < lv.slip) { const Z = s.n > 9 ? [...wise(s, L).keys()].slice(0, 40) : L; return { m: Z[rand() * Z.length | 0] }; }
  const mkN = (L, t) => ({ L, n: 0, k: new Map(), t }), C = Math.SQRT2 * .6, root0 = mkN(L, me), t1 = now() + (q.slow ? 320 : lv.ms || 4000), max = lv.po || 1e9; let po = 0;
  const KM = komi(s.n), big = s.n > 9, PR = big ? wise(s, L) : null; if (big) { const z = [...PR.keys()].slice(0, lv.w || 24); root0.L = z; for (const m of z) root0.k.set(m, { n: 8, w: 8 * PR.get(m), nd: null }), root0.n += 8; }
  const cand = (b, t) => { const o = []; for (let i = 0; i < b.length; i++) if (!b[i] && !eye(b, g, i, t)) o.push(i); return o; };
  while (po < max && ((po & 15) || now() < t1)) {
    const b = s.b.slice(), caps = s.c.slice(); let nd = root0, t = me; const P = []; let r = null;
    for (let d = 0; d < 30; d++) {
      let bm = -1, bv = -1; const ln = Math.log(nd.n + 1); for (const m of nd.L) { const c = nd.k.get(m); const v = c ? c.w / c.n + C * Math.sqrt(ln / c.n) : 10 + rand(); if (v > bv) { bv = v; bm = m; } }
      if (bm < 0) break; const D = drop(b, g.nb, bm, t); if (!D) { nd.L = nd.L.filter(x => x !== bm); d--; if (!nd.L.length) break; continue; } let c = nd.k.get(bm), nw = !c; if (nw) nd.k.set(bm, c = { n: 0, w: 0, nd: null }); P.push([nd, c, t]); if (s.md === 'cap' && D.length) { const z = t > 0 ? 0 : 1; caps[z] += D.length; if (caps[z] >= NEED) { r = t; break; } } t = -t; if (nw || c.n < 6) break; if (!c.nd) c.nd = mkN(cand(b, t), t); nd = c.nd;
    }
    if (r === null) { const v = playout(b, s.n, t, caps, s.md, rand); r = s.md === 'cap' ? v : v > KM ? 1 : -1; if (s.md === 'area') r = r * .9 + Math.max(-.1, Math.min(.1, (v - KM) / (s.n * s.n * 2.5))); }
    for (const [x, c, tt] of P) { x.n++; c.n++; c.w += (r * tt + 1) / 2; } po++;
  }
  let bm = L[0], bn = -1, v = 0; for (const [m, c] of root0.k) if (c.n > bn) { bn = c.n; bm = m; v = c.w / c.n; } return { m: bm, v, po };
}
const gi = (s, i) => group(s.b, geo(s.n).nb, i), did = (s, m, f) => { make(s, m); const r = f(); unmake(s); return r; };
const GO = { id: 'go', put: 1, canPass: 1, PASS, komi, NEED, start, START: start('cap'), fromFen, toFen, legal, make, unmake, result, think, LV, key, tryAt, final, owner, areaOf: s => area(s.b, geo(s.n)), areaMap: (s, max) => { const own = new Int8Array(s.b.length); area(s.b, geo(s.n), own); if (max > 1) { const z = new Set(); own.forEach((v, i) => { if (s.b[i] || z.has(i)) return; const R = [i]; z.add(i); for (let h = 0; h < R.length; h++) for (const j of geo(s.n).nb[R[h]]) if (!s.b[j] && !z.has(j)) { z.add(j); R.push(j); } if (R.length > max) for (const j of R) own[j] = 0; }); } return { own, dead: [] }; }, group: gi, pname: v => v > 0 ? '黑棋' : '白棋', from: m => m, to: m => m, lastOf: m => m === PASS ? [] : [m], pops: m => m === PASS ? [] : [m],
  capOf: (s, m) => m === PASS ? [] : (D => { for (const x of D) s.b[x] = -s.t; s.b[m] = 0; return D.map(() => -s.t); })(drop(s.b, geo(s.n).nb, m, s.t)),
  note: (s, m) => m === PASS ? '停一手' : 'ABCDEFGHJKLMNOPQRST'[m % s.n] + (s.n - ((m / s.n) | 0)), why: (s, i) => ({ full: '這裡已經有棋子了，換一個點。', dead: '放這裡馬上就沒有氣了，不能放。', ko: '這裡剛剛才被吃過，要先下別的地方一次。這叫打劫。' })[tryAt(s, i)] || '',
  tally: (s, me) => { const z = v => { const k = s.c[v > 0 ? 0 : 1]; return `<b class="tl">${s.md === 'cap' ? `吃到 ${Math.min(k, NEED)}／${NEED} 顆` : `吃到 ${k} 顆`}</b>`; }; return [z(-me), z(me)]; },
  talk: (s, m) => m === PASS ? '我停一手。你也停一手，就結束來數地盤。' : did(s, m, () => s.st[s.st.length - 2].length) ? '我吃到棋子了！' : '', status: (s, z) => z.two && s.ps ? `上一位停一手。${z.nm}方也停一手，就結束。` : '',
  ownMap: s => s.md === 'area' && s.ps > 1 ? final(s) : null, overText: (s, o, side) => { if (o.why === 'cap') return o.w ? `${side(o.w)}棋先吃到 ${NEED} 顆了！` : '沒有地方可以放了，吃得一樣多，算平手。'; const f = final(s); return `黑棋圍到 ${f.x} 點，白棋圍到 ${f.o} 點，再加 ${s.n > 9 ? 7 : 6} 點半。${side(o.w)}棋比較多！`; },
  reason: (s, m) => { if (did(s, m, () => s.st[s.st.length - 2].length)) return '放這裡可以吃掉對方的棋！'; const { nb } = geo(s.n); for (const j of nb[m]) if (s.b[j] === s.t && gi(s, j).lib.size === 1) return '你的棋快沒氣了，從這裡逃出去。'; for (const j of nb[m]) if (s.b[j] === -s.t && gi(s, j).lib.size === 2) return '放這裡，對方就只剩一口氣了。'; return '試試放這裡。'; },
  WANT: { two: (G, s, m) => m !== PASS && did(s, m, () => { if (gi(s, m).lib.size < 2) return false; const z = new Set(); let k = 0; for (const j of geo(s.n).nb[m]) if (s.b[j] === s.t && !z.has(j)) { const g = gi(s, j); g.G.forEach(x => z.add(x)); if (g.lib.size === 1) k++; } return k > 1; }), cap: (G, s, m) => m !== PASS && did(s, m, () => s.st[s.st.length - 2].length > 0) } };
root.GO = GO;
})(typeof self !== 'undefined' ? self : globalThis);
