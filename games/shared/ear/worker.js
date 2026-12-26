/* 【shared/ear/worker.js】錄音背詩的「耳朵」：聲音 → 頻譜 → 模型 → 對每個字。在另一條執行緒算，全部在這台裝置裡，不上傳。
   模型：k2-fsa / sherpa-onnx 的 zipformer-ctc-small-zh-int8-2025-07-16（Apache-2.0），切成 m0.bin、m1.bin；ort*.js、.wasm 是 onnxruntime-web 1.31.1（MIT）。
   syl2.json：注音（不管聲調，ㄓㄗ、ㄔㄘ、ㄕㄙ、ㄣㄥ 不分）→ 同音字在模型裡的代號，加新的一篇要用專案資料夾 art-town/guwen/ear/mkexp.py 重做，檔名要換一個（syl3.json…），不然用過的裝置會一直拿舊的 */
const EAR = { SR: 16000 };
/* 80 階 fbank（和訓練模型時一樣：povey 窗、25 毫秒、10 毫秒一格、20～7600 赫茲） */
const earFbank = (() => {
  const N = 512, W = 400, H = 160, B = 80, win = Float32Array.from({ length: W }, (_, i) => Math.pow(.5 - .5 * Math.cos(2 * Math.PI * i / (W - 1)), .85)), mel = f => 1127 * Math.log(1 + f / 700);
  const lo = mel(20), hi = mel(7600), d = (hi - lo) / (B + 1), bank = [];
  for (let b = 0; b < B; b++) { const l = lo + b * d, c = l + d, r = c + d, w = []; let s = -1; for (let k = 0; k < N / 2; k++) { const m = mel(k * EAR.SR / N); if (m > l && m < r) { if (s < 0) s = k; w.push(m <= c ? (m - l) / d : (r - m) / d); } } bank.push([s, w]); }
  const rev = new Uint16Array(N), cs = new Float64Array(N / 2), sn = new Float64Array(N / 2); for (let i = 0; i < N; i++) { let r = 0; for (let j = 0; j < 9; j++) if (i >> j & 1) r |= 1 << (8 - j); rev[i] = r; } for (let i = 0; i < N / 2; i++) { cs[i] = Math.cos(2 * Math.PI * i / N); sn[i] = Math.sin(2 * Math.PI * i / N); }
  return a => {
    const T = Math.floor((a.length + H / 2) / H), O = new Float32Array(T * B), re = new Float64Array(N), im = new Float64Array(N), x = new Float64Array(W), L = a.length;
    for (let t = 0; t < T; t++) {
      const s0 = Math.floor(H * t + H / 2 - W / 2); let mean = 0;
      for (let i = 0; i < W; i++) { let j = s0 + i; while (j < 0 || j >= L) j = j < 0 ? -j - 1 : 2 * L - 1 - j; mean += x[i] = a[j]; } mean /= W; for (let i = 0; i < W; i++) x[i] -= mean;
      for (let i = W - 1; i > 0; i--) x[i] -= .97 * x[i - 1]; x[0] -= .97 * x[0];
      re.fill(0); im.fill(0); for (let i = 0; i < W; i++) re[rev[i]] = x[i] * win[i];
      for (let n = 2; n <= N; n *= 2) { const h = n / 2, q = N / n; for (let i = 0; i < N; i += n) for (let j = 0; j < h; j++) { const c = cs[j * q], s = -sn[j * q], u = i + j, v = u + h, p = re[v] * c - im[v] * s, r = re[v] * s + im[v] * c; re[v] = re[u] - p; im[v] = im[u] - r; re[u] += p; im[u] += r; } }
      for (let b = 0; b < B; b++) { const [s, w] = bank[b]; let e = 0; for (let k = 0; k < w.length; k++) { const j = s + k; e += w[k] * (re[j] * re[j] + im[j] * im[j]); } O[t * B + b] = Math.log(Math.max(e, 1.1920929e-7)); }
    }
    return { x: O, T };
  };
})();
/* 對字：lp = 每一格 1000 個代號的分數；C = 每個字的念法 [[代號…], …]（同音字都算對）。
   一格一格往前走：這一格在念第幾個字，或是在念別的（空檔）。skip = 跳過一個字要扣幾分，扣得比硬湊少，就是沒念到。
   → 每個字 { ok, t: [開始格, 結束格], c: 差幾分 } */
