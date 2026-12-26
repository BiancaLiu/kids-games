/* 【core.js】共用小工具：存檔、金幣、音效、整頁朗讀。
   星星放 kg_best（sf-單元，1～3），登入雲端後換電腦也在；其他設定放 kg_sf（只在這台）。金幣加進 kg_coins，和其他遊戲同一個錢包。 */
window.SF = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const cfg = () => obj(store.get('kg_sf', {})), setCfg = o => store.set('kg_sf', Object.assign(cfg(), o));
  const best = u => +obj(store.get('kg_best', {}))['sf-' + u] || 0;
  function setBest(u, v) { const b = obj(store.get('kg_best', {})), k = 'sf-' + u, old = +b[k] || 0; if (v > old) { b[k] = v; store.set('kg_best', b); } return old; }
  const allCoins = () => { const P = obj(store.get('phx2', {})); return Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + Math.max(0, Math.trunc(+((P[a] || {}).coins) || 0)), 0); };
  const addCoins = n => store.set('kg_coins', Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + n);

  let rnd = Math.random; // 檢查程式可以換成固定的
  const R = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[Math.floor(rnd() * a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), fx = (x, p = 1) => String(+(+x).toFixed(p));

  /* ---------- 音效 ---------- */
  let ac = null;
  const audio = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(seq) {
    if (cfg().mute) return;
    try {
      audio(); let t = ac.currentTime;
      for (const [f, d, type = 'triangle', v = .14] of seq) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8;
      }
    } catch (e) {}
  }
  const S = { tone, tap: () => tone([[620, .06, 'sine', .07]]), ok: () => tone([[523, .1], [659, .1], [784, .2]]), hmm: () => tone([[392, .14, 'sine', .09], [349, .18, 'sine', .09]]), win: () => tone([[523, .12], [659, .12], [784, .12], [1047, .32]]), get: () => tone([[587, .07], [880, .16]]) };

  /* ---------- 整頁朗讀 ----------
     每一頁自己從頭念到尾，右上角一顆按鈕：按一下停，再按一下重念。
     只播事先錄好的聲音 C（voice/單元.mp3 是整個單元接在一起的 mp3；voice/idx.js 的 SFV 照順序寫每一句的代碼和長度）；還沒錄好時按鈕不出現，不用機器內建的聲音。
     要念的東西加上 class="rd"（或 data-r="念法"）。 */
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/sci-fun/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的資料夾
  const V = window.SFV ? {} : null, packs = {}, cache = new Map();
  if (V) for (const p in SFV) { const a = SFV[p].split(' '); let at = 0; for (let i = 0; i < a.length; i += 2) { V[a[i]] = [p, at, +a[i + 1]]; at += +a[i + 1]; } }
  let run = 0, src = null, queue = [], going = false;
  const key = t => { let a = 0x811c9dc5, b = 0x1b873593; for (const c of t) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 16777619) >>> 0; b = Math.imul(b ^ n, 2246822519) >>> 0; } return a.toString(36) + b.toString(36); };
  const plain = h => String(h).replace(/<br\s*\/?>/g, '，').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const cut = t => plain(t).match(/[^。！？]+[。！？」]*/g) || [];
  const texts = el => cut(el.dataset.r || el.innerHTML).map(t => t.trim()).filter(Boolean);
  async function clip(t) {
    const k = key(t); if (!V || !V[k]) return null; if (cache.has(k)) return cache.get(k); const [p, at, n] = V[k];
    packs[p] = packs[p] || fetch(VOX + 'voice/' + p + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete packs[p]; throw e; });
    const u = (await packs[p]).slice(at, at + n), a = await new Promise((ok, no) => audio().decodeAudioData(u, ok, no));
    if (cache.size > 80) cache.delete(cache.keys().next().value); cache.set(k, a); return a;
  }
  const paint = () => { const b = $('#rdb'); if (b) { b.textContent = going ? '⏸' : '🔊'; b.setAttribute('aria-label', going ? '停止朗讀' : '念這一頁'); } };
  function hush() { run++; queue = []; going = false; try { src && src.stop(); } catch (e) {} src = null; $$('.now').forEach(e => e.classList.remove('now')); paint(); }
  async function pump(me) {
    going = true; paint();
    while (queue.length && me === run) {
      const el = queue.shift(); if (!el.isConnected || el.closest('[hidden]')) continue; el.classList.add('now');
      for (const t of texts(el)) { let b = null; try { b = await clip(t); } catch (e) {} if (me !== run) return; if (!b) continue; await new Promise(r => { src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.onended = r; src.start(); }); if (me !== run) return; await new Promise(r => setTimeout(r, 220)); if (me !== run) return; }
      el.classList.remove('now');
    }
    if (me === run) { going = false; paint(); }
  }
  function readPage(force) { hush(); if (!V || (cfg().quiet && !force)) return; queue = $$('#app .rd').filter(e => !e.closest('[hidden]')); if (queue.length) pump(run); }
  function readMore(el) { if (!V || cfg().quiet) return; $$('.rd', el).concat(el.classList.contains('rd') ? [el] : []).forEach(e => queue.push(e)); if (!going) pump(run); }
  const wireRead = () => { const b = $('#rdb'); if (!b) return; if (!V) { b.hidden = true; return; } b.onclick = () => { if (going) { setCfg({ quiet: 1 }); hush(); } else { setCfg({ quiet: 0 }); readPage(1); } }; };
  addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  addEventListener('pointerdown', () => { try { audio(); } catch (e) {} }, { capture: true });

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti(n = 24) {
    if (still()) return; const c = ['#ffb81c', '#3aa0d8', '#1d7a4f', '#ff7a59', '#9b7fe0'], d = document.createElement('div'); d.className = 'conf';
    d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s;animation-duration:${1.2 + Math.random()}s"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
  }
  const UNITS = [], U = o => { o.g = o.id.split('-')[0]; UNITS.push(o); };
  return { $, $$, esc, store, cfg, setCfg, best, setBest, allCoins, addCoins, R, pick, mix, cl, fx, S, key, cut, plain, hush, readPage, readMore, wireRead, still, confetti, UNITS, U, seed(f) { rnd = f || Math.random; } };
})();
