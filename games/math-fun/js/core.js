/* 【core.js】共用小工具：存檔、金幣、音效、念題目、排版。
   存檔：每個單元最好成績放 kg_best（mf-單元），登入雲端後換電腦也在；其他設定放 kg_mf（只在這台）。金幣加進 kg_coins，和其他遊戲同一個錢包。 */
window.MF = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const cfg = () => obj(store.get('kg_mf', {}));
  const setCfg = o => store.set('kg_mf', Object.assign(cfg(), o));
  const best = u => +obj(store.get('kg_best', {}))['mf-' + u] || 0;
  function setBest(u, v) { const b = obj(store.get('kg_best', {})), k = 'mf-' + u, old = +b[k] || 0; if (v > old) { b[k] = v; store.set('kg_best', b); } return old; }
  const allCoins = () => { const P = obj(store.get('phx2', {})); return Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + Math.max(0, Math.trunc(+((P[a] || {}).coins) || 0)), 0); };
  const addCoins = n => store.set('kg_coins', Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + n);

  /* ---------- 亂數（檢查程式可以換成固定的） ---------- */
  let rnd = Math.random;
  const R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = a => a[Math.floor(rnd() * a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => a / gcd(a, b) * b;
  const dig = n => String(n).split('').map(Number);
  const dec = (x, p = 4) => String(+(+x).toFixed(p));

  /* ---------- 音效 ---------- */
  let ac = null;
  function tone(seq) {
    if (cfg().mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      let t = ac.currentTime;
      for (const [f, d, type = 'triangle', v = .16] of seq) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8;
      }
    } catch (e) {}
  }
  const S = {
    tap: () => tone([[660, .06, 'sine', .08]]), put: () => tone([[440, .05, 'sine', .1], [587, .07, 'sine', .1]]), take: () => tone([[587, .05, 'sine', .08], [440, .07, 'sine', .08]]),
    ten: () => tone([[392, .07], [523, .07], [784, .16]]), ok: () => tone([[523, .1], [659, .1], [784, .2]]), hmm: () => tone([[392, .14, 'sine', .1], [349, .18, 'sine', .1]]),
    win: () => tone([[523, .12], [659, .12], [784, .12], [1047, .32]]), grow: () => tone([[330, .1], [440, .1], [554, .1], [659, .1], [880, .3]])
  };

  /* ---------- 念題目：先找錄好的台灣腔錄音，沒有才用裝置裡的台灣中文聲音 ----------
     一句話會切成「文字」和「數字」兩種小段，所以數字每次不同也念得出來 */
  const CN = '零一二三四五六七八九';
  function numZh(n) { // 0～九千多億，台灣習慣念法：200 念兩百、2000 念兩千
    n = Math.trunc(+n); if (n < 10) return CN[n];
    if (n < 100) return (n >= 20 ? CN[Math.floor(n / 10)] : '') + '十' + (n % 10 ? CN[n % 10] : '');
    if (n >= 1e8) { const h = Math.floor(n / 1e8), r = n % 1e8; return (h === 2 ? '兩' : numZh(h)) + '億' + (r ? (r < 1e7 ? '零' : '') + (r >= 1e5 && r < 2e5 || r >= 10 && r < 20 ? '一' : '') + numZh(r) : ''); }
    if (n >= 1e4) { const h = Math.floor(n / 1e4), r = n % 1e4; return (h === 2 ? '兩' : numZh(h)) + '萬' + (r ? (r < 1000 ? '零' : '') + (r < 100 && r >= 10 && r < 20 ? '一' : '') + numZh(r) : ''); }
    if (n >= 1000) { const h = Math.floor(n / 1000), r = n % 1000; return (h === 2 ? '兩' : CN[h]) + '千' + (r ? (r < 100 ? '零' : '') + (r < 20 && r >= 10 ? '一' : '') + numZh(r) : ''); }
    const h = Math.floor(n / 100), r = n % 100; return (h === 2 ? '兩' : CN[h]) + '百' + (r ? (r < 10 ? '零' : '') + (r >= 10 && r < 20 ? '一' : '') + numZh(r) : '');
  }
  const MEAS = /^\s*(個|隻|顆|條|枝|本|張|盒|包|位|人|塊|片|杯|瓶|袋|排|組|輛|朵|次|天|公尺|公分|公斤|公克|公升|公里|小時|分鐘|元|倍|段|份|束|串|層|面|種|棵|台|間|箱|桶|步|圈|半)/;
  const CLS = /[0-9]/;
  function sayText(t) { // 畫面上的字 → 念出來的字
    t = String(t).replace(/<sup>.*?<\/sup>/g, '').replace(/<br\s*\/?>/g, '，').replace(/<[^>]*data-say="([^"]*)"[^>]*>[\s\S]*?<\/fr>/g, '$1').replace(/<[^>]+>/g, '').replace(/[□＿]/g, '幾');
    t = t.replace(/(\d+)又(\d+)\/(\d+)/g, '$1又$3分之$2').replace(/(\d+)\/(\d+)/g, '$2分之$1').replace(/(\d+)\s*%/g, '百分之$1')
      .replace(/\s*[＋+]\s*/g, ' 加 ').replace(/\s*[－−]\s*/g, ' 減 ').replace(/\s*×\s*/g, ' 乘以 ').replace(/\s*÷\s*/g, ' 除以 ').replace(/＝\s*[？?]/g, ' 等於多少').replace(/\s*[＝=]\s*/g, ' 等於 ').replace(/＞/g, ' 大於 ').replace(/＜/g, ' 小於 ').replace(/(\d+)°/g, '$1度');
    t = t.replace(/(\d+):(\d\d)/g, (m, a, b) => +b ? `${a}點${+b}分` : `${a}點`);
    t = t.replace(/(\d+)\.(\d+)/g, (m, a, b) => numZh(a) + '點' + dig(b).map(x => CN[x]).join(''));
    t = t.replace(/\d[\d,]*/g, (m, i, all) => { const n = +m.replace(/,/g, ''), rest = all.slice(i + m.length); return n === 2 && MEAS.test(rest) && !/^\s*分之/.test(rest) ? '兩' : numZh(n); });
    return t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/gu, '').replace(/\s+/g, '').replace(/[「」『』（）()【】]/g, '，').replace(/[，、]{2,}/g, '，').replace(/^[，、。]+/, '');
  }
  const NUMCH = '零一二兩三四五六七八九十百千萬億點';
  const WHO2 = /^(小明|小美|哥哥|姐姐|弟弟|妹妹)([比和])(小明|小美|哥哥|姐姐|弟弟|妹妹)/; // 「小明比姐姐」切成「小明」「比姐姐」，錄音才不用每一對都錄
  /* 切成錄音小段：標點分開；一段裡如果有數字，數字自己一段（錄音才重複用得到）。固定的詞（一樣、一起、十位、一條…）不切 */
  const KEEP = /(一樣|一起|一共|一個一個|一次|一下|一點|一半|一定|一回|一格|一直|一邊|一圈|第一|第二|第三|十位|百位|千位|萬位|十分位|百分位|十萬位|百萬位|千萬位|再一|一步|千分位|三角|四邊|四角|五邊|六邊|長方|正方|百分率|百分之|萬一|統一|一隊|同一|下一|這一|哪一|每一|另一|一段|唯一|一律|一些|一整|一條一條|十個一|百格)/;
  function segs(t) {
    const out = [];
    for (const p of sayText(t).split(/[，。？！、：；,.?!:;…\s—]+/)) {
      if (!p) continue; let i = 0, buf = ''; const push = (x, n) => { if (x) out.push({ t: x, n: !!n }); };
      while (i < p.length) {
        const w2 = p.slice(i).match(WHO2); if (w2) { push(buf + w2[1]); push(w2[2] + w2[3]); buf = ''; i += w2[0].length; continue; }
        const k = p.slice(i).match(new RegExp('^' + KEEP.source)); if (k) { buf += k[0]; i += k[0].length; continue; }
        const m = p.slice(i).match(new RegExp('^[' + NUMCH + ']+')); if (m && !/^[點百千萬億]+$/.test(m[0])) { push(buf); buf = ''; push(m[0], 1); i += m[0].length; continue; }
        buf += p[i++];
      }
      push(buf); if (out.length) out[out.length - 1].end = 1;
    }
    return out;
  }
  function clipsOf(seg) { // 數字：0～99 整個一段，更大的用「三百」「四千」接起來
    if (!seg.n || V[seg.t] != null) return [seg.t];
    const o = []; let s = seg.t; const pt = s.indexOf('點'); let tail = ''; if (pt >= 0) { tail = s.slice(pt); s = s.slice(0, pt); }
    const y = s.indexOf('億'); if (y > 0) { o.push(...clipsOf({ t: s.slice(0, y), n: 1 }), '億'); s = s.slice(y + 1); if (s[0] === '零') { o.push('零'); s = s.slice(1); } }
    const w = s.indexOf('萬'); if (w > 0) { o.push(...clipsOf({ t: s.slice(0, w), n: 1 }), '萬'); s = s.slice(w + 1); }
    s = s.replace(/^(.)千/, (m, a) => { o.push(m); return ''; }).replace(/^零?(.)百/, (m, a) => { if (m[0] === '零' && m.length > 2) o.push('零'); o.push(a + '百'); return ''; });
    if (s[0] === '零' && s.length > 1) { o.push('零'); s = s.slice(1); } if (s) o.push(s);
    if (tail) { o.push('點'); for (const c of tail.slice(1)) o.push(c); }
    return o;
  }
  let V = window.MFV || {}, AU = null, tok = 0, lastSay = '';
  const voice = () => { try { const vs = speechSynthesis.getVoices(); return vs.find(v => /zh[-_]TW/i.test(v.lang)) || vs.find(v => /Hant/i.test(v.lang) && !/HK|MO/i.test(v.lang)) || null; } catch (e) { return null; } };
  const hasAll = t => segs(t).every(s => clipsOf(s).every(c => V[c] != null));
  const canSay = t => hasAll(t) || !!voice();
  function hush() { tok++; try { if (AU) AU.stop(); } catch (e) {} AU = null; try { speechSynthesis.cancel(); } catch (e) {} }
  const cache = {}; let packs = {};
  /* 錄音包：voice/p0.json…（每段 mp3 用 base64 存），用到哪一包才下載哪一包 */
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/math-fun/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的資料夾
  async function buf(c) {
    const [p, i] = V[c]; packs[p] = packs[p] || fetch(VOX + 'voice/p' + p + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete packs[p]; throw e; });
    const b64 = (await packs[p])[i]; if (cache[c]) return cache[c];
    const bin = atob(b64), u = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) u[j] = bin.charCodeAt(j);
    return cache[c] = await new Promise((ok, no) => ac.decodeAudioData(u.buffer, ok, no));
  }
  async function say(t, force) {
    lastSay = t; hush(); if (cfg().quiet && !force) return; const me = tok, S0 = segs(t); if (!S0.length) return;
    if (hasAll(t)) {
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') { ac.resume(); }
        const list = []; for (const s of S0) { const cs = clipsOf(s); cs.forEach((c, i) => list.push([c, i < cs.length - 1 ? -.07 : s.end ? .2 : -.05])); }
        const bufs = await Promise.all(list.map(x => buf(x[0]))); if (me !== tok) return;
        const srcs = []; let at = ac.currentTime + .03; bufs.forEach((b, i) => { const s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(at); srcs.push(s); at += b.duration + list[i][1]; });
        AU = { stop() { srcs.forEach(s => { try { s.stop(); } catch (e) {} }); } }; say.used = 'clip'; return;
      } catch (e) { if (me !== tok) return; }
    }
    const v = voice(); if (!v) { say.used = 'none'; return; }
    try { const u = new SpeechSynthesisUtterance(sayText(t)); u.lang = 'zh-TW'; u.voice = v; u.rate = .95; speechSynthesis.speak(u); say.used = 'device'; } catch (e) {}
  }
  addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  try { speechSynthesis.getVoices(); } catch (e) {}
  addEventListener('pointerdown', () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }, { capture: true });

  /* ---------- 排版 ---------- */
  const fr = (n, d, w) => `<fr class="fr" data-say="${w ? w + '又' : ''}${d}分之${n}">${w ? `<b>${w}</b>` : ''}<i><u>${n}</u><u>${d}</u></i></fr>`;
  const blank = '<span class="bl">？</span>';
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti(n = 26) {
    if (still()) return; const c = ['#ff6b57', '#ffc533', '#1f8f6b', '#4aa3df', '#a77be0']; const d = document.createElement('div'); d.className = 'conf';
    d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s;animation-duration:${1.2 + Math.random()}s;transform:rotate(${Math.random() * 180}deg)"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
  }
  const wait = ms => new Promise(r => setTimeout(r, still() ? Math.min(ms, 60) : ms));
  return { $, $$, esc, store, cfg, setCfg, best, setBest, allCoins, addCoins, R, pick, mix, gcd, lcm, dig, dec, S, say, hush, segs, sayText, numZh, clipsOf, canSay, get lastSay() { return lastSay; }, fr, blank, confetti, wait, still, seed(f) { rnd = f || Math.random; }, W: {}, UNITS: [], get voices() { return V; }, set voices(v) { V = v; } };
})();
