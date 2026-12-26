/* 【ck.js】跳棋（星星棋盤）：兩個人，各 10 顆，先全部走進對面的角落就贏。
   一次走一格，或連續跳：隔壁有棋、棋的另一邊是空的，就可以跳過去，不會吃掉棋。別人的角落可以跳過，不能停。 */
(function (root) {
const LEN = [1, 2, 3, 4, 13, 12, 11, 10, 9, 10, 11, 12, 13, 4, 3, 2, 1], P = [], ID = {};
LEN.forEach((n, r) => { for (let k = 0; k < n; k++) { const x = 12 - (n - 1) + k * 2; ID[r + ',' + x] = P.length; P.push([r, x]); } });
const N = P.length, at = (r, x) => { const v = ID[r + ',' + x]; return v == null ? -1 : v; }, D = [[0, 2], [0, -2], [1, 1], [1, -1], [-1, 1], [-1, -1]], NB = P.map(([r, x]) => D.map(([a, b]) => at(r + a, x + b))), J2 = P.map(([r, x]) => D.map(([a, b]) => at(r + 2 * a, x + 2 * b)));
const TOP = [], BOT = [], ZONE = new Uint8Array(N); // ZONE：1 上面的角、2 下面的角、3 兩旁別人的角
P.forEach(([r, x], i) => { if (r < 4) { TOP.push(i); ZONE[i] = 1; } else if (r > 12) { BOT.push(i); ZONE[i] = 2; } else { const e = r < 9 ? r - 4 : 12 - r; if (x < 8 - e || x > 16 + e) ZONE[i] = 3; } });
const GOAL = { 1: TOP, '-1': BOT }, HOME = { 1: BOT, '-1': TOP };
const DIST = { 1: P.map(([r, x]) => r + Math.max(0, Math.abs(x - 12) - r) / 2), '-1': P.map(([r, x]) => 16 - r + Math.max(0, Math.abs(x - 12) - (16 - r)) / 2) }; // 離目標尖端多遠
const START = P.map((_, i) => ZONE[i] === 2 ? 'x' : ZONE[i] === 1 ? 'o' : '.').join('') + ' w';
const fromFen = f => { const s = { b: new Int8Array(N), t: / b$/.test(f) ? -1 : 1, st: [], n: 0 }; for (let i = 0; i < N; i++) s.b[i] = f[i] === 'x' ? 1 : f[i] === 'o' ? -1 : 0; s.n = +(f.split(' ')[2] || 0); return s; };
const toFen = s => Array.from(s.b, v => v > 0 ? 'x' : v < 0 ? 'o' : '.').join('') + (s.t > 0 ? ' w' : ' b');
const ok = i => ZONE[i] !== 3; // 不能停在旁邊別人的角
function reach(s, i, prev) { // 連跳可以到的每一格；prev 記從哪裡跳來
  const b = s.b, me = b[i], seen = new Set([i]), q = [i]; b[i] = 0; for (let h = 0; h < q.length; h++) for (let d = 0; d < 6; d++) { const o = NB[q[h]][d], t = J2[q[h]][d]; if (o >= 0 && b[o] && t >= 0 && !b[t] && !seen.has(t)) { seen.add(t); q.push(t); if (prev) prev[t] = q[h]; } } b[i] = me; return q.slice(1);
}
function pieceTo(s, i, out) { const S = new Set(); for (const t of NB[i]) if (t >= 0 && !s.b[t]) S.add(t); for (const t of reach(s, i)) S.add(t); const g = GOAL[s.b[i]], inG = g.includes(i); for (const t of S) if (ok(t) && !(inG && !g.includes(t))) out.push(i | t << 7); return out; } // 走進目標角落就不再出來
const legal = s => { const o = []; for (let i = 0; i < N; i++) if (s.b[i] === s.t) pieceTo(s, i, o); return o; };
const make = (s, m) => { const f = m & 127, t = m >> 7; s.b[t] = s.b[f]; s.b[f] = 0; s.t = -s.t; s.n++; s.st.push(m); return true; }, unmake = s => { const m = s.st.pop(), f = m & 127, t = m >> 7; s.b[f] = s.b[t]; s.b[t] = 0; s.t = -s.t; s.n--; };
function path(s, m) { const f = m & 127, t = m >> 7; if (NB[f].includes(t)) return [f, t]; const pv = {}; reach(s, f, pv); const L = [t]; while (L[0] !== f) L.unshift(pv[L[0]]); return L; }
const inside = (s, me) => GOAL[me].filter(i => s.b[i] === me).length;
const done = (s, me, n) => { const k = inside(s, me); return k === 10 || (n >= 80 && k >= 5 && GOAL[me].every(i => s.b[i])); }; // 對方賴在家裡不走：各走 40 步以後，把剩下的位子填滿也算到了
const result = (s, log) => { const n = log ? log.length - 1 : s.n; for (const me of [-s.t, s.t]) if (done(s, me, n)) return { w: me, why: 'home' }; if (n >= 400) return { w: 0, why: 'long' }; if (!legal(s).length) return { w: 0, why: 'stuck' }; return null; };
const far = (s, me) => { let v = 0, w = 0; for (let i = 0; i < N; i++) if (s.b[i] === me) { const d = DIST[me][i]; v += d; if (d > w) w = d; } return v + w * .7 - inside(s, me) * .6; }; // 全部的棋還差多遠，最後一顆多算一點
const LV = [null, { n: 5, slip: .45 }, { n: 3, slip: .12 }, { n: .7, slip: .02 }, { d: 2, w: 14, n: .2 }, { d: 3, w: 16, ms: 1300 }];
let end = 0, stop = false, X = 0; const now = () => (typeof performance !== 'undefined' ? performance : Date).now(), gain = m => (me => DIST[me][m & 127] - DIST[me][m >> 7]);
function look(s, d, a, b, w) { if ((++X & 63) === 0 && now() > end) stop = true; if (stop) return 0; const me = s.t; if (inside(s, -me) === 10) return -1000 - d; if (d <= 0) return far(s, -me) - far(s, me); const L = legal(s).map(m => [m, gain(m)(me)]).sort((x, y) => y[1] - x[1]).slice(0, w); let best = -1e9; for (const [m] of L) { make(s, m); const v = -look(s, d - 1, -b, -a, w); unmake(s); if (stop) return 0; if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return L.length ? best : 0; }
function think(kind, q, rand) {
  const s = fromFen(q.fen), me = s.t, lv = kind === 'hint' ? { d: 3, w: 16, ms: q.ms || 900 } : typeof q.lv === 'object' ? q.lv : LV[q.lv], L = legal(s); if (!L.length) return null;
  const old = new Set((q.log || []).slice(-9).map(z => z.key)), again = m => { make(s, m); const k = toFen(s); unmake(s); return old.has(k) ? 6 : 0; };
  if (!lv.d) { if (rand() < lv.slip) { const F = L.filter(m => gain(m)(me) >= 0), Z = F.length ? F : L; return { m: Z[rand() * Z.length | 0] }; } const f0 = far(s, me); let bm = L[0], bv = -1e9; for (const m of L) { make(s, m); const v = f0 - far(s, me); unmake(s); const x = v - again(m) + (rand() + rand() - 1) * lv.n; if (x > bv) { bv = x; bm = m; } } return { m: bm, v: bv }; }
  X = 0; stop = false; end = now() + (q.slow ? 300 : lv.ms || 2500); let out = null, C = L.map(m => [m, gain(m)(me)]).sort((x, y) => y[1] - x[1]).slice(0, lv.w + 14).map(x => x[0]);
  for (let d = 1; d <= lv.d; d++) { let a = -1e9, bm = -1; for (const m of C) { make(s, m); let v = -look(s, d - 1, -1e9, lv.n ? 1e9 : -a + 8, lv.w); unmake(s); if (stop) break; v += -again(m) + (rand() - .5) * (lv.n || .02); if (v > a) { a = v; bm = m; } } if (bm >= 0 && (!stop || !out)) { out = { m: bm, v: a, d }; C = [bm, ...C.filter(x => x !== bm)]; } if (stop) break; } return out || { m: C[0], v: 0 };
}
const CK = { id: 'ck', N, P, ZONE, NB, TOP, BOT, GOAL, START, fromFen, toFen, legal, pieceTo, make, unmake, result, path, inside, gain, HOME, think, LV, pname: v => '棋子', from: m => m & 127, to: m => m >> 7, key: toFen, at,
  note: (s, m) => { const n = path(s, m).length - 1; return NB[m & 127].includes(m >> 7) ? '走一格' : `跳 ${n} 次`; }, talk: (s, m) => { const n = path(s, m).length - 1; return n > 1 ? `我連跳 ${n} 次！` : ''; },
  why: (s, i, t) => ZONE[t] === 3 ? '那是別人的角落，可以跳過去，不能停在那裡。' : GOAL[s.b[i]].includes(i) ? '已經到家的棋子，只能在家裡面移動。' : '走一格，或是隔著一顆棋跳過去，才到得了。',
  tally: (s, me, two) => [`<b class="tl">到家 ${inside(s, -me)}／10</b>`, `<b class="tl">到家 ${inside(s, me)}／10</b>`],
  overText: (s, o, side) => o.w ? `${side(o.w)}棋先全部到家了！` : '走了很久還沒有人到家，算平手。', reason: (s, m) => { const n = path(s, m).length - 1; return NB[m & 127].includes(m >> 7) ? '走這一格，幫後面的棋搭橋。' : n > 1 ? `這顆可以連跳 ${n} 次！` : '這顆可以跳過去。'; },
  WANT: { hop: (G, s, m) => !NB[m & 127].includes(m >> 7), hop2: (G, s, m) => !NB[m & 127].includes(m >> 7) && path(s, m).length > 2, far: (G, s, m) => { const g = x => DIST[s.t][x & 127] - DIST[s.t][x >> 7]; return legal(s).every(x => g(x) <= g(m) + 1e-9); } } };
root.CK = CK;
})(typeof self !== 'undefined' ? self : globalThis);
