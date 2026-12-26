/* 【takes.js】孩子的錄音：每一句只留「第一次」和「最近一次」。
   先存在這台裝置（IndexedDB），有登入的話再存進孩子自己的雲端（和金幣存檔分開，cloud.js 的 KGCloud.voice）。沒網路、沒登入都照常玩。
   格式：16000 赫茲、每個取樣 4 位元（IMA ADPCM），一秒 8 KB，任何手機錄的、任何手機都能播。 */
EF.Takes = (() => {
  const SR = 16000, IX = [-1, -1, -1, -1, 2, 4, 6, 8], ST = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
  const step = (c, s) => { const st = ST[s.i]; let d = st >> 3; if (c & 1) d += st >> 2; if (c & 2) d += st >> 1; if (c & 4) d += st; s.p = Math.max(-32768, Math.min(32767, s.p + (c & 8 ? -d : d))); s.i = Math.max(0, Math.min(88, s.i + IX[c & 7])); return s.p; };
  /* 檔頭 8 個位元組：'E' 'F' 1 0 ＋ 取樣數 */
  function pack(a) { const n = a.length, b = new Uint8Array(8 + Math.ceil(n / 2)), s = { p: 0, i: 0 }; b.set([69, 70, 1, 0, n & 255, n >> 8 & 255, n >> 16 & 255, 0]); for (let i = 0; i < n; i++) { const v = Math.max(-32768, Math.min(32767, Math.round(a[i] * 32767))), st = ST[s.i]; let d = v - s.p, c = 0; if (d < 0) { c = 8; d = -d; } if (d >= st) { c |= 4; d -= st; } if (d >= st >> 1) { c |= 2; d -= st >> 1; } if (d >= st >> 2) c |= 1; step(c, s); b[8 + (i >> 1)] |= i & 1 ? c << 4 : c; } return b; }
  function wav(b) { const n = b[4] | b[5] << 8 | b[6] << 16, o = new DataView(new ArrayBuffer(44 + n * 2)), w = (p, t) => [...t].forEach((c, i) => o.setUint8(p + i, c.charCodeAt(0))); w(0, 'RIFF'); o.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); o.setUint32(16, 16, true); o.setUint16(20, 1, true); o.setUint16(22, 1, true); o.setUint32(24, SR, true); o.setUint32(28, SR * 2, true); o.setUint16(32, 2, true); o.setUint16(34, 16, true); w(36, 'data'); o.setUint32(40, n * 2, true); const s = { p: 0, i: 0 }; for (let i = 0; i < n; i++) o.setInt16(44 + i * 2, step(b[8 + (i >> 1)] >> (i & 1 ? 4 : 0) & 15, s), true); return new Blob([o.buffer], { type: 'audio/wav' }); }

  /* ---------- 這台裝置 ---------- */
  let db = null; const mem = new Map();
  const open = () => db || (db = new Promise(r => { try { const q = indexedDB.open('kg-ef', 1); q.onupgradeneeded = () => { q.result.createObjectStore('t'); q.result.createObjectStore('q'); }; q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch (e) { r(null); } }));
  const tx = async (st, mode, fn) => { const d = await open(); if (!d) return fn(null); return new Promise(r => { try { const t = d.transaction(st, mode), q = fn(t.objectStore(st)); t.oncomplete = () => r(q && q.result); t.onerror = t.onabort = () => r(undefined); } catch (e) { r(undefined); } }); };
  const get = (st, k) => tx(st, 'readonly', s => (s ? s.get(k) : { result: mem.get(st + k) })).then(v => (v && typeof v === 'object' && 'result' in v ? v.result : v));
  const put = (st, k, v) => tx(st, 'readwrite', s => (s ? s.put(v, k) : void mem.set(st + k, v))), del = (st, k) => tx(st, 'readwrite', s => (s ? s.delete(k) : void mem.delete(st + k)));
  const keys = async st => { const d = await open(); if (!d) return [...mem.keys()].filter(k => k.startsWith(st)).map(k => k.slice(st.length)); return (await tx(st, 'readonly', s => s.getAllKeys())) || []; };
  const kid = () => EF.store.get('cloud_kid', '') || 'me';
  const cloud = () => { for (const w of [window, window.parent, window.top]) try { const v = w.KGCloud && w.KGCloud.voice; if (v) return v; } catch (e) {} return null; };

  /* 存一次錄音：a = 聲音、sid = 哪一句、s = 句子 */
  async function save(sid, s, a) {
    const k = kid() + '|' + sid, v = { b: pack(a), t: Date.now(), s }, first = !(await get('t', k + '|f'));
    if (first) { await put('t', k + '|f', v); await put('q', k + '|f', 1); } await put('t', k + '|l', v); await put('q', k + '|l', 1); flush(); return { first };
  }
  /* 送上雲端：送成功才從待送清單拿掉；雲端已經有「第一次」就留原本的 */
  let busy = 0; async function flush() {
    const c = cloud(); if (busy || !c || !c.ok()) return; busy = 1;
    try { for (const q of await keys('q')) { const [kd, sid, w] = q.split('|'); if (kd !== kid()) continue; const v = await get('t', q); if (v) { const r = await c.put(sid, w, v); if (r === 'have') { const o = await c.get(sid, w); if (o) await put('t', q, o); } else if (r !== 'ok') break; } await del('q', q); } } catch (e) {} busy = 0;
  }
  async function load(sid, w) { const q = kid() + '|' + sid + '|' + w, v = await get('t', q); if (v) return v; const c = cloud(); if (c && c.ok()) try { const o = await c.get(sid, w); if (o) { await put('t', q, o); return o; } } catch (e) {} return null; }
  /* 這個孩子錄過哪些：{ 句子代號: { s, f: 時間, l: 時間 } }。管理頁刪掉的（d），這台留的也跟著刪 */
  async function list() { const o = {}, c = cloud(); if (c && c.ok()) try { const X = await c.index(); for (const k in X) { const x = X[k], d = x.d || 0; for (const w of ['f', 'l']) { if (d) { const q = `${kid()}|${k}|${w}`, v = await get('t', q); if (v && v.t <= d) { await del('t', q); await del('q', q); } } if ((x[w] || 0) > d) { o[k] = o[k] || { s: x.s }; o[k][w] = x[w]; } } } } catch (e) {} for (const q of await keys('t')) { const [kd, sid, w] = q.split('|'); if (kd !== kid()) continue; const v = await get('t', q); if (v) { o[sid] = o[sid] || {}; o[sid].s = v.s; if (!o[sid][w] || w === 'l' && v.t > o[sid][w]) o[sid][w] = v.t; } } return o; }
  setInterval(flush, 20000); setTimeout(() => list().catch(() => {}), 6000); addEventListener('online', flush);
  return { save, load, list, pack, wav, flush, blob: async (sid, w) => { const v = await load(sid, w); return v && wav(v.b); }, kid };
})();
