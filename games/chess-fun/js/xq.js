/* 【xq.js】象棋規則：棋盤、每顆棋怎麼走、將軍、勝負、寫成「炮二平五」。沒有畫面，電腦對手和測試也用這一份。
   棋盤是 90 格的陣列，第 0 格是左上角（黑方底線），一列 9 格。紅棋是正數、黑棋是負數。 */
(function (root) {
const K = 1, A = 2, E = 3, H = 4, R = 5, C = 6, P = 7;
const START = 'rheakaehr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RHEAKAEHR w';
const LET = { k: K, a: A, e: E, b: E, h: H, n: H, r: R, c: C, p: P };
const CH = { '1': '帥', '2': '仕', '3': '相', '4': '傌', '5': '俥', '6': '炮', '7': '兵', '-1': '將', '-2': '士', '-3': '象', '-4': '馬', '-5': '車', '-6': '包', '-7': '卒' };
const VAL = [0, 10000, 200, 210, 420, 900, 460, 100];
const ROW = i => (i / 9) | 0, COL = i => i % 9;
const palace = (i, red) => { const c = i % 9, r = (i / 9) | 0; return c > 2 && c < 6 && (red ? r > 6 : r < 3); };

/* 事先算好每一格能去哪裡 */
const KM = [[], []], AM = [[], []], EM = [[], []], HM = [], HA = [], RAY = [], PM = [[], []], PA = [[], []];
for (let i = 0; i < 90; i++) {
  const r = ROW(i), c = COL(i), at = (a, b) => a >= 0 && a < 10 && b >= 0 && b < 9 ? a * 9 + b : -1;
  const D4 = [[-1, 0], [0, 1], [1, 0], [0, -1]], X4 = [[-1, -1], [-1, 1], [1, 1], [1, -1]];
  RAY[i] = D4.map(([a, b]) => { const L = []; for (let n = 1; at(r + a * n, c + b * n) >= 0; n++) L.push(at(r + a * n, c + b * n)); return L; });
  for (const s of [0, 1]) { // 0 紅、1 黑
    const red = !s;
    KM[s][i] = D4.map(([a, b]) => at(r + a, c + b)).filter(j => j >= 0 && palace(j, red));
    AM[s][i] = X4.map(([a, b]) => at(r + a, c + b)).filter(j => j >= 0 && palace(j, red));
    EM[s][i] = X4.map(([a, b]) => [at(r + 2 * a, c + 2 * b), at(r + a, c + b)]).filter(x => x[0] >= 0 && (red ? ROW(x[0]) > 4 : ROW(x[0]) < 5));
    const f = red ? -1 : 1, over = red ? r < 5 : r > 4;
    PM[s][i] = [at(r + f, c)].concat(over ? [at(r, c - 1), at(r, c + 1)] : []).filter(j => j >= 0);
  }
  HM[i] = [];
  for (const [a, b] of D4) for (const t of [-1, 1]) { const to = a ? at(r + 2 * a, c + t) : at(r + t, c + 2 * b); if (to >= 0) HM[i].push([to, at(r + a, c + b)]); }
}
for (let i = 0; i < 90; i++) { HA[i] = []; PA[0][i] = []; PA[1][i] = []; }
for (let i = 0; i < 90; i++) { for (const [t, leg] of HM[i]) HA[t].push([i, leg]); for (const s of [0, 1]) for (const t of PM[s][i]) PA[s][t].push(i); } // 誰打得到這一格

/* 位置分數：給電腦對手判斷棋子站得好不好 */
const PST = [];
for (let p = 0; p <= 7; p++) {
  PST[p] = new Int16Array(90);
  for (let i = 0; i < 90; i++) {
    const r = ROW(i), c = COL(i), mid = 4 - Math.abs(c - 4), up = 9 - r; let v = 0; // up：離自己底線幾格
    if (p === K) v = up === 0 ? (c === 4 ? 8 : 0) : -12 * up;
    if (p === A) v = up === 1 ? 6 : up === 0 ? 3 : 0;
    if (p === E) v = c === 4 ? 10 : c === 0 || c === 8 ? -8 : 0;
    if (p === H) v = [-14, 0, 6, 12, 18, 26, 34, 36, 22, 6][up] + mid * 4 + (up === 1 && c === 4 ? -20 : 0);
    if (p === R) v = [-8, 4, 4, 10, 14, 20, 24, 24, 30, 16][up] + mid * 2 - (up === 0 && (c === 0 || c === 8) ? 8 : 0);
    if (p === C) v = [0, 2, 6, 4, 6, 6, 4, 8, 12, 16][up] + (c === 4 ? 16 : mid);
    if (p === P) v = up < 5 ? (up === 4 ? 10 : 0) + (c === 4 ? 6 : 0) : [60, 78, 92, 90, 20][up - 5] + mid * 9;
    PST[p][i] = VAL[p] + v;
  }
}
const sv = (p, i) => p > 0 ? PST[p][i] : -PST[-p][89 - i];

/* 局面的指紋：判斷同一個局面出現幾次 */
let seed = 20261226; const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
const Z1 = new Int32Array(15 * 90), Z2 = new Int32Array(15 * 90); for (let i = 0; i < Z1.length; i++) { Z1[i] = rnd(); Z2[i] = rnd(); }
const ZT1 = rnd(), ZT2 = rnd();

function fromFen(f = START) {
  const [b, t] = f.split(' '), s = { b: new Int8Array(90), t: t === 'b' ? -1 : 1, kr: -1, kb: -1, h1: 0, h2: 0, sc: 0, quiet: 0, st: [] };
  b.split('/').forEach((row, r) => { let c = 0; for (const x of row) { if (/\d/.test(x)) c += +x; else { const v = LET[x.toLowerCase()] * (x === x.toLowerCase() ? -1 : 1), i = r * 9 + c++; put(s, v, i); if (v === 1) s.kr = i; if (v === -1) s.kb = i; } } });
  if (s.t < 0) { s.h1 ^= ZT1; s.h2 ^= ZT2; } return s;
}
function toFen(s) {
  let o = ''; for (let r = 0; r < 10; r++) { let n = 0; if (r) o += '/'; for (let c = 0; c < 9; c++) { const v = s.b[r * 9 + c]; if (!v) { n++; continue; } if (n) o += n; n = 0; const x = ' kaehrcp'[Math.abs(v)]; o += v > 0 ? x.toUpperCase() : x; } if (n) o += n; }
  return o + (s.t > 0 ? ' w' : ' b');
}
function put(s, v, i) { s.b[i] = v; const z = (v + 7) * 90 + i; s.h1 ^= Z1[z]; s.h2 ^= Z2[z]; s.sc += sv(v, i); }
function lift(s, i) { const v = s.b[i], z = (v + 7) * 90 + i; s.b[i] = 0; s.h1 ^= Z1[z]; s.h2 ^= Z2[z]; s.sc -= sv(v, i); return v; }

/* 一顆棋可以去的格子（還沒檢查會不會讓自己的將帥被吃） */
function pieceTo(s, i, out) {
  const b = s.b, v = b[i], me = v > 0 ? 1 : -1, n = me > 0 ? 0 : 1, p = v * me, go = t => { if (b[t] * me <= 0) out.push(i | t << 7); };
  if (p === K) { for (const t of KM[n][i]) go(t); }
  else if (p === A) { for (const t of AM[n][i]) go(t); }
  else if (p === E) { for (const [t, eye] of EM[n][i]) if (!b[eye]) go(t); }       // 塞象眼
  else if (p === H) { for (const [t, leg] of HM[i]) if (!b[leg]) go(t); }           // 蹩馬腿
  else if (p === P) { for (const t of PM[n][i]) go(t); }
  else for (const ray of RAY[i]) {
    let k = 0; for (; k < ray.length && !b[ray[k]]; k++) out.push(i | ray[k] << 7);
    if (p === R) { if (k < ray.length) go(ray[k]); }
    else { for (k++; k < ray.length && !b[ray[k]]; k++); if (k < ray.length && b[ray[k]] * me < 0) out.push(i | ray[k] << 7); } // 炮要隔一顆才能吃
  }
  return out;
}
function gen(s) { const o = [], b = s.b, t = s.t; for (let i = 0; i < 90; i++) if (b[i] * t > 0) pieceTo(s, i, o); return o; }

/* side 這一方的將帥（或 sq 這一格）有沒有被對方打到；兩個將帥中間沒有棋也算 */
function hit(s, sq, side) {
  const b = s.b, foe = -side;
  for (const ray of RAY[sq]) {
    let k = 0; while (k < ray.length && !b[ray[k]]) k++; if (k === ray.length) continue;
    const v = b[ray[k]] * foe; if (v === R || (v === K && b[sq] === side && ray[0] - sq !== 1 && ray[0] - sq !== -1)) return true;
    if (v === K && (KM[foe > 0 ? 0 : 1][ray[k]].includes(sq))) return true;
    for (k++; k < ray.length && !b[ray[k]]; k++); if (k < ray.length && b[ray[k]] * foe === C) return true;
  }
  for (const [f, leg] of HA[sq]) if (b[f] * foe === H && !b[leg]) return true;
  for (const f of PA[foe > 0 ? 0 : 1][sq]) if (b[f] * foe === P) return true;
  if (b[sq] * side !== K) { // 將帥以外的格子，士和象也打得到
    const n = foe > 0 ? 0 : 1; for (const f of AM[n][sq]) if (b[f] * foe === A && AM[n][f].includes(sq)) return true;
    for (const [f, eye] of EM[n][sq]) if (b[f] * foe === E && !b[eye]) return true;
  }
  return false;
}
const king = (s, side) => side > 0 ? s.kr : s.kb;
const inCheck = (s, side = s.t) => { const k = king(s, side); return k >= 0 && hit(s, k, side); };

function make(s, m) { // 走一步；會讓自己的將帥被吃就退回去，回傳 false
  const f = m & 127, t = m >> 7 & 127, me = s.t, cap = s.b[t] ? lift(s, t) : 0, v = lift(s, f);
  s.st.push(m, cap, s.quiet); put(s, v, t); if (v === 1) s.kr = t; else if (v === -1) s.kb = t; if (cap === 1) s.kr = -1; else if (cap === -1) s.kb = -1;
  s.quiet = cap ? 0 : s.quiet + 1; s.t = -me; s.h1 ^= ZT1; s.h2 ^= ZT2;
  if (inCheck(s, me)) { unmake(s); return false; } return true;
}
function unmake(s) {
  const st = s.st, q = st.pop(), cap = st.pop(), m = st.pop(), f = m & 127, t = m >> 7 & 127, v = lift(s, t);
  put(s, v, f); if (cap) put(s, cap, t); if (v === 1) s.kr = f; else if (v === -1) s.kb = f; if (cap === 1) s.kr = t; else if (cap === -1) s.kb = t;
  s.quiet = q; s.t = -s.t; s.h1 ^= ZT1; s.h2 ^= ZT2;
}
const pass = s => { s.t = -s.t; s.h1 ^= ZT1; s.h2 ^= ZT2; };
const legal = s => gen(s).filter(m => make(s, m) && (unmake(s), true));
const key = s => (s.h1 >>> 0) * 2097152 + (s.h2 >>> 11);
const score = s => s.sc * s.t;

/* 盤面分數以外的小加分：缺士缺象時對方的車、馬、炮更危險 */
const LIMIT = 120; // 雙方各 60 步都沒有吃子就算和棋

/* 一整盤：記得走過的步數，判斷輸贏。over = { w: 1 紅勝 / -1 黑勝 / 0 和, why } */
function result(s, log) { // log = [{ key, chk }]，第 0 個是開局；chk = 這一步有沒有將軍
  if (!legal(s).length) return { w: -s.t, why: inCheck(s) ? 'mate' : 'stale' };
  const n = log.length - 1, now = log[n].key, same = []; for (let i = n; i >= 0; i--) if (log[i].key === now) same.push(i);
  if (same.length >= 3) { // 同一個局面第三次
    const a = same[2]; let me = true, foe = true; for (let i = n; i > a; i--) { if ((n - i) % 2 === 0) me = me && log[i].chk; else foe = foe && log[i].chk; }
    if (me !== foe) return { w: me ? s.t : -s.t, why: 'perp' }; // 一直將軍的那一方輸
    return { w: 0, why: 'rep' };
  }
  if (s.quiet >= LIMIT) return { w: 0, why: 'quiet' };
  let force = 0; for (let i = 0; i < 90; i++) { const p = Math.abs(s.b[i]); if (p > 3) force = 1; } if (!force) return { w: 0, why: 'bare' }; // 兩邊都沒有能過河的棋
  return null;
}

/* 寫成「炮二平五」：紅方從右邊數一到九，用國字；黑方從自己的右邊數 1 到 9 */
const CNN = ' 一二三四五六七八九';
function note(s, m) {
  const f = m & 127, t = m >> 7 & 127, v = s.b[f], red = v > 0, p = Math.abs(v), num = n => red ? CNN[n] : String(n), col = i => red ? 9 - COL(i) : COL(i) + 1, dr = (ROW(f) - ROW(t)) * (red ? 1 : -1), nm = CH[v];
  const cols = {}; for (let i = 0; i < 90; i++) if (s.b[i] === v) (cols[COL(i)] = cols[COL(i)] || []).push(i);
  const L = cols[COL(f)].slice().sort((a, b) => red ? a - b : b - a); let head = nm + num(col(f)); // L[0] 是最前面那顆
  if (L.length > 1 && p !== A && p !== E) {
    const k = L.indexOf(f), many = p === P ? Object.values(cols).filter(x => x.length > 1).length : 1, w = L.length === 2 ? '前後'[k] : L.length === 3 ? '前中後'[k] : CNN[k + 1];
    head = many > 1 ? w + num(col(f)) : w + nm;
  }
  const act = !dr ? '平' : dr > 0 ? '進' : '退', end = !dr || p === H || p === A || p === E ? num(col(t)) : num(Math.abs(dr)); return head + act + end;
}

/* 開局幾種常見走法，讓厲害的對手每盤不一樣 */
const sq = (r, c) => r * 9 + c, mv = (a, b, c, d) => sq(a, b) | sq(c, d) << 7;
const BOOK = { 0: [[mv(7, 7, 7, 4), 5], [mv(7, 1, 7, 4), 2], [mv(9, 6, 7, 4), 2], [mv(6, 6, 5, 6), 2], [mv(9, 7, 7, 6), 1]], 1: [[mv(0, 7, 2, 6), 4], [mv(0, 1, 2, 2), 3], [mv(2, 7, 2, 4), 1]] };
const book = s => { const L = BOOK[s.st.length / 3]; return L && (s.st.length || toFen(s) === START) ? L.filter(x => legal(s).includes(x[0]) && Math.abs(s.b[x[0] & 127]) > 2) : null; };

root.XQ = { id: 'xq', pname: v => CH[v], N: 90, W: 9, HT: 10, START, CH, VAL, LET, fromFen, toFen, gen, pieceTo, legal, make, unmake, pass, inCheck, hit, king, key, score, result, note, book, staleLoses: true, ROW, COL, HM, EM, palace, LIMIT, isKing: p => p === 1 || p === -1, from: m => m & 127, to: m => m >> 7 & 127 };
})(typeof self !== 'undefined' ? self : globalThis);
