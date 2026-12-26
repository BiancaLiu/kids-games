/* 【guwen/ear.js】古文好好玩：背給小墨聽（錄音背詩，自動核對哪個字沒念到）。聲音只在這台裝置裡比對，不上傳、不存檔 */
/* 第一次用要下載模型（約 70 MB，存在這台裝置）。核對的程式和模型在 games/shared/ear/（用到才下載）。
   只比對「音」，聲調和捲舌不算錯；聽不清楚的字用橘色標出來，不說「錯」 */
const GE = { v: '1', size: 78e6, w: null, st: '', cb: {}, id: 0 };
/* 下載到哪裡了：還沒下載 → 下載幾 % → 下載好了 */
const geDlT = () => (GE.st === 'ok' ? '✅ 下載好了' : GE.rd ? (get('kg_gw_ear_dl', 0) ? '⏳ 打開中…' : (GE.p > .98 ? '⏳ 下載好了，正在打開…' : `⬇️ 下載 ${Math.round((GE.p || 0) * 100)}%`)) : get('kg_gw_ear_dl', 0) ? '✅ 下載好了' : '📥 還沒下載（約 70 MB，用 Wi-Fi 比較好）');
const geDl = () => document.querySelectorAll('.gwedl').forEach(e => (e.textContent = geDlT()));
const geReady = on => GE.rd || (GE.rd = new Promise((res, rej) => {
  const w = GE.w = new Worker('../shared/ear/worker.js?e=' + GE.v + '&s=2'); w.onerror = e => { GE.rd = null; rej(Error('worker')); };
  w.onmessage = ({ data: d }) => { if (d.t === 'load') { GE.p = d.p; geDl(); return GE.on && GE.on(d.p); } if (d.t === 'ready') { put('kg_gw_ear_dl', 1); GE.st = 'ok'; geDl(); return res(); } if (d.id != null) { const f = GE.cb[d.id]; delete GE.cb[d.id]; if (f) f[d.t === 'done' ? 0 : 1](d.t === 'done' ? d.R : Error(d.m)); return; } GE.rd = null; w.terminate(); rej(Error(d.m)); };
  w.postMessage({ t: 'init', v: GE.v, size: GE.size });
}));
const geHear = (a, z) => new Promise((res, rej) => { const id = ++GE.id; GE.cb[id] = [res, rej]; GE.w.postMessage({ t: 'hear', id, a, z }, [a.buffer]); });
/* 錄好的聲音 → 16000 赫茲、單聲道 */
async function gePcm(blob) {
  const C = window.AudioContext || window.webkitAudioContext, c = new C(), b = await new Promise((r, j) => { blob.arrayBuffer().then(x => { const p = c.decodeAudioData(x, r, j); if (p && p.catch) p.catch(j); }, j); }); c.close();
  const n = Math.min(Math.ceil(b.duration * 16000), 16000 * 60), o = new OfflineAudioContext(1, Math.max(n, 1600), 16000), s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start(); const a = (await o.startRendering()).getChannelData(0).slice();
  let m = 0; for (const v of a) if (Math.abs(v) > m) m = Math.abs(v); if (m > .004) for (let i = 0; i < a.length; i++) a[i] *= .5 / m; return { a, m }; // 小聲的放大
}
/* 長的分段：一段最多三十幾個字 */
const geParts = L => { const P = []; let n = 99; L.forEach((l, i) => { const m = l.z.split(' ').length; if (n + m > 32) { P.push([]); n = 0; } P[P.length - 1].push(i); n += m; }); return P; };
const GELIVE = new URL('https://biancaliu.github.io/kids-games/games/art-town/'); // 能用麥克風的地方
const gwEarSt = { i: '🎙️', n: '背給小墨聽', o: '', run: x => gwEar(x) };
async function gwEar(x) {
  const L = x.P.L, PT = geParts(L); let pi = 0, hide = true, rec = null, url = ''; const ME = new Audio(); x.on(() => { stopRec(true); ME.pause(); if (url) URL.revokeObjectURL(url); });
  const cs = () => PT[pi].flatMap(i => L[i].z.split(' ')), foot = h => x.foot(h), dead = () => x.dead();
  const text = R => { let c = 0; x.el.innerHTML = `<div class="gwerow"><button class="gwtg" data-e="hide" aria-pressed="${!hide}">👀 看著念</button><button class="gwtg" data-e="hide1" aria-pressed="${hide}">🙈 蓋起來背</button>${PT.length > 1 ? `<span class="gwepg">第 ${pi + 1} 段，共 ${PT.length} 段</span>` : ''}</div><div class="gwtx ${x.P.k} rec">${PT[pi].map(i => { let j = 0; return `<p class="gwl${gwFit(L[i])} data-l="${i}">${gwZs(L[i].o, L[i].z).replace(/class="gwc" data-c/g, () => { const f = j++ === 0, r = R && R[c++]; return `class="gwc${R ? (r ? ' yes' : ' huh') : ''}" data-c${!R && hide && !f ? ' data-hid role="button"' : ''}`; })}</p>`; }).join('')}</div>`; };
  const start = () => { gvStop(); ME.pause(); text(); foot(`<p class="gwnote gwedlp"><span class="gwedl">${geDlT()}</span>${GE.st === 'ok' || get('kg_gw_ear_dl', 0) ? '' : '<br>按「開始錄音」就會下載，可以先背，背完再等一下。'}</p><button class="gwbtn wide" id="geGo">🎙️ 開始錄音</button><p class="gwesm">聲音只在這台裝置裡比對，不會傳出去。</p>`); $('geGo').onclick = go; };
  x.el.addEventListener('click', e => {
    const t = e.target.closest('[data-e]'), h = e.target.closest('[data-hid]'), c = e.target.closest('.gwc.huh,.gwc.yes'); if (t && !rec) { e.stopPropagation(); S.tap(); hide = t.dataset.e === 'hide1'; start(); return; }
    if (h) { S.tap(); h.classList.add('peek'); setTimeout(() => h.classList.remove('peek'), 1500); return; }
    if (c && !rec) { const p = c.closest('[data-l]'), i = PT[pi].indexOf(+p.dataset.l); S.tap(); ME.pause(); gvSay(L[+p.dataset.l].o, { w: (q, j) => gwLit(q < 0 ? -1 : i, j) }); }
  });
  const load = async () => { if (GE.st === 'ok') return; foot('<div class="gwebar"><i id="geB"></i></div><p class="gwesm" id="geT">小墨在準備耳朵…</p>'); GE.on = p => { const b = $('geB'); if (b) { b.style.width = p * 100 + '%'; $('geT').textContent = p > .98 ? '快好了…' : `小墨在準備耳朵… ${Math.round(p * 100)}%`; } }; GE.on(GE.p || 0); await geReady(); };
  const FL = '<details class="gwmore"><summary>還是不行？用錄好的檔案</summary><div><label class="gwbtn b2 wide gwefile">🎤 選錄音檔<input type="file" accept="audio/*" id="geF"></label></div></details>';
  const bad = (h, f, again) => { if (dead()) return; foot(`<div class="gwnote">${h}</div>${f === 2 ? '' : `<button class="gwbtn wide" id="geR">再試一次</button>`}${f ? FL : ''}`); if ($('geR')) $('geR').onclick = again || start; if (f) $('geF').onchange = e => { const b = e.target.files[0]; if (b) judge(b); }; };
  /* 麥克風打不開：看是哪一種，告訴大人怎麼做（只有在 App 裡面打開才換地方錄） */
  const noMic = async e => {
    const n = (e && e.name) || 'none', app = location.hostname !== GELIVE.host || /; wv\)|FBAN|FBAV|Line\//.test(navigator.userAgent); let p = '';
    try { p = (await navigator.permissions.query({ name: 'microphone' })).state; } catch (_) {}
    if (dead()) return; const code = `<small class="gwecode">給大人看的代號：${n} ${p} ${app ? 'app' : 'web'}</small>`;
    if (app) return bad(`<b>這裡開不了麥克風。</b><br>換到瀏覽器打開，按一下就可以錄。<a class="gwbtn wide" target="_blank" rel="noopener" href="${/; wv\)/.test(navigator.userAgent) && location.hostname === GELIVE.host ? `intent://${GELIVE.host}${GELIVE.pathname}?bei=${gwK}#Intent;scheme=https;package=com.android.chrome;end` : `${GELIVE.href}?bei=${gwK}`}">🎙️ 到瀏覽器錄〈${x.P.t}〉</a>${code}`, 2);
    if (n === 'NotAllowedError' && p === 'prompt') return bad(`<b>要按「允許」，小墨才聽得到。</b><br>再按一次，出現麥克風的問題時選「允許」。${code}`, 1);
    if (n === 'NotAllowedError' && p === 'granted') return bad(`<b>手機沒有讓瀏覽器用麥克風。</b><ol><li>打開手機的「設定」</li><li>應用程式 → Chrome → 權限</li><li>麥克風選「允許」，再回來試</li></ol>${code}`, 1);
    if (n === 'NotAllowedError' || p === 'denied') return bad(`<b>這個網頁的麥克風被關掉了。</b><ol><li>按網址左邊的小圖示</li><li>點「權限」，把麥克風打開</li><li>重新整理，再按「開始錄音」</li></ol>${code}`, 1);
    bad(`<b>找不到麥克風，或別的 App 正在用。</b><br>把其他 App 關掉，再試一次。${code}`, 1);
  };
  async function go() {
    S.tap(); gvStop(); let st; const M = navigator.mediaDevices;
    try { if (!M || !window.MediaRecorder) throw Error('none'); st = await M.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { return noMic(e); }
    if (dead()) return st.getTracks().forEach(t => t.stop());
    if (GE.st !== 'ok') geReady().catch(() => {}); // 第一次：先錄，模型在旁邊下載
    const C = window.AudioContext || window.webkitAudioContext, ac = new C(), an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(st).connect(an); const m = new MediaRecorder(st), P = [], t0 = Date.now();
    rec = { m, st, ac, ok: true }; m.ondataavailable = e => P.push(e.data); m.onstop = () => { const r = rec; rec = null; st.getTracks().forEach(t => t.stop()); ac.close().catch(() => {}); cancelAnimationFrame(r.f); if (r.ok && !dead()) judge(new Blob(P, { type: m.mimeType || 'audio/webm' })); }; m.start();
    foot('<div class="gwemic"><span class="gwedot"></span><b id="geS">0 秒</b><span class="gwelv"><i id="geV"></i></span></div><p class="gwesm gwedl">' + geDlT() + '</p><button class="gwbtn wide gwestop" id="geX">⏹ 我背完了</button>'); $('geX').onclick = () => { S.tap(); stopRec(); };
    const D = new Uint8Array(an.fftSize), tick = () => { if (!rec) return; an.getByteTimeDomainData(D); let v = 0; for (const q of D) v = Math.max(v, Math.abs(q - 128)); const s = (Date.now() - t0) / 1000; if ($('geV')) { $('geV').style.width = Math.min(100, v * 1.6) + '%'; $('geS').textContent = Math.floor(s) + ' 秒'; } if (s > 58) return stopRec(); rec.f = requestAnimationFrame(tick); }; tick();
  }
  function stopRec(cancel) { if (!rec) return; if (cancel) rec.ok = false; try { rec.m.stop(); } catch (e) {} }
  async function judge(b) {
    try { await load(); } catch (e) { return bad('小墨的耳朵下載不下來。看看網路有沒有連上，再按一次，不用重背。', 0, () => judge(b)); } if (dead()) return;
    foot('<p class="gwnote gwethink">小墨正在聽，等我一下…</p>'); let R;
    try { const { a, m } = await gePcm(b); if (m < .004 || a.length < 8000) R = []; else R = await geHear(a, cs()); } catch (e) { console.warn(e); return bad('這段聲音打不開，再錄一次看看。', 0); } if (dead()) return;
    const n = cs().length, ok = R.filter(Boolean).length; if (!ok) { x.mo('ea6', 'bad'); return bad('沒有聽到背詩的聲音。', 0); }
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); text(R); const k = x.P.t + pi, B = get('kg_gw_ear', {}); if (!(B[k] >= ok)) { B[k] = ok; put('kg_gw_ear', B); }
    if (ok === n) { S.win(); confetti(['🎉', '📜', '🎙️']); } else S.ok(); x.mo(ok === n ? 'ea3' : ok >= n * .7 ? 'ea4' : 'ea5', ok >= n * .7 ? 'good' : '');
    foot(`<div class="gwescore"><b>${ok}</b> / ${n} 個字聽到了</div>${ok < n ? '<p class="gwesm">橘色的字小墨沒聽清楚。點一下，聽那一句怎麼念。</p>' : ''}<div class="gwe2"><button class="gwbtn b2" id="geM">▶ 聽我背的</button><button class="gwbtn b2" id="geA">🎙️ 再背一次</button></div>${pi < PT.length - 1 ? '<button class="gwbtn wide" id="geN">下一段 ▶</button>' : `<button class="gwbtn wide" data-gw="open:${gwK}">回到〈${x.P.t}〉</button>`}`);
    $('geM').onclick = e => { e.stopPropagation(); gvStop(); ME.src = url; ME.currentTime = 0; ME.play().catch(() => {}); }; $('geA').onclick = e => { e.stopPropagation(); S.tap(); start(); }; if ($('geN')) $('geN').onclick = e => { e.stopPropagation(); S.tap(); pi++; start(); };
  }
  start(); x.mo('ea1');
}
/* 網址後面加 ?bei=chun：直接打開〈春曉〉的背給小墨聽（從 App 轉過來、傳給大人試都用這個） */
const gwBei = () => { const k = new URLSearchParams(location.search).get('bei'); if (k && k !== 'com' && GWP[k] && GWP[k].L) gwGo('play', k, 98); };
