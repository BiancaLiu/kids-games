/* 【core/speech.js】英文發音：錄音、備用語音、下面的單字泡泡 teach() */
/* ===== 英文小老師：中文、英文、美式發音、SOR 雙語音標 ===== */
let VO = null;
function pickVoice() { try { const vs = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang)); VO = vs.find(v => /Samantha|Ava|Allison|Aria|Jenny|Google US English/i.test(v.name)) || vs[0] || null; } catch (e) {} }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
/* 美式英文發音：先播預先錄好的 mp3（手機也能播），播不出來才改用瀏覽器語音 */
const AU = new Audio(); AU.preload = 'auto'; AU.setAttribute('playsinline', ''); let auOK = false;
AU.addEventListener('playing', () => (auOK = true)); // 真的播出聲音才算解鎖（iPad 第一下常常被擋）
function unlockAudio() {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {}
  if (auOK || !AU.paused) return;
  try { AU.src = 'audio/silence.mp3'; const p = AU.play(); if (p) p.catch(() => {}); } catch (e) {}
}
['pointerdown', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, unlockAudio, true));
/* 預覽頁檔案數有上限，所以發音打包成幾個檔，開頁就先在背景載好；正式網站沒有打包檔時直接用 audio/ 裡的 mp3 */
const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/art-town/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的資料夾
const AUP = { n: 0, url: {} };
function auPack(k) { let h = 0; for (const c of k) h = (h + c.charCodeAt(0)) % AUP.n; return h; }
(function loadAudioPacks() {
  if (!window.fetch || !window.atob) return;
  for (let i = 0; i < AUP.n; i++) fetch('audio-pack/p' + i + '.json').then(r => r.ok ? r.json() : null).then(j => {
    if (!j) return;
    for (const k in j) { try { const b = atob(j[k]), u = new Uint8Array(b.length); for (let x = 0; x < b.length; x++) u[x] = b.charCodeAt(x); AUP.url[k] = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })); } catch (e) {} }
  }).catch(() => {});
})();
if (AUP.n && window.fetch && window.atob) fetch('audio-pack/pf.json').then(r => (r.ok ? r.json() : null)).then(j => { if (!j) return; for (const k in j) { try { const b = atob(j[k]), u = new Uint8Array(b.length); for (let x = 0; x < b.length; x++) u[x] = b.charCodeAt(x); AUP.url[k] = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })); } catch (e) {} } }).catch(() => {}); // 試玩版：寵物房新動作的發音
if (AUP.n && window.fetch && window.atob) fetch('audio-pack/pp.json').then(r => (r.ok ? r.json() : null)).then(j => { if (!j) return; for (const k in j) { try { const b = atob(j[k]), u = new Uint8Array(b.length); for (let x = 0; x < b.length; x++) u[x] = b.charCodeAt(x); AUP.url[k] = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })); } catch (e) {} } }).catch(() => {}); // 試玩版：寵物公園的發音
if (AUP.n && window.fetch && window.atob) fetch('audio-pack/ep.json').then(r => (r.ok ? r.json() : null)).then(j => { if (!j) return; for (const k in j) { try { const b = atob(j[k]), u = new Uint8Array(b.length); for (let x = 0; x < b.length; x++) u[x] = b.charCodeAt(x); AUP.url[k] = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })); } catch (e) {} } }).catch(() => {}); // 預覽頁：升學之路的發音
function ttsSpeak(t) { if (!t || !('speechSynthesis' in window)) return false; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; if (VO) u.voice = VO; u.rate = .85; window.__utt = u; setTimeout(() => { speechSynthesis.resume(); speechSynthesis.speak(u); }, 60); return true; } catch (e) { return false; } }
function speak(t, key) {
  if (!t) return;
  if (!key) { ttsSpeak(t); return; }
  try {
    AU.pause(); AU.src = AUP.url[key] || ('audio/' + key + '.mp3'); AU.currentTime = 0;
    const p = AU.play(); if (p) p.catch(e => { if (e && e.name === 'AbortError') return; /* 被下一句錄音接走，不是播不出來，不要再用機器語音念一次 */ if (!ttsSpeak(t)) toast('No sound? Turn up the volume or turn off silent mode.|聽不到聲音？請把手機音量調大，或關掉靜音'); });
  } catch (e) { ttsSpeak(t); }
}
function teach(inf) {
  if (!inf) return; const s = $('say');
  s.innerHTML = `<button class="x" aria-label="Close">✕</button><div class="e">${inf.img ? `<img src="${esc(inf.img)}" alt="">` : inf.ico ? `<svg class="kcico" viewBox="0 0 40 40">${inf.ico}</svg>` : inf.e}</div><div class="w"><div class="en">${esc(inf.en || '')}</div><div class="zh">${esc(inf.n)}</div></div>`
    + (inf.en ? '<button class="sp" aria-label="Listen again">🔊</button>' : '')
    + (SOR_ON && inf.withSor && inf.sor && !NOSOR.has(inf.sor) ? `<figure><img src="sor/${esc(inf.sor)}.png" alt="SOR marks for ${esc(inf.en)}" onerror="this.parentNode.remove()"><figcaption>SOR 雙語音標</figcaption></figure>` : ''); // 只有學校的單字卡放雙語音標
  s.classList.toggle('sor', !!s.querySelector('figure'));
  s.hidden = false; placeToast(); const im = s.querySelector('figure img'); if (im) im.onload = placeToast; speak(inf.en, inf.sor); clearTimeout(teach.t); teach.t = setTimeout(() => (s.hidden = true), 9000);
  s.querySelector('.x').onclick = () => { s.hidden = true; try { speechSynthesis.cancel(); } catch (e) {} };
  const sp = s.querySelector('.sp'); if (sp) sp.onclick = () => speak(inf.en, inf.sor);
}
