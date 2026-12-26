/* 【gm.js】五子棋：規則、電腦對手、棋盤、教學。
   規則用最常見的自由五子棋：黑先，五顆或更多連成一線就贏，沒有禁手（禁手是比賽用的連珠規則）。 */
(function (root) {
const DIR = [[0, 1], [1, 0], [1, 1], [1, -1]];
const LN = {}; // 每種大小的所有五連格
function lines(n) {
  if (LN[n]) return LN[n]; const L = [], at = Array.from({ length: n * n }, () => []);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (const [a, b] of DIR) { const er = r + 4 * a, ec = c + 4 * b; if (er < n && ec >= 0 && ec < n) { const k = L.length, x = [0, 1, 2, 3, 4].map(i => (r + a * i) * n + c + b * i); L.push(x); x.forEach(i => at[i].push(k)); } } return LN[n] = { L, at };
}
const start = md => { const n = +md || 11; return `${n}/${'.'.repeat(n * n)} w`; };
function fromFen(f) { const [x, t] = f.split(' '), [n, z] = x.split('/'), s = { n: +n, b: new Int8Array(n * n), t: t === 'b' ? -1 : 1, st: [], win: 0, cnt: 0, x: new Uint8Array(lines(+n).L.length), o: new Uint8Array(lines(+n).L.length), v: 0, f: [0, 0] }; for (let i = 0; i < z.length; i++) { s.b[i] = z[i] === 'x' ? 1 : z[i] === 'o' ? -1 : 0; if (s.b[i]) s.cnt++; } lines(s.n).L.forEach((l, k) => { for (const i of l) if (s.b[i] > 0) s.x[k]++; else if (s.b[i]) s.o[k]++; s.v += ev(s, k); s.f[0] += +(s.x[k] === 4 && !s.o[k]); s.f[1] += +(s.o[k] === 4 && !s.x[k]); if (s.x[k] === 5) s.win = 1; if (s.o[k] === 5) s.win = -1; }); return s; }
/* 每條五連格記著黑白各幾顆（x、o），放一顆只要改經過它的那幾條，電腦才想得快。v 是黑方的總分，f 是黑、白各有幾條「差一顆」 */
const W = [0, 1, 10, 60, 300, 0], ev = (s, k) => s.x[k] ? s.o[k] ? 0 : W[s.x[k]] : -W[s.o[k]];
function bump(s, m, me, d) { for (const k of lines(s.n).at[m]) { s.v -= ev(s, k); if (s.x[k] === 4 && !s.o[k]) s.f[0]--; if (s.o[k] === 4 && !s.x[k]) s.f[1]--; if (me > 0) s.x[k] += d; else s.o[k] += d; s.v += ev(s, k); if (s.x[k] === 4 && !s.o[k]) s.f[0]++; if (s.o[k] === 4 && !s.x[k]) s.f[1]++; if (d > 0 && (me > 0 ? s.x[k] : s.o[k]) === 5) s.win = me; } } // x 黑（先走）、o 白
const toFen = s => `${s.n}/${Array.from(s.b, v => v > 0 ? 'x' : v < 0 ? 'o' : '.').join('')} ${s.t > 0 ? 'w' : 'b'}`;
const legal = s => { const o = []; if (!s.win) for (let i = 0; i < s.b.length; i++) if (!s.b[i]) o.push(i); return o; };
function make(s, m) { s.st.push(m, s.win); s.b[m] = s.t; s.cnt++; bump(s, m, s.t, 1); s.t = -s.t; return true; }
function unmake(s) { const w = s.st.pop(), m = s.st.pop(); s.t = -s.t; bump(s, m, s.t, -1); s.b[m] = 0; s.cnt--; s.win = w; }
const winLine = s => s.win ? [...new Set(lines(s.n).L.filter(l => l.every(i => s.b[i] === s.win)).flat())] : [];
const result = s => s.win ? { w: s.win, why: 'five' } : s.cnt === s.b.length ? { w: 0, why: 'full' } : null;

/* ---------- 電腦對手 ----------
   每一格的價值＝放下去以後，經過這格的每條五連線有幾顆自己的棋（進攻）加上擋掉對方幾顆（防守） */
const ATT = [1, 12, 120, 1400, 100000], DEF = [0, 10, 100, 1100, 30000];
function worth(s, i, me, k = 1) { const { at } = lines(s.n), A = me > 0 ? s.x : s.o, B = me > 0 ? s.o : s.x; let v = 0; for (const q of at[i]) { if (!B[q]) v += ATT[A[q]]; if (!A[q] && B[q]) v += DEF[B[q]] * k; } return v; }
function near(s) { const n = s.n, o = []; if (!s.cnt) return [(n * n) >> 1]; for (let i = 0; i < n * n; i++) { if (s.b[i]) continue; const r = (i / n) | 0, c = i % n; let ok = false; for (let a = -2; a <= 2 && !ok; a++) for (let b = -2; b <= 2; b++) { const x = r + a, y = c + b; if (x >= 0 && y >= 0 && x < n && y < n && s.b[x * n + y]) { ok = true; break; } } if (ok) o.push(i); } return o.length ? o : legal(s); }
const five = (s, me) => { if (!s.f[me > 0 ? 0 : 1]) return -1; const { L } = lines(s.n), A = me > 0 ? s.x : s.o, B = me > 0 ? s.o : s.x; for (let k = 0; k < L.length; k++) if (A[k] === 4 && !B[k]) return L[k].find(i => !s.b[i]); return -1; }; // 差一顆就五連的那格
const total = s => (s.v + (s.t > 0 ? 25 : -25)) * s.t;
/* 連續衝四：每一步都逼對方擋，直到贏。找到就回傳第一步，找不到回 -1 */
function rush(s, d) {
  const f = five(s, s.t); if (f >= 0) return f; if (!d || now() > end) return -1; const { L } = lines(s.n), A = s.t > 0 ? s.x : s.o, B = s.t > 0 ? s.o : s.x, h = five(s, -s.t), seen = new Set();
  for (let k = 0; k < L.length; k++) if (A[k] === 3 && !B[k]) for (const m of L[k]) { if (s.b[m] || seen.has(m) || (h >= 0 && m !== h)) continue; seen.add(m); make(s, m); const g = five(s, -s.t); let win = false; if (g >= 0) { make(s, g); win = !s.win && rush(s, d - 1) >= 0; unmake(s); } unmake(s); if (win) return m; } return -1;
}
let end = 0, stop = false; const now = () => (typeof performance !== 'undefined' ? performance : Date).now(), WIN = 1e6;
function look(s, d, a, b, w) {
  if (s.win) return -WIN - d; if (s.cnt === s.b.length) return 0; if (now() > end) { stop = true; return 0; }
  if (five(s, s.t) >= 0) return WIN + d - 1; const def = five(s, -s.t); if (d <= 0 && def < 0) return total(s);
  const L = def >= 0 ? [def] : near(s).map(i => [i, worth(s, i, s.t)]).sort((x, y) => y[1] - x[1]).slice(0, w).map(x => x[0]); let best = -2 * WIN;
  for (const m of L) { make(s, m); const v = -look(s, def >= 0 && d <= 0 ? 0 : d - 1, -b, -a, w); unmake(s); if (stop) return 0; if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best;
}
const LV = [null, { n: 1.4, slip: .35, see: .35 }, { n: .75, slip: .1, see: .8 }, { n: .45, slip: .03, see: .94 }, { d: 2, w: 8, ms: 500, n: .35 }, { d: 10, w: 12, ms: 1500, rush: 12 }];
function think(kind, q, rand) {
  const s = fromFen(q.fen), lv = kind === 'hint' ? { d: 8, w: 10, ms: q.ms || 900, rush: 10 } : typeof q.lv === 'object' ? q.lv : LV[q.lv], C = near(s), mine = five(s, s.t), his = five(s, -s.t);
  if (!lv.d) { // 前三級：看一步，會看錯、會漏擋
    if (mine >= 0 && rand() < Math.max(.6, lv.see)) return { m: mine }; if (his >= 0 && rand() < lv.see) return { m: his }; if (rand() < lv.slip) return { m: C[rand() * C.length | 0] };
    let bm = C[0], bv = -1; for (const i of C) { let v = worth(s, i, s.t, lv.see); if (v >= 1000 && rand() > lv.see) v = 100; v *= 1 + (rand() * 2 - 1) * Math.min(.95, lv.n); if (v > bv) { bv = v; bm = i; } } return { m: bm };
  }
  if (mine >= 0) return { m: mine, v: WIN }; if (his >= 0) return { m: his, v: 0 }; if (s.cnt < 2 && s.cnt) { const n = s.n, x = s.b.findIndex(v => v), L = [x - n - 1, x - n + 1, x + n - 1, x + n + 1, x - 1, x + 1, x - n, x + n].filter(i => C.includes(i)); return { m: L[rand() * L.length | 0], v: 0 }; }
  end = now() + (q.slow ? Math.min(lv.ms, 320) : lv.ms); stop = false; if (lv.rush) { const m = rush(s, lv.rush); if (m >= 0) return { m, v: WIN }; } end = now() + (q.slow ? Math.min(lv.ms, 320) : lv.ms); let L = C.map(i => [i, worth(s, i, s.t) * (lv.n ? 1 + (rand() * 2 - 1) * lv.n : 1)]).sort((x, y) => y[1] - x[1]).slice(0, lv.w + 4).map(x => x[0]), out = { m: L[0], v: 0 };
  for (let d = 2; d <= lv.d; d += 2) { let a = -2 * WIN, bm = -1; for (const m of L) { make(s, m); const v = -look(s, d - 1, -2 * WIN, -a, lv.w); unmake(s); if (stop) break; if (v > a) { a = v; bm = m; } } if (bm >= 0 && (!stop || a > out.v)) { out = { m: bm, v: a, d }; L = [bm, ...L.filter(x => x !== bm)]; } if (stop || Math.abs(a) > WIN / 2) break; } return out;
}
const ends = (s, me) => { const { L } = lines(s.n), A = me > 0 ? s.x : s.o, B = me > 0 ? s.o : s.x, e = new Set(); for (let k = 0; k < L.length; k++) if (A[k] === 4 && !B[k]) e.add(L[k].find(i => !s.b[i])); return e.size; }; // 有幾個地方放下去就五連
const put = (s, m, f) => { make(s, m); const r = f(); unmake(s); return r; }, four2 = (s, m) => { const me = s.t; return put(s, m, () => !s.win && ends(s, me) > 1); };
const open3 = (s, me) => { const t = s.t; s.t = me; const r = near(s).some(i => four2(s, i)); s.t = t; return r; }; // 活三：再放一顆就會變成兩頭都能連的四
const GM = { id: 'gm', put: 1, start, START: start(11), fromFen, toFen, legal, make, unmake, result, winLine, think, near, five, open3, ends, LV, pname: v => v > 0 ? '黑棋' : '白棋', from: m => m, to: m => m, lastOf: m => [m], key: s => toFen(s),
  note: (s, m) => 'ABCDEFGHJKLMNOP'[m % s.n] + (s.n - ((m / s.n) | 0)), why: () => '這裡已經有棋子了，換一個點。',
  overText: (s, o, side) => o.w ? `${side(o.w)}棋連成五顆了！` : '棋盤放滿了，沒有人連成五顆，算平手。',
  reason(s, m) { const me = s.t, w = put(s, m, () => s.win); if (w) return '放這裡就連成五顆了！'; if (five(s, -me) === m) return '對方快連成五顆了，要擋這裡。'; const f = put(s, m, () => ends(s, me)), t = !open3(s, me) && put(s, m, () => open3(s, me)); return f ? '放這裡，就有四顆連在一起。' : t ? '放這裡，可以排出三顆，兩邊都空著。' : '放這裡，可以連自己的，也可以擋對方。'; },
  WANT: { five: (G, s, m) => put(s, m, () => !!s.win), block: (G, s, m) => put(s, m, () => five(s, s.t) < 0), four2: (G, s, m) => four2(s, m) } };
root.GM = GM;
})(typeof self !== 'undefined' ? self : globalThis);