function earMatch(lp, T, V, C, { skip = 7, junk = .6 } = {}) {
  const N = C.length, INF = -1e9, free = new Float32Array(T), fc = new Float32Array(T + 1); // free：這一格隨便念什麼的最高分
  for (let t = 0; t < T; t++) { let m = -1e9; const o = t * V; for (let v = 0; v < V; v++) if (lp[o + v] > m) m = lp[o + v]; free[t] = lp[o] >= m - .01 ? lp[o] : m - junk; fc[t + 1] = fc[t] + m; }
  const S = C.map(vs => vs.map(v => { const s = []; v.forEach((k, i) => { if (i) s.push(0); s.push(k); }); return s; })); // 代號中間可以有空白
  let B = new Float32Array(N + 1).fill(INF); const Q = S.map(vs => vs.map(s => ({ a: new Float32Array(s.length).fill(INF), b: new Int32Array(s.length) }))), bk = Array.from({ length: T + 1 }, () => new Int32Array(N + 1)); // bk：>0 = 念完一個字，從第幾格開始（+1）；0 = 空檔；-1 = 跳過
  B[0] = 0; for (let c = 0; c < N; c++) { B[c + 1] = B[c] - skip; bk[0][c + 1] = -1; }
  for (let t = 0; t < T; t++) {
    const o = t * V, D = new Float32Array(N + 1), K = bk[t + 1]; for (let c = 0; c <= N; c++) D[c] = B[c] + free[t];
    for (let c = 0; c < N; c++) for (let v = 0; v < S[c].length; v++) {
      const s = S[c][v], { a, b } = Q[c][v], n = s.length;
      for (let i = n - 1; i >= 0; i--) { let m = a[i], f = b[i]; if (i) { if (a[i - 1] > m) { m = a[i - 1]; f = b[i - 1]; } if (i > 1 && i % 2 === 0 && s[i] !== s[i - 2] && a[i - 2] > m) { m = a[i - 2]; f = b[i - 2]; } } else if (B[c] > m) { m = B[c]; f = t + 1; } a[i] = m > INF / 2 ? m + lp[o + s[i]] : INF; b[i] = f; }
      if (a[n - 1] > D[c + 1]) { D[c + 1] = a[n - 1]; K[c + 1] = b[n - 1]; }
    }
    for (let c = 0; c < N; c++) if (D[c] - skip > D[c + 1]) { D[c + 1] = D[c] - skip; K[c + 1] = -1; } B = D;
  }
  const R = Array(N); let t = T, c = N; while (t > 0 || c > 0) { const k = bk[t][c]; if (k > 0) { R[c - 1] = { ok: true, t: [k - 1, t] }; t = k - 1; c--; } else if (k === -1) { R[c - 1] = { ok: false }; c--; } else t--; }
  return { R, free: fc[T] };
}

/* 下載（存在自己的快取，下次不用再下載）→ 準備好 → 聽 */
const earGet = async (n, on) => {
  let c = null; try { c = await caches.open('kg-ear-' + EAR.v); const h = await c.match(n); if (h) { const b = await h.arrayBuffer(); on(b.byteLength); return b; } } catch (e) {}
  const r = await fetch(n); if (!r.ok) throw Error('load ' + r.status); const P = []; let z = 0;
  if (r.body && r.body.getReader) { const g = r.body.getReader(); for (;;) { const { done, value } = await g.read(); if (done) break; P.push(value); z += value.length; on(value.length); } } else { const b = new Uint8Array(await r.arrayBuffer()); P.push(b); z = b.length; on(z); }
  const b = new Uint8Array(z); let o = 0; for (const p of P) { b.set(p, o); o += p.length; }
  if (c) try { await c.put(n, new Response(b.slice().buffer)); } catch (e) {} return b.buffer;
};
const earInit = async () => {
  let got = 0; const on = n => { got += n; postMessage({ t: 'load', p: Math.min(.99, got / EAR.size) }); };
  importScripts('ort.js'); ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./', self.location.href).href;
  const [w, a, b, s] = await Promise.all(['ort-wasm-simd-threaded.wasm', 'm0.bin', 'm1.bin', 'syl2.json'].map(n => earGet(n, on)));
  ort.env.wasm.wasmBinary = w; const m = new Uint8Array(a.byteLength + b.byteLength); m.set(new Uint8Array(a)); m.set(new Uint8Array(b), a.byteLength);
  EAR.syl = JSON.parse(new TextDecoder().decode(s)); EAR.se = await ort.InferenceSession.create(m, { executionProviders: ['wasm'], logSeverityLevel: 3 });
};
const earKey = z => z.replace(/[ˊˇˋ˙]/g, '').replace('ㄓ', 'ㄗ').replace('ㄔ', 'ㄘ').replace('ㄕ', 'ㄙ').replace('ㄥ', 'ㄣ');
self.onmessage = async e => {
  const d = e.data;
  try {
    if (d.t === 'init') { EAR.v = d.v; EAR.size = d.size; await (EAR.ok = EAR.ok || earInit()); return postMessage({ t: 'ready' }); }
    const { x, T } = earFbank(d.a), r = await EAR.se.run({ x: new ort.Tensor('float32', x, [1, T, 80]), x_lens: new ort.Tensor('int64', BigInt64Array.from([BigInt(T)]), [1]) }), lp = r.log_probs, n = lp.dims[1];
    postMessage({ t: 'done', id: d.id, R: earMatch(lp.data, n, lp.dims[2], d.z.map(k => EAR.syl[earKey(k)] || []), { skip: 7, junk: .4 }).R.map(q => (q.ok ? [q.t[0] / n, q.t[1] / n] : 0)) });
  } catch (err) { if (d.t === 'init') EAR.ok = null; postMessage({ t: 'err', id: d.id, m: String(err && err.message || err) }); }
};
