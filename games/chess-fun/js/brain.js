/* 【brain.js】電腦對手：往前想幾步、挑一步。象棋（XQ）和西洋棋（CH）共用。
   五個等級在 LV：d 往前想幾步、n 判斷會看錯多少、slip 有多常隨便走一步、ms 最多想多久。改等級以後要跑 tests/arena.js 確認強弱有差。 */
(function (root) {
const MATE = 30000, SZ = 1 << 18, TK = new Float64Array(SZ), TV = new Int32Array(SZ), TM = new Int32Array(SZ), TD = new Int8Array(SZ), TF = new Int8Array(SZ);
const LV = {
  xq: [null, { d: 1, n: 300, slip: .6 }, { d: 1, n: 100, slip: .15 }, { d: 2, n: 300, slip: .24 }, { d: 3, n: 180, slip: .1 }, { d: 12, n: 0, slip: 0, ms: 1400 }],
  ch: [null, { d: 1, n: 300, slip: .6 }, { d: 1, n: 100, slip: .15 }, { d: 2, n: 250, slip: .18 }, { d: 3, n: 150, slip: .09 }, { d: 12, n: 0, slip: 0, ms: 1400 }]
};
let G, s, end = 0, nodes = 0, stop = false, seen, path, kill, hist, rand = Math.random;
const now = () => (typeof performance !== 'undefined' ? performance : Date).now();
const val = m => { const v = s.b[G.to(m)]; return (v ? G.VAL[v < 0 ? -v : v] : 0) + (m >> 14 ? 800 : 0); };
function order(L, tm, ply) {
  const k = kill[ply] || (kill[ply] = [0, 0]), w = new Map();
  for (const m of L) { const v = val(m); w.set(m, m === tm ? 1e9 : v ? 1e6 + v * 16 - G.VAL[Math.abs(s.b[G.from(m)])] / 16 : m === k[0] ? 9e5 : m === k[1] ? 8e5 : hist[(m & 16383) + (s.t > 0 ? 0 : 16384)]); }
  return L.sort((a, b) => w.get(b) - w.get(a));
}
function quiet(a, b, dep) { // 把正在互相吃的先算完，才不會看到一半就說好
  if ((++nodes & 1023) === 0 && end && now() > end) stop = true; if (stop) return 0;
  const v = G.score(s); if (v >= b || dep > 7) return v; if (v > a) a = v;
  const L = G.gen(s).filter(val).sort((x, y) => val(y) * 8 - G.VAL[Math.abs(s.b[G.from(y)])] / 8 - val(x) * 8 + G.VAL[Math.abs(s.b[G.from(x)])] / 8);
  for (const m of L) { if (v + val(m) + 150 < a) continue; if (!G.make(s, m)) continue; const w = -quiet(-b, -a, dep + 1); G.unmake(s); if (stop) return 0; if (w >= b) return w; if (w > a) a = w; }
  return a;
}
function look(d, a, b, ply, nul) {
  const chk = G.inCheck(s); if (chk && ply < 24) d++; if (d <= 0) return quiet(a, b, 0);
  if ((++nodes & 1023) === 0 && end && now() > end) stop = true; if (stop) return 0;
  const k = G.key(s); if (seen.has(k) || path.includes(k)) return chk && G.staleLoses ? 300 : 0; // 走回頭路：當作和棋；象棋一直將軍會輸
  const h = k % SZ; let tm = 0; if (TK[h] === k) { tm = TM[h]; if (TD[h] >= d) { const v = TV[h], f = TF[h]; if (Math.abs(v) < MATE - 200 && (f === 0 || (f === 1 && v >= b) || (f === 2 && v <= a))) return v; } }
  if (nul && !chk && d > 2 && G.score(s) >= b && (G.id === 'xq' || s.ph > 6)) { G.pass(s); path.push(k); const v = -look(d - 3, -b, -b + 1, ply + 1, false); path.pop(); (G.unpass || G.pass)(s); if (stop) return 0; if (v >= b && v < MATE - 200) return b; }
  const L = order(G.gen(s), tm, ply), a0 = a; let best = -MATE, bm = 0, n = 0; path.push(k);
  for (const m of L) {
    const q = !val(m); if (!G.make(s, m)) continue; n++; let v;
    if (n === 1) v = -look(d - 1, -b, -a, ply + 1, true);
    else { const r = d > 2 && n > 6 && q && !chk ? (n > 16 ? 2 : 1) : 0; v = -look(d - 1 - r, -a - 1, -a, ply + 1, true); if (v > a && (r || v < b)) v = -look(d - 1, -b, -a, ply + 1, true); }
    G.unmake(s); if (stop) { path.pop(); return 0; }
    if (v > best) { best = v; bm = m; } if (v > a) a = v;
    if (a >= b) { if (q) { const z = kill[ply]; if (z[0] !== m) { z[1] = z[0]; z[0] = m; } hist[(m & 16383) + (s.t > 0 ? 0 : 16384)] += d * d; } break; }
  }
  path.pop(); if (!n) return chk || G.staleLoses ? -MATE + ply : 0;
  TK[h] = k; TV[h] = best; TM[h] = bm; TD[h] = d; TF[h] = best >= b ? 1 : best <= a0 ? 2 : 0; return best;
}
function setup(game, fen, log, ms) { G = root[game]; s = G.fromFen(fen); seen = new Set(); const c = {}; for (const z of log || []) { c[z.key] = (c[z.key] || 0) + 1; if (c[z.key] > 1) seen.add(z.key); } path = []; kill = []; hist = new Float64Array(32768); nodes = 0; stop = false; end = ms ? now() + ms : 0; TK.fill(0); }
/* 走了會馬上因為規則輸掉或變和棋的步，先分出來 */
function byRule(m, log) { G.make(s, m); const L = (log || []).concat({ key: G.key(s), chk: G.inCheck(s) }), r = G.result(s, L); G.unmake(s); return r; }
function deep(maxd, log) { // 一層一層想深，時間到就用上一層的答案
  const L = G.legal(s), R = new Map(L.map(m => [m, byRule(m, log)])), me = s.t; let ok = L.filter(m => !R.get(m)), out = null;
  const win = L.find(m => R.get(m) && R.get(m).w === me); if (win) return { m: win, v: MATE - 1, d: 1 };
  if (!ok.length) return { m: L.find(m => R.get(m).w === 0) || L[0], v: 0, d: 1 }; order(ok, 0, 0); out = { m: ok[0], v: 0, d: 0 };
  for (let d = 1; d <= maxd; d++) {
    let a = -MATE, bm = 0, i = 0; path = [G.key(s)];
    for (const m of ok) { G.make(s, m); let v = i++ && d > 1 ? -look(d - 1, -a - 1, -a, 1, true) : -look(d - 1, -MATE, -a, 1, true); if (!stop && i > 1 && d > 1 && v > a) v = -look(d - 1, -MATE, -a, 1, true); G.unmake(s); if (stop) break; if (v > a) { a = v; bm = m; } }
    if (bm && (!stop || a > -MATE)) { if (!stop || bm !== ok[0]) out = { m: bm, v: a, d }; ok.splice(ok.indexOf(bm), 1); ok.unshift(bm); }
    if (stop || Math.abs(a) > MATE - 200 || ok.length === 1) break;
  }
  const dr = L.find(m => R.get(m) && R.get(m).w === 0); if (dr && out.v < -250) return { m: dr, v: 0, d: out.d }; return out;
}
const dice = L => { let r = rand() * L.reduce((t, x) => t + x[1], 0); for (const x of L) if ((r -= x[1]) <= 0) return x[0]; return L[0][0]; };
/* 電腦走一步。q = { game, fen, log, lv } */
function play(q) {
  if (root[q.game].think) return root[q.game].think('play', q, rand); let lv = typeof q.lv === 'object' ? q.lv : LV[q.game.toLowerCase()][q.lv]; if (q.slow && q.lv >= 4) lv = { ...lv, d: 6, ms: q.lv === 5 ? 320 : 120 }; setup(q.game, q.fen, q.log, lv.ms); s.st.length = 0;
  const ply = q.log ? q.log.length - 1 : 99; if ((lv.d > 2) && ply < 2) { const f = G.fromFen(q.fen); f.st.length = ply * (G.id === 'xq' ? 3 : 6); const B = G.book(f); if (B && B.length) return { m: dice(B), v: 0, d: 0 }; }
  const L = G.legal(s); if (!L.length) return null; if (lv.ms) return deep(lv.d, q.log);
  if (rand() < lv.slip) return { m: L[rand() * L.length | 0], v: 0, d: 0 };
  let best = null, bv = -1e9; path = [G.key(s)];
  for (const m of L) { const r = byRule(m, q.log); let v; if (r) v = r.w === s.t ? MATE : r.w ? -MATE : 0; else { G.make(s, m); v = lv.d === 1 ? -G.score(s) : -look(lv.d - 1, -MATE, MATE, 1, false); G.unmake(s); } v += (rand() + rand() - 1) * lv.n; if (v > bv) { bv = v; best = m; } }
  return { m: best, v: bv, d: lv.d };
}
/* 給孩子的提示：認真想一下，回傳最好的一步 */
function hint(q) { if (root[q.game].think) return root[q.game].think('hint', q, rand); setup(q.game, q.fen, q.log, q.ms || 900); return deep(8, q.log); }
/* 認真想 ms 毫秒：最好的一步和分數（復盤用） */
function bestOf(game, fen, ms) { setup(game, fen, null, ms); if (!G.legal(s).length) return null; return deep(5, null); }
root.BRAIN = { LV, play, hint, best: bestOf, MATE, seed(f) { rand = f; }, get nodes() { return nodes; } };
})(typeof self !== 'undefined' ? self : globalThis);
