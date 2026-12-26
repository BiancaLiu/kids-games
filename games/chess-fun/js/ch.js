/* 【ch.js】西洋棋規則：每顆棋怎麼走、王車易位、升變、吃過路兵、將死、和棋。沒有畫面，電腦對手和測試也用這一份。
   棋盤是 64 格的陣列，第 0 格是 a8（左上角），白棋是正數、黑棋是負數。 */
(function (root) {
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LET = { p: P, n: N, b: B, r: R, q: Q, k: K };
const NAME = ['', '兵', '騎士', '主教', '城堡', '皇后', '國王'];
const VAL = [0, 100, 320, 330, 500, 900, 10000];
const ROW = i => i >> 3, COL = i => i & 7, at = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8 ? r * 8 + c : -1;
const D8 = [[-1, 0], [0, 1], [1, 0], [0, -1], [-1, -1], [-1, 1], [1, 1], [1, -1]], RAY = [], NM = [], KM = [];
for (let i = 0; i < 64; i++) {
  const r = ROW(i), c = COL(i); RAY[i] = D8.map(([a, b]) => { const L = []; for (let n = 1; at(r + a * n, c + b * n) >= 0; n++) L.push(at(r + a * n, c + b * n)); return L; });
  NM[i] = [[-2, -1], [-2, 1], [-1, 2], [1, 2], [2, 1], [2, -1], [1, -2], [-1, -2]].map(([a, b]) => at(r + a, c + b)).filter(j => j >= 0); KM[i] = D8.map(([a, b]) => at(r + a, c + b)).filter(j => j >= 0);
}
const PST = []; const PEG = [new Int16Array(64), new Int16Array(64)]; // 國王：開局躲好、殘局走到中間
for (let p = 0; p <= 6; p++) {
  PST[p] = new Int16Array(64);
  for (let i = 0; i < 64; i++) {
    const up = 7 - ROW(i), c = COL(i), mc = 3.5 - Math.abs(c - 3.5), mr = 3.5 - Math.abs(up - 3.5), mid = Math.min(mc, mr); let v = 0;
    if (p === P) v = [0, 0, 4, 10, 18, 32, 60, 0][up] + (up > 1 && up < 5 ? mc * 5 : 0) - (up === 1 && (c === 3 || c === 4) ? 16 : 0) + (up === 1 && (c < 3 || c > 4) ? 6 : 0);
    if (p === N) v = mid * 14 + mc * 3 - 30 - (up === 0 ? 12 : 0);
    if (p === B) v = mid * 7 - (up === 0 ? 14 : 0) + (up === 1 && (c === 1 || c === 6) ? 6 : 0);
    if (p === R) v = (up === 6 ? 14 : 0) + (up === 0 && (c === 3 || c === 4) ? 8 : 0) + (up === 0 && c === 5 ? 5 : 0);
    if (p === Q) v = mid * 3 - (up === 0 ? 2 : 0);
    if (p === K) { PEG[0][i] = up === 0 ? (c === 6 ? 32 : c === 2 ? 24 : c === 1 || c === 7 ? 22 : c === 0 ? 14 : 0) : -18 * up; PEG[1][i] = mid * 13 - 16; }
    PST[p][i] = VAL[p] + v;
  }
}
const sv = (p, i) => p > 0 ? PST[p][i] : -PST[-p][i ^ 56], PH = [0, 0, 1, 1, 2, 4, 0];
let seed = 19990509; const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
const Z1 = new Int32Array(13 * 64), Z2 = new Int32Array(13 * 64), X1 = new Int32Array(90), X2 = new Int32Array(90); for (let i = 0; i < Z1.length; i++) { Z1[i] = rnd(); Z2[i] = rnd(); } for (let i = 0; i < 90; i++) { X1[i] = rnd(); X2[i] = rnd(); }
/* X[0] 換誰走、X[1+城堡權利]、X[20+過路兵那一格] */
function put(s, v, i) { s.b[i] = v; const z = (v + 6) * 64 + i; s.h1 ^= Z1[z]; s.h2 ^= Z2[z]; s.sc += sv(v, i); s.ph += PH[v < 0 ? -v : v]; }
function lift(s, i) { const v = s.b[i], z = (v + 6) * 64 + i; s.b[i] = 0; s.h1 ^= Z1[z]; s.h2 ^= Z2[z]; s.sc -= sv(v, i); s.ph -= PH[v < 0 ? -v : v]; return v; }
const x = (s, n) => { s.h1 ^= X1[n]; s.h2 ^= X2[n]; };

function fromFen(f = START) {
  const [b, t = 'w', c = '-', e = '-', q = 0] = f.split(' '), s = { b: new Int8Array(64), t: t === 'b' ? -1 : 1, kr: -1, kb: -1, cs: 0, ep: -1, h1: 0, h2: 0, sc: 0, ph: 0, quiet: +q || 0, st: [] };
  b.split('/').forEach((row, r) => { let k = 0; for (const ch of row) { if (/\d/.test(ch)) k += +ch; else { const v = LET[ch.toLowerCase()] * (ch === ch.toLowerCase() ? -1 : 1), i = r * 8 + k++; put(s, v, i); if (v === K) s.kr = i; if (v === -K) s.kb = i; } } });
  for (const ch of c) s.cs |= { K: 1, Q: 2, k: 4, q: 8 }[ch] || 0; if (e !== '-') s.ep = (8 - +e[1]) * 8 + e.charCodeAt(0) - 97;
  if (s.t < 0) x(s, 0); x(s, 1 + s.cs); if (s.ep >= 0) x(s, 20 + s.ep); return s;
}
function toFen(s) {
  let o = ''; for (let r = 0; r < 8; r++) { let n = 0; if (r) o += '/'; for (let c = 0; c < 8; c++) { const v = s.b[r * 8 + c]; if (!v) { n++; continue; } if (n) o += n; n = 0; const ch = ' pnbrqk'[Math.abs(v)]; o += v > 0 ? ch.toUpperCase() : ch; } if (n) o += n; }
  return `${o} ${s.t > 0 ? 'w' : 'b'} ${['K', 'Q', 'k', 'q'].filter((_, i) => s.cs >> i & 1).join('') || '-'} ${s.ep >= 0 ? sqn(s.ep) : '-'} ${s.quiet} 1`;
}
const sqn = i => 'abcdefgh'[COL(i)] + (8 - ROW(i));

function pieceTo(s, i, out) {
  const b = s.b, v = b[i], me = v > 0 ? 1 : -1, p = v * me;
  if (p === P) {
    const f = me > 0 ? -8 : 8, r = ROW(i), last = me > 0 ? 1 : 6, add = t => { if (r === last) for (const q of [Q, N, R, B]) out.push(i | t << 7 | q << 14); else out.push(i | t << 7); };
    if (!b[i + f]) { add(i + f); if (r === (me > 0 ? 6 : 1) && !b[i + 2 * f]) out.push(i | i + 2 * f << 7); }
    const c = COL(i); for (const d of [-1, 1]) if (c + d >= 0 && c + d < 8) { const t = i + f + d; if (b[t] * me < 0) add(t); else if (t === s.ep && !b[t] && b[t - f] === -me && ROW(t) === (me > 0 ? 2 : 5)) out.push(i | t << 7); } // 吃過路兵
  } else if (p === N || p === K) {
    for (const t of p === N ? NM[i] : KM[i]) if (b[t] * me <= 0) out.push(i | t << 7);
    if (p === K) { // 王車易位：王和車都沒動過、中間沒有棋、王不能被將軍，也不能經過或停在被打的格子
      const k = me > 0 ? 60 : 4, ks = me > 0 ? 1 : 4, qs = me > 0 ? 2 : 8;
      if (i === k && s.cs & (ks | qs) && !hit(s, k, me)) {
        if (s.cs & ks && b[k + 3] === R * me && !b[k + 1] && !b[k + 2] && !hit(s, k + 1, me) && !hit(s, k + 2, me)) out.push(k | k + 2 << 7);
        if (s.cs & qs && b[k - 4] === R * me && !b[k - 1] && !b[k - 2] && !b[k - 3] && !hit(s, k - 1, me) && !hit(s, k - 2, me)) out.push(k | k - 2 << 7);
      }
    }
  } else for (let d = p === B ? 4 : 0; d < (p === R ? 4 : 8); d++) for (const t of RAY[i][d]) { if (b[t] * me <= 0) out.push(i | t << 7); if (b[t]) break; }
  return out;
}
function gen(s) { const o = [], b = s.b, t = s.t; for (let i = 0; i < 64; i++) if (b[i] * t > 0) pieceTo(s, i, o); return o; }
function hit(s, sq, side) { // side 這一方站在 sq 會不會被對方打到
  const b = s.b, foe = -side; for (const t of NM[sq]) if (b[t] === N * foe) return true; for (const t of KM[sq]) if (b[t] === K * foe) return true;
  for (let d = 0; d < 8; d++) for (const t of RAY[sq][d]) { const v = b[t] * foe; if (v === Q || v === (d < 4 ? R : B)) return true; if (b[t]) break; }
  const f = foe > 0 ? 8 : -8, c = COL(sq); for (const d of [-1, 1]) { const t = sq + f + d; if (c + d >= 0 && c + d < 8 && t >= 0 && t < 64 && b[t] === foe) return true; } return false;
}
const king = (s, side) => side > 0 ? s.kr : s.kb, inCheck = (s, side = s.t) => { const k = king(s, side); return k >= 0 && hit(s, k, side); };
const CLR = new Uint8Array(64).fill(15); CLR[60] = 12; CLR[63] = 14; CLR[56] = 13; CLR[4] = 3; CLR[7] = 11; CLR[0] = 7;
const KQ = K;
function make(s, m) {
  const f = m & 127, t = m >> 7 & 127, pr = m >> 14, me = s.t, v = lift(s, f), p = v * me; let ct = t; if (p === P && t === s.ep && !s.b[t] && COL(f) !== COL(t)) ct = t + (me > 0 ? 8 : -8);
  const cap = s.b[ct] ? lift(s, ct) : 0; s.st.push(m, cap, ct, s.quiet, s.cs, s.ep); put(s, pr ? pr * me : v, t);
  if (p === KQ) { if (me > 0) s.kr = t; else s.kb = t; if (t - f === 2) put(s, lift(s, t + 1), t - 1); else if (f - t === 2) put(s, lift(s, t - 2), t + 1); }
  x(s, 1 + s.cs); s.cs &= CLR[f] & CLR[t]; x(s, 1 + s.cs); if (s.ep >= 0) x(s, 20 + s.ep);
  s.ep = p === P && (t - f === 16 || f - t === 16) && ((COL(t) > 0 && s.b[t - 1] === -me) || (COL(t) < 7 && s.b[t + 1] === -me)) ? (f + t) >> 1 : -1; if (s.ep >= 0) x(s, 20 + s.ep);
  s.quiet = cap || p === P ? 0 : s.quiet + 1; s.t = -me; x(s, 0); if (inCheck(s, me)) { unmake(s); return false; } return true;
}
function unmake(s) {
  const st = s.st; x(s, 1 + s.cs); if (s.ep >= 0) x(s, 20 + s.ep); s.ep = st.pop(); s.cs = st.pop(); s.quiet = st.pop(); const ct = st.pop(), cap = st.pop(), m = st.pop(), f = m & 127, t = m >> 7 & 127, me = -s.t; x(s, 1 + s.cs); if (s.ep >= 0) x(s, 20 + s.ep);
  let v = lift(s, t); if (m >> 14) v = me; put(s, v, f); if (cap) put(s, cap, ct); if (v === KQ * me) { if (me > 0) s.kr = f; else s.kb = f; if (t - f === 2) put(s, lift(s, t - 1), t + 1); else if (f - t === 2) put(s, lift(s, t + 1), t - 2); } s.t = me; x(s, 0);
}
const pass = s => { s.st.push(s.ep); if (s.ep >= 0) x(s, 20 + s.ep); s.ep = -1; s.t = -s.t; x(s, 0); }, unpass = s => { s.ep = s.st.pop(); if (s.ep >= 0) x(s, 20 + s.ep); s.t = -s.t; x(s, 0); };
const legal = s => gen(s).filter(m => make(s, m) && (unmake(s), true)), key = s => (s.h1 >>> 0) * 2097152 + (s.h2 >>> 11);
function score(s) {
  const g = Math.min(24, s.ph); let v = s.sc + ((PEG[0][s.kr] - PEG[0][s.kb ^ 56]) * g + (PEG[1][s.kr] - PEG[1][s.kb ^ 56]) * (24 - g)) / 24 | 0;
  if (g < 9 && Math.abs(v) > 350) { const w = v > 0, lose = w ? s.kb : s.kr, r = ROW(lose), c = COL(lose), d = Math.abs(ROW(s.kr) - ROW(s.kb)) + Math.abs(COL(s.kr) - COL(s.kb)); const e = (Math.abs(r - 3.5) + Math.abs(c - 3.5)) * 9 + (14 - d) * 6; v += w ? e : -e; } // 殘局：把對方國王逼到邊邊
  return v * s.t;
}
function thin(s) { // 剩下的棋不可能將死
  const m = []; for (let i = 0; i < 64; i++) { const p = Math.abs(s.b[i]); if (p && p !== K) { if (p !== N && p !== B) return false; m.push([p, (ROW(i) + COL(i)) & 1]); } }
  return m.length < 2 || m.every(z => z[0] === B && z[1] === m[0][1]);
}
function result(s, log) {
  if (!legal(s).length) return inCheck(s) ? { w: -s.t, why: 'mate' } : { w: 0, why: 'stale' };
  if (thin(s)) return { w: 0, why: 'bare' }; const now = log[log.length - 1].key; if (log.filter(z => z.key === now).length >= 3) return { w: 0, why: 'rep' }; if (s.quiet >= 100) return { w: 0, why: 'quiet' }; return null;
}
function note(s, m) { // 國際通用的寫法，例如 e4、Nf3、O-O
  const f = m & 127, t = m >> 7 & 127, p = Math.abs(s.b[f]); let o;
  if (p === K && Math.abs(t - f) === 2) o = t > f ? 'O-O' : 'O-O-O';
  else {
    const cap = s.b[t] || (p === P && COL(f) !== COL(t)); if (p === P) o = cap ? sqn(f)[0] + 'x' + sqn(t) : sqn(t);
    else { const L = legal(s).filter(q => (q >> 7 & 127) === t && (q & 127) !== f && s.b[q & 127] === s.b[f]).map(q => q & 127); let d = ''; if (L.length) d = L.every(q => COL(q) !== COL(f)) ? sqn(f)[0] : L.every(q => ROW(q) !== ROW(f)) ? sqn(f)[1] : sqn(f); o = ' PNBRQK'[p] + d + (cap ? 'x' : '') + sqn(t); }
    if (m >> 14) o += '=' + ' PNBRQK'[m >> 14];
  }
  if (make(s, m)) { if (inCheck(s)) o += legal(s).length ? '+' : '#'; unmake(s); } return o;
}
const n2 = z => (8 - +z[1]) * 8 + z.charCodeAt(0) - 97, mv = z => n2(z) | n2(z.slice(2)) << 7;
const book = s => { const n = s.st.length / 6; let L = null; if (n === 0 && toFen(s).startsWith(START.slice(0, 48))) L = [['e2e4', 5], ['d2d4', 4], ['g1f3', 2], ['c2c4', 1]]; else if (n === 1 && s.b[n2('e4')] === 1) L = [['e7e5', 5], ['c7c5', 2], ['e7e6', 2]]; else if (n === 1) L = [['d7d5', 4], ['g8f6', 4]]; return L && L.map(z => [mv(z[0]), z[1]]).filter(z => legal(s).includes(z[0])); };
root.CH = { id: 'ch', pname: v => NAME[Math.abs(v)], N: 64, W: 8, HT: 8, START, NAME, VAL, LET, fromFen, toFen, gen, pieceTo, legal, make, unmake, pass, unpass, inCheck, hit, king, key, score, result, note, book, sqn, n2, mv, thin, staleLoses: false, ROW, COL, isKing: p => p === K || p === -K, from: m => m & 127, to: m => m >> 7 & 127 };
})(typeof self !== 'undefined' ? self : globalThis);
