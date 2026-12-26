/* 【core.js】物理好好玩：存檔、金幣、音效、整頁自動念。
   存檔：每個單元的星星（0～3）放 kg_best 的 pf-單元，登入雲端後換電腦也在；其他設定放 kg_pf（只在這台）。金幣加進 kg_coins，和其他遊戲同一個錢包。 */
window.PF = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const cfg = () => obj(store.get('kg_pf', {})), setCfg = o => store.set('kg_pf', Object.assign(cfg(), o));
  const best = id => +obj(store.get('kg_best', {}))['pf-' + id] || 0;
  function setBest(id, v) { const b = obj(store.get('kg_best', {})), k = 'pf-' + id; if (v > (+b[k] || 0)) { b[k] = v; store.set('kg_best', b); } }
  const own = () => Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0));
  const allCoins = () => { const P = obj(store.get('phx2', {})); return own() + ['6', '8', '11', '12'].reduce((t, a) => t + Math.max(0, Math.trunc(+((P[a] || {}).coins) || 0)), 0); };
  const addCoins = n => store.set('kg_coins', own() + n);

  /* ---------- 音效 ---------- */
  let ac = null;
  const ctx = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; };
  function tone(seq) {
    if (cfg().mute || !ctx()) return;
    try {
      let t = ac.currentTime;
      for (const [f, d, type = 'triangle', v = .13] of seq) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8;
      }
    } catch (e) {}
  }
  const S = { tap: () => tone([[620, .05, 'sine', .07]]), goal: () => tone([[523, .09], [784, .16]]), ok: () => tone([[523, .1], [659, .1], [784, .2]]), hmm: () => tone([[392, .14, 'sine', .09], [349, .18, 'sine', .09]]), win: () => tone([[523, .12], [659, .12], [784, .12], [1047, .3]]) };

  /* ---------- 畫面上的字 → 念的字 ---------- */
  const CN = '零一二三四五六七八九';
  function numZh(n) {
    n = Math.trunc(+n); if (n < 10) return CN[n];
    if (n < 100) return (n >= 20 ? CN[Math.floor(n / 10)] : '') + '十' + (n % 10 ? CN[n % 10] : '');
    const part = (h, u, r, z, ten) => (h === 2 && u !== '十' ? '兩' : numZh(h)) + u + (r ? (r < z ? '零' : '') + (r >= 10 && r < 20 ? '一' : '') + numZh(r) : '');
    if (n >= 1e8) return part(Math.floor(n / 1e8), '億', n % 1e8, 1e7); if (n >= 1e4) return part(Math.floor(n / 1e4), '萬', n % 1e4, 1e3);
    if (n >= 1e3) return part(Math.floor(n / 1e3), '千', n % 1e3, 100); return part(Math.floor(n / 100), '百', n % 100, 10);
  }
  const MEAS = /^\s*(個|隻|顆|條|枝|本|張|盒|包|位|人|塊|片|杯|瓶|組|輛|次|天|公尺|公分|公斤|公克|公升|公里|小時|分鐘|秒|牛頓|焦耳|伏特|安培|歐姆|瓦|赫茲|度電|元|倍|段|份|層|種|台|間|圈|半|年|歲|題|億|萬|千|百|微|韋伯|毫)/;
  function sayText(t) {
    t = String(t).replace(/<br\s*\/?>/g, '，').replace(/<[^>]+>/g, '').replace(/&amp;/g, '和').replace(/(\d),(\d{3})/g, '$1$2');
    t = t.replace(/(鈾|碘|氡)\s*(\d)(\d)(\d)/g, (m, e, a, b, c) => e + CN[a] + CN[b] + CN[c]).replace(/\bAU\b/g, '天文單位').replace(/eV\b/g, '電子伏特').replace(/−|－(?=\d)/g, '負').replace(/(\d)\s*%/g, '$1趴').replace(/(\d+(?:\.\d+)?)趴/g, '百分之$1').replace(/(\d+)\/(\d+)/g, '$2分之$1').replace(/\s*×\s*/g, '乘以').replace(/\s*÷\s*/g, '除以').replace(/\s*＋\s*/g, '加').replace(/\s*＝\s*/g, '等於').replace(/：(?=\d)/g, '比').replace(/～/g, '到');
    t = t.replace(/(^|\D)(1[89]\d\d|20\d\d)(?=\s*年)/g, (m, a, y) => a + [...y].map(x => CN[x]).join('')).replace(/打\s*(\d{3,4})(?!\d)/g, (m, y) => '打' + [...y].map(x => CN[x]).join(''));
    t = t.replace(/(\d+)\.(\d+)/g, (m, a, b) => numZh(a) + '點' + [...b].map(x => CN[x]).join(''));
    t = t.replace(/\d+/g, (m, i, all) => +m === 2 && !/第\s*$/.test(all.slice(0, i)) && MEAS.test(all.slice(i + 1)) ? '兩' : numZh(m));
    return t.replace(/[「」『』（）()]/g, '').replace(/\s+/g, '');
  }
  const cut = t => (sayText(t).match(/[^。？！]+[。？！]?/g) || []).map(x => /[。？！]$/.test(x) ? x : x.replace(/[，、：；]$/, '') + '。').filter(x => x.length > 1);

  /* ---------- 整頁自動念：進頁從頭念到尾，右上一顆按鈕管全部；同一頁只念新出現的字 ---------- */
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/phys-fun/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的資料夾
  const PFO = window.PFO; let V = window.PFV || {}, packs = {}, cache = {}, tok = 0, playing = 0, src = null;
  const has = s => V[s] != null;
  async function buf(s) {
    if (cache[s]) return cache[s]; const [p, i] = V[s]; packs[p] = packs[p] || fetch(VOX + 'voice/' + p + (PFO ? '.bin' : '.json')).then(r => { if (!r.ok) throw 0; return PFO ? r.arrayBuffer() : r.json(); }).catch(e => { delete packs[p]; throw e; });
    const d = await packs[p]; let u; if (PFO) u = d.slice(PFO[p][i], PFO[p][i + 1]); // 正式網站：很多 mp3 接成一個檔，PFO 記每一段的起點
    else { const bin = atob(d[i]), w = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) w[j] = bin.charCodeAt(j); u = w.buffer; }
    return cache[s] = await new Promise((ok, no) => ctx().decodeAudioData(u, ok, no));
  }
  function hush() { tok++; playing = 0; try { if (src) src.stop(); } catch (e) {} src = null; $$('.rd').forEach(e => e.classList.remove('rd')); btn(); }
  const said = new WeakMap(), sentences = e => cut(e.dataset.say || e.innerHTML);
  const items = () => $$('[data-r]').filter(e => e.offsetParent && !e.closest('[hidden]'));
  async function read(all) {
    if (all) items().forEach(e => said.delete(e)); if (cfg().quiet) return btn();
    const L = items().filter(e => said.get(e) !== e.innerHTML); L.forEach(e => said.set(e, e.innerHTML)); if (!L.length) return btn();
    hush(); const me = tok; if (!L.some(e => sentences(e).some(has)) || !ctx()) return btn(); playing = 1; btn();
    for (const e of L) for (const s of sentences(e)) {
      if (!has(s)) continue; let b; try { b = await buf(s); } catch (x) { continue; } if (me !== tok) return;
      $$('.rd').forEach(x => x.classList.remove('rd')); e.classList.add('rd'); if (e.closest('.note')) e.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' });
      await new Promise(r => { src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.onended = r; src.start(ac.currentTime + .03); }); if (me !== tok) return; await new Promise(r => setTimeout(r, 170)); if (me !== tok) return;
    }
    playing = 0; $$('.rd').forEach(e => e.classList.remove('rd')); btn();
  }
  const anyV = () => items().some(e => sentences(e).some(has)); // 這一頁有錄音才出現按鈕
  function btn() { const b = $('#vo'); if (!b) return; b.hidden = !anyV(); b.innerHTML = playing ? '停' : cfg().quiet ? '念給我聽' : '再念一次'; b.classList.toggle('on', !!playing); }
  function press() { if (playing) { setCfg({ quiet: 1 }); hush(); } else { setCfg({ quiet: 0 }); read(1); } }
  addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  addEventListener('pointerdown', ctx, { capture: true });

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti(n = 24) {
    if (still()) return; const c = ['#e8503a', '#ffc21a', '#1f9e86', '#3b82d6', '#fff']; const d = document.createElement('div'); d.className = 'conf';
    d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 2400);
  }
  return { $, $$, store, cfg, setCfg, best, setBest, allCoins, addCoins, S, tone, ctx, numZh, sayText, cut, read, hush, press, btn, has, confetti, still, UNITS: [], SECS: [], set voices(v) { V = v; }, get voices() { return V; } };
})();
