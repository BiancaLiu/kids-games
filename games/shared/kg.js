/* 學習遊戲樂園：30 款小遊戲共用的引擎
   負責：上方列、開始畫面（選難度）、一回合流程（答錯再試→提示→示範，錯題最後再出一次）、
   結算（星星、金幣、貼紙）、語音朗讀、音效、拖曳／點選、休息提醒。
   每款遊戲只要提供 make(難度) 產生題目、render(題目) 畫出題目。 */
window.KG = (() => {
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const $ = (s, r = document) => r.querySelector(s);
  /* 金幣是同一個錢包：學習遊戲樂園（kg_coins）＋ Phonics 單字樂園和繪本（phx2 各年齡加起來），和畫畫小鎮、水果咻咻切算法一樣；賺的加進 kg_coins */
  const allCoins = () => { const P = store.get('phx2', {}) || {}; return Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + Math.max(0, Math.trunc(+((P[a] || {}).coins) || 0)), 0); };
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PHONI = '<svg viewBox="0 0 100 90" aria-hidden="true"><ellipse cx="50" cy="84" rx="30" ry="5" fill="rgba(0,0,0,.12)"/><path d="M14 60Q14 14 50 14Q86 14 86 60Q86 80 50 80Q14 80 14 60Z" fill="#2f9a3c"/><path d="M26 22l6 9M74 22l-6 9" stroke="#2f9a3c" stroke-width="7" stroke-linecap="round"/><path d="M28 32Q50 20 72 32" stroke="#7ed06f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="37" cy="45" r="10" fill="#fff"/><circle cx="63" cy="45" r="10" fill="#fff"/><circle cx="39" cy="47" r="5" fill="#1d2a1a"/><circle cx="65" cy="47" r="5" fill="#1d2a1a"/><circle cx="41" cy="45" r="1.6" fill="#fff"/><circle cx="67" cy="45" r="1.6" fill="#fff"/><path d="M38 61Q50 73 62 61" stroke="#1d2a1a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="26" cy="58" r="5" fill="#ff8a80" opacity=".6"/><circle cx="74" cy="58" r="5" fill="#ff8a80" opacity=".6"/></svg>';
  const STICKERS = ['🦄', '🐬', '🦖', '🌈', '🚀', '🍩', '🎈', '🐼', '🦊', '🌻', '🍉', '🐙', '🦁', '🎠', '🪐', '🐢', '🍓', '🦋', '🐳', '🎨'];
  const PRAISE = ['答對了！', '好厲害！', '太棒了！', '完全正確！', '你真聰明！', '做得好！'];

  /* ---------- 音效（程式即時產生，不用音檔） ---------- */
  let ac = null;
  function tone(seq) {
    if (!store.get('kg_sound', true)) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      let t = ac.currentTime;
      for (const [f, d, type = 'triangle', v = .18] of seq) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d);
        o.start(t); o.stop(t + d + .02); t += d * .8;
      }
    } catch (e) {}
  }
  const sfx = n => tone({
    tap: [[660, .07, 'sine', .1]],
    ok: [[523, .12], [659, .12], [784, .2]],
    no: [[300, .16, 'sine', .14], [250, .22, 'sine', .12]],
    win: [[523, .14], [659, .14], [784, .14], [1047, .35]],
    put: [[440, .06, 'sine', .1], [587, .08, 'sine', .1]]
  }[n] || []);

  /* ---------- 語音朗讀（國語 zh-TW；英文用美式 en-US，和臺灣課本一樣） ---------- */
  const synth = window.speechSynthesis;
  /* 挑聲音：同一種語言裡，優先選比較自然的「神經網路／高品質」語音
     （Edge 的 Natural、Chrome 的 Google、Apple 的 Enhanced／Premium、Siri），找不到才用一般語音 */
  const NICE = /Natural|Neural|Online|Premium|Enhanced|Siri|Google/i;
  const LIKE = { 'en-US': /Aria|Jenny|Ava|Samantha|Allison|Google US English|Michelle|Guy|Andrew|Emma/i, 'zh-TW': /HsiaoChen|HsiaoYu|Yating|Meijia|美佳|國語|臺灣|台灣|Google/i };
  function voiceFor(lang) {
    if (!synth) return null;
    const vs = synth.getVoices(), base = lang.split('-')[0];
    const L = v => v.lang.replace('_', '-');
    const tiers = lang === 'en-US' ? [v => L(v) === 'en-US'] // 牛津美式：只用美國英語聲音；沒有就交給裝置預設的 en-US，不改用英國、澳洲聲音
      : lang === 'zh-TW' ? [v => L(v) === 'zh-TW', v => /zh-Hant/i.test(L(v)) && !/HK|MO/i.test(L(v)), v => L(v) === 'zh-CN', v => /^zh/i.test(L(v)) && !/HK|yue/i.test(L(v))] : [v => L(v) === lang, v => L(v).startsWith(base)];
    const score = v => (NICE.test(v.name) ? 4 : 0) + (LIKE[lang] && LIKE[lang].test(v.name) ? 2 : 0) + (/compact|eloquence|espeak/i.test(v.name) ? -5 : 0);
    for (const f of tiers) { const c = vs.filter(f); if (c.length) return c.sort((x, y) => score(y) - score(x))[0]; }
    return null;
  }
  const enOn = () => store.get('kg_en', true);
  /* parts：[[文字, 語言], …]，依序念完（先中文、再英文），不會互相打斷 */
  function sayParts(parts) {
    if (!synth || !store.get('kg_voice', true)) return;
    parts = parts.filter(([t, l]) => t && (!l.startsWith('en') || enOn()));
    if (!parts.length) return;
    try {
      synth.cancel();
      const tok = ++speechTok; speechDone = false;
      parts.forEach(([text, lang], i) => {
        const u = new SpeechSynthesisUtterance(String(text).replace(/[🔊]/g, ''));
        u.lang = lang; u.rate = lang.startsWith('zh') ? .95 : .92; u.pitch = 1; // 不再調高音調、放慢太多，聽起來比較像真人
        const v = voiceFor(lang); if (v) u.voice = v;
        if (i === parts.length - 1) u.onend = u.onerror = () => { if (tok === speechTok) speechDone = true; };
        synth.speak(u);
      });
    } catch (e) { speechDone = true; }
  }
  let speechTok = 0, speechDone = true;
  /* 至少等 minMs，再等語音（含英文）念完才做下一步；最多等 15 秒，以免某些瀏覽器沒回報念完 */
  function afterSpeech(minMs, cb) {
    const t0 = Date.now();
    const busy = () => synth && store.get('kg_voice', true) && !speechDone && (synth.speaking || synth.pending);
    const tick = () => {
      const el = Date.now() - t0;
      if (el < minMs) return setTimeout(tick, minMs - el);
      if (busy() && el < 15000) return setTimeout(tick, 150);
      setTimeout(cb, busy() || el <= minMs + 50 ? 0 : 350);
    };
    setTimeout(tick, minMs);
  }
  const say = (text, lang = 'zh-TW') => sayParts([[text, lang]]);
  if (synth) synth.onvoiceschanged = () => {};

  /* ---------- 畫面骨架 ---------- */
  let cfg, level = 0, qs = [], idx = 0, phase = 'main', redo = [], tries = 0, firstOK = 0, solved = 0, locked = false, holding = false, lastParts = [];
  let ui = {};
  function frame() {
    document.documentElement.style.setProperty('--c', cfg.color);
    document.documentElement.style.setProperty('--c2', cfg.color2 || cfg.color);
    document.title = cfg.title + '｜學習遊戲樂園';
    document.documentElement.classList.toggle('kg-noen', !enOn());
    document.body.innerHTML = `
      <header class="kg-bar">
        <button class="kg-pill home" id="kgHome" type="button">🎮 樂園</button>
        <h1>${esc(cfg.title)}</h1>
        ${cfg.english === false ? '' : `<button class="kg-pill kg-enbtn" id="kgEn" type="button" aria-pressed="${enOn()}" aria-label="英文開關">EN</button>`}
        <button class="kg-pill" id="kgVoice" type="button" aria-pressed="${store.get('kg_voice', true)}" aria-label="朗讀開關">${store.get('kg_voice', true) ? '🔊' : '🔇'}</button>
        <span class="kg-pill kg-coins" aria-label="金幣">💰 <b id="kgCoins">${allCoins()}</b></span>
        <span id="kg-cloud-slot"></span>
      </header>
      <main class="kg">
        <div class="kg-talk" id="kgTalk">${PHONI}<p class="kg-say" id="kgSay" aria-live="polite"></p></div>
        <div id="kgDots" class="kg-dots" aria-hidden="true"></div><p class="sr" id="kgProg" aria-live="polite"></p>
        <div id="kgArea" class="kg-play"></div>
      </main>`;
    ui = { say: $('#kgSay'), talk: $('#kgTalk'), dots: $('#kgDots'), prog: $('#kgProg'), area: $('#kgArea'), coins: $('#kgCoins') };
    $('#kgHome').onclick = goHome;
    const enB = $('#kgEn');
    if (enB) enB.onclick = () => { const on = !enOn(); store.set('kg_en', on); enB.setAttribute('aria-pressed', on); document.documentElement.classList.toggle('kg-noen', !on); sfx('tap'); if (!on && synth) synth.cancel(); };
    $('#kgVoice').onclick = e => { const on = !store.get('kg_voice', true); store.set('kg_voice', on); e.currentTarget.textContent = on ? '🔊' : '🔇'; e.currentTarget.setAttribute('aria-pressed', on); if (!on && synth) synth.cancel(); };
  }
  function goHome() {
    let same = false;
    try { same = window.parent !== window && window.parent.location.origin === location.origin; } catch (e) {}
    if (same) window.parent.postMessage({ type: 'kg-home' }, location.origin);
    else location.href = cfg.home || '../../index.html';
  }
  /* Phoni 說一句話；speak 為 false 時只顯示不念。
     en：同一句的英文（美式），顯示在下面、念完中文後再念；右上 EN 關掉就不顯示也不念 */
  function talk(text, { speak = true, lang = 'zh-TW', read, en, enRead } = {}) {
    lastParts = [[read || text, lang]];
    if (en) lastParts.push([enRead || en, 'en-US']);
    ui.say.innerHTML = `<button class="ear" type="button" aria-label="再聽一次">🔊</button>${esc(text)}${en ? `<span class="en" lang="en-US">${esc(en)}</span>` : ''}`;
    ui.say.querySelector('.ear').onclick = () => sayParts(lastParts);
    ui.talk.classList.remove('bounce'); void ui.talk.offsetWidth; ui.talk.classList.add('bounce');
    if (speak) sayParts(lastParts);
  }

  /* ---------- 開始畫面 ---------- */
  function showStart() {
    phase = 'start'; ui.dots.innerHTML = '';
    level = Math.min(store.get('kg_lv_' + cfg.id, 0), cfg.levels.length - 1);
    talk(cfg.intro, { speak: false });
    ui.area.innerHTML = `<div class="kg-start">
      <div class="kg-hero" aria-hidden="true">${cfg.hero}</div>
      <p class="kg-goal">📘 ${esc(cfg.goal)}</p>
      <div class="kg-levels" role="group" aria-label="選難度">${cfg.levels.map((l, i) => `<button type="button" class="kg-lv" data-lv="${i}" aria-pressed="${i === level}"><i aria-hidden="true">${'⭐'.repeat(i + 1)}</i><b>${esc(l.name)}</b><span>${esc(l.desc)}</span></button>`).join('')}</div>
      <button type="button" class="btn" id="kgGo">開始玩 ▶</button></div>`;
    ui.area.querySelector('.kg-levels').onclick = e => { const b = e.target.closest('[data-lv]'); if (!b) return; level = +b.dataset.lv; store.set('kg_lv_' + cfg.id, level); sfx('tap'); ui.area.querySelectorAll('.kg-lv').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    $('#kgGo').onclick = start;
  }
  function start() {
    sfx('tap');
    qs = cfg.make(level).map(q => ({ ...q })); idx = 0; redo = []; firstOK = 0; solved = 0; phase = 'main';
    store.set('kg_last_game', cfg.id);
    show();
  }
  function drawDots() {
    const n = qs.length + (phase === 'redo' ? redo.length : 0);
    ui.dots.innerHTML = Array.from({ length: phase === 'redo' ? redo.length : qs.length }, (_, i) => {
      const done = i < idx, st = done ? (phase === 'redo' ? 'ok' : (qs[i]._r || 'ok')) : (i === idx ? 'now' : '');
      return `<i class="${st}"></i>`;
    }).join('');
    ui.dots.setAttribute('data-n', n);
    const len = phase === 'redo' ? redo.length : qs.length;
    if (idx < len) ui.prog.textContent = (phase === 'redo' ? '再挑戰 ' : '') + `第 ${idx + 1}／${len} 題`;
  }
  function show() {
    const list = phase === 'redo' ? redo : qs;
    if (idx >= list.length) {
      if (phase === 'main' && redo.length) { phase = 'redo'; idx = 0; talk('剛剛不太順的題目，我們再挑戰一次！'); afterSpeech(1400, show); return; }
      return end();
    }
    tries = 0; locked = false; holding = false; drawDots();
    const go = () => {
      cfg.render(list[idx], { level, index: idx, total: list.length, redo: phase === 'redo' });
      // 換題後把鍵盤焦點放在第一個可以作答的地方
      const f = ui.area.querySelector('[data-focus], [data-pick]:not([disabled]), button:not([disabled])');
      if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
    };
    if (!restCheck(go)) go();
  }
  /* 遊戲判斷答對時呼叫 */
  function right({ shown = false } = {}) {
    if (locked) return; locked = true; holding = false;
    const list = phase === 'redo' ? redo : qs, q = list[idx];
    if (phase === 'main') {
      if (tries === 0 && !shown) firstOK++;
      else { q._r = 'redo'; redo.push(q); }
    }
    solved++;
    sfx(shown ? 'put' : 'ok');
    if (!shown) talk(cfg.praise ? cfg.praise(q) : pick(PRAISE), { read: cfg.praiseRead ? cfg.praiseRead(q) : undefined, en: cfg.praiseEn ? cfg.praiseEn(q) : undefined });
    idx++; drawDots();
    // 等中文、英文都念完再換題（換題時會打斷正在念的句子）
    afterSpeech(shown ? 1600 : (cfg.nextDelay || 1300), show);
  }
  /* 遊戲判斷答錯時呼叫；回傳第幾次錯（1：再試、2：提示、3：示範） */
  function wrong(target) {
    tries++;
    sfx('no');
    if (target) { target.classList.remove('shake', 'miss'); void target.offsetWidth; target.classList.add('shake', 'miss'); setTimeout(() => target.classList.remove('miss'), 900); }
    return tries;
  }
  function end() {
    phase = 'end'; ui.dots.innerHTML = '';
    const total = qs.length, ratio = firstOK / total;
    const stars = ratio >= .9 ? 3 : ratio >= .6 ? 2 : 1;
    const gain = firstOK * 2 + (total - firstOK);
    store.set('kg_coins', store.get('kg_coins', 0) + gain); ui.coins.textContent = allCoins();
    const best = store.get('kg_best', {}); if (!best[cfg.id] || stars > best[cfg.id]) { best[cfg.id] = stars; store.set('kg_best', best); }
    let sticker = '';
    if (stars === 3) { const have = store.get('kg_stickers', []); const left = STICKERS.filter(s => !have.includes(s)); sticker = left.length ? pick(left) : pick(STICKERS); if (!have.includes(sticker)) { have.push(sticker); store.set('kg_stickers', have); } }
    sfx('win'); confetti();
    talk(stars === 3 ? '全部一次就答對，你是高手！' : stars === 2 ? '很棒！再玩一次就能拿到三顆星！' : '完成挑戰了！多練幾次會越來越厲害！');
    ui.area.innerHTML = `<div class="kg-end">
      <div class="kg-stars" aria-label="得到 ${stars} 顆星">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>
      <div class="kg-gain"><span>一次答對 ${firstOK} / ${total} 題</span><span>💰 +${gain}</span>${sticker ? `<span>新貼紙 ${sticker}</span>` : ''}</div>
      <div class="kg-row"><button type="button" class="btn" id="kgAgain">再玩一次 🔁</button><button type="button" class="btn ghost" id="kgLv">換難度</button><button type="button" class="btn ghost" id="kgBack">🎮 回樂園</button></div></div>`;
    $('#kgAgain').onclick = start; $('#kgLv').onclick = showStart; $('#kgBack').onclick = goHome;
    $('#kgAgain').focus();
  }
  function confetti() {
    if (reduced()) return;
    for (let i = 0; i < 18; i++) { const c = el('span', { class: 'confetti', 'aria-hidden': 'true' }, pick(['🎉', '⭐', '✨', '🎈', '💰'])); c.style.left = Math.random() * 100 + 'vw'; c.style.animationDelay = Math.random() * .6 + 's'; document.body.append(c); setTimeout(() => c.remove(), 2400); }
  }

  /* ---------- 休息提醒：連續玩 30 分鐘（中間停超過 5 分鐘就重新計算） ---------- */
  const mem = {};
  const ss = { get(k) { try { return +sessionStorage.getItem(k) || 0; } catch (e) { return mem[k] || 0; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { mem[k] = v; } } };
  function restCheck(cont) {
    const now = Date.now();
    let t0 = ss.get('kg_t0'); const last = ss.get('kg_tl');
    if (!t0 || now - last > 5 * 60 * 1000) { t0 = now; ss.set('kg_t0', t0); }
    ss.set('kg_tl', now);
    if (now - t0 < 30 * 60 * 1000 || $('.kg-rest')) return false;
    const box = el('div', { class: 'kg-rest', role: 'dialog', 'aria-modal': 'true', 'aria-label': '休息一下' }, `<div>${PHONI.replace('<svg', '<svg style="width:90px"')}<b style="font-size:22px">玩 30 分鐘了！</b><p style="margin:0">讓眼睛看看遠方，起來動一動吧 🌳</p><button class="btn" type="button">我休息好了</button></div>`);
    document.body.append(box); talk('玩 30 分鐘了！讓眼睛看看遠方，起來動一動吧！', { read: '玩三十分鐘了，讓眼睛看看遠方，起來動一動吧！' });
    const b = box.querySelector('button'); b.focus();
    b.onclick = () => { ss.set('kg_t0', Date.now()); ss.set('kg_tl', Date.now()); box.remove(); sfx('tap'); cont(); };
    return true;
  }

  /* ---------- 拖曳＋點選（拖不動也能：先點東西，再點要放的地方） ---------- */
  let dndAbort = null;
  function dnd(root, { onPlace, onPick }) {
    // 每題重畫時，先把上一題的拖曳監聽拿掉，避免重複觸發
    if (dndAbort) dndAbort.abort();
    dndAbort = new AbortController(); const sig = { signal: dndAbort.signal };
    document.querySelectorAll('.kg-ghost').forEach(g => g.remove());
    let sel = null, drag = null, ghost = null, over = null, skipClick = false;
    const clearSel = () => { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = null; root.classList.remove('kg-picking'); };
    root.addEventListener('pointerdown', e => {
      const it = e.target.closest('[data-pick]'); if (!it || it.disabled || e.button > 0 || !e.isPrimary || drag) return;
      drag = { it, x: e.clientX, y: e.clientY, on: false };
    }, sig);
    const move = e => {
      if (!drag || !e.isPrimary) return;
      if (!drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 10) return; drag.on = true; clearSel(); ghost = drag.it.cloneNode(true); ghost.classList.add('kg-ghost'); ghost.removeAttribute('id'); ghost.style.width = drag.it.offsetWidth + 'px'; document.body.append(ghost); drag.it.style.opacity = '.35'; root.classList.add('kg-picking'); }
      e.preventDefault();
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
      const d = document.elementFromPoint(e.clientX, e.clientY); const t = d && d.closest('[data-drop]');
      const nt = t && root.contains(t) ? t : null;
      if (nt !== over) { if (over) over.classList.remove('over'); over = nt; if (over) over.classList.add('over'); }
    };
    const up = e => {
      if (!drag || (e && !e.isPrimary)) return;
      const { it, on } = drag; drag = null;
      if (!on) return;
      ghost.remove(); ghost = null; it.style.opacity = ''; root.classList.remove('kg-picking');
      skipClick = true; setTimeout(() => skipClick = false, 60);
      const t = over; if (over) { over.classList.remove('over'); over = null; }
      // 系統手勢中斷（pointercancel）只復原，不算作答
      if (t && e.type === 'pointerup') onPlace(it, t, { x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', move, { passive: false, signal: dndAbort.signal });
    window.addEventListener('pointerup', up, sig); window.addEventListener('pointercancel', up, sig);
    root.addEventListener('click', e => {
      if (skipClick) return;
      const it = e.target.closest('[data-pick]');
      if (it && !it.disabled) {
        if (onPick && onPick(it) === false) return;
        if (sel === it) { clearSel(); return; }
        clearSel(); sel = it; it.setAttribute('aria-pressed', 'true'); root.classList.add('kg-picking'); sfx('tap'); return;
      }
      const t = e.target.closest('[data-drop]');
      if (t && sel) { const s = sel; clearSel(); onPlace(s, t); }
    }, sig);
    return { clear: clearSel, get selected() { return sel; } };
  }

  /* 新遊戲要先在樂園用金幣兌換；直接開網址時若還沒打開，就請孩子回樂園 */
  const FREE = ['sentence', 'clock', 'animals'];
  function isOpen(id) { if (FREE.includes(id)) return true; const o = store.get('kg_open', []); return Array.isArray(o) && o.includes(id); }
  function showLocked() {
    ui.say.textContent = '這個遊戲還沒打開喔！回樂園用 30 個金幣兌換，就可以玩了。';
    ui.area.innerHTML = `<div class="kg-end"><div style="font-size:72px;line-height:1" aria-hidden="true">🔒</div>
      <h2>「${esc(cfg.title)}」還沒打開</h2><p>在學習遊戲樂園玩遊戲存金幣，存到 30 個就能兌換這個遊戲。</p>
      <button class="btn" type="button" id="kgGo">🎮 回樂園兌換</button></div>`;
    $('#kgGo').onclick = goHome;
  }
  function init(c) { cfg = c; frame(); if (!isOpen(c.id)) { showLocked(); return; } showStart(); }
  return { init, talk, say, sayParts, sayEn: t => sayParts([[t, 'en-US']]), en: enOn, sfx, right, wrong, dnd, store, esc, shuffle, pick, hold() { holding = true; }, get tries() { return tries; }, get locked() { return locked || holding; } };
})();
