/* 【ot.js】黑白棋：規則（照世界黑白棋聯盟）和電腦對手。黑先；一定要夾住對方才能放；不能放就跳過；兩邊都不能放就數棋子。 */
(function (root) {
const RAY = []; for (let i = 0; i < 64; i++) { const r = i >> 3, c = i & 7; RAY[i] = []; for (const [a, b] of [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]) { const L = []; for (let x = r + a, y = c + b; x >= 0 && y >= 0 && x < 8 && y < 8; x += a, y += b) L.push(x * 8 + y); if (L.length > 1) RAY[i].push(L); } }
const START = '.'.repeat(27) + 'ox' + '.'.repeat(6) + 'xo' + '.'.repeat(27) + ' w';
const fromFen = f => { const s = { b: new Int8Array(64), t: / b$/.test(f) ? -1 : 1, st: [], cnt: 0 }; for (let i = 0; i < 64; i++) { s.b[i] = f[i] === 'x' ? 1 : f[i] === 'o' ? -1 : 0; if (s.b[i]) s.cnt++; } return s; };
const toFen = s => Array.from(s.b, v => v > 0 ? 'x' : v < 0 ? 'o' : '.').join('') + (s.t > 0 ? ' w' : ' b');
function turns(s, i, me) { const o = [], b = s.b; if (b[i]) return o; for (const ray of RAY[i]) { let k = 0; while (k < ray.length && b[ray[k]] === -me) k++; if (k && k < ray.length && b[ray[k]] === me) for (let j = 0; j < k; j++) o.push(ray[j]); } return o; }
const can = (s, i, me) => { const b = s.b; if (b[i]) return false; for (const ray of RAY[i]) { if (b[ray[0]] !== -me) continue; let k = 1; while (k < ray.length && b[ray[k]] === -me) k++; if (k < ray.length && b[ray[k]] === me) return true; } return false; };
const moves = (s, me) => { const o = []; for (let i = 0; i < 64; i++) if (can(s, i, me)) o.push(i); return o; }, any = (s, me) => { for (let i = 0; i < 64; i++) if (can(s, i, me)) return true; return false; };
const legal = s => moves(s, s.t);
function make(s, m) { const L = turns(s, m, s.t), me = s.t; for (const i of L) s.b[i] = me; s.b[m] = me; s.cnt++; s.st.push(m, L, me); s.t = any(s, -me) ? -me : any(s, me) ? me : -me; return true; } // 對方不能放，就再換自己
function unmake(s) { const me = s.st.pop(), L = s.st.pop(), m = s.st.pop(); s.b[m] = 0; for (const i of L) s.b[i] = -me; s.cnt--; s.t = me; }
const diff = s => { let d = 0; for (let i = 0; i < 64; i++) d += s.b[i]; return d; }, count = (s, v) => { let n = 0; for (let i = 0; i < 64; i++) if (s.b[i] === v) n++; return n; };
const result = s => { if (any(s, s.t)) return null; const d = diff(s); return { w: Math.sign(d), why: 'count' }; };
/* ---------- 電腦對手：角落最值錢，角落旁邊很危險；快結束時直接算到底 ---------- */
const PW = [100, -25, 10, 6, -45, 2, 3, 2, 4, 1], PI = (r, c) => { r = Math.min(r, 7 - r); c = Math.min(c, 7 - c); if (r > c) [r, c] = [c, r]; return { '00': 0, '01': 1, '02': 2, '03': 3, 11: 4, 12: 5, 13: 5, 22: 6, 23: 7, 33: 9 }[`${r}${c}`]; }, PT = Array.from({ length: 64 }, (_, i) => PW[PI(i >> 3, i & 7)]), CORN = [[0, [1, 8, 9]], [7, [6, 14, 15]], [56, [48, 49, 57]], [63, [54, 55, 62]]];
function score(s) { const b = s.b, me = s.t; let v = 0; for (let i = 0; i < 64; i++) v += b[i] * PT[i]; for (const [c, L] of CORN) if (b[c]) for (const i of L) v += (b[c] === b[i] ? 1 : 0) * b[c] * 12 - b[i] * PT[i]; return v * me + (moves(s, me).length - moves(s, -me).length) * 6; }
let end = 0, stop = false, N = 0; const now = () => (typeof performance !== 'undefined' ? performance : Date).now();
function look(s, d, a, b) {
  if ((++N & 255) === 0 && now() > end) stop = true; if (stop) return 0; const L = legal(s); if (!L.length) { const x = diff(s) * s.t; return x * 1000; } if (d <= 0) return score(s);
  L.sort((x, y) => PT[y] - PT[x]); let best = -1e9; for (const m of L) { const me = s.t; make(s, m); const v = s.t === me ? look(s, d - 1, a, b) : -look(s, d - 1, -b, -a); unmake(s); if (stop) return 0; if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best;
}
const LV = [null, { n: 90, slip: .5, greedy: 1 }, { n: 70, slip: .15, d: 0 }, { n: 34, slip: .05, d: 1 }, { n: 12, slip: 0, d: 3 }, { d: 30, ms: 1300 }];
function think(kind, q, rand) {
  const s = fromFen(q.fen), lv = kind === 'hint' ? { d: 30, ms: q.ms || 900 } : typeof q.lv === 'object' ? q.lv : LV[q.lv], L = legal(s); if (!L.length) return null; if (L.length === 1) return { m: L[0], v: 0 }; if (rand() < lv.slip) return { m: L[rand() * L.length | 0], v: 0 };
  N = 0; stop = false; end = now() + (q.slow ? 320 : lv.ms || 3000); const one = (m, d, a) => { const me = s.t; make(s, m); const v = s.t === me ? look(s, d, a, 1e9) : -look(s, d, -1e9, -a); unmake(s); return v; };
  if (!lv.ms) { let bm = L[0], bv = -1e9; for (const m of L) { const v = (lv.greedy ? turns(s, m, s.t).length * 20 : one(m, lv.d, -1e9)) + (rand() + rand() - 1) * lv.n; if (v > bv) { bv = v; bm = m; } } return { m: bm, v: bv }; }
  L.sort((x, y) => PT[y] - PT[x]); let out = { m: L[0], v: 0 }; const left = 64 - s.cnt; for (let d = 1; d <= left; d++) { let a = -1e9, bm = -1; if (left <= 10) d = left; for (const m of L) { const v = one(m, d - 1, a); if (stop) break; if (v > a) { a = v; bm = m; } } if (bm >= 0 && !stop) { out = { m: bm, v: a, d }; L.splice(L.indexOf(bm), 1); L.unshift(bm); } if (stop) break; } return out;
}
const solve = (s, me) => { const L = legal(s); if (!L.length) return diff(s) * me; let b = -99; const mine = s.t === me; if (!mine) b = 99; for (const m of L) { make(s, m); const v = solve(s, me); unmake(s); b = mine ? Math.max(b, v) : Math.min(b, v); } return b; }; // 剩很少格時，直接算到最後
const OT = { id: 'ot', put: 1, START, fromFen, toFen, legal, make, unmake, result, think, solve, LV, turns, moves, count, pname: v => v > 0 ? '黑棋' : '白棋', from: m => m, to: m => m, lastOf: m => [m], key: toFen, show: legal, again: '對方沒有地方可以放，再換你一次。',
  note: (s, m) => 'abcdefgh'[m & 7] + ((m >> 3) + 1), why: (s, i) => s.b[i] ? '這裡已經有棋子了。' : '放這裡夾不到對方的棋，不能放。',
  tally: (s, me) => [`<b class="tl"><i class="${me > 0 ? 'w' : 'k'}"></i>${count(s, -me)}</b>`, `<b class="tl"><i class="${me > 0 ? 'k' : 'w'}"></i>${count(s, me)}</b>`],
  overText: (s, o, side) => { const a = count(s, 1), b = count(s, -1); return `黑棋 ${a} 顆，白棋 ${b} 顆，${o.w ? side(o.w) + '棋比較多！' : '一樣多，平手！'}`; },
  reason: (s, m) => { const n = turns(s, m, s.t).length; return [0, 7, 56, 63].includes(m) ? '放角落！角落的棋永遠不會被翻走。' : `試試放這裡，可以翻 ${n} 顆。`; },
  WANT: { corner: (G, s, m) => [0, 7, 56, 63].includes(m), most: (G, s, m) => { const n = turns(s, m, s.t).length; return legal(s).every(x => turns(s, x, s.t).length <= n); } } };
root.OT = OT;
})(typeof self !== 'undefined' ? self : globalThis);
