/* 【bq.js】暗棋（台灣玩法）：半個象棋盤 4×8，棋子全部蓋著。先翻的人翻到什麼顏色，就用那個顏色。
   大小：帥將 > 仕士 > 相象 > 俥車 > 傌馬 > 炮包 > 兵卒，大的吃小的，一樣大可以互吃；兵卒可以吃將帥，將帥不能吃兵卒；炮包要隔一顆棋跳過去吃，不管大小。
   99 是還沒翻開的棋。蓋著的是什麼只有畫面知道（s.d），送給電腦對手的局面不會帶過去，電腦不能偷看。 */
(function (root) {
const N = 32, W = 4, RK = [0, 7, 6, 5, 3, 4, 2, 1], CH = { 1: '帥', 2: '仕', 3: '相', 4: '傌', 5: '俥', 6: '炮', 7: '兵', '-1': '將', '-2': '士', '-3': '象', '-4': '馬', '-5': '車', '-6': '包', '-7': '卒' }; // 編號和象棋一樣
const VAL = [0, 60, 36, 20, 9, 13, 26, 7], ALL = []; for (const c of [1, -1]) for (const [p, n] of [[1, 1], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 5]]) for (let i = 0; i < n; i++) ALL.push(p * c);
const NB = [], RAY = []; for (let i = 0; i < N; i++) { const r = (i / W) | 0, c = i % W; NB[i] = []; RAY[i] = []; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const L = []; for (let x = r + a, y = c + b; x >= 0 && y >= 0 && x < 8 && y < W; x += a, y += b) L.push(x * W + y); if (L.length) { NB[i].push(L[0]); RAY[i].push(L); } } }
const code = v => v === 0 ? '.' : v === 99 ? '?' : 'KAEHRCPkaehrcp'[v > 0 ? v - 1 : 6 - v], num = c => c === '.' ? 0 : c === '?' ? 99 : (k => k < 7 ? k + 1 : 6 - k)('KAEHRCPkaehrcp'.indexOf(c));
/* 局面：看得到的 32 格/底下真的是什麼（沒有就 -）/被吃掉的 誰走 先翻的人是什麼顏色 幾步沒吃沒翻 */
function deal(rnd = Math.random) { const L = ALL.slice(); for (let i = L.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return `${'?'.repeat(N)}/${L.map(code).join('')}/ w 0 0`; }
function fromFen(f) { const [x, t, c, q] = f.split(' '), [b, d, e] = x.split('/'); return { b: Int8Array.from([...b].map(num)), d: d && d !== '-' ? [...d].map(num) : null, e: [...(e || '')].map(num), t: t === 'b' ? -1 : 1, c: +c || 0, q: +q || 0, st: [] }; }
const pub = s => `${Array.from(s.b, code).join('')}/-/${s.e.map(code).join('')} ${s.t > 0 ? 'w' : 'b'} ${s.c} ${s.q}`; // 給電腦看的：沒有底牌
const mine = (s, i) => { const v = s.b[i]; return v && v !== 99 && s.c && Math.sign(v) === s.t * s.c; };
const eats = (a, b) => { const x = Math.abs(a), y = Math.abs(b); return x === 6 ? false : x === 1 && y === 7 ? false : x === 7 && y === 1 ? true : RK[x] >= RK[y]; };
function pieceTo(s, i, o) {
  const b = s.b, v = b[i], c = Math.sign(v); for (const t of NB[i]) if (!b[t] || (b[t] !== 99 && b[t] * c < 0 && eats(v, b[t]))) o.push(i | t << 7);
  if (Math.abs(v) === 6) for (const L of RAY[i]) { let k = 0; while (k < L.length && !b[L[k]]) k++; for (k++; k < L.length && !b[L[k]]; k++); if (k < L.length && b[L[k]] !== 99 && b[L[k]] * c < 0) o.push(i | L[k] << 7); } return o;
}
const legal = s => { const o = []; for (let i = 0; i < N; i++) if (s.b[i] === 99) o.push(i | i << 7); else if (mine(s, i)) pieceTo(s, i, o); return o; };
function make(s, m) { const f = m & 127, t = m >> 7; s.st.push(m, s.b[t], s.c, s.q); if (f === t) { s.b[f] = s.d ? s.d[f] : 0; if (!s.c) s.c = Math.sign(s.b[f]) * s.t; s.q = 0; } else { if (s.b[t]) { s.e.push(s.b[t]); s.q = 0; } else s.q++; s.b[t] = s.b[f]; s.b[f] = 0; } s.t = -s.t; return true; }
function unmake(s) { const q = s.st.pop(), c = s.st.pop(), x = s.st.pop(), m = s.st.pop(), f = m & 127, t = m >> 7; if (f === t) s.b[f] = 99; else { s.b[f] = s.b[t]; s.b[t] = x; if (x) s.e.pop(); } s.c = c; s.q = q; s.t = -s.t; }
const LIMIT = 50, key = s => pub(s).replace(/ \d+$/, '');
function result(s, log) { if (!legal(s).length) return { w: -s.t, why: 'none' }; if (s.q >= LIMIT) return { w: 0, why: 'quiet' }; if (log && log.length > 8) { const k = log[log.length - 1].key; if (log.filter(z => z.key === k).length >= 3) return { w: 0, why: 'rep' }; } return null; }
/* ---------- 電腦對手：看得到的棋往前想幾步；翻棋就把還沒出現的棋平均算一算 ---------- */
const pool = s => { const n = {}; for (const v of ALL) n[v] = (n[v] || 0) + 1; for (const v of s.b) if (v && v !== 99) n[v]--; for (const v of s.e) n[v]--; return Object.entries(n).filter(x => x[1] > 0).map(x => [+x[0], x[1]]); };
function score(s) { let v = 0, a = 0, b = 0; for (let i = 0; i < N; i++) { const x = s.b[i]; if (x && x !== 99) { v += Math.sign(x) * VAL[Math.abs(x)]; x > 0 ? a++ : b++; } } for (const x of s.e) { v -= Math.sign(x) * VAL[Math.abs(x)] * .6; } const w = v * s.c * s.t; let near = 0; if (w > 25) for (let i = 0; i < N; i++) if (mine(s, i) && Math.abs(s.b[i]) !== 6) { let d = 9; for (let j = 0; j < N; j++) { const y = s.b[j]; if (y && y !== 99 && y * s.b[i] < 0 && eats(s.b[i], y)) d = Math.min(d, Math.abs((i >> 2) - (j >> 2)) + Math.abs((i & 3) - (j & 3))); } if (d < 9) near -= d * .25; } return w + near; }
let end = 0, stop = false, X = 0; const now = () => (typeof performance !== 'undefined' ? performance : Date).now();
const moves = s => { const o = []; for (let i = 0; i < N; i++) if (mine(s, i)) pieceTo(s, i, o); return o; }, hid = s => { for (const v of s.b) if (v === 99) return true; return false; };
function look(s, d, a, b, cap) {
  if ((++X & 255) === 0 && now() > end) stop = true; if (stop) return 0; const h = hid(s); let L = moves(s); if (!L.length && !h) return -500 - d; if (s.q >= LIMIT) return 0; const base = score(s); if (d <= 0) { if (cap <= 0) return base; L = L.filter(m => s.b[m >> 7]); }
  let best = d <= 0 || h ? base - (d > 0 ? 1 : 0) : -1e9; if (best > a) a = best; if (a >= b) return best; L.sort((x, y) => VAL[Math.abs(s.b[y >> 7])] - VAL[Math.abs(s.b[x >> 7])]);
  for (const m of L) { make(s, m); const v = -look(s, d - 1, -b, -a, d <= 0 ? cap - 1 : cap); unmake(s); if (stop) return 0; if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best;
}
function flipValue(s, i, d) { let v = 0, n = 0; const P = pool(s), c0 = s.c; for (const [x, k] of P) { s.b[i] = x; if (!c0) s.c = Math.sign(x) * s.t; s.t = -s.t; v -= look(s, d, -1e9, 1e9, 2) * k; s.t = -s.t; s.c = c0; n += k; if (stop) break; } s.b[i] = 99; return v / Math.max(1, n); }
const LV = [null, { n: 22, slip: .5, d: 0 }, { n: 12, slip: .15, d: 0 }, { n: 6, slip: .04, d: 1 }, { n: 2, slip: 0, d: 3 }, { d: 9, ms: 1300 }];
function think(kind, q, rand) {
  const s = fromFen(q.fen), lv = kind === 'hint' ? { d: 7, ms: q.ms || 900 } : typeof q.lv === 'object' ? q.lv : LV[q.lv], L = legal(s); if (!L.length) return null; s.d = null; if (!s.c || rand() < lv.slip) return { m: L[rand() * L.length | 0] };
  const old = new Set((q.log || []).slice(-12).map(z => z.key)); X = 0; stop = false; end = now() + (q.slow ? 300 : lv.ms || 2500); let F = L.filter(m => (m & 127) === m >> 7), M = L.filter(m => (m & 127) !== m >> 7), out = null; if (F.length > 10) F = F.sort(() => rand() - .5).slice(0, 10);
  const mv = (m, d) => { make(s, m); let v = -look(s, d, -1e9, 1e9, 2); if (old.has(key(s))) v -= 4; if (s.q > 20) v -= s.q * .1; unmake(s); return v; }, val = d => { let bm = -1, bv = -1e9; for (const m of M) { const v = mv(m, d) + (rand() + rand() - 1) * (lv.n || .05); if (stop) return null; if (v > bv) { bv = v; bm = m; } } for (const m of F) { const v = flipValue(s, m & 127, Math.min(1, d)) + .6 + (rand() + rand() - 1) * (lv.n || .4); if (stop) return null; if (v > bv) { bv = v; bm = m; } } return { m: bm, v: bv, d }; };
  if (!lv.ms) return val(lv.d) || { m: L[0] }; for (let d = 0; d <= lv.d; d++) { const r = val(d); if (!r) break; out = r; } return out || { m: L[0] };
}
const SM = { 1: 2, 2: 3, 3: 5, 5: 4, 4: 6 };
const BQ = { id: 'bq', N, W, deal, START: null, fromFen, toFen: pub, legal, pieceTo, make, unmake, result, think, LV, eats, W8: VAL, pool, LIMIT, key, pname: v => CH[v], CH, from: m => m & 127, to: m => m >> 7, own: mine, flip: (s, i) => s.b[i] === 99 ? i | i << 7 : null, pops: m => (m & 127) === m >> 7 ? [m & 127] : null,
  capOf: (s, m) => (m & 127) !== m >> 7 && s.b[m >> 7] ? [s.b[m >> 7]] : [], sideName: (s, t) => s.c ? (s.c * t > 0 ? '紅' : '黑') : t > 0 ? '先翻的一' : '後翻的一',
  noBack: (mv, two, me, s) => { const L = mv.slice(two ? -1 : -(s && s.t === me ? 2 : 1)); return L.some(m => (m & 127) === m >> 7); }, // 翻開的棋不能再蓋回去
  note: (s, m) => { const f = m & 127, t = m >> 7; return f === t ? `翻${s.d ? CH[s.d[f]] : '棋'}` : s.b[t] ? `${CH[s.b[f]]}吃${CH[s.b[t]]}` : `${CH[s.b[f]]}走`; }, talk: (s, m) => { const f = m & 127, t = m >> 7; return f === t ? `我翻到${CH[s.d[f]]}。` : s.b[t] ? `我用${CH[s.b[f]]}吃掉你的${CH[s.b[t]]}。` : ''; },
  status: (s, z) => { if (!s.c) return z.two || z.me === s.t ? '翻一顆棋，翻到什麼顏色就用什麼顏色。' : '我先翻一顆，看看我是什麼顏色。'; if (z.two) return `換${z.nm}方，翻一顆或走一顆。`; if (z.busy) return z.talk || '換我，想一下…'; return (z.talk ? z.talk : '') + `你是${z.nm}方，翻一顆或走一顆。`; },
  why(s, f, t) { const b = s.b, v = b[f], w = b[t]; if (f === t && v) return '這是對方的棋。'; if (!w || w === 99) return w === 99 ? '蓋著的棋不能吃，可以把它翻開。' : '一次只能走一格，前後左右都可以。'; const nb = NB[f].includes(t), x = Math.abs(v), y = Math.abs(w); if (x === 6) return `${CH[v]}要剛好隔一顆棋，才能跳過去吃。`; if (!nb) return '要在隔壁才吃得到。'; if (x === 1 && y === 7) return `${CH[v]}不能吃${CH[w]}，要小心它！`; return `${CH[w]}比${CH[v]}大，吃不動。`; },
  overText: (s, o, side) => o.w ? `${side(-o.w)}方沒有棋可以走，${side(o.w)}方贏了！` : o.why === 'rep' ? '同樣的局面出現三次，算平手。' : `連續 ${LIMIT} 步都沒有吃棋和翻棋，算平手。`,
  reason: (s, m) => { const f = m & 127, t = m >> 7; return f === t ? '翻開這顆看看。' : s.b[t] ? `${CH[s.b[f]]}可以吃掉${CH[s.b[t]]}。` : `把${CH[s.b[f]]}走到這裡。`; },
  WANT: { flip: (G, s, m) => (m & 127) === m >> 7, cap: (G, s, m) => (m & 127) !== m >> 7 && !!s.b[m >> 7] } };
root.BQ = BQ;
})(typeof self !== 'undefined' ? self : globalThis);
