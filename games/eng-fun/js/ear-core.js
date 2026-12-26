/* 【ear-core.js】英文發音的耳朵（算分數的部分）。輸入：模型每 20 毫秒給的 42 種聲音的機率；目標：這一句該有的音。
   做法：把目標裡的某一個音換成別的音、或拿掉，看哪一種最像剛剛的錄音。全部在這台裝置上算，不上傳。 */
const EarCore = (() => {
  const PH = '_ sil unk AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH'.split(' '), V = PH.length;
  const ID = Object.fromEntries(PH.map((p, i) => [p, i]));
  /* logits(T×V) → 每一格除以最大值的機率（數字才不會小到不見） */
  function probs(lg, T) { const P = new Float64Array(T * V); for (let t = 0; t < T; t++) { const o = t * V; let m = -1e9; for (let v = 0; v < V; v++) if (lg[o + v] > m) m = lg[o + v]; for (let v = 0; v < V; v++) P[o + v] = Math.max(Math.exp(lg[o + v] - m), 1e-7); P[o] = Math.max(P[o], P[o + 1], P[o + 2]); } return P; }
  function fb(P, T, y) { // 前後機率
    const N = y.length, ab = [], al = [], bb = [], bl = [], Z = () => new Float64Array(T);
    for (let i = 0; i <= N; i++) { ab.push(Z()); al.push(Z()); bb.push(Z()); bl.push(Z()); }
    for (let t = 0; t < T; t++) { const o = t * V; for (let i = 0; i <= N; i++) {
      ab[i][t] = P[o] * (t ? ab[i][t - 1] + al[i][t - 1] : i ? 0 : 1);
      if (i) { const q = y[i - 1]; al[i][t] = P[o + q] * (t ? al[i][t - 1] + ab[i - 1][t - 1] + (i > 1 && y[i - 2] !== q ? al[i - 1][t - 1] : 0) : i === 1 ? 1 : 0); } } }
    for (let t = T - 1; t >= 0; t--) { const o = (t + 1) * V, e = t === T - 1; for (let i = N; i >= 0; i--) {
      const nb = e ? 0 : P[o] * bb[i][t + 1], end = e && i === N ? 1 : 0, nl = !e && i < N ? P[o + y[i]] * bl[i + 1][t + 1] : 0;
      bb[i][t] = nb + nl + end; if (i) bl[i][t] = nb + end + (nl && y[i] !== y[i - 1] ? nl : 0) + (e ? 0 : P[o + y[i - 1]] * bl[i][t + 1]); } }
    return { ab, al, bb, bl };
  }
  /* 每個音：L[q] = 換成 q 的可能性，L[0] = 沒念出來 */
  function subs(P, T, y) {
    const N = y.length, { ab, al, bb, bl } = fb(P, T, y), R = [];
    for (let i = 0; i < N; i++) {
      const L = new Float64Array(V), nx = i + 1 < N ? y[i + 1] : -1, pv = i ? y[i - 1] : -1;
      const xb = new Float64Array(T), xl = new Float64Array(T); // 從這一格離開：到空白 / 直接到下一個音
      for (let t = 0; t < T; t++) { if (t === T - 1) { xb[t] = i + 1 === N ? 1 : 0; } else { const o = (t + 1) * V; xb[t] = P[o] * bb[i + 1][t + 1]; if (nx >= 0) xl[t] = P[o + nx] * bl[i + 2][t + 1]; } }
      let seg = null;
      for (let q = 3; q < V; q++) { let Q = 0, s = 0, tm = 0; const w = q === y[i] ? new Float64Array(T) : null;
        for (let t = 0; t < T; t++) { Q = P[t * V + q] * (Q + (t ? ab[i][t - 1] + (i && pv !== q ? al[i][t - 1] : 0) : i ? 0 : 1)); const x = Q * (xb[t] + (nx >= 0 && nx !== q ? xl[t] : 0)); s += x; if (w) { w[t] = x; tm += x * t; } }
        L[q] = s; if (w) seg = s ? tm / s : 0; }
      let d = 0; if (i) for (let t = 0; t < T; t++) d += al[i][t] * (xb[t] + (nx >= 0 && nx !== pv ? xl[t] : 0)); else { d = P[0] * bb[1][0] + (nx >= 0 ? P[nx] * bl[2][0] : 0); }
      L[0] = d; let sum = 0; for (let q = 0; q < V; q++) sum += L[q]; for (let q = 0; q < V; q++) L[q] = sum ? L[q] / sum : 0;
      R.push({ L, t: seg });
    }
    const tot = ab[N][T - 1] + al[N][T - 1]; return { R, tot };
  }
  /* 最好的走法：每個音落在哪幾格（給小 AI 看聲音用） */
  function align(P, T, y) {
    const N = y.length, L = 2 * N + 1, S = new Int32Array(L); y.forEach((q, i) => (S[2 * i + 1] = q)); const lp = (t, s) => Math.log(P[t * V + S[s]]);
    let d = new Float64Array(L).fill(-1e30); const bp = Array.from({ length: T }, () => new Uint8Array(L)); d[0] = lp(0, 0); d[1] = lp(0, 1);
    for (let t = 1; t < T; t++) { const e = new Float64Array(L); for (let s = 0; s < L; s++) { let m = d[s], f = 0; if (s && d[s - 1] > m) { m = d[s - 1]; f = 1; } if (s > 2 && s % 2 && S[s] !== S[s - 2] && d[s - 2] > m) { m = d[s - 2]; f = 2; } e[s] = m + lp(t, s); bp[t][s] = f; } d = e; }
    let s = d[L - 1] >= d[L - 2] ? L - 1 : L - 2; const R = y.map(() => [-1, -1]); for (let t = T - 1; t >= 0; t--) { if (s % 2) { const r = R[(s - 1) / 2]; r[0] = t; if (r[1] < 0) r[1] = t + 1; } s -= bp[t][s]; }
    return R.map(r => (r[0] < 0 ? [0, 1] : r));
  }
  /* 每個音 52 個數字（評分模型要的格式，照 OpenGOP 的說明自己寫的；沒有用音高和音量） */
  function feats(lg, T, y, pos, st, R, sp, emb, D) {
    const N = y.length, F = new Float32Array(N * 52), E = new Float32Array(N * D), pr = new Float64Array(T * V);
    for (let t = 0; t < T; t++) { const o = t * V; let m = -1e9, z = 0; for (let v = 0; v < V; v++) if (lg[o + v] > m) m = lg[o + v]; for (let v = 0; v < V; v++) z += pr[o + v] = Math.exp(lg[o + v] - m); for (let v = 0; v < V; v++) pr[o + v] /= z; }
    const clip = (v, a, b) => Math.min(b, Math.max(a, v));
    y.forEach((q, i) => {
      const [a, e] = sp[i], A = e - a <= 1 ? Math.max(0, a - 1) : a, B = e - a <= 1 ? Math.min(T, e + 1) : e, o = i * 52; let W = 0; const m = new Float64Array(39);
      for (let t = A; t < B; t++) { const w = clip(1 - pr[t * V] - pr[t * V + 1], 1e-4, 1); W += w; for (let v = 0; v < 39; v++) m[v] += w * pr[t * V + 3 + v]; }
      let mx = -1e9, ot = -1e9; for (let v = 0; v < 39; v++) { m[v] = Math.log(clip(m[v] / W, 1e-9, 1)); if (m[v] > mx) mx = m[v]; if (v !== q - 3 && m[v] > ot) ot = m[v]; F[o + v] = m[v]; }
      let cp = 0, bl = 0; for (let t = a; t < e; t++) { cp = Math.max(cp, pr[t * V + q]); bl += pr[t * V] > .7; for (let k = 0; k < D; k++) E[i * D + k] += emb[t * D + k] / (e - a); }
      F[o + 39] = Math.max(-15, m[q - 3] - mx); F[o + 40] = clip(m[q - 3] - ot, -15, 15); F[o + 41] = clip(Math.log((R[i].L[q] + 1e-30) / (R[i].L[0] + 1e-30)), -15, 15); F[o + 42] = cp; F[o + 43] = bl / (e - a); F[o + 44] = Math.log1p((e - a) * .2); F[o + 45 + pos[i]] = 1; F[o + 51] = st[i] === 1 ? 1 : st[i] === 2 ? .5 : 0;
    });
    return { F, E };
  }
  /* 直接聽寫（每格最像的音連起來） */
  function greedy(P, T) { const o = []; let p = 0; for (let t = 0; t < T; t++) { let b = 0; for (let v = 0; v < V; v++) if (v !== 1 && v !== 2 && P[t * V + v] > P[t * V + b]) b = v; if (b && b !== p) o.push(b); p = b; } return o; }
  return { PH, ID, V, probs, fb, subs, align, feats, greedy };
})();
if (typeof module !== 'undefined') module.exports = EarCore;
