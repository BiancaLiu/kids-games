/* 【core.js】共用小工具：存檔、金幣、音效、播放錄好的聲音。
   存檔：每個單元的星星放 kg_best（ef-單元，1 到 3），登入雲端後換電腦也在；設定放 kg_ef。金幣加進 kg_coins，和其他遊戲同一個錢包。 */
window.EF = window.EF || {};
Object.assign(EF, (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const cfg = () => obj(store.get('kg_ef', {})), setCfg = o => store.set('kg_ef', Object.assign(cfg(), o));
  const best = u => +obj(store.get('kg_best', {}))['ef-' + u] || 0;
  function setBest(u, v) { const b = obj(store.get('kg_best', {})), k = 'ef-' + u, old = +b[k] || 0; if (v > old) { b[k] = v; store.set('kg_best', b); } return old; }
  const int = v => Math.max(0, Math.trunc(+v || 0));
  const allCoins = () => { const P = obj(store.get('phx2', {})); return int(store.get('kg_coins', 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + int((P[a] || {}).coins), 0); };
  const addCoins = n => { store.set('kg_coins', int(store.get('kg_coins', 0)) + n); const c = $('#cn'); if (c) { c.textContent = allCoins(); c.parentNode.classList.remove('up'); void c.offsetWidth; c.parentNode.classList.add('up'); } };
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pick = a => a[Math.floor(Math.random() * a.length)];
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 音效 ---------- */
  let ac = null; const audio = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(seq) { try { audio(); let t = ac.currentTime; for (const [f, d, type = 'sine', v = .1] of seq) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8; } } catch (e) {} }
  const S = { tap: () => tone([[620, .05, 'sine', .05]]), ok: () => tone([[523, .09, 'triangle', .13], [784, .18, 'triangle', .13]]), hmm: () => tone([[392, .12, 'sine', .08], [349, .16, 'sine', .08]]), win: () => tone([[523, .12, 'triangle'], [659, .12, 'triangle'], [784, .12, 'triangle'], [1047, .32, 'triangle']]), rec: () => tone([[880, .07, 'sine', .07]]) };

  /* ---------- 播放錄好的聲音。英文是 Kokoro、中文是聲音 C，都事先錄好；沒有錄到的句子不出聲，不用裝置的聲音 ---------- */
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/eng-fun/' : '', VV = '3';
  const SIL = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
  let AU = null, tok = 0; const packs = {};
  addEventListener('pointerdown', () => { if (AU) return; AU = new Audio(SIL); AU.play().catch(() => {}); }, true); // 手指碰到的那一刻先播一次，手機後面才放得出聲音
  const pack = p => (packs[p] = packs[p] || fetch(`${VOX}voice/${p}.mp3?v=${VV}`).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).catch(e => { delete packs[p]; throw e; }));
  const clip = async k => { const v = (window.EF_VOICE || {})[k]; if (!v) throw Error('沒有錄音：' + k); return new Blob([new Uint8Array(await pack(v[0]), v[1], v[2])], { type: 'audio/mpeg' }); };
  function hush() { tok++; try { if (AU) { AU.onended = AU.onpause = AU.onerror = null; AU.pause(); } } catch (e) {} const w = waiting; waiting = null; if (w) w(false); }
  let waiting = null;
  const playBlob = (b, rate = 1) => window.__fast ? new Promise(r => setTimeout(() => r(true), 30)) : new Promise(r => { /* __fast：測試用 */ AU = AU || new Audio(); const u = URL.createObjectURL(b), end = ok => { if (waiting === end2) waiting = null; AU.onended = AU.onpause = AU.onerror = null; URL.revokeObjectURL(u); r(ok); }, end2 = () => end(false); waiting = end2; AU.src = u; AU.preservesPitch = AU.webkitPreservesPitch = true; AU.defaultPlaybackRate = AU.playbackRate = rate; AU.onended = () => end(true); AU.onpause = () => { if (AU.ended) end(true); }; AU.onerror = () => end(false); AU.play().then(() => { AU.playbackRate = rate; }).catch(() => end(false)); });
  /* list：'f|英文'、'm|英文'、'z|中文'、Blob、數字（停幾毫秒）。回傳有沒有念完 */
  async function play(list, rate) { hush(); const me = tok; for (const x of [].concat(list)) { if (x == null) continue; if (typeof x === 'number') { await new Promise(r => setTimeout(r, x)); if (me !== tok) return false; continue; } try { const b = typeof x === 'string' ? await clip(x) : x; if (me !== tok) return false; await playBlob(b, typeof x === 'string' && x[0] !== 'z' ? rate || 1 : 1); } catch (e) { if (EF.debug) console.warn(String(e)); } if (me !== tok) return false; } return true; }
  addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  const has = k => !!(window.EF_VOICE || {})[k];

  function confetti(n = 26) { if (still()) return; const c = ['#ff5a4d', '#ffc82e', '#1c6fe0', '#fff', '#12b3a8'], d = document.createElement('div'); d.className = 'conf'; d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s;animation-duration:${1.2 + Math.random()}s"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
  const I = p => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const ICON = {
    back: I('<path d="M15 4l-8 8l8 8"/>'), play: I('<path d="M7 5l12 7l-12 7z" fill="currentColor"/>'), slow: I('<path d="M4 16q0-8 8-8t7 8z" fill="currentColor"/><path d="M19 14q3-5 3 0t-3 2M7 17v2M15 17v2"/>'), mic: I('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'), stop: I('<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>'), me: I('<circle cx="12" cy="8" r="4"/><path d="M4 20q2-6 8-6t8 6"/>'), again: I('<path d="M12 5a7 7 0 106.600 4.700M12 1.500v7L16.500 5z"/>'), next: I('<path d="M5 12h14M13 6l6 6l-6 6"/>'), ear: I('<path d="M7 10a5 5 0 0110 0q0 3-2.500 4.500T12 19q0 2-2.500 2T7 19M10 10a2 2 0 014 0q0 2-2 2"/>'), ok: I('<path d="M5 13l5 5L20 7"/>'), info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>'), zh: I('<path d="M4 6h16M12 3v3M6 20q9-4 10-14M8 9q2 7 10 11"/>')
  };
  function toast(t) { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
  return { $, $$, esc, store, cfg, setCfg, best, setBest, allCoins, addCoins, mix, pick, still, S, audio, play, playBlob, clip, hush, has, confetti, ICON, toast, U: o => { const u = EF.LIST.find(x => x.id === o.id); if (!u) throw Error('單元表沒有 ' + o.id); Object.assign(u, o); } };
})());
