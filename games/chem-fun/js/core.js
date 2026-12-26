/* 【core.js】共用小工具：存檔、金幣、音效、念出來、化學式排版。
   存檔：每個單元的星星放 kg_best（cf-單元，1 到 3），登入雲端後換電腦也在；其他設定放 kg_cf（只在這台）。金幣加進 kg_coins，和其他遊戲同一個錢包。 */
window.CF = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const cfg = () => obj(store.get('kg_cf', {})), setCfg = o => store.set('kg_cf', Object.assign(cfg(), o));
  const best = u => +obj(store.get('kg_best', {}))['cf-' + u] || 0;
  function setBest(u, v) { const b = obj(store.get('kg_best', {})), k = 'cf-' + u, old = +b[k] || 0; if (v > old) { b[k] = v; store.set('kg_best', b); } return old; }
  const int = v => Math.max(0, Math.trunc(+v || 0));
  const allCoins = () => { const P = obj(store.get('phx2', {})); return int(store.get('kg_coins', 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + int((P[a] || {}).coins), 0); };
  const addCoins = n => { store.set('kg_coins', int(store.get('kg_coins', 0)) + n); const c = $('#cn'); if (c) c.textContent = allCoins(); };

  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[R(0, a.length - 1)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 音效 ---------- */
  let ac = null;
  const audio = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(seq) {
    try {
      audio(); let t = ac.currentTime;
      for (const [f, d, type = 'sine', v = .12] of seq) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8;
      }
    } catch (e) {}
  }
  const S = {
    tap: () => tone([[620, .05, 'sine', .06]]), put: () => tone([[420, .05], [560, .07]]), take: () => tone([[560, .05], [420, .07]]), pop: () => tone([[300, .04, 'sine', .14], [760, .05, 'sine', .1]]),
    ok: () => tone([[523, .1, 'triangle', .15], [659, .1, 'triangle', .15], [784, .2, 'triangle', .15]]), hmm: () => tone([[392, .14], [349, .18]]), win: () => tone([[523, .12, 'triangle'], [659, .12, 'triangle'], [784, .12, 'triangle'], [1047, .32, 'triangle']])
  };

  /* ---------- 化學式：文章裡寫 {H2O}、{Ca^2+}、{SO4^2-}，畫面排成下標和上標，念的時候念中文名字 ---------- */
  const SUBN = /(\d+)/g;
  function chem(f) { // 'SO4^2-' → SO<sub>4</sub><sup>2−</sup>；前面的係數不下標
    const [a, q] = f.split('^'); if (/^[\d.×\-]+$/.test(a)) return `<span class="fm">${a}${q ? `<sup>${q.replace('-', '−')}</sup>` : ''}</span>`; const m = a.match(/^(\d*)(.*)$/);
    return `<span class="fm">${m[1]}${m[2].replace(SUBN, '<sub>$1</sub>')}${q ? `<sup>${q.replace('-', '−')}</sup>` : ''}</span>`;
  }
  const fmt = t => esc(t).replace(/\{([^}|]+)(\|[^}]*)?\}/g, (m, f) => chem(f)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const CN = '零一二三四五六七八九';
  function numZh(n) {
    n = Math.trunc(+n); if (n < 10) return CN[n]; if (n < 100) return (n >= 20 ? CN[Math.floor(n / 10)] : '') + '十' + (n % 10 ? CN[n % 10] : '');
    if (n >= 1e4) { const h = Math.floor(n / 1e4), r = n % 1e4; return (h === 2 ? '兩' : numZh(h)) + '萬' + (r ? (r < 1000 ? '零' : '') + numZh(r) : ''); }
    if (n >= 1000) { const h = Math.floor(n / 1000), r = n % 1000; return (h === 2 ? '兩' : CN[h]) + '千' + (r ? (r < 100 ? '零' : '') + (r < 20 && r >= 10 ? '一' : '') + numZh(r) : ''); }
    const h = Math.floor(n / 100), r = n % 100; return (h === 2 ? '兩' : CN[h]) + '百' + (r ? (r < 10 ? '零' : '') + (r >= 10 && r < 20 ? '一' : '') + numZh(r) : '');
  }
  /* 畫面上的字 → 念的字：{H2O} 念「水」，{H2O|H 二 O} 念直線後面那個；數字念中文 */
  function sayText(t) {
    t = String(t).replace(/⇌|→/g, '變成').replace(/(\d)(\{[^}|]+\})/g, '$1 個 $2');
    t = t.replace(/\{([^}|]+)(?:\|([^}]*))?\}/g, (m, f, y, at, all) => { if (y != null) return y; const k = f.match(/^(\d*)(.*)$/), n = CF.NAME[k[2]] || CF.NAME[f] || k[2]; return !k[1] && all.slice(0, at).trimEnd().endsWith(n) ? '' : (k[1] ? k[1] + '個' : '') + n; }).replace(/\*\*/g, '').replace(/\n/g, '。');
    t = t.replace(/(\d+)\s*[:：]\s*(\d+)(?:\s*[:：]\s*(\d+))?/g, (m, a, b, c) => `${a}比${b}${c ? '比' + c : ''}`).replace(/(\d+)\s*[～~]\s*(\d+)/g, '$1到$2').replace(/(\d+(?:\.\d+)?)\s*%/g, '百分之$1').replace(/ΔH/g, '反應熱').replace(/℃|°C/g, '度').replace(/°/g, '度').replace(/\bpH\b/g, 'P H').replace(/\bpKa\b/g, 'P K A').replace(/\bKa\b/g, 'K A').replace(/\bKsp\b/g, 'K S P').replace(/\bRf\b/g, 'R F').replace(/½/g, '二分之一個').replace(/≈/g, '大約是');
    t = t.replace(/(^|[＝（，。、是到從成數個]\s*)＋(?=\s*\d)/g, '$1正').replace(/＋|\+/g, '加').replace(/＝|=/g, '等於').replace(/×/g, '乘以').replace(/÷/g, '除以').replace(/([\d）])\s+−\s*/g, '$1減').replace(/−/g, '負').replace(/g\/mol/g, '克每莫耳').replace(/g\/L/g, '克每公升').replace(/kJ\/mol/g, '千焦耳每莫耳').replace(/mol/g, '莫耳').replace(/mL/g, '毫升').replace(/kJ/g, '千焦耳').replace(/mmHg/g, '毫米汞柱').replace(/atm/g, '大氣壓').replace(/cm²/g, '平方公分').replace(/cm³/g, '立方公分').replace(/(\d) ?cm\b/g, '$1公分').replace(/(\d) ?pm\b/g, '$1皮米').replace(/(\d) ?V\b/g, '$1伏特').replace(/(\d) ?J\b/g, '$1焦耳').replace(/(\d) ?A\b/g, '$1安培').replace(/\[([^\]]+)\]/g, '$1的濃度').replace(/(\d) ?g\b/g, '$1克').replace(/(\d) ?L\b/g, '$1公升');
    return t.replace(/(\d+)\.(\d+)/g, (m, a, b) => numZh(a) + '點' + [...b].map(x => CN[x]).join('')).replace(/(第\s*)?(\d+)(?=\s*(個|種|顆|杯|瓶|邊|隻|條|對|端|組|層|步|倍|份|次(?!方)|莫耳|克|公升|大氣壓|片|公分|分鐘|小時|秒))/g, (m, d, a) => (d || '') + (+a === 2 && !d ? '兩' : numZh(a))).replace(/\d+/g, m => numZh(m)).replace(/[」』）)]的/g, '的').replace(/[「」『』（）()]/g, '，').replace(/，{2,}/g, '，').replace(/，([。！？])/g, '$1').replace(/([。！？])，/g, '$1').replace(/^，/, '');
  }

  /* ---------- 念出來：每一頁從頭念到尾，只有一顆按鈕。只播錄好的聲音 C；還沒錄的就不出聲，不用裝置的聲音（Ferrey 的規定） ---------- */
  const V = { on: 0, tok: 0, last: [] }; let AU = null, ON = 0; const SIL = 'data:audio/mpeg;base64,//NAxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEWwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=';
  /* 手機要在手指碰到的那一刻先播過一次，後面才放得出聲音；整個遊戲共用這一個播放器 */
  addEventListener('pointerdown', () => { if (ON) return; ON = 1; AU = new Audio(SIL); AU.play().catch(() => {}); }, true);
  const key = s => { let h = 5381, g = 52711; for (const c of s) { const n = c.codePointAt(0); h = (h * 33 ^ n) >>> 0; g = (g * 31 + n) >>> 0; } return h.toString(36) + g.toString(36); };
  // 朗讀檔在第二個網站 kids-games-audio 的同一個路徑；試玩版和自己電腦上用旁邊的 voice/。重錄後 VV 要換（idx.js 內容的指紋）
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/chem-fun/' : '', VV = '368496c7ff';
  const packs = {};
  const clip = async k => { const [p, a, n] = window.CFV[k]; packs[p] = packs[p] || fetch(`${VOX}voice/${p}.mp3?v=${VV}`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete packs[p]; throw e; }); return URL.createObjectURL(new Blob([new Uint8Array(await packs[p], a, n)], { type: 'audio/mpeg' })); };
  function paint() { const b = $('#snd'); if (!b) return; b.hidden = !window.CFV; if (b.hidden) return; b.dataset.s = !cfgSnd() ? 'off' : V.on ? 'on' : 'idle'; b.setAttribute('aria-label', !cfgSnd() ? '念給我聽' : V.on ? '停下來' : '再念一次'); b.innerHTML = ICON[b.dataset.s]; }
  const cfgSnd = () => cfg().snd !== 0;
  const ICON = {
    on: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    idle: '<svg viewBox="0 0 24 24"><path d="M12 5a7 7 0 106.6 4.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M12 1.5v7L16.5 5z" fill="currentColor"/></svg>',
    off: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  function hush() { V.tok++; V.on = 0; try { if (AU) AU.pause(); } catch (e) {} paint(); }
  async function say(list, more) { // more：1＝打斷，接著念新的（重念的時候一起念）；2＝排在後面念
    list = [].concat(list).filter(Boolean); if (window.CFT) CFT.push(...list.map(x => sayText(x))); V.last = more ? V.last.concat(list) : list; if (!cfgSnd()) return paint(); if (more === 2 && V.on) { V.q.push(...list); return; } hush(); if (!window.CFV) return; const me = V.tok, Q = V.q = [...list]; V.on = 1; paint();
    while (Q.length) {
      const s = Q.shift(), t = sayText(s), k = key(t);
      if (window.CFV && window.CFV[k]) { try { const b = await clip(k); if (me !== V.tok) return; await new Promise((r, j) => { AU = AU || new Audio(); AU.onended = AU.onpause = AU.onerror = null; AU.src = b; AU.onended = AU.onpause = r; AU.onerror = j; AU.play().catch(j); }); URL.revokeObjectURL(b); } catch (e) {} if (me !== V.tok) return; }
      if (me !== V.tok) return;
    }
    V.on = 0; paint();
  }
  const sndTap = () => { if (!cfgSnd()) { setCfg({ snd: 1 }); say(V.last); } else if (V.on) { hush(); setCfg({ snd: 0 }); paint(); } else say(V.last); };
  addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });

  function confetti(n = 22) {
    if (still()) return; const c = ['#ffcf1f', '#0b6fc2', '#7a1f8f', '#e0257f', '#fff'], d = document.createElement('div'); d.className = 'conf';
    d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s;animation-duration:${1.2 + Math.random()}s"></i>`).join(''); document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
  }
  /* 畫布：自動配合寬度和螢幕解析度；step(dt) 每一格呼叫，離開頁面要 stop */
  function stage(host, ratio, draw, o = {}) {
    const c = document.createElement('canvas'); c.className = 'cv ' + (o.cls || ''); if (o.label) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', o.label); } host.appendChild(c); const g = c.getContext('2d'); let w = 0, h = 0, id = 0, last = 0, dead = 0;
    const fit = () => { const W = Math.min(host.clientWidth || 340, o.max || 560); if (!W || W === w) return; w = W; h = Math.round(W * ratio); const d = Math.min(2, devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.width = w + 'px'; c.style.height = h + 'px'; g.setTransform(d, 0, 0, d, 0, 0); };
    const loop = t => { if (dead) return; if (!c.isConnected) { dead = 1; return; } id = requestAnimationFrame(loop); fit(); const dt = Math.min(.04, (t - last) / 1000 || .016); last = t; draw(g, w, h, dt); };
    fit(); id = requestAnimationFrame(loop); return { c, g, get w() { return w; }, get h() { return h; }, stop() { dead = 1; cancelAnimationFrame(id); } };
  }
  return { $, $$, esc, store, cfg, setCfg, best, setBest, allCoins, addCoins, R, pick, mix, still, S, chem, fmt, numZh, sayText, key, say, hush, sndTap, paint, confetti, stage, W: {}, UNITS: [], NAME: {}, V };
})();
CF.U = o => { const u = CF.LIST.find(x => x.id === o.id); if (!u) throw new Error('單元表沒有 ' + o.id); Object.assign(u, o); };
Object.assign(CF.NAME, window.CFD.NAME);
