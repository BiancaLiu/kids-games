/* 【ear.js】錄音、交給耳朵聽、想一句鼓勵的話。聲音在這台裝置裡比對，不送給別的服務。
   只在有把握的時候提醒「一個字」，不打分數、不說錯。測試結果在 README（用 12 歲以下的公開錄音比過老師的標記）。 */
EF.Ear = (() => {
  const { $, cfg, setCfg, store } = EF, E = { st: '', p: 0, w: null, rd: null, cb: {}, id: 0, on: null };
  const SIZE = 50.46e6 + 9.86e6 + 14.85e6, BASE = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/eng-fun/ear/' : '', ORT = EF.ORT || '../../shared/ear/';
  const ready = () => E.rd || (E.rd = new Promise((res, rej) => {
    const w = E.w = new Worker('ear/worker.js?v=1'); w.onerror = () => { E.rd = null; rej(Error('worker')); };
    w.onmessage = ({ data: d }) => { if (d.t === 'load') { E.p = d.p; return E.on && E.on(d.p); } if (d.t === 'ready') { E.st = 'ok'; E.p = 1; setCfg({ ear: 1 }); E.on && E.on(1); return res(); } if (d.id != null) { const f = E.cb[d.id]; delete E.cb[d.id]; return f && f[d.t === 'done' ? 0 : 1](d.t === 'done' ? d.R : Error(d.m)); } E.rd = null; w.terminate(); rej(Error(d.m)); };
    w.postMessage({ t: 'init', size: SIZE, base: BASE, ort: ORT });
  }));
  const ask = (a, opts) => new Promise((res, rej) => { const id = ++E.id; E.cb[id] = [res, rej]; E.w.postMessage({ t: 'hear', id, a, opts }); });

  /* ---------- 錄音 ---------- */
  let rec = null;
  async function start(ui) { // ui: { level(0~1), stop(原因) }
    const M = navigator.mediaDevices; if (!M || !window.MediaRecorder) throw Object.assign(Error('none'), { name: 'NoMic' });
    const st = await M.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const ac = EF.audio(), an = ac.createAnalyser(), src = ac.createMediaStreamSource(st); an.fftSize = 1024; src.connect(an); // 用按按鈕時就打開的那一個，才不會被瀏覽器暫停
    const m = new MediaRecorder(st), P = []; m.ondataavailable = e => P.push(e.data);
    return new Promise((res, rej) => {
      const D = new Float32Array(an.fftSize), r = rec = { ok: true, end(ok) { if (r.done) return; r.done = 1; r.ok = ok !== false; clearInterval(r.iv); try { m.stop(); } catch (e) { fin(); } } }; let t0 = 0, max = 0;
      const fin = () => { if (r.fin) return; r.fin = 1; if (rec === r) rec = null; clearInterval(r.iv); st.getTracks().forEach(t => t.stop()); try { src.disconnect(); } catch (e) {} if (!r.ok) return res(null); pcm(new Blob(P, { type: m.mimeType || 'audio/webm' })).then(g => { g.max = max; res(g); }, rej); };
      m.onstop = fin; m.onerror = () => r.end(); const V = vad();
      const go = () => { if (t0 || r.done) return; t0 = Date.now(); if (ui.open) ui.open(); r.iv = setInterval(() => { if (ac.state !== 'running') ac.resume().catch(() => {}); an.getFloatTimeDomainData(D); let v = 0; for (const q of D) v += q * q; v = Math.sqrt(v / D.length); max = Math.max(max, v); const t = Date.now() - t0, w = V(v); if (ui.level) ui.level(Math.min(1, Math.sqrt(v) * 2.4), V.heard >= 150); if (w || t > (ui.max || 8000) || (V.heard < 150 && t > 6000)) r.end(); }, 50); };
      m.onstart = go; m.start(); setTimeout(go, 700); // 麥克風真的打開了才說「我在聽」
    });
  }
  /* 什麼時候說完了：每 50 毫秒給一次音量。底噪＝最近 3 秒裡最小聲的那些；小聲說、馬上說、旁邊有點吵都要能停 */
  function vad() { const H = []; let quiet = 0, pk = 0; const f = v => { H.push(v); const L = H.slice(-60).sort((a, b) => a - b), n = Math.min(.05, L[L.length >> 3]); pk = Math.max(pk * .995, v); if (v > .0025 && v > Math.max(.0022, n * 2.2, pk * .12)) { f.heard += 50; quiet = 0; } else quiet += 50; return f.heard >= 150 && quiet >= 1000; }; f.heard = 0; return f; }
  const stop = ok => rec && rec.end(ok), recording = () => !!rec;
  /* 錄好的聲音 → 16000 赫茲，剪掉頭尾的安靜，小聲的放大 */
  async function pcm(blob) {
    const C = window.AudioContext || window.webkitAudioContext, c = new C(), b = await new Promise((r, j) => { blob.arrayBuffer().then(x => { const p = c.decodeAudioData(x, r, j); if (p && p.catch) p.catch(j); }, j); }); c.close().catch(() => {});
    const n = Math.max(1600, Math.min(Math.ceil(b.duration * 16000), 160000)), o = new OfflineAudioContext(1, n, 16000), s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start(); return trim((await o.startRendering()).getChannelData(0));
  }
  function trim(a) { const H = 320, L = []; for (let i = 0; i + H <= a.length; i += H) { let v = 0; for (let k = 0; k < H; k++) v += a[i + k] ** 2; L.push(Math.sqrt(v / H)); } const mx = Math.max(...L, 1e-6), th = Math.max(.002, mx * .06); let p = 0, q = L.length - 1; while (p < q && L[p] < th) p++; while (q > p && L[q] < th) q--; const x = a.slice(Math.max(0, (p - 12) * H), Math.min(a.length, (q + 14) * H)); let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); const quiet = m < .003 || (q - p) * H < 2000; if (m > .001) for (let i = 0; i < x.length; i++) x[i] *= Math.min(30, .6 / m); return { a: x, quiet, peak: m }; }

  /* ---------- 聽完想一句話 ---------- */
  const SKIP = new Set('a the to of and i it is in for my me are'.split(' ')), HARD = new Set('R V NG G TH DH ER L'.split(' ')), CONS = new Set('B CH D DH F G HH JH K L M N NG P R S SH T TH V W Y Z ZH'.split(' '));
  const CONF = { DH: 'D Z L', V: 'W F B', R: 'L W', L: 'R N', SH: 'S', S: 'SH TH' };
  function judge(R, text) {
    const ws = EN_WORDS(text), ph = EN_PH(text); let hint = null, clear = 0; const W = ws.map((w, i) => {
      const g = R.W[i]; if (!g) return { w: w.w, ok: true }; const lex = EN_LEX[w.k], pv = ph[i][g.v]; if (SKIP.has(w.k)) { clear++; return { w: w.w, ok: true }; }
      let c = null; const put = (s, o) => { if (!c || s > c.s) c = { s, ...o }; }, miss = g.p.every(p => p.gone > .5);
      if (miss) put(3, { kind: 'miss' }); else g.p.forEach((p, k) => { const P = EarCore.PH[pv[k][0]], last = k === g.p.length - 1, alt = EarCore.PH[p.alt]; if (p.s < (HARD.has(P) ? .8 : 1.1)) put(2.2 - p.s, { kind: last && CONS.has(P) && p.gone > .5 ? 'end' : 'sound', P, k }); else if (!last && p.me < .02 && (P === 'TH' ? k === 0 && p.gone < .5 : CONF[P] && CONF[P].split(' ').includes(alt) && p.ap > .9)) put(1, { kind: 'alt', P, k, alt: p.ap > .8 ? alt : '' }); });
      if (!c) { clear++; return { w: w.w, ok: true }; } const h = { ...c, i, w: w.w, let: c.k == null ? '' : letters(lex, g.v, c.k) }; if (!hint || h.s > hint.s) hint = h; return { w: w.w, ok: false, h };
    });
    W.forEach((x, i) => { if (!x.ok && (!hint || hint.i !== i)) { x.ok = true; clear++; } }); // 一次只提醒一個字
    return { W, hint, clear, n: ws.length };
  }
  /* 第 k 個音是哪幾個字母（給畫面標粗體） */
  function letters(lex, v, k) { let c = 0; for (const e of lex) { const n = e.reduce((a, p) => a * p.q.length, 1); if (v < c + n) { let s = 0; for (let i = 0; i < k; i++) s += e[i].g.length; let l = e[k].g.length; if (!l) { s = Math.max(0, s - 1); l = 1; } return [s, l]; } c += n; } return null; }
  /* 回傳 { a, ok, J, pick }；ok 是有沒有聽到這句 */
  async function hear(got, texts) {
    if (got.quiet) return { ok: false, why: 'quiet' }; await ready(); const R = await ask(got.a, texts.map(EN_PH)); if (EF.debug) console.log(texts[R.pick], R); const short = R.W.reduce((n, w) => n + w.p.length, 0) < 5; return R.match < (texts.length < 2 ? -7 : short ? -6.5 : -5.5) ? { ok: false, why: 'match', R } : { ok: true, pick: R.pick, J: judge(R, texts[R.pick]), R };
  }
  return { E, ready, start, stop, recording, hear, judge, trim, vad, have: () => E.st === 'ok', want: () => cfg().noear !== 1 };
})();
