/* 【ear/worker.js】英文好好玩的「耳朵」：在另一條執行緒算，全部在這台裝置裡，聲音不會離開。
   模型：OpenGOP 的 opengop-distilhubert-int8（Apache-2.0；訓練資料 LibriSpeech、speechocean762，都是 CC BY 4.0），切成 m0.bin、m1.bin 和 s.bin；
   執行工具：onnxruntime-web（MIT），和古文好好玩錄音背詩共用 games/shared/ear/ 的檔案。對齊和算分在 js/ear-core.js（自己寫的）。 */
importScripts('../js/ear-core.js');
const CV = 'kg-ear-en1'; let enc = null, sco = null, ok = null, size = 1;
/* 下載後存在自己的快取，下次不用再下載 */
const grab = async (n, on) => {
  let c = null; try { c = await caches.open(CV); const h = await c.match(n); if (h) { const b = await h.arrayBuffer(); on(b.byteLength); return b; } } catch (e) {}
  const r = await fetch(n); if (!r.ok) throw Error('load ' + r.status); const P = []; let z = 0;
  if (r.body && r.body.getReader) { const g = r.body.getReader(); for (;;) { const { done, value } = await g.read(); if (done) break; P.push(value); z += value.length; on(value.length); } } else { const b = new Uint8Array(await r.arrayBuffer()); P.push(b); z = b.length; on(z); }
  const b = new Uint8Array(z); let o = 0; for (const p of P) { b.set(p, o); o += p.length; }
  if (c) try { await c.put(n, new Response(b.slice().buffer)); } catch (e) {} return b.buffer;
};
async function init(d) {
  let got = 0; size = d.size; const on = n => { got += n; postMessage({ t: 'load', p: Math.min(.99, got / size) }); };
  importScripts(d.ort + 'ort.js'); ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL(d.ort, self.location.href).href;
  const [w, a, b, s] = await Promise.all([d.ort + 'ort-wasm-simd-threaded.wasm', d.base + 'm0.bin', d.base + 'm1.bin', d.base + 's.bin'].map(n => grab(n, on)));
  ort.env.wasm.wasmBinary = w; const m = new Uint8Array(a.byteLength + b.byteLength); m.set(new Uint8Array(a)); m.set(new Uint8Array(b), a.byteLength); const o = { executionProviders: ['wasm'], logSeverityLevel: 3 };
  enc = await ort.InferenceSession.create(m, o); sco = await ort.InferenceSession.create(new Uint8Array(s), o);
}
/* opts：幾種可以說的句子；每句 = 每個字的念法 [[ [音,重音], … ], …]（一個字可以有好幾種念法） */
async function hear(a, opts) {
  let m = 0, v = 0; for (const x of a) m += x; m /= a.length; for (const x of a) v += (x - m) ** 2; v = Math.sqrt(v / a.length + 1e-7); const x = new Float32Array(a.length); for (let i = 0; i < a.length; i++) x[i] = (a[i] - m) / v;
  const r = await enc.run({ input_values: new ort.Tensor('float32', x, [1, x.length]) }), lg = r.ctc_logits.data, T = r.ctc_logits.dims[1], D = r.superb_frames.dims[2], emb = r.superb_frames.data, P = EarCore.probs(lg, T);
  const flat = (ws, ch) => ws.flatMap((w, i) => w[ch[i]].map(p => p[0])), like = y => { if (y.length * 1.1 > T) return -99; const f = EarCore.fb(P, T, y), N = y.length; return Math.log(f.ab[N][T - 1] + f.al[N][T - 1] + 1e-300) / N; };
  let best = null; const all = [];
  opts.forEach((ws, oi) => {
    const ch = ws.map(() => 0); let s = like(flat(ws, ch)); ws.forEach((w, i) => { for (let k = 1; k < w.length; k++) { const c = ch.slice(); c[i] = k; const q = like(flat(ws, c)); if (q > s + 1e-6) { s = q; ch[i] = k; } } }); all.push(s); if (!best || s > best.s) best = { s, oi, ch, ws };
  });
  const y = [], pos = [], st = [], own = []; best.ws.forEach((w, i) => { const v = w[best.ch[i]]; v.forEach((p, k) => { y.push(p[0]); st.push(p[1]); pos.push(v.length === 1 ? 3 : k === 0 ? 0 : k === v.length - 1 ? 2 : 1); own.push(i); }); });
  if (best.s < -90) return { pick: best.oi, match: best.s, all, W: [] };
  const R = EarCore.subs(P, T, y).R, sp = EarCore.align(P, T, y), { F, E } = EarCore.feats(lg, T, y, pos, st, R, sp, emb, D);
  const q = await sco.run({ phone_features: new ort.Tensor('float32', F, [1, y.length, 52]), phone_embeddings: new ort.Tensor('float32', E, [1, y.length, D]), phone_ids: new ort.Tensor('int64', BigInt64Array.from(y, BigInt), [1, y.length]) }), sc = q.phone_scores.data;
  const W = best.ws.map((w, i) => ({ v: best.ch[i], p: [], t: null })); y.forEach((k, i) => { const w = W[own[i]], L = R[i].L; let b = 0; for (let v = 3; v < L.length; v++) if (v !== k && L[v] > (b ? L[b] : 0)) b = v; w.p.push({ s: sc[i], gone: L[0], me: L[k], alt: b, ap: L[b] }); w.t = w.t ? [w.t[0], sp[i][1] / T] : [sp[i][0] / T, sp[i][1] / T]; });
  return { pick: best.oi, match: best.s, all, W };
}
self.onmessage = async e => {
  const d = e.data;
  try { if (d.t === 'init') { await (ok = ok || init(d)); return postMessage({ t: 'ready' }); } const t0 = performance.now(), R = await hear(d.a, d.opts); R.ms = Math.round(performance.now() - t0); postMessage({ t: 'done', id: d.id, R }); }
  catch (err) { if (d.t === 'init') ok = null; postMessage({ t: 'err', id: d.id, m: String(err && err.message || err) }); }
};
